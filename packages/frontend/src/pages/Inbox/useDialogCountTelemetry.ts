import { useEffect } from 'react';
import { getDialogCountBucket } from '../../analytics/countBucket.ts';
import { setPageViewProperties } from '../../analytics/pageViewProperties.ts';
import { DIALOG_PAGE_SIZE } from '../../api/hooks/useDialogs.tsx';

interface UseDialogCountTelemetryProps {
  isTracked: boolean;
  firstPage: { dialogCount: number; hasNextPage: boolean } | undefined;
}

export const useDialogCountTelemetry = ({ isTracked, firstPage }: UseDialogCountTelemetryProps) => {
  const bucket =
    isTracked && firstPage
      ? getDialogCountBucket(firstPage.dialogCount, DIALOG_PAGE_SIZE, firstPage.hasNextPage)
      : undefined;

  useEffect(() => {
    setPageViewProperties(bucket ? { 'inbox.dialogCountBucket': bucket } : null);
  }, [bucket]);
};
