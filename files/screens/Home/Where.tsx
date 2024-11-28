import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {SetStateAction, useCallback, useEffect, useState} from 'react';
import useAppTheme from '../../components/Hooks/useAppTheme';
import AppIcon from '../../components/Utilities/AppIcon';
import AppText from '../../components/Utilities/AppText';
import {COLORS} from '../../constants';
import AppInput from '../../components/Utilities/AppInput';
import GroupButtonManager from './GroupButtonManager';
import {RequestAPI} from '../../api/RequestAPI';
import API from '../../api/API';
import RowView from '../../components/RowView';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import {useNavigation} from '@react-navigation/native';
import {AddressTypes, RideAddressDetailsType} from './AddressTypes';
import {LatLng, Region} from 'react-native-maps';
import {indiaIntialRegion} from '../../components/Utilities/styles/customMapStyle';
import API_CALLS from '../../api/apiCalls';

type WhereProps = {
  openWhere: boolean;
  setOpenWhere: Function;
  currentAddress: AddressTypes;
};

const Where = ({openWhere, setOpenWhere, currentAddress}: WhereProps) => {
  const navigation: any = useNavigation();
  const {
    APP_THEME,
    BACKGROUND_THEME,
    TEXT_THEME,
    SECONDARY_BACKGROUND_THEME,
    STATUSBAR_THEME,
  } = useAppTheme();
  const [currentLocation, setCurrentLocation] = useState('');
  const [locations, setLocations] = useState([{id: 1, value: ''}]);
  const [placesData, setPlacesData] = useState([]);

  const closeModal = () => setOpenWhere(false);

  useEffect(() => {
    setPlacesData([]);
    setLocations([{id: 1, value: ''}]);
    setCurrentLocation(currentAddress.address);
  }, [currentAddress]);

  const handleInputChange = (id: number, text: string) => {
    if (text.length > 3) {
      placesAPI(text);
    } else if (text.length == 0) setPlacesData([]);
    setLocations(prevLocations =>
      prevLocations.map(loc => (loc.id === id ? {...loc, value: text} : loc)),
    );
  };
  const handleCurrentInputChange = (text: string) => {
    if (text.length == 0) setPlacesData([]);
    else if (text.length > 3) {
      placesAPI(text);
    }
    setCurrentLocation(text);
  };

  const placesAPI = async (text: string) => {
    const places: any = await API_CALLS.placesPredictionsAPI(text);
    console.log('API RESult', places, text);
    setPlacesData(places);
  };

  const addNewLocation = () => {
    const newId = locations.length + 1;
    setLocations([...locations, {id: newId, value: ''}]);
  };
  const tempParams = {
    description: 'Mumbai, Maharashtra, India',
    matched_substrings: [{length: 6, offset: 0}],
    place_id: 'ChIJwe1EZjDG5zsRaYxkjY_tpF0',
    reference: 'ChIJwe1EZjDG5zsRaYxkjY_tpF0',
    structured_formatting: {
      main_text: 'Mumbai',
      main_text_matched_substrings: [{length: 6, offset: 0}],
      secondary_text: 'Maharashtra, India',
    },
    terms: [
      {offset: 0, value: 'Mumbai'},

      {offset: 8, value: 'Maharashtra'},

      {offset: 21, value: 'India'},
    ],
    types: ['locality', 'political', 'geocode'],
  };

  useEffect(() => {
    setPlacesData([]);
    setLocations([{id: 1, value: ''}]);
  }, [openWhere]);

  // const RideAddressDetails: RideAddressDetailsType = ;
  const getBoundingRegion = useCallback((current: LatLng, dest: LatLng) => {
    const latMin = Math.min(current.latitude, dest.latitude);
    const latMax = Math.max(current.latitude, dest.latitude);
    const lngMin = Math.min(current.longitude, dest.longitude);
    const lngMax = Math.max(current.longitude, dest.longitude);

    const latitudeDelta = (latMax - latMin) * 1.5;
    const longitudeDelta = (lngMax - lngMin) * 1.5;

    const centerLatitude = (latMax + latMin) / 2;
    const centerLongitude = (lngMax + lngMin) / 2;
    console.log('REGION CAL', {
      latitude: centerLatitude,
      longitude: centerLongitude,
      latitudeDelta,
      longitudeDelta,
    });
    return {
      latitude: centerLatitude,
      longitude: centerLongitude,
      latitudeDelta,
      longitudeDelta,
    };
  }, []);

  const getReqData = async (location: any) => {
    try {
      const dest = await API_CALLS.geoCodeAPI(location?.place_id);
      
      const delta = getBoundingRegion(
        {
          latitude: currentAddress.latitude,
          longitude: currentAddress.longitude,
        },
        {
          latitude: dest.lat,
          longitude: dest.lng,
        },
      );
      const finalData: RideAddressDetailsType = {
        current: {
          latitude: currentAddress.latitude,
          longitude: currentAddress.longitude,
          latitudeDelta: delta.latitudeDelta,
          longitudeDelta: delta.longitudeDelta,
        },
        region: delta,
        currentAddress: currentLocation,
        destination: {
          latitude: dest.lat,
          longitude: dest.lng,
          latitudeDelta: delta.latitudeDelta,
          longitudeDelta: delta.longitudeDelta,
        },
        destinationAddress: {
          name: location?.structured_formatting?.main_text,
          fullAddress: location?.structured_formatting?.secondary_text,
        },
      };
      // console.log("FINAL",finalData)
      setOpenWhere(false);
      navigation?.navigate('BookRide', {
        RideAddressDetails: finalData,
      });
    } catch (error) {
      console.log('ERR', error);
    }
    // setRegion(
    //   getBoundingRegion(
    //     {
    //       latitude: currentAddress.latitude,
    //       longitude: currentAddress.longitude,
    //     },
    //     {
    //       latitude: currentAddress.latitude,
    //       longitude: currentAddress.longitude,
    //     },
    //   ),
    // );
  };

  return (
    <Modal
      visible={openWhere}
      onRequestClose={closeModal}
      animationType="slide">
      <StatusBar
        translucent={false}
        barStyle={STATUSBAR_THEME}
        backgroundColor={BACKGROUND_THEME}
      />
      <View
        style={[
          {
            flex: 1,
            backgroundColor: BACKGROUND_THEME,
            padding: 10,
          },
        ]}>
        <View style={[PredefinedStyles.rowStyle, {padding: 5}]}>
          <AppIcon
            name="close"
            size={25}
            type="AntDesign"
            color={TEXT_THEME}
            mR={20}
            onPress={closeModal}
          />
          <AppText value="Where do you want to go ?" type="Heading" />
        </View>
        <View style={styles.inputContainer}>
          <AppInput
            onChangeText={t => {
              handleCurrentInputChange(t);
            }}
            errors={undefined}
            touched
            value={currentLocation}
            bR={5}
            mV={15}
            IconLeft={{
              name: 'location-pin',
              size: 20,
              type: 'MaterialIcons',
              mL: 15,
            }}
            w="80%"
          />
          <View style={[styles.inputContainer, {padding: 0}]} />

          <View style={styles.container}>
            <View
              style={{
                justifyContent: 'space-between',
                ...PredefinedStyles.rowStyle,
              }}>
              <AppInput
                errors={undefined}
                touched
                onChangeText={text => handleInputChange(1, text)}
                value={locations[0].value}
                placeholder={`Where to?`}
                bR={5}
                mV={15}
                IconLeft={{
                  name: 'location-pin',
                  size: 20,
                  type: 'MaterialIcons',
                  mL: 5,
                  color: COLORS.RED,
                }}
                w="2/3"
                placeholderTextColor={COLORS.PLACEHOLDER}
              />
              <AppIcon
                name="pluscircleo"
                size={40}
                type="AntDesign"
                color={APP_THEME}
                onPress={addNewLocation}
              />
            </View>
            <View style={{alignSelf: 'flex-start'}}>
              {locations.map((location, index) => {
                if (index == 0) return;
                return (
                  <AppInput
                    errors={undefined}
                    touched
                    key={location.id}
                    onChangeText={text => handleInputChange(location.id, text)}
                    value={location.value}
                    placeholder={`Stop ${index}`}
                    bR={5}
                    mV={15}
                    IconLeft={{
                      name: 'location-pin',
                      size: 20,
                      type: 'MaterialIcons',
                      mL: 5,
                      color: COLORS.RED,
                    }}
                    w="2/3"
                    placeholderTextColor={COLORS.PLACEHOLDER}
                  />
                );
              })}
            </View>
            {placesData?.length == 0 && (
              <GroupButtonManager setOpenWhere={setOpenWhere} fromWhere />
            )}
          </View>
        </View>

        <ScrollView showsVerticalScrollIndicator={false}>
          {placesData?.length > 0 &&
            placesData?.map((item: any, index) => (
              <RowView
                onPress={() => getReqData(item)}
                key={index}
                mainText={item?.structured_formatting?.main_text}
                secondText={item?.description}
                LeftIconDetails={{
                  name: 'location-pin',
                  type: 'MaterialIcons',
                  size: 25,
                  color: TEXT_THEME,
                }}
              />
            ))}
          {/* {nearbyLocations.map((item, index) => (
            <View
              key={index}
              style={{
                ...rowStyle,
                justifyContent: 'space-between',
                borderBottomWidth: 0.5,
                padding: 5,
                borderColor: COLORS.LIGHT_GREY,
              }}>
              <View
                style={{
                  backgroundColor: COLORS.WHITE,
                  borderRadius: 50,
                  width: 45,
                  height: 45,
                  marginVertical: 10,
                  borderWidth: 1,
                  borderColor: COLORS.LIGHT_GREY,
                  ...NormalCenter,
                }}>
                <AppIcon
                  name="location-pin"
                  type="MaterialIcons"
                  size={25}
                  color={TEXT_THEME}
                />
              </View>
              <View style={{width: '80%'}}>
                <AppText type="SubHeading" value={item.name} fontSize={18} />
                <AppText type="normal" value={item.address} />
              </View>
            </View>
          ))} */}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default Where;

const styles = StyleSheet.create({
  inputContainer: {
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
    padding: 10,
  },
  container: {
    padding: 10,
  },
});
