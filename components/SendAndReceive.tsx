import React from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const SendAndReceive = () => {
  return (
    <View style={styles.actionBox}>
      <Pressable style={[styles.actionBtn]}>
        <Image
          source={require("../assets/icons/up-right-arrow.png")}
          style={{ width: 20, height: 20 }}
        />
        <Text style={styles.actionText}>Send</Text>
      </Pressable>
      <Pressable
        style={[
          styles.actionBtn,
          {
            backgroundColor: "darkblue",
          },
        ]}
      >
        <Image
          source={require("../assets/icons/down-left-arrow.png")}
          style={{ width: 20, height: 20, tintColor: "#fff" }}
        />
        <Text style={[styles.actionText, { color: "#fff" }]}>Receive</Text>
      </Pressable>

      <Pressable
        style={[
          styles.swap,
          {
            backgroundColor: "lightblue",
            borderRadius: 100,
          },
        ]}
      >
        <Image
          source={require("../assets/icons/up-down.png")}
          style={{ width: 18, height: 18 }}
        />
      </Pressable>
    </View>
  );
};
export default SendAndReceive;

const styles = StyleSheet.create({
  actionBox: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 30,
    marginBottom: 10,
    gap: 10,
    width: "100%",
    paddingHorizontal: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 10,
    backgroundColor: "#92c4e6",
    borderRadius: 20,
    // width: "fit-content",
    gap: 10,
  },

  swap: {
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    backgroundColor: "#92c4e6",
    borderRadius: 40,
    // width: "fit-content",
    gap: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: "700",
  },
});
