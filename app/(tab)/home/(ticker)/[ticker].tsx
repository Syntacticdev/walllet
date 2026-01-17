import {Image, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View} from 'react-native'
import React, {useCallback, useState} from 'react'
import {MaterialCommunityIcons} from "@expo/vector-icons";
import NetworkWithBalanceCard from "@/components/NetworkWithBalanceCard";
import {router} from "expo-router";
import ActivityCard from "@/components/ActivityCard";
import Divider from "@/components/Divider";
import {SafeAreaView} from "react-native-safe-area-context";
import Search from "@/components/Search";

const Page = () => {
    const [refreshing, setRefreshing] = useState(false);
    const [rPrice, setRPrice] = useState(0);


    const onRefresh = useCallback(() => {
        setRefreshing(true);
        setTimeout(() => {
            setRPrice((prev)=> prev + Math.floor(Math.random() * 100) )
            setRefreshing(false);
        }, 2000);
    }, []);
    return (
       <SafeAreaView style={styles.container}>
           <ScrollView showsVerticalScrollIndicator={false} refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />} contentInsetAdjustmentBehavior={"automatic"} style={styles.container}>
               <View style={styles.sectionOne}>
                   <View style={styles.top}>
                       <MaterialCommunityIcons onPress={()=>router.dismissAll()} name="window-close" size={24} color="black" />
                       <Image source={require("../../../../assets/icons/bubble-chat.png")} style={{width:26, height:26}}/>
                   </View>
                   <Text style={styles.name}>Tether USDT</Text>
                   <View style={styles.detail}>
                       <View>
                           <Text style={styles.availableAmount}>${rPrice}</Text>
                           <View style={styles.changesWrapper}>
                               <Image source={require("../../../../assets/icons/up-down.png")} style={{width:18, height:18}} />
                               <Text style={styles.changes}>0.0000011462288</Text>
                           </View>
                       </View>
                       <Image source={require("../../../../assets/logos/bnb.png")} style={{width:65, height:65}}/>
                   </View>

                   <View style={styles.balanceSection}>
                       <View style={styles.heading}>
                           <Text style={styles.label}>Balances by Network</Text>
                       </View>

                       <View style={styles.balanceList}>
                           <NetworkWithBalanceCard/>
                           <NetworkWithBalanceCard/>
                           <NetworkWithBalanceCard/>
                       </View>
                   </View>
               </View>

               <Divider/>

               <View style={{paddingHorizontal:12}}>
                   <View style={styles.heading}>
                       <Text style={styles.label}>Activity</Text>
                       <Text style={styles.viewAll}>View All</Text>
                   </View>

                   <View style={styles.activityList}>
                       <ActivityCard logo={require("../../../../assets/logos/tether-usdt.png")} amount={"16.05"} status={"Received"} ticker={"USDT"} date={"Wed, 17th Dec 14:26"} />
                       <ActivityCard logo={require("../../../../assets/logos/tether-usdt.png")} amount={"0.0001"} status={"Sent"} ticker={"USDT"} date={"Mon, 1st Dec 18:48"} />
                   </View>
               </View>

               <Divider/>
               <View style={{paddingHorizontal:12}}>
                   <View style={styles.heading}>
                       <Text style={styles.label}>Links</Text>
                   </View>
                   <View style={styles.actionBtnWrapper}>
                       <Pressable style={styles.actionBtn}>
                           <MaterialCommunityIcons name="note-text-outline" size={24} color="black" />
                           <Text style={styles.actionText}>Contracts</Text>
                       </Pressable>

                       <Pressable style={styles.actionBtn}>
                           <MaterialCommunityIcons name="link-variant" size={24} color="black" />
                           <Text style={styles.actionText}>Website</Text>
                       </Pressable>
                   </View>
                   <Text style={styles.info}>We use publicly available data from the blockchain, as well as data precured by walllet and related resources</Text>
               </View>
           </ScrollView>
           <Search/>
       </SafeAreaView>
    )
}
    export default Page
        const styles = StyleSheet.create({
            container:{
                flex:1,
                backgroundColor:"#fff"
            },
            sectionOne:{
              paddingHorizontal:12
            },
            top:{
                flexDirection:"row",
                justifyContent:"space-between",
                paddingVertical:10,
                marginVertical:15
            },
            name: {
                fontSize: 30
            },
            detail:{
              flexDirection:"row",
              alignItems:"center",
              justifyContent:"space-between",
            },
            availableAmount:{
                fontSize:45,
                fontFamily:"Oswald_700Bold"
            },
            changesWrapper:{
                flexDirection:"row",
                alignItems:"center",
                gap:5
            },
            changes:{
                fontSize:16,
                color:"grey"
            },
            balances:{
                gap:10
            },
            heading:{
                flexDirection:"row",
                justifyContent:"space-between",
                alignItems:"center",
            },
            label:{
                fontFamily:"Oswald_600SemiBold",
                fontSize:18
            },
            viewAll:{
                fontFamily:"Ubuntu_700Bold",
                color:"blue",
                fontSize:16
            },
            balanceSection:{
              marginTop:25
            },
            balanceList:{
                marginTop:10,
                gap:15
            },
            activityList:{
                gap:10,
            },
            actionBtnWrapper:{
                flexDirection:"row",
                gap:20,
                marginTop:15,
            },
            actionBtn:{
                flexDirection:"row",
                alignItems:"center",
                gap:5,
                padding: 5,
                borderRadius:5,
                backgroundColor:"#c1dbed",
            },
            actionText:{
                fontWeight:"700",
                fontSize:16
            },
            info:{
                fontSize:16,
                color:"grey",
                lineHeight: 20,
                marginTop:10
            }
        })

