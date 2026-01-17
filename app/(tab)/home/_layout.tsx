import React, {useEffect} from 'react'
import {Stack, useSegments} from "expo-router";
import {useNavigation} from "@react-navigation/native";

const Layout = () => {
    const navigation = useNavigation();

    const segments = useSegments()

    useEffect(() => {
        if(segments.length  < 1) return;
        if(segments.length > 2) {
            navigation.setOptions({
                tabBarStyle:{display:"none"}
            })
        } else {
            navigation.setOptions({
                tabBarStyle:{display:"flex"}
            })
        }
        console.log(segments)
    }, [segments]);



    return (
        <Stack screenOptions={{
            headerShown:false
        }}  />
    )
}
export default Layout
