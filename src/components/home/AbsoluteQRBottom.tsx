import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { bottomTabStyles } from '../../styles/bottomTabStyle'
import Icon from '../global/Icon'
import { navigate } from '../../utils/NavigationUtil'
import QRScannerModal from '../modal/QRScannerModal'

const AbsoluteQRBottom = () => {

    const [isVisible , setVisible] = useState(false)
  return (
     <>
     <View style={bottomTabStyles.container}>
        <TouchableOpacity onPress={() => navigate('ReceivedFileScreen')}>
            <Icon name='apps-sharp' iconFamily='Ionicons' color='#333' size={24}/>
        </TouchableOpacity>

        <TouchableOpacity style={bottomTabStyles.qrCode} onPress={() => setVisible(true)}>
            <Icon name='qrcode-scan' iconFamily='MaterialCommunityIcons' color='#fff' size={26}/>
        </TouchableOpacity>

        <TouchableOpacity >
            <Icon name='beer-sharp' iconFamily='Ionicons' color='#333' size={24}/>
        </TouchableOpacity>

     </View>
    {
        isVisible && (
            <QRScannerModal visible={isVisible } onclose={() => setVisible(false)}/>
        )
    }

     </>
  )
}

export default AbsoluteQRBottom
 const styles = StyleSheet.create({

})