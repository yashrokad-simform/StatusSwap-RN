import React from 'react';
import { ActivityIndicator } from 'react-native';

const Spinner = ({ color }: { color?: string }): React.JSX.Element => (
  <ActivityIndicator color={color} />
);

export default Spinner;
