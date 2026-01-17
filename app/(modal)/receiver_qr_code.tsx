import {Image, Pressable, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import NavHeader from "@/components/NavHeader";
import QRCode from 'react-native-qrcode-svg';
import {Ionicons, Octicons} from "@expo/vector-icons";
import {copyToClipboard, onShare} from "@/utils/helper";

const ReceiverQrCode = () => {
    const fullAddress = "0x73b7F9b96E5d8dBcfE14b9971C971e820d5E3f77"
    const firstSix = fullAddress.substring(0, 6)
    const lastFour = fullAddress.slice(-4)
    const middle = fullAddress.substring(6, fullAddress.length - 4)

    return (
        <SafeAreaView style={styles.container}>
            <NavHeader/>
            <View style={styles.qr_container}>
                <View style={styles.head}>
                    <Text style={styles.label}>USDT on BSC</Text>
                    <View style={styles.address_box}>
                        <Text style={styles.bold}>{firstSix}</Text>
                        <Text style={styles.middleAddress}>{middle}</Text>
                        <Text style={styles.bold}>{lastFour}</Text>
                    </View>
                </View>
                <View style={styles.qr_wrapper}>
                    <View style={styles.logoBox}>
                        <Image source={require("@/assets/logos/tether-usdt.png")} style={styles.tokenLogo}/>
                        <Image source={require("@/assets/logos/bnb.png")} style={styles.networkLogo}/>
                    </View>
                    <View style={styles.qrc_box}>
                    <QRCode
                        size={300}
                        value={fullAddress}
                        logoSize={60}
                        logoBackgroundColor='transparent'

                    />
                    </View>
                </View>
            </View>
            <View style={styles.foot}>
                <View style={styles.actionBox}>
                    <Pressable onPress={()=>copyToClipboard(fullAddress)} style={[styles.actionBtn]}>
                        <Ionicons name="copy" size={24} color="#222ad3" />
                        <Text style={styles.actionText}>Copy</Text>
                    </Pressable>
                    <Pressable onPress={()=>onShare(fullAddress)} style={[styles.actionBtn]}>
                        <Octicons name="share" size={24} color="#222ad3" />
                        <Text style={[styles.actionText]}>Share</Text>
                    </Pressable>
                </View>
            </View>
        </SafeAreaView>
    );
}
export default ReceiverQrCode
const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal:10,
        backgroundColor:"#fff"
    },
    qr_container:{
        flex:1,
        alignItems:"center",
        paddingHorizontal:20
    },
    head:{
      marginVertical:20,
        paddingHorizontal:20
    },
    label:{
        fontSize:20,
        fontWeight:"700",
        textAlign:"center"
    },
    address_box:{
        flexDirection:"row"
    },
    bold:{
        fontSize:16,
        fontWeight:"700"
    },
    middleAddress:{
        fontSize:16,
        color:"grey"
    },
    qr_wrapper:{
        width: 350,
        height:350,
        padding:20,
        overflow:"hidden",
        justifyContent:"center",
        alignItems:"center",
        backgroundColor:"#f8f3f3",
        borderRadius:10,
    },
    logoBox:{
        position:"absolute",
        zIndex:5,
        backgroundColor:"#fff",
        padding:2
    },
    tokenLogo:{
        width:60,
        height:60,
    },
    networkLogo:{
        width:20,
        height:20,
        position:"absolute",
        right:4,
        bottom:4
    },
    qrc_box:{
      borderRadius:10,
      backgroundColor:"#fff",
      padding:14
    },
    foot:{
        flexDirection:'row'
    },
    actionBox:{
        flexDirection:"row",
        justifyContent:"space-between",
        marginTop:30,
        marginBottom:10,
        gap:10,
        width:"100%",
        paddingHorizontal:10
    },
    actionBtn:{
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        paddingHorizontal:25,
        paddingVertical:15,
        backgroundColor:"#b7d0e1",
        borderRadius:20,
        // width: "fit-content",
        gap:10
    },
    actionText:{
        fontSize:16,
        fontWeight:"700",
        color:"#222ad3"
    },
})
