import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { UI, COLORS, RADII, SPACING, TYPO } from "../ui";


const TABS = [
{ key: "Global", label: "Global" },
{ key: "Country", label: "Country" },
{ key: "Clan", label: "Clan" },
];


export default function ScopePicker({ scope, setScope }) {
return (
<View style={styles.wrap}>
{TABS.map((t) => {
const active = scope === t.key;
return (
<TouchableOpacity
key={t.key}
onPress={() => setScope(t.key)}
style={[styles.tab, active && styles.tabActive]}
activeOpacity={0.9}
>
<Text style={[styles.tabText, active && styles.tabTextActive]}>
{t.label}
</Text>
</TouchableOpacity>
);
})}
</View>
);
}


const styles = StyleSheet.create({
wrap: {
flexDirection: "row",
backgroundColor: COLORS.surface,
borderRadius: RADII.lg,
borderWidth: 1,
borderColor: COLORS.line,
padding: 6,
},
tab: { flex: 1, paddingVertical: 12, alignItems: "center", borderRadius: RADII.md },
tabActive: { backgroundColor: COLORS.surfaceAlt, borderWidth: 1, borderColor: COLORS.line },
tabText: { ...TYPO.body, color: COLORS.subtext },
tabTextActive: { color: COLORS.text, fontWeight: "800" },
});