import { Image, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import { navigate } from '../utils/NavigationUtil'
import { commonStyles } from '../styles/commonStyles'


const SplashScreen = () => {

  const navigationToHome =() =>{
    navigate("HomeScreen")
  }
  useEffect(() =>{
    const timeId = setTimeout(navigationToHome,1500)
    return () => clearTimeout(timeId)
  },[])


  return (
    <View style={commonStyles.container}>
      <Image  
        style={commonStyles.img}
        source={require('../assets/images/logo_text.png')}
      />
    </View>
  )
}

export default SplashScreen

const styles = StyleSheet.create({})