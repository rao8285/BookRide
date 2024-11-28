import React, {
  Dispatch,
  memo,
  SetStateAction,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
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
import {AddressTypes} from './AddressTypes';

const {Riders} = AllData;
interface MapProps {
  setCurrentAddress: Dispatch<SetStateAction<AddressTypes>>;
}

type Riders = {
  id: number;
  latitude: number;
  longitude: number;
  randomType: string;
  randomRotation: number;
};

const CurrentMap = ({setCurrentAddress}: MapProps) => {
  const [resetCurrent, setResetCurrent] = useState(true);
  const [ridersData, setRidersData] = useState<Array<Riders>>([
    {
      id: 1,
      latitude: indiaIntialRegion.latitude,
      longitude: indiaIntialRegion.longitude,
      randomRotation: 120,
      randomType: 'SUV',
    },
  ]);
  const mapRef = useRef<MapView>(null);
  const {BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();

  const [newCurrent, setNewCurrent] = useState<Region>(indiaIntialRegion);

  const {region} = useCordinates({
    getAgain: resetCurrent,
    resetGetAgain: setResetCurrent,
    getCurrentCoordinates: newCurrent,
    setCoordinates: setNewCurrent,
  });

  useEffect(() => {
    if (mapRef.current && !resetCurrent) {
      console.log('WORKING', resetCurrent, newCurrent);
      mapRef.current.animateToRegion(newCurrent, 1000);
      handleRegionChangeComplete(newCurrent, {
        isGesture: false,
      });
    }
  }, [mapRef, resetCurrent]);

  useEffect(() => {
    setTimeout(() => {
      getRiders();
    }, 2000);
  }, [newCurrent]);

  const handleRegionChangeComplete = async (
    newRegion: Region,
    {isGesture}: Details,
  ) => {
    if (isGesture) {
      setNewCurrent({
        ...newCurrent,
        latitude: newRegion.latitude,
        longitude: newRegion.longitude,
      });
    }
    const fullAddress = await API_CALLS.reverseGeoCodeAPI(
      newRegion.latitude,
      newRegion.longitude,
    );
    console.log('first', fullAddress);
    const address: AddressTypes = {
      address: fullAddress,
      latitude: newRegion.latitude,
      longitude: newRegion.longitude,
    };
    setCurrentAddress(address);
    // setResetCurrent(true);
  };

  const getRiders = useCallback(() => {
    if (newCurrent.latitude === indiaIntialRegion.latitude) return;
    const markers: Array<any> = Array.from({length: 10}, (_, index) => {
      const randomType = Riders[Math.floor(Math.random() * Riders.length)];
      const randomRotation = Math.floor(Math.random() * 360);
      const latitude = newCurrent?.latitude + (Math.random() - 0.5) * 0.05;
      const longitude = newCurrent?.longitude + (Math.random() - 0.5) * 0.05;

      return {
        id: index,
        latitude,
        longitude,
        randomType,
        randomRotation,
      };
    });
    console.log('NEW LOCATIONS RIDER', markers[0]);
    setRidersData(markers);
  }, [newCurrent]);

  const handleGpsButton = () => {
    setResetCurrent(true);
  };
  // console.log('MAP', newCurrent, resetCurrent, ridersData[0], destCoordinates);
  return (
    <>
      <MapView
        ref={mapRef}
        provider={PROVIDER_GOOGLE}
        style={[, StyleSheet.absoluteFill]}
        onRegionChangeComplete={handleRegionChangeComplete}
        pitchEnabled={false}
        key={GOOGLE_API}
        initialRegion={indiaIntialRegion}
        customMapStyle={customMapStyle}
        showsMyLocationButton={false}
        showsCompass={false}
        showsIndoors={false}
        showsTraffic={false}
        showsScale={false}
        showsBuildings={false}
        showsIndoorLevelPicker={false}
        showsPointsOfInterest={false}
        showsUserLocation
        followsUserLocation>
        {ridersData.length &&
          ridersData.map((marker: Riders, index: number) => (
            <Marker
              key={index}
              zIndex={index + 1}
              anchor={{x: 0.5, y: 0.5}}
              coordinate={{
                latitude: marker?.latitude,
                longitude: marker?.longitude,
              }}>
              <View
                style={{
                  transform: [{rotate: `${marker.randomRotation}deg`}],
                }}>
                <AppImage
                  source={
                    marker.randomType == 'Auto'
                      ? IMAGES.AutoMap
                      : marker.randomType == 'SUV'
                      ? IMAGES.SUVMap
                      : marker.randomType == 'Scooty'
                      ? IMAGES.ScootyMap
                      : marker.randomType == 'Sedan'
                      ? IMAGES.SedanMap
                      : IMAGES.HatchBackMap
                  }
                  style={{
                    width: 40,
                    height: 40,
                  }}
                  resizeMode="contain"
                />
              </View>
            </Marker>
          ))}
      </MapView>
      <View style={styles.centerMarkerContainer}>
        <AppIcon
          name="location-pin"
          type="MaterialIcons"
          size={30}
          color={COLORS.GREEN}
          style={styles.marker}
        />
      </View>
      <TouchableOpacity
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
      </TouchableOpacity>
    </>
  );
};
export default memo(CurrentMap);

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    borderRadius: 50,
    left: 20,
    bottom: 20,
    padding: 15,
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
