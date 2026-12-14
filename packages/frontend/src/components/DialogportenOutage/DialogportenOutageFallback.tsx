import { Article, Heading, PageBase, Section, Typography } from '@altinn/altinn-components';
import { useTranslation } from 'react-i18next';
import type { DialogportenOutageKind } from '../../api/outage/dialogportenOutage.ts';
import { getInfoPortalLink } from '../../auth/url.ts';
import { usePageTitle } from '../../hooks/usePageTitle.ts';

const COPY_KEYS: Record<DialogportenOutageKind, { title: string; body: string }> = {
  maintenance: { title: 'outage.maintenance.title', body: 'outage.maintenance.body' },
  error: { title: 'outage.error.title', body: 'outage.error.body' },
};

export const DialogportenOutageFallback = ({ kind }: { kind: DialogportenOutageKind }) => {
  const { t, i18n } = useTranslation();
  const copy = COPY_KEYS[kind];
  const title = t(copy.title);

  usePageTitle({ baseTitle: title });

  return (
    <PageBase>
      <Article>
        <Section as="header" spacing={2}>
          <Heading as="h1" size="xl">
            {title}
          </Heading>
          <Typography>
            <p>{t(copy.body)}</p>
            <ul>
              <li>
                <a href={getInfoPortalLink('serviceAnnouncements', i18n.language)}>
                  {t('outage.service_announcements_link')}
                </a>
              </li>
            </ul>
          </Typography>
        </Section>
      </Article>
    </PageBase>
  );
};
