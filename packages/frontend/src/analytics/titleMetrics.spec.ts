import { describe, expect, it } from 'vitest';
import { getTitleMetrics } from './titleMetrics.ts';

describe('getTitleMetrics', () => {
  it('counts characters and words of the trimmed title', () => {
    expect(getTitleMetrics('  Gå til   signering ')).toEqual({ 'action.titleLength': 18, 'action.titleWords': 3 });
  });

  it('returns zeros for an empty or missing title', () => {
    expect(getTitleMetrics('   ')).toEqual({ 'action.titleLength': 0, 'action.titleWords': 0 });
    expect(getTitleMetrics(undefined)).toEqual({ 'action.titleLength': 0, 'action.titleWords': 0 });
  });
});
