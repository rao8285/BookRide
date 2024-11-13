import {
  ColorValue,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React from 'react';
import {COLORS, DIMENSIONS} from '../../constants';
import {rowStyle, ShadowStyle} from './styles/PredefinedStyles';
import AppText, {AppTextProps} from './AppText';
import useAppTheme from '../Hooks/useAppTheme';

type Props = {
  bgColor?: ColorValue;
  bColor?: ColorValue;
  textColor?: ColorValue;
  bR?: number;
  bW?: number;
  w?: 'half' | 'full' | '2/3';
  mV?: number;
  mH?: number;
  padding?: number;
  titleText: AppTextProps | string;
  shadow?: boolean;
};

const AppButton = ({
  w = 'full',
  bgColor,
  bColor = COLORS.GREY,
  bR = 20,
  bW = 0,
  mH = 5,
  mV = 5,
  titleText = '',
  shadow = false,
  textColor = COLORS.WHITE,
  padding = 10
}: Props) => {
  const {APP_THEME} = useAppTheme();
  return (
    <TouchableOpacity
      style={[
        {
          width:
            w === 'full'
              ? DIMENSIONS.SCREEN_WIDTH * 0.95
              : w === 'half'
              ? DIMENSIONS.SCREEN_WIDTH * 0.4
              : w === '2/3'
              ? DIMENSIONS.SCREEN_WIDTH * 0.7
              : DIMENSIONS.SCREEN_WIDTH * 0.9,
          marginVertical: mV,
          marginHorizontal: mH,
          borderRadius: bR,
          borderColor: bColor,
          borderWidth: bW,
          backgroundColor: bgColor ?? APP_THEME,
          justifyContent: 'center',
          padding: padding,
        },
        shadow && ShadowStyle,
        rowStyle,
        styles.container,
      ]}>
      {typeof titleText == 'string' ? (
        <AppText type="SubHeading" value={titleText} color={textColor} />
      ) : (
        <AppText {...(titleText as AppTextProps)} />
      )}
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  container: {
    alignSelf: 'center',
  },
});
