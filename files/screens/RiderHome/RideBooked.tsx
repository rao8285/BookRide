import {
  Image,
  LayoutChangeEvent,
  Linking,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import ModalContainer from '../../components/ModalContainer';
import DestinationMap from '../Home/DestinationMap';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import IMAGES from '../../components/IMAGES';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS, DIMENSIONS} from '../../constants';
import StoD from './StoD';
import calculateDistance from '../../components/Utilities/Functions/calculateDistance';
import {LatLng} from 'react-native-maps';
import {
  AddressTypes,
  RideAddressDetailsType,
} from '../../components/Utilities/CommonTypes';
import useQuery, {POSTDATA, TABLES} from '../../components/Hooks/useQuery';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {
  goBack,
  navigate,
  navigationRef,
} from '../../components/Utilities/Functions/NavigationUtil';
import formatTime from '../../components/Utilities/Functions/formatTime';
import AppSlideButton from '../../components/Utilities/AppSlideButton';
import AppButton from '../../components/Utilities/AppButton';

const RideBooked = ({route}: any) => {
  const fullRideDetails: RideAddressDetailsType = route.params?.fullRideDetails;
  const rideDetails: POSTDATA = route.params?.rideDetails;
  const riderDetails: AddressTypes = route.params?.riderDetails;

  const {APP_THEME, SECONDARY_BACKGROUND_THEME, BACKGROUND_THEME} =
    useAppTheme();
  const {postDBdata, getConstantDBdata} = useQuery();

  const [rideCompleted, setRideCompleted] = useState(false);
  const [ridePayment, setRidePayment] = useState(false);
  const [locationViewHeight, setLocViewHeight] = useState(50);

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

  useEffect(() => {
    const unsubscribe = getConstantDBdata(TABLES.BOOKINGS, (snapshot: any) => {
      if (
        snapshot.data().status == 'user_cancelled' ||
        snapshot.data().status == 'payment_completed'
      ) {
        goBack();
      }
    });

    return () => {
      // Ensure proper cleanup to avoid memory leaks
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  useEffect(() => {
    let time: NodeJS.Timeout;
    if (!rideCompleted && !ridePayment) {
      time = setTimeout(() => {
        setRideCompleted(true);
      }, 5000);
    }
    return () => clearTimeout(time);
  }, [rideCompleted, ridePayment]);

  const openDialer = (phoneNumber: string) => {
    const url = `tel:${phoneNumber}`;
    Linking.openURL(url);
  };

  const handleCompleted = () => {
    const postData: POSTDATA = {
      ...rideDetails,
      status: 'ride_completed',
    };
    postDBdata(TABLES.BOOKINGS, postData)
      .then(() => {
        setRideCompleted(false)
        setRidePayment(true);
      })
      .catch(er => console.log(er, 'ER ON POST'));
  };

  const RideCompleted = () => {
    return (
      <View style={{paddingHorizontal: 10}}>
        <View style={{alignSelf: 'center'}}>
          <AppText type="SubHeading" value={'2 min ('}>
            <AppText type="SubHeading" value={1.5 + ' km)'} />
          </AppText>
        </View>
        <View
          style={{
            width: '100%',
            height: 0.5,
            backgroundColor: COLORS.LIGHT_GREY,
            marginVertical: 10,
          }}
        />
        <AppSlideButton onPress={handleCompleted} />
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
            onPress={() => openDialer(rideDetails?.customerNumber?.toString())}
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

  const Completed = () => {
    const destinationDistance = calculateDistance(
      rideDetails?.customerCoordinates.latitude ?? 0,
      rideDetails?.customerCoordinates.longitude ?? 0,
      rideDetails?.destinationCoordinates.latitude ?? 0,
      rideDetails?.destinationCoordinates.longitude ?? 0,
    );

    const destinationTime = formatTime(destinationDistance / 40);
    return (
      <View
        style={[
          styles.bottom,
          {
            height: DIMENSIONS.SCREEN_HEIGHT * 0.3,
            paddingBottom: 50,
            backgroundColor: BACKGROUND_THEME,
          },
        ]}>
        <View
          style={{
            position: 'absolute',
            left: '45%',
            width: '15%',
            top: -DIMENSIONS.SCREEN_WIDTH * 0.1,
          }}>
          <AppIcon
            name="location-pin"
            type="MaterialIcons"
            size={35}
            color={COLORS.WHITE}
            roundBackground={COLORS.RED}
            roundIcon
          />
        </View>
        <AppText
          type="Heading"
          value="You have arrived"
          textAlign="center"
          marginTop={20}
        />
        <View
          style={{
            width: '100%',
            height: 0.5,
            backgroundColor: COLORS.LIGHT_GREY,
            marginVertical: 5,
          }}
        />
        <View style={{width: '80%', alignSelf: 'center'}}>
          <AppText
            type="SubHeading"
            value={rideDetails.customerName}
            textAlign="center"
          />
          <AppText
            type="normal"
            value={rideDetails.customerAddress}
            textAlign="center"
            color={COLORS.LIGHT_GREY}
          />
        </View>
        <View
          style={{
            justifyContent: 'space-between',
            ...PredefinedStyles.rowStyle,
            marginVertical: 10,
          }}>
          <View>
            <AppText type="normal" value="Distance" color={COLORS.LIGHT_GREY} />
            <AppText type="normal" value="Duration" color={COLORS.LIGHT_GREY} />
            <AppText
              type="normal"
              value="Amount to Pay"
              color={COLORS.LIGHT_GREY}
            />
          </View>
          <View>
            <AppText type="normal" value={destinationDistance + ' km'} />
            <AppText type="normal" value={destinationTime} />
            <AppText type="normal" value={'Rs ' + rideDetails?.price} />
          </View>
        </View>
      </View>
    );
  };

  return (
    <Wrapper>
      <DestinationMap
        RideAddressDetails={fullRideDetails}
        bottomViewHeight={locationViewHeight}
      />

      <ModalContainer
        handleModal={() => {}}
        backDropStyle={{backgroundColor: '#00000029'}}
        mainViewStyle={{width: '100%', height: 'auto'}}
        openModal={true}
        closeButton={false}
        headerContainerStyle={{height: 10}}
        position="bottom">
        {rideCompleted ? (
          <RideCompleted />
        ) : ridePayment ? (
          <Completed />
        ) : (
          <RideAccept />
        )}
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
  bottom: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.35,
    padding: 10,
  },
});
