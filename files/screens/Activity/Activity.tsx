import {StyleSheet, Text, View} from 'react-native';
import React from 'react';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppImage from '../../components/Utilities/AppImage';
import IMAGES from '../../components/IMAGES';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS, DIMENSIONS} from '../../constants';
import useAppTheme from '../../components/Hooks/useAppTheme';
import AppButtonGroup from '../../components/Utilities/AppButtonGroup';
import {ButtonProps} from '../../components/Utilities/AppButton';

const Common = {
  onPress: () => {},
  w: 'auto',
  padH: 20,
};
const DATA: Array<ButtonProps | any> = [
  {id: 1, titleText: 'Ongoing', ...Common},
  {id: 2, titleText: 'Scheduled', ...Common},
  {id: 3, titleText: 'Completed', ...Common},
];

const Activity = () => {
  const {APP_THEME} = useAppTheme();
  return (
    <Wrapper
      barStyle="dark-content"
      wrapperStyle={{backgroundColor: COLORS.WHITE, flex: 1, padding: 10}}>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {justifyContent: 'space-between', marginBottom: 10},
        ]}>
        <AppImage source={IMAGES.APP_ICON} w={30} h={30} />
        <AppText type="Heading" value="Activity" />
        <AppIcon name="more-vert" size={20} type="MaterialIcons" />
      </View>
      <AppButtonGroup data={DATA} containerW={DIMENSIONS.SCREEN_WIDTH} />
    </Wrapper>
  );
};

export default Activity;

const styles = StyleSheet.create({});
