import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import { navigationRef } from './utils/NavigationUtil';
import SendScreen from './screens/SendScreen';
import HomeScreen from './screens/HomeScreen';
import SplashScreen from './screens/SplashScreen';
import ConnectionScreen from './screens/ConnectionScreen';
import ReceiveScreen from './screens/ReceiveScreen';
import ReceivedFileScreen from './screens/ReceivedFileScreen'
import { TCPProvider } from './service/TCPProvider';

const stack = createNativeStackNavigator()

const Navigation = () => {

    return (
        <TCPProvider>

 <NavigationContainer ref={navigationRef}>
            <stack.Navigator initialRouteName='SplashScreen'
            screenOptions={{
                headerShown: false,
            }}>
                <stack.Screen name='SplashScreen' component={SplashScreen} />
                <stack.Screen name='HomeScreen' component={HomeScreen} />
                <stack.Screen name='ConnectionScreen' component={ConnectionScreen} />
                <stack.Screen name='SendScreen' component={SendScreen} />
                <stack.Screen name='ReceiveScreen' component={ReceiveScreen} />
                <stack.Screen name='ReceivedFileScreen' component={ReceivedFileScreen} />

            
                
            </stack.Navigator>
        </NavigationContainer>
        </TCPProvider>
       

    )
}

export default Navigation

const styles = StyleSheet.create({})