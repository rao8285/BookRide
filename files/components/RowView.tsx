import {
  DimensionValue,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {ReactNode} from 'react';
import {NormalCenter, rowStyle} from './Utilities/styles/PredefinedStyles';
import {COLORS} from '../constants';
import AppIcon, {AppIconTypes} from './Utilities/AppIcon';
import AppText from './Utilities/AppText';

type RowViewProps = {
  mainText: string;
  secondText: string;
  LeftIconDetails: AppIconTypes;
  onPress: () => void;
  textContainerW?: DimensionValue;
  RightComponent?: ReactNode;
};

const RowView = ({
  LeftIconDetails,
  mainText,
  secondText,
  onPress,
  RightComponent,
  textContainerW,
}: RowViewProps) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        ...rowStyle,
        justifyContent: 'space-between',
        borderBottomWidth: 0.5,
        padding: 5,
        borderColor: COLORS.LIGHT_GREY,
      }}>
      <View
        style={{
          backgroundColor: COLORS.WHITE,
          borderRadius: 50,
          width: 45,
          height: 45,
          marginVertical: 10,
          borderWidth: 1,
          borderColor: COLORS.LIGHT_GREY,
          ...NormalCenter,
        }}>
        <AppIcon {...LeftIconDetails} />
      </View>
      <View style={{width: textContainerW ?? '80%'}}>
        <AppText type="SubHeading" value={mainText} fontSize={18} />
        <AppText type="normal" value={secondText} />
      </View>
      {RightComponent}
    </TouchableOpacity>
  );
};

export default RowView;

const styles = StyleSheet.create({});
