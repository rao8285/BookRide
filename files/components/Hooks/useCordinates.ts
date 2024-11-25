import {useCallback, useEffect, useState} from 'react';
import {useSelector} from 'react-redux';
import * as Location from 'expo-location';
import {Region} from 'react-native-maps';
import {indiaIntialRegion} from '../Utilities/styles/customMapStyle';
import {DIMENSIONS} from '../../constants';
import {RequestAPI} from '../../api/RequestAPI';
import API from '../../api/API';
export interface Coords {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}

interface Props {
  destAddress?: string;
  getAgain?: boolean;
}
const useCordinates = ({destAddress, getAgain = false}: Props) => {
  const hasLocation = useSelector((state: any) => state.hasLocation);
  const [currentCoordinates, setCurrentCoordinates] =
    useState<Region>(indiaIntialRegion);
  const [destCoordinates, setDestCoordinates] =
    useState<Region>(indiaIntialRegion);
  const [region, setRegion] = useState<Region>(indiaIntialRegion);

  useEffect(() => {
    if (hasLocation || getAgain) getCoordinates();
    if (destAddress) getDestinationCoords();
  }, [hasLocation, getAgain, destAddress]);

  const getBoundingRegion = useCallback((current: Coords, dest: Coords) => {
    const latMin = Math.min(current.latitude, dest.latitude);
    const latMax = Math.max(current.latitude, dest.latitude);
    const lngMin = Math.min(current.longitude, dest.longitude);
    const lngMax = Math.max(current.longitude, dest.longitude);

    const latitudeDelta = (latMax - latMin) * 1.5;
    const longitudeDelta = (lngMax - lngMin) * 1.5;

    const centerLatitude = (latMax + latMin) / 2;
    const centerLongitude = (lngMax + lngMin) / 2;

    return {
      latitude: centerLatitude,
      longitude: centerLongitude,
      latitudeDelta,
      longitudeDelta,
    };
  }, []);
  const getDestinationCoords = () => {

    const {lat, lng} = {lat: 19.0759837, lng: 72.8776559};
    const res = {
      latitude: lat,
      longitude: lng,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
    // console.log(res,getBoundingRegion(currentCoordinates, res),destAddress)
    setDestCoordinates(res);
    setRegion(getBoundingRegion(currentCoordinates, res));
    RequestAPI.makeRequest(
      'GET',
      API.GEO_CODE,
      {
        place_id: destAddress,
      },
      ({data, errors, status, message}) => {
        if (status) {
          console.log(data?.results[0]?.geometry?.location, 'ADDER COOR');
        }
      },
    );
  };
  const getCoordinates = async () => {
    const {status} = await Location.requestForegroundPermissionsAsync();
    if (status == 'granted') {
      const location = await Location.getCurrentPositionAsync({});
      const {latitude, longitude} = location.coords;
      setCurrentCoordinates({
        latitude,
        longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
    }
  };
  return {currentCoordinates, destCoordinates, region};
};

export default useCordinates;
