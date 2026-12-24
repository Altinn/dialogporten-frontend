import { vitest } from 'vitest';
import { i18n } from '../src/i18n/config';

i18n.init();
window.scrollTo = vitest.fn();
if (!('getAnimations' in document)) {
  Object.defineProperty(document, 'getAnimations', {
    configurable: true,
    value: () => [],
  });
}
if (typeof globalThis.ResizeObserver === 'undefined') {
  globalThis.ResizeObserver = class ResizeObserver {
    // biome-ignore lint/complexity/noUselessConstructor: Match the browser constructor signature in the test stub.
    constructor(_callback: ResizeObserverCallback) {}

    observe() {}
    unobserve() {}
    disconnect() {}
  };
}
if (typeof HTMLElement.prototype.showPopover !== 'function') {
  // jsdom hides popovers by default. The polyfill marks open popovers with a class.
  const popoverStyles = new CSSStyleSheet();
  popoverStyles.replaceSync(':where([popover].\\:popover-open) { display: block; }');
  document.adoptedStyleSheets.push(popoverStyles);
}

const cssNamespace = globalThis as unknown as { CSS?: { escape?: (value: string) => string } };
if (typeof cssNamespace.CSS?.escape !== 'function') {
  cssNamespace.CSS = {
    ...cssNamespace.CSS,
    escape: (value: string) => String(value).replace(/[^\w\u00A0-\uFFFF-]/g, (char) => `\\${char}`),
  };
}
