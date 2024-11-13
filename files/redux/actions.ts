import types from './constants';

export const setUserLoginDATA = (data: Array<any>) => {
  return {type: types.SET_USER_LOGIN_DATA, payload: data};
};
export const setIsAuthorized = (data: boolean) => {
  return {type: types.IS_AUTHORIZED, payload: data};
};
export const setBlackTheme = (data: boolean) => {
  return {type: types.THEME, payload: data};
};