import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { DIMENSIONS } from '../constants'

const SearchBar = () => {
  return (
    <View style={[styles.container,{}]} >
      <Text>SearchBar</Text>
    </View>
  )
}

export default SearchBar

const styles = StyleSheet.create({
    container: {
        width: DIMENSIONS.SCREEN_WIDTH * 0.9
    }
})