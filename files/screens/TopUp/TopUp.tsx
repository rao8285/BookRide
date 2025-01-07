import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import useAppTheme from '../../components/Hooks/useAppTheme';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS, DIMENSIONS} from '../../constants';
import AppText from '../../components/Utilities/AppText';
import AppInput from '../../components/Utilities/AppInput';
import AppButton from '../../components/Utilities/AppButton';

const Amount = [5, 10, 20, 50, 75, 100, 200, 500, 1000];

const TopUp = ({navigation, route}: any) => {
  const {available} = route?.params;
  const {APP_THEME, BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();
  const [input, setInput] = useState(100);

  return (
    <Wrapper
      wrapperStyle={{
        backgroundColor: BACKGROUND_THEME,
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
          color={TEXT_THEME}
          onPress={() => {
            navigation.goBack();
          }}
        />
        <AppText type="Heading" value="TopUp" textAlign="center" />
      </View>
      <View
        style={[
          PredefinedStyles.NormalCenter,
          styles.whiteContainer,
          {
            justifyContent: 'center',
            marginVertical: 20,
            backgroundColor: BACKGROUND_THEME,
          },
        ]}>
        <View style={[PredefinedStyles.rowStyle, {justifyContent: 'center',marginLeft: 80}]}>
          <AppText type="Heading" value="Rs" />
          <AppInput
            errors={undefined}
            value={input + ''}
            onChangeText={(t: string) =>
              setInput(parseInt(t.length == 0 ? '0' : t))
            }
            w={'half'}
            bgColor={BACKGROUND_THEME}
            style={{fontSize: 50}}
            textInputStyle={{fontSize: 40}}
            keyboardType="number-pad"
            touched
          />
        </View>
        <AppText type="normal" value={'Available balance: Rs' + available} />
      </View>
      <View>
        <FlatList
          data={Amount}
          numColumns={3}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}: any) => (
            <AppButton
              onPress={() => setInput(input + item)}
              titleText={'Rs ' + item}
              w={DIMENSIONS.SCREEN_WIDTH / 3.5}
              bColor={COLORS.LIGHT_GREY2}
              bgColor={BACKGROUND_THEME}
              padH={20}
              mV={7}
              bW={1}
              textColor={TEXT_THEME}
            />
          )}
        />
      </View>
      <AppButton
        onPress={() =>
          navigation.navigate('Payment', {amount: input, screen: 'TopUp', rideDetails: {}})
        }
        titleText="Continue"
        mV={20}
      />
    </Wrapper>
  );
};

export default TopUp;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 0.5,
    borderColor: COLORS.LIGHT_GREY2,
  },
});
