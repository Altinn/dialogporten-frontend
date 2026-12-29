import { describe, expect, it, vi } from 'vitest';
import en from '../../i18n/resources/en.json';
import nb from '../../i18n/resources/nb.json';
import nn from '../../i18n/resources/nn.json';
import { PageRoutes } from '../../pages/routes.ts';
import { getPageRouteTitle } from './pageRouteToTitle.ts';

vi.mock('i18next', () => ({ t: (key: string) => key }));

describe('getPageRouteTitle', () => {
  it.each(Object.values(PageRoutes))('has a translated title, or none, for %s', (route) => {
    const key = getPageRouteTitle(route);
    if (!key) return;

    for (const resources of [nb, nn, en]) {
      expect(resources).toHaveProperty([key]);
    }
  });
});
