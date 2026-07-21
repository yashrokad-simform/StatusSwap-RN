import React from 'react';
import { Pressable, Text } from 'react-native';

const CustomButton = ({ title, onPress }: { title: string; onPress?: () => void }): React.JSX.Element => (
  <Pressable onPress={onPress} style={{ padding: 12, backgroundColor: '#007AFF', borderRadius: 8 }}>
    <Text style={{ color: '#fff', textAlign: 'center' }}>{title}</Text>
  </Pressable>
);

export default CustomButton;
