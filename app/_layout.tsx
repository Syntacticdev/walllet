import { Stack } from "expo-router";
import {StatusBar} from "expo-status-bar";
import {Ubuntu_300Light, Ubuntu_400Regular, Ubuntu_500Medium, Ubuntu_700Bold} from "@expo-google-fonts/ubuntu";
import {Unbounded_700Bold, Unbounded_400Regular, Unbounded_600SemiBold, Unbounded_500Medium} from "@expo-google-fonts/unbounded";
import {ShareTech_400Regular} from "@expo-google-fonts/share-tech";
import {Oswald_300Light ,Oswald_700Bold, Oswald_600SemiBold, Oswald_500Medium} from "@expo-google-fonts/oswald";
import {useFonts} from "expo-font";
import {GestureHandlerRootView} from "react-native-gesture-handler";
import {BottomSheetModalProvider} from "@gorhom/bottom-sheet";
import {Toaster} from "sonner-native";

export default function RootLayout() {
    const [fontsLoaded] = useFonts({
        Oswald_300Light,
        Oswald_500Medium,
        Oswald_700Bold,
        Oswald_600SemiBold,
        ShareTech_400Regular,
        Ubuntu_300Light,
        Unbounded_400Regular,
        Unbounded_500Medium,
        Unbounded_600SemiBold,
        Unbounded_700Bold,
        Ubuntu_400Regular,
        Ubuntu_500Medium,
        Ubuntu_700Bold
    });
    if (!fontsLoaded) return null
  return (
     <>
         <GestureHandlerRootView>
         <BottomSheetModalProvider>
         <Stack>
             <Stack.Screen name="(tab)" options={{headerShown:false}} />
             <Stack.Screen name="(modal)" options={{headerShown:false}} />
         </Stack>
         <StatusBar style={"dark"} />
         </BottomSheetModalProvider>
             <Toaster />
         </GestureHandlerRootView>
     </>
  );
}
