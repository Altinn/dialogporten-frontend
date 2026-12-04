/**
 * Describes a service-owner-supplied title without sending its text to telemetry.
 *
 * Action titles are free text from service owners, so only their shape is tracked.
 */
export const getTitleMetrics = (title: string | undefined): Record<string, number> => {
  const trimmed = title?.trim() ?? '';
  return {
    'action.titleLength': trimmed.length,
    'action.titleWords': trimmed ? trimmed.split(/\s+/).length : 0,
  };
};
