import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';
import { AppEnvConst, ROUTES } from '../constants';
import { useTheme } from '../hooks';
import {
  AccentScreen,
  DetailsScreen,
  HomeScreen,
  LibraryScreen,
  NewProjectScreen,
  PreviewScreen,
  ProcessingScreen,
  SigninScreen
} from '../modules';
import { type JobConfig } from '../modules/shared';
import { Colors } from '../theme';
import { getLinkConfiguration, navigationRef } from '../utils';

const linking = getLinkConfiguration<RootStackParamList>();

/**
 * The type of the navigation prop for the RootStack.
 */
// eslint-disable-next-line @typescript-eslint/consistent-type-definitions
type RootStackParamList = {
  [ROUTES.Home]: undefined;
  [ROUTES.NewProject]: undefined;
  [ROUTES.Accent]: { job: JobConfig };
  [ROUTES.Processing]: { job: JobConfig };
  [ROUTES.Preview]: { job: JobConfig };
  [ROUTES.Library]: undefined;
  [ROUTES.Details]: { id?: string } | undefined;
  [ROUTES.SignIn]: undefined;
};

/**
 * Creating a stack navigator with the type of RootStackParamList.
 * @returns {StackNavigator} - The root stack navigator.
 */
const RootStack = createNativeStackNavigator<RootStackParamList>();

/**
 * Initializes the React Navigation DevTools.
 * @returns None
 */
function InitializeReactNavigationDevTools(): void {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { useReduxDevToolsExtension } = require('@react-navigation/devtools');
  useReduxDevToolsExtension(navigationRef);
}

/**
 * The main App container.
 * @returns {React.ReactNode} The main App container.
 */
const AppContainer = () => {
  const { theme, isDark } = useTheme();
  if (AppEnvConst.isDevelopment) {
    InitializeReactNavigationDevTools();
  }

  return (
    <NavigationContainer
      ref={navigationRef}
      linking={linking}
      theme={{
        dark: isDark,
        colors: {
          primary: Colors[theme]?.black,
          background: Colors[theme]?.white,
          card: Colors[theme]?.white,
          text: Colors[theme]?.black,
          border: Colors[theme]?.black,
          notification: Colors[theme]?.white
        },
        fonts: {
          regular: { fontFamily: 'System', fontWeight: '400' },
          medium: { fontFamily: 'System', fontWeight: '500' },
          bold: { fontFamily: 'System', fontWeight: '700' },
          heavy: { fontFamily: 'System', fontWeight: '800' }
        }
      }}
    >
      <RootStack.Navigator id="root" screenOptions={{ headerShown: false }}>
        <RootStack.Screen name={ROUTES.Home} component={HomeScreen} />
        <RootStack.Screen name={ROUTES.NewProject} component={NewProjectScreen} />
        <RootStack.Screen name={ROUTES.Accent} component={AccentScreen} />
        <RootStack.Screen name={ROUTES.Processing} component={ProcessingScreen} />
        <RootStack.Screen name={ROUTES.Preview} component={PreviewScreen} />
        <RootStack.Screen name={ROUTES.Library} component={LibraryScreen} />
        <RootStack.Screen name={ROUTES.SignIn} component={SigninScreen} options={{ headerShown: true }} />
        <RootStack.Screen name={ROUTES.Details} component={DetailsScreen} options={{ headerShown: true }} />
      </RootStack.Navigator>
    </NavigationContainer>
  );
};

export default AppContainer;
