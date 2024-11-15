import types from './constants';

 const setUserLoginDATA = (data: Array<any>) => {
  return {type: types.SET_USER_LOGIN_DATA, payload: data};
};
 const setIsAuthorized = (data: boolean) => {
  return {type: types.IS_AUTHORIZED, payload: data};
};
 const setBlackTheme = (data: boolean) => {
  return {type: types.THEME, payload: data};
};
 const setHasLocation = (data: boolean) => {
  return {type: types.HAS_LOCATION, payload: data};
};

 const ACTIONS = {
  setBlackTheme,
  setHasLocation,
  setIsAuthorized,
  setUserLoginDATA
 }

 export default ACTIONS