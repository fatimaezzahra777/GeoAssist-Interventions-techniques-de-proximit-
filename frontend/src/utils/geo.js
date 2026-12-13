export const DEFAULT_CENTER = [-9.24, 32.3];

export const toPoint = ([lng, lat]) => ({ type: "Point", coordinates: [lng, lat ] });

export const formatCoords = ([lng, lat]) => `lat ${lat.toFixed(5)} . Lng ${lng.toFixed(5)}`;

export const formatKm = (km) => `${km.toLocaleString("fr-FR", { maximumFractionDigits: 2 })} km`;

export function boundsAround([lng, lat], km) {
  const dLat = km / 111.32;
  const dLng = km / (111.32 * Math.cos((lat * Math.PI) / 180));
  return [
    [lng - dLng, lat - dLat],
    [lng + dLng, lat + dLat],
  ];
}