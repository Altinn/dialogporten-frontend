const COUNT_BUCKETS: [maxCount: number, bucket: string][] = [
  [0, '0'],
  [1, '1'],
  [5, '2–5'],
  [20, '6–20'],
  [100, '21–100'],
  [1000, '101–1000'],
  [10000, '1001–10000'],
  [20000, '10001–20000'],
  [30000, '20001–30000'],
  [40000, '30001–40000'],
  [50000, '40001–50000'],
  [60000, '50001–60000'],
  [70000, '60001–70000'],
  [80000, '70001–80000'],
  [90000, '80001–90000'],
  [100000, '90001–100000'],
];

export const getCountBucket = (count: number): string =>
  COUNT_BUCKETS.find(([maxCount]) => count <= maxCount)?.[1] ?? '100000+';

export const getDialogCountBucket = (count: number, pageSize: number, hasNextPage: boolean): string => {
  if (hasNextPage || count >= pageSize) {
    return `${pageSize}+`;
  }
  if (count > 20) {
    return `21–${pageSize - 1}`;
  }
  return getCountBucket(count);
};
