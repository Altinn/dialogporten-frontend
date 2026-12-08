import { describe, expect, it } from 'vitest';
import { getCountBucket, getDialogCountBucket } from './countBucket.ts';

describe('getCountBucket', () => {
  it.each([
    [0, '0'],
    [1, '1'],
    [2, '2–5'],
    [5, '2–5'],
    [6, '6–20'],
    [20, '6–20'],
    [21, '21–100'],
    [100, '21–100'],
    [101, '101–1000'],
    [1000, '101–1000'],
    [1001, '1001–10000'],
    [10000, '1001–10000'],
    [10001, '10001–20000'],
    [25000, '20001–30000'],
    [100000, '90001–100000'],
    [100001, '100000+'],
    [250000, '100000+'],
  ])('puts %i in %s', (count, bucket) => {
    expect(getCountBucket(count)).toBe(bucket);
  });
});

describe('getDialogCountBucket', () => {
  it.each([
    [0, false, '0'],
    [1, false, '1'],
    [20, false, '6–20'],
    [21, false, '21–99'],
    [99, false, '21–99'],
    [100, false, '100+'],
    [100, true, '100+'],
    [40, true, '100+'],
  ])('puts %i dialogs (more pages: %s) in %s', (count, hasNextPage, bucket) => {
    expect(getDialogCountBucket(count, 100, hasNextPage)).toBe(bucket);
  });
});
