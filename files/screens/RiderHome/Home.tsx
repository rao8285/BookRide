import {StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import Wrapper from '../../components/Wrapper';
import {AddressTypes} from '../../components/Utilities/CommonTypes';
import useAppTheme from '../../components/Hooks/useAppTheme';
import CurrentMap from '../Home/CurrentMap';
import ModalContainer from '../../components/ModalContainer';
import AppText from '../../components/Utilities/AppText';
import {COLORS} from '../../constants';
import AppIcon from '../../components/Utilities/AppIcon';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import StoD from './StoD';
import AppButton from '../../components/Utilities/AppButton';


const Home = () => {
  const {BACKGROUND_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();

  const [newRide, setNewRide] = useState(false);
  const [riderAddress, setriderAddress] = useState<AddressTypes>({
    address: 'Current Location',
    latitude: 0,
    longitude: 0,
  });

  return (
    <Wrapper>
      <CurrentMap setCurrentAddress={setriderAddress} />
      <ModalContainer
        handleModal={() => setNewRide(false)}
        backDropStyle={{backgroundColor: '#00000029'}}
        mainViewStyle={{width: '90%', bottom: 25}}
        openModal={newRide}
        position="bottom">
        <View style={{paddingHorizontal: 10}}>
          <AppText type="Heading" value="Rs 20" />
          <View
            style={[
              PredefinedStyles.rowStyle,
              {
                justifyContent: 'space-between',
                width: '50%',
                marginVertical: 5,
              },
            ]}>
            <View
              style={[
                styles.contain,
                {backgroundColor: SECONDARY_BACKGROUND_THEME},
              ]}>
              <AppIcon
                name="star"
                size={10}
                type="AntDesign"
                color={COLORS.GREEN}
                mR={5}
              />
              <AppText type="normal" value="4.0" />
            </View>
          </View>
          <View
            style={{
              width: '100%',
              height: 0.5,
              backgroundColor: COLORS.LIGHT_GREY,
              marginVertical: 10,
            }}
          />
          <View
            style={[
              PredefinedStyles.rowStyle,
              {
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                width: '50%',
                marginVertical: 5,
              },
            ]}>
            <View style={{marginRight: 10, marginTop: 10}}>
              <StoD />
            </View>
            <View>
              <AppText type="SubHeading" value="2km away" />
              <AppText
                type="normal"
                value="Ambience Mall"
                color={COLORS.LIGHT_GREY}
                fontSize={12}
              />
              <AppText type="SubHeading" value="3km away" marginTop={20} />
              <AppText
                type="normal"
                value="India Mall"
                color={COLORS.LIGHT_GREY}
                fontSize={12}
              />
            </View>
          </View>
          <View
            style={[
              PredefinedStyles.rowStyle,
              {
                justifyContent: 'space-between',
                marginVertical: 5,
                alignSelf: 'center',
              },
            ]}>
            <AppButton
              onPress={() => setNewRide(false)}
              titleText={'Reject'}
              w={'half'}
              textColor={COLORS.WHITE}
              bgColor={COLORS.RED}
            />
            <AppButton
              onPress={() => {}}
              titleText={'Accept'}
              w={'half'}
              textColor={COLORS.WHITE}
            />
          </View>
        </View>
      </ModalContainer>
    </Wrapper>
  );
};

export default Home;

const styles = StyleSheet.create({
  contain: {
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderRadius: 5,
    ...PredefinedStyles.rowStyle,
  },
});
