import {useCallback, useEffect, useState} from 'react';
import {DIMENSIONS} from '../../constants/DIMENSIONS';
import Geolocation from '@react-native-community/geolocation';
import {RequestAPI} from '../../api/RequestAPI';
import API from '../../api/API';
import {useSelector} from 'react-redux';

const ASPECT_RATIO = DIMENSIONS.SCREEN_WIDTH / DIMENSIONS.SCREEN_HEIGHT;
let LATITUDE_DELTA = 2.5 / 111;
let LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;

export const DEFAULT_COORDS = {
  latitude: 28.499816772220655,
  longitude: 77.08359847301288,
  latitudeDelta: LATITUDE_DELTA,
  longitudeDelta: LONGITUDE_DELTA,
};

export interface Coords {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

interface Props {
  destAddress?: string;
}
const useCordinates = ({destAddress}: Props) => {
  const hasLocation = useSelector((state: any) => state.hasLocation);
  const [currentCoordinates, setCurrentCoordinates] =
    useState<Coords>(DEFAULT_COORDS);
  const [destCoordinates, setDestCoordinates] =
    useState<Coords>(DEFAULT_COORDS);
  const [region, setRegion] = useState<Coords>(DEFAULT_COORDS);

  console.log('DESTINATION', destAddress, destCoordinates);

  useEffect(() => {
    if (hasLocation && currentCoordinates) {
      getCoordinates();
    }
    if (destAddress) getAddressCoordinates();
  }, [hasLocation, destAddress]);

  const getAddressCoordinates = () => {
    //   setDestCoordinates(destCoordinates);
    const {lat, lng} = {lat: 28.505984939311542, lng: 77.09613019103396};
    const cord = {
      ...region,
      latitude: lat,
      longitude: lng,
    };
    const res = getBoundingRegion(currentCoordinates, cord);
    setRegion(res);
    setDestCoordinates({
      latitude: lat,
      longitude: lng,
      latitudeDelta: res.latitudeDelta,
      longitudeDelta: res.longitudeDelta,
    });
    setCurrentCoordinates({
      latitude: currentCoordinates.latitude,
      longitude: currentCoordinates.longitude,
      latitudeDelta: res.latitudeDelta,
      longitudeDelta: res.longitudeDelta,
    });
    // RequestAPI.makeRequest(
    //   'GET',
    //   API.GEO_CODE,
    //   {
    //     place_id: destAddress,
    //   },
    //   ({data, errors, status, message}) => {
    //     if (status) {
    //       console.log(data?.results[0]?.geometry?.location, 'ADDER COOR');
    //       const {lat, lng} = {lat: 19.0759837, lng: 72.8776559};
    //       // data?.results[0]?.geometry?.location;

    //       const res = getBoundingRegion(currentCoordinates, {
    //         latitude: lat,
    //         longitude: lng,
    //         latitudeDelta: LATITUDE_DELTA,
    //         longitudeDelta: LONGITUDE_DELTA,
    //       });
    //       setRegion(res);
    //       setCurrentCoordinates({
    //         latitude: currentCoordinates.latitude,
    //         longitude: currentCoordinates.longitude,
    //         latitudeDelta: res.latitudeDelta,
    //         longitudeDelta: res.longitudeDelta,
    //       });
    //       setDestCoordinates({
    //         latitude: lat,
    //         longitude: lng,
    //         latitudeDelta: res.latitudeDelta,
    //         longitudeDelta: res.longitudeDelta,
    //       });
    //     } else {
    //       //   setDestCoordinates(destCoordinates);
    //       const {lat, lng} = {lat: 19.0759837, lng: 72.8776559};
    //       console.log(lat, lng);
    //     }
    //   },
    // );
  };
  const getBoundingRegion = useCallback((current: Coords, dest: Coords) => {
    const latMin = Math.min(current.latitude, dest.latitude);
    const latMax = Math.max(current.latitude, dest.latitude);
    const lngMin = Math.min(current.longitude, dest.longitude);
    const lngMax = Math.max(current.longitude, dest.longitude);

    const latitudeDelta = (latMax - latMin) * 1.5;
    const longitudeDelta = (lngMax - lngMin) * 1.5;

    const centerLatitude = (latMax + latMin) / 2;
    const centerLongitude = (lngMax + lngMin) / 2;
    LATITUDE_DELTA = latitudeDelta;
    LONGITUDE_DELTA = longitudeDelta;

    return {
      latitude: centerLatitude,
      longitude: centerLongitude,
      latitudeDelta,
      longitudeDelta,
    };
  }, []);
  const getCoordinates = () =>
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        const coords = {
          latitude,
          longitude,
          latitudeDelta: LATITUDE_DELTA,
          longitudeDelta: LONGITUDE_DELTA,
        };
        setCurrentCoordinates(coords);
        setRegion(coords);
      },
      error => console.log(error),
      {enableHighAccuracy: true, timeout: 10000, maximumAge: 10000},
    );

  return {currentCoordinates, destCoordinates, region};
};

export default useCordinates;
