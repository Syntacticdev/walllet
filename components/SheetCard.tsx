import {Image, StyleSheet, Text, View} from 'react-native'
import React from 'react'

interface Props {
    logo:any,
    ticker:string,
    availableAmountInDollar:string,
    availableAmountInTicker:string,
}

const SheetCard = ({logo,ticker, availableAmountInTicker, availableAmountInDollar}:Props) => {
    return (
        <View style={styles.card}>
           <View style={styles.logoWrapper}>
               <Image source={logo} style={styles.logo}/>
           </View>
            <View style={styles.detailbox}>
                <Text style={styles.ticker}>{ticker}</Text>
            </View>
            <View>
                <Text style={styles.availableAmountInDollar}>${availableAmountInDollar}</Text>
                <Text style={styles.availableAmountInTicker}>{availableAmountInTicker} {ticker}</Text>
            </View>
        </View>
    )
}
export default SheetCard
const styles = StyleSheet.create({
    card:{
        flexDirection:"row",
        alignItems:"center",
        borderRadius:10,
        marginVertical:5,
        gap:15,
        borderWidth:1,
        borderColor:"#ededee",
        padding:10

    },
    logoWrapper:{
        backgroundColor:"#000",
        padding:5,
        borderRadius:5
    },
    logo:{
        width:45,
        height:45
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
        fontSize:16,
        alignSelf:"flex-end"
    },
    availableAmountInTicker:{
        fontSize:16,
        color:"grey"
    }
})
