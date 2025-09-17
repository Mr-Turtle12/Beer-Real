import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { COLORS, RADII, TYPO } from "../ui";


export default function BeerGlass({ fillPercent = 0, milestone, current }) {
const anim = useRef(new Animated.Value(0)).current;


useEffect(() => {
Animated.spring(anim, {
toValue: Math.max(0, Math.min(100, fillPercent)) / 100,
useNativeDriver: false,
bounciness: 8,
}).start();
}, [fillPercent]);


const heightInterpolate = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 76] });


return (
<View style={styles.wrapper}>
<View style={styles.circle}>
<Animated.View style={[styles.beer, { height: heightInterpolate }]} />
<View style={styles.foam} />
<Text style={styles.countText}>{current}/{milestone}</Text>
</View>
<Text style={styles.caption}>Milestone progress</Text>
</View>
);
}


const SIZE = 90;


const styles = StyleSheet.create({
wrapper: { alignItems: "center" },
circle: {
width: SIZE,
height: SIZE,
borderRadius: SIZE / 2,
borderWidth: 2,
borderColor: COLORS.primary,
overflow: "hidden",
alignItems: "center",
justifyContent: "flex-end",
backgroundColor: "#111623",
},
beer: { width: "100%", backgroundColor: COLORS.primary },
foam: {
position: "absolute",
top: 8,
width: SIZE - 24,
height: 10,
borderRadius: RADII.pill,
backgroundColor: "#fff",
opacity: 0.9,
},
countText: { position: "absolute", color: "#fff", fontWeight: "800", fontSize: 14 },
caption: { marginTop: 8, color: "#cfcfcf", ...TYPO.caption },
});