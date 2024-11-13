import {PLATFORM_IOS} from '../../constants/DIMENSIONS';

import {
  check,
  checkMultiple,
  openSettings,
  PERMISSIONS,
  request,
  requestMultiple,
  RESULTS,
} from 'react-native-permissions';

export const useLocation = () => {
  // permission as per the platform
  const permission: any = PLATFORM_IOS
    ? PERMISSIONS.IOS.LOCATION_WHEN_IN_USE
    : [
        PERMISSIONS.ANDROID.ACCESS_COARSE_LOCATION,
        PERMISSIONS.ANDROID.ACCESS_FINE_LOCATION,
      ];
  //check
  const checkLocationPermission = async () => {
    const result = PLATFORM_IOS
      ? await check(permission)
      : await checkMultiple(permission);
    return result;
  };
  //ask
  const askLocationPermission = async () => {
    const result = PLATFORM_IOS
      ? await request(permission)
      : await requestMultiple(permission);
    return result;
  };
  return {askLocationPermission, checkLocationPermission};
};
