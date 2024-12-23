import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React from 'react';
import Wrapper from './Wrapper';
import AppText from './Utilities/AppText';
import useAppTheme from './Hooks/useAppTheme';
import PredefinedStyles from './Utilities/styles/PredefinedStyles';
import IMAGES from './IMAGES';
import {DIMENSIONS} from '../constants';
import {useSelector} from 'react-redux';
import {THEME_TYPES} from './Hooks/useDefaultTheme';
import {dispatch} from '../constants/DIMENSIONS';
import ACTIONS from '../redux/actions';

export const USER_TYPES = {
  RIDER: 'rider',
  CUSTOMER: 'customer',
};

const Usertype = ({navigation}: any) => {
  const {APP_THEME, BACKGROUND_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();
  const appTheme = useSelector((state: any) => state.appTheme);

  const isDark =
    appTheme == THEME_TYPES.SYSTEM ? appTheme == THEME_TYPES.DARK : false;

  const {SCREEN_HEIGHT, SCREEN_WIDTH} = DIMENSIONS;

  return (
    <Wrapper>
      <AppText
        type="Heading"
        value="Choose Your Role Below"
        textAlign="center"
        marginVertical={30}
      />
      <TouchableOpacity
        onPress={() => {
          dispatch(ACTIONS.setUserType(USER_TYPES.RIDER));
          navigation.navigate('BottomTabs');
        }}
        style={[
          PredefinedStyles.rowStyle,
          {
            justifyContent: 'space-between',
            backgroundColor: SECONDARY_BACKGROUND_THEME,
            height: SCREEN_WIDTH / 3,
            padding: 10,
            width: '100%',
            alignSelf: 'center',
          },
        ]}>
        <AppText type="Heading" value="Rider" />
        <Image
          source={isDark ? IMAGES.RiderTypeLight : IMAGES.RiderTypeDark}
          style={{width: '50%'}}
          resizeMode="contain"
        />
      </TouchableOpacity>
      <AppText
        type="SubHeading"
        value="or"
        marginVertical={20}
        textAlign="center"
      />
      <TouchableOpacity
        onPress={() => {
          dispatch(ACTIONS.setUserType(USER_TYPES.CUSTOMER));
          navigation.navigate('BottomTabs');
        }}
        style={[
          PredefinedStyles.rowStyle,
          {
            justifyContent: 'space-between',
            backgroundColor: SECONDARY_BACKGROUND_THEME,
            height: SCREEN_WIDTH / 3,
            padding: 10,
            width: '100%',
            alignSelf: 'center',
          },
        ]}>
        <AppText type="Heading" value="Customer" />
        <Image
          source={isDark ? IMAGES.CustomerTypeLight : IMAGES.CustomerTypeDark}
          style={{width: '50%', height: '100%'}}
          resizeMode="contain"
        />
      </TouchableOpacity>
    </Wrapper>
  );
};

export default Usertype;

const styles = StyleSheet.create({});
