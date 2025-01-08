import {ScrollView, StyleSheet, Text, ToastAndroid, View} from 'react-native';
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
import AppButton from '../../components/Utilities/AppButton';

const {RideTypes} = AllData;

const RideDetail = ({navigation, route}: any) => {
  const rideDetails: ScheduleType = route?.params?.rideDetails;
  const {APP_THEME, BACKGROUND_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();

  const COMPLETED = rideDetails.type == 'Completed';
  const CANCELLED = rideDetails.type == 'Cancelled';
  const SCHEDULED = rideDetails.type == 'Scheduled';
  const TOPUP = rideDetails.type == 'TopUp';

  const [layout, setLayout] = useState(0);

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
      wrapperStyle={{
        backgroundColor: BACKGROUND_THEME,
        flex: 1,
        padding: 10,
        paddingHorizontal: 15,
      }}>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {width: '70%', justifyContent: 'space-between', marginVertical: 10},
        ]}>
        <AppIcon
          name="left"
          size={20}
          type="AntDesign"
          onPress={() => {
            navigation.goBack();
          }}
        />
        <AppText type="Heading" value="Ride Details" textAlign="center" />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        {SCHEDULED && (
          <View
            style={[
              styles.whiteContainer,
              {backgroundColor: SECONDARY_BACKGROUND_THEME},
            ]}>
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
                  borderRadius: 5,
                  marginRight: 15,
                  ...PredefinedStyles.NormalCenter,
                }}>
                <AppIcon name="info" size={15} type="AntDesign" />
              </View>
              <AppText
                type="normal"
                value={`We'll notify you when a driver found`}
              />
            </View>
          </View>
        )}
        {TOPUP && (
          <View
            style={[
              styles.whiteContainer,
              {
                alignItems: 'center',
                marginVertical: 20,
                backgroundColor: SECONDARY_BACKGROUND_THEME,
              },
            ]}>
            <AppIcon
              name="plus"
              size={40}
              type="AntDesign"
              color={APP_THEME}
              bC={COLORS.LIGHT_BLACK}
              roundIcon
            />
            <AppText
              type="Heading"
              value={'Rs ' + `${Math.floor(Math.random() * 1000)}.00`}
              marginVertical={10}
            />
            <AppText type="SubHeading" value="PickaRide Wallet" />
            <AppText
              type="normal"
              value={'From ' + rideDetails.paymentType}
              color={COLORS.LIGHT_BLACK}
              marginVertical={10}
            />
          </View>
        )}
        {!TOPUP && (
          <RowView
            bColor={COLORS.LIGHT_GREY2}
            mainText={selectedCar.name}
            disabled
            onPress={() => {}}
            textContainerW={'60%'}
            LeftComponent={
              <AppImage
                source={selectedCar.image}
                customStyle={{marginLeft: 5}}
              />
            }
            RightComponent={
              <AppText
                type="SubHeading"
                value={'Rs. ' + rideDetails.price}
                marginHorizontal={5}
              />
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
              padding: 12,
              borderRadius: 5,
              borderColor: COLORS.LIGHT_GREY,
            }}
          />
        )}
        {!TOPUP && (
          <LocationView
            currentName="Home"
            destinationName={rideDetails.name}
            containerStyle={{marginBottom: 20, width: '100%'}}
            setLayout={setLayout}
          />
        )}
        {COMPLETED && (
          <RowView
            disabled
            mainText="Zoro"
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
            {
              justifyContent: 'space-between',
              marginVertical: 20,
              backgroundColor: SECONDARY_BACKGROUND_THEME,
            },
          ]}>
          <View>
            {dataStatus.map((val: string, index: number) => {
              if (index == dataStatus.length - 1 && TOPUP) return;
              return (
                <AppText
                  key={index}
                  type="normal"
                  value={val}
                  color={COLORS.LIGHT_GREY}
                  marginVertical={5}
                />
              );
            })}
          </View>
          <View>
            {dataResult.map((val: any, index: number) => {
              if (index == 0) {
                const Color = SCHEDULED
                  ? COLORS.LIGHT_BLUE
                  : COMPLETED || TOPUP
                  ? APP_THEME
                  : COLORS.RED;
                return (
                  <View
                    style={{
                      borderRadius: 10,
                      borderWidth: 1,
                      borderColor: Color,
                      padding: 5,
                      alignItems: 'center',
                    }}>
                    <AppText
                      type="normal"
                      value={val}
                      marginVertical={5}
                      color={Color}
                    />
                  </View>
                );
              }
              if (index == dataResult.length - 1 && TOPUP) return;
              return (
                <AppText
                  key={index}
                  type="normal"
                  value={val}
                  marginVertical={5}
                  textAlign="right"
                />
              );
            })}
          </View>
        </View>

        {!TOPUP && (
          <View
            style={[
              styles.whiteContainer,
              PredefinedStyles.rowStyle,
              {
                justifyContent: 'space-between',
                marginVertical: 20,
                backgroundColor: SECONDARY_BACKGROUND_THEME,
              },
            ]}>
            <AppText type="normal" value="Trip Fare" />
            <AppText type="normal" value={'Rs ' + rideDetails.price} />
          </View>
        )}
        <AppButton
          onPress={() => ToastAndroid.show('Ride Shared', ToastAndroid.SHORT)}
          titleText="Share Recipt"
          bColor={APP_THEME}
          bW={1}
        />
        {SCHEDULED && (
          <AppButton
            onPress={() => ToastAndroid.show('Ride Cancelled', ToastAndroid.SHORT)}
            titleText="Cancel Trip"
            bColor={COLORS.RED}
            textColor={COLORS.RED}
            bgColor={BACKGROUND_THEME}
            bW={1}
          />
        )}
      </ScrollView>
    </Wrapper>
  );
};

export default RideDetail;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
  },
});
