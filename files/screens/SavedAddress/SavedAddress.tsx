import {ScrollView, StyleSheet, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useState} from 'react';
import useAppTheme from '../../components/Hooks/useAppTheme';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppIcon from '../../components/Utilities/AppIcon';
import AppText from '../../components/Utilities/AppText';
import {useSelector} from 'react-redux';
import {COLORS} from '../../constants';
import AppButton from '../../components/Utilities/AppButton';
import {DIMENSIONS, dispatch} from '../../constants/DIMENSIONS';
import ACTIONS from '../../redux/actions';
import Share, {ShareOptions} from 'react-native-share';
import ModalContainer from '../../components/ModalContainer';
import {THEME_TYPES} from '../../components/Hooks/useDefaultTheme';
import { SavedAddressType } from '../../components/Utilities/CommonTypes';


const tempLocation: Array<SavedAddressType> = [
  {
    id: 1,
    name: 'Ambience Mall',
    address:
      'NH- 8, Ambience Island, DLF Phase 3, Sector 24, Gurugram, Haryana 122002',
    coords: {
      latitude: 28.505836854626573,
      longitude: 77.0968293134229,
    },
  },
  {
    id: 2,
    name: 'India Gate',
    address: 'Kartavya Path, India Gate, New Delhi, Delhi 110001',
    coords: {
      latitude: 28.612446818517228,
      longitude: 77.22985785213349,
    },
  },
  {
    id: 3,
    name: 'Google Office Gurugram',
    address: 'DLF Cyber City, DLF Phase 2, Sector 24, Gurugram, Haryana 122022',
    coords: {
      latitude: 28.461917346044103,
      longitude: 77.04876564040848,
    },
  },
];

const SavedAddress = ({navigation}: any) => {
  const {APP_THEME, BACKGROUND_THEME, TEXT_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();

  const [popupIndex, setPopupIndex] = useState(-1);
  const [openModal, setOpenModal] = useState(false);
  const [selectedData, setSelectedData] = useState<any>({});

  const closeModal = () => setOpenModal(false);

  const savedLocation = useSelector((state: any) => state.savedLocation);
  const appTheme = useSelector((state: any) => state.appTheme);

  useEffect(() => {
    savedLocation?.length == 0 &&
      dispatch(ACTIONS.setSavedLocation(tempLocation));
    setPopupIndex(-1);
  }, []);

  const share = async (data: any) => {
    try {
      const options: ShareOptions = {
        message: `Share this Address ${data?.address}`,
      };
      const result = await Share.open(options);
      if (result.success) {
        console.log(result);
      }
    } catch (err) {
      console.log(err);
    }
  };

  const deleteFunction = () => {
    const newAddress = savedLocation?.filter(
      (item: any) => item?.id != selectedData?.id,
    );
    dispatch(ACTIONS.setSavedLocation(newAddress));
    setOpenModal(false);
    setSelectedData({});
  };

  return (
    <>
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
            {
              width: '65%',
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
          <AppText type="Heading" value="Saved Address" textAlign="center" w={'140%'} />
        </View>
        <ScrollView>
          {savedLocation.map((item: any, index: number) => {
            const active = index == popupIndex;
            return (
              <TouchableOpacity
                activeOpacity={1}
                onPress={() => setPopupIndex(-1)}
                key={index}
                style={[
                  PredefinedStyles.whiteContainer,
                  {
                    backgroundColor: SECONDARY_BACKGROUND_THEME,
                    marginVertical: 10,
                  },
                ]}>
                <>
                  <View style={[PredefinedStyles.rowStyle]}>
                    <View style={[PredefinedStyles.rowStyle, {width: '50%'}]}>
                      <AppIcon
                        name="location-pin"
                        type="MaterialIcons"
                        size={20}
                        mR={10}
                        color={COLORS.GREEN}
                      />
                      <AppText type="SubHeading" value={item?.name} />
                    </View>
                    <View
                      style={[
                        PredefinedStyles.rowStyle,
                        {width: '50%', justifyContent: 'flex-end'},
                      ]}>
                      <AppIcon
                        name="sharealt"
                        type="AntDesign"
                        size={20}
                        mR={20}
                        color={TEXT_THEME}
                        onPress={() => share(item)}
                      />
                      <AppIcon
                        name="more-vert"
                        type="MaterialIcons"
                        size={20}
                        color={TEXT_THEME}
                        onPress={() => setPopupIndex(index)}
                      />
                    </View>
                  </View>
                  <View style={styles.border} />
                  <AppText
                    type="normal"
                    value={item?.address}
                    color={COLORS.LIGHT_GREY}
                    lineHeight={25}
                    fontWeight="400"
                  />
                </>

                {active && (
                  <View
                    style={[
                      PredefinedStyles.whiteContainer,
                      PredefinedStyles.ShadowStyle,
                      {
                        backgroundColor: SECONDARY_BACKGROUND_THEME,
                        position: 'absolute',
                        top: 30,
                        right: 10,
                      },
                    ]}>
                    {[1, 2].map((_, index) => (
                      <TouchableOpacity
                        key={index}
                        onPress={() => {
                          if (index == 0) {
                            //assda
                          } else {
                            setSelectedData(savedLocation[popupIndex]);
                            setPopupIndex(-1);
                            setOpenModal(true);
                          }
                        }}
                        style={[
                          PredefinedStyles.rowStyle,
                          {
                            padding: 4,
                            paddingHorizontal: 5,
                            borderColor: COLORS.LIGHT_GREY,
                            borderBottomWidth: index == 0 ? 0.5 : 0,
                          },
                        ]}>
                        <AppIcon
                          name={index == 1 ? 'trash' : 'pencil'}
                          size={12}
                          type={
                            index == 1
                              ? 'FontAwesome5'
                              : 'MaterialCommunityIcons'
                          }
                          color={index == 0 ? TEXT_THEME : COLORS.RED}
                          mR={10}
                        />
                        <AppText
                          type="SubHeading"
                          value={index == 0 ? 'Edit' : 'Delete'}
                          color={index == 0 ? TEXT_THEME : COLORS.RED}
                        />
                      </TouchableOpacity>
                    ))}
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </Wrapper>
      {/* <View
        style={[
          styles.border,
          {
            width: '100%',
            paddingHorizontal: 20,
            paddingVertical: 10,
            alignSelf: 'center',
            backgroundColor: BACKGROUND_THEME,
            marginVertical: 0,
          },
          PredefinedStyles.NormalCenter,
        ]}>
        <AppButton
          onPress={() => {}}
          titleText="Add Address"
          textColor={COLORS.WHITE}
          IconLeft={{
            name: 'plus',
            size: 20,
            type: 'MaterialCommunityIcons',
            color: COLORS.WHITE,
          }}
          padV={13}
          hasIcona
        />
      </View> */}

      <ModalContainer
        openModal={openModal}
        position="bottom"
        mainViewStyle={{width: DIMENSIONS.SCREEN_WIDTH}}
        heading={'Delete Address'}
        closeButton={false}
        headerTextDetails={{
          color: COLORS.RED,
        }}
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
            <AppText
              type="SubHeading"
              value="Sure you want to delete this address?"
              textAlign="center"
              fontWeight="400"
            />
            <View
              style={[
                PredefinedStyles.whiteContainer,
                {
                  backgroundColor: BACKGROUND_THEME,
                  borderColor: COLORS.LIGHT_GREY,
                  borderWidth: 0.5,
                  marginVertical: 10,
                },
              ]}>
              <View style={[PredefinedStyles.rowStyle]}>
                <AppIcon
                  name="location-pin"
                  type="MaterialIcons"
                  size={20}
                  mR={10}
                  color={COLORS.GREEN}
                />
                <AppText type="SubHeading" value={selectedData?.name} />
              </View>
              <AppText
                type="normal"
                value={selectedData?.address}
                color={COLORS.LIGHT_GREY}
                lineHeight={25}
              />
            </View>
          </View>
          <View
            style={[
              PredefinedStyles.rowStyle,
              {justifyContent: 'center', marginTop: 20},
            ]}>
            <AppButton
              onPress={closeModal}
              titleText="Cancel"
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
              onPress={deleteFunction}
              titleText="Yes, Delete"
              w={'half'}
              textColor={COLORS.WHITE}
            />
          </View>
        </View>
      </ModalContainer>
    </>
  );
};

export default SavedAddress;

const styles = StyleSheet.create({
  border: {
    borderTopWidth: 0.5,
    borderColor: COLORS.LIGHT_BLACK,
    width: '100%',
    marginVertical: 10,
  },
});
