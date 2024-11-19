import {useSelector} from 'react-redux';
import {COLORS} from '../../constants';
import {StatusBarStyle} from 'react-native';

const useAppTheme = () => {
  const isBlackTheme = useSelector((state: any) => state.isBlackTheme);

  const BACKGROUND_THEME = isBlackTheme ? COLORS.BLACK : COLORS.WHITE;
  const TEXT_THEME = !isBlackTheme ? COLORS.BLACK : COLORS.WHITE;
  const APP_THEME = COLORS.GREEN;
  const STATUSBAR_THEME: StatusBarStyle = !isBlackTheme
    ? 'dark-content'
    : 'light-content';

  return {BACKGROUND_THEME, TEXT_THEME, APP_THEME, STATUSBAR_THEME};
};

export default useAppTheme;
