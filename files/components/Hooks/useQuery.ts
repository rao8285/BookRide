import React from 'react';
import firestore from '@react-native-firebase/firestore';
import {LatLng} from 'react-native-maps';

export const DATABASE = "RideBooking";

export const TABLES = {
  BOOKINGS: 'bookings',
};

export type POSTDATA = {
  customerName: string;
  customerAddress: string;
  customerCoordinates: LatLng;
  destinationCoordinates: LatLng;
  destinationAddress: string;
  price: number;
  vehicleType: string;
};

const useQuery = () => {
  const DB = firestore().collection(DATABASE);

  const getDBdata = async (tableName: string) => {
    try {
      const data = await DB.doc(tableName)
      console.log(data);
    } catch (error) {
      console.log('ERRR', error);
    }
  };

  const postDBdata = async (tableName: string, data: POSTDATA) => {
    try {
      const response = await DB.doc(tableName).set(data);
      console.log(response);
    } catch (error) {
      console.log('ERRRR', error);
    }
  };

  return {
    getDBdata,
    postDBdata,
  };
};

export default useQuery;
