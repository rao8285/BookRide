import React, {useEffect, useState} from 'react';
import {StyleSheet, View} from 'react-native';
import Wrapper from '../../components/Wrapper';
import AppText from '../../components/Utilities/AppText';
import {COLORS, DIMENSIONS} from '../../constants';
import AppInput from '../../components/Utilities/AppInput';
import CountryCodes, {CountryCodesType} from '../../constants/CountryCodes';
import AppCheckBox from '../../components/Utilities/AppCheckBox';
import useAppTheme from '../../components/Hooks/useAppTheme';
import {rowStyle} from '../../components/Utilities/styles/PredefinedStyles';
import AppButton from '../../components/Utilities/AppButton';
import { useLocation } from '../../components/Hooks/useLocation';

const SignUp = () => {
  const [currentCountry, setCurrentCountry] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [checked, setChecked] = useState(false);
  const {APP_THEME} = useAppTheme();

  const {askLocationPermission, checkLocationPermission} = useLocation();
useEffect(() => {
  checkLocationPermission().then(res => {
    console.log("TESK",res)
    askLocationPermission()
  })
},[])

  const onCountryChange = (item: CountryCodesType) => {
    setCurrentCountry(item.dial_code);
  };
  return (
    <Wrapper wrapperStyle={{justifyContent: 'center'}}>
      <AppText type="Heading" value="Join GoRide Today" />
      <AppText
        type="SubHeading"
        value={`Let's get started! Enter your phone number to create your GoRide account`}
        color={COLORS.LIGHT_GREY}
      />
      <AppInput
        errors={undefined}
        touched={false}
        bgColor={COLORS.GREY}
        placeholder="Phone Number"
        placeholderTextColor={'#b0b0b0'}
        labelText={{
          type: 'SubHeading',
          value: 'Phone Number',
          marginTop: 25,
          marginVertical: 10,
        }}
        value={phoneNumber}
        keyboardType="numeric"
        onChangeText={(t: string) => setPhoneNumber(t)}
        countryDropdown={{
          data: CountryCodes,
          onChange: onCountryChange,
          textDisplayKey: 'dial_code',
          selectedValue: currentCountry,
          floatingText: '',
          imageDisplayKey: '',
          containerWidth: DIMENSIONS.SCREEN_WIDTH * 0.1,
        }}
        country
      />
      <View style={{marginVertical: 10, ...rowStyle}}>
        <AppCheckBox
          checked={checked}
          setChecked={() => setChecked(!checked)}
          text={{
            type: 'SubHeading',
            value: 'I agree to GoRide ',
          }}
          bW={2}
        />
        <AppText
          type="SubHeading"
          value="Terms & Conditions"
          color={APP_THEME}
        />
      </View>
      <AppText
        marginVertical={20}
        type="SubHeading"
        value="Already have an account? "
        textAlign="center">
        <AppText type="SubHeading" value="Sign In" color={APP_THEME} />
      </AppText>
      <AppText
        type="Heading"
        value="OR"
        color={COLORS.LIGHT_GREY}
        textAlign="center"
      />
      <AppButton
        titleText={'Signup'}
        bgColor={
          checked && phoneNumber.length == 10 ? COLORS.DARK_GREEN : APP_THEME
        }
        mV={20}
      />
    </Wrapper>
  );
};

export default SignUp;

const styles = StyleSheet.create({});
