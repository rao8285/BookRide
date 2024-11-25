import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {NavigationRef} from './files/constants/DIMENSIONS';
import Router from './files/navigation/Router';
import useDefaultTheme from './files/components/Hooks/useDefaultTheme';

const App = () => {
  useDefaultTheme();

  return (
    <NavigationContainer ref={NavigationRef}>
      <Router />
    </NavigationContainer>
  );
};

export default App;
