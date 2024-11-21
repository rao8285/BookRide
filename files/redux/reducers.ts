import { THEME_TYPES } from '../components/Hooks/useDefaultTheme';
import { LANGUAGE_TYPE } from '../language/LANGUAGE_TYPE';
import types from './constants';

export const initialState = {
  userLoginData: [],
  isAuthorized: false,
  appTheme: THEME_TYPES.SYSTEM,
  hasLocation: false,
  walletAmount: 0,
  language: LANGUAGE_TYPE.EN
};

const rootReducer = (
  state = initialState,
  action: {type: string; payload: any},
) => {
  switch (action.type) {
    case types.SET_USER_LOGIN_DATA:
      return {...state, userLoginData: action.payload};
    case types.IS_AUTHORIZED:
      return {...state, isAuthorized: action.payload};
    case types.THEME:
      return {...state, appTheme: action.payload};
    case types.HAS_LOCATION:
      return {...state, hasLocation: action.payload};
    case types.WALLET_AMOUNT:
      return {...state, walletAmount: action.payload};
    case types.LANGUAGE:
      return {...state, language: action.payload};
    default:
      return state;
  }
};

export default rootReducer;
