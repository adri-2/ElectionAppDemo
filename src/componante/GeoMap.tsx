import React, { useState, useEffect } from "react";
import DeckGL from "@deck.gl/react";
import { ScatterplotLayer } from "@deck.gl/layers";
import Map from "react-map-gl/maplibre";
import "maplibre-gl/dist/maplibre-gl.css";

// Clé API Carto
const CARTO_API_KEY =
  "eyJhbGciOiJIUzI1NiJ9.eyJhIjoiYWNfdncxMWw3cTMiLCJqdGkiOiJhMDhiZjVmMiJ9.aMWbr5Q6VfsDqGJQF2fT2ACffsXprbQdhrOCl5Upi5m6eI";

// Style de carte Carto
const MAP_STYLE =
  "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json";

const INITIAL_VIEW_STATE = {
  longitude: 2.3522,
  latitude: 48.8566,
  zoom: 13,
  pitch: 0,
  bearing: 0,
};

interface Location {
  longitude: number;
  latitude: number;
}

interface GeoMapProps {
  onLocationChange?: (location: Location) => void;
}

const GeoMap: React.FC<GeoMapProps> = ({ onLocationChange }) => {
  const [viewState, setViewState] = useState(INITIAL_VIEW_STATE);
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [markers, setMarkers] = useState<Location[]>([]);
  const [isTracking, setIsTracking] = useState(false);

  // Obtenir la géolocalisation de l'utilisateur
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newLocation = { latitude, longitude };
          setUserLocation(newLocation);
          setViewState({
            ...viewState,
            latitude,
            longitude,
            zoom: 14,
          });
          onLocationChange?.(newLocation);
        },
        (error) => {
          console.error("Erreur de géolocalisation:", error.message);
          alert(
            "Impossible d'obtenir votre position. Veuillez autoriser l'accès à la géolocalisation."
          );
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    } else {
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  }, []);

  // Tracking en temps réel
  useEffect(() => {
    let watchId: number;

    if (isTracking && "geolocation" in navigator) {
      watchId = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const newLocation = { latitude, longitude };
          setUserLocation(newLocation);
          setViewState((prev) => ({
            ...prev,
            latitude,
            longitude,
          }));
          onLocationChange?.(newLocation);
        },
        (error) => {
          console.error("Erreur de tracking:", error);
        },
        {
          enableHighAccuracy: true,
          timeout: 5000,
          maximumAge: 0,
        }
      );
    }

    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [isTracking]);

  // Ajouter un marqueur au clic sur la carte
  const handleClick = (info: any) => {
    if (info.coordinate) {
      const [longitude, latitude] = info.coordinate;
      setMarkers([...markers, { longitude, latitude }]);
    }
  };

  // Centrer la carte sur la position de l'utilisateur
  const centerOnUser = () => {
    if (userLocation) {
      setViewState({
        ...viewState,
        latitude: userLocation.latitude,
        longitude: userLocation.longitude,
        zoom: 16,
      });
    }
  };

  // Créer les layers pour la carte
  const layers = [
    // Marqueurs ajoutés par l'utilisateur
    new ScatterplotLayer({
      id: "markers",
      data: markers,
      getPosition: (d: Location) => [d.longitude, d.latitude],
      getFillColor: [0, 123, 255, 180],
      getRadius: 80,
      radiusMinPixels: 8,
      radiusMaxPixels: 40,
      pickable: true,
    }),
    // Position de l'utilisateur
    ...(userLocation
      ? [
          new ScatterplotLayer({
            id: "user-location",
            data: [userLocation],
            getPosition: (d: Location) => [d.longitude, d.latitude],
            getFillColor: [255, 0, 0, 220],
            getRadius: 100,
            radiusMinPixels: 12,
            radiusMaxPixels: 50,
            pickable: true,
          }),
        ]
      : []),
  ];

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      <DeckGL
        initialViewState={INITIAL_VIEW_STATE}
        viewState={viewState}
        onViewStateChange={({ viewState }: any) => setViewState(viewState)}
        controller={true}
        layers={layers}
        onClick={handleClick}
        getCursor={() => "crosshair"}
      >
        <Map mapStyle={MAP_STYLE} />
      </DeckGL>

      {/* Panneau d'information */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 20,
          background: "rgba(255, 255, 255, 0.95)",
          padding: "20px",
          borderRadius: "12px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
          zIndex: 1,
          minWidth: "280px",
          backdropFilter: "blur(10px)",
        }}
      >
        <h2
          style={{
            margin: "0 0 15px 0",
            fontSize: "20px",
            color: "#2c3e50",
            fontWeight: "600",
          }}
        >
          📍 Géolocalisation
        </h2>
        {userLocation ? (
          <div>
            <p style={{ margin: "8px 0", fontSize: "14px", color: "#34495e" }}>
              <strong>Latitude:</strong> {userLocation.latitude.toFixed(6)}
            </p>
            <p style={{ margin: "8px 0", fontSize: "14px", color: "#34495e" }}>
              <strong>Longitude:</strong> {userLocation.longitude.toFixed(6)}
            </p>
            <p
              style={{
                margin: "8px 0",
                fontSize: "14px",
                color: "#7f8c8d",
                paddingTop: "10px",
                borderTop: "1px solid #ecf0f1",
              }}
            >
              <strong>Marqueurs:</strong> {markers.length}
            </p>
          </div>
        ) : (
          <p style={{ margin: "8px 0", fontSize: "14px", color: "#7f8c8d" }}>
            🔄 Chargement de votre position...
          </p>
        )}

        <div style={{ marginTop: "15px", display: "flex", gap: "8px" }}>
          <button
            onClick={centerOnUser}
            disabled={!userLocation}
            style={{
              flex: 1,
              padding: "10px 15px",
              backgroundColor: userLocation ? "#3498db" : "#bdc3c7",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: userLocation ? "pointer" : "not-allowed",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.2s",
            }}
          >
            📍 Centrer
          </button>
          <button
            onClick={() => setIsTracking(!isTracking)}
            disabled={!userLocation}
            style={{
              flex: 1,
              padding: "10px 15px",
              backgroundColor: isTracking
                ? "#e74c3c"
                : userLocation
                ? "#2ecc71"
                : "#bdc3c7",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: userLocation ? "pointer" : "not-allowed",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.2s",
            }}
          >
            {isTracking ? "⏸ Stop" : "▶ Suivre"}
          </button>
        </div>

        <div style={{ marginTop: "15px" }}>
          <button
            onClick={() => setMarkers([])}
            disabled={markers.length === 0}
            style={{
              width: "100%",
              padding: "10px 15px",
              backgroundColor: markers.length > 0 ? "#e67e22" : "#bdc3c7",
              color: "white",
              border: "none",
              borderRadius: "6px",
              cursor: markers.length > 0 ? "pointer" : "not-allowed",
              fontSize: "13px",
              fontWeight: "500",
              transition: "all 0.2s",
            }}
          >
            🗑️ Effacer les marqueurs
          </button>
        </div>

        <p
          style={{
            margin: "15px 0 0 0",
            fontSize: "12px",
            color: "#95a5a6",
            fontStyle: "italic",
          }}
        >
          💡 Cliquez sur la carte pour ajouter des marqueurs
        </p>
      </div>
    </div>
  );
};

export default GeoMap;
