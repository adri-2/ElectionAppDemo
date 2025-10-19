import React from "react";
import GeoMap from "./componante/GeoMap";
// import "./App.css";
import ElectionApp1 from "./componante/ElectionApp1";
import ElectionApp from "./ElectionApp";

function App() {
  const handleLocationChange = (location) => {
    console.log("Position mise à jour:", location);
  };

  return (
    <div>
      <ElectionApp1 />
    </div>
  );
}

export default App;
