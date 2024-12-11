import {Image, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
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
import useQuery, {POSTDATA, TABLES} from '../../components/Hooks/useQuery';
import IMAGES from '../../components/IMAGES';
import calculateDistance from '../../components/Utilities/Functions/calculateDistance';
import AllData from '../Activity/AllData';

const Home = () => {
  const {APP_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();
  const {postDBdata, getConstantDBdata} = useQuery();

  const [newRide, setNewRide] = useState(false);
  const [rideAccepted, setRideAccepted] = useState(false);
  const [rideDetails, setRideDetails] = useState<POSTDATA>();
  const [riderAddress, setriderAddress] = useState<AddressTypes>({
    address: 'Current Location',
    latitude: 0,
    longitude: 0,
  });

  useEffect(() => {
    const unsubscribe = getConstantDBdata(TABLES.BOOKINGS, (snapshot: any) => {
      if (snapshot.data().status == 'not_booked') {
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

  const acceptPostData = () => {
    const riderDetails = AllData.Booked.filter(
      item => item.vehicleType == rideDetails?.vehicleType,
    );
    const data: POSTDATA | any = {
      ...rideDetails,
      ...riderDetails[0],
      status: 'booked',
    };
    console.log('FINAL', data,riderDetails);
    // postDBdata(TABLES.BOOKINGS, data);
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

  const RideAccept = () => {
    return (
      <View style={{paddingHorizontal: 10}}>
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
      </View>
    );
  };

  return (
    <Wrapper>
      <CurrentMap setCurrentAddress={setriderAddress} />
      <ModalContainer
        handleModal={() => setNewRide(false)}
        backDropStyle={{backgroundColor: '#00000029'}}
        mainViewStyle={{width: '90%', bottom: 25, height: 'auto'}}
        openModal={newRide}
        position="bottom">
        <RideContainer />
      </ModalContainer>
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

export default Home;

const styles = StyleSheet.create({
  contain: {
    justifyContent: 'center',
    paddingHorizontal: 5,
    borderRadius: 5,
    ...PredefinedStyles.rowStyle,
  },
});
