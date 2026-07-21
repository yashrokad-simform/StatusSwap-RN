import * as Sentry from '@sentry/react-native';
import React, { type FC } from 'react';
import { StatusBar, View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './redux';
import { AppContainer } from './navigation';
import { useTheme } from './hooks';
import { Colors } from './theme';

/**
 * The main App component.
 * We're using the Provider component from react-redux to wrap our AppContainer component, which is the
 * component that contains all of our routes
 * @returns The App component is being returned
 */
const App: FC = () => {
  const { theme, isDark } = useTheme();

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <View style={[styles.root, { backgroundColor: Colors[theme]?.background }]}> 
            <StatusBar backgroundColor={'transparent'} barStyle={isDark ? 'light-content' : 'dark-content'} />
            <AppContainer />
          </View>
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1 }
});

export default Sentry.wrap(App);
