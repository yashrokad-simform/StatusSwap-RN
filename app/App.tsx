import * as Sentry from '@sentry/react-native';
import React, { type FC} from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { persistor, store } from './redux';
import { AppContainer } from './navigation';

/**
 * The main App component.
 * We're using the Provider component from react-redux to wrap our AppContainer component, which is the
 * component that contains all of our routes
 * @returns The App component is being returned
 */
const App: FC = () => {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <SafeAreaProvider>
          <StatusBar backgroundColor={'transparent'} barStyle={'dark-content'} />
          <AppContainer />
        </SafeAreaProvider>
      </PersistGate>
    </Provider>
  );
};

export default Sentry.wrap(App);
