import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { logger } from '@altinn/dialogporten-node-logger';
import axios, { AxiosError, AxiosHeaders } from 'axios';
import Fastify, { type FastifyInstance } from 'fastify';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import config from '../src/config.ts';
import apiPlugin from '../src/graphql/api.ts';
import { getDialogportenErrorDetails, MAX_FORWARDED_VALUE_LENGTH } from '../src/graphql/dialogportenError.ts';

const { getOrganizationsMock } = vi.hoisted(() => ({ getOrganizationsMock: vi.fn() }));

vi.mock('../src/redisClient.ts', () => ({ default: {} }));

vi.mock('../src/graphql/organizations/service.ts', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../src/graphql/organizations/service.ts')>()),
  getOrganizationsFromRedis: getOrganizationsMock,
}));

type UpstreamReply = { status: number; headers?: Record<string, string>; body?: string } | 'drop' | 'hang';

const MAINTENANCE_ERROR = 'Service temporarily unavailable for maintenance. Please try again later.';

const maintenanceReply = (headers: Record<string, string> = {}): UpstreamReply => ({
  status: 503,
  headers: { 'content-type': 'application/json', 'retry-after': '300', ...headers },
  body: JSON.stringify({ error: MAINTENANCE_ERROR }),
});

const jsonReply = (status: number, body: unknown): UpstreamReply => ({
  status,
  headers: { 'content-type': 'application/json' },
  body: JSON.stringify(body),
});

let upstreamReply: UpstreamReply;

const upstream = http.createServer((req, res) => {
  req.resume();
  req.on('end', () => {
    if (upstreamReply === 'hang') return;
    if (upstreamReply === 'drop') {
      req.socket.destroy();
      return;
    }
    res.writeHead(upstreamReply.status, upstreamReply.headers);
    res.end(upstreamReply.body);
  });
});

const session = { get: (key: string) => (key === 'token' ? { access_token: 'enduser-token' } : undefined) };

let server: FastifyInstance;
let upstreamUrl: string;

const postGraphql = async (query: string) => {
  const response = await server.inject({
    method: 'POST',
    url: '/api/graphql',
    headers: { 'content-type': 'application/json', accept: 'application/graphql-response+json, application/json' },
    payload: { query },
  });
  return { statusCode: response.statusCode, body: response.json() };
};

beforeAll(async () => {
  vi.spyOn(logger, 'error').mockImplementation(() => undefined);

  await new Promise<void>((resolve) => upstream.listen(0, '127.0.0.1', resolve));
  upstreamUrl = `http://127.0.0.1:${(upstream.address() as AddressInfo).port}/graphql`;
  config.dialogporten.graphqlUrl = upstreamUrl;

  server = Fastify();
  server.decorate('verifyToken', () => (request, _reply, done) => {
    Object.assign(request, { session });
    done();
  });
  await server.register(apiPlugin);
  await server.ready();
});

afterAll(async () => {
  await server.close();
  upstream.closeAllConnections();
  await new Promise((resolve) => upstream.close(resolve));
});

beforeEach(() => {
  getOrganizationsMock.mockReset();
  getOrganizationsMock.mockResolvedValue([{ id: 'digdir' }]);
});

describe.each([
  {
    callPath: 'stitched Dialogporten queries',
    query: '{ parties { party } }',
    field: 'parties',
    message: 'Upstream GraphQL request failed: Request failed with status code 503',
  },
  {
    callPath: 'DPServiceResourcesList',
    query: '{ DPServiceResourcesList { id } }',
    field: 'DPServiceResourcesList',
    message: 'Failed to retrieve service resources from Dialogporten',
  },
])('$callPath', ({ query, field, message }) => {
  it('forwards the status, Retry-After and error text of a maintenance response', async () => {
    upstreamReply = maintenanceReply();

    const { statusCode, body } = await postGraphql(query);

    expect(statusCode).toBe(200);
    expect(body.errors).toEqual([
      expect.objectContaining({
        message,
        path: [field],
        extensions: { dialogporten: { status: 503, retryAfter: '300', error: MAINTENANCE_ERROR } },
      }),
    ]);
  });

  it('preserves the Dialogporten-Maintenance marker as sent', async () => {
    upstreamReply = maintenanceReply({ 'Dialogporten-Maintenance': 'true' });

    const { body } = await postGraphql(query);

    expect(body.errors[0].extensions).toEqual({
      dialogporten: { status: 503, retryAfter: '300', error: MAINTENANCE_ERROR, maintenance: 'true' },
    });
  });

  it('forwards only the status of a 503 without Retry-After, marker or error body', async () => {
    upstreamReply = { status: 503, headers: { 'content-type': 'text/plain' }, body: 'Service Unavailable' };

    const { body } = await postGraphql(query);

    expect(body.errors[0].extensions).toEqual({ dialogporten: { status: 503 } });
  });

  it('leaves out an error value that is not a string', async () => {
    upstreamReply = jsonReply(502, { error: { code: 'BadGateway', detail: 'internal' } });

    const { body } = await postGraphql(query);

    expect(body.errors[0].extensions).toEqual({ dialogporten: { status: 502 } });
  });

  it('leaves out values longer than the cap', async () => {
    upstreamReply = {
      status: 503,
      headers: {
        'content-type': 'application/json',
        'retry-after': '300',
        'Dialogporten-Maintenance': 'x'.repeat(MAX_FORWARDED_VALUE_LENGTH + 1),
      },
      body: JSON.stringify({ error: 'x'.repeat(MAX_FORWARDED_VALUE_LENGTH + 1) }),
    };

    const { body } = await postGraphql(query);

    expect(body.errors[0].extensions).toEqual({ dialogporten: { status: 503, retryAfter: '300' } });
  });

  it('adds no Dialogporten details when the connection fails before a response', async () => {
    upstreamReply = 'drop';

    const { body } = await postGraphql(query);

    expect(body.errors).toHaveLength(1);
    expect(body.errors[0].path).toEqual([field]);
    expect(body.errors[0]).not.toHaveProperty('extensions');
  });
});

describe('a query that also requests a local field', () => {
  it('returns the local data next to a DPServiceResourcesList error', async () => {
    upstreamReply = maintenanceReply();

    const { body } = await postGraphql('{ DPServiceResourcesList { id } organizations { id } }');

    expect(body.data).toEqual({ DPServiceResourcesList: null, organizations: [{ id: 'digdir' }] });
    expect(body.errors).toEqual([
      expect.objectContaining({
        path: ['DPServiceResourcesList'],
        extensions: { dialogporten: { status: 503, retryAfter: '300', error: MAINTENANCE_ERROR } },
      }),
    ]);
  });

  it('loses the local data when a non-null stitched root field fails, but keeps the details', async () => {
    upstreamReply = maintenanceReply();

    const { body } = await postGraphql('{ parties { party } organizations { id } }');

    expect(getOrganizationsMock).toHaveBeenCalled();
    expect(body.data).toBeNull();
    expect(body.errors).toEqual([
      expect.objectContaining({
        path: ['parties'],
        extensions: { dialogporten: { status: 503, retryAfter: '300', error: MAINTENANCE_ERROR } },
      }),
    ]);
  });
});

describe('failures from other services', () => {
  it('carry no Dialogporten details, even for a 503 with Retry-After', async () => {
    getOrganizationsMock.mockRejectedValue(
      new AxiosError('Request failed with status code 503', AxiosError.ERR_BAD_RESPONSE, undefined, undefined, {
        status: 503,
        statusText: 'Service Unavailable',
        headers: new AxiosHeaders({ 'retry-after': '300' }),
        data: { error: 'Resource registry is down' },
        config: { headers: new AxiosHeaders() },
      }),
    );

    const { body } = await postGraphql('{ organizations { id } }');

    expect(body.errors).toHaveLength(1);
    expect(body.errors[0].path).toEqual(['organizations']);
    expect(body.errors[0]).not.toHaveProperty('extensions');
  });
});

describe('getDialogportenErrorDetails', () => {
  it('returns nothing for a timeout, which has no upstream response', async () => {
    upstreamReply = 'hang';
    const timeout = await axios.post(upstreamUrl, {}, { timeout: 50 }).catch((err: unknown) => err);

    expect(timeout).toMatchObject({ code: 'ECONNABORTED' });
    expect(getDialogportenErrorDetails(timeout)).toBeUndefined();
  });

  it('returns nothing for errors that are not from axios', () => {
    expect(getDialogportenErrorDetails(new Error('boom'))).toBeUndefined();
  });

  it('keeps a value of exactly the cap', () => {
    const atCap = 'x'.repeat(MAX_FORWARDED_VALUE_LENGTH);
    const err = new AxiosError('Request failed', AxiosError.ERR_BAD_RESPONSE, undefined, undefined, {
      status: 503,
      statusText: '',
      headers: new AxiosHeaders(),
      data: { error: atCap },
      config: { headers: new AxiosHeaders() },
    });

    expect(getDialogportenErrorDetails(err)).toEqual({ status: 503, error: atCap });
  });
});
