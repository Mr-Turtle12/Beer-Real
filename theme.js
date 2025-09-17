// theme.js
export const COLORS = {
bg: "#0B0E14", // deep slate background
surface: "#131824", // primary surfaces
surfaceAlt: "#181E2C",
text: "#F1F3F5",
subtext: "#A7B0BE",
primary: "#FFC447", // warmer amber, slightly softer
primaryDim: "#B88D2A",
accent: "#5BD5B0", // mint accent (sparingly)
line: "#2A3142",
overlay: "rgba(0,0,0,0.45)",
};


export const RADII = { sm: 10, md: 16, lg: 24, pill: 999 };
export const SPACING = { xs: 6, sm: 10, md: 16, lg: 20, xl: 28 };
export const TYPO = {
h1: { fontSize: 30, fontWeight: "800", letterSpacing: 0.2 },
h2: { fontSize: 22, fontWeight: "700" },
title: { fontSize: 16, fontWeight: "700" },
body: { fontSize: 15, fontWeight: "600" },
caption: { fontSize: 12, fontWeight: "600" },
};


export const ELEVATION = {
card: {
shadowColor: "#000",
shadowOpacity: 0.25,
shadowRadius: 12,
shadowOffset: { width: 0, height: 8 },
elevation: 6,
},
};