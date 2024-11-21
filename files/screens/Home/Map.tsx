import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import MapView, {
  Circle,
  Marker,
  Polyline,
  PROVIDER_GOOGLE,
} from 'react-native-maps';
import {GOOGLE_API} from '../../api/urls';
import {Coords} from '../../components/Hooks/useCordinates';
import {COLORS, DIMENSIONS} from '../../constants';
import AppIcon from '../../components/Utilities/AppIcon';
import AppInput from '../../components/Utilities/AppInput';
import useAppTheme from '../../components/Hooks/useAppTheme';

interface MapProps {
  current: Coords;
  region: Coords;
  dest?: Coords;
  showBack?: boolean;
  rideDetails?: {
    current: string;
    destination: string;
  };
  handleBack?: () => void;
}
const Map = ({
  current,
  dest,
  region,
  rideDetails,
  showBack = false,
  handleBack,
}: MapProps) => {
  const {BACKGROUND_THEME, TEXT_THEME} = useAppTheme();
  const [coords, setCoords] = useState<Coords>(current);
  const [origin, setOrigin] = useState<any>('');
  const [destination, setDestination] = useState<any>('');

  useEffect(() => {
    setOrigin(rideDetails?.current);
    setDestination(rideDetails?.destination);
  }, [rideDetails?.destination]);

  const RideDetails = () => {
    return (
      <View style={styles.rideContainer}>
        <AppInput
          errors={undefined}
          touched
          onChangeText={text => setOrigin(text)}
          value={origin}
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
          bgColor={COLORS.GREY}
          placeholderTextColor={COLORS.PLACEHOLDER}
        />
      </View>
    );
  };

  return (
    <>
      <RideDetails />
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
            coordinate={{
              latitude: coords.latitude,
              longitude: coords.longitude,
            }}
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
      {showBack && (
        <View style={styles.back}>
          <AppIcon
            name="left"
            size={15}
            type="AntDesign"
            color={TEXT_THEME}
            onPress={handleBack}
          />
        </View>
      )}
    </>
  );
};

export default Map;

const styles = StyleSheet.create({
  back: {
    backgroundColor: COLORS.WHITE,
    position: 'absolute',
    borderRadius: 50,
    left: 20,
    bottom: 20,
    padding: 15,
  },
  rideContainer: {
    backgroundColor: COLORS.WHITE,
    position: 'absolute',
    borderRadius: 5,
    top: 20,
    left: 10,
    width: DIMENSIONS.SCREEN_WIDTH * 0.9,
    height: DIMENSIONS.SCREEN_HEIGHT * 0.1,
    alignSelf: 'center',
  },
});
