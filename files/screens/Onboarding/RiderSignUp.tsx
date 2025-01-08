import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Wrapper from '../../components/Wrapper';
import AppText from '../../components/Utilities/AppText';
import {COLORS, DIMENSIONS} from '../../constants';
import AppInput from '../../components/Utilities/AppInput';
import CountryCodes, {CountryCodesType} from '../../constants/CountryCodes';
import AppCheckBox from '../../components/Utilities/AppCheckBox';
import useAppTheme from '../../components/Hooks/useAppTheme';
import AppButton from '../../components/Utilities/AppButton';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';

const RiderSignUp = ({navigation}: any) => {
  const [currentCountry, setCurrentCountry] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [checked, setChecked] = useState(false);
  const {APP_THEME} = useAppTheme();



  const onCountryChange = (item: CountryCodesType) => {
    setCurrentCountry(item.dial_code);
  };
  return (
    <Wrapper wrapperStyle={{justifyContent: 'center'}}>
      <AppText type="Heading" value="Login PickaRide" />
      <AppInput
        errors={undefined}
        touched={false}
        placeholder="Username"
        placeholderTextColor={'#b0b0b0'}
        labelText={{
          type: 'SubHeading',
          value: 'Username',
          marginTop: 25,
          marginVertical: 10,
        }}
        value={phoneNumber}
        onChangeText={(t: string) => setPhoneNumber(t)}
      />
      <AppInput
        errors={undefined}
        touched={false}
        placeholder="Password"
        placeholderTextColor={'#b0b0b0'}
        labelText={{
          type: 'SubHeading',
          value: 'Password',
          marginTop: 25,
          marginVertical: 10,
        }}
        value={currentCountry}
        keyboardType="numeric"
        onChangeText={(t: string) => setCurrentCountry(t)}
      />
      <AppButton
      onPress={() => navigation.navigate('BottomTabs')}
        titleText={'Signup'}
        bgColor={
          checked && phoneNumber.length == 10 ? COLORS.DARK_GREEN : APP_THEME
        }
        mV={20}
      />
    </Wrapper>
  );
};

export default RiderSignUp;

const styles = StyleSheet.create({});
