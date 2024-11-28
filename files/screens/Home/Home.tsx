import {ScrollView, StyleSheet, View} from 'react-native';
import React, {useEffect, useRef, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import AppText from '../../components/Utilities/AppText';
import LocationModal from './LocationModal';
import {COLORS, DIMENSIONS} from '../../constants';
import AppButton from '../../components/Utilities/AppButton';
import Where from './Where';
import GroupButtonManager from './GroupButtonManager';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import useAppTheme from '../../components/Hooks/useAppTheme';
import CurrentMap from './CurrentMap';
import {AddressTypes} from '../../components/Utilities/CommonTypes';
import AppButtonGroup from '../../components/Utilities/AppButtonGroup';

const Home = () => {
  const [open, setOpen] = useState(false);
  const [currentAddress, setCurrentAddress] = useState<AddressTypes>({
    address: 'Current Location',
    latitude: 0,
    longitude: 0,
  });
  const {BACKGROUND_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();

  return (
    <>
      <Wrapper
        translucent={true}
        statusBackground={'transparent'}
        barStyle="dark-content"
        wrapperStyle={{backgroundColor: BACKGROUND_THEME}}>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.65,
            width: DIMENSIONS.SCREEN_WIDTH,
            // backgroundColor: 'lightblue',
          }}>
          <CurrentMap setCurrentAddress={setCurrentAddress} />
        </View>
        <View
          style={[
            styles.bottom,
            PredefinedStyles.ShadowStyle,
            {backgroundColor: BACKGROUND_THEME},
          ]}>
          <AppText type="Heading" value={'Where to ?'} />

          <AppButton
            hasIcon
            onPress={() => setOpen(true)}
            titleText={'Enter location'}
            bR={5}
            mV={15}
            IconLeft={{
              name: 'location-pin',
              size: 20,
              type: 'MaterialIcons',
              mL: 15,
            }}
            justifyContent="flex-start"
            iconW={'15%'}
            textColor={COLORS.LIGHT_GREY}
            bgColor={SECONDARY_BACKGROUND_THEME}
          />
          <AppButtonGroup
            propsData={{
              bgColor: BACKGROUND_THEME,
              bColor: COLORS.LIGHT_GREY,
              bW: 0.5,
              padH: 20,
              hasIcon: true,
            }}
            currentLocation={currentAddress}
          />
        </View>
      </Wrapper>
      <LocationModal />
      <Where
        openWhere={open}
        setOpenWhere={setOpen}
        currentAddress={currentAddress}
      />
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  border: {
    borderRadius: 10,
    borderWidth: 0.3,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
  },
  bottom: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.35,
    padding: 10,
  },
});
