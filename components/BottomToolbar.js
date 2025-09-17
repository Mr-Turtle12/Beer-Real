import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";
import { COLORS, RADII } from "../ui";
import { Ionicons } from "@expo/vector-icons";


export default function BottomToolbar({ onCenterPress }) {
return (
<View pointerEvents="box-none" style={styles.wrap}>
<View style={styles.bar}>
<TouchableOpacity style={styles.icon}><Ionicons name="home-outline" size={22} /></TouchableOpacity>
<TouchableOpacity style={styles.icon}><Ionicons name="search-outline" size={22} /></TouchableOpacity>
<View style={{ width: 64 }} />
<TouchableOpacity style={styles.icon}><Ionicons name="trophy-outline" size={22} /></TouchableOpacity>
<TouchableOpacity style={styles.icon}><Ionicons name="person-outline" size={22} /></TouchableOpacity>
</View>


<TouchableOpacity style={styles.fab} onPress={onCenterPress} activeOpacity={0.9}>
<Ionicons name="camera" size={26} />
</TouchableOpacity>
</View>
);
}


const BAR_H = 64;


const styles = StyleSheet.create({
wrap: { position: "absolute", left: 0, right: 0, bottom: 0, alignItems: "center" },
bar: {
position: "absolute",
left: 16,
right: 16,
bottom: 16,
height: BAR_H,
borderRadius: RADII.lg,
borderWidth: 1,
borderColor: "#353C4D",
backgroundColor: "#111623", // solid, more opaque
flexDirection: "row",
alignItems: "center",
justifyContent: "space-around",
},
icon: { padding: 12, borderRadius: 12 },
fab: {
width: 64,
height: 64,
borderRadius: 32,
alignItems: "center",
justifyContent: "center",
backgroundColor: COLORS.primary,
position: "absolute",
bottom: 32,
shadowColor: "#000",
shadowOpacity: 0.3,
shadowRadius: 12,
shadowOffset: { width: 0, height: 8 },
},
});