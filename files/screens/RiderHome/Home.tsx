import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useCallback, useEffect, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import {
  AddressTypes,
  RideAddressDetailsType,
} from '../../components/Utilities/CommonTypes';
import useAppTheme from '../../components/Hooks/useAppTheme';
import CurrentMap from '../Home/CurrentMap';
import ModalContainer from '../../components/ModalContainer';
import AppText from '../../components/Utilities/AppText';
import {COLORS} from '../../constants';
import AppIcon from '../../components/Utilities/AppIcon';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import StoD from './StoD';
import AppButton from '../../components/Utilities/AppButton';
import useQuery, {POSTDATA, TABLES} from '../../components/Hooks/useQuery';

import calculateDistance from '../../components/Utilities/Functions/calculateDistance';
import AllData from '../Activity/AllData';

import {LatLng} from 'react-native-maps';
import {navigate} from '../../components/Utilities/Functions/NavigationUtil';
import LocationModal from '../Home/LocationModal';
import {useSelector} from 'react-redux';

const Home = () => {
  const {APP_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();
  const {postDBdata, getConstantDBdata} = useQuery();

  const hasLocation = useSelector((state: any) => state.hasLocation);
  const [newRide, setNewRide] = useState(false);
  const [rideDetails, setRideDetails] = useState<POSTDATA | any>();

  const [riderAddress, setriderAddress] = useState<AddressTypes>({
    address: 'Current Location',
    latitude: 0,
    longitude: 0,
  });

  useEffect(() => {
    const unsubscribe = getConstantDBdata(TABLES.BOOKINGS, (snapshot: any) => {
      if (snapshot.data().status == 'not_booked' && hasLocation) {
        setRideDetails(snapshot.data());
        setNewRide(true);
      }
    });

    return () => {
      // Ensure proper cleanup to avoid memory leaks
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);

  const getBoundingRegion = useCallback((current: LatLng, dest: LatLng) => {
    const latMin = Math.min(current.latitude, dest.latitude);
    const latMax = Math.max(current.latitude, dest.latitude);
    const lngMin = Math.min(current.longitude, dest.longitude);
    const lngMax = Math.max(current.longitude, dest.longitude);

    const latitudeDelta = (latMax - latMin) * 1.5;
    const longitudeDelta = (lngMax - lngMin) * 1.5;

    const centerLatitude = (latMax + latMin) / 2;
    const centerLongitude = (lngMax + lngMin) / 2;
    return {
      latitude: centerLatitude,
      longitude: centerLongitude,
      latitudeDelta,
      longitudeDelta,
    };
  }, []);

  const acceptPostData = () => {
    const riderDetails = AllData.Booked.filter(
      item => item.vehicleType == rideDetails?.vehicleType,
    );
    const delta = getBoundingRegion(
      {
        latitude: riderAddress.latitude,
        longitude: riderAddress.longitude,
      },
      rideDetails?.customerCoordinates,
    );

    const postData: POSTDATA = {
      ...rideDetails,
      status: 'booked',
      riderName: riderDetails[0]?.riderName,
      riderNumber: riderDetails[0]?.phoneNumber,
      riderRating: riderDetails[0]?.rating,
      vehicle: {
        vehicleName: riderDetails[0]?.vehicle?.vehicleName,
        vehicleNumber: riderDetails[0]?.vehicle?.vehicleNumber,
        vehicleImage: riderDetails[0]?.image,
      },
    };
    console.log(postData);
    postDBdata(TABLES.BOOKINGS, postData)
      .then(() => {
        const finalData: any = {
          destination: {
            latitude: rideDetails.customerCoordinates.latitude,
            longitude: rideDetails.customerCoordinates.longitude,
            latitudeDelta: delta.latitudeDelta,
            longitudeDelta: delta.longitudeDelta,
          },
          region: delta,
          currentAddress: rideDetails?.customerAddress,
          current: {
            latitude: riderAddress.latitude,
            longitude: riderAddress.longitude,
            latitudeDelta: delta.latitudeDelta,
            longitudeDelta: delta.longitudeDelta,
          },
          destinationAddress: {
            name: '',
            fullAddress: rideDetails?.destinationAddress,
          },
        };
        setNewRide(false)
        navigate('RideBooked', {
          rideDetails,
          fullRideDetails: finalData,
          riderDetails: riderAddress,
        });
      })
      .catch(er => console.log(er, 'ER ON POST'));
  };
  const rejectPostData = () => {
    const data: POSTDATA | any = {
      ...rideDetails,
      status: 'rider_cancelled',
    };
    postDBdata(TABLES.BOOKINGS, data).then(() => setNewRide(false));
  };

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
      riderAddress.latitude,
      riderAddress.longitude,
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

  const RideContainer = () => {
    return (
      <View style={{paddingHorizontal: 10}}>
        <AppText type="Heading" value={'Rs ' + rideDetails?.price} />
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
        <DistanceView />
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
            onPress={rejectPostData}
            titleText={'Reject'}
            w={'half'}
            textColor={COLORS.WHITE}
            bgColor={COLORS.RED}
          />
          <AppButton
            onPress={acceptPostData}
            titleText={'Accept'}
            w={'half'}
            textColor={COLORS.WHITE}
          />
        </View>
      </View>
    );
  };

  return (
    <Wrapper>
      <View style={StyleSheet.absoluteFill}>
        <CurrentMap setCurrentAddress={setriderAddress} />
      </View>
      <ModalContainer
        handleModal={rejectPostData}
        backDropStyle={{backgroundColor: '#00000029'}}
        mainViewStyle={{width: '90%', bottom: 25, height: 'auto'}}
        openModal={newRide}
        closeButton={false}
        position="bottom">
        <RideContainer />
      </ModalContainer>
      <LocationModal />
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
