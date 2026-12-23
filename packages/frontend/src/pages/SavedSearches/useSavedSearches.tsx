import {
  type BookmarkSettingsGroupProps,
  type BookmarkSettingsItemProps,
  type BookmarkSettingsListProps,
  type FilterState,
  useSnackbar,
} from '@altinn/altinn-components';
import { MagnifyingGlassIcon, PencilIcon, TrashIcon } from '@navikt/aksel-icons';
import { useQueryClient } from '@tanstack/react-query';
import type { SavedSearchData, SavedSearchesFieldsFragment, SavedSearchesQuery } from 'bff-types-generated';
import { useCallback, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, type LinkProps, useNavigate } from 'react-router';
import { Analytics } from '../../analytics/analytics.ts';
import { ANALYTICS_EVENTS } from '../../analytics/analyticsEvents.ts';
import type { InboxViewType } from '../../api/hooks/useDialogs.tsx';
import { useParties } from '../../api/hooks/useParties.ts';
import { useFilterServiceResources } from '../../api/hooks/useServiceResource.ts';
import { createSavedSearch, deleteSavedSearch, fetchSavedSearches, updateSavedSearch } from '../../api/queries.ts';
import { useAuthenticatedQuery } from '../../auth/useAuthenticatedQuery.ts';
import { QUERY_KEYS } from '../../constants/queryKeys.ts';
import { useErrorLogger } from '../../hooks/useErrorLogger';
import { useDateFnsLocale } from '../../i18n/useDateFnsLocale.tsx';
import { buildOrganizationMap } from '../../utils/organizations.ts';
import type { PartyGroup } from '../Inbox/queryParams.ts';
import { useOrganizations } from '../Inbox/useOrganizations.ts';
import { PageRoutes } from '../routes.ts';
import { buildCurrentStateURL, buildSavedSearchURL } from './bookmarkURL.ts';
import {
  buildFilterParams,
  createSelectionFilters,
  fromPathToViewType,
  getSavedSearchSelection,
  hasServiceFilter,
} from './searchUtils.ts';

interface UseSavedSearchesOutput {
  savedSearches: SavedSearchesFieldsFragment[];
  isSuccess: boolean;
  isCTALoading: boolean;
  isLoading: boolean;
  currentPartySavedSearches: SavedSearchesFieldsFragment[] | undefined;
  saveSearch: (props: HandleSaveSearchProps) => Promise<string | undefined>;
  onDeleteSavedSearch: (id: string) => Promise<void>;
  items: BookmarkSettingsListProps['items'];
  groups: BookmarkSettingsListProps['groups'];
  description?: string;
  openedSavedSearch?: string | null;
  onCloseSavedSearch: () => void;
  onSaveSearch?: (id: string, title: string) => void;
}

interface HandleSaveSearchProps {
  filters: FilterState;
  partyURIs: string[];
  enteredSearchValue: string;
  viewType: InboxViewType;
  name?: string;
}

const randomString = () => {
  return Math.random()
    .toString(36)
    .slice(2, 2 + Math.floor(Math.random() * 11));
};

export const convertFilterStateToFilters = (filters: FilterState): Array<{ id: string; value: string }> => {
  return Object.entries(filters).flatMap(([key, values]) => {
    if (Array.isArray(values)) {
      return values.map((value) => ({ id: key, value: String(value) }));
    }
    return [];
  });
};

export const convertFiltersToFilterState = (
  filters?:
    | Array<{
        __typename?: 'SearchDataValueFilter';
        id?: string | null;
        value?: string | null;
      } | null>
    | null
    | undefined,
): FilterState => {
  const result: FilterState = {};
  if (!filters) return result;

  for (const filter of filters) {
    if (!filter?.id || !filter.value) continue;

    if (filter?.id && typeof filter.value !== 'undefined') {
      if (!result[filter.id]) {
        result[filter.id] = [];
      }
      result[filter.id]!.push(filter.value);
    }
  }

  return result;
};

export const filterSavedSearches = (
  savedSearches: SavedSearchesFieldsFragment[],
  selectedPartyIds: string[],
  selectedGroup: PartyGroup | null = null,
): SavedSearchesFieldsFragment[] => {
  return (savedSearches ?? []).filter((savedSearch) => {
    const selection = getSavedSearchSelection(savedSearch);
    if (selection?.group) {
      return selectedGroup === selection.group;
    }
    if (selection?.party) {
      return !selectedGroup && selectedPartyIds.includes(selection.party);
    }

    if (!savedSearch?.data.urn?.length) {
      return true;
    }

    if (savedSearch?.data?.urn?.length > 0) {
      return selectedPartyIds.includes(savedSearch.data.urn[0]!);
    }

    if (selectedPartyIds?.length !== savedSearch?.data?.urn?.length) {
      return false;
    }

    return selectedPartyIds?.every((party) => savedSearch?.data?.urn?.includes(party));
  });
};

const savedSearchesQueryOptions = (selectedPartyIds?: string[], enabled = true) => ({
  queryKey: [QUERY_KEYS.SAVED_SEARCHES, selectedPartyIds],
  queryFn: fetchSavedSearches,
  retry: 3,
  staleTime: 1000 * 60 * 20,
  enabled: enabled && !!selectedPartyIds && selectedPartyIds.length > 0,
});

export const useSavedSearchesCount = (selectedPartyIds?: string[], enabled = true): number => {
  const { data } = useAuthenticatedQuery<SavedSearchesQuery>(savedSearchesQueryOptions(selectedPartyIds, enabled));
  return data?.savedSearches?.length ?? 0;
};

interface UseSavedSearchesOptions {
  resolveServiceTitles?: boolean;
}

export const useSavedSearches = (
  selectedPartyIds?: string[],
  { resolveServiceTitles = false }: UseSavedSearchesOptions = {},
): UseSavedSearchesOutput => {
  const [isCTALoading, setIsCTALoading] = useState<boolean>(false);
  const [openedSavedSearch, setOpenedSavedSearch] = useState<string | null>(null);
  const { organizations } = useOrganizations();
  const orgMap = useMemo(() => buildOrganizationMap(organizations), [organizations]);
  const { currentEndUser, setSelectedPartyIds, setSelectedParties, partyGraph, selectedGroup } = useParties();
  const { locale } = useDateFnsLocale();
  const navigate = useNavigate();

  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { openSnackbar } = useSnackbar();
  const { logError } = useErrorLogger();

  const { data, isLoading, isSuccess } = useAuthenticatedQuery<SavedSearchesQuery>(
    savedSearchesQueryOptions(selectedPartyIds),
  );

  const endUsersSavedSearches = (data?.savedSearches ?? []) as SavedSearchesFieldsFragment[];
  const { serviceResourceById } = useFilterServiceResources({
    enabled: resolveServiceTitles && endUsersSavedSearches.some(hasServiceFilter),
  });
  const currentPartySavedSearches = filterSavedSearches(endUsersSavedSearches, selectedPartyIds || [], selectedGroup);

  const saveSearch = async ({
    filters,
    partyURIs,
    enteredSearchValue,
    viewType,
    name,
  }: HandleSaveSearchProps): Promise<string | undefined> => {
    try {
      setIsCTALoading(true);
      const data: SavedSearchData = {
        filters: [
          ...convertFilterStateToFilters(filters),
          ...createSelectionFilters(selectedGroup, selectedPartyIds?.[0]),
        ],
        urn: partyURIs,
        searchString: enteredSearchValue,
        fromView: PageRoutes[viewType],
      };
      const result = await createSavedSearch(name ?? '', data);

      Analytics.trackEvent(ANALYTICS_EVENTS.SAVED_SEARCH_CREATE_SUCCESS, {
        'search.viewType': viewType,
        'search.hasSearchString': !!enteredSearchValue,
        'search.searchStringLength': enteredSearchValue?.length || 0,
        'search.partyCount': partyURIs?.length || 0,
        'search.filterCount': Object.keys(filters).length,
      });

      openSnackbar({
        message: t('savedSearches.saved_success'),
        color: 'company',
      });
      return result.createSavedSearch?.id.toString();
    } catch (error) {
      openSnackbar({
        message: t('savedSearches.saved_error'),
        color: 'danger',
      });
      logError(
        error as Error,
        {
          context: 'useSavedSearches.saveSearch',
          data,
        },
        'Failed to create saved search',
      );
    } finally {
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SAVED_SEARCHES] });
      setIsCTALoading(false);
    }
  };

  const onDeleteSavedSearch = async (id: string) => {
    setIsCTALoading(true);
    try {
      const savedSearchId = Number.parseInt(id);
      const result = await deleteSavedSearch(savedSearchId);
      if (!result.deleteSavedSearch?.success) {
        throw new Error('Failed to delete saved search');
      }

      Analytics.trackEvent(ANALYTICS_EVENTS.SAVED_SEARCH_DELETE_SUCCESS, {
        'search.id': savedSearchId,
      });

      openSnackbar({
        message: t('savedSearches.deleted_success'),
        color: 'company',
      });
      await queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SAVED_SEARCHES] });
    } catch (error) {
      logError(
        error as Error,
        {
          context: 'useSavedSearches.deleteSavedSearch',
          savedSearchId: id,
        },
        'Failed to delete saved search',
      );
      openSnackbar({
        message: t('savedSearches.delete_failed'),
        color: 'danger',
      });
    } finally {
      setIsCTALoading(false);
    }
  };

  const handleSaveTitle = async (id: string, name: string) => {
    try {
      const savedSearchId = Number.parseInt(id);
      const result = await updateSavedSearch(savedSearchId, name ?? '');
      if (!result.updateSavedSearch?.success) {
        throw new Error('Failed to update saved search');
      }

      if (name) {
        Analytics.trackEvent(ANALYTICS_EVENTS.SAVED_SEARCH_TITLE_UPDATE_SUCCESS, {
          'search.id': id,
          'search.newTitleLength': name?.length || 0,
        });
      }

      openSnackbar({
        message: t('savedSearches.update_success'),
        color: 'company',
      });
      void queryClient.invalidateQueries({ queryKey: [QUERY_KEYS.SAVED_SEARCHES] });
    } catch {
      openSnackbar({
        message: t('savedSearches.update_failed'),
        color: 'danger',
      });
    }
  };

  const getSavedSearchGroupId = useCallback(
    (savedSearch: SavedSearchesFieldsFragment): string => {
      const selection = getSavedSearchSelection(savedSearch);
      if (selection?.group) return 'all-organizations';
      if (selection?.party) return selection.party;
      const urn = savedSearch.data?.urn;
      if (!urn?.length) return 'personal';
      if (urn.length === 1 && urn[0] === currentEndUser?.party) return 'personal';
      if (urn.length === 1) return urn[0]!;
      return 'all-organizations';
    },
    [currentEndUser?.party],
  );

  const groups: Record<string, BookmarkSettingsGroupProps> = useMemo(() => {
    const result: Record<string, BookmarkSettingsGroupProps> = {
      personal: { title: t('savedSearches.groups.personal') },
      'all-organizations': { title: t('savedSearches.groups.all_organizations') },
    };

    for (const savedSearch of endUsersSavedSearches) {
      const groupId = getSavedSearchGroupId(savedSearch);
      if (groupId !== 'personal' && groupId !== 'all-organizations' && !result[groupId]) {
        result[groupId] = { title: partyGraph.partyByUrn.get(groupId)?.name ?? groupId };
      }
    }
    return result;
  }, [endUsersSavedSearches, getSavedSearchGroupId, partyGraph, t]);

  if (isLoading) {
    const items = Array.from({ length: 3 }, (_, i) => ({
      id: 'loading-' + i.toString(),
      title: t('savedSearches.loading_saved_searches') + randomString(),
    }));
    return {
      items,
      groups,
      isLoading: true,
      savedSearches: endUsersSavedSearches,
      isSuccess,
      currentPartySavedSearches,
      isCTALoading,
      saveSearch,
      onDeleteSavedSearch,
      onCloseSavedSearch: () => setOpenedSavedSearch(null),
    };
  }

  if (isSuccess && !endUsersSavedSearches?.length) {
    return {
      isLoading: false,
      description: t('savedSearches.noSearchesFound'),
      items: [],
      groups,
      savedSearches: endUsersSavedSearches,
      isSuccess,
      currentPartySavedSearches,
      isCTALoading,
      saveSearch,
      onDeleteSavedSearch,
      onCloseSavedSearch: () => setOpenedSavedSearch(null),
    };
  }

  const items: BookmarkSettingsItemProps[] = endUsersSavedSearches.map((savedSearch) => {
    const bookmarkLink = buildSavedSearchURL(savedSearch);
    const searchId = savedSearch.id.toString();
    const groupId = getSavedSearchGroupId(savedSearch);
    const params = buildFilterParams(savedSearch, { organizations: orgMap, serviceResourceById, locale, t });
    /* PartyId for person users cannot be exposed in url because in risk of leaking sensitive info */
    const selection = getSavedSearchSelection(savedSearch);
    const isPersonBookmark =
      !selection &&
      savedSearch?.data?.urn?.length === 1 &&
      savedSearch.data?.urn[0]?.includes('urn:altinn:person:identifier-no:');
    const bookmarkPartyUrn =
      selection?.party ?? (!selection && savedSearch?.data?.urn?.length === 1 ? savedSearch.data.urn[0] : undefined);
    return {
      id: searchId,
      groupId,
      title: savedSearch.name || '',
      'aria-label': !savedSearch.name && t('filter_bar.saved_search'),
      onClick: () => {
        if (isPersonBookmark && savedSearch?.data?.urn?.[0]) {
          setSelectedPartyIds([savedSearch?.data?.urn?.[0]], null);
        } else if (!isPersonBookmark && bookmarkPartyUrn) {
          const party = partyGraph.partyByUrn.get(bookmarkPartyUrn);
          if (party) {
            setSelectedParties([party]);
          }
        }
      },
      as: (props: LinkProps) => <Link {...props} to={bookmarkLink} />,
      contextMenu: {
        id: `menu-saved-search-${savedSearch.id}`,
        label: savedSearch.name || t('filter_bar.saved_search'),
        items: [
          {
            id: `menu-saved-search-${savedSearch.id}-link`,
            groupId: '1',
            title: t('savedSearches.use_search'),
            icon: MagnifyingGlassIcon,
            onClick: () => {
              if (isPersonBookmark && savedSearch?.data?.urn?.[0]) {
                setSelectedPartyIds([savedSearch?.data?.urn?.[0]], null);
              }
              navigate(
                `${buildCurrentStateURL(convertFiltersToFilterState(savedSearch.data?.filters ?? []), savedSearch.data?.searchString ?? '', fromPathToViewType(savedSearch.data?.fromView ?? '') ?? 'inbox')}`,
              );
            },
          },
          {
            id: `menu-saved-search-${savedSearch.id}-edit`,
            groupId: '2',
            title: t('savedSearches.edit_title'),
            icon: PencilIcon,
            onClick: () => {
              setOpenedSavedSearch(savedSearch.id.toString());
            },
          },
          {
            id: `menu-saved-search-${savedSearch.id}-delete`,
            groupId: '2',
            title: t('savedSearches.delete_search_menu'),
            icon: TrashIcon,
            onClick: () => {
              void onDeleteSavedSearch(savedSearch.id.toString());
            },
          },
        ],
      },
      removeButton: {
        children: t('savedSearches.delete_search'),
        onClick: () => {
          void onDeleteSavedSearch(savedSearch.id.toString());
        },
      },
      params,
    };
  });

  return {
    savedSearches: endUsersSavedSearches,
    isLoading,
    isSuccess,
    currentPartySavedSearches,
    isCTALoading,
    saveSearch,
    onDeleteSavedSearch: onDeleteSavedSearch,
    items,
    groups,
    onCloseSavedSearch: () => setOpenedSavedSearch(null),
    openedSavedSearch,
    onSaveSearch: handleSaveTitle,
  };
};
