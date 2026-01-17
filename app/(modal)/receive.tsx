import {Image, Pressable, StyleSheet, Text, TextInput, View} from 'react-native'
import React, {useCallback, useMemo, useRef, useState} from 'react';
import {Feather, MaterialCommunityIcons} from "@expo/vector-icons";
import {router} from "expo-router";
import {SafeAreaView} from "react-native-safe-area-context";
import AssetCard from "@/components/AssetCard";
import {
    BottomSheetModal,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import SheetCard from "@/components/SheetCard";
const Receive = () => {
    const [searchFocused, setSearchFocused] = useState(false);
    const snapPoints = useMemo(() => ["40%","60"], []);
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);

    const handleSheetChanges = useCallback((index: number) => {
        console.log('handleSheetChanges', index);
    }, []);

    const handlePresentModalPress = useCallback(() => {
        bottomSheetModalRef.current?.present();
    }, []);

    const handleNetworkSelect = () => {
        router.push("/(modal)/receiver_qr_code")
        bottomSheetModalRef.current?.close();
    }
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.top}>
                <MaterialCommunityIcons onPress={()=>router.dismissAll()} name="window-close" size={24} color="black" />
                <Image source={require("@/assets/icons/bubble-chat.png")} style={{width:26, height:26}}/>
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

            <View style={styles.topDetail}>
                <Text style={styles.label}>Receive Crypto</Text>
                <Text style={styles.subLabel}>Choose the asset you'd like to get</Text>
            </View>

            <View style={styles.assets}>
                <Pressable onPress={handlePresentModalPress}>
                    <AssetCard
                        logo={require("../../assets/logos/bnb.png")}
                        ticker={"BNB"}
                        price={"853.08"}
                        availableAmountInDollar={"0"}
                        availableAmountInTicker={"0.000001"}
                        change={"-0.48%"}
                    />
                </Pressable>
                <AssetCard
                    logo={require("../../assets/logos/tether-usdt.png")}
                    ticker={"USDT"}
                    price={"1"}
                    availableAmountInDollar={"0"}
                    availableAmountInTicker={"0.0001"}
                    change={"-0.06%"}
                />
            </View>
            <BottomSheetModal
                // handleComponent={()=>(
                //     <Text>Handle Here!</Text>
                // )}
                snapPoints={snapPoints}
                index={0}
                enablePanDownToClose={true}
                enableDynamicSizing={false}
                ref={bottomSheetModalRef}
                onChange={handleSheetChanges}
            >
                <BottomSheetView  style={styles.contentContainer}>
                    {/*<Pressable onPress={()=>router.push("/(modal)/receiver_qr_code")}>*/}
                    {/*   */}
                    {/*</Pressable>*/}
                    <View style={styles.sheetHead}>
                        <Text style={styles.sheetLabel}>Select Network for BNB</Text>
                        <Text style={styles.sheetSubLabel}>Choose the network you want to get your BNB</Text>
                    </View>
                    <Pressable onPress={handleNetworkSelect}>
                        <SheetCard logo={require("@/assets/logos/bnb.png")}
                                   ticker={"BNB"}
                                   availableAmountInDollar={"0"}
                                   availableAmountInTicker={"0.000001"}
                        />
                    </Pressable>
                </BottomSheetView>
            </BottomSheetModal>
        </SafeAreaView>
    )
}
export default Receive
const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal:10
    },
    top:{
        flexDirection:"row",
        justifyContent:"space-between",
        paddingVertical:10,
        marginVertical:15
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
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal:10
    },
    sheetHead:{
        gap:5,
        marginVertical:10
    },
    sheetLabel:{
        fontWeight:"700"
    },
    sheetSubLabel:{
        fontSize:14,
        color:"grey"
    }
})
