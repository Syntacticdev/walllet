import {Image, StyleSheet, Text, View} from 'react-native'
import React from 'react'

export type Status = "Sent" | "Received" | "Swap"
interface Props {
    logo: any,
    ticker:string,
    amount:string,
    status: Status,
    date:string
}

const ActivityCard = ({logo, ticker, status,amount ,date}: Props) => {
    const statusIcons = {
        "Sent": require("../assets/icons/up-right-arrow.png"),
        "Received": require("../assets/icons/down-left-arrow.png"),
        "Swap": require("../assets/icons/up-down.png")
    }
    return (
        <View style={styles.card}>
            <View style={styles.logoWrapper}>
              <View style={styles.statusIconWrapper}>
                  <Image source={statusIcons[status]} style={styles.statusIcon}/>
              </View>
                <Image source={logo} style={styles.logo}/>
            </View>

            <View style={styles.detail}>
                <Text style={styles.status}>{ticker} {status}</Text>
                <Text style={styles.date}>{date}</Text>
            </View>

            <View style={[styles.balance, {backgroundColor: status == "Received" ?"#e6e1e1": undefined}]}>
                <Text style={styles.balanceText}>{amount}</Text>
                <Text style={styles.balanceText}>{ticker}</Text>
            </View>
        </View>
    )
}
export default ActivityCard
const styles = StyleSheet.create({
    card:{
        flexDirection:"row",
        gap:20,
        alignItems:"center",
        paddingVertical:10
    },
    logoWrapper:{
        position:"relative",
        backgroundColor:"#ede6e6",
        borderRadius:100,
        padding:5
    },
    statusIconWrapper:{
      width:35,
      height:35,
      alignItems:"center",
      justifyContent:"center"
    },
    statusIcon:{
        width:20,
        height:20,
        tintColor:"grey"
    },
    logo:{
        width:15,
        height:15,
        position:"absolute",
        right:0,
        bottom:0
    },
    detail:{
        flex:1,
        gap: 8
    },
    status:{
        fontSize:16
    },
    date:{
        color:"grey",
        paddingVertical:2,
        paddingHorizontal:5,
        borderRadius:10
    },
    balance:{
        flexDirection:"row",
        gap:2,
        padding:5,
        borderRadius:5
    },
    balanceText:{
        fontSize:16,
        fontWeight:"400"
    },
})
