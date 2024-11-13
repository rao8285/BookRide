import React from 'react';
import SignUp from './files/screens/Onboarding/SignUp';
import {NavigationContainer} from '@react-navigation/native';
import {NavigationRef} from './files/constants/DIMENSIONS';

const App = () => {
  return (
    <NavigationContainer ref={NavigationRef}>
      <SignUp />
    </NavigationContainer>
  );
};

export default App;
