import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import SignUp from '../screens/Onboarding/SignUp';
import BookRide from '../screens/BookRide';
import BottomTabs from './BottomTabs';
import RideDetail from '../screens/RideDetails/RideDetail';
import TopUp from '../screens/TopUp/TopUp';
import Payment from '../screens/Payment/Payment';
import PaymentMethod from '../screens/Payment/PaymentMethod';
import Appearance from '../screens/Appearance/Appearance';
import SavedAddress from '../screens/SavedAddress/SavedAddress';
import Introduction from '../screens/Introduction/Introduction';
import Usertype from '../components/Usertype';
import RiderSignUp from '../screens/Onboarding/RiderSignUp';
import RideBooked from '../screens/RiderHome/RideBooked';

const Router = () => {
  const Stack = createStackNavigator();
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen name="Introduction" component={Introduction} />
      <Stack.Screen name="Usertype" component={Usertype} />
      <Stack.Screen name="RiderSignUp" component={RiderSignUp} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
      <Stack.Screen name="BookRide" component={BookRide} />
      <Stack.Screen name="RideDetail" component={RideDetail} />
      <Stack.Screen name="TopUp" component={TopUp} />
      <Stack.Screen name="Payment" component={Payment} />
      <Stack.Screen name="PaymentMethod" component={PaymentMethod} />
      <Stack.Screen name="Appearance" component={Appearance} />
      <Stack.Screen name="RideBooked" component={RideBooked} />
      <Stack.Screen name="SavedAddress" component={SavedAddress} />
    </Stack.Navigator>
  );
};

export default Router;
