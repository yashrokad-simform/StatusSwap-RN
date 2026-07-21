import React, { memo } from 'react';
import { BottomSheet, Icon, ListItem, Text } from '../../../components';
import { HomeStrings } from '../HomeStrings';
import { projectActionsSheetStyles } from './ProjectActionsSheetStyles';
import { type ProjectActionsSheetProps } from './ProjectActionsSheetTypes';

/**
 * Quick-actions sheet for a conversion: rename, share, delete. Composes the DS
 * BottomSheet with ListItem rows; the delete row is flagged with an error icon.
 * @param {ProjectActionsSheetProps} props - the props for the ProjectActionsSheet.
 * @returns {React.ReactElement} A React Element.
 */
const ProjectActionsSheet = ({
  visible,
  project,
  onClose,
  onRename,
  onShare,
  onDelete
}: ProjectActionsSheetProps): React.ReactElement => (
  <BottomSheet visible={visible} onDismiss={onClose}>
    <Text numberOfLines={1} style={projectActionsSheetStyles.title} variant="h4">
      {project?.title ?? HomeStrings.moreA11y}
    </Text>
    <ListItem
      leading={<Icon color="iconPrimary" name="edit-2" size="sm" />}
      title={HomeStrings.actionRename}
      onPress={onRename}
    />
    <ListItem
      leading={<Icon color="iconPrimary" name="share-2" size="sm" />}
      title={HomeStrings.actionShare}
      onPress={onShare}
    />
    <ListItem
      leading={<Icon color="error" name="trash-2" size="sm" />}
      title={HomeStrings.actionDelete}
      onPress={onDelete}
    />
  </BottomSheet>
);

export default memo(ProjectActionsSheet);
