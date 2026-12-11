import { containsDigits, containsLetters, countWords } from '../utils/text.ts';
import { Analytics } from './analytics.ts';
import { ANALYTICS_EVENTS } from './analyticsEvents.ts';

export type SearchOption = 'text_only' | 'text_with_filters';
export type SearchKind = 'text' | 'number' | 'mixed';
export type SearchWordCount = '1' | '2' | '3+';

export const getSearchKind = (searchValue: string): SearchKind | null => {
  const hasLetters = containsLetters(searchValue);
  const hasDigits = containsDigits(searchValue);
  if (hasLetters && hasDigits) return 'mixed';
  if (hasLetters) return 'text';
  if (hasDigits) return 'number';
  return null;
};

export const getSearchWordCount = (wordCount: number): SearchWordCount => {
  if (wordCount === 1) return '1';
  if (wordCount === 2) return '2';
  return '3+';
};

export const trackSearchSubmit = (option: SearchOption, searchValue: string, activeFilters: string[]) => {
  const kind = getSearchKind(searchValue);
  if (!kind) return;

  Analytics.trackEvent(ANALYTICS_EVENTS.INBOX_SEARCH_SUBMIT, {
    'search.option': option,
    'search.kind': kind,
    'search.wordCount': getSearchWordCount(countWords(searchValue)),
    'search.activeFilters': option === 'text_only' ? '' : activeFilters.join(','),
  });
};
