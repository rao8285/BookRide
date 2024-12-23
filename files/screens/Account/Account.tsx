import {Linking, ScrollView, StyleSheet, Text, View} from 'react-native';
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
import {useSelector} from 'react-redux';
import {navigationRef} from '../../components/Utilities/Functions/NavigationUtil';
import {CommonActions} from '@react-navigation/native';
import {dispatch} from '../../constants/DIMENSIONS';
import ACTIONS from '../../redux/actions';

const Account = ({navigation}: any) => {
  const {APP_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} = useAppTheme();

  const walletAmount = useSelector((state: any) => state.walletAmount);

  const navigateTO = (name: string) => {
    name == 'Privacy Policy'
      ? Linking.openURL('https://cybervision-picka.netlify.app/')
      : name == 'Logout'
      ? Logout()
      : navigation.navigate(name, {screen: 'Account'});
  };
  const Logout = async () => {
    dispatch(ACTIONS.setLogout());
    // await persistor.purge();
    navigationRef.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'Introduction',
          },
        ],
      }),
    );
  };

  return (
    <Wrapper
      wrapperStyle={{
        flex: 1,
        padding: 10,
        paddingHorizontal: 15,
      }}>
      <AppText type="Heading" value="Account" textAlign="center" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <RowView
          bgColor={SECONDARY_BACKGROUND_THEME}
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
          bgColor={SECONDARY_BACKGROUND_THEME}
          bColor={COLORS.LIGHT_GREY}
          mainText={'Rs ' + walletAmount}
          onPress={() =>
            navigation.navigate('TopUp', {available: walletAmount})
          }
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
        <View
          style={[
            styles.whiteContainer,
            {backgroundColor: SECONDARY_BACKGROUND_THEME},
          ]}>
          {AccountOptions.map((item: Options, index: number) => (
            <RowView
              key={index}
              bW={0}
              bColor={COLORS.LIGHT_GREY}
              bgColor={SECONDARY_BACKGROUND_THEME}
              mainText={item.title}
              onPress={() => navigateTO(item.navigateTo)}
              textContainerW={'70%'}
              mainTextDetails={{
                color:
                  index == AccountOptions.length - 1 ? COLORS.RED : TEXT_THEME,
              }}
              LeftComponent={
                <AppIcon
                  name={item.iconName}
                  size={25}
                  type={item.iconType}
                  color={
                    index == AccountOptions.length - 1 ? COLORS.RED : TEXT_THEME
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
