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
import useCordinates, {
  DEFAULT_COORDS,
} from '../../components/Hooks/useCordinates1';
import Map from '../Home/Map';
import AllData, {Type} from '../Activity/AllData';
import AppImage from '../../components/Utilities/AppImage';
import ModalContainer from '../../components/ModalContainer';
import {useSelector} from 'react-redux';
import {THEME_TYPES} from '../../components/Hooks/useDefaultTheme';
import AppPicker from '../../components/Utilities/AppPicker';

const {RideTypes} = AllData;

const Hours: any = [],
  Minutes: any = [];
for (let i = 0; i <= 23; i++) {
  Hours.push(i);
}
for (let i = 0; i <= 59; i++) {
  Minutes.push(i);
}
const BookRide = ({navigation, route}: any) => {
  const {destDetails} = route?.params;
  const [pickup, setPickup] = useState(false);
  const [rideSelected, setRideSelected] = useState(1);
  const [openRide, setOpenRide] = useState(false);
  const [searchStart, setSearchStart] = useState(false);
  const [openCal, setOpenCal] = useState(false);
  const [destAddress, setDestAdress] = useState<any>();
  const [hourSelected, setHoursSelected] = useState(0);
  const [minutesSelected, setMinutesSelected] = useState(40);

  const appTheme = useSelector((state: any) => state.appTheme);

  const {APP_THEME, BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();

  const destName = destAddress?.structured_formatting?.main_text;

  useEffect(() => {
    destName && !openRide && setPickup(true);
  }, [destName, openRide]);
  useEffect(() => {
    setDestAdress(destDetails);
  }, [destDetails]);

  const handleBack = () => {
    if (openRide) {
      setOpenRide(false);
    } else {
      navigation?.goBack();
    }
  };
  const closeModal = () => setOpenCal(false);

  const changeFunction = () => {};
  const onHourChange = (index: number) => {
    setHoursSelected(Hours[index]);
  };
  const Calendar = ({onHourChange}: any) => {
    return (
      <ModalContainer
        handleModal={closeModal}
        openModal={openCal}
        heading="Schedule a Ride"
        closeButton={false}
        position="bottom"
        mainViewStyle={{
          width: DIMENSIONS.SCREEN_WIDTH,
          height: DIMENSIONS.SCREEN_HEIGHT * 0.7,
        }}>
        <View style={{padding: 10}}>
          <View
            style={{
              borderColor: COLORS.LIGHT_GREY,
              borderTopWidth: 0.5,
              borderBottomWidth: 0.5,
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            <AppPicker
              items={Hours}
              onIndexChange={onHourChange}
              itemHeight={80}
            />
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
              textColor={
                appTheme == THEME_TYPES.DARK ? COLORS.WHITE : APP_THEME
              }
            />
            <AppButton
              onPress={changeFunction}
              titleText="Set Schedule"
              w={'half'}
              textColor={COLORS.WHITE}
            />
          </View>
        </View>
      </ModalContainer>
    );
  };

  const Pickup = () => {
    return (
      <View style={[styles.bottom, {backgroundColor: BACKGROUND_THEME}]}>
        <AppText type="Heading" value={'Set Pickup Location'} />
        <View style={styles.border} />
        <RowView
          onPress={() => {}}
          mainText={destAddress?.structured_formatting?.main_text}
          bottomTextC={
            <AppText
              type="normal"
              value={destAddress?.structured_formatting?.secondary_text}
              numberOfLines={1}
              ellipsizeMode="tail"
              w={'80%'}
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
    return (
      <View
        style={[
          styles.bottom,
          {
            height: DIMENSIONS.SCREEN_HEIGHT * 0.6,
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
          style={[
            styles.border,
            {width: DIMENSIONS.SCREEN_WIDTH * 1.5, marginLeft: -30},
          ]}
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
          <AppIcon
            name="calendar"
            size={25}
            type="AntDesign"
            color={APP_THEME}
            bW={2}
            onPress={() => setOpenCal(true)}
            roundIcon
          />
          <AppButton
            onPress={() => setSearchStart(true)}
            titleText={'Book GoRide ' + RideTypes[rideSelected - 1]?.name}
            w={'contain'}
            padV={15}
          />
        </View>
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
            height: DIMENSIONS.SCREEN_HEIGHT * (pickup ? 0.65 : 0.4),
            width: DIMENSIONS.SCREEN_WIDTH,
          }}>
          <Map
            destinationID={destAddress?.place_id}
            showBack={pickup || openRide}
            rideDetails={{
              current: 'Current Location',
              destination: destName,
            }}
            handleBack={handleBack}
            showLocationView={openRide}
            driverImage={searchStart ? RideTypes[rideSelected].image : -1}
          />
        </View>

        {pickup ? (
          // <BottomSheet ref={BottomSheetRef}>
          <Pickup />
        ) : (
          <OpenRide />
        )}
      </Wrapper>
      <Calendar onHourChange={onHourChange} />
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
    height: DIMENSIONS.SCREEN_HEIGHT * 0.35,
    padding: 10,
  },
});
