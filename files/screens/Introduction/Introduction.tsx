import {
  FlatList,
  Image,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import React, {useRef, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import data from './data';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {useSelector} from 'react-redux';
import {THEME_TYPES} from '../../components/Hooks/useDefaultTheme';
import AppText from '../../components/Utilities/AppText';
import {COLORS, DIMENSIONS} from '../../constants';
import AppButton from '../../components/Utilities/AppButton';
import {navigate} from '../../components/Utilities/Functions/NavigationUtil';
import {USER_TYPES} from '../../components/Usertype';

const Introduction = () => {
  const {SECONDARY_BACKGROUND_THEME, BACKGROUND_THEME, APP_THEME} =
    useAppTheme();
  const appTheme = useSelector((state: any) => state.appTheme);
  const userType = useSelector((state: any) => state.userType);

  const isDark =
    appTheme == THEME_TYPES.SYSTEM ? appTheme == THEME_TYPES.DARK : false;

  const {SCREEN_HEIGHT, SCREEN_WIDTH} = DIMENSIONS;

  const [current, setCurrent] = useState(1);
  const MINIMUM_SCROLL = SCREEN_WIDTH / 2;
  const flatListRef = useRef<FlatList>(null);

  const onScroll = ({nativeEvent}: NativeSyntheticEvent<NativeScrollEvent>) => {
    // console.log(
    //   'SCROLL',
    //   nativeEvent.contentSize.width / nativeEvent.contentOffset.x,
    // );
    const scrollX = nativeEvent.contentOffset.x;
    const newIndex = Math.round(scrollX / SCREEN_WIDTH);
    console.log(newIndex);
    if (newIndex !== current) {
      setCurrent(newIndex);
    }
  };
  const onMomentumScrollEnd = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const {contentOffset} = nativeEvent;
    const offsetX = contentOffset.x;
    const newIndex = Math.round(offsetX / SCREEN_WIDTH);

    if (newIndex + 1 !== current) {
      setCurrent(newIndex + 1);
      flatListRef.current &&
        flatListRef.current?.scrollToIndex({index: newIndex, animated: true});
    }
  };

  const navigation = () => {
    navigate(userType == '' ? 'Usertype' : 'BottomTabs');
  };

  const renderItem = ({_, index}: any) => {
    return (
      <View key={index} style={[{width: SCREEN_WIDTH}]}>
        <Image
          source={isDark ? data[current - 1].light : data[current - 1].dark}
          style={{
            width: SCREEN_WIDTH,
            height: SCREEN_HEIGHT * 0.6,
            marginBottom: 20,
          }}
          resizeMode="stretch"
        />
        <AppText
          type="Heading"
          value={data[current - 1]?.title}
          textAlign="center"
          w={'90%'}
          marginBottom={15}
        />
        <AppText
          type="normal"
          value={data[current - 1]?.desc}
          color={COLORS.LIGHT_GREY}
          w={'90%'}
          textAlign="center"
        />
      </View>
    );
  };

  return (
    <Wrapper>
      <View style={{...PredefinedStyles.FlexCenter, width: SCREEN_WIDTH}}>
        <FlatList
          ref={flatListRef}
          data={[1, 2, 3]}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(_, index) => index.toString()}
          onMomentumScrollEnd={onMomentumScrollEnd}
          //   onScroll={onScroll}
          pagingEnabled
          renderItem={renderItem}
        />
      </View>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {
            justifyContent: 'space-between',
            width: '20%',
            alignSelf: 'center',
          },
        ]}>
        {[1, 2, 3].map(item => (
          <View
            key={item}
            style={{
              width: item == current ? 30 : 10,
              height: 10,
              borderRadius: 10,
              backgroundColor:
                item == current ? APP_THEME : SECONDARY_BACKGROUND_THEME,
            }}
          />
        ))}
      </View>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {justifyContent: 'center', marginTop: 20},
        ]}>
        {current <= 2 && (
          <AppButton
            onPress={navigation}
            titleText="Skip"
            w={'half'}
            bgColor={
              appTheme == THEME_TYPES.DARK
                ? SECONDARY_BACKGROUND_THEME
                : COLORS.LIGHT_GREEN
            }
            textColor={appTheme == THEME_TYPES.DARK ? COLORS.WHITE : APP_THEME}
          />
        )}
        <AppButton
          onPress={() =>
            current == 3 ? navigation() : setCurrent(current + 1)
          }
          titleText={current == 3 ? `Let's Get Started` : 'Continue'}
          w={current == 3 ? 'full' : 'half'}
          textColor={COLORS.WHITE}
        />
      </View>
    </Wrapper>
  );
};

export default Introduction;

const styles = StyleSheet.create({});
