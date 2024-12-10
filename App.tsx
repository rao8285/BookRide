import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import Router from './files/navigation/Router';
import useDefaultTheme from './files/components/Hooks/useDefaultTheme';
import { navigationRef } from './files/components/Utilities/Functions/NavigationUtil';

const App = () => {
  useDefaultTheme();

  return (
    <NavigationContainer ref={navigationRef}>
      <Router />
    </NavigationContainer>
  );
};

export default App;
