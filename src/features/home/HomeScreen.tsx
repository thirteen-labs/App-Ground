import { useState } from 'react';
import { View } from 'react-native';

import { HomeHeader } from './HomeHeader';
import { MediaCategoryPills } from './MediaCategoryPills';
import { MediaDetail } from './MediaDetail';
import { MediaResults } from './MediaResults';
import { normalizeError, searchMedia } from './mediaProbe';
import { SearchBar } from './SearchBar';
import { SettingsPanel } from './SettingsPanel';
import { useMediaDetail } from './useMediaDetail';
import { useMediaProbe, type ProbeState } from './useMediaProbe';

export const HomeScreen = () => {
  const { state, selected, selectCategory, refresh, requestAccessAndRefresh } =
    useMediaProbe('music');
  const { detail, open, close } = useMediaDetail();
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState('');
  const [searchState, setSearchState] = useState<ProbeState>({ status: 'ready', rows: [] });
  const [settingsVisible, setSettingsVisible] = useState(false);

  const openSearch = () => {
    setSearching(true);
  };

  const closeSearch = () => {
    setSearching(false);
    setQuery('');
    setSearchState({ status: 'ready', rows: [] });
  };

  const runSearch = () => {
    const trimmed = query.trim();

    if (trimmed.length === 0) {
      return;
    }

    setSearchState({ status: 'loading' });

    searchMedia(trimmed)
      .then((rows) => setSearchState({ status: 'ready', rows }))
      .catch((error: unknown) => setSearchState({ status: 'error', error: normalizeError(error) }));
  };

  const handleRowPress = (row: { type: string }) => {
    if (row.type !== 'folder') {
      open(row as never);
    }
  };

  return (
    <View className="flex-1 bg-surface">
      <HomeHeader
        title="App Ground"
        onSearch={openSearch}
        onSettings={() => setSettingsVisible(true)}
      />

      {searching ? (
        <SearchBar value={query} onChange={setQuery} onSubmit={runSearch} onCancel={closeSearch} />
      ) : (
        <MediaCategoryPills selected={selected} onSelect={selectCategory} />
      )}

      <MediaResults
        state={searching ? searchState : state}
        onRetry={searching ? runSearch : refresh}
        onRequestAccess={() => {
          void requestAccessAndRefresh();
        }}
        onRowPress={handleRowPress}
      />

      {detail && <MediaDetail item={detail} onClose={close} />}

      <SettingsPanel visible={settingsVisible} onClose={() => setSettingsVisible(false)} />
    </View>
  );
};
