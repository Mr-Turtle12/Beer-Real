import React, { useState, useMemo } from "react";
import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import BeerFeed from "./BeerFeed";
import MilestoneTrack from "./MilestoneTrack";
import BottomToolbar from "./BottomToolbar";
import ScopePicker from "./ScopePicker";
import { UI, SPACING } from "../ui";


export default function HomeScreen() {
const [totalBeers] = useState(60); // visual example
const [scope, setScope] = useState("Global");


const beerPhotos = useMemo(() => [
{ id: "1", type: "Lager", number: 12, username: "Alice", avatar: "https://i.pravatar.cc/80?img=1", uri: "https://picsum.photos/800/800?random=1" },
{ id: "2", type: "IPA", number: 7, username: "Bob", avatar: "https://i.pravatar.cc/80?img=2", uri: "https://picsum.photos/800/800?random=2" },
], []);


return (
<SafeAreaView style={UI.screen}>
<ScrollView contentContainerStyle={{ paddingBottom: 120 }}>
<View style={[UI.container, { paddingTop: SPACING.lg }]}>
<ScopePicker scope={scope} setScope={setScope} />
<MilestoneTrack total={totalBeers} />
</View>
<BeerFeed beerPhotos={beerPhotos} />
</ScrollView>
<BottomToolbar onCenterPress={() => { /* open camera */ }} />
</SafeAreaView>
);
}