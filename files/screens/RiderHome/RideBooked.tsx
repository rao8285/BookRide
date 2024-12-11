import {Image, LayoutChangeEvent, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import ModalContainer from '../../components/ModalContainer';
import DestinationMap from '../Home/DestinationMap';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import IMAGES from '../../components/IMAGES';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS} from '../../constants';
import StoD from './StoD';
import calculateDistance from '../../components/Utilities/Functions/calculateDistance';
import {LatLng} from 'react-native-maps';
import {
  AddressTypes,
  RideAddressDetailsType,
} from '../../components/Utilities/CommonTypes';
import {POSTDATA} from '../../components/Hooks/useQuery';
import useAppTheme from '../../components/Hooks/useAppTheme';

const RideBooked = ({route}: any) => {
  const fullRideDetails: RideAddressDetailsType = route.params?.fullRideDetails;
  const rideDetails: POSTDATA = route.params?.rideDetails;
  const riderDetails: AddressTypes = route.params?.riderDetails;

  const {APP_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();

  const [rideAccepted, setRideAccepted] = useState(true);
  const [locationViewHeight, setLocViewHeight] = useState(50);

  const formatTime = (hours: number): string => {
    if (hours < 1) {
      // Convert hours to minutes if less than 1 hour
      const minutes = Math.ceil(hours * 60);
      return `${minutes} min `;
    } else {
      // Format time in hours and minutes
      const wholeHours = Math.floor(hours);
      const remainingMinutes = Math.ceil((hours - wholeHours) * 60);
      return `${wholeHours} hr ${
        remainingMinutes > 0 ? `${remainingMinutes} min` : ''
      } `;
    }
  };
  const DistanceView = () => {
    const customerDistance = calculateDistance(
      riderDetails.latitude,
      riderDetails.longitude,
      rideDetails?.customerCoordinates.latitude ?? 0,
      rideDetails?.customerCoordinates.longitude ?? 0,
    );
    const destinationDistance = calculateDistance(
      rideDetails?.customerCoordinates.latitude ?? 0,
      rideDetails?.customerCoordinates.longitude ?? 0,
      rideDetails?.destinationCoordinates.latitude ?? 0,
      rideDetails?.destinationCoordinates.longitude ?? 0,
    );

    const sourceTime = formatTime(customerDistance / 40);
    const destinationTime = formatTime(destinationDistance / 40);

    return (
      <View
        style={[
          PredefinedStyles.rowStyle,
          {
            justifyContent: 'flex-start',
            alignItems: 'flex-start',
            width: '90%',
            marginVertical: 5,
          },
        ]}>
        <View style={{marginRight: 10, marginTop: 10}}>
          <StoD />
        </View>
        <View>
          <AppText
            type="SubHeading"
            value={sourceTime + '(' + customerDistance + 'km) away'}
          />
          <AppText
            type="normal"
            value={rideDetails?.customerAddress ?? ''}
            color={COLORS.LIGHT_GREY}
            fontSize={12}
          />
          <AppText
            type="SubHeading"
            value={destinationTime + '(' + destinationDistance + 'km) trip'}
            marginTop={20}
          />
          <AppText
            type="normal"
            value={rideDetails?.destinationAddress ?? ''}
            color={COLORS.LIGHT_GREY}
            fontSize={12}
          />
        </View>
      </View>
    );
  };

  const RideAccept = () => {
    return (
      <View
      onLayout={({nativeEvent}: LayoutChangeEvent) =>
        setLocViewHeight(nativeEvent.layout.height)
      }
       style={{paddingHorizontal: 10}}>
        <View
          style={[
            PredefinedStyles.rowStyle,
            {justifyContent: 'space-between'},
          ]}>
          <View
            style={[PredefinedStyles.rowStyle, {justifyContent: 'flex-start'}]}>
            <Image
              source={IMAGES.Profile}
              style={{width: 30, height: 30, borderRadius: 20, marginRight: 10}}
            />
            <View style={{width: '70%'}}>
              <AppText
                type="SubHeading"
                value={rideDetails?.customerName ?? 'Test'}
              />
              <View
                style={[
                  styles.contain,
                  {backgroundColor: SECONDARY_BACKGROUND_THEME, width: '20%'},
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
          </View>
          <AppIcon
            name="phone"
            size={16}
            type="MaterialCommunityIcons"
            color={APP_THEME}
            roundBackground="#34C75920"
            bW={0}
            roundIcon
          />
        </View>
        <View
          style={{
            width: '100%',
            height: 0.5,
            backgroundColor: COLORS.LIGHT_GREY,
            marginVertical: 10,
          }}
        />
        <DistanceView />
      </View>
    );
  };
  return (
    <Wrapper>
      <DestinationMap RideAddressDetails={fullRideDetails} bottomViewHeight={locationViewHeight} />

      <ModalContainer
        handleModal={() => setRideAccepted(false)}
        backDropStyle={{backgroundColor: '#00000029'}}
        mainViewStyle={{width: '100%', height: 'auto'}}
        openModal={rideAccepted}
        closeButton={false}
        position="bottom">
        <RideAccept />
      </ModalContainer>
    </Wrapper>
  );
};

export default RideBooked;

const styles = StyleSheet.create({
  contain: {
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderRadius: 5,
    ...PredefinedStyles.rowStyle,
  },
});
