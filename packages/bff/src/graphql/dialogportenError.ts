import { AxiosHeaders, isAxiosError, type RawAxiosHeaders } from 'axios';

export const MAX_FORWARDED_VALUE_LENGTH = 500;

export interface DialogportenErrorDetails {
  status: number;
  retryAfter?: string;
  maintenance?: string;
}

const forwardable = (value: unknown): string | undefined =>
  typeof value === 'string' && value.length <= MAX_FORWARDED_VALUE_LENGTH ? value : undefined;

export const getDialogportenErrorDetails = (err: unknown): DialogportenErrorDetails | undefined => {
  if (!isAxiosError(err) || !err.response) {
    return undefined;
  }

  const { status, headers } = err.response;
  const responseHeaders = AxiosHeaders.from(headers as RawAxiosHeaders);
  const details: DialogportenErrorDetails = { status };

  const retryAfter = forwardable(responseHeaders.get('retry-after'));
  const maintenance = forwardable(responseHeaders.get('dialogporten-maintenance'));

  if (retryAfter !== undefined) details.retryAfter = retryAfter;
  if (maintenance !== undefined) details.maintenance = maintenance;

  return details;
};

export const dialogportenErrorExtensions = (err: unknown): { dialogporten: DialogportenErrorDetails } | undefined => {
  const details = getDialogportenErrorDetails(err);
  return details ? { dialogporten: details } : undefined;
};
