import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React, { FC } from 'react'
import { optionStyles } from '../../styles/optionsStyles'
import { Colors } from '../../utils/Constants'
import Icon from '../global/Icon'
import CustomText from '../global/CustomText'
import { makeMutable } from 'react-native-reanimated'
import { useTCP } from '../../service/TCPProvider'
import { navigate } from '../../utils/NavigationUtil'
import { pickDocument, pickImage } from '../../utils/libraryHelpers'

const Options: FC<{
  isHome?: boolean,
  onmediaPickup?: (media: any) => void,
  onFilePickup?: (file: any) => void
}> = ({ isHome, onmediaPickup, onFilePickup }) => {


  const { isConnected } = useTCP()
  const handleUniversalPicker = async (type: string) => {
    if (isHome) {
      if (isConnected) {
        navigate("ConnenctionScreen")
      } else {
        navigate("SendScreen")
      } return
    }
  if (type === 'images' && onmediaPickup) {
    pickImage(onmediaPickup)
  }
  if (type === 'file' && onFilePickup) {
    pickDocument(onFilePickup)
  }}


  return (
    <View style={optionStyles.container}>
      <TouchableOpacity style={optionStyles.subContainer} onPress={() => handleUniversalPicker("image")}>
        <Icon
          name='images'
          iconFamily='Ionicons'
          size={20}
          color={Colors.primary}
        />
        <CustomText
          fontFamily='Okra-Medium'
          style={{ marginTop: 4, textAlign: "center" }}
        >
          Photo
        </CustomText>
      </TouchableOpacity>

      <TouchableOpacity style={optionStyles.subContainer} onPress={() => handleUniversalPicker("file")}>
        <Icon
          name='musical-notes-sharp'
          iconFamily='Ionicons'
          size={20}
          color={Colors.primary}
        />
        <CustomText
          fontFamily='Okra-Medium'
          style={{ marginTop: 4, textAlign: "center" }}
        >
          Audio
        </CustomText>
      </TouchableOpacity>



      <TouchableOpacity style={optionStyles.subContainer} onPress={() =>  handleUniversalPicker("file")}>
        <Icon
          name='folder-open'
          iconFamily='Ionicons'
          size={20}
          color={Colors.primary}
        />
        <CustomText
          fontFamily='Okra-Medium'
          style={{ marginTop: 4, textAlign: "center" }}
        >
          Files
        </CustomText>
      </TouchableOpacity>


      <TouchableOpacity style={optionStyles.subContainer} onPress={() =>  handleUniversalPicker("file")}>
        <Icon
          name='contacts'
          iconFamily='MaterialCommunityIcons'
          size={20}
          color={Colors.primary}
        />
        <CustomText
          fontFamily='Okra-Medium'
          style={{ marginTop: 4, textAlign: "center" }}
        >
          contacts
        </CustomText>
      </TouchableOpacity>

    </View>
  )
}

export default Options

const styles = StyleSheet.create({})