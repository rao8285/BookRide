import {Region} from 'react-native-maps';

export type AddressTypes = {
  latitude: number;
  longitude: number;
  address: string;
};

type fullAddressType = {
  name: string;
  fullAddress: string;
};
export type RideAddressDetailsType = {
  current: Region;
  destination: Region;
  region: Region;
  currentAddress: string;
  destinationAddress: fullAddressType;
};
