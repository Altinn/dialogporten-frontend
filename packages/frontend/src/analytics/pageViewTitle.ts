export interface PageViewContext {
  hasSearch: boolean;
  filterKeys: string[];
}

let pageViewContext: (PageViewContext & { pathname: string }) | null = null;

export const setPageViewContext = (context: PageViewContext) => {
  pageViewContext = { pathname: window.location.pathname, ...context };
};

export const getPageViewTitle = (pageName: string, pathname: string): string => {
  const context = pageViewContext;
  const isContextFromThisPage = context?.pathname === pathname;
  if (!isContextFromThisPage) {
    return pageName;
  }

  const titleParts = [pageName];
  if (context.hasSearch) {
    titleParts.push('Search');
  }
  if (context.filterKeys.length > 0) {
    titleParts.push(`Filters: ${context.filterKeys.join(', ')}`);
  }
  return titleParts.join(' + ');
};
