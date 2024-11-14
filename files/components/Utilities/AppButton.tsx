import {
  ColorValue,
  DimensionValue,
  FlexStyle,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {ReactNode} from 'react';
import {COLORS, DIMENSIONS} from '../../constants';
import {rowStyle, ShadowStyle} from './styles/PredefinedStyles';
import AppText, {AppTextProps} from './AppText';
import useAppTheme from '../Hooks/useAppTheme';
import AppIcon, {AppIconTypes} from './AppIcon';

export type ButtonProps = {
  bgColor?: ColorValue;
  bColor?: ColorValue;
  textColor?: ColorValue;
  bR?: number;
  bW?: number;
  w?: 'half' | 'full' | 'contain' | DimensionValue;
  mV?: number;
  mH?: number;
  padV?: number;
  titleText: AppTextProps | string;
  shadow?: boolean;
  onPress: () => void;
  IconLeft?: AppIconTypes;
  IconLComp?: ReactNode;
  iconW?: DimensionValue;
  justifyContent?: FlexStyle['justifyContent'];
  padH?: number
};

const AppButton = ({
  w = 'full',
  bgColor,
  bColor = COLORS.GREY,
  bR = 30,
  bW = 0,
  mH = 5,
  mV = 5,
  titleText = '',
  shadow = false,
  textColor = COLORS.WHITE,
  padV = 10,
  padH = 10,
  onPress,
  IconLComp,
  IconLeft,
  iconW,
  justifyContent,
}: ButtonProps) => {
  const {APP_THEME} = useAppTheme();
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        {
          width:
            w === 'contain'
              ? '85%'
              : w === 'half'
              ? '50%'
              : w === 'full'
              ? '100%'
              : w,
          marginVertical: mV,
          marginHorizontal: mH,
          borderRadius: bR,
          borderColor: bColor,
          borderWidth: bW,
          backgroundColor: bgColor ?? APP_THEME,
          justifyContent: justifyContent ?? 'center',
          paddingVertical: padV,
          paddingHorizontal: padH,
        },
        shadow && ShadowStyle,
        rowStyle,
        styles.container,
      ]}>
      {(IconLeft || IconLComp) && (
        <View style={{width: iconW ?? '10%'}}>
          {IconLeft ? <AppIcon {...(IconLeft as AppIconTypes)} /> : IconLComp}
        </View>
      )}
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
