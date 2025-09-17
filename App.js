// App.js
import React from "react";
import { StatusBar } from "react-native";
import HomeScreen from "./components/HomeScreen";


export default function App() {
return (
<>
<StatusBar barStyle="light-content" />
<HomeScreen />
</>
);
}