import {Image, Pressable, ScrollView, StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import AssetCard from "@/components/AssetCard";
import {MaterialCommunityIcons} from "@expo/vector-icons";
import {router} from "expo-router";
import NavHeader from "@/components/NavHeader";

const Send = () => {
    return (
        <SafeAreaView style={styles.container}>
           <ScrollView showsVerticalScrollIndicator={false} style={{flex:1}}>
               <NavHeader/>

              <View style={styles.topDetail}>
                  <Text style={styles.label}>Select Asset</Text>
                  <Text style={styles.subLabel}>Choose the asset you'd like to transfer</Text>
              </View>

               <View style={styles.assets}>
                  <Pressable onPress={()=>router.push("/(modal)/sendto")}>
                      <AssetCard
                          logo={require("../../assets/logos/bnb.png")}
                          ticker={"BNB"}
                          price={"853.08"}
                          availableAmountInDollar={"0"}
                          availableAmountInTicker={"0.000001"}
                          change={"-0.48"}
                      />
                  </Pressable>
                   <AssetCard
                       logo={require("../../assets/logos/tether-usdt.png")}
                       ticker={"USDT"}
                       price={"1"}
                       availableAmountInDollar={"0"}
                       availableAmountInTicker={"0.0001"}
                       change={"-0.06"}
                   />
               </View>
           </ScrollView>
        </SafeAreaView>
    )
}
export default Send
const styles = StyleSheet.create({
    container:{
        flex:1,
        backgroundColor:"#fff",
        paddingHorizontal:10
    },
    topDetail:{
      marginVertical:10
    },
    label:{
        fontSize:25,
        fontWeight:"700"
    },
    subLabel:{
        fontSize:16,
        color:"grey"
    },
    assets:{
        gap:15
    }
})
