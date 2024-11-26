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
  resetGetAgain?: any;
  getCoordinates?: Region;
  getCurrentCoordinates?: Region;
  setCoordinates?: any;
}
const useCordinates = ({
  destAddress,
  getAgain = false,
  resetGetAgain,
  getCoordinates = indiaIntialRegion,
  getCurrentCoordinates = indiaIntialRegion,
  setCoordinates,
}: Props) => {
  const hasLocation = useSelector((state: any) => state.hasLocation);
  const [region, setRegion] = useState<Region>(indiaIntialRegion);

  useEffect(() => {
    if (destAddress) getDestinationCoords();
    else if (hasLocation && getAgain) getCoordinatesFunction();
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
    const {lat, lng} = {lat: 28.472448902892932, lng: 77.07383691650715};
    const res = {
      latitude: lat,
      longitude: lng,
      latitudeDelta: 0.05,
      longitudeDelta: 0.05,
    };
    // console.log(res,getBoundingRegion(currentCoordinates, res),destAddress)
    setCoordinates(res);
    setRegion(getBoundingRegion(getCurrentCoordinates, res));
    // RequestAPI.makeRequest(
    //   'GET',
    //   API.GEO_CODE,
    //   {
    //     place_id: destAddress,
    //   },
    //   ({data, errors, status, message}) => {
    //     if (status) {
    //       console.log(data?.results[0]?.geometry?.location, 'ADDER COOR');
    //     }
    //   },
    // );
  };
  const getCoordinatesFunction = async () => {
    const {status} = await Location.requestForegroundPermissionsAsync();
    if (status == 'granted') {
      const location = await Location.getCurrentPositionAsync({});
      const {latitude, longitude} = location.coords;
      setCoordinates({
        latitude,
        longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      });
      resetGetAgain(false);
    }
  };
  console.log('RESET', getAgain, getCoordinates);
  return {region};
};

export default useCordinates;
