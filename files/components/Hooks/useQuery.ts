import React from 'react';
import firestore, {
  FirebaseFirestoreTypes,
} from '@react-native-firebase/firestore';
import {LatLng} from 'react-native-maps';

export const DATABASE = 'RideBooking';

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
  status: 'booked' | 'not_booked' | 'rider_cancelled' | 'user_cancelled' | 'ride_completed' | 'payment_completed';
  customerNumber: number
  riderName?: string,
  riderRating?: number,
  riderNumber?: string,
  image?: string,
  vehicle?: {
    vehicleName: string,
    vehicleNumber: string,
    vehicleImage: string,
  },
};

const useQuery = () => {
  const DB = firestore().collection(DATABASE);

  const getDBdata = async (tableName: string) => {
    try {
      const data = await DB.doc(tableName);
      console.log(data);
    } catch (error) {
      console.log('ERRR', error);
    }
  };

  const getConstantDBdata = (
    tableName: string,
    successCallback: (
      snapshot: FirebaseFirestoreTypes.DocumentSnapshot,
    ) => void,
    // filter?: { field: string; operator: FirebaseFirestoreTypes.WhereFilterOp; value: any },
  ) => {
    try {
      // const query = DB.doc(tableName)
      // .collection(tableName) // Adjust this if the structure is different
      // .where(filter.field, filter.operator, filter.value);
      return DB.doc(tableName).onSnapshot(successCallback, error =>
        console.error('Snapshot error:', error),
      );
    } catch (error) {
      console.error('Error setting up snapshot listener:', error);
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
    getConstantDBdata,
    postDBdata,
  };
};

export default useQuery;
