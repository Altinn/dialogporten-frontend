import { Button, Modal, Typography } from '@altinn/altinn-components';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import styles from './confirmSetPreselectedActorModal.module.css';
import type { PreselectedActorModalProps, PreselectedPartyOperationType } from './PartiesOverviewPage';

interface ConfirmSetPreselectedActorModalProps {
  showActor: PreselectedActorModalProps | null;
  onClose: () => void;
  onConfirm: (partyUuid: string, operationType: PreselectedPartyOperationType) => Promise<void>;
}

export const ConfirmSetPreselectedActorModal = ({
  showActor,
  onClose,
  onConfirm,
}: ConfirmSetPreselectedActorModalProps) => {
  const { t } = useTranslation();
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!showActor) return null;

  const title =
    showActor.operation === 'set' ? t('profile.set_preselected_party') : t('profile.unset_preselected_party');

  const handleConfirm = async () => {
    if (isSubmitting || !showActor?.party?.uuid) return;
    setIsSubmitting(true);
    try {
      await onConfirm(showActor.party.uuid, showActor.operation);
      onClose();
    } catch {
      // Error is logged in the mutation handler
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal aria-label={title} open={!!showActor} onClose={onClose} closedBy="none">
      <Typography>
        <h1>{title}</h1>
        <p>
          {showActor.operation === 'set'
            ? t('profile.parties.confirm_set_preselected_actor', { name: showActor?.party?.name })
            : t('profile.parties.confirm_unset_preselected_actor', { name: showActor?.party?.name })}
        </p>
      </Typography>
      <div className={styles.buttonGroupContainer}>
        <Button onClick={handleConfirm} loading={isSubmitting} type="button">
          {showActor.operation === 'set'
            ? t('profile.parties.confirm_set_preselected_actor_button')
            : t('profile.parties.confirm_unset_preselected_actor_button')}
        </Button>
        <Button onClick={onClose} variant="outline" disabled={isSubmitting} type="button">
          {t('profile.parties.cancel')}
        </Button>
      </div>
    </Modal>
  );
};
