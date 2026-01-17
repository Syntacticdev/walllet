import {StyleSheet, Text, View} from 'react-native'
import React from 'react'
import {Stack} from "expo-router";

const Page = () => {
    return (
        <Stack screenOptions={{headerShown: false}}>
            <Stack.Screen name="send" options={{
                presentation:"modal",
                animationDuration: 1,
                animation:"slide_from_bottom"
            }} />
            <Stack.Screen name="receive" />
        </Stack>
    )
}
export default Page
const styles = StyleSheet.create({})
