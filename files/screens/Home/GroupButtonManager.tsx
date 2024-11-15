import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../constants';
import {AppTextProps} from '../../components/Utilities/AppText';
import {ButtonProps} from '../../components/Utilities/AppButton';
import AppButtonGroup from '../../components/Utilities/AppButtonGroup';
import useAppTheme from '../../components/Hooks/useAppTheme';

type datyType = {
  id: number;
  onPress?: () => void;
  titleText: AppTextProps;
};
const Common = {
  w: 'auto',
  bgColor: COLORS.WHITE,
  bColor: COLORS.LIGHT_GREY,
  bW: 1,
  padH: 20,
};
const GroupButtonManager = ({fromWhere,setOpenWhere}: any) => {
  const {APP_THEME} = useAppTheme();
  const groupData: Array<datyType | ButtonProps> = [
    {
      id: 2,
      titleText: {
        value: 'Home',
        type: 'normal',
        color: COLORS.BLACK,
      },
      ...Common,
    },
    {
      id: 3,
      titleText: {
        value: 'Office',
        type: 'normal',
        color: COLORS.BLACK,
      },
      ...Common,
    },
    {
      id: 4,
      titleText: {
        value: 'Appartment',
        type: 'normal',
        color: COLORS.BLACK,
      },
      ...Common,
    },
    {
      id: 5,
      titleText: {
        value: 'Faltu',
        type: 'normal',
        color: COLORS.BLACK,
      },
      ...Common,
    },
    {
      id: 6,
      titleText: {
        value: 'Faltu2',
        type: 'normal',
        color: COLORS.BLACK,
      },
      ...Common,
    },
  ];
  const WhereData: Array<datyType | ButtonProps> = [
    {
      id: 1,
      titleText: {
        value: 'Select From Map',
        type: 'normal',
        color: COLORS.BLACK,
      },
      IconLeft: {
        name: 'map-outline',
        size: 15,
        type: 'MaterialCommunityIcons',
        color: APP_THEME,
        mR: 10,
      },
      onPress: () => setOpenWhere(false),
      iconW: 'auto',
      ...Common,
    },
  ];
  return (
    <AppButtonGroup
      data={fromWhere ? [...WhereData, ...groupData] : groupData}
    />
  );
};

export default GroupButtonManager;

const styles = StyleSheet.create({});
