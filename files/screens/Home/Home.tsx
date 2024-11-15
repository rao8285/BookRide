import {StyleSheet, View} from 'react-native';
import React, {useState} from 'react';
import Wrapper from '../../components/Wrapper';
import AppText from '../../components/Utilities/AppText';
import LocationModal from './LocationModal';
import Map from './Map';
import {COLORS, DIMENSIONS} from '../../constants';
import {ShadowStyle} from '../../components/Utilities/styles/PredefinedStyles';
import AppButton from '../../components/Utilities/AppButton';
import Where from './Where';
import GroupButtonManager from './GroupButtonManager';
import useCordinates from '../../components/Hooks/useCordinates';
import RowView from '../../components/RowView';

const Home = () => {
  const [open, setOpen] = useState(false);
  const [destAddress, setDestAdress] = useState<any>({});
  const destName = destAddress?.structured_formatting?.main_text;

  const {currentCoordinates, destCoordinates, region} = useCordinates({
    destAddress: destAddress?.place_id,
  });

  return (
    <>
      <Wrapper
        translucent={true}
        statusBackground={'transparent'}
        barStyle="dark-content"
        wrapperStyle={{backgroundColor: COLORS.GREY}}>
        <View
          style={{
            height: DIMENSIONS.SCREEN_HEIGHT * 0.7,
            width: DIMENSIONS.SCREEN_WIDTH,
            // backgroundColor: 'lightblue',
          }}>
          <Map
            dest={destCoordinates}
            current={currentCoordinates}
            region={region}
          />
        </View>
        <View
          style={[
            {
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              backgroundColor: COLORS.WHITE,
              height: DIMENSIONS.SCREEN_HEIGHT * 0.3,
              padding: 10,
            },
            ShadowStyle,
          ]}>
          <AppText
            type="Heading"
            value={destName ? 'Set pick location' : 'Where to ?'}
          />
          {destName ? (
            <View>
              <View style={styles.border} />
              <RowView
                onPress={() => {}}
                mainText={destAddress?.structured_formatting?.main_text}
                secondText={destAddress?.description}
                LeftIconDetails={{
                  name: 'location-pin',
                  type: 'MaterialIcons',
                  size: 25,
                  color: COLORS.BLACK,
                }}
              />
            </View>
          ) : (
            <>
              <AppButton
                onPress={() => setOpen(true)}
                titleText={destName ?? 'Enter location'}
                bR={5}
                mV={15}
                IconLeft={{
                  name: 'location-pin',
                  size: 20,
                  type: 'MaterialIcons',
                  mL: 15,
                }}
                justifyContent="flex-start"
                iconW={'15%'}
                textColor={destName ? COLORS.BLACK : COLORS.LIGHT_GREY}
                bgColor={COLORS.GREY}
              />
              <GroupButtonManager />
            </>
          )}
        </View>
      </Wrapper>
      <LocationModal />
      <Where
        setDestAdress={setDestAdress}
        openWhere={open}
        setOpenWhere={setOpen}
      />
    </>
  );
};

export default Home;

const styles = StyleSheet.create({
  border: {
    borderRadius: 10,
    borderWidth: 0.3,
    borderColor: COLORS.LIGHT_GREY,
    marginVertical: 10,
  },
});
