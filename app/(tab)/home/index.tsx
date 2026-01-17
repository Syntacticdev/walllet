import {Image, Pressable, StyleSheet, Text, TextInput, View} from 'react-native'
import React, {useState} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {Feather, FontAwesome5, MaterialCommunityIcons} from "@expo/vector-icons";
import AssetCard from "@/components/AssetCard";
import {router} from "expo-router";

const Home = () => {
    const [searchFocused, setSearchFocused] = useState(false);
    const [trend, setTrend] = useState<"up" | "down">("down");


    return (
        <SafeAreaView style={styles.container}>
           <View style={styles.top}>
               <Pressable onPress={()=>router.push("/(modal)/scan")}>
                   <MaterialCommunityIcons name="qrcode-scan" size={26} color="black" />
               </Pressable>
               <Image source={require("../../../assets/icons/bubble-chat.png")} style={{width:26, height:26}}/>
           </View>

            <View style={styles.searchBox}>
                <Feather name="search" size={24} color="grey" />
                <TextInput style={styles.searchInput} placeholder={"Search any asset"}
                           autoFocus={false}
                           onFocus={() => setSearchFocused(true)}
                           onBlur={() => setSearchFocused(false)}/>
                {searchFocused && <Pressable onPress={()=>setSearchFocused(false)}>
                    <Text style={styles.closeText}>Close</Text>
                </Pressable>}
            </View>

            <View>
                <View style={styles.total}>
                    <Text style={styles.amount}>$519</Text>
                    <Text style={styles.cent}>.00</Text>
                </View>
                <View style={styles.trendBox}>
                    {trend == "up" ? <FontAwesome5 name="angle-up" size={24} color="black" /> : <FontAwesome5 name="angle-down" size={24} color="black" />}
                    <View style={styles.trendData}>
                        <Text>$0</Text>
                        <Text>(-93%)</Text>
                        <Text>•</Text>
                        <Text>24h</Text>
                    </View>
                </View>
            </View>

            <View style={styles.actionBox}>
                <Pressable onPress={()=>router.push("/(modal)/send")} style={[styles.actionBtn]}>
                    <Image source={require("../../../assets/icons/up-right-arrow.png")} style={{width:20, height:20}}/>
                    <Text style={styles.actionText}>Send</Text>
                </Pressable>
                <Pressable onPress={()=>router.push("/(modal)/receive")} style={[styles.actionBtn, {
                    backgroundColor: "darkblue"
                }]}>
                    <Image source={require("../../../assets/icons/down-left-arrow.png")} style={{width:20, height:20, tintColor:"#fff"}}/>
                    <Text style={[styles.actionText, {color:"#fff"}]}>Receive</Text>
                </Pressable>

                <Pressable style={[styles.swap, {
                    backgroundColor: "lightblue", borderRadius: 100
                }]}>
                    <Image source={require("../../../assets/icons/up-down.png")} style={{width:18, height:18}}/>
                </Pressable>
            </View>

            <View style={{marginTop:30}}>
                <Text style={styles.label}>Assets</Text>

                <View style={styles.assets}>
                    <Pressable onPress={()=>router.push("/(tab)/home/(ticker)/[ticker]")}>

                <AssetCard
                        logo={require("../../../assets/logos/bnb.png")}
                        ticker={"BNB"}
                        price={"853.08"}
                        availableAmountInDollar={"0"}
                        availableAmountInTicker={"0.000001"}
                        change={"-0.48"}
                    />
                    </Pressable>
                    <AssetCard
                        logo={require("../../../assets/logos/tether-usdt.png")}
                        ticker={"USDT"}
                        price={"1"}
                        availableAmountInDollar={"0"}
                        availableAmountInTicker={"0.0001"}
                        change={"-0.06"}
                    />
                </View>
            </View>
        </SafeAreaView>
    )
}
export default Home
const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal:15
    },
    top:{
        flexDirection:"row",
        justifyContent:"flex-end",
        gap:25
    },
    searchBox:{
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"space-between",
        backgroundColor:"#ede6e6",
        padding:5,
        borderRadius:10,
        marginVertical:15
    },
    searchInput:{
        flex:1,
        paddingHorizontal:10,
        fontSize:16
    },
    closeText:{
        fontWeight: "700",
        color:"blue",
        fontSize:18,
        marginHorizontal:10
    },
    total:{
        flexDirection:"row",
        alignItems:"baseline"
    },
    amount:{
        fontSize: 45,
        fontFamily:"Oswald_700Bold",

    },
    cent:{
        fontSize: 17
    },
    trendBox:{
      flexDirection:"row",
        gap:5,
        alignItems:"center"
    },
    trendData:{
        flexDirection:"row",
        gap:4,
        alignItems:"center",
    },
    actionBox:{
        flexDirection:"row",
        marginTop:30,
        gap:10,
        width:"100%"
    },
    actionBtn:{
        flex:1,
        flexDirection:"row",
        alignItems:"center",
        justifyContent:"center",
        paddingHorizontal:25,
        paddingVertical:10,
        backgroundColor:"#92c4e6",
        borderRadius:40,
        // width: "fit-content",
        gap:10
    },

    swap:{
        alignItems:"center",
        justifyContent:"center",
        padding:18,
        backgroundColor:"#92c4e6",
        borderRadius:40,
        // width: "fit-content",
        gap:10
    },
    actionText:{
        fontSize:14,
        fontWeight:"700"
    },
    label:{
        fontWeight:"700",
        color:"darkblue",
        fontSize:18,
        marginVertical:15
    },
    assets:{
        gap:15
    }
})
