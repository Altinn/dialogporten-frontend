import { Article, ArticleHeader, Button, PageBase, Typography } from '@altinn/altinn-components';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router';
import { trackExternalLinkClick } from '../../analytics/externalLinkClick.ts';
import { getInfoPortalLink } from '../../auth';
import { usePageTitle } from '../../hooks/usePageTitle.ts';

export const ErrorPage = () => {
  const location = useLocation();
  const { componentName } = location.state || { componentName: 'Unknown Component' };
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  usePageTitle({ baseTitle: t('word.error') });

  const handleGoBack = () => {
    navigate(-1);
  };

  const getTranslatedComponentName = (name: string) => {
    const translationKey = `component.${name.toLowerCase().replace(/\s+/g, '_')}`;
    const translated = t(translationKey);
    return translated === translationKey ? name : translated;
  };

  const translatedComponentName = getTranslatedComponentName(componentName);

  return (
    <PageBase>
      <Article>
        <ArticleHeader title={t('error.unexpected_error_in', { componentName: translatedComponentName })}>
          <Typography>
            <p>
              {t('error.check_status_on')}{' '}
              <a
                target="_blank"
                href={getInfoPortalLink('serviceAnnouncements', i18n.language)}
                rel="noreferrer"
                onClick={() => trackExternalLinkClick('info_portal', 'error_page')}
              >
                {t('error.service_status')}
              </a>
            </p>
            <p>
              {t('word.or')} <Button onClick={handleGoBack}>{t('error.go_back')}</Button>
            </p>
          </Typography>
        </ArticleHeader>
      </Article>
    </PageBase>
  );
};
