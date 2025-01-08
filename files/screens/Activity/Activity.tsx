import {FlatList, StyleSheet, Text, View} from 'react-native';
import React, {useState} from 'react';
import Wrapper from '../../components/Wrapper';
import PredefinedStyles from '../../components/Utilities/styles/PredefinedStyles';
import AppImage from '../../components/Utilities/AppImage';
import IMAGES from '../../components/IMAGES';
import AppText from '../../components/Utilities/AppText';
import AppIcon from '../../components/Utilities/AppIcon';
import {COLORS, DIMENSIONS} from '../../constants';
import useAppTheme from '../../components/Hooks/useAppTheme';
import AppButtonGroup from '../../components/Utilities/AppButtonGroup';
import AppButton, {ButtonProps} from '../../components/Utilities/AppButton';
import RowView from '../../components/RowView';
import moment from 'moment';
import LocationView from '../../components/LocationView';
import AllData, {ScheduleType} from './AllData';

const {DATA, Scheduled} = AllData;

const Activity = ({navigation}: any) => {
  const {APP_THEME, TEXT_THEME, BACKGROUND_THEME, SECONDARY_BACKGROUND_THEME} =
    useAppTheme();

  const [currentItem, setCurrentItem] = useState('Ongoing');
  const [layout, setLayout] = useState(0);
  const today = moment().format('llll');

  return (
    <Wrapper
      wrapperStyle={{backgroundColor: BACKGROUND_THEME, flex: 1, padding: 10}}>
      <AppText
        type="Heading"
        value="Activity"
        textAlign="center"
        marginVertical={10}
      />
      <View>
        <FlatList
          data={DATA}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{marginBottom: 10}}
          renderItem={({item, index}: any) => {
            const selected = item.titleText == currentItem;
            return (
              <AppButton
                {...item}
                key={index}
                onPress={() => setCurrentItem(item.titleText)}
                bgColor={!selected ? SECONDARY_BACKGROUND_THEME : APP_THEME}
                textColor={!selected ? TEXT_THEME : COLORS.WHITE}
                bColor={!selected ? COLORS.LIGHT_GREY : APP_THEME}
                bW={1}
              />
            );
          }}
        />
      </View>
      {/* <AppButtonGroup
        data={DATA}
        containerW={DIMENSIONS.SCREEN_WIDTH}
        renderItem={({item, index}: any) => {
          const selected = item.titleText == currentItem;
          return (
            <AppButton
              {...item}
              key={index}
              onPress={() => setCurrentItem(item.titleText)}
              bgColor={!selected ? SECONDARY_BACKGROUND_THEME : APP_THEME}
              textColor={!selected ? TEXT_THEME : COLORS.WHITE}
              bColor={!selected ? COLORS.LIGHT_GREY : APP_THEME}
              bW={1}
            />
          );
        }}
      /> */}
      {currentItem == 'Ongoing' && (
        <>
          <RowView
            mainText="Ambience Mall"
            onPress={() => {}}
            LeftIconDetails={{
              name: 'car',
              size: 20,
              type: 'AntDesign',
              color: APP_THEME,
            }}
            containerStyle={{borderBottomWidth: 0, marginBottom: 20}}
            bottomTextC={
              <AppText type="normal" value={today} color={COLORS.LIGHT_BLACK} />
            }
            textContainerW={'60%'}
            RightComponent={
              <View style={{alignItems: 'flex-end'}}>
                <AppText type="SubHeading" value="Rs 200" />
                <AppText
                  type="normal"
                  value="PickaRide Wallet"
                  fontWeight="400"
                  color={COLORS.LIGHT_BLACK}
                />
              </View>
            }
          />
          <LocationView
            currentName="India Gate"
            destinationName="Ambience Mall"
            setLayout={setLayout}
          />

          {/* <AppButton
            onPress={() => {}}
            titleText={'Track Route'}
            bR={20}
            bgColor={BACKGROUND_THEME}
            bColor={APP_THEME}
            textColor={APP_THEME}
            bW={1}
            padV={10}
            mV={20}
          /> */}
        </>
      )}
      {Scheduled.map((item: ScheduleType, index: number) => {
        if (item.type != currentItem) return;
        return (
          <RowView
            key={index}
            mainText={item.type == 'TopUp' ? 'Top Up' : item.name}
            onPress={() =>
              navigation.navigate('RideDetail', {
                rideDetails: item,
              })
            }
            LeftIconDetails={{
              ...item.iconDetails,
              color: item.type == 'Cancelled' ? TEXT_THEME : APP_THEME,
            }}
            bottomTextC={
              <AppText
                type="normal"
                value={item.pickup}
                color={COLORS.LIGHT_BLACK}
              />
            }
            containerStyle={{marginVertical: 5}}
            textContainerW={'60%'}
            RightComponent={
              <View
                style={{
                  alignItems: 'flex-end',
                  width: '20%',
                }}>
                <AppText
                  type="SubHeading"
                  value={
                    item.type == 'Scheduled'
                      ? item.arrivalTime
                      : 'Rs ' + item.price
                  }
                />
                <AppText
                  type="normal"
                  value={
                    item.type == 'Scheduled'
                      ? item.arrivalDate
                      : item.type == 'Completed'
                      ? item.paymentType
                      : item.type == 'TopUp'
                      ? item.paymentType
                      : 'Refunded'
                  }
                  fontWeight="400"
                  color={
                    item.type == 'Cancelled' ? COLORS.RED : COLORS.LIGHT_BLACK
                  }
                />
              </View>
            }
          />
        );
      })}
    </Wrapper>
  );
};

export default Activity;

const styles = StyleSheet.create({});
