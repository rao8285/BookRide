import {ScrollView, StyleSheet, Text, View} from 'react-native';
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
import useCordinates, { DEFAULT_COORDS } from '../../components/Hooks/useCordinates';
import Map from '../Home/Map';

type Type = {
  id: number;
  name: string;
  time: number;
  Passengers: number;
  price: number;
};
const RideTypes: Array<Type> = [
  {id: 1, name: 'Hatchback', time: 4, Passengers: 4, price: 500},
  {id: 2, name: 'Sedan', time: 5, Passengers: 4, price: 600},
  {id: 3, name: 'SUV', time: 10, Passengers: 7, price: 900},
  {id: 4, name: 'Auto', time: 2, Passengers: 3, price: 200},
  {id: 5, name: 'Bike', time: 1, Passengers: 1, price: 100},
];

const BookRide = ({navigation, route}: any) => {
  const {destDetails} = route?.params;
  const [pickup, setPickup] = useState(false);
  const [rideSelected, setRideSelected] = useState(0);
  const [openRide, setOpenRide] = useState(false);
  const [destAddress, setDestAdress] = useState<any>();

  const {APP_THEME} = useAppTheme();

  const {currentCoordinates, destCoordinates, region} = useCordinates({
    destAddress: destAddress?.place_id,
  });
console.log(region,DEFAULT_COORDS,currentCoordinates,destCoordinates,"BOOKRDIE")
  const destName = destAddress?.structured_formatting?.main_text;

  useEffect(() => {
    destName && !openRide && setPickup(true);
  }, [destName, openRide]);
  useEffect(() => {
    setDestAdress(destDetails);
  }, []);

  const handleBack = () => {
    if (openRide) {
      setOpenRide(false);
    }else{
      navigation?.goBack()
    }
  };

  const Pickup = () => {
    return (
      <View style={[styles.bottom]}>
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
            color: COLORS.BLACK,
          }}
          RightComponent={
            <AppIcon
              name="pencil"
              size={20}
              type="MaterialCommunityIcons"
              color="black"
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
          {height: DIMENSIONS.SCREEN_HEIGHT * 0.7, paddingBottom: 50},
        ]}>
        <View style={{height: '63%'}}>
          <ScrollView showsVerticalScrollIndicator={false}>
            {RideTypes.map((item: Type, index: number) => {
              const isSelect = rideSelected == item.id;
              return (
                <RowView
                  key={index}
                  bgColor={isSelect ? COLORS.LIGHT_GREEN : COLORS.WHITE}
                  bColor={isSelect ? APP_THEME : COLORS.LIGHT_GREY}
                  mainText={item.name}
                  onPress={() => setRideSelected(item.id)}
                  textContainerW={'65%'}
                  LeftComponent={
                    <View>
                      <VoucherSVG />
                    </View>
                  }
                  RightComponent={
                    <AppText type="SubHeading" value={'Rs. ' + item.price} />
                  }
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
                          color={COLORS.LIGHT_GREY}
                          mR={5}
                        />
                        <AppText type="normal" value={item.time + ' mins'} />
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
                          value={item.Passengers + ' Passengers'}
                        />
                      </View>
                    </View>
                  }
                  containerStyle={{
                    borderWidth: 0.5,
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
            <AppText type="normal" value="Wallet" color={COLORS.BLACK} />
            <AppIcon
              name="right"
              size={15}
              type="AntDesign"
              color={COLORS.BLACK}
            />
          </View>
        </View>
        <View
          style={[
            PredefinedStyles.rowStyle,
            {marginVertical: 10, justifyContent: 'space-between'},
          ]}>
          <AppText type="SubHeading" value="Promos / Vouchers" />
          <AppIcon
            name="right"
            size={15}
            type="AntDesign"
            color={COLORS.BLACK}
          />
        </View>
        <View style={styles.border} />
        <View style={PredefinedStyles.rowStyle}>
          <AppIcon
            name="calendar"
            size={25}
            type="AntDesign"
            color={APP_THEME}
            bW={2}
            roundIcon
          />
          <AppButton
            onPress={() => {}}
            titleText={'Book GoRide ' + RideTypes[rideSelected]?.name}
            w={'contain'}
          />
        </View>
      </View>
    );
  };
  return (
    <>
      <Wrapper
        translucent={true}
        statusBackground={'transparent'}
        barStyle="dark-content"
        wrapperStyle={{backgroundColor: COLORS.GREY}}>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * (pickup ? 0.65 : 0.3),
            width: DIMENSIONS.SCREEN_WIDTH,
          }}>
          <Map
            dest={destCoordinates}
            current={currentCoordinates}
            region={region}
            showBack={pickup || openRide}
            rideDetails={{
              current: 'Current Location',
              destination: destName,
            }}
            handleBack={handleBack}
          />
        </View>

        {pickup ? (
          // <BottomSheet ref={BottomSheetRef}>
          <Pickup />
        ) : (
          <OpenRide />
        )}
      </Wrapper>
    </>
  );
};

export default BookRide;

const styles = StyleSheet.create({
  border: {
    borderRadius: 10,
    borderWidth: 0.3,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
  },
  bottom: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: COLORS.WHITE,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.35,
    padding: 10,
  },
});
