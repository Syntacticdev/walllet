import {Image, Pressable, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {router} from "expo-router";

interface Props {
    logo:any,
    ticker:string,
    price:string,
    change:string,
    availableAmountInDollar:string,
    availableAmountInTicker:string,
}

const AssetCard = ({logo,ticker, price, change, availableAmountInTicker, availableAmountInDollar}:Props) => {
    return (
        // <Pressable onPress={()=>router.push("/(tab)/home/(ticker)/[ticker]")}>
            <View style={styles.card}>
                <Image source={logo} style={styles.logo}/>
                <View style={styles.detailbox}>
                    <Text style={styles.ticker}>{ticker}</Text>
                    <View style={styles.detail}>
                        <Text style={styles.detailText}>${price}</Text>
                        <Text style={styles.detailText}>•</Text>
                        <Text style={styles.detailText}>{change}%</Text>
                    </View>
                </View>
                <View>
                    <Text style={styles.availableAmountInDollar}>${availableAmountInDollar}</Text>
                    <Text style={styles.availableAmountInTicker}>{availableAmountInTicker} {ticker}</Text>
                </View>
            </View>
        // </Pressable>
    )
}
export default AssetCard
const styles = StyleSheet.create({
    card:{
      flexDirection:"row",
      alignItems:"center",
      // padding:10,
      // backgroundColor:"#fff",
      borderRadius:10,
      marginVertical:5,
        gap:15
    },
    logo:{
        width:45,
        height:45,
    },
    ticker:{
        fontWeight:"600",
        fontSize:18
    },
    detailbox:{
        flex:1,
        gap:5
    },
    detail:{
        flexDirection:"row",
        gap:5
    },
    detailText:{
      fontSize:16,
      color:"grey"
    },
    availableAmountInDollar:{
        fontSize:20,
        fontWeight:"600",
        alignSelf:"flex-end"
    },
    availableAmountInTicker:{
        fontSize:16,
        color:"grey"
    }
})
