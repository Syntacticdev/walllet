import {Image, StyleSheet, Text, View} from 'react-native'
import {MaterialCommunityIcons} from "@expo/vector-icons";
import {router} from "expo-router";

const NavHeader = () => {
    return (
        <View style={styles.top}>
            <MaterialCommunityIcons onPress={()=>router.dismissAll()} name="window-close" size={24} color="black" />
            <Image source={require("@/assets/icons/bubble-chat.png")} style={{width:26, height:26}}/>
        </View>
    )
}
export default NavHeader
const styles = StyleSheet.create({
    top:{
        flexDirection:"row",
        justifyContent:"space-between",
        paddingVertical:10,
        marginVertical:15
    },
})
