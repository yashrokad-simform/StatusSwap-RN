import React, { memo } from 'react';
import { View } from 'react-native';
import { Avatar, Chip, IconButton, ListItem, type IconName } from '../../../components';
import { type ColorToken } from '../../../theme';
import { HomeStrings } from '../HomeStrings';
import { ConversionStatus, type ConversionKind } from '../HomeTypes';
import { projectRowStyles } from './ProjectRowStyles';
import { type ProjectRowProps } from './ProjectRowTypes';

const STATUS_COLOR: Record<ConversionStatus, ColorToken> = {
  [ConversionStatus.Processing]: 'warning',
  [ConversionStatus.Ready]: 'success',
  [ConversionStatus.Exported]: 'accent',
  [ConversionStatus.Failed]: 'error'
};

const STATUS_LABEL: Record<ConversionStatus, string> = {
  [ConversionStatus.Processing]: HomeStrings.statusProcessing,
  [ConversionStatus.Ready]: HomeStrings.statusReady,
  [ConversionStatus.Exported]: HomeStrings.statusExported,
  [ConversionStatus.Failed]: HomeStrings.statusFailed
};

const KIND_ICON: Record<ConversionKind, IconName> = {
  audio: 'mic',
  video: 'video'
};

/**
 * One recent-conversion row: a kind avatar, title + meta, a status chip, and a
 * more-actions button. Composes DS ListItem, Avatar, Chip, and IconButton.
 * Memoized so list scrolling only re-renders changed rows.
 * @param {ProjectRowProps} props - the props for the ProjectRow.
 * @returns {React.ReactElement} A React Element.
 */
const ProjectRow = ({ project, onOpen, onOpenActions }: ProjectRowProps): React.ReactElement => {
  const handleOpen = (): void => onOpen(project.id);
  const handleActions = (): void => onOpenActions(project.id);

  return (
    <ListItem
      leading={<Avatar icon={KIND_ICON[project.kind]} size="md" />}
      subtitle={`${project.durationLabel} · ${project.updatedLabel}`}
      title={project.title}
      trailing={
        <View style={projectRowStyles.trailing}>
          <Chip color={STATUS_COLOR[project.status]} label={STATUS_LABEL[project.status]} variant="status" />
          <IconButton
            accessibilityLabel={HomeStrings.moreA11y}
            name="more-vertical"
            size="small"
            variant="ghost"
            onPress={handleActions}
          />
        </View>
      }
      onPress={handleOpen}
    />
  );
};

export default memo(ProjectRow);
