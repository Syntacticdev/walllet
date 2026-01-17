import {Pressable, ScrollView, StyleSheet, Text, TextInput, View} from 'react-native'
import React, {useState} from 'react'
import {SafeAreaView} from "react-native-safe-area-context";
import {Feather} from "@expo/vector-icons";
import ActivityCard, {Status} from "@/components/ActivityCard";

const Activity = () => {
    const [searchFocused, setSearchFocused] = useState(false);
    const [trend, setTrend] = useState<"up" | "down">("down");

    const randomStatus = ():Status=>{
        const status = ["Received", "Send", "Swap"]
       return status[Math.floor(Math.random() * status.length)];
    }

    const randomAmount = () => {
        return Math.floor(Math.random() * 100).toString()
    }

    // Returns a random date string like: "Wed, 17th Dec 14:26"
    function randomDateString({ start, end } = {}) {
        // Defaults: from 1 year ago to now
        const now = new Date();
        const defaultStart = new Date(now.getTime() - 365 * 24 * 60 * 60 * 1000);
        const s = start instanceof Date ? start : defaultStart;
        const e = end instanceof Date ? end : now;

        // Get random timestamp in [s, e]
        const ts = s.getTime() + Math.random() * (e.getTime() - s.getTime());
        const d = new Date(ts);

        const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
        const months = [
            "Jan", "Feb", "Mar", "Apr", "May", "Jun",
            "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
        ];

        const dayNum = d.getDate();
        const daySuffix = ordinalSuffix(dayNum);
        const dow = days[d.getDay()];
        const mon = months[d.getMonth()];
        const hh = String(d.getHours()).padStart(2, "0");
        const mm = String(d.getMinutes()).padStart(2, "0");

        return `${dow}, ${dayNum}${daySuffix} ${mon} ${hh}:${mm}`;
    }

    function ordinalSuffix(n) {
        const j = n % 10, k = n % 100;
        if (j === 1 && k !== 11) return "st";
        if (j === 2 && k !== 12) return "nd";
        if (j === 3 && k !== 13) return "rd";
        return "th";
    }
    return (
        <SafeAreaView edges={["top"]} style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={styles.searchBox}>
                    <Feather name="search" size={24} color="grey" />
                    <TextInput style={styles.searchInput} placeholder={"Activity"}
                               autoFocus={false}
                               onFocus={() => setSearchFocused(true)}
                               onBlur={() => setSearchFocused(false)}/>
                    {searchFocused && <Pressable onPress={()=>setSearchFocused(false)}>
                        <Text style={styles.closeText}>Close</Text>
                    </Pressable>}
                </View>

                <View>
                    {Array.from({length: 10}).map((_, i) => (
                        <ActivityCard key={i} logo={require("../../../assets/logos/tether-usdt.png")} amount={randomAmount()} status={"Received"}  ticker={"USDT"} date={randomDateString()} />
                    ))}

                </View>
            </ScrollView>

        </SafeAreaView>
    )
}
export default Activity
const styles = StyleSheet.create({
    container:{
        flex:1,
        paddingHorizontal:15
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
})
