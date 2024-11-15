import React, {useEffect, useState} from 'react';
import {StyleSheet} from 'react-native';
import MapView, {
  Circle,
  Marker,
  Polyline,
  PROVIDER_GOOGLE,
} from 'react-native-maps';
import {GOOGLE_API} from '../../api/urls';
import {Coords} from '../../components/Hooks/useCordinates';

interface MapProps {
  current: Coords;
  region: Coords;
  dest?: Coords;
}
const Map = ({current, dest, region}: MapProps) => {
  const [coords, setCoords] = useState<Coords>(current);

  return (
    <MapView
      provider={PROVIDER_GOOGLE}
      style={[, StyleSheet.absoluteFill]}
      zoomControlEnabled={true}
      key={GOOGLE_API}
      showsUserLocation
      followsUserLocation
      region={region}>
      {coords && (
        <Marker
          coordinate={{latitude: coords.latitude, longitude: coords.longitude}}
          title="Your Location"
          pinColor="blue"
        />
      )}
      {dest && (
        <Marker
          coordinate={{latitude: dest.latitude, longitude: dest.longitude}}
          title="CAR Location"
          pinColor="RED"
        />
      )}
      {dest && (
        <Polyline
          coordinates={[
            {
              latitude: coords.latitude,
              longitude: coords.longitude,
            },
            {
              latitude: dest.latitude,
              longitude: dest.longitude,
            },
          ]}
          strokeColor="#0000FF" // Color of the polyline
          strokeWidth={3} // Width of the polyline
        />
      )}
    </MapView>
  );
};

export default Map;

const styles = StyleSheet.create({});
