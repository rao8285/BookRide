import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignUp from '../screens/Onboarding/SignUp';
import BookRide from '../screens/BookRide';
import BottomTabs from './BottomTabs';
import RideDetail from '../screens/RideDetails/RideDetail';

const Router = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      <Stack.Screen name="BookRide" component={BookRide} />
      <Stack.Screen name="RideDetail" component={RideDetail} />
    </Stack.Navigator>
  );
};

export default Router;
