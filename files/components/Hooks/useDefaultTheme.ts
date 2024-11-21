import {Appearance} from 'react-native';
import {dispatch, reduxSelector} from '../../constants/DIMENSIONS';
import ACTIONS from '../../redux/actions';
import {useEffect} from 'react';

export const THEME_TYPES = {
  SYSTEM: 'system',
  LIGHT: 'light',
  DARK: 'dark',
};
type Props = {
  systemDefault: boolean;
};
const useDefaultTheme = ({systemDefault}: Props) => {
  const appTheme = reduxSelector('appTheme');
  const setAppTheme = ACTIONS.setAppTheme;

  useEffect(() => {
    const updateTheme = () => {
      const systemTheme = Appearance.getColorScheme(); // 'light' or 'dark'
      if (!systemDefault) {
        dispatch(
          setAppTheme(
            systemTheme == THEME_TYPES.DARK
              ? THEME_TYPES.DARK
              : THEME_TYPES.LIGHT,
          ),
        );
      } else if (systemDefault && systemTheme == THEME_TYPES.SYSTEM) {
        dispatch(setAppTheme(THEME_TYPES.SYSTEM));
      }
    };

    // Set initial theme
    updateTheme();
    // Listen for system theme changes
    const listener = Appearance.addChangeListener(() => {
      if (appTheme === THEME_TYPES.SYSTEM) {
        updateTheme();
      }
    });

    // Cleanup listener
    return () => listener?.remove();
  }, [appTheme, systemDefault]);
  console.log('SYSTEMTJE', appTheme,systemDefault);
};

export default useDefaultTheme;
