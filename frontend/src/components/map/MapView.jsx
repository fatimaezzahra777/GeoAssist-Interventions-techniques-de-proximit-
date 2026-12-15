import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { DEFAULT_CENTER } from "../../utils/geo.js";

const pin = (color) =>
  L.divIcon({
    className: "",
    html: `<span style="display:block;width:22px;height:22px;border-radius:9999px;background:${color};border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35)"></span>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });
const ICONS = { site: pin("#0e0e0e"), picked: pin("#ff5b14") };

function ClickPicker({ onPick }) {
  useMapEvents({ click: (e) => onPick([e.latlng.lng, e.latlng.lat]) }); // [longitude, latitude]
  return null;
}


function FitTo({ points }) {
  const map = useMap();
  const key = JSON.stringify(points);
  useEffect(() => {
    const coordinates = JSON.parse(key);
    if (coordinates.length === 0) return;
    if (coordinates.length === 1) {
      map.setView([coordinates[0][1], coordinates[0][0]], 14);
      return;
    }
    map.fitBounds(coordinates.map(([lng, lat]) => [lat, lng]), { padding: [40, 40], maxZoom: 15 });
  }, [map, key]);
  return null;
}

export default function MapView({ markers = [], picked = null, onPick, fit = [], circle = null, className = "h-80" }) {
  return (
    <div className={`isolate overflow-hidden rounded-lg border border-line ${className}`}>
      <MapContainer
        center={[DEFAULT_CENTER[1], DEFAULT_CENTER[0]]}
        zoom={11}
        className={`h-full w-full ${onPick ? "cursor-crosshair" : ""}`}
      >
        <TileLayer
          attribution="&copy; contributeurs OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {onPick && <ClickPicker onPick={onPick} />}
        <FitTo points={fit} />
        {circle && (
          <Circle
            center={[circle.center[1], circle.center[0]]}
            radius={circle.radiusKm * 1000}
            pathOptions={{ color: "#ff5b14", fillColor: "#ff5b14", fillOpacity: 0.12 }}
          />
        )}
        {markers.map((m) => (
          <Marker key={m.id} position={[m.position[1], m.position[0]]} icon={ICONS.site}>
            {m.label && <Popup>{m.label}</Popup>}
          </Marker>
        ))}
        {picked && <Marker position={[picked[1], picked[0]]} icon={ICONS.picked} />}
      </MapContainer>
    </div>
  );
}
