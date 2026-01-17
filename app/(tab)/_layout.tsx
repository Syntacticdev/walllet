import { Tabs } from "expo-router";
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

const RootLayout = () => {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarShowLabel: false }}>
      <Tabs.Screen
        name="home"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <>
              {focused ? (
                <View
                  style={{
                    width: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ fontWeight: "600" }}>Home</Text>
                  <View
                    style={{
                      width: "60%",
                      height: 3,
                      borderRadius: 10,
                      backgroundColor: "black",
                    }}
                  ></View>
                </View>
              ) : (
                <Image
                  source={require("../../assets/icons/house.png")}
                  style={{ width: 25, height: 25 }}
                />
              )}
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="activity"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <>
              {focused ? (
                <View
                  style={{
                    width: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ fontWeight: "600" }}>Activity</Text>
                  <View
                    style={{
                      width: "60%",
                      height: 3,
                      borderRadius: 10,
                      backgroundColor: "black",
                    }}
                  ></View>
                </View>
              ) : (
                <Image
                  source={require("../../assets/icons/activity.png")}
                  style={{ width: 25, height: 25 }}
                />
              )}
            </>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarIcon: ({ focused, color, size }) => (
            <>
              {focused ? (
                <View
                  style={{
                    width: 50,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ fontWeight: "600" }}>Profile</Text>
                  <View
                    style={{
                      width: "60%",
                      height: 3,
                      borderRadius: 10,
                      backgroundColor: "black",
                    }}
                  ></View>
                </View>
              ) : (
                <Image
                  source={require("../../assets/icons/user.png")}
                  style={{ width: 25, height: 25 }}
                />
              )}
            </>
          ),
        }}
      />
    </Tabs>
  );
};
export default RootLayout;
const styles = StyleSheet.create({});
