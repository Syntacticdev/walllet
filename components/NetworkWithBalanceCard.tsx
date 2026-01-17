import {Image, StyleSheet, Text, View} from 'react-native'
import React from 'react'

const NetworkWithBalanceCard = () => {
    return (
        <View style={styles.card}>
            <View style={styles.logoWrapper}>
                <Image source={require("../assets/logos/tether-usdt.png")} style={styles.networkLogo}/>
                <Image source={require("../assets/logos/bnb.png")} style={styles.chainLogo}/>
            </View>

            <View style={styles.detail}>
                <Text style={styles.network}>USDT</Text>
                <Text style={styles.chain}>BSC</Text>
            </View>

            <View style={styles.balance}>
                <Text style={styles.balanceText}>0.000001</Text>
                <Text style={styles.balanceText}>USDT</Text>
            </View>
        </View>
    )
}
export default NetworkWithBalanceCard
const styles = StyleSheet.create({
    card:{
        flexDirection:"row",
        gap:20,
        alignItems:"center"
    },
    logoWrapper:{
      position:"relative"
    },
    networkLogo:{
        width:45,
        height:45,
    },
    chainLogo:{
        width:20,
        height:20,
        position:"absolute",
        right:0,
        bottom:0
    },
    detail:{
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        gap: 8
    },
    network:{
        fontSize:18,
        color:"grey"
    },
    chain:{
        backgroundColor:"#e6e1e1",
        color:"grey",
        paddingVertical:2,
        paddingHorizontal:5,
        borderRadius:10
    },
    balance:{
        flexDirection:"row",
        gap:2
    },
    balanceText:{
        fontSize:16,
        color:"grey"
    },
})
