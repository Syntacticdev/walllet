import {
  AntDesign,
  Feather,
  FontAwesome5,
  Ionicons,
  MaterialCommunityIcons,
  MaterialIcons,
} from "@expo/vector-icons";
import * as WebBrowser from "expo-web-browser";
import React, { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Profile = () => {
  const [notificationEnabled, setNotificationEnabled] = useState(false);

  const visitPage = async () => {
    let result = await WebBrowser.openBrowserAsync("https://expo.dev");
  };
  return (
    <SafeAreaView edges={["top"]} style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.content}>
          <Pressable style={[styles.card, styles.withShadow, { marginTop: 10 }]}>
            <Image
              source={require("../../../assets/icons/google-key.png")}
              style={styles.imageIcon}
            />
            <View style={styles.cardBody}>
              <View style={styles.labelWrapper}>
                <Text style={styles.label}>Backed up</Text>
                <MaterialIcons name="verified" size={24} color="green" />
              </View>
              <Text style={styles.subText}>Google Password Manager</Text>
            </View>
            <MaterialIcons name="arrow-forward-ios" size={24} color="black" />
          </Pressable>

          <View style={[styles.box, { marginTop: 10, gap: 10 }]}>
            <Pressable style={[styles.card]}>
              <View style={styles.iconBox}>
                <MaterialIcons
                  name="notifications-none"
                  size={24}
                  color="black"
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>Notifications</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Transactions & security notification
                </Text>
              </View>
              <Switch
                onValueChange={() => setNotificationEnabled((prev) => !prev)}
                value={notificationEnabled}
                thumbColor={"white"}
                trackColor={{ false: "brown", true: "green" }}
              />
            </Pressable>
            <Pressable style={[styles.card]}>
              <View style={styles.iconBox}>
                <MaterialCommunityIcons
                  name="theme-light-dark"
                  size={24}
                  color="black"
                />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>Appearance</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Change app theme
                </Text>
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="black" />
            </Pressable>
            <Pressable style={[styles.card]}>
              <Image
                source={require("../../../assets/icons/collaborate.png")}
                style={styles.imageIcon}
              />

              <View style={styles.cardBody}>
                <Text style={styles.label}>Referral</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Invite friends to walllet and paid
                </Text>
              </View>
              <MaterialIcons name="arrow-forward-ios" size={24} color="black" />
            </Pressable>
          </View>

          <View style={[styles.box, { marginTop: 10, gap: 10 }]}>
            <Pressable onPress={visitPage} style={[styles.card]}>
              <View style={styles.iconBox}>
                <Ionicons name="help-circle-outline" size={24} color="black" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>Help</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Help center & support
                </Text>
              </View>
              <Feather name="external-link" size={24} color="black" />
            </Pressable>

            <Pressable style={[styles.card]}>
              <View style={styles.iconBox}>
                <MaterialIcons name="privacy-tip" size={24} color="black" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>Legal</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Privacy policy, terms of service
                </Text>
              </View>
              <Feather name="external-link" size={24} color="black" />
            </Pressable>

            <Pressable onPress={visitPage} style={[styles.card]}>
              <View style={styles.iconBox}>
                <AntDesign name="x" size={24} color="black" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>X</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Follow us on X (Twitter)
                </Text>
              </View>
              <Feather name="external-link" size={24} color="black" />
            </Pressable>

            <Pressable style={[styles.card]}>
              <View style={styles.iconBox}>
                <FontAwesome5 name="telegram-plane" size={24} color="black" />
              </View>
              <View style={styles.cardBody}>
                <Text style={styles.label}>Telegram</Text>
                <Text numberOfLines={1} style={styles.subText}>
                  Join us on Telegram
                </Text>
              </View>
              <Feather name="external-link" size={24} color="black" />
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
export default Profile;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 10,
    marginBottom: 10,
  },
  content: {
    gap: 10,
  },
  box: {
    borderRadius: 10,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 15,
    paddingHorizontal: 20,
    backgroundColor: "#fff",
  },
  withShadow: {
    borderRadius: 10,
    shadowColor: "#000",
    shadowOffset: {
      width: 2,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 2,
  },
  iconBox: {
    backgroundColor: "#e6e1e1",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 50,
    width: 40,
    height: 40,
  },
  imageIcon: {
    width: 40,
    height: 40,
    padding: 15,
  },
  cardBody: {
    flex: 1,
    marginHorizontal: 10,
  },
  labelWrapper: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
  },
  subText: {
    fontSize: 14,
    color: "grey",
  },
});
