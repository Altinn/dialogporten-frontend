let pageViewProperties: { pathname: string; properties: Record<string, string> } | null = null;

export const setPageViewProperties = (properties: Record<string, string> | null) => {
  pageViewProperties = properties ? { pathname: window.location.pathname, properties } : null;
};

export const takePageViewProperties = (pathname: string): Record<string, string> => {
  if (pageViewProperties?.pathname !== pathname) {
    return {};
  }
  const { properties } = pageViewProperties;
  pageViewProperties = null;
  return properties;
};
