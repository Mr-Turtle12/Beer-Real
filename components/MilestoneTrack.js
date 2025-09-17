import React, { useEffect, useRef, useMemo } from "react";
import { View, Text, StyleSheet, Animated } from "react-native";
import { COLORS, RADII, TYPO, SPACING } from "../ui";
// closer to the next checkpoint. When you hit a checkpoint (10, 100, 1k, 10k, ...),
// it resets for the following tier.


function nextCheckpoint(total) {
if (total < 10) return 10;
if (total < 100) return 100;
if (total < 1000) return 1000;
if (total < 10000) return 10000;
return Math.pow(10, Math.ceil(Math.log10(total + 1)));
}


export default function MilestoneTrack({ total = 0 }) {
const target = nextCheckpoint(total);
const toward = (total % target) / target; // 0 → 1 progress toward checkpoint
const drain = 1 - Math.min(1, Math.max(0, toward));


const anim = useRef(new Animated.Value(drain)).current;
useEffect(() => {
Animated.timing(anim, { toValue: drain, duration: 500, useNativeDriver: false }).start();
}, [drain]);


const scaleX = anim.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
const checkpoints = useMemo(() => [10, 100, 1000, 10000], []);


return (
<View style={styles.wrap}>
<Text style={styles.total}>{total}</Text>
<Text style={styles.sub}>beers logged • next checkpoint {target.toLocaleString()}</Text>


<View style={styles.rail}>
{/* draining beer overlay */}
<Animated.View style={[styles.beerFill, { transform: [{ scaleX }] }]} />
{/* faint ticks (visual placeholders) */}
{checkpoints.map((c, i) => (
<View key={c} style={[styles.tick, { left: `${(i+1) * 20}%` }]} />
))}
</View>


<View style={styles.legend}>
{checkpoints.slice(0, 3).map((c) => (
<View key={c} style={styles.legendItem}>
<View style={styles.dot} />
<Text style={styles.legendText}>{c >= 1000 ? `${c/1000}k` : c}</Text>
</View>
))}
<View style={styles.legendItem}><View style={styles.dot} /><Text style={styles.legendText}>…</Text></View>
</View>
</View>
);
}


const styles = StyleSheet.create({
wrap: { alignItems: "center", paddingVertical: SPACING.md },
total: { ...TYPO.h1, color: COLORS.text },
sub: { marginTop: 4, color: COLORS.subtext, ...TYPO.caption },
rail: {
marginTop: SPACING.md,
width: "88%",
height: 18,
borderRadius: RADII.pill,
backgroundColor: COLORS.surfaceAlt,
borderWidth: 1,
borderColor: COLORS.line,
overflow: "hidden",
},
beerFill: { ...StyleSheet.absoluteFillObject, backgroundColor: COLORS.primary, transformOrigin: "left" },
tick: { position: "absolute", top: 0, bottom: 0, width: 2, backgroundColor: "rgba(255,255,255,0.08)" },
legend: { flexDirection: "row", gap: 14, marginTop: 10 },
legendItem: { flexDirection: "row", alignItems: "center", gap: 6 },
dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.subtext },
legendText: { color: COLORS.subtext, ...TYPO.caption },
});