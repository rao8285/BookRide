import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useEffect, useState} from 'react';
import AppText from '../../components/Utilities/AppText';
import RowView from '../../components/RowView';
import {COLORS, DIMENSIONS} from '../../constants';
import AppIcon from '../../components/Utilities/AppIcon';
import AppButton from '../../components/Utilities/AppButton';
import {VoucherSVG} from '../../assets/SVGs/VoucherSVG';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import Wrapper from '../../components/Wrapper';
import useAppTheme from '../../components/Hooks/useAppTheme';
import LottieView from 'lottie-react-native';
import AllData, {Type} from '../Activity/AllData';
import AppImage from '../../components/Utilities/AppImage';
import ModalContainer from '../../components/ModalContainer';
import {useSelector} from 'react-redux';
import {THEME_TYPES} from '../../components/Hooks/useDefaultTheme';
import AppPicker from '../../components/Utilities/AppPicker';
import moment from 'moment';
import DestinationMap from '../Home/DestinationMap';
import CancelRide from '../../components/CancelRide';
import {RideAddressDetailsType} from '../../components/Utilities/CommonTypes';
import useQuery, {POSTDATA, TABLES} from '../../components/Hooks/useQuery';
import IMAGES from '../../components/IMAGES';
import {
  goBack,
  navigate,
} from '../../components/Utilities/Functions/NavigationUtil';
import calculateDistance from '../../components/Utilities/Functions/calculateDistance';
import formatTime from '../../components/Utilities/Functions/formatTime';

const {RideTypes, Booked} = AllData;

const Hours: any = [],
  Minutes: any = [];
for (let i = 0; i <= 23; i++) {
  Hours.push(i);
}
for (let i = 0; i <= 59; i++) {
  Minutes.push(i);
}

const {SCREEN_HEIGHT, SCREEN_WIDTH} = DIMENSIONS;

const Calendar = ({
  setTimeSelected,
  openCal,
  setOpenCal,
  timeSelected,
}: any) => {
  const closeModal = () => setOpenCal(false);
  const appTheme = useSelector((state: any) => state.appTheme);

  const {APP_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();
  const days = ['Today', 'Tomorrow'];

  return (
    <ModalContainer
      handleModal={closeModal}
      openModal={openCal}
      heading="Schedule a Ride"
      closeButton={false}
      position="bottom"
      mainViewStyle={{
        width: SCREEN_WIDTH,
        height: SCREEN_HEIGHT * 0.75,
      }}>
      <View style={{padding: 10}}>
        <View
          style={{
            borderColor: COLORS.LIGHT_GREY,
            borderTopWidth: 0.5,
            borderBottomWidth: 0.5,
            justifyContent: 'center',
            paddingVertical: 10,
            alignItems: 'center',
          }}>
          <View style={[PredefinedStyles.rowStyle]}>
            {days.map((item, index) => (
              <AppButton
                key={index}
                titleText={item}
                bgColor={
                  item == timeSelected.day
                    ? APP_THEME
                    : SECONDARY_BACKGROUND_THEME
                }
                onPress={() =>
                  setTimeSelected({
                    ...timeSelected,
                    day: item,
                  })
                }
                w={'40%'}
                mH={0}
                bR={5}
              />
            ))}
          </View>
          <View style={[PredefinedStyles.rowStyle]}>
            <AppPicker
              items={Hours}
              onIndexChange={(index: number) => {
                setTimeSelected({
                  ...timeSelected,
                  hours: Hours[index],
                });
              }}
              itemHeight={80}
            />
            <AppText type="Heading" value=":" />
            <AppPicker
              items={Minutes}
              onIndexChange={(index: number) => {
                setTimeSelected({
                  ...timeSelected,
                  min: Minutes[index],
                });
              }}
              itemHeight={80}
            />
          </View>
        </View>

        <View
          style={[
            PredefinedStyles.rowStyle,
            {justifyContent: 'center', marginTop: 20},
          ]}>
          <AppButton
            onPress={closeModal}
            titleText="Close"
            w={'half'}
            bgColor={
              appTheme == THEME_TYPES.DARK
                ? SECONDARY_BACKGROUND_THEME
                : COLORS.LIGHT_GREEN
            }
            textColor={appTheme == THEME_TYPES.DARK ? COLORS.WHITE : APP_THEME}
          />
          <AppButton
            onPress={closeModal}
            titleText="Set Schedule"
            w={'half'}
            textColor={COLORS.WHITE}
          />
        </View>
      </View>
    </ModalContainer>
  );
};
const BookRide = ({navigation, route}: any) => {
  const RideAddressDetails: RideAddressDetailsType =
    route?.params?.RideAddressDetails;
  const [pickup, setPickup] = useState(true);
  const [rideSelected, setRideSelected] = useState(1);
  const [openRide, setOpenRide] = useState(false);
  const [searchStart, setSearchStart] = useState(false);
  const [openCal, setOpenCal] = useState(false);
  const [rideDetails, setRideDetails] = useState<POSTDATA>();
  const [rideBooked, setRideBooked] = useState(false);
  const [rideCompleted, setRideCompleted] = useState(false);
  const [timeSelected, setTimeSelected] = useState({
    hours: 0,
    min: 0,
    day: 'Today',
  });
  const [reason, setReason] = useState('');
  const [openCancel, setOpenCancel] = useState(false);

  const {APP_THEME, BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();
  const {getConstantDBdata, postDBdata} = useQuery();
  const {current, destinationAddress} = RideAddressDetails;

  useEffect(() => {
    const unsubscribe = getConstantDBdata(TABLES.BOOKINGS, (snapshot: any) => {
      if (snapshot.data().status == 'booked') {
        setRideDetails(snapshot.data());
        setRideBooked(true);
      } else if (snapshot.data().status == 'ride_completed') {
        setRideBooked(false);
        setSearchStart(false);
        setRideCompleted(true);
      }
    });

    return () => {
      // Ensure proper cleanup to avoid memory leaks
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, []);
  const handleBack = () => {
    if (openRide) {
      setOpenRide(false);
      setPickup(true);
    } else {
      navigation?.goBack();
    }
  };

  const handlePostData = () => {
    const data: POSTDATA = {
      customerAddress: RideAddressDetails.currentAddress,
      customerCoordinates: {
        latitude: RideAddressDetails.current.latitude,
        longitude: RideAddressDetails.current.longitude,
      },
      destinationCoordinates: {
        latitude: RideAddressDetails.destination.latitude,
        longitude: RideAddressDetails.destination.longitude,
      },
      customerName: 'Cyber Vision Infotech',
      destinationAddress: RideAddressDetails.destinationAddress.fullAddress,
      price: RideTypes[rideSelected - 1].price,
      vehicleType: RideTypes[rideSelected - 1].name,
      status: 'not_booked',
      customerNumber: 9876543210,
    };
    // getDBdata(TABLES.BOOKINGS)
    postDBdata(TABLES.BOOKINGS, data).then(() => {
      setOpenRide(false);
      setSearchStart(true);
    });
  };

  const Pickup = () => {
    return (
      <View style={[styles.bottom, {backgroundColor: BACKGROUND_THEME}]}>
        <AppText type="Heading" value={'Set Pickup Location'} />
        <View style={styles.border} />
        <RowView
          onPress={() => {}}
          mainText={destinationAddress.name}
          bottomTextC={
            <AppText
              type="normal"
              value={destinationAddress.fullAddress}
              numberOfLines={1}
              ellipsizeMode="tail"
              w={'90%'}
            />
          }
          LeftIconDetails={{
            name: 'location-pin',
            type: 'MaterialIcons',
            size: 25,
            color: TEXT_THEME,
          }}
          RightComponent={
            <AppIcon
              name="pencil"
              size={20}
              type="MaterialCommunityIcons"
              onPress={() => {
                setPickup(false);
              }}
            />
          }
        />
        <AppButton
          onPress={() => {
            setPickup(false);
            setOpenRide(true);
          }}
          titleText={'Next'}
          mV={30}
        />
      </View>
    );
  };

  const OpenRide = () => {
    const {hours, day, min} = timeSelected;

    const time = moment()
      .add(day == 'Today' ? 0 : 1, 'day')
      .format('MMM D');

    const h = hours < 10 ? '0' + hours : hours;
    const m = min < 10 ? '0' + min : min;

    const time2 = h + ' : ' + m;
    return (
      <View
        style={[
          styles.bottom,
          {
            height: SCREEN_HEIGHT * 0.6,
            paddingBottom: 50,
            backgroundColor: BACKGROUND_THEME,
          },
        ]}>
        <View style={{height: '63%'}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {RideTypes.map((item: Type, index: number) => {
              const isSelect = rideSelected == item.id;
              return (
                <RowView
                  key={index}
                  bgColor={isSelect ? '#172726' : SECONDARY_BACKGROUND_THEME}
                  bColor={isSelect ? APP_THEME : COLORS.LIGHT_GREY}
                  mainText={item.name}
                  onPress={() => setRideSelected(item.id)}
                  textContainerW={'65%'}
                  LeftComponent={<AppImage source={item.image} />}
                  RightComponent={
                    <AppText type="SubHeading" value={'Rs. ' + item.price} />
                  }
                  bW={isSelect ? 1 : 0.2}
                  bottomTextC={
                    <View
                      style={{
                        ...PredefinedStyles.rowStyle,
                        // justifyContent: 'space-between',
                        marginTop: 10,
                      }}>
                      <View
                        style={[PredefinedStyles.rowStyle, {marginRight: 10}]}>
                        <AppIcon
                          name="clockcircleo"
                          size={10}
                          type="AntDesign"
                          mR={5}
                        />
                        <AppText type="normal" value={item.time + ' mins'} />
                      </View>
                      <View style={PredefinedStyles.rowStyle}>
                        <AppIcon
                          name="person"
                          size={12}
                          type="MaterialIcons"
                          mR={5}
                        />
                        <AppText
                          type="normal"
                          value={item.Passengers + ' Passengers'}
                        />
                      </View>
                    </View>
                  }
                  containerStyle={{
                    borderWidth: isSelect ? 1 : 0.2,
                    marginVertical: 5,
                    padding: 8,
                    borderRadius: 5,
                    borderColor: COLORS.LIGHT_GREY,
                  }}
                />
              );
            })}
          </ScrollView>
        </View>
        <View
          style={[styles.border, {width: SCREEN_WIDTH * 1.5, marginLeft: -30}]}
        />
        <View
          style={[
            PredefinedStyles.rowStyle,
            {marginBottom: 10, justifyContent: 'space-between'},
          ]}>
          <AppText type="SubHeading" value="Payment" />
          <View
            style={[
              PredefinedStyles.rowStyle,
              {marginVertical: 10, justifyContent: 'space-between'},
            ]}>
            <AppText type="normal" value="Wallet" color={TEXT_THEME} />
            <AppIcon
              name="right"
              size={15}
              type="AntDesign"
              color={TEXT_THEME}
              mL={10}
            />
          </View>
        </View>
        <TouchableOpacity
          onPress={() =>
            navigation?.navigate('PaymentMethod', {screen: 'BookRide'})
          }
          style={[
            PredefinedStyles.rowStyle,
            {marginVertical: 10, justifyContent: 'space-between'},
          ]}>
          <AppText type="SubHeading" value="Promos / Vouchers" />
          <AppIcon
            name="right"
            size={15}
            type="AntDesign"
            color={TEXT_THEME}
            mL={10}
          />
        </TouchableOpacity>
        <View style={styles.border} />
        <View style={PredefinedStyles.rowStyle}>
          {timeSelected.hours == 0 && timeSelected.min == 0 ? (
            <AppIcon
              name="calendar"
              size={25}
              type="AntDesign"
              color={APP_THEME}
              bW={2}
              onPress={() => setOpenCal(true)}
              roundIcon
            />
          ) : (
            <View
              style={{
                width: 55,
                height: 55,
                borderRadius: 50,
                borderColor: APP_THEME,
                padding: 5,
                borderWidth: 2,
              }}>
              <AppText
                type="normal"
                value={time}
                fontSize={10}
                textAlign="center"
                customStyle={{marginTop: 2}}
              />
              <AppText
                type="normal"
                value={time2}
                fontSize={10}
                textAlign="center"
              />
            </View>
          )}
          <AppButton
            onPress={handlePostData}
            // onPress={() => setSearchStart(true)}
            titleText={'Book GoRide ' + RideTypes[rideSelected - 1]?.name}
            w={'contain'}
            padV={15}
          />
        </View>
      </View>
    );
  };

  const Searching = () => {
    // const [rideBooked, setRideBooked] = useState(false);

    // useEffect(() => {
    //   const id = setTimeout(() => {
    //     if (!openCancel) {
    //       setRideBooked(true);
    //     }
    //   }, 5000);
    //   return () => clearTimeout(id);
    // }, [openCancel]);

    // const randomNumer = Math.floor(Math.random() * Booked.length);
    // const {image, phoneNumber, rating, riderName, vehicle, vehicleType} =
    //   Booked[randomNumer];

    return (
      <View
        style={[
          styles.bottom,
          {
            height: SCREEN_HEIGHT * 0.35,
            paddingBottom: 50,
            paddingTop: 40,
            backgroundColor: BACKGROUND_THEME,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        {rideBooked ? (
          <View style={{padding: 10, alignItems: 'center'}}>
            <AppText
              type="Heading"
              value={'Driver heading to your location.'}
            />
            <AppText
              type="normal"
              value="Driver will be arriving at your location shortly"
              color={COLORS.LIGHT_GREY}
              marginVertical={10}
            />
            <AppText
              type="normal"
              value={
                rideDetails?.vehicle?.vehicleName +
                ' - ' +
                rideDetails?.vehicle?.vehicleNumber
              }
              color={COLORS.LIGHT_GREY}
            />
            <View
              style={{
                height: 0.5,
                backgroundColor: COLORS.LIGHT_GREY,
                width: SCREEN_WIDTH,
                alignSelf: 'center',
                marginVertical: 30,
              }}
            />
            <View
              style={[PredefinedStyles.rowStyle, {width: SCREEN_WIDTH * 0.8}]}>
              <AppImage
                source={
                  rideDetails?.vehicle?.vehicleImage
                    ? {uri: rideDetails?.vehicle?.vehicleImage}
                    : IMAGES.HatchBack
                }
                style={{width: 40, height: 40, borderRadius: 40}}
              />
              <View style={{width: '80%', marginLeft: 20}}>
                <AppText
                  type="SubHeading"
                  value={rideDetails?.riderName ?? 'Test'}
                />
                <View
                  style={[
                    PredefinedStyles.rowStyle,
                    {justifyContent: 'flex-start'},
                  ]}>
                  <View
                    style={[
                      PredefinedStyles.rowStyle,
                      {justifyContent: 'space-between', marginRight: 20},
                    ]}>
                    <AppIcon
                      name="star-half-full"
                      color={COLORS.LIGHT_GREY}
                      size={12}
                      mR={10}
                      type="MaterialCommunityIcons"
                    />
                    <AppText
                      type="normal"
                      value={rideDetails?.riderRating + ''}
                      color={COLORS.LIGHT_GREY}
                    />
                  </View>
                  <View
                    style={[
                      PredefinedStyles.rowStyle,
                      {justifyContent: 'space-between'},
                    ]}>
                    <AppIcon
                      name="phone"
                      color={COLORS.LIGHT_GREY}
                      size={12}
                      mR={10}
                      type="MaterialCommunityIcons"
                    />
                    <AppText
                      type="normal"
                      value={'91 ' + rideDetails?.riderNumber}
                      color={COLORS.LIGHT_GREY}
                    />
                  </View>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View style={{padding: 10, alignItems: 'center'}}>
            <AppText type="Heading" value={'Finding you a nearby driver...'} />
            <AppText
              type="normal"
              value="Driver will pick you up as soon as your ride is confirmed"
              color={COLORS.LIGHT_GREY}
            />
            <LottieView
              source={require('../../assets/JSONs/searchRiders.json')}
              style={{
                width: SCREEN_WIDTH * 0.25,
                height: SCREEN_WIDTH * 0.25,
                marginTop: 0,
              }}
              loop
              autoPlay
            />
            <View
              style={{
                height: 0.5,
                backgroundColor: COLORS.LIGHT_GREY,
                width: SCREEN_WIDTH,
                alignSelf: 'center',
                marginVertical: 10,
              }}
            />
            <AppButton
              onPress={() => setOpenCancel(true)}
              titleText={'Cancel Ride'}
              bColor={COLORS.RED}
              bgColor={BACKGROUND_THEME}
              textColor={COLORS.RED}
              // w={'half'}
              justifyContent="center"
              bW={1}
            />
          </View>
        )}
      </View>
    );
  };
  const Scheduling = () => {
    const [rideBooked, setRideBooked] = useState(false);

    useEffect(() => {
      const id = setTimeout(() => {
        setRideBooked(true);
      }, 4000);
    }, []);
    const {hours, day, min} = timeSelected;

    const time = moment()
      .add(day == 'Today' ? 0 : 1, 'day')
      .format('dddd, MMMM DD');

    const h = hours < 10 ? '0' + hours : hours;
    const m = min < 10 ? '0' + min : min;

    const time2 = h + ' : ' + m;
    return (
      <View
        style={[
          styles.bottom,
          {
            height: SCREEN_HEIGHT * 0.35,
            paddingBottom: 50,
            paddingTop: 40,
            backgroundColor: BACKGROUND_THEME,
            justifyContent: 'center',
            alignItems: 'center',
          },
        ]}>
        <AppText
          type="Heading"
          value={rideBooked ? 'Ride Scheduled!' : 'Scheduling your ride...'}
        />
        {rideBooked ? (
          <View style={{padding: 10}}>
            <View
              style={{
                height: 0.5,
                backgroundColor: COLORS.LIGHT_GREY,
                width: SCREEN_WIDTH * 0.8,
                alignSelf: 'center',
                marginVertical: 10,
              }}
            />
            <AppText
              type="SubHeading"
              value={time + ' - ' + time2}
              textAlign="center"
              marginTop={20}
            />
            <AppText
              type="normal"
              value="You can see scheduled rides in the activity menu"
              textAlign="center"
              marginTop={20}
              color={COLORS.LIGHT_GREY}
              fontWeight="400"
            />
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              style={{
                width: SCREEN_WIDTH * 0.8,
                padding: 12,
                borderRadius: 20,
                backgroundColor: APP_THEME,
                marginTop: 20,
                justifyContent: 'center',
                alignItems: 'center',
              }}>
              <AppText type="normal" value="Got it" />
            </TouchableOpacity>
          </View>
        ) : (
          <LottieView
            source={require('../../assets/JSONs/searchRiders.json')}
            style={{width: '100%', height: '100%', marginTop: 20}}
            loop
            autoPlay
          />
        )}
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
            height: SCREEN_HEIGHT * 0.4,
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
            value={destinationAddress.name}
            textAlign="center"
          />
          <AppText
            type="normal"
            value={destinationAddress.fullAddress}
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
        <AppButton
          onPress={() =>
            navigate('Payment', {
              amount: rideDetails?.price,
              screen: 'RideCompleted',
              rideDetails,
            })
          }
          titleText="Make Payment"
        />
      </View>
    );
  };

  return (
    <>
      <Wrapper
        translucent={true}
        wrapperStyle={{backgroundColor: BACKGROUND_THEME}}>
        <View
          style={{
            height:
              SCREEN_HEIGHT *
              (searchStart || pickup || rideCompleted ? 0.65 : 0.4),
            width: SCREEN_WIDTH,
          }}>
          <DestinationMap
            showBack={pickup || openRide}
            RideAddressDetails={RideAddressDetails}
            handleBack={handleBack}
            showLocationView={openRide}
          />
        </View>

        {pickup ? (
          // <BottomSheet ref={BottomSheetRef}>
          <Pickup />
        ) : searchStart ? (
          timeSelected.day == 'Today' ? (
            <Searching />
          ) : (
            <Scheduling />
          )
        ) : rideCompleted ? (
          <Completed />
        ) : (
          <OpenRide />
        )}
      </Wrapper>
      <Calendar
        setTimeSelected={setTimeSelected}
        openCal={openCal}
        setOpenCal={setOpenCal}
        timeSelected={timeSelected}
      />
      <CancelRide
        handleClose={() => {
          const postData: POSTDATA | any = {
            ...rideDetails,
            status: 'user_cancelled',
          };
          console.log(postData);
          postDBdata(TABLES.BOOKINGS, postData).then(() => {
            setOpenCancel(false);
            goBack();
          });
        }}
        open={openCancel}
        setReason={setReason}
        reason={reason}
      />
    </>
  );
};

export default BookRide;

const styles = StyleSheet.create({
  border: {
    borderRadius: 10,
    borderWidth: 0.25,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
  },
  bottom: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    height: SCREEN_HEIGHT * 0.35,
    padding: 10,
  },
});
