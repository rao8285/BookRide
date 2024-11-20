import {ScrollView, StyleSheet, Text, View} from 'react-native';
import React from 'react';
import {COLORS} from '../../constants';
import Wrapper from '../../components/Wrapper';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import RowView from '../../components/RowView';
import AppImage from '../../components/Utilities/AppImage';
import IMAGES from '../../components/IMAGES';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {AccountOptions, Options} from './AccountOptions';

const Account = ({navigation}: any) => {
  const {APP_THEME, BACKGROUND_THEME} = useAppTheme();

  return (
    <Wrapper
      wrapperStyle={{
        backgroundColor: COLORS.GREY,
        flex: 1,
        padding: 10,
        paddingHorizontal: 15,
      }}>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {width: '60%', justifyContent: 'space-between', marginVertical: 10},
        ]}>
        <AppIcon
          name="left"
          size={20}
          type="AntDesign"
          color={COLORS.BLACK}
          onPress={() => {
            navigation.goBack();
          }}
        />
        <AppText type="Heading" value="Account" textAlign="center" />
      </View>
      <ScrollView showsVerticalScrollIndicator={false}>
        <RowView
          bgColor={COLORS.WHITE}
          bColor={COLORS.LIGHT_GREY}
          mainText={'Cyber Vision Infotech'}
          onPress={() => {}}
          textContainerW={'65%'}
          LeftComponent={
            <AppImage
              source={IMAGES.APP_ICON}
              tintColor={'red'}
              w={30}
              h={30}
            />
          }
          RightComponent={<AppIcon type="AntDesign" name="right" size={20} />}
          bottomTextC={
            <View style={[PredefinedStyles.rowStyle, {marginRight: 10}]}>
              <AppIcon
                name="phone-alt"
                size={10}
                type="FontAwesome5"
                color={COLORS.LIGHT_GREY}
                mR={5}
              />
              <AppText
                type="normal"
                color={COLORS.LIGHT_GREY}
                value={' +91 9876543210'}
                marginBottom={5}
              />
            </View>
          }
          containerStyle={{
            marginTop: 20,
            padding: 8,
            borderRadius: 5,
            borderColor: COLORS.LIGHT_GREY,
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          }}
        />
        <RowView
          bW={0}
          bgColor={COLORS.WHITE}
          bColor={COLORS.LIGHT_GREY}
          mainText={'Rs 50,000'}
          onPress={() => navigation.navigate('TopUp',{available: 50000})}
          textContainerW={'55%'}
          LeftComponent={
            <AppIcon
              name="wallet"
              size={30}
              type="MaterialCommunityIcons"
              color={APP_THEME}
            />
          }
          RightComponent={
            <AppText
              type="SubHeading"
              value="Top Up"
              customStyle={{
                padding: 5,
                paddingHorizontal: 10,
                borderRadius: 30,
                borderColor: COLORS.LIGHT_BLACK,
                borderWidth: 1,
              }}
            />
          }
          bottomTextC={
            <AppText
              type="normal"
              fontSize={12}
              fontWeight="400"
              color={COLORS.LIGHT_GREY}
              value={'Available Balance'}
              marginBottom={5}
            />
          }
          containerStyle={{
            marginBottom: 20,
            padding: 8,
            borderRadius: 5,
            borderColor: COLORS.LIGHT_GREY,
            borderTopLeftRadius: 0,
            borderTopRightRadius: 0,
          }}
        />
        <View style={[styles.whiteContainer]}>
          {AccountOptions.map((item: Options, index: number) => (
            <RowView
              key={index}
              bW={0}
              bColor={COLORS.LIGHT_GREY}
              mainText={item.title}
              onPress={() => {}}
              textContainerW={'70%'}
              mainTextDetails={{
                color:
                  index == AccountOptions.length - 1
                    ? COLORS.RED
                    : COLORS.BLACK,
              }}
              LeftComponent={
                <AppIcon
                  name={item.iconName}
                  size={25}
                  type={item.iconType}
                  color={
                    index == AccountOptions.length - 1
                      ? COLORS.RED
                      : COLORS.BLACK
                  }
                />
              }
              RightComponent={
                <AppIcon type="AntDesign" name="right" size={20} />
              }
              containerStyle={{paddingVertical: 10}}
            />
          ))}
        </View>
      </ScrollView>
    </Wrapper>
  );
};

export default Account;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: COLORS.WHITE,
  },
});
