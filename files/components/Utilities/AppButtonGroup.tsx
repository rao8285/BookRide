import {
  DimensionValue,
  FlatList,
  ListRenderItem,
  StyleSheet,
  Text,
  View,
  ViewStyle,
} from 'react-native';
import React from 'react';
import AppButton, {ButtonProps} from './AppButton';

interface Props {
  containerW?: DimensionValue;
  containerPadding?: number;
  containerStyle?: ViewStyle;
  data: Array<ButtonProps | any>;
  renderItem?: ListRenderItem<any>
}

const AppButtonGroup = ({
  containerPadding = 5,
  containerStyle,
  containerW = '100%',
  data,
  renderItem
}: Props) => {
  return (
    <View
      style={
        containerStyle ?? {
          padding: containerPadding,
          width: containerW,
          flexDirection: 'row',
        }
      }>
      {data && (
        <FlatList
          data={data}
          keyExtractor={item => item.id.toString()}
          showsHorizontalScrollIndicator={false}
          renderItem={renderItem ?renderItem:({item, index}: any) => (
            <AppButton key={index} {...item} />
          )}
          horizontal
        />
      )}
    </View>
  );
};

export default AppButtonGroup;

const styles = StyleSheet.create({});
