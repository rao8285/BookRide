import React, {memo, useCallback, useEffect, useRef, useState} from 'react';
import {
  ActivityIndicator,
  Image,
  ImageRequireSource,
  ImageURISource,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import MapView, {
  Details,
  Marker,
  Polyline,
  PROVIDER_GOOGLE,
  Region,
} from 'react-native-maps';
import {GOOGLE_API} from '../../api/urls';
import {COLORS, DIMENSIONS} from '../../constants';
import AppIcon from '../../components/Utilities/AppIcon';
import useAppTheme from '../../components/Hooks/useAppTheme';
import LocationView from '../../components/LocationView';
// import useCordinates from '../../components/Hooks/useCordinates1';
import useCordinates from '../../components/Hooks/useCordinates';
import {
  customMapStyle,
  indiaIntialRegion,
} from '../../components/Utilities/styles/customMapStyle';
import API_CALLS from '../../api/apiCalls';
import * as Location from 'expo-location';
import AllData from '../Activity/AllData';
import IMAGES from '../../components/IMAGES';
import AppImage from '../../components/Utilities/AppImage';
import MapViewDirections from 'react-native-maps-directions';
import {AddressTypes, RideAddressDetailsType} from './AddressTypes';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';

interface MapProps {
  showBack?: boolean;
  showLocationView?: boolean;
  RideAddressDetails: RideAddressDetailsType;
  handleBack?: () => void;
}

type Riders = {
  id: number;
  latitude: number;
  longitude: number;
  randomType: string;
  randomRotation: number;
};

const DestinationMap = ({
  RideAddressDetails,
  showBack = false,
  showLocationView = false,
  handleBack,
}: MapProps) => {
  const [resetCurrent, setResetCurrent] = useState(true);
  const [locationViewHeight, setLocViewHeight] = useState(50);
  const [loader, setLoader] = useState(true);
  const mapRef = useRef<MapView>(null);
  const {BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME, APP_THEME} =
    useAppTheme();

  const [rideData, setRideData] =
    useState<RideAddressDetailsType>(RideAddressDetails);
  const {current, currentAddress, destination, destinationAddress, region} =
    rideData;

  useEffect(() => {
    if (mapRef.current) {
      // if (!showLocationView) mapRef.current.animateToRegion(region, 1000);
      // else
      mapRef.current.fitToCoordinates(
        [
          {latitude: current.latitude, longitude: current.longitude},
          {latitude: destination.latitude, longitude: destination.longitude},
        ],
        {
          edgePadding: {
            top: locationViewHeight + 70,
            bottom: 50,
            left: 50,
            right: 50,
          },
          animated: true,
        },
      );
    }
  }, [mapRef, rideData, showLocationView, locationViewHeight]);
  useEffect(() => {
    setRideData(RideAddressDetails);
    setTimeout(() => {
      setLoader(false);
    }, 2000);
  }, []);

  const handleGpsButton = () => {
    setResetCurrent(true);
  };
  return (
    <>
      {showLocationView && (
        <View style={styles.rideContainer}>
          <LocationView
            currentName={currentAddress ?? 'Home'}
            destinationName={destinationAddress.name ?? ''}
            containerStyle={{width: DIMENSIONS.SCREEN_WIDTH * 0.9}}
            setLayout={setLocViewHeight}
          />
        </View>
      )}
      {loader ? (
        <View style={[PredefinedStyles.FlexCenter]}>
          <ActivityIndicator color={APP_THEME} size={'large'} animating />{' '}
        </View>
      ) : (
        <MapView
          ref={mapRef}
          provider={PROVIDER_GOOGLE}
          style={[, StyleSheet.absoluteFill]}
          pitchEnabled={false}
          key={GOOGLE_API}
          initialRegion={region}
          customMapStyle={customMapStyle}
          showsMyLocationButton={false}
          showsCompass={false}
          showsIndoors={false}
          showsTraffic={false}
          showsScale={false}
          showsBuildings={false}
          showsIndoorLevelPicker={false}
          showsPointsOfInterest={false}>
          {destination && (
            <Marker
              coordinate={{
                latitude: destination.latitude,
                longitude: destination.longitude,
              }}
            />
          )}
          {current && (
            <Marker
              coordinate={{
                latitude: current.latitude,
                longitude: current.longitude,
              }}>
              <AppImage
                source={IMAGES.Profile}
                style={{
                  width: 40,
                  height: 40,
                }}
                resizeMode="contain"
              />
            </Marker>
          )}

          {/* {destination && (
          <MapViewDirections
            origin={{
              latitude: current.latitude,
              longitude: current.longitude,
            }}
            destination={{
              latitude: destination.latitude,
              longitude: destination.longitude,
            }}
            // apikey={GOOGLE_API}
            apikey={'AIzaSyDfZc2ud9lrHzmNRyKhLmY6Bpef7lYk8FE'}
            onError={er => console.log('EDIRECT', er)}
            strokeColor={APP_THEME}
            strokeWidth={3}
          />
        )} */}
        </MapView>
      )}
      {showBack && (
        <View style={[styles.back, {backgroundColor: BACKGROUND_THEME}]}>
          <AppIcon
            name="left"
            size={15}
            type="AntDesign"
            color={TEXT_THEME}
            onPress={handleBack}
          />
        </View>
      )}
      {/* <TouchableOpacity
        style={[
          styles.gpsButton,
          {backgroundColor: SECONDARY_BACKGROUND_THEME},
        ]}
        onPress={handleGpsButton}>
        <AppIcon
          name="crosshairs-gps"
          type="MaterialCommunityIcons"
          size={25}
          color={COLORS.LIGHT_BLUE}
        />
      </TouchableOpacity> */}
    </>
  );
};
export default memo(DestinationMap);

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    borderRadius: 50,
    left: 10,
    bottom: 10,
    padding: 12,
  },
  rideContainer: {
    borderRadius: 5,
    top: 30,
    alignSelf: 'center',
    zIndex: 10,
  },
  container: {
    flex: 1,
  },
  gpsButton: {
    position: 'absolute',
    bottom: 10,
    right: 20,
    padding: 5,
    borderRadius: 100,
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowColor: '#000',
    elevation: 10,
  },
  gpsLiveButton: {
    position: 'absolute',
    bottom: 10,
    gap: 5,
    right: '33%',
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 5,
    borderRadius: 100,
    backgroundColor: COLORS.LIGHT_BLUE,
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowColor: '#000',
    elevation: 10,
  },
  outOfRange: {
    position: 'absolute',
    top: '20%',
    left: '45%',
    padding: 12,
    backgroundColor: '#fff',
    borderRadius: 100,
    shadowOffset: {width: 1, height: 1},
    shadowOpacity: 0.2,
    shadowRadius: 4,
    shadowColor: '#000',
    elevation: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  centerMarkerContainer: {
    left: '50%',
    marginLeft: -15,
    marginTop: -5,
    // zIndex:1,
    position: 'absolute',
    top: '50%',
  },
  marker: {
    resizeMode: 'contain',
    height: 30,
    width: 30,
  },
});
