import { AxiosHeaders, isAxiosError, type RawAxiosHeaders } from 'axios';

export const MAX_FORWARDED_VALUE_LENGTH = 500;

export interface DialogportenErrorDetails {
  status: number;
  retryAfter?: string;
  error?: string;
  maintenance?: string;
}

const forwardable = (value: unknown): string | undefined =>
  typeof value === 'string' && value.length <= MAX_FORWARDED_VALUE_LENGTH ? value : undefined;

const bodyError = (data: unknown): unknown =>
  typeof data === 'object' && data !== null && !Array.isArray(data) ? (data as { error?: unknown }).error : undefined;

export const getDialogportenErrorDetails = (err: unknown): DialogportenErrorDetails | undefined => {
  if (!isAxiosError(err) || !err.response) {
    return undefined;
  }

  const { status, headers, data } = err.response;
  const responseHeaders = AxiosHeaders.from(headers as RawAxiosHeaders);
  const details: DialogportenErrorDetails = { status };

  const retryAfter = forwardable(responseHeaders.get('retry-after'));
  const error = forwardable(bodyError(data));
  const maintenance = forwardable(responseHeaders.get('dialogporten-maintenance'));

  if (retryAfter !== undefined) details.retryAfter = retryAfter;
  if (error !== undefined) details.error = error;
  if (maintenance !== undefined) details.maintenance = maintenance;

  return details;
};

export const dialogportenErrorExtensions = (err: unknown): { dialogporten: DialogportenErrorDetails } | undefined => {
  const details = getDialogportenErrorDetails(err);
  return details ? { dialogporten: details } : undefined;
};
