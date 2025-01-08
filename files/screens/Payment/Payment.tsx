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
import ModalContainer from '../../components/ModalContainer';
import {dispatch} from '../../constants/DIMENSIONS';
import ACTIONS from '../../redux/actions';
import {useSelector} from 'react-redux';
import useQuery, {POSTDATA, TABLES} from '../../components/Hooks/useQuery';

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
  // {
  //   id: 3,
  //   name: 'Apple pay',
  //   image: IMAGES.Apple_Pay,
  // },
  {
    id: 4,
    name: 'Cash',
    image: IMAGES.CashOnDelivery,
  },
];

const Payment = ({navigation, route}: any) => {
  const {amount, screen, rideDetails} = route?.params;
  const {APP_THEME, SECONDARY_BACKGROUND_THEME, TEXT_THEME} = useAppTheme();
  const walletAmount = useSelector((state: any) => state.walletAmount);
  const [selected, setSelected] = useState(-1);
  const [open, setOpen] = useState(false);

  const {postDBdata} = useQuery();

  const handleFinal = () => {
    const postData: POSTDATA = {
      ...rideDetails,
      status: 'payment_completed',
    };
    postDBdata(TABLES.BOOKINGS, postData)
      .then(() => {
        navigation?.navigate('BottomTabs', {screen: 'Home'});
      })
      .catch(er => console.log(er, 'ER ON POST'));
  };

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
          {width: '80%', justifyContent: 'space-between', marginVertical: 10},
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
          value={screen == 'TopUp' ? 'Choose Top Up Method' : 'Payment Method'}
          textAlign="center"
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
                borderColor: isSelected ? APP_THEME : COLORS.LIGHT_GREY2,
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
        buttonProps={{
          disabled: selected == -1,
        }}
        onPress={() => {
          screen == 'TopUp'
            ? setOpen(true)
            : screen == 'RideCompleted'
            ? handleFinal()
            : navigation?.navigate('BottomTabs', {screen: 'Account'});
        }}
        titleText={
          'Confirm ' +
          (screen == 'TopUp' ? 'Top Up - Rs ' : 'Payment - Rs ') +
          amount
        }
        style={{bottom: 10, position: 'absolute'}}
      />
      <ModalContainer
        handleModal={() => {}}
        openModal={open}
        closeButton={false}>
        <View style={{alignItems: 'center'}}>
          <AppIcon
            name="check"
            size={40}
            type="MaterialCommunityIcons"
            color={COLORS.WHITE}
            bC={APP_THEME}
            roundBackground={APP_THEME}
            bR={100}
            roundIcon
          />
          <AppText
            type="Heading"
            value="Top Up Successful!"
            marginVertical={20}
          />
          <AppText
            type="normal"
            value={
              'You have successfully added Rs' +
              amount +
              ' in your PickaRide Wallet'
            }
            color={COLORS.LIGHT_GREY}
            w={'60%'}
            textAlign="center"
          />
          <AppButton
            onPress={() => {
              setOpen(false);
              dispatch(ACTIONS.setWalletAmount(walletAmount + amount));
              navigation?.navigate('BottomTabs', {screen: 'Account'});
            }}
            titleText={'Ok'}
            w={'contain'}
            style={{marginTop: 20}}
            textColor={COLORS.WHITE}
          />
        </View>
      </ModalContainer>
    </Wrapper>
  );
};

export default Payment;

const styles = StyleSheet.create({
  whiteContainer: {
    padding: 10,
    borderRadius: 10,
    marginVertical: 10,
    justifyContent: 'space-between',
  },
});
