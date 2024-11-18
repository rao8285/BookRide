import {
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import React, {SetStateAction, useEffect, useState} from 'react';
import useAppTheme from '../../components/Hooks/useAppTheme';
import AppIcon from '../../components/Utilities/AppIcon';
import AppText from '../../components/Utilities/AppText';
import {COLORS} from '../../constants';
import AppInput from '../../components/Utilities/AppInput';
import GroupButtonManager from './GroupButtonManager';
import AppButton from '../../components/Utilities/AppButton';
import {RequestAPI} from '../../api/RequestAPI';
import API from '../../api/API';
import RowView from '../../components/RowView';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import {useNavigation} from '@react-navigation/native';

type WhereProps = {
  openWhere: boolean;
  setOpenWhere: Function;
};

const Where = ({openWhere, setOpenWhere}: WhereProps) => {
  const navigation: any = useNavigation();
  const {APP_THEME} = useAppTheme();
  const [currentLocation, setCurrentLocation] = useState('Current Location');
  const [locations, setLocations] = useState([{id: 1, value: ''}]);
  const [placesData, setPlacesData] = useState([]);

  const closeModal = () => setOpenWhere(false);

  useEffect(() => {
    setPlacesData([]);
    setLocations([{id: 1, value: ''}]);
  }, []);

  const handleInputChange = (id: number, text: string) => {
    if (text.length > 3) placesAPI(text);
    setLocations(prevLocations =>
      prevLocations.map(loc => (loc.id === id ? {...loc, value: text} : loc)),
    );
  };

  const placesAPI = (text: string) => {
    RequestAPI.makeRequest(
      'GET',
      API.AUTO_COMPLETE,
      {
        input: text,
        radius: 20,
      },
      ({data, errors, status, message}) => {
        if (status) {
          console.log(data?.predictions);
          setPlacesData(data?.predictions);
        } else {
          setPlacesData([]);
        }
      },
    );
  };

  const addNewLocation = () => {
    const newId = locations.length + 1;
    setLocations([...locations, {id: newId, value: ''}]);
  };
  const nearbyLocations = [
    {
      name: 'Cyber Hub',
      address: 'DLF Cyber City, Phase 2, Gurugram',
      distance: '5.2',
    },
    {
      name: 'Kingdom of Dreams',
      address: 'Sector 29, Gurugram',
      distance: '4.8',
    },
    {
      name: 'Ambience Mall',
      address: 'NH-8, Ambience Island, Gurugram',
      distance: '6.5',
    },
    {
      name: 'Aravalli Bio Diversity Park',
      address: 'Mehrauli-Gurgaon Road, Gurugram',
      distance: '7.1',
    },
    {
      name: 'Leisure Valley Park',
      address: 'Sector 29, Gurugram',
      distance: '4.5',
    },
  ];
  return (
    <Modal
      visible={openWhere}
      onRequestClose={closeModal}
      animationType="slide">
      <StatusBar
        translucent={false}
        barStyle={'dark-content'}
        backgroundColor={COLORS.WHITE}
      />
      <View
        style={[
          {
            flex: 1,
            backgroundColor: COLORS.WHITE,
            padding: 10,
          },
        ]}>
        <View style={[PredefinedStyles.rowStyle, {padding: 5}]}>
          <AppIcon
            name="close"
            size={25}
            type="AntDesign"
            color={COLORS.BLACK}
            mR={20}
            onPress={closeModal}
          />
          <AppText value="Where do you want to go ?" type="Heading" />
        </View>
        <View style={styles.inputContainer}>
          <AppInput
            onChangeText={t => {
              setCurrentLocation(t);
            }}
            errors={undefined}
            touched
            value={currentLocation}
            bR={5}
            mV={15}
            IconLeft={{
              name: 'location-pin',
              size: 20,
              type: 'MaterialIcons',
              mL: 15,
            }}
            w="80%"
            bgColor={COLORS.GREY}
          />
          <View style={[styles.inputContainer, {padding: 0}]} />

          <View style={styles.container}>
            <View
              style={{
                justifyContent: 'space-between',
                ...PredefinedStyles.rowStyle,
              }}>
              <AppInput
                errors={undefined}
                touched
                onChangeText={text => handleInputChange(1, text)}
                value={locations[0].value}
                placeholder={`Where to?`}
                bR={5}
                mV={15}
                IconLeft={{
                  name: 'location-pin',
                  size: 20,
                  type: 'MaterialIcons',
                  mL: 5,
                  color: COLORS.RED,
                }}
                w="2/3"
                bgColor={COLORS.GREY}
                placeholderTextColor={COLORS.PLACEHOLDER}
              />
              <AppIcon
                name="pluscircleo"
                size={40}
                type="AntDesign"
                color={APP_THEME}
                onPress={addNewLocation}
              />
            </View>
            <View style={{alignSelf: 'flex-start'}}>
              {locations.map((location, index) => {
                if (index == 0) return;
                return (
                  <AppInput
                    errors={undefined}
                    touched
                    key={location.id}
                    onChangeText={text => handleInputChange(location.id, text)}
                    value={location.value}
                    placeholder={`Stop ${index}`}
                    bR={5}
                    mV={15}
                    IconLeft={{
                      name: 'location-pin',
                      size: 20,
                      type: 'MaterialIcons',
                      mL: 5,
                      color: COLORS.RED,
                    }}
                    w="2/3"
                    bgColor={COLORS.GREY}
                    placeholderTextColor={COLORS.PLACEHOLDER}
                  />
                );
              })}
            </View>
            {placesData?.length == 0 && (
              <GroupButtonManager setOpenWhere={setOpenWhere} fromWhere />
            )}
          </View>
        </View>

        {/* <View style={rowStyle}>
          <AppButton
            onPress={() => setIsRecent(true)}
            titleText="Recent"
            bR={5}
            bgColor={isRecent ? APP_THEME : COLORS.GREY}
            textColor={isRecent ? COLORS.WHITE : COLORS.BLACK}
            w={'half'}
            mH={0}
          />
          <AppButton
            onPress={() => setIsRecent(false)}
            titleText="Suggested"
            bR={5}
            bgColor={!isRecent ? APP_THEME : COLORS.GREY}
            textColor={!isRecent ? COLORS.WHITE : COLORS.BLACK}
            mH={0}
            w={'half'}
          />
        </View> */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {placesData?.length > 0 &&
            placesData?.map((item: any, index) => (
              //
              // item?.description
              <RowView
                onPress={() => {
                  setOpenWhere(false);
                  navigation?.navigate('BookRide', {destDetails: item});
                }}
                key={index}
                mainText={item?.structured_formatting?.main_text}
                secondText={item?.description}
                LeftIconDetails={{
                  name: 'location-pin',
                  type: 'MaterialIcons',
                  size: 25,
                  color: COLORS.BLACK,
                }}
              />
            ))}
          {/* {nearbyLocations.map((item, index) => (
            <View
              key={index}
              style={{
                ...rowStyle,
                justifyContent: 'space-between',
                borderBottomWidth: 0.5,
                padding: 5,
                borderColor: COLORS.LIGHT_GREY,
              }}>
              <View
                style={{
                  backgroundColor: COLORS.WHITE,
                  borderRadius: 50,
                  width: 45,
                  height: 45,
                  marginVertical: 10,
                  borderWidth: 1,
                  borderColor: COLORS.LIGHT_GREY,
                  ...NormalCenter,
                }}>
                <AppIcon
                  name="location-pin"
                  type="MaterialIcons"
                  size={25}
                  color={COLORS.BLACK}
                />
              </View>
              <View style={{width: '80%'}}>
                <AppText type="SubHeading" value={item.name} fontSize={18} />
                <AppText type="normal" value={item.address} />
              </View>
            </View>
          ))} */}
        </ScrollView>
      </View>
    </Modal>
  );
};

export default Where;

const styles = StyleSheet.create({
  inputContainer: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
    padding: 10,
  },
  container: {
    padding: 10,
  },
});
