import * as Clipboard from 'expo-clipboard';
import React from "react";
import {toast} from "sonner-native";
import {Share} from "react-native";

export const copyToClipboard = async (address:string) => {
    await Clipboard.setStringAsync(address);
    toast.success('Address Copied to Clipboard!', {
        style: { backgroundColor: 'green' },
        duration: 1000,
        invert:true

        // icon: <SimpleLineIcons name="wallet" size={24} color="black" />
    });
};

export const onShare = async (text:string) => {
            await Share.share({message:text, title:"My Address"});
    };

export const fetchCopiedText = async (setCopiedText: React.Dispatch<React.SetStateAction<string>>) => {
    const text = await Clipboard.getStringAsync();
    setCopiedText(text);
}