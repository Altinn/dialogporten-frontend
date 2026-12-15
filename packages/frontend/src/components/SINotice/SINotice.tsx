import { NotificationItem } from '@altinn/altinn-components';
import { PersonCircleIcon } from '@navikt/aksel-icons';
import { type ComponentProps, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { useSelfIdentifiedUserType } from '../../api/hooks/usePartiesSelectors.ts';
import { getAltinn2AccountLink } from '../../auth';

const SI_NOTICE_DISMISSED_KEY = 'si-notice:email-connect:dismissed';

const Altinn2AccountLink = ({ href, onClick, ...props }: ComponentProps<'a'>) => (
  <a
    {...props}
    href={href}
    onClick={(event) => {
      trackExternalLinkClick('access_management', 'si_notice');
      onClick?.(event);
    }}
  />
);

export const SINotice = () => {
  const { t } = useTranslation();
  const selfIdentifiedUserType = useSelfIdentifiedUserType();
  const [dismissed, setDismissed] = useState<boolean>(
    () => typeof window !== 'undefined' && window.localStorage.getItem(SI_NOTICE_DISMISSED_KEY) === 'true',
  );

  const handleDismiss = () => {
    window.localStorage.setItem(SI_NOTICE_DISMISSED_KEY, 'true');
    setDismissed(true);
  };

  if (selfIdentifiedUserType !== 'Email' || dismissed) return null;

  return (
    <NotificationItem
      id="si-banner-warning"
      as={Altinn2AccountLink}
      href={getAltinn2AccountLink()}
      icon={PersonCircleIcon}
      title={t('inbox.si_notice.email.title')}
      description={t('inbox.si_notice.add_account.description')}
      variant="tinted"
      dismissable
      onDismiss={handleDismiss}
    />
  );
};
