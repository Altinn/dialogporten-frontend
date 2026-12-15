import {
  type Color,
  type ContextMenuProps,
  DialogLayout,
  type MenuItemProps,
  type PageMenuProps,
} from '@altinn/altinn-components';
import { ArrowRedoIcon, ClockDashedIcon, EnvelopeClosedIcon, InformationSquareIcon } from '@navikt/aksel-icons';
import { useQueryClient } from '@tanstack/react-query';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, type LinkProps, useLocation, useParams } from 'react-router';
import { Analytics } from '../../analytics/analytics.ts';
import { ANALYTICS_EVENTS } from '../../analytics/analyticsEvents.ts';
import { getExternalLinkMenuItem } from '../../analytics/externalLinkMenuItem.tsx';
import { navigationViaState } from '../../analytics/navigationVia.ts';
import { useDialogById } from '../../api/hooks/useDialogById.tsx';
import { useDialogByIdSubscription } from '../../api/hooks/useDialogByIdSubscription.ts';
import { useParties } from '../../api/hooks/useParties.ts';
import type { ActivityLogOpenSource } from '../../components/ActivityLog/useActivityLogTelemetry.ts';
import { DialogAccessInfoModal } from '../../components/DialogAccessInfoModal/DialogAccessInfoModal.tsx';
import { DialogDetails } from '../../components/DialogDetails/DialogDetails.tsx';
import { ForwardDialogModal } from '../../components/ForwardDialogModal/ForwardDialogModal.tsx';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { useFeatureFlag } from '../../featureFlags/useFeatureFlag.ts';
import { usePageTitle } from '../../hooks/usePageTitle.ts';
import { useDelegation } from './useDelegation.tsx';
import { useDialogActions } from './useDialogActions.tsx';

export const DialogDetailsPage = () => {
  const { id: dialogId } = useParams();
  const [activityLogOpenSource, setActivityLogOpenSource] = useState<ActivityLogOpenSource | null>(null);
  const [isAccessInfoOpen, setIsAccessInfoOpen] = useState<boolean>(false);
  const [isSeenByLogOpen, setIsSeenByLogOpen] = useState<boolean>(false);
  const [isForwardOpen, setIsForwardOpen] = useState<boolean>(false);
  const enableForwardByEmail = useFeatureFlag<boolean>('dialogDetails.enableForwardByEmail');
  const { parties } = useParties();
  const { t } = useTranslation();
  const location = useLocation();
  const qc = useQueryClient();
  const {
    dialog,
    isLoading: isLoadingDialog,
    isSuccess,
    isError,
    isAuthLevelTooLow,
    dataUpdatedAt,
    refreshDialogToken,
  } = useDialogById(parties, dialogId);
  const isLoading = isLoadingDialog || (!isSuccess && !isError);
  const displayDialogActions = !!(dialogId && dialog && !isLoading);
  const { delegationHref } = useDelegation(dialogId, dialog?.party, dialog?.org);

  usePageTitle({ baseTitle: dialog?.title || '' });
  const createLabelUpdateActions = useDialogActions();
  const delegationLink = delegationHref
    ? ([
        {
          id: 'delegation-link',
          groupId: 'delegation',
          title: t('altinn.delegate_access'),
          as: getExternalLinkMenuItem('access_management', 'dialog'),
          icon: ArrowRedoIcon,
          href: delegationHref,
        },
      ] as MenuItemProps[])
    : [];
  const forwardByEmailItem =
    enableForwardByEmail && dialog?.serviceResourceType?.toLowerCase() === 'correspondenceservice'
      ? ([
          {
            id: 'forward-by-email',
            groupId: 'forward',
            title: t('dialog.forward.menu_item'),
            as: 'button',
            icon: EnvelopeClosedIcon,
            onClick: () => {
              Analytics.trackEvent(ANALYTICS_EVENTS.DIALOG_FORWARD_OPEN, { 'dialog.id': dialogId ?? '' });
              setIsForwardOpen(true);
            },
          },
        ] as MenuItemProps[])
      : [];
  const seenByLog = dialog?.seenByLog;
  const contextMenu: ContextMenuProps = {
    id: 'dialog-context-menu',
    placement: 'right',
    color: dialog?.receiver.type === 'person' ? 'person' : 'company',
    label: dialog?.title,
    items: [
      ...delegationLink,
      ...forwardByEmailItem,
      ...(dialogId && dialog ? createLabelUpdateActions(dialogId, dialog?.label ?? [], dialog?.unread) : []),
      ...(seenByLog?.items?.length
        ? [
            {
              id: 'seenby-log',
              groupId: 'logs',
              title: seenByLog.title,
              as: 'button' as const,
              icon: seenByLog,
              onClick: () => setIsSeenByLogOpen(true),
            },
          ]
        : []),
      {
        id: 'activity-log',
        groupId: 'logs',
        title: t('dialog.activity_log.title'),
        as: 'button',
        icon: ClockDashedIcon,
        onClick: () => setActivityLogOpenSource('page_menu'),
      },
      {
        id: 'access-info',
        groupId: 'logs',
        title: t('dialog.access_info.menu_item'),
        as: 'button',
        icon: InformationSquareIcon,
        onClick: () => setIsAccessInfoOpen(true),
      },
    ],
  };

  const mountAtRef = useRef<number>(Date.now());

  useEffect(() => {
    mountAtRef.current = Date.now();
  }, []);

  // We intentionally clear all cached main content reference queries for this dialog when leaving `/inbox/:dialogId`.
  // Reason: the expandable content is fetched lazily and keyed by (dialogId, itemId). If we keep it across navigations,
  // it can survive for `gcTime` and be reused on re-entry. For FCE we want each dialog visit to start clean and refetch
  // while still avoiding re-fetches during expand/collapse within the same visit for transmissions.
  useEffect(() => {
    return () => {
      if (!dialogId) return;
      qc.removeQueries({
        queryKey: [QUERY_KEYS.MAIN_CONTENT_REFERENCE, dialogId, dialogId],
        exact: false,
      });
      qc.setQueryData([QUERY_KEYS.CURRENT_DIALOG_TITLE], '');
    };
  }, [qc, dialogId]);

  const dialogTokenIsFreshAfterMount = dataUpdatedAt > mountAtRef.current ? dialog?.dialogToken : undefined;
  const { onMessageEvent } = useDialogByIdSubscription(dialog?.id, dialogTokenIsFreshAfterMount, refreshDialogToken);
  const previousPath = (location?.state?.fromView ?? '/') + location.search;
  const labelActions = dialogId && dialog ? createLabelUpdateActions(dialogId, dialog.label, dialog.unread) : [];

  return (
    <DialogLayout
      color={dialog?.receiver?.type as Color}
      backButton={{
        label: t('word.back'),
        as: (props: LinkProps) => (
          <Link {...props} to={previousPath} state={{ scrollToId: dialogId, ...navigationViaState('back_button') }} />
        ),
      }}
      pageMenu={
        { items: displayDialogActions ? [...delegationLink, ...labelActions] : delegationLink } as PageMenuProps
      }
      contextMenu={displayDialogActions ? contextMenu : undefined}
    >
      <DialogDetails
        dialogToken={dialogTokenIsFreshAfterMount}
        dialog={dialog}
        isLoading={isLoading}
        onMessageEvent={onMessageEvent}
        isAuthLevelTooLow={isAuthLevelTooLow}
        activityModalProps={{
          openSource: activityLogOpenSource,
          setOpenSource: setActivityLogOpenSource,
        }}
        seenByLogModalProps={{
          isOpen: isSeenByLogOpen,
          setIsOpen: setIsSeenByLogOpen,
        }}
        onAccessInfoClick={() => setIsAccessInfoOpen(true)}
      />
      <DialogAccessInfoModal
        dialogId={dialogId}
        title={dialog?.title}
        isOpen={isAccessInfoOpen}
        onClose={() => setIsAccessInfoOpen(false)}
      />
      <ForwardDialogModal
        dialogId={dialogId}
        dialogToken={dialog?.dialogToken}
        attachmentCount={dialog?.attachments.items.length ?? 0}
        refreshDialogToken={refreshDialogToken}
        canDelegate={!!delegationHref}
        isOpen={isForwardOpen}
        onClose={() => setIsForwardOpen(false)}
      />
    </DialogLayout>
  );
};
