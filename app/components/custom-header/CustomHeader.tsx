import React from 'react';
import { View, Text } from 'react-native';

const CustomHeader = ({ title }: { title?: string }): React.JSX.Element => (
  <View style={{ padding: 16 }}>
    <Text style={{ fontSize: 18, fontWeight: '600' }}>{title ?? 'Header'}</Text>
  </View>
);

export default CustomHeader;
