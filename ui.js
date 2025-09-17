// ui.js
import { StyleSheet } from "react-native";
import { COLORS, RADII, SPACING, TYPO, ELEVATION } from "./theme";


export const UI = StyleSheet.create({
screen: { flex: 1, backgroundColor: COLORS.bg },
container: { paddingHorizontal: SPACING.md },
card: {
backgroundColor: COLORS.surface,
borderRadius: RADII.lg,
borderWidth: 1,
borderColor: COLORS.line,
overflow: "hidden",
...ELEVATION.card,
},
text: { color: COLORS.text },
subtext: { color: COLORS.subtext },
chip: {
paddingHorizontal: 10,
paddingVertical: 6,
borderRadius: RADII.pill,
backgroundColor: COLORS.overlay,
borderWidth: 1,
borderColor: COLORS.line,
},
});


export { COLORS, RADII, SPACING, TYPO };