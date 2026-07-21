import React, { useCallback, type ReactElement } from 'react';
import { FlatList, RefreshControl, View, type ListRenderItem } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BottomNavigation,
  Button,
  ConfirmationDialog,
  Divider,
  EmptyState,
  ErrorBoundary,
  ErrorState,
  NoInternetState,
  Skeleton,
  Text,
  Toast,
  type BottomNavItem
} from '../../components';
import { useTheme } from '../../hooks';
import { Colors, ComponentDefaults, Radius, scale } from '../../theme';
import { DashboardHeader } from './dashboard-header';
import { HomeStrings } from './HomeStrings';
import styleSheet from './HomeStyles';
import { type Project } from './HomeTypes';
import { ProjectActionsSheet } from './project-actions-sheet';
import { ProjectRow } from './project-row';
import { UsageSummaryCards } from './usage-summary';
import useHome from './useHome';

const TABS: BottomNavItem[] = [
  { icon: 'home', key: 'home', label: HomeStrings.tabHome },
  { icon: 'folder', key: 'library', label: HomeStrings.tabLibrary },
  { icon: 'plus', key: 'create', label: HomeStrings.tabCreate },
  { icon: 'activity', key: 'activity', label: HomeStrings.tabActivity },
  { icon: 'user', key: 'profile', label: HomeStrings.tabProfile }
];

const ITEM_HEIGHT = ComponentDefaults.listItem.minHeight;

/**
 * Separator between conversion rows.
 * @returns {ReactElement} A hairline divider.
 */
const ItemSeparator = (): ReactElement => <Divider />;

/**
 * Stable key extractor for the conversions list.
 * @param {Project} item - the list item.
 * @returns {string} the item id.
 */
const keyExtractor = (item: Project): string => item.id;

/**
 * Fixed-height layout hint for the conversions list (rows are single-line).
 * @param {ArrayLike<Project> | null | undefined} _data - the list data (unused).
 * @param {number} index - the row index.
 * @returns {{ length: number; offset: number; index: number }} the row layout.
 */
const getItemLayout = (
  _data: ArrayLike<Project> | null | undefined,
  index: number
): { length: number; offset: number; index: number } => ({
  index,
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index
});

/**
 * The Dashboard/Home screen. Orchestrates the loading/empty/error/offline/ready
 * states, the persistent app bar + bottom navigation, and the delete-confirm and
 * quick-actions overlays. Reuses the design-system components throughout.
 * @returns {ReactElement} A React Element.
 */
export default function HomeScreen(): ReactElement {
  const { styles, theme } = useTheme(styleSheet);
  const insets = useSafeAreaInsets();
  const {
    status,
    isRefreshing,
    user,
    usage,
    projects,
    greeting,
    toast,
    activeTab,
    activeProject,
    isActionsVisible,
    deleteTarget,
    isDeleteVisible,
    onRefresh,
    onRetry,
    onNewConversion,
    onTabPress,
    onOpenProject,
    onOpenActions,
    onCloseActions,
    onRenameProject,
    onShareProject,
    onDeleteFromActions,
    onConfirmDelete,
    onCancelDelete,
    onHideToast,
    onOpenNotifications,
    onOpenProfile
  } = useHome();

  const renderItem = useCallback<ListRenderItem<Project>>(
    ({ item }) => <ProjectRow project={item} onOpen={onOpenProject} onOpenActions={onOpenActions} />,
    [onOpenActions, onOpenProject]
  );

  const listHeader = (
    <View style={styles.listHeader}>
      <UsageSummaryCards usage={usage} />
      <View style={styles.sectionHeader}>
        <Text variant="title">{HomeStrings.recentTitle}</Text>
      </View>
    </View>
  );

  const renderContent = (): ReactElement => {
    if (status === 'loading') {
      return (
        <View style={styles.content}>
          <Skeleton height={scale(140)} radius={Radius['2xl']} />
          <View style={styles.skeletonRow}>
            <Skeleton height={scale(96)} radius={Radius.lg} style={styles.flexItem} />
            <Skeleton height={scale(96)} radius={Radius.lg} style={styles.flexItem} />
          </View>
          <View style={styles.skeletonList}>
            <Skeleton height={scale(64)} radius={Radius.md} />
            <Skeleton height={scale(64)} radius={Radius.md} />
            <Skeleton height={scale(64)} radius={Radius.md} />
          </View>
        </View>
      );
    }

    if (status === 'error') {
      return (
        <View style={styles.stateWrap}>
          <ErrorState message={HomeStrings.errorBody} title={HomeStrings.errorTitle} onRetry={onRetry} />
        </View>
      );
    }

    if (status === 'offline') {
      return (
        <View style={styles.stateWrap}>
          <NoInternetState message={HomeStrings.offlineBody} onRetry={onRetry} />
        </View>
      );
    }

    if (status === 'empty') {
      return (
        <View style={styles.stateWrap}>
          <EmptyState
            action={<Button title={HomeStrings.emptyCta} onPress={onNewConversion} />}
            description={HomeStrings.emptyBody}
            icon="inbox"
            title={HomeStrings.emptyTitle}
          />
        </View>
      );
    }

    return (
      <FlatList
        ItemSeparatorComponent={ItemSeparator}
        ListHeaderComponent={listHeader}
        contentContainerStyle={styles.listContent}
        data={projects}
        getItemLayout={getItemLayout}
        keyExtractor={keyExtractor}
        refreshControl={
          <RefreshControl refreshing={isRefreshing} tintColor={Colors[theme]?.primary} onRefresh={onRefresh} />
        }
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={styles.list}
      />
    );
  };

  return (
    <SafeAreaView edges={['top']} style={styles.screen}>
      <DashboardHeader
        avatar={user.avatar}
        greeting={greeting}
        subtitle={HomeStrings.headerSubtitle}
        unreadCount={user.unreadCount}
        userName={user.name}
        onPressAvatar={onOpenProfile}
        onPressNotifications={onOpenNotifications}
      />
      <ErrorBoundary onReset={onRetry}>{renderContent()}</ErrorBoundary>
      <BottomNavigation
        activeKey={activeTab}
        bottomInset={insets.bottom}
        items={TABS}
        primaryKey="create"
        onTabPress={onTabPress}
      />
      <Toast message={toast.message} type={toast.type} visible={toast.visible} onDismiss={onHideToast} />
      <ConfirmationDialog
        destructive
        cancelLabel={HomeStrings.deleteCancel}
        confirmLabel={HomeStrings.deleteConfirm}
        message={deleteTarget ? `"${deleteTarget.title}" ${HomeStrings.deleteBody}` : HomeStrings.deleteBody}
        title={HomeStrings.deleteTitle}
        visible={isDeleteVisible}
        onCancel={onCancelDelete}
        onConfirm={onConfirmDelete}
      />
      <ProjectActionsSheet
        project={activeProject}
        visible={isActionsVisible}
        onClose={onCloseActions}
        onDelete={onDeleteFromActions}
        onRename={onRenameProject}
        onShare={onShareProject}
      />
    </SafeAreaView>
  );
}
