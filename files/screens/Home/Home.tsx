import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import Wrapper from '../../components/Wrapper';
import AppText, {AppTextProps} from '../../components/Utilities/AppText';
import LocationModal from './LocationModal';
import Map from './Map';
import {COLORS, DIMENSIONS} from '../../constants';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {
  screenContainer,
  ShadowStyle,
} from '../../components/Utilities/styles/PredefinedStyles';
import AppButton, {ButtonProps} from '../../components/Utilities/AppButton';
import AppButtonGroup from '../../components/Utilities/AppButtonGroup';

type datyType = {
  id: number;
  onPress?: () => void;
  titleText: AppTextProps;
};
const Common = {
  w: 'auto',
  bgColor: COLORS.WHITE,
  bColor: COLORS.LIGHT_GREY,
  bW: 1,
  padH: 20,
  textColor: COLORS.BLACK,
};
const Home = () => {
  const {BACKGROUND_THEME} = useAppTheme();

  const groupData: Array<datyType | ButtonProps> = [
    {
      id: 1,
      titleText: {
        value: 'Home',
        type: 'normal',
      },
      ...Common,
    },
    {
      id: 1,
      titleText: {
        value: 'Office',
        type: 'normal',
      },
      ...Common,
    },
    {
      id: 1,
      titleText: {
        value: 'Appartment',
        type: 'normal',
      },
      ...Common,
    },
  ];
  return (
    <>
      <Wrapper
        translucent={true}
        statusBackground={'transparent'}
        barStyle="dark-content"
        wrapperStyle={{backgroundColor: BACKGROUND_THEME}}>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.7,
            width: DIMENSIONS.SCREEN_WIDTH,
            // backgroundColor: 'lightblue',
          }}>
          <Map />
        </View>
        <View
          style={[
            {
              borderTopLeftRadius: 50,
              borderTopRightRadius: 50,
              backgroundColor: COLORS.WHITE,
              height: DIMENSIONS.SCREEN_HEIGHT * 0.3,
              padding: 10,
            },
            ShadowStyle,
          ]}>
          <AppText type="Heading" value="Where to ?" />
          <AppButton
            onPress={() => {}}
            titleText={'Enter location'}
            bR={5}
            IconLeft={{
              name: 'location-pin',
              size: 20,
              type: 'MaterialIcons',
              mL: 15,
            }}
            justifyContent="flex-start"
            iconW={'15%'}
            textColor={COLORS.LIGHT_GREY}
            bgColor={COLORS.GREY}
          />
          <AppButtonGroup data={groupData} />
        </View>
      </Wrapper>
      <LocationModal />
    </>
  );
};

export default Home;

const styles = StyleSheet.create({});
