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
const GroupButtonManager = ({fromWhere,setOpenWhere}: any) => {
  const {APP_THEME,BACKGROUND_THEME,TEXT_THEME} = useAppTheme();

const Common = {
  w: 'auto',
  bgColor: BACKGROUND_THEME,
  bColor: COLORS.LIGHT_GREY,
  bW: 0.5,
  padH: 20,
  hasIcon: true
};
  const groupData: Array<datyType | ButtonProps> = [
    {
      id: 2,
      titleText: {
        value: 'Home',
        type: 'normal',
        color: TEXT_THEME,
      },
      ...Common,
    },
    {
      id: 3,
      titleText: {
        value: 'Office',
        type: 'normal',
        color: TEXT_THEME,
      },
      ...Common,
    },
    {
      id: 4,
      titleText: {
        value: 'Appartment',
        type: 'normal',
        color: TEXT_THEME,
      },
      ...Common,
    },
    {
      id: 5,
      titleText: {
        value: 'Other',
        type: 'normal',
        color: TEXT_THEME,
      },
      ...Common,
    },
    {
      id: 6,
      titleText: {
        value: 'Other2',
        type: 'normal',
        color: TEXT_THEME,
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
        color: TEXT_THEME,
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
