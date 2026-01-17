import NavHeader from "@/components/NavHeader";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import * as Clipboard from "expo-clipboard";
import { router, useLocalSearchParams } from "expo-router";
import React, { useLayoutEffect } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SendTo = () => {
  const navigation = useNavigation();
  const [receiverAddress, setReceiverAddress] = React.useState<string>("");
  const { address } = useLocalSearchParams();

  useLayoutEffect(() => {
    if (address) {
      if (typeof address === "string") {
        setReceiverAddress(address);
      }
    }
  }, [address, navigation]);

  const addressIsEmpty = receiverAddress?.trim().length <= 0;

  const fetchCopiedText = async () => {
    const text = await Clipboard.getStringAsync();
    setReceiverAddress(text);
  };

  const clearAddress = async () => {
    setReceiverAddress("");
  };
  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <NavHeader />
        <View style={styles.body}>
          <Text style={styles.label}>Receiver Address</Text>

          <TextInput
            multiline
            value={receiverAddress}
            onChangeText={setReceiverAddress}
            placeholder={"Enter an address"}
            style={styles.textInput}
          />

          {addressIsEmpty ? (
            <View style={styles.action}>
              <Pressable
                onPress={() =>
                  router.dismissTo({
                    pathname: "/(modal)/scan",
                    params: { from: "sendto" },
                  })
                }
                style={styles.btn}
              >
                <MaterialCommunityIcons
                  name="qrcode-scan"
                  size={24}
                  color="black"
                />
              </Pressable>
              <Pressable
                onPress={fetchCopiedText}
                style={[
                  styles.btn,
                  { flexDirection: "row", alignItems: "center", gap: 10 },
                ]}
              >
                <MaterialCommunityIcons
                  name="content-paste"
                  size={24}
                  color="black"
                />
                <Text style={{ fontWeight: "600", fontSize: 16 }}>Paste</Text>
              </Pressable>
            </View>
          ) : undefined}
        </View>
        <View style={styles.foot}>
          <Pressable onPress={clearAddress} style={[styles.btn]}>
            <MaterialCommunityIcons
              name="eraser-variant"
              size={24}
              color={addressIsEmpty ? "#fff" : "darkblue"}
            />
          </Pressable>
          <Pressable
            style={[
              styles.btn,
              {
                flex: 1,
                backgroundColor: addressIsEmpty ? "#cdd2f6" : "darkblue",
              },
            ]}
          >
            <Text style={{ fontWeight: "600", fontSize: 16, color: "#ffd" }}>
              Continue
            </Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default SendTo;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
  },
  label: {
    fontSize: 25,
    fontWeight: "bold",
  },
  body: {
    flex: 1,
  },
  textInput: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 20,
    paddingHorizontal: 10,
  },
  action: {
    flexDirection: "row",
    gap: 10,
    alignItems: "flex-end",
    justifyContent: "flex-end",
  },
  btn: {
    backgroundColor: "#cdd2f6",
    padding: 14,
    borderRadius: 15,
    alignItems: "center",
  },
  foot: {
    flexDirection: "row",
    alignItems: "center",
    gap: 15,
    marginBottom: 15,
  },
});
