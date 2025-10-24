import { StyleSheet, Text, View, TouchableOpacity, Image, } from 'react-native'
import Svg, { Defs, Path, Stop, LinearGradient } from 'react-native-svg';
import React, { useState } from 'react'
import { homeHeaderStyles } from '../../styles/homeHeaderStyles'
import { commonStyles } from '../../styles/commonStyles'
import Icon from '../global/Icon'
import { screenHeight, screenWidth, svgPath } from '../../utils/Constants'
import { SafeAreaView } from 'react-native-safe-area-context';
import QRGenerateModal from '../modal/QRGenerateModal';

const HomeHeader = () => {
    const [isVisible, setVisible] = useState(false)
    return (
        <SafeAreaView style={homeHeaderStyles.mainContainer}>
            <View style={[commonStyles.flexRowBetween, homeHeaderStyles.container]}>
                <TouchableOpacity>
                    <Icon iconFamily='Ionicons' name='menu' size={22} color='#fff' />
                </TouchableOpacity>
                <Image
                    source={require('../../assets/images/logo_t.png')}
                    style={homeHeaderStyles.logo}
                />
                <TouchableOpacity onPress={() => setVisible(true)}>
                    <Image
                        source={require('../../assets/images/profile.jpg')}
                        style={homeHeaderStyles.profile}
                    />
                </TouchableOpacity>
            </View>
            <Svg
                height={screenHeight * 0.17}
                width={screenWidth}
                viewBox="0 0 1440 220"
                style={homeHeaderStyles.curve}
            >
                <Defs>
                    <LinearGradient x1='0%' y1='0' id='grad' x2='0' y2='1'>
                        <Stop offset='0%' stopColor='#007AFF' stopOpacity='1' />
                        <Stop offset='100%' stopColor='#80bFFF' stopOpacity='1' />
                    </LinearGradient>
                </Defs>
                <Path
                    fill='#80BFFF'
                    d={svgPath}
                />
                <Path 
                fill= 'url(#grad)' d={svgPath}
                />
            </Svg>
            {isVisible 
            && (<QRGenerateModal 
            visible ={isVisible}
            onclose ={() => setVisible(false)}
            />)}
        </SafeAreaView>
    )
}

export default HomeHeader

const styles = StyleSheet.create({})