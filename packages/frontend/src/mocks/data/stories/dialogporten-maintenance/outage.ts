import type { DialogportenErrorDetails } from '../../../../api/outage/dialogportenOutage.ts';

export const outage: DialogportenErrorDetails = {
  status: 503,
  retryAfter: '300',
  maintenance: 'true',
};
