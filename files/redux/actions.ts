import types from './constants';

const setUserLoginDATA = (data: Array<any>) => {
  return {type: types.SET_USER_LOGIN_DATA, payload: data};
};
const setIsAuthorized = (data: boolean) => {
  return {type: types.IS_AUTHORIZED, payload: data};
};
const setAppTheme = (data: string) => {
  return {type: types.THEME, payload: data};
};
const setHasLocation = (data: boolean) => {
  return {type: types.HAS_LOCATION, payload: data};
};
const setWalletAmount = (data: number) => {
  return {type: types.WALLET_AMOUNT, payload: data};
};
const setLanguage = (data: string) => {
  return {type: types.LANGUAGE, payload: data};
};

const ACTIONS = {
  setAppTheme,
  setHasLocation,
  setIsAuthorized,
  setUserLoginDATA,
  setWalletAmount,
  setLanguage,
};

export default ACTIONS;
