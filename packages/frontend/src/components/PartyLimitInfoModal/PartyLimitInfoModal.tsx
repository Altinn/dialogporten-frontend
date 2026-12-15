import { Button, ButtonGroup, Checkbox, Modal, ModalBody, ModalHeader, Typography } from '@altinn/altinn-components';
import { type ReactNode, useState } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { getInfoPortalLink } from '../../auth';

const HelpLink = ({ children }: { children?: ReactNode }) => {
  const { i18n } = useTranslation();
  return (
    <a
      href={getInfoPortalLink('inboxSearchHelp', i18n.language)}
      target="_blank"
      rel="noreferrer"
      onClick={() => trackExternalLinkClick('help', 'party_limit_modal')}
    >
      {children}
    </a>
  );
};

export interface PartyLimitInfoModalProps {
  isOpen: boolean;
  onClose: (dontShowAgain: boolean) => void;
  partyLimit: number;
}

export const PartyLimitInfoModal = ({ isOpen, onClose, partyLimit }: PartyLimitInfoModalProps) => {
  const { t } = useTranslation();
  const [dontShowAgain, setDontShowAgain] = useState(false);
  const title = t('party_limit_info.modal_title');

  const handleClose = () => onClose(dontShowAgain);

  return (
    <Modal aria-label={title} padding={0} spacing={0} open={isOpen} onClose={handleClose}>
      <ModalHeader title={title} onClose={handleClose} closeTitle={t('word.close')} />
      <ModalBody>
        <Typography>
          <p>{t('party_limit_info.modal_description', { max: partyLimit })}</p>
          <ul>
            <li>{t('party_limit_info.modal_bullet_select_page')}</li>
            <li>{t('party_limit_info.modal_bullet_select_parties', { max: partyLimit })}</li>
            <li>{t('party_limit_info.modal_bullet_add_service_filter')}</li>
          </ul>
        </Typography>

        <Checkbox
          checked={dontShowAgain}
          onChange={(e) => setDontShowAgain(e.target.checked)}
          label={t('party_limit_info.modal_dont_show_again')}
        />

        <Typography>
          <p>
            <Trans i18nKey="party_limit_info.modal_read_more" components={{ a: <HelpLink /> }} />
          </p>
        </Typography>

        <ButtonGroup>
          <Button color="company" onClick={handleClose}>
            {t('party_limit_info.modal_confirm')}
          </Button>
        </ButtonGroup>
      </ModalBody>
    </Modal>
  );
};
