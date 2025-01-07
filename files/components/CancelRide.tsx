import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {Dispatch, SetStateAction, useState} from 'react';
import ModalContainer from './ModalContainer';
import {COLORS, DIMENSIONS} from '../constants';
import AppText from './Utilities/AppText';
import PredefinedStyles from './Utilities/styles/PredefinedStyles';
import useAppTheme from './Hooks/useAppTheme';
import AppButton from './Utilities/AppButton';
import AppIcon from './Utilities/AppIcon';

type Props = {
  open: boolean;
  handleClose: () => void;
  setReason: Dispatch<SetStateAction<string>>;
  reason: string;
};

const Data = [
  'Change in plans',
  'Waiting for long time',
  'Unable to contact driver',
  'Driver denied to go to destination',
  'Driver denied to come to pickup',
  'Wrong address shown',
  'The price is not reasonable',
  'Emergency situation',
  'Booking mistake',
  'Poor weather conditions',
  'Other',
];

const CancelRide = ({handleClose, open, setReason, reason}: Props) => {
  const [cancelled, setCancelled] = useState(false);
  const {APP_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();

  const handlePress = () => {
    cancelled ? handleClose() : setCancelled(true);
  };

  return (
    <ModalContainer
      openModal={open}
      position="top"
      mainViewStyle={{
        width: DIMENSIONS.SCREEN_WIDTH,
        height: DIMENSIONS.SCREEN_HEIGHT,
        ...PredefinedStyles.FlexCenter,
      }}
      heading={cancelled ? '' : 'Cancel Ride'}
      closeButton={false}
      headerContainerStyle={{
        width: '100%',
        marginVertical: 20,
      }}
      handleModal={handleClose}>
      <>
        {cancelled ? (
          <View style={{alignItems: 'center'}}>
            <AppIcon
              name="check"
              size={30}
              type="FontAwesome5"
              color="white"
              roundBackground={APP_THEME}
              bC={APP_THEME}
              roundIcon
            />
            <AppText
              type="Heading"
              value="Ride has been cancelled"
              textAlign="center"
              marginBottom={10}
            />
            <AppText
              type="normal"
              textAlign="center"
              w={DIMENSIONS.SCREEN_WIDTH * 0.8}
              color={COLORS.LIGHT_GREY}
              value="Funds have been refunded to your account. You can see the cancellation history in the activity menu"
            />
          </View>
        ) : (
          <View style={{padding: 10, height: '95%'}}>
            <AppText type="SubHeading" value="Why are you cancelling?" />
            <View style={{width: DIMENSIONS.SCREEN_WIDTH * 0.8}}>
              {Data.map((item: string, index: number) => (
                <View
                  key={index}
                  style={[
                    PredefinedStyles.rowStyle,
                    {
                      marginTop: 20,
                      justifyContent: 'flex-start',
                    },
                  ]}>
                  <TouchableOpacity
                    onPress={() => setReason(item)}
                    style={[
                      styles.outCircle,
                      {
                        borderColor: APP_THEME,
                        marginRight: 20,
                      },
                    ]}>
                    <View
                      style={{
                        width: 15,
                        height: 15,
                        borderRadius: 20,
                        backgroundColor:
                          reason == item
                            ? APP_THEME
                            : SECONDARY_BACKGROUND_THEME,
                      }}
                    />
                  </TouchableOpacity>
                  <AppText type="normal" value={item} fontWeight="400" />
                </View>
              ))}
            </View>
          </View>
        )}
        <View
          style={{
            borderColor: COLORS.LIGHT_GREY,
            borderTopWidth: 0.5,
            padding: 10,
            position: 'absolute',
            bottom: 0,
          }}>
          <AppButton
            onPress={handlePress}
            titleText={cancelled ? 'Ok' : 'Confirm'}
          />
        </View>
      </>
    </ModalContainer>
  );
};

export default CancelRide;

const styles = StyleSheet.create({
  outCircle: {
    width: 20,
    height: 20,
    borderRadius: 20,
    padding: 2,
    borderWidth: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
