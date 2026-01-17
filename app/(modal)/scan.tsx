import { CameraView,useCameraPermissions } from 'expo-camera';
import { StyleSheet, Text, TouchableOpacity, View,} from 'react-native';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import {AntDesign} from "@expo/vector-icons";

export default function Scan() {
    const [permission, requestPermission] = useCameraPermissions();

    const { from } = useLocalSearchParams()

    if (!permission) {
        return <View />;
    }

    if (!permission.granted) {
        // Camera permissions are not granted yet.
        return (
            <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
                <Stack.Screen options={{
                    title: "Scan QR",
                    headerStyle: {
                        backgroundColor: "#1f2937",
                    },
                    headerTintColor: "#fff"
                }} />
                <AntDesign name="scan" size={54} color="black" />

                <View style={styles.permissionInfoBox}>
                    <Text style={styles.permissionLabel}>Allow your camera</Text>
                    <Text style={styles.message}>We need your permission to use the QR Code scanner </Text>
                </View>

                <View style={styles.permissionActionBox}>
                    <TouchableOpacity style={{ width: 200, padding:10, borderRadius: 15, backgroundColor:"#9870ac", }} onPress={requestPermission} className="bg-gray-800">
                        <Text style={{ fontSize: 16,color:"#fff", textAlign:"center" }}>Allow access</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={{ width: "100%", paddingVertical: 10,paddingHorizontal:10, borderRadius: 20, }} onPress={()=>router.dismiss()} className="bg-gray-800">
                        <Text style={{ fontSize: 16 }}>Not now</Text>
                    </TouchableOpacity>
                </View>
            </View>
        );
    }

    const doneScanning = (data:any) => {
        if (from == "sendto") {
            router.dismissTo({ pathname: "/(modal)/sendto", params: { address: data } })
        }
    }

    return (
        <View style={styles.container}>
            <Stack.Screen options={{
                title: "Scan QR",
                headerStyle: {
                    backgroundColor: "#1f2937",
                },
                headerTintColor: "#fff"
            }} />
            <CameraView
                collapsable={true}

                mirror={true}
                onBarcodeScanned={(result) => doneScanning(result.data)}
                style={styles.camera}
                facing={"back"}
            >
                <View style={styles.overlayContainer}>
                    <View style={styles.overlay}>
                        <View style={styles.overlayTop}>
                            <Text style={styles.text}>Scan Address</Text>
                            <Text style={styles.subText}>Scan a wallet address QR code</Text>
                        </View>
                    </View>

                    <View style={styles.centerRow}>
                        <View style={styles.overlay} />
                        <View style={styles.scanWindow}>
                            <View style={styles.cornerTL} />
                            <View style={styles.cornerTR} />
                            <View style={styles.cornerBL} />
                            <View style={styles.cornerBR} />
                        </View>
                        <View style={styles.overlay} />
                    </View>

                    <View style={styles.overlay}/>
                </View>
            </CameraView>
        </View>
    );
}

const WINDOW_SIZE = 200;
const BORDER_WIDTH = 3;
const CORNER_SIZE = 20;

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    permissionLabel:{
      fontSize:20,
      fontWeight:"700"
    },
    permissionActionBox:{
      marginTop:30,
        gap:10,
        justifyContent:"center",
        alignItems:"center"
    },
    permissionInfoBox:{
     marginTop:30,
        alignItems:"center",
        gap:5
    },
    message: {
        textAlign: 'center',
        paddingBottom: 10,
    },
    camera: {
        flex: 1,
        borderRadius:10
    },

    overlayContainer: {
        flex: 1,
    },
    centerRow: {
        flexDirection: 'row',
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.6)',
    },
    overlayTop: {
        flex: 1,
        justifyContent:"flex-end",
        paddingBottom:30
    },
    scanWindow: {
        width: WINDOW_SIZE,
        height: WINDOW_SIZE,
    },
    text: {
        color: '#fff',
        textAlign: 'center',
        paddingTop: 20,
        fontSize: 16,
        fontFamily:"Unbounded_500Medium"
    },
    subText: {
        color: '#fff',
        textAlign: 'center',
        fontSize: 16,
    },
    cornerTL: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        borderLeftWidth: BORDER_WIDTH,
        borderTopWidth: BORDER_WIDTH,
        borderColor: '#fff',
    },
    cornerTR: {
        position: 'absolute',
        top: 0,
        right: 0,
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        borderRightWidth: BORDER_WIDTH,
        borderTopWidth: BORDER_WIDTH,
        borderColor: '#fff',
    },
    cornerBL: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        borderLeftWidth: BORDER_WIDTH,
        borderBottomWidth: BORDER_WIDTH,
        borderColor: '#fff',
    },
    cornerBR: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: CORNER_SIZE,
        height: CORNER_SIZE,
        borderRightWidth: BORDER_WIDTH,
        borderBottomWidth: BORDER_WIDTH,
        borderColor: '#fff',
    },
});
