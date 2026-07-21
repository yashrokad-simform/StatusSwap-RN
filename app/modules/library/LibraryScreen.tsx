import React, { type ReactElement } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Avatar,
  BottomNavigation,
  BottomSheet,
  Button,
  Chip,
  ConfirmationDialog,
  Divider,
  EmptyState,
  Header,
  Icon,
  IconButton,
  ListItem,
  SearchField,
  Skeleton,
  Text,
  Toast,
  type ColorToken,
  type IconName
} from '../../components';
import { useTheme } from '../../hooks';
import styleSheet from './LibraryStyles';
import useLibrary, { type LibraryProject, type LibraryStatus } from './useLibrary';
import { APP_TABS, KIND_ICON, handleTabPress } from '../shared';

const FILTERS = ['All', 'Audio', 'Video', 'Link', 'Ready', 'Processing'];
const STATUS_COLOR: Record<LibraryStatus, ColorToken> = {
  Exported: 'textSecondary',
  Processing: 'accent',
  'Ready to Review': 'success'
};
const MENU_ACTIONS: { label: string; icon: IconName; danger?: boolean }[] = [
  { icon: 'external-link', label: 'Open' },
  { icon: 'refresh-cw', label: 'Re-Run' },
  { icon: 'share-2', label: 'Share' },
  { icon: 'edit-2', label: 'Rename' },
  { icon: 'copy', label: 'Duplicate' },
  { danger: true, icon: 'trash-2', label: 'Delete' }
];

/**
 * Project Library / Past Jobs — search, filter, re-run, and manage past
 * conversions, with loading, empty, and no-results states.
 * @returns {ReactElement} A React Element.
 */
function LibraryScreen(): ReactElement {
  const { styles } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const lib = useLibrary();

  const showEmpty = !lib.loading && lib.projects.length === 0;
  const showNoResults = !lib.loading && lib.projects.length > 0 && lib.filtered.length === 0;

  const onMenuAction = (label: string): void => {
    if (label === 'Delete') {
      lib.onDeleteFromMenu();
    } else if (label === 'Re-Run') {
      lib.onRerun();
    } else if (label === 'Open' && lib.activeProject) {
      lib.onCloseSheet();
      lib.onOpen(lib.activeProject);
    } else {
      lib.onSimpleAction(`${label} — coming soon`);
    }
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <Header title="Project Library" />

      <View style={styles.controls}>
        <SearchField placeholder="Search projects" value={lib.search} onChangeText={lib.onSearch} onClear={lib.onClearSearch} />
        <ScrollView horizontal contentContainerStyle={styles.filters} showsHorizontalScrollIndicator={false}>
          {FILTERS.map((option) => (
            <Chip
              key={option}
              label={option}
              selected={lib.filter === option}
              variant="filter"
              onPress={() => lib.onFilter(option)}
            />
          ))}
        </ScrollView>
        <View style={styles.countRow}>
          <Text color="textSecondary" variant="label">
            {lib.filtered.length} projects
          </Text>
          <Chip label="Sort: Newest" variant="assist" onPress={lib.onOpenSort} />
        </View>
      </View>

      {lib.loading ? (
        <View style={styles.list}>
          {[0, 1, 2, 3].map((row) => (
            <View key={row} style={styles.skeletonRow}>
              <Skeleton height={46} radius={12} variant="block" width={46} />
              <View style={styles.skeletonText}>
                <Skeleton height={16} variant="text" width="60%" />
                <Skeleton height={12} variant="text" width="40%" />
              </View>
            </View>
          ))}
        </View>
      ) : showEmpty ? (
        <EmptyState
          action={<Button title="Create New Project" onPress={() => handleTabPress('create')} />}
          description="Your completed and in-progress work will appear here"
          icon="inbox"
          title="No projects yet"
        />
      ) : showNoResults ? (
        <EmptyState description="Try another keyword or filter" icon="search" title="No matching projects" />
      ) : (
        <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
          {lib.filtered.map((row: LibraryProject, index: number) => (
            <View key={row.id}>
              {index > 0 ? <Divider /> : null}
              <ListItem
                leading={<Avatar icon={KIND_ICON[row.source]} size="md" />}
                subtitle={row.status === 'Processing' ? 'Processing in background' : `${row.source} · ${row.accent} · ${row.length}`}
                title={row.title}
                trailing={
                  <View style={styles.trailing}>
                    <Chip color={STATUS_COLOR[row.status]} label={row.status} variant="status" />
                    <IconButton
                      accessibilityLabel="More options"
                      name="more-vertical"
                      size="small"
                      variant="ghost"
                      onPress={() => lib.onOpenMenu(row.id)}
                    />
                  </View>
                }
                onPress={() => lib.onOpen(row)}
              />
            </View>
          ))}
        </ScrollView>
      )}

      <BottomNavigation
        activeKey="library"
        bottomInset={insets.bottom}
        items={APP_TABS}
        primaryKey="create"
        onTabPress={handleTabPress}
      />

      <BottomSheet visible={lib.sheet === 'menu'} onDismiss={lib.onCloseSheet}>
        <Text variant="h4">{lib.activeProject?.title ?? 'Options'}</Text>
        {MENU_ACTIONS.map((action) => (
          <View key={action.label} style={styles.menuRow}>
            <Icon color={action.danger ? 'error' : 'iconPrimary'} name={action.icon} size="sm" />
            <Text
              color={action.danger ? 'error' : 'textPrimary'}
              variant="body"
              onPress={() => onMenuAction(action.label)}
            >
              {action.label}
            </Text>
          </View>
        ))}
      </BottomSheet>

      <BottomSheet visible={lib.sheet === 'sort'} onDismiss={lib.onCloseSheet}>
        <Text variant="h4">Sort projects</Text>
        {['Newest', 'Oldest', 'Ready First'].map((option) => (
          <View key={option} style={styles.menuRow}>
            <Text variant="body" onPress={lib.onCloseSheet}>
              {option}
            </Text>
          </View>
        ))}
      </BottomSheet>

      <ConfirmationDialog
        destructive
        cancelLabel="Cancel"
        confirmLabel="Delete"
        message="This will remove the project from your library."
        title="Delete project?"
        visible={lib.isDeleteVisible}
        onCancel={lib.onCancelDelete}
        onConfirm={lib.onConfirmDelete}
      />

      <Toast message={lib.toast.message} type="success" visible={lib.toast.visible} onDismiss={lib.onHideToast} />
    </SafeAreaView>
  );
}

export default LibraryScreen;
