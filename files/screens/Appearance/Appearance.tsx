import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS} from '../../constants';
import AppText from '../../components/Utilities/AppText';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {DIMENSIONS, dispatch} from '../../constants/DIMENSIONS';
import ModalContainer from '../../components/ModalContainer';
import {LANGUAGE_TYPE} from '../../language/LANGUAGE_TYPE';
import ACTIONS from '../../redux/actions';
import useDefaultTheme, {
  THEME_TYPES,
} from '../../components/Hooks/useDefaultTheme';
import AppButton from '../../components/Utilities/AppButton';
import {useSelector} from 'react-redux';

const mainData = ['Theme', 'Language'];

const themeData = [
  {
    id: 1,
    name: 'System Default',
    value: THEME_TYPES.SYSTEM,
  },
  {
    id: 2,
    name: 'Light',
    value: THEME_TYPES.LIGHT,
  },
  {
    id: 3,
    name: 'Dark',
    value: THEME_TYPES.DARK,
  },
];

const languageData = [
  {
    id: 1,
    name: 'English',
    value: LANGUAGE_TYPE.EN,
  },
  {
    id: 2,
    name: 'Hindi',
    value: LANGUAGE_TYPE.HI,
  },
  {
    id: 3,
    name: 'French',
    value: LANGUAGE_TYPE.FR,
  },
];

const Appearance = ({navigation}: any) => {
  const {SECONDARY_BACKGROUND_THEME, APP_THEME, TEXT_THEME, BACKGROUND_THEME} =
    useAppTheme();
  const appTheme = useSelector((state: any) => state.appTheme);
  const language = useSelector((state: any) => state.language);
  const isSystemTheme = useSelector((state: any) => state.isSystemTheme);
  const [openModal, setOpenModal] = useState(0);
  const [themeSelected, setThemeSelectecd] = useState(
    isSystemTheme ? THEME_TYPES.SYSTEM : appTheme,
  );
  const [languageSelected, setLanguageSelected] = useState(language);
  const [selected, setSelected] = useState('');
  const [defaultSelected, setDefaultSelectecd] = useState(false);

  useDefaultTheme();

  useEffect(() => {
    setSelected(
      openModal == 1
        ? isSystemTheme
          ? THEME_TYPES.SYSTEM
          : appTheme
        : language,
    );
  }, [openModal]);

  const {setAppTheme, setLanguage, setIsSystemTheme} = ACTIONS;

  const closeModal = () => setOpenModal(0);
  // Get theme name by value
  const getThemeName = (value: string) => {
    const theme = themeData.find(theme => theme.value === value);
    return theme ? theme.name : ''; // Return name if found, else empty
  };

  // Get language name by value
  const getLanguageName = (value: string) => {
    const language = languageData.find(lang => lang.value === value);
    return language ? language.name : ''; // Return name if found, else empty
  };

  const changeFunction = () => {
    if (openModal == 1) {
      if (selected == THEME_TYPES.SYSTEM) dispatch(setIsSystemTheme(true));
      else {
        dispatch(setAppTheme(selected));
        dispatch(setIsSystemTheme(false));
      }
      setThemeSelectecd(selected);
    } else {
      dispatch(setLanguage(selected));
      setLanguageSelected(selected);
    }
    setOpenModal(0);
  };
  const showData = openModal == 1 ? themeData : languageData;
  return (
    <>
      <Wrapper
        wrapperStyle={{
          flex: 1,
          padding: 10,
          paddingHorizontal: 15,
        }}>
        <View
          style={[
            PredefinedStyles.rowStyle,
            {width: '70%', justifyContent: 'space-between', marginVertical: 10},
          ]}>
          <AppIcon
            name="left"
            size={20}
            type="AntDesign"
            onPress={() => {
              navigation.goBack();
            }}
          />
          <AppText type="Heading" value="App Appearnce" textAlign="center" />
        </View>
        <View
          style={[
            styles.whiteContainer,
            {backgroundColor: SECONDARY_BACKGROUND_THEME, marginVertical: 20},
          ]}>
          {mainData.map((item: string, index: number) => (
            <TouchableOpacity
              key={index}
              onPress={() => {
                setOpenModal(index + 1);
              }}
              style={[
                PredefinedStyles.rowStyle,
                {justifyContent: 'center', marginVertical: 10},
              ]}>
              <AppText type="SubHeading" value={item} w={'50%'} />

              <View
                style={[
                  PredefinedStyles.rowStyle,
                  {justifyContent: 'flex-end', width: '50%'},
                ]}>
                <AppText
                  type="SubHeading"
                  value={
                    index == 0
                      ? getThemeName(themeSelected)
                      : getLanguageName(languageSelected)
                  } //THIS
                />
                <AppIcon name="right" size={15} type="AntDesign" mL={20} />
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </Wrapper>
      <ModalContainer
        openModal={openModal > 0}
        position="bottom"
        mainViewStyle={{width: DIMENSIONS.SCREEN_WIDTH}}
        heading={openModal == 1 ? 'Choose Theme' : 'App Language'}
        closeButton={false}
        headerContainerStyle={{
          marginVertical: 10,
        }}
        handleModal={closeModal}>
        <View style={{padding: 10}}>
          <View
            style={{
              borderColor: COLORS.LIGHT_GREY,
              borderTopWidth: 0.5,
              borderBottomWidth: 0.5,
              justifyContent: 'center',
              paddingVertical: 10,
            }}>
            {showData.map((item: any, index: number) => {
              const id =
                openModal == 1
                  ? themeData.find(theme => theme.value === selected)
                  : languageData.find(theme => theme.value === selected);
              const isSelected = item.value == selected;
              return (
                <View key={index} style={[PredefinedStyles.rowStyle]}>
                  <TouchableOpacity
                    onPress={() => setSelected(item.value)}
                    style={{
                      padding: 3,
                      width: 20,
                      height: 20,
                      borderColor: APP_THEME,
                      justifyContent: 'center',
                      alignItems: 'center',
                      marginRight: 20,
                      marginVertical: 10,
                      ...styles.circle,
                    }}>
                    <View
                      style={[
                        styles.circle,
                        {
                          width: 11,
                          height: 11,
                          backgroundColor: isSelected
                            ? APP_THEME
                            : BACKGROUND_THEME,
                          borderWidth: 0,
                        },
                      ]}
                    />
                  </TouchableOpacity>
                  <AppText type="SubHeading" value={item.name} />
                </View>
              );
            })}
          </View>
          <View
            style={[
              PredefinedStyles.rowStyle,
              {justifyContent: 'center', marginTop: 20},
            ]}>
            <AppButton
              onPress={closeModal}
              titleText="Close"
              w={'half'}
              bgColor={
                appTheme == THEME_TYPES.DARK
                  ? SECONDARY_BACKGROUND_THEME
                  : COLORS.LIGHT_GREEN
              }
              textColor={
                appTheme == THEME_TYPES.DARK ? COLORS.WHITE : APP_THEME
              }
            />
            <AppButton
              onPress={changeFunction}
              titleText="Apply"
              w={'half'}
              textColor={COLORS.WHITE}
            />
          </View>
        </View>
      </ModalContainer>
    </>
  );
};

export default Appearance;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
  },
  circle: {
    borderWidth: 2,
    borderRadius: 30,
  },
});
