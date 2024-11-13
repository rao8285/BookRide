import types from './constants';

export const initialState = {
  userLoginData: [],
  isAuthorized: false,
  isBlackTheme: false,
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
      return {...state, isBlackTheme: action.payload};
    default:
      return state;
  }
};

export default rootReducer;
