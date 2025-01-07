import {
  ColorValue,
  DimensionValue,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import React, {ReactNode} from 'react';
import {COLORS} from '../constants';
import AppIcon, {AppIconTypes} from './Utilities/AppIcon';
import AppText, {AppTextProps} from './Utilities/AppText';
import PredefinedStyles from './Utilities/styles/PredefinedStyles';
import useAppTheme from './Hooks/useAppTheme';

type RowViewProps = {
  mainText: string;
  secondText?: string;
  bottomTextC?: ReactNode;
  LeftIconDetails?: AppIconTypes;
  LeftComponent?: ReactNode;
  onPress: () => void;
  textContainerW?: DimensionValue;
  RightComponent?: ReactNode;
  bgColor?: ColorValue;
  bColor?: ColorValue;
  containerStyle?: ViewStyle;
  roundIcon?: boolean;
  disabled?: boolean;
  shadow?: boolean;
  bW?: number;
  mainTextDetails?: Partial<AppTextProps>;
};

const RowView = ({
  LeftIconDetails,
  mainText,
  secondText,
  onPress,
  LeftComponent,
  RightComponent,
  textContainerW,
  bottomTextC,
  bgColor,
  bColor,
  bW,
  containerStyle,
  roundIcon = false,
  disabled = false,
  shadow = false,
  mainTextDetails,
}: RowViewProps) => {
  const {APP_THEME,TEXT_THEME, BACKGROUND_THEME,SECONDARY_BACKGROUND_THEME} = useAppTheme();
  return (
    <TouchableOpacity
      disabled={disabled}
      onPress={onPress}
      style={[
        shadow && PredefinedStyles.ShadowStyle,
        containerStyle,
        {
          ...PredefinedStyles.rowStyle,
          justifyContent: 'space-between',
          borderBottomWidth: bW ?? 0.5,
          padding: 5,
          paddingBottom: 10,
          borderColor: bColor ?? COLORS.LIGHT_GREY2,
          backgroundColor: bgColor ?? BACKGROUND_THEME,
        },
      ]}>
      <View
        style={[
          roundIcon && {
            backgroundColor: BACKGROUND_THEME,
            borderRadius: 50,
            width: 45,
            height: 45,
            marginVertical: 10,
            marginRight: 10,
            borderWidth: 1,
            borderColor: COLORS.LIGHT_GREY,
          },
          PredefinedStyles.NormalCenter,
        ]}>
        {LeftComponent ?? <AppIcon {...(LeftIconDetails as AppIconTypes)} />}
      </View>
      {bottomTextC || secondText ? (
        <View style={{width: textContainerW ?? '80%'}}>
          <AppText
            type="SubHeading"
            value={mainText}
            fontSize={18}
            {...mainTextDetails}
          />
          {bottomTextC ?? <AppText type="normal" value={secondText ?? ''} />}
        </View>
      ) : (
        <AppText
          type="SubHeading"
          value={mainText}
          fontSize={18}
          w={textContainerW ?? '80%'}
          {...mainTextDetails}
        />
      )}
      {RightComponent}
    </TouchableOpacity>
  );
};

export default RowView;

const styles = StyleSheet.create({});
