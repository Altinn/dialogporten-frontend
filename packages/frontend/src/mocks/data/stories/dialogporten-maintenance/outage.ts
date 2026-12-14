import { type DialogportenErrorDetails, MAINTENANCE_ERROR_MESSAGE } from '../../../../api/outage/dialogportenOutage.ts';

export const outage: DialogportenErrorDetails = {
  status: 503,
  retryAfter: '300',
  error: MAINTENANCE_ERROR_MESSAGE,
};
