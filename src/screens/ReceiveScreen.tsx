// // import { StyleSheet, Text, View } from 'react-native'
// // import React, { useState } from 'react'
// // import  LinearGradient  from 'react-native-linear-gradient';
// // import { sendStyles } from '../styles/sendStyles';
// // import { SafeAreaView } from 'react-native-safe-area-context';
// // import { makeMutable } from 'react-native-reanimated';
// // import CustomText from '../components/global/CustomText';
// // import Icon from '../components/global/Icon';


// // const ReceiveScreen = () => {
// //   const [qrValue, setQRValue] = useState('')
// //   const [isScanned, setIsScanned] = useState(false);


// //   return (

// //     <LinearGradient
// //       colors={['#FFFFFF', "4DA0DE", "#3387C5"]}
// //       style={sendStyles.container}
// //       start={{ x: 0, y: 1 }}
// //       end={{ x: 0, y: 0 }}
// //     >
// //       <SafeAreaView />
// //       <View style={sendStyles.mainContainer}>
// //         <View style={sendStyles.infoContainer}>
// //           <Icon
// //             name='blue-on'
// //             iconFamily="MaterialIcons"
// //             color='#fff'
// //             size={40} />

// //           <CustomText
// //             fontFamily='Okra-Bold'
// //             fontSize={16}
// //             color='#fff'
// //             style={{ marginTop: 20 }}>
// //             Receiving from nearly devices
// //           </CustomText>

// //           <CustomText
// //             fontFamily='Okra-Medium'
// //             fontSize={12}
// //             color='#fff'
// //             style={{ textAlign: 'center' }}>
// //             Ensure your device is connected to the sender's hotspot network .
// //           </CustomText>

// //         </View>
// //       </View>
// //     </LinearGradient>
// //   )
// // }

// // export default ReceiveScreen

// // const styles = StyleSheet.create({})

// import { StyleSheet, Text, TouchableOpacity, View, Image, Platform } from 'react-native'
// import React, { useEffect, useRef, useState } from 'react'
// import LinearGradient from 'react-native-linear-gradient';
// import { sendStyles } from '../styles/sendStyles';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import CustomText from '../components/global/CustomText';
// import Icon from '../components/global/Icon';
// import BreakerText from '../components/ui/BreakerText';
// import { Colors } from '../utils/Constants';
// import LottieView from 'lottie-react-native';
// import { goBack, navigate } from '../utils/NavigationUtil';
// import QRGenerateModal from '../components/modal/QRGenerateModal';
// import { useTCP } from '../service/TCPProvider';
// import { getBroadcastIPAddress, getLocalIPAddress } from '../utils/networkUtils';
// import DeviceInfo from 'react-native-device-info';
// import dgram from 'react-native-udp'





// const ReceiveScreen = () => {
//   const [startServer , server , isConnected ] = useTCP ()
//   const [qrValue, setQRValue] = useState('')
//   const [isScanned, setIsScanned] = useState(false);
//   const intervalRef = useRef<NodeJS.Timeout | null > (null)


//   const setupServer = async() => {
//     const deviceName = await DeviceInfo.getDeviceName ();
//     const ip  = await getLocalIPAddress()
//     const port = 4000;

//     if(!server) {
//       startServer(port);
//     }
//     setQRValue ( `tcp:// ${ip}: ${port} | ${deviceName}`);
//     console.log(`Server info: ${ip}: | ${port}`);
//   }
//   const sendDiscoverySignal = async() =>{
//     const deviceName = await DeviceInfo.getDeviceName()
//      const broadcastAddress = await getBroadcastIPAddress()
//     const targetAddress = broadcastAddress || "225.225.225.225";
//     const port = 57143
//     const client = dgram.createSocket({
//       type : "udp4",
//       reusePort : true
//     })
//     client.bind(() => {
//       try{
//         if(Platform.OS ===  "ios"){
//           client.setBroadcast(true);
//         }
//         client.send (`${qrValue}`, 0 , `${qrValue}`.length , port , targetAddress, (err) => {
//           if(err) {
//             console.log("Error sending  discovery signal:" , err)
//           } else{
//             console.log(`${deviceName} Discovery Signal sent to ${targetAddress}` )
//           }
//           client.close()
//         })
//       } catch(error) {
//         console.log("Failed to set broadcast or send" , error)
//         client.close()
//       }
//     })
//   }
//   useEffect(() =>{
//     if(!qrValue) return ;
//     sendDiscoverySignal ();
//     intervalRef.current = setInterval(sendDiscoverySignal, 3000)

//     return () => {
//       if(intervalRef.current){
//         clearInterval(intervalRef.current);
//         intervalRef.current = null
//       }
//     }
//   },[])
  


//   const handleGoBack = () =>{
//     if(intervalRef.current) {
//       clearInterval(intervalRef.current)
//       intervalRef.current = null
//     }
//     goBack()
//   }

//   useEffect(()=>{
//     if(isConnected ){
//       if(intervalRef.current){
//         clearInterval(intervalRef.current);
//         intervalRef.current = null
//       }
//       navigate("ConnectionScreen")
//     }
//   },[isConnected])

//   return (
//     <LinearGradient
//       colors={['#FFFFFF', "#4DA0DE", "#3387C5"]}
//       style={sendStyles.container}
//       start={{ x: 0, y: 1 }}
//       end={{ x: 0, y: 0 }}
//     >
//       <SafeAreaView />
//       <View style={sendStyles.mainContainer}>
//         <View style={sendStyles.infoContainer}>
//           <Icon
//             name='blur-on'
//             iconFamily="MaterialIcons"
//             color='#fff'
//             size={40} />

//           <CustomText
//             fontFamily='Okra-Bold'
//             fontSize={16}
//             color='#fff'
//             style={{ marginTop: 20 }}>
//             Receiving from nearby devices
//           </CustomText>

//           <CustomText
//             fontFamily='Okra-Medium'
//             fontSize={12}
//             color='#fff'
//             style={{ textAlign: 'center' }}>
//             Ensure your device is connected to the sender's hotspot network.
//           </CustomText>
//           <BreakerText text="OR" />

//           <TouchableOpacity
//             style={sendStyles.qrButton}
//             onPress={() => setIsScanned(true)}
//           >
//             <Icon
//               name='qrcode'
//               iconFamily='MaterialCommunityIcons'
//               color={Colors.primary}
//               size={16}
//             />
//             <CustomText fontFamily='Okra-Bold' color={Colors.primary} >
//               Show QR
//             </CustomText>

//           </TouchableOpacity>
//         </View>

//         <View style={sendStyles.animationContainer}>
//           <View style={sendStyles.lottieContainer}>
//             <LottieView
//               style={sendStyles.lottie}
//               source={require('../assets/animations/scan2.json')}
//               autoPlay
//               loop={true}
//               hardwareAccelerationAndroid
//             />
//           </View>

//           <Image
//             source={require('../assets/images/profile2.jpg')}
//             style={sendStyles.profileImage}
//           />
//         </View>
//         <TouchableOpacity onPress={handleGoBack} style={sendStyles.backButton}>
//           <Icon
//             name='arrow-back'
//             iconFamily="Ionicons"
//             color='#000'
//             size={16} />
//         </TouchableOpacity>
//       </View>
//       {
//         isScanned && (
//           <QRGenerateModal
//             visible={isScanned}
//             onClose={() => setIsScanned(false)}
//           />
//         )
//       }
//     </LinearGradient>
//   )
// }

// export default ReceiveScreen



import { StyleSheet, Text, TouchableOpacity, View, Image, Platform } from 'react-native'
import React, { FC, useEffect, useRef, useState } from 'react'
import LinearGradient from 'react-native-linear-gradient';
import { sendStyles } from '../styles/sendStyles';
import { SafeAreaView } from 'react-native-safe-area-context';
import CustomText from '../components/global/CustomText';
import Icon from '../components/global/Icon';
import BreakerText from '../components/ui/BreakerText';
import { Colors } from '../utils/Constants';
import LottieView from 'lottie-react-native';
import { goBack, navigate } from '../utils/NavigationUtil';
import QRGenerateModal from '../components/modal/QRGenerateModal';
import { useTCP } from '../service/TCPProvider';
import { getBroadcastIPAddress, getLocalIPAddress } from '../utils/networkUtils';
import DeviceInfo from 'react-native-device-info';
import dgram from 'react-native-udp'

const ReceiveScreen:FC = () => {
  
  const {startServer, server, isConnected} = useTCP()
  const [qrValue, setQRValue] = useState('')
  const [isScanned, setIsScanned] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

 
  const setupServer = async () => {
    try {
      const deviceName = await DeviceInfo.getDeviceName();
      const ip = await getLocalIPAddress()
      const port = 4000;

      if (!server) {
        startServer(port);
      }

      setQRValue(`tcp://${ip}:${port}|${deviceName}`);
      console.log(`Server info: ${ip}:${port}`);
    } catch (error) {
      console.error("Error setting up server:", error);
    }
  }

  const sendDiscoverySignal = async () => {
   
    if (!qrValue) return;

    try {
      const deviceName = await DeviceInfo.getDeviceName()
      const broadcastAddress = await getBroadcastIPAddress()
      const targetAddress = broadcastAddress || "225.225.225.225";
      const port = 57143
      const client = dgram.createSocket({
        type: "udp4",
        reusePort: true
      })
      
      client.bind(() => {
        try {
          if (Platform.OS === "ios") {
            client.setBroadcast(true);
          }
          client.send(`${qrValue}`, 0, `${qrValue}`.length, port, targetAddress, (err) => {
            if (err) {
              console.log("Error sending discovery signal:", err)
            } else {
              console.log(`${deviceName} Discovery signal sent to ${targetAddress}`)
            }
            client.close()
          })
        } catch (error) {
          console.log("Failed to set broadcast or send", error)
          client.close()
        }
      })
    } catch (error) {
      console.error("Error in sendDiscoverySignal:", error);
    }
  }

  useEffect(() => {
    setupServer();
  }, [])

  useEffect(() => {
    if (!qrValue) return;

    sendDiscoverySignal();

    intervalRef.current = setInterval(sendDiscoverySignal, 3000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null
      }
    }
  }, [qrValue]) 

  const handleGoBack = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
    goBack()
  }

  
  useEffect(() => {
    if (isConnected) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null
      }
      navigate("ConnectionScreen")
    }
  }, [isConnected])

  return (
    <LinearGradient
      colors={['#FFFFFF', "#4DA0DE", "#3387C5"]}
      style={sendStyles.container}
      start={{ x: 0, y: 1 }}
      end={{ x: 0, y: 0 }}
    >

      <SafeAreaView />
      <View style={sendStyles.mainContainer}>
        <View style={sendStyles.infoContainer}>
          <Icon
            name='blur-on'
            iconFamily="MaterialIcons"
            color='#fff'
            size={40} />

          <CustomText
            fontFamily='Okra-Bold'
            fontSize={16}
            color='#fff'
            style={{ marginTop: 20 }}>
            Receiving from nearby devices
          </CustomText>

          <CustomText
            fontFamily='Okra-Medium'
            fontSize={12}
            color='#fff'
            style={{ textAlign: 'center' }}>
            Ensure your device is connected to the sender's hotspot network.
          </CustomText>
          <BreakerText text="OR" />

          <TouchableOpacity
            style={sendStyles.qrButton}
            onPress={() => setIsScanned(true)}
          >
            <Icon
              name='qrcode'
              iconFamily='MaterialCommunityIcons'
              color={Colors.primary}
              size={16}
            />
            <CustomText fontFamily='Okra-Bold' color={Colors.primary} >
              Show QR
            </CustomText>
          </TouchableOpacity>
        </View>

        <View style={sendStyles.animationContainer}>
          <View style={sendStyles.lottieContainer}>
            <LottieView
              style={sendStyles.lottie}
              source={require('../assets/animations/scan2.json')}
              autoPlay
              loop={true}
              hardwareAccelerationAndroid
            />
          </View>

          <Image
            source={require('../assets/images/profile2.jpg')}
            style={sendStyles.profileImage}
          />
        </View>
        
        <TouchableOpacity onPress={handleGoBack} style={sendStyles.backButton}>
          <Icon
            name='arrow-back'
            iconFamily="Ionicons"
            color='#000'
            size={16} />
        </TouchableOpacity>
      </View>
      

      {isScanned && (
        <QRGenerateModal
          visible={isScanned}
          onClose={() => setIsScanned(false)}
          qrValue={qrValue}
        />
      )}
    </LinearGradient>
  )
}

export default ReceiveScreen;