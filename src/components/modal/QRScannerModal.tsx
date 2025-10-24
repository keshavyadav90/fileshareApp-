
// import { ActivityIndicator, Modal, StyleSheet, TouchableOpacity, View ,Image } from 'react-native'
// import React, { useEffect, useMemo, useState } from 'react'
// import { FC } from 'react'
// import { modalStyles } from '../../styles/modalStyles'
// import LinearGradient from 'react-native-linear-gradient'
// import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';
// import CustomText from '../global/CustomText'
// import Icon from '../global/Icon'
// import {Camera, useCameraDevice , CodeScanner} from 'react-native-vision-camera'
// import { useTCP } from '../../service/TCPProvider'
// import { navigate } from '../../utils/NavigationUtil'


// interface ModalProps {
//   visible: boolean;
//   onclose: () => void
// }

// const QRScannerModal: FC<ModalProps> = ({ visible, onclose }) => {

//   const {connectToServer , isConnected} = useTCP()
//   const [loading, setLoading] = useState<boolean>(true)
//   const [codeFound, setCodeFound] = useState<boolean>(false)
//   const shimerTranslateX = useSharedValue(-300)
//   const device = useCameraDevice('back') as any
//   const [hasPermission, setHasPermission] = useState<boolean>(false)


//    const shimerStyle = useAnimatedStyle(() => ({
//     transform: [{ translateX: shimerTranslateX.value }]
//   }))

//   useEffect(() => {
//   const checkPermission = async () =>{
//     const cameraPermission = await Camera.requestCameraPermission();
//     setHasPermission(cameraPermission === 'granted')

//   }
//   checkPermission()
// if(visible) {
//     setLoading (true)
//     const timer = setTimeout(() => setLoading(false) , 400)
//     return () => clearTimeout(timer)
// }

//   }, [visible])

//    useEffect(() => {
//       shimerTranslateX.value = withRepeat(
//         withTiming(300, {
//           duration: 1500,
//           easing: Easing.linear
//         }),
//         -1,
//         false
//       )
//     }, [shimerTranslateX])

//     const handleScan = (data: any) => {
//         const [connectionData , deviceName] = data.replace('tcp://','').split('|');
//         const [host , port ] = connectionData?.split(':');
//         connectToServer(host, parseInt(port, 10), deviceName)
//     }

//     const codeScanner = useMemo<CodeScanner>(
//         () => ({
//             codeTypes : ["qr" , 'codabar'],
//             onCodeScanned : codes => {
//                 if(codeFound){
//                     return
//                 }   
//                 console.log(`Scanned  ${codes?.length} codes!`);
//                 if(codes?.length > 0){
//                     const scannedData = codes[0].value;
//                     console.log(scannedData);
//                     setCodeFound(true);
//                     handleScan(scannedData)
//                 }
            
//             },
//         }),
//         [codeFound],
//     )

//     useEffect(() =>{
//       if(isConnected){
//         onclose();
//         navigate("ConnectionScreen")
//       }
//     },[isConnected])



//   return (
//     <Modal
//       animationType='slide'
//       visible={visible}
//       presentationStyle='pageSheet'
//       onRequestClose={onclose}
//       onDismiss={onclose}
//     >
//       <View style={modalStyles.modalContainer}>
//         <View style={modalStyles.qrContainer}>
//           {
//             loading  ? (
//               <View style={modalStyles.skeleton}>
//                 <Animated.View style={[modalStyles.shimmerOverlay, shimerStyle]}>
//                   <LinearGradient
//                     colors={["#f3f3f3", '#fff', '#f3f3f3']}
//                     start={{ x: 0, y: 0 }}
//                     end={{ x: 1, y: 0 }}
//                     style={modalStyles.shimmerGradient}
//                   />
//                 </Animated.View>
//               </View>
//             ) : (
//                <>
//                {
//                 (!device || !hasPermission) ? (
//                     <View style= {modalStyles.skeleton}>
//                         <Image 
//                         source={require("../../assets/images/no_camera.png")}
//                         style={modalStyles.noCameraImage}
//                         />

//                     </View>
//                 ): (
//                     <View style={modalStyles.skeleton}>
//                         <Camera  
//                         style={modalStyles.camera}
//                         isActive={true}
//                         device={device}
//                         codeScanner={codeScanner}
//                         />

//                     </View>
//                 )
//                }
               
//                </>
//             )
//           }
//         </View>

//         <View style={modalStyles.info}>
//           <CustomText style={modalStyles.infoText1}>
//             Ensure you're on the same wifi network.
//           </CustomText>
//           <CustomText style={modalStyles.infoText2}>
//             Ask the receiver to scan this QR code to connect and transfer file.
//           </CustomText>
//         </View>

//         <ActivityIndicator size='small' color='#000' style={{ alignSelf: 'center' }} />

//         <TouchableOpacity onPress={() => onclose()} style={modalStyles.closeButton}>
//           <Icon name="close" iconFamily="Ionicons" size={24} color="#000" />
//         </TouchableOpacity>

//       </View>
//     </Modal>

//   )
// }

// export default QRScannerModal;
// const styles = StyleSheet.create({})

import { ActivityIndicator, Modal, StyleSheet, TouchableOpacity, View, Image } from 'react-native'
import React, { useEffect, useMemo, useState } from 'react'
import { FC } from 'react'
import { modalStyles } from '../../styles/modalStyles'
import LinearGradient from 'react-native-linear-gradient'
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import CustomText from '../global/CustomText'
import Icon from '../global/Icon'
import { Camera, useCameraDevice, CodeScanner } from 'react-native-vision-camera'
import { useTCP } from '../../service/TCPProvider'
import { navigate } from '../../utils/NavigationUtil'


interface ModalProps {
  visible: boolean;
  onclose: () => void
}

const QRScannerModal: FC<ModalProps> = ({ visible, onclose }) => {

  const { connectToServer, isConnected } = useTCP()
  const [loading, setLoading] = useState<boolean>(true)
  const [codeFound, setCodeFound] = useState<boolean>(false)
  const shimerTranslateX = useSharedValue(-300)
  const device = useCameraDevice('back') as any
  const [hasPermission, setHasPermission] = useState<boolean>(false)


  const shimerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimerTranslateX.value }]
  }))

  useEffect(() => {
    const checkPermission = async () => {
      const cameraPermission = await Camera.requestCameraPermission();
      setHasPermission(cameraPermission === 'granted')
    }
    checkPermission()
    
    if (visible) {
      setLoading(true)
      const timer = setTimeout(() => setLoading(false), 400)
      return () => clearTimeout(timer)
    }
  }, [visible])

  useEffect(() => {
    shimerTranslateX.value = withRepeat(
      withTiming(300, {
        duration: 1500,
        easing: Easing.linear
      }),
      -1,
      false
    )
  }, [shimerTranslateX])

  const handleScan = (data: any) => {
    const [connectionData, deviceName] = data.replace('tcp://', '').split('|');
    const [host, port] = connectionData?.split(':');
    connectToServer(host, parseInt(port, 10), deviceName)
  }

  const codeScanner = useMemo<CodeScanner>(
    () => ({
      codeTypes: ["qr", 'codabar'],
      onCodeScanned: codes => {
        if (codeFound) {
          return
        }
        console.log(`Scanned ${codes?.length} codes!`);
        if (codes?.length > 0) {
          const scannedData = codes[0].value;
          console.log(scannedData);
          setCodeFound(true);
          handleScan(scannedData)
        }
      },
    }),
    [codeFound],
  )

  useEffect(() => {
    if (isConnected) {
      onclose();
      navigate("ConnectionScreen")
    }
  }, [isConnected])



  return (
    <Modal
      animationType='slide'
      visible={visible}
      presentationStyle='pageSheet'
      onRequestClose={onclose}
      onDismiss={onclose}
    >
      <View style={modalStyles.modalContainer}>
        <View style={modalStyles.qrContainer}>
          {
            loading ? (
              <View style={modalStyles.skeleton}>
                <Animated.View style={[modalStyles.shimmerOverlay, shimerStyle]}>
                  <LinearGradient
                    colors={["#f3f3f3", '#fff', '#f3f3f3']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={modalStyles.shimmerGradient}
                  />
                </Animated.View>
              </View>
            ) : (
              <>
                {
                  (!device || !hasPermission) ? (
                    <View style={modalStyles.skeleton}>
                      <Image
                        source={require("../../assets/images/no_camera.png")}
                        style={modalStyles.noCameraImage}
                      />
                    </View>
                  ) : (
                    <View style={modalStyles.skeleton}>
                      <Camera
                        style={modalStyles.camera}
                        isActive={true}
                        device={device}
                        codeScanner={codeScanner}
                      />
                    </View>
                  )
                }
              </>
            )
          }
        </View>

        <View style={modalStyles.info}>
          <CustomText style={modalStyles.infoText1}>
            Ensure you're on the same wifi network.
          </CustomText>
          <CustomText style={modalStyles.infoText2}>
            Ask the receiver to scan this QR code to connect and transfer file.
          </CustomText>
        </View>

        <ActivityIndicator size='small' color='#000' style={{ alignSelf: 'center' }} />

        <TouchableOpacity onPress={() => onclose()} style={modalStyles.closeButton}>
          <Icon name="close" iconFamily="Ionicons" size={24} color="#000" />
        </TouchableOpacity>

      </View>
    </Modal>

  )
}

export default QRScannerModal;

const styles = StyleSheet.create({})