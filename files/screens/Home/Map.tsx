import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import Geolocation from '@react-native-community/geolocation';
import MapView, {Circle, Marker, PROVIDER_GOOGLE} from 'react-native-maps';
import {DIMENSIONS} from '../../constants';

interface Coords {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
}
const Map = () => {
  const ASPECT_RATIO = DIMENSIONS.SCREEN_WIDTH / DIMENSIONS.SCREEN_HEIGHT;
  const LATITUDE = 37.78825;
  const LONGITUDE = -122.4324;
  const LATITUDE_DELTA = 0.0922;
  const LONGITUDE_DELTA = LATITUDE_DELTA * ASPECT_RATIO;
  const [coords, setCoords] = useState<Coords | null>({
    latitude: 28.499816772220655,
    longitude: 77.08359847301288,
    latitudeDelta: LATITUDE_DELTA,
    longitudeDelta: LONGITUDE_DELTA,
  });

  const [nearbyDrivers, setNearbyDrivers] = useState<Coords[]>([
    {
      latitude: 29.5,
      longitude: 77.085,
      latitudeDelta: LATITUDE_DELTA,
      longitudeDelta: LONGITUDE_DELTA,
    },
    {
      latitude: 29.498,
      longitude: 77.082,
      latitudeDelta: LATITUDE_DELTA,
      longitudeDelta: LONGITUDE_DELTA,
    },
    // Add more mock driver locations as needed
  ]);

  useEffect(() => {
    Geolocation.getCurrentPosition(
      position => {
        const {latitude, longitude} = position.coords;
        setCoords({
          latitude,
          longitude,
          latitudeDelta: LATITUDE_DELTA,
          longitudeDelta: LONGITUDE_DELTA,
        });
      },
      error => console.error(error),
      {enableHighAccuracy: true, timeout: 15000, maximumAge: 10000},
    );
  }, []);

  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={[, StyleSheet.absoluteFill]}
      zoomControlEnabled={true}
      key={'AIzaSyB7VGZufQFoCNq1Qt9UAuJxYW3Jl-H4xpw'}
      showsUserLocation
      followsUserLocation
      region={{
        latitude: 28.499816772220655,
        longitude: 77.08359847301288,
        latitudeDelta: LATITUDE_DELTA,
        longitudeDelta: LONGITUDE_DELTA,
      }}>
      {nearbyDrivers.map((driver, index) => (
        <Marker
          key={index}
          coordinate={{latitude: driver.latitude, longitude: driver.longitude}}
          title={`Driver ${index + 1}`}
          description="Nearby Driver"
        />
      ))}
      {/* Custom marker for user location if needed */}
      {coords && (
        <Marker
          coordinate={{latitude: coords.latitude, longitude: coords.longitude}}
          title="Your Location"
          pinColor="blue"
        />
      )}
    </MapView>
  );
};

export default Map;

const styles = StyleSheet.create({});
