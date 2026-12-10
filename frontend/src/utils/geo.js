export const DEFAULT_CENTER = [-9.24, 32.3];

export const toPoint = ([lng, lat]) => ({ type: "Point", coordinates: [lng, lat ] });

export const formatCoords = ([lng, lat]) => `lat ${lat.toFixed(5)} . Lng ${lng.toFixed(5)}`;