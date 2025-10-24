import { ActivityIndicator, Modal, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { FC } from 'react'
import { modalStyles } from '../../styles/modalStyles'
import LinearGradient from 'react-native-linear-gradient'
import Animated, { useAnimatedStyle, useSharedValue, withRepeat, withTiming, Easing } from 'react-native-reanimated';
import QRCode from 'react-native-qrcode-svg';
import { multiColor } from '../../utils/Constants'
import CustomText from '../global/CustomText'
import Icon from '../global/Icon'
import { useTCP } from '../../service/TCPProvider'
import DeviceInfo from 'react-native-device-info'
import { getLocalIPAddress } from '../../utils/networkUtils'
import { navigate } from '../../utils/NavigationUtil'


interface ModalProps {
  visible: boolean;
  onclose: () => void
}

const QRGenerateModal: FC<ModalProps> = ({ visible, onclose }) => {
  const {isConnected, startServer, server} = useTCP()
  const [loading, setLoading] = useState(true)
  const [qrValue, setQRValue] = useState("keshav")
  const shimerTranslateX = useSharedValue(-300)

  const shimerStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shimerTranslateX.value }]
  }))

  const setupServer = async () => {
    const deviceName = await DeviceInfo.getDeviceName()
    const ip = await getLocalIPAddress()
    const port = 4000;
    
    if (server) {
      setQRValue(`tcp://${ip}:${port}|${deviceName}`)
      setLoading(false)
      return
    }

    startServer(port, () => {
      setQRValue(`tcp://${ip}:${port}|${deviceName}`)
      console.log(`Server Info: ${ip}:${port}`)
      setLoading(false)
    })
  }

  useEffect(() => {
    shimerTranslateX.value = withRepeat(
      withTiming(300, {
        duration: 1500,
        easing: Easing.linear
      }),
      -1,
      false
    )
    if (visible) {
      setLoading(true)
      setupServer()
    }
  }, [visible])

  useEffect(() => {
    console.log('TCPProvider: isConnected updated to', isConnected)
    if (isConnected) {
      onclose()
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
            loading || qrValue === null || qrValue === '' ? (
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
              <QRCode
                value={qrValue}
                size={250}
                logoSize={60}
                logoMargin={2}
                logoBorderRadius={10}
                logo={require('../../assets/images/profile2.jpg')}
                linearGradient={multiColor}
                enableLinearGradient
                logoBackgroundColor='#fff'
              />
            )
          }
        </View>

        <View style={modalStyles.info}>
          <CustomText style={modalStyles.infoText1}>
            Ensure you're on the same wifi network.
          </CustomText>
          <CustomText style={modalStyles.infoText2}>
            Ask the sender to scan this QR code to connect and transfer file.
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

export default QRGenerateModal

const styles = StyleSheet.create