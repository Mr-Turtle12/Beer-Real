import React from "react";
import { View, Image, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { UI, COLORS, RADII, SPACING, TYPO } from "../ui";
import { Ionicons, Feather } from "@expo/vector-icons";

function BeerCard({ item }) {
return (
<View style={[UI.card, styles.card]}>
<Image source={{ uri: item.uri }} style={styles.image} />
<LinearGradient colors={["transparent", COLORS.overlay]} style={styles.gradTop} />
<LinearGradient colors={["transparent", "rgba(0,0,0,0.65)"]} style={styles.gradBottom} />


{/* top row */}
<View style={styles.topRow}>
<View style={styles.userRow}>
<Image source={{ uri: item.avatar }} style={styles.avatar} />
<Text style={styles.username}>{item.username}</Text>
</View>
<View style={styles.chipRow}>
<View style={UI.chip}><Text style={styles.chipText}>{item.type}</Text></View>
</View>
</View>


{/* bottom row */}
<View style={styles.bottomRow}>
<View style={styles.countBadge}>
<Text style={styles.countText}>{item.number} 🍺</Text>
</View>
<View style={styles.actions}>
<TouchableOpacity style={styles.iconBtn}><Ionicons name="heart-outline" size={22} /></TouchableOpacity>
<TouchableOpacity style={styles.iconBtn}><Ionicons name="chatbubble-outline" size={22} /></TouchableOpacity>
<TouchableOpacity style={styles.iconBtn}><Feather name="send" size={22} /></TouchableOpacity>
</View>
</View>
</View>
);
}


export default function BeerFeed({ beerPhotos }) {
return (
<FlatList
data={beerPhotos}
keyExtractor={(it) => it.id}
renderItem={({ item }) => <BeerCard item={item} />}
contentContainerStyle={{ paddingHorizontal: SPACING.md, paddingBottom: 24 }}
showsVerticalScrollIndicator={false}
/>
);
}



const CARD_HEIGHT = 420;


const styles = StyleSheet.create({
card: {
height: CARD_HEIGHT,
marginBottom: SPACING.lg,
},
image: { width: "100%", height: "100%" },
gradTop: { position: "absolute", top: 0, left: 0, right: 0, height: 140 },
gradBottom: { position: "absolute", bottom: 0, left: 0, right: 0, height: 180 },


topRow: {
position: "absolute",
top: SPACING.md,
left: SPACING.md,
right: SPACING.md,
flexDirection: "row",
alignItems: "center",
justifyContent: "space-between",
},
userRow: { flexDirection: "row", alignItems: "center", gap: 10 },
avatar: { width: 36, height: 36, borderRadius: 18, borderWidth: 1, borderColor: COLORS.line },
username: { ...TYPO.title, color: COLORS.text },
chipRow: {},
chipText: { ...TYPO.caption, color: COLORS.text },


bottomRow: {
position: "absolute",
bottom: SPACING.md,
left: SPACING.md,
right: SPACING.md,
flexDirection: "row",
alignItems: "center",
justifyContent: "space-between",
},
countBadge: {
backgroundColor: COLORS.surfaceAlt,
paddingHorizontal: 12,
paddingVertical: 8,
borderRadius: RADII.pill,
borderWidth: 1,
borderColor: COLORS.line,
},
countText: { ...TYPO.body, color: COLORS.text, fontWeight: "700" },
actions: { flexDirection: "row", gap: 14 },
iconBtn: { backgroundColor: COLORS.overlay, padding: 8, borderRadius: RADII.pill, borderWidth: 1, borderColor: COLORS.line },
});