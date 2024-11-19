import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import useAppTheme from '../../components/Hooks/useAppTheme';
import Wrapper from '../../components/Wrapper';
import {COLORS} from '../../constants';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AllData, {ScheduleType, Type} from '../Activity/AllData';
import RowView from '../../components/RowView';
import {VoucherSVG} from '../../assets/SVGs/VoucherSVG';
import IMAGES from '../../components/IMAGES';
import AppImage from '../../components/Utilities/AppImage';
import LocationView from '../../components/LocationView';

const {RideTypes} = AllData;

const RideDetail = ({navigation, route}: any) => {
  const rideDetails: ScheduleType = route?.params?.rideDetails;
  const {APP_THEME, BACKGROUND_THEME} = useAppTheme();

  const COMPLETED = rideDetails.type == 'Completed';
  const CANCELLED = rideDetails.type == 'Cancelled';
  const SCHEDULED = rideDetails.type == 'Scheduled';
  const TOPUP = rideDetails.type == 'TopUp';

  const [selectedCar, setSelectedCar] = useState<Type>({
    id: 1,
    name: 'Hatchback',
    time: 4,
    Passengers: 4,
    price: 500,
    image: IMAGES.HatchBack,
  });

  useEffect(() => {
    // Generate a random index between 0 and RideTypes.length - 1
    const randomIndex = Math.floor(Math.random() * RideTypes.length);
    setSelectedCar(RideTypes[randomIndex]); // Assign random car
  }, []);

  const dataStatus = [
    'Status',
    'Payment',
    'Date',
    'Time',
    'Transaction ID',
    'Booking ID',
  ];
  const dataResult = [
    rideDetails.type,
    rideDetails.paymentType,
    rideDetails.arrivalDate,
    rideDetails.arrivalTime,
    rideDetails.transactionID,
    rideDetails.bookingID,
  ];

  return (
    <Wrapper
      wrapperStyle={{backgroundColor: COLORS.GREY, flex: 1, padding: 10}}>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {width: '70%', justifyContent: 'space-between', marginVertical: 10},
        ]}>
        <AppIcon
          name="left"
          size={20}
          type="AntDesign"
          color={COLORS.BLACK}
          onPress={() => {
            navigation.goBack();
          }}
        />
        <AppText type="Heading" value="Ride Details" textAlign="center" />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {SCHEDULED && (
          <View style={[styles.whiteContainer]}>
            <AppText
              type="Heading"
              value="Your Scheduled Ride"
              textAlign="center"
            />
            <AppText
              type="normal"
              value={rideDetails.arrivalDate + ' - ' + rideDetails.arrivalTime}
              textAlign="center"
            />
            <View
              style={[
                PredefinedStyles.rowStyle,
                {
                  backgroundColor: APP_THEME,
                  borderRadius: 10,
                  padding: 10,
                  marginVertical: 10,
                },
              ]}>
              <View
                style={{
                  backgroundColor: COLORS.WHITE,
                  borderRadius: 5,
                  marginRight: 15,
                  ...PredefinedStyles.NormalCenter,
                }}>
                <AppIcon name="info" size={15} type="AntDesign" />
              </View>
              <AppText
                type="normal"
                value={`We'll notify you when a driver found`}
                color={COLORS.WHITE}
              />
            </View>
          </View>
        )}
        <RowView
          bgColor={COLORS.WHITE}
          bColor={COLORS.LIGHT_GREY}
          mainText={selectedCar.name}
          onPress={() => {}}
          textContainerW={'65%'}
          LeftComponent={<AppImage source={selectedCar.image} />}
          RightComponent={
            <AppText type="SubHeading" value={'Rs. ' + selectedCar.price} />
          }
          bottomTextC={
            <View
              style={{
                ...PredefinedStyles.rowStyle,
                // justifyContent: 'space-between',
                marginTop: 10,
              }}>
              <View style={[PredefinedStyles.rowStyle, {marginRight: 10}]}>
                <AppIcon
                  name="clockcircleo"
                  size={10}
                  type="AntDesign"
                  color={COLORS.LIGHT_GREY}
                  mR={5}
                />
                <AppText
                  type="normal"
                  color={COLORS.LIGHT_GREY}
                  value={selectedCar.time + ' mins'}
                />
              </View>
              <View style={PredefinedStyles.rowStyle}>
                <AppIcon
                  name="person"
                  size={12}
                  type="MaterialIcons"
                  color={COLORS.LIGHT_GREY}
                  mR={5}
                />
                <AppText
                  type="normal"
                  color={COLORS.LIGHT_GREY}
                  value={selectedCar.Passengers + ' Passengers'}
                />
              </View>
            </View>
          }
          containerStyle={{
            borderWidth: 0.5,
            marginVertical: 20,
            padding: 8,
            borderRadius: 5,
            borderColor: COLORS.LIGHT_GREY,
          }}
        />
        <LocationView
          currentName="Home"
          destinationName={rideDetails.name}
          containerStyle={{marginVertical: 20}}
        />
        {COMPLETED && (
          <RowView
            mainText="Zoro"
            bgColor={COLORS.WHITE}
            bColor={COLORS.LIGHT_GREY}
            onPress={() => {}}
            textContainerW={'90%'}
            LeftComponent={
              <AppIcon
                name="person"
                size={25}
                type="MaterialIcons"
                color={COLORS.LIGHT_GREY}
                // mR={5}
              />
            }
            bottomTextC={
              <AppText
                type="normal"
                color={COLORS.LIGHT_GREY}
                value="Lamborghini URUS CYB 0000"
              />
            }
            containerStyle={{
              borderWidth: 0.5,
              marginVertical: 20,
              padding: 8,
              borderRadius: 5,
              borderColor: COLORS.LIGHT_GREY,
            }}
          />
        )}
        <View
          style={[
            styles.whiteContainer,
            PredefinedStyles.rowStyle,
            {justifyContent: 'space-between'},
          ]}>
          <View>
            {dataStatus.map((val: string, index: number) => (
              <AppText
                key={index}
                type="normal"
                value={val}
                color={COLORS.LIGHT_GREY}
                marginVertical={5}
              />
            ))}
          </View>
          <View>
            {dataResult.map((val: any, index: number) => {
              if(index == 0)
              return(
              <AppText
                key={index}
                type="normal"
                value={val}
                marginVertical={5}
              />
            )})}
          </View>
        </View>
      </ScrollView>
    </Wrapper>
  );
};

export default RideDetail;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: COLORS.WHITE,
  },
});
