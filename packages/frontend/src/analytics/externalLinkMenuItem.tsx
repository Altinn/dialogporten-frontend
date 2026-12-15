import type { MenuItemProps } from '@altinn/altinn-components';
import type { FC } from 'react';
import { type ExternalLinkSource, type ExternalLinkTarget, trackExternalLinkClick } from './externalLinkClick.ts';

const externalLinkMenuItems = new Map<string, FC<MenuItemProps>>();

export const getExternalLinkMenuItem = (target: ExternalLinkTarget, source: ExternalLinkSource): FC<MenuItemProps> => {
  const key = `${target}:${source}`;
  const existing = externalLinkMenuItems.get(key);
  if (existing) {
    return existing;
  }
  const ExternalLinkMenuItem: FC<MenuItemProps> = ({ href, onChange, onClick, ...props }) => (
    <a
      {...props}
      href={href}
      onClick={() => {
        trackExternalLinkClick(target, source);
        onClick?.();
      }}
    />
  );
  externalLinkMenuItems.set(key, ExternalLinkMenuItem);
  return ExternalLinkMenuItem;
};
