import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignUp from '../screens/Onboarding/SignUp';
import BottomTabs from './BottomTabs';

const router = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator>
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
    </Stack.Navigator>
  );
};

export default router;
