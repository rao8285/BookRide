import {
  ImageRequireSource,
  ImageURISource,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {useState} from 'react';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS} from '../../constants';
import AppText from '../../components/Utilities/AppText';
import useAppTheme from '../../components/Hooks/useAppTheme';
import IMAGES from '../../components/IMAGES';
import AppImage from '../../components/Utilities/AppImage';
import AppButton from '../../components/Utilities/AppButton';
import {useSelector} from 'react-redux';

type TypesType = {
  id: number;
  name: string;
  image: ImageRequireSource | ImageURISource;
};

const Types: Array<TypesType> = [
  {
    id: 1,
    name: 'UPI',
    image: IMAGES.UPI,
  },
  {
    id: 2,
    name: 'Card',
    image: IMAGES.CREDIT_CARD,
  },
  {
    id: 3,
    name: 'Apple pay',
    image: IMAGES.Apple_Pay,
  },
  {
    id: 4,
    name: 'Cash On Delivery',
    image: IMAGES.CashOnDelivery,
  },
];

const PaymentMethod = ({navigation, route}: any) => {
  const {screen} = route?.params;
  const {APP_THEME, SECONDARY_BACKGROUND_THEME, TEXT_THEME} = useAppTheme();
  const walletAmount = useSelector((state: any) => state.walletAmount);
  const [selected, setSelected] = useState(-1);

  return (
    <Wrapper
      wrapperStyle={{
        flex: 1,
        padding: 10,
        paddingHorizontal: 15,
      }}>
      <View
        style={[
          PredefinedStyles.rowStyle,
          {
            justifyContent: 'space-between',
            marginVertical: 10,
          },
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
        <AppText
          type="Heading"
          value={
            screen == 'BookRide' ? 'Choose Payment Method' : 'Payment Methods'
          }
          textAlign="center"
        />
        <AppIcon
          name={'plus'}
          size={20}
          type={'AntDesign'}
          color={TEXT_THEME}
        />
      </View>
      {Types.map((item: TypesType, index: number) => {
        const isSelected = item.id == selected;
        return (
          <TouchableOpacity
            key={index}
            onPress={() => setSelected(item.id)}
            style={[
              styles.whiteContainer,
              PredefinedStyles.rowStyle,
              {
                borderWidth: 1,
                borderColor: isSelected ? APP_THEME : COLORS.WHITE,
                backgroundColor: SECONDARY_BACKGROUND_THEME,
              },
            ]}>
            <AppImage source={item.image} />
            <AppText type="SubHeading" value={item.name} w={'70%'} />
            <AppIcon
              name="check"
              size={20}
              type="MaterialCommunityIcons"
              color={isSelected ? APP_THEME : COLORS.WHITE}
            />
          </TouchableOpacity>
        );
      })}

      <AppButton
        onPress={() => (screen == 'BookRide' ? navigation.goBack() : {})}
        IconLeft={{
          name: 'plus',
          size: 15,
          type: 'AntDesign',
          color: screen == 'BookRide' ? APP_THEME : COLORS.WHITE,
        }}
        textColor={COLORS.WHITE}
        titleText={screen == 'BookRide' ? 'OK' : 'Add New Payment'}
        style={{bottom: 10, position: 'absolute'}}
      />
    </Wrapper>
  );
};

export default PaymentMethod;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
    justifyContent: 'space-between',
  },
});
