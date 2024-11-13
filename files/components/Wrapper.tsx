import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  ViewStyle,
  StatusBar,
  ColorValue,
} from 'react-native';
import React, {ReactNode} from 'react';
import useAppTheme from './Hooks/useAppTheme';
import {screenContainer} from './Utilities/styles/PredefinedStyles';

type Props = {
  children: ReactNode;
  wrapperStyle?: ViewStyle;
  translucent?: boolean;
  statusBackground?: ColorValue;
};
const Wrapper = ({
  children,
  wrapperStyle,
  translucent,
  statusBackground,
}: Props) => {
  const {BACKGROUND_THEME, STATUSBAR_THEME} = useAppTheme();
  return (
    <SafeAreaView
      style={[
        {
          backgroundColor: BACKGROUND_THEME,
        },
        screenContainer,
        wrapperStyle,
      ]}>
      <StatusBar
        barStyle={STATUSBAR_THEME ?? 'default'}
        translucent={translucent}
        backgroundColor={statusBackground}
      />
      {children}
    </SafeAreaView>
  );
};

export default Wrapper;
