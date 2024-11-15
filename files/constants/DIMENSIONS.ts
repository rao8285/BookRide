import {createNavigationContainerRef} from '@react-navigation/native';
import {Dimensions, Platform} from 'react-native';
import {store} from '../redux/store';
import {initialState} from '../redux/reducers';

const {height, width} = Dimensions.get('window');

export const DIMENSIONS = {
  SCREEN_HEIGHT: height,
  SCREEN_WIDTH: width,
};

export const PLATFORM_IOS = Platform.OS == 'ios';

export const NavigationRef = createNavigationContainerRef();

export const dispatch = store.dispatch;


// Enhanced TypeScript-friendly reduxSelector function
export const reduxSelector = (
  keys: keyof typeof initialState | (keyof typeof initialState)[],
) => {
  const state = store.getState();

  if (typeof keys === 'string') {
    return state[keys];
  }

  if (Array.isArray(keys)) {
    const selectedValues: Partial<typeof state> = {};
    keys.forEach(key => {
      selectedValues[key] = state[key];
    });
    return selectedValues;
  }

  return null;
};
