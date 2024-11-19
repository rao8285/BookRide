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
import AppText from './Utilities/AppText';
import PredefinedStyles from './Utilities/styles/PredefinedStyles';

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
  containerStyle,
  roundIcon = false,
}: RowViewProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...PredefinedStyles.rowStyle,
        justifyContent: 'space-between',
        borderBottomWidth: 0.5,
        padding: 5,
        borderColor: bColor ?? COLORS.LIGHT_GREY,
        backgroundColor: bgColor ?? COLORS.WHITE,
        ...containerStyle,
      }}>
      <View
        style={[
          roundIcon && {
            backgroundColor: COLORS.WHITE,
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
      <View style={{width: textContainerW ?? '80%'}}>
        <AppText type="SubHeading" value={mainText} fontSize={18} />
        {bottomTextC ?? <AppText type="normal" value={secondText ?? ''} />}
      </View>
      {RightComponent}
    </TouchableOpacity>
  );
};

export default RowView;

const styles = StyleSheet.create({});
