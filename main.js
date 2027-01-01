/* Bronx static MapLibre map. No build step is required. */

const BRONX_BOUNDS = [
  [-73.933, 40.785],
  [-73.748, 40.918],
];
const INITIAL_CENTER = [-73.8405, 40.8515];
const INITIAL_ZOOM = 10.1;
const FIT_OPTIONS = { padding: 36, duration: 0, maxZoom: 12 };
const NYC_VIEWBOX = {
  west: -74.25909,
  south: 40.4774,
  east: -73.70018,
  north: 40.9176,
};
const NEIGHBORHOODS_SOURCE_ID = "neighborhoods-source";
const NEIGHBORHOODS_LABEL_SOURCE_ID = "neighborhoods-label-source";
const NEIGHBORHOODS_FILL_LAYER_ID = "neighborhoods-fill";
const NEIGHBORHOODS_OUTLINE_LAYER_ID = "neighborhoods-outline";
const NEIGHBORHOODS_LABEL_LAYER_ID = "neighborhoods-label";
const NEIGHBORHOODS_CLICK_FILL_LAYER_ID = "neighborhoods-click-fill";
// Neighborhood name label size. Edit these zoom stops to make labels larger/smaller.
const NEIGHBORHOOD_LABEL_TEXT_SIZE = ["interpolate", ["linear"], ["zoom"], 9, 9, 11, 11, 13, 14];
const NEIGHBORHOOD_LABEL_FONT_STACK = ["Noto Sans Regular"];
const NEIGHBORHOOD_NAME_FLASH_MS = 1000;
// To recolor a neighborhood, change the hex value next to its full name.
const NEIGHBORHOOD_COLORS = {
  "Allerton": "#2171cd",
  "Baychester": "#2143cd",
  "Bedford Park": "#e0db00",
  "Belmont": "#cd2f66",
  "Castle Hill": "#d57544",
  "City Island": "#0ecd5d",
  "Claremont": "#2cc8dd",
  "Claremont Village": "#43db31",
  "Clason Point": "#2cc8dd",
  "Co-op City": "#2cc8dd",
  "Concourse": "#2143cd",
  "Concourse Village": "#e0db00",
  "Country Club": "#a451e0",
  "Crotona": "#2cc8dd",
  "East Tremont": "#e0db00",
  "Eastchester": "#e0db00",
  "Edenwald": "#43db31",
  "Fieldston": "#2cc8dd",
  "Fordham": "#a451e0",
  "Fordham Heights": "#0ecd5d",
  "Highbridge": "#e0db00",
  "Hunts Point": "#e0db00",
  "Kingsbridge": "#0ecd5d",
  "Kingsbridge Heights": "#2cc8dd",
  "Longwood": "#a451e0",
  "Marble Hill": "#e0db00",
  "Melrose": "#2cc8dd",
  "Morris Heights": "#43db31",
  "Morris Park": "#a451e0",
  "Morrisania": "#d57544",
  "Mott Haven": "#43db31",
  "Mount Eden": "#cd2f66",
  "Norwood": "#43db31",
  "Parkchester": "#2143cd",
  "Pelham Bay": "#e0db00",
  "Pelham Gardens": "#d57544",
  "Pelham Parkway": "#2143cd",
  "Port Morris": "#2171cd",
  "Riverdale": "#a451e0",
  "Soundview": "#a451e0",
  "Spuyten Duyvil": "#2143cd",
  "Throggs Neck": "#e0db00",
  "Tremont": "#a451e0",
  "University Heights": "#e0db00",
  "Van Cortlandt Village": "#2cc8dd",
  "Van Nest": "#e0db00",
  "Wakefield": "#d57544",
  "West Farms": "#d57544",
  "Westchester Square": "#43db31",
  "Williamsbridge": "#cd2f66",
  "Woodlawn": "#2cc8dd",
};
const BRIDGES_SOURCE_ID = "bridges-source";
const BRIDGES_LABEL_LAYER_ID = "bridges-label";
const BRIDGE_LABEL_TEXT_SIZE = ["interpolate", ["linear"], ["zoom"], 9, 10, 12, 12, 15, 15];
const BRIDGE_LABEL_FONT_STACK = ["Noto Sans Regular"];
const SIGHTINGS_SOURCE_ID = "sightings-source";
const SIGHTINGS_HEATMAP_LAYER_ID = "confirmed-sightings-heatmap";
const SIGHTINGS_LAYER_ID = "confirmed-sightings";
const SIGHTINGS_HIT_LAYER_ID = "confirmed-sightings-interaction";
const SIGHTINGS_POINT_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 4, 14, 7, 18, 10];
const SIGHTINGS_INTERACTION_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 8, 14, 11, 18, 14];
const SCHOOLS_SOURCE_ID = "schools-source";
const SCHOOLS_LAYER_ID = "schools";
const SCHOOLS_HIT_LAYER_ID = "schools-interaction";
const SCHOOLS_FILL_COLOR = "#1d4ed8";
const SCHOOLS_STROKE_COLOR = "#1d4ed8";
const SCHOOLS_STROKE_WIDTH = 1.5;
// SCHOOL POINT SIZE: values used to size school markers.
const SCHOOLS_CIRCLE_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 1, 14, 3];
// SCHOOL TAP TARGET SIZE: larger invisible radius used for click/tap interactions.
const SCHOOLS_INTERACTION_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 10, 14, 16];
const WORSHIP_SOURCE_ID = "worship-source";
const WORSHIP_LAYER_ID = "houses-of-worship";
const WORSHIP_HIT_LAYER_ID = "worship-interaction";
const WORSHIP_COLOR = "#76ff03";
const WORSHIP_STROKE_WIDTH = 0.5;
// MapLibre draws strokes outside the fill, so offset the fill radius to match schools.
const WORSHIP_CIRCLE_RADIUS = SCHOOLS_CIRCLE_RADIUS.map((value, index) =>
  index >= 4 && index % 2 === 0 ? value + SCHOOLS_STROKE_WIDTH - WORSHIP_STROKE_WIDTH : value
);
const POINT_HIT_LAYERS = [SCHOOLS_HIT_LAYER_ID, WORSHIP_HIT_LAYER_ID, SIGHTINGS_HIT_LAYER_ID];
const SUBWAY_SOURCE_ID = "subway-source";
const SUBWAY_SINGLE_LAYER_ID = "subway-single";
const SUBWAY_SPLIT_LAYER_ID = "subway-split";
const SUBWAY_HIT_LAYER_ID = "subway-interaction";
const SUBWAY_POINT_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 4, 14, 6, 18, 8];
const SUBWAY_INTERACTION_RADIUS = ["interpolate", ["linear"], ["zoom"], 10, 10, 14, 14, 18, 18];
const SUBWAY_ICON_SIZE = 64;
const SUBWAY_ICON_PREFIX = "subway-split";
const SUBWAY_ROUTE_ICON_PATH = "svg/";

let map;
let currentBasemap = "streets";
let neighborhoodNamePopup = null;
let neighborhoodNameTimeout = null;
let neighborhoodsData = null;
let neighborhoodLabelPointsData = null;
let bridgesData = null;
let subwayData = null;
let neighborhoodHandlersInstalledForStyle = false;
let activePointPopup = null;
let subwayHandlersInstalledForStyle = false;
let subwayHoverPopup = null;
let searchMarker = null;
let searchMarkerTimeoutId = null;
let activeSearchController = null;

class HomeControl {
  constructor(onClick) {
    this.onClick = onClick;
  }

  onAdd() {
    this.container = document.createElement("div");
    this.container.className = "maplibregl-ctrl maplibregl-ctrl-group maplibregl-ctrl-home";

    this.button = document.createElement("button");
    this.button.type = "button";
    this.button.title = "Show the full Bronx";
    this.button.setAttribute("aria-label", "Show the full Bronx");
    this.button.textContent = "⌂";
    this.button.addEventListener("click", this.onClick);

    this.container.appendChild(this.button);
    return this.container;
  }

  onRemove() {
    this.button?.removeEventListener("click", this.onClick);
    this.container?.remove();
  }
}

let sightingsDataPromise;
let pointSearchDataPromise;
loadSightingsData().catch((error) => console.error("Could not load the sightings update date.", error));

initializeApp().catch((error) => {
  console.error("Map initialization failed:", error);
  showMapError("Unable to initialize map. Check console and network access.");
});

async function initializeApp() {
  if (!window.maplibregl) {
    showMapError("MapLibre did not load. Check your internet connection or browser console.");
    return;
  }

  neighborhoodsData = await loadNeighborhoodsData();
  neighborhoodLabelPointsData = buildNeighborhoodLabelPoints(neighborhoodsData);
  bridgesData = await loadBridgesData();
  subwayData = await loadSubwayData();

  map = new maplibregl.Map({
    container: "map",
    style: getBasemapStyle("streets"),
    center: INITIAL_CENTER,
    zoom: INITIAL_ZOOM,
    attributionControl: true,
  });

  map.addControl(new maplibregl.NavigationControl(), "top-right");
  map.addControl(new HomeControl(fitToBronx), "top-right");

  map.on("error", (event) => {
    console.error("MapLibre runtime error:", event?.error || event);
  });

  map.on("load", () => {
    fitToBronx(false);
    installNeighborhoodLayers();
    installBridgeLabelsLayer();
    installSightingsLayer();
    installSchoolsLayer();
    installWorshipLayer();
    installSubwayLayer();
    updateNeighborhoodLabelPaint();
    updateBridgeLabelPaint();
    applyBridgeLabelVisibility();
    applySubwayVisibility();
    moveSchoolsBelowNeighborhoodLabels();
    moveSubwayBelowNeighborhoodLabels();
    moveSightingsAboveSubway();
    moveBridgeLabelsBelowNeighborhoodLabels();
    moveNeighborhoodLabelsToTop();
  });

  document.querySelectorAll('input[name="basemap"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      if (!radio.checked) return;
      switchBasemap(radio.value);
    });
  });

  document.getElementById("toggleNeighborhoods")?.addEventListener("change", () => {
    applyNeighborhoodVisibility();
    applyNeighborhoodLabelVisibility();
  });
  document.getElementById("toggleNeighborhoodLabels")?.addEventListener("change", applyNeighborhoodLabelVisibility);
  document.getElementById("toggleSightings")?.addEventListener("change", applySightingsVisibility);
  document.getElementById("toggleSchools")?.addEventListener("change", applySchoolsVisibility);
  document.getElementById("toggleWorship")?.addEventListener("change", applyWorshipVisibility);
  document.getElementById("toggleSubway")?.addEventListener("change", applySubwayVisibility);
  document.getElementById("toggleBridgeLabels")?.addEventListener("change", applyBridgeLabelVisibility);
  setupControlPanelDrawer();
  setupSearchUI();
  installPointPopupHandlers();
}

function setupControlPanelDrawer() {
  const panelGrabTab = document.getElementById("panelGrabTab");
  const panelCloseBtn = document.getElementById("panelCloseBtn");

  function setPanelOpen(open) {
    document.body.classList.toggle("panel-open", open);
    panelGrabTab?.setAttribute("aria-expanded", String(open));
    panelGrabTab?.setAttribute("aria-label", open ? "Close controls panel" : "Open controls panel");
    if (panelGrabTab) panelGrabTab.textContent = open ? "◀" : "▶";
  }

  panelGrabTab?.addEventListener("click", () => {
    setPanelOpen(!document.body.classList.contains("panel-open"));
  });
  panelCloseBtn?.addEventListener("click", () => setPanelOpen(false));
  setPanelOpen(false);
}

function isMobileViewport() {
  return window.matchMedia("(max-width: 1023px)").matches;
}


async function loadNeighborhoodsData() {
  const response = await fetch(`./data/bronx_neighborhoods.geojson?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Unable to load Bronx neighborhoods: ${response.status}`);
  const data = await response.json();
  return {
    ...data,
    features: (data.features || []).map((feature) => {
      const properties = feature.properties || {};
      const name = String(properties.ntaname ?? properties.Name ?? "").trim();
      return {
        ...feature,
        properties: {
          ...properties,
          Name: name,
          FillColor: Object.hasOwn(NEIGHBORHOOD_COLORS, name) ? NEIGHBORHOOD_COLORS[name] : "#43db31",
          // Precompute wrapped labels instead of relying on a MapLibre string replace expression.
          LabelName: getNeighborhoodLabelName(name),
        },
      };
    }),
  };
}

function getNeighborhoodLabelName(name) {
  const label = String(name || "").trim();
  if (label === "Co-op City") return "Co-op\nCity";
  return label.replace(/\s*-\s*/g, "\n");
}

async function loadBridgesData() {
  const response = await fetch(`./data/bridges.geojson?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Unable to load Bronx bridges: ${response.status}`);
  const data = await response.json();
  return {
    ...data,
    features: (data.features || []).map((feature) => {
      const properties = feature.properties || {};
      return {
        ...feature,
        properties: {
          ...properties,
          LabelName: getBridgeLabelName(properties.full_name),
        },
      };
    }),
  };
}

function getBridgeLabelName(fullName) {
  const label = String(fullName || "").trim();
  const words = label.split(/\s+/).filter(Boolean);
  if (words.length >= 3 && words.at(-1) === "Bridge") {
    return `${words.slice(0, -1).join(" ")}\nBridge`;
  }
  return label;
}

async function loadSubwayData() {
  const response = await fetch(`./data/subway.geojson?v=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) throw new Error(`Unable to load Bronx subway stops: ${response.status}`);
  const data = await response.json();
  return {
    ...data,
    features: (data.features || []).map((feature) => {
      const properties = feature.properties || {};
      const subwayColor = normalizeSubwayColor(properties.color, "#111827");
      const subwayColor2 = normalizeSubwayColor(properties.color2, "");
      return {
        ...feature,
        properties: {
          ...properties,
          SubwayColor: subwayColor,
          SubwayColor2: subwayColor2,
          HasColor2: Boolean(subwayColor2),
          SplitIconId: subwayColor2 ? getSubwaySplitIconId(subwayColor, subwayColor2) : "",
        },
      };
    }),
  };
}

function buildNeighborhoodLabelPoints(neighborhoodsGeoJson) {
  const features = [];

  (neighborhoodsGeoJson?.features || []).forEach((feature, index) => {
    const props = feature?.properties || {};
    const name = String(props.Name || "").trim();
    if (!name) return;

    const coordinates = getNeighborhoodLabelPointFromGeometry(feature?.geometry);
    if (!coordinates) return;

    features.push({
      type: "Feature",
      id: `neighborhood-label-${index + 1}`,
      properties: {
        Name: name,
        LabelName: String(props.LabelName || name).trim(),
      },
      geometry: { type: "Point", coordinates },
    });
  });

  return { type: "FeatureCollection", features };
}

function getNeighborhoodLabelPointFromGeometry(geometry) {
  if (!geometry) return null;

  if (geometry.type === "Polygon") {
    return getPolygonLabelPoint(geometry.coordinates);
  }

  if (geometry.type === "MultiPolygon") {
    const polygons = Array.isArray(geometry.coordinates) ? geometry.coordinates : [];
    let largest = null;
    let maxArea = -Infinity;

    polygons.forEach((polygon) => {
      const outerRing = Array.isArray(polygon) ? polygon[0] : null;
      const area = Array.isArray(outerRing) ? Math.abs(getRingSignedArea(outerRing)) : 0;
      if (area > maxArea) {
        maxArea = area;
        largest = polygon;
      }
    });

    return largest ? getPolygonLabelPoint(largest) : null;
  }

  return null;
}

function getPolygonLabelPoint(polygonCoordinates) {
  const outerRing = Array.isArray(polygonCoordinates) ? polygonCoordinates[0] : null;
  if (!Array.isArray(outerRing) || outerRing.length < 4) return null;

  const centroid = getRingCentroid(outerRing);
  if (centroid) return centroid;
  return getRingAveragePoint(outerRing);
}

function getRingSignedArea(ring) {
  let area = 0;
  for (let i = 0; i < ring.length - 1; i += 1) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    area += x1 * y2 - x2 * y1;
  }
  return area / 2;
}

function getRingCentroid(ring) {
  let signedAreaTimes2 = 0;
  let cxAccumulator = 0;
  let cyAccumulator = 0;

  for (let i = 0; i < ring.length - 1; i += 1) {
    const [x1, y1] = ring[i];
    const [x2, y2] = ring[i + 1];
    const cross = x1 * y2 - x2 * y1;
    signedAreaTimes2 += cross;
    cxAccumulator += (x1 + x2) * cross;
    cyAccumulator += (y1 + y2) * cross;
  }

  if (Math.abs(signedAreaTimes2) < 1e-12) return null;
  return [cxAccumulator / (3 * signedAreaTimes2), cyAccumulator / (3 * signedAreaTimes2)];
}

function getRingAveragePoint(ring) {
  if (!Array.isArray(ring) || ring.length < 2) return null;

  const end = ring.length - 1;
  let sumX = 0;
  let sumY = 0;
  let count = 0;

  for (let i = 0; i < end; i += 1) {
    const [x, y] = ring[i];
    sumX += x;
    sumY += y;
    count += 1;
  }

  if (!count) return null;
  return [sumX / count, sumY / count];
}

function moveNeighborhoodLabelsToTop() {
  if (!map?.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID)) return;
  map.moveLayer(NEIGHBORHOODS_LABEL_LAYER_ID);
}

function moveBridgeLabelsBelowNeighborhoodLabels() {
  if (!map?.getLayer(BRIDGES_LABEL_LAYER_ID)) return;
  const beforeLayerId = map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID) ? NEIGHBORHOODS_LABEL_LAYER_ID : undefined;
  map.moveLayer(BRIDGES_LABEL_LAYER_ID, beforeLayerId);
}

function switchBasemap(nextBasemap) {
  if (!map || nextBasemap === currentBasemap) return;
  currentBasemap = nextBasemap;
  closeNeighborhoodNamePopup();
  closePointPopup();
  subwayHandlersInstalledForStyle = false;
  subwayHoverPopup?.remove();
  subwayHoverPopup = null;
  map.setStyle(getBasemapStyle(nextBasemap), { diff: false });

  // After each new basemap style loads,
  // reinstall local overlay sources/layers and reapply toggle visibility.
  map.once("style.load", () => {
    installNeighborhoodLayers();
    installBridgeLabelsLayer();
    installSightingsLayer();
    installSchoolsLayer();
    installWorshipLayer();
    installSubwayLayer();
    applyNeighborhoodVisibility();
    applyNeighborhoodLabelVisibility();
    applyBridgeLabelVisibility();
    updateNeighborhoodLabelPaint();
    updateBridgeLabelPaint();
    applySightingsVisibility();
    applySchoolsVisibility();
    applySubwayVisibility();
    moveSchoolsBelowNeighborhoodLabels();
    moveSubwayBelowNeighborhoodLabels();
    moveBridgeLabelsBelowNeighborhoodLabels();
    moveNeighborhoodLabelsToTop();
  });
}

function moveSchoolsBelowNeighborhoodLabels() {
  if (!map?.getLayer(SCHOOLS_LAYER_ID)) return;
  const beforeLayerId = map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID) ? NEIGHBORHOODS_LABEL_LAYER_ID : undefined;
  if (map.getLayer(SCHOOLS_HIT_LAYER_ID)) map.moveLayer(SCHOOLS_HIT_LAYER_ID, beforeLayerId);
  map.moveLayer(SCHOOLS_LAYER_ID, beforeLayerId);
}

function moveSubwayBelowNeighborhoodLabels() {
  if (!map?.getLayer(SUBWAY_SINGLE_LAYER_ID) && !map?.getLayer(SUBWAY_SPLIT_LAYER_ID)) return;
  const beforeLayerId = map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID) ? NEIGHBORHOODS_LABEL_LAYER_ID : undefined;
  [SUBWAY_HIT_LAYER_ID, SUBWAY_SINGLE_LAYER_ID, SUBWAY_SPLIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.moveLayer(layerId, beforeLayerId);
  });
}


function installNeighborhoodLayers() {
  if (!map.getSource(NEIGHBORHOODS_SOURCE_ID)) {
    map.addSource(NEIGHBORHOODS_SOURCE_ID, {
      type: "geojson",
      data: neighborhoodsData,
    });
  }

  if (!map.getSource(NEIGHBORHOODS_LABEL_SOURCE_ID)) {
    map.addSource(NEIGHBORHOODS_LABEL_SOURCE_ID, {
      type: "geojson",
      data: neighborhoodLabelPointsData,
    });
  }

  if (!map.getLayer(NEIGHBORHOODS_FILL_LAYER_ID)) {
    map.addLayer({
      id: NEIGHBORHOODS_FILL_LAYER_ID,
      type: "fill",
      source: NEIGHBORHOODS_SOURCE_ID,
      paint: {
        "fill-color": ["coalesce", ["get", "FillColor"], "#43db31"],
        "fill-opacity": 0.22,
        "fill-outline-color": "rgba(0, 0, 0, 0)",
      },
    });
  }

  if (!map.getLayer(NEIGHBORHOODS_OUTLINE_LAYER_ID)) {
    map.addLayer({
      id: NEIGHBORHOODS_OUTLINE_LAYER_ID,
      type: "line",
      source: NEIGHBORHOODS_SOURCE_ID,
      paint: {
        "line-color": currentBasemap === "satellite" ? "#ffffff" : "#000000",
        "line-width": 1.4,
        "line-opacity": 0.9,
      },
    });
  }

  if (!map.getLayer(NEIGHBORHOODS_CLICK_FILL_LAYER_ID)) {
    map.addLayer({
      id: NEIGHBORHOODS_CLICK_FILL_LAYER_ID,
      type: "fill",
      source: NEIGHBORHOODS_SOURCE_ID,
      paint: { "fill-color": "#000000", "fill-opacity": 0 },
    });
  }

  if (!map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID)) {
    map.addLayer({
      id: NEIGHBORHOODS_LABEL_LAYER_ID,
      type: "symbol",
      source: NEIGHBORHOODS_LABEL_SOURCE_ID,
      layout: {
        "text-field": ["get", "LabelName"],
        "text-size": NEIGHBORHOOD_LABEL_TEXT_SIZE,
        "text-font": NEIGHBORHOOD_LABEL_FONT_STACK,
        "text-anchor": "center",
        "text-allow-overlap": false,
        "text-ignore-placement": false,
        "text-padding": 2,
      },
      paint: getNeighborhoodLabelPaint(),
    });
  }

  installNeighborhoodHandlers();
  applyNeighborhoodLabelVisibility();
  applyNeighborhoodVisibility();
}

function installBridgeLabelsLayer() {
  if (!map.getSource(BRIDGES_SOURCE_ID)) {
    map.addSource(BRIDGES_SOURCE_ID, {
      type: "geojson",
      data: bridgesData,
    });
  }

  if (!map.getLayer(BRIDGES_LABEL_LAYER_ID)) {
    map.addLayer({
      id: BRIDGES_LABEL_LAYER_ID,
      type: "symbol",
      source: BRIDGES_SOURCE_ID,
      layout: {
        "text-field": ["get", "LabelName"],
        "text-size": BRIDGE_LABEL_TEXT_SIZE,
        "text-font": BRIDGE_LABEL_FONT_STACK,
        "text-anchor": "center",
        "text-offset": [0, -0.6],
        "text-allow-overlap": false,
        "text-ignore-placement": false,
        "text-padding": 2,
      },
      paint: getBridgeLabelPaint(),
    });
  }

  applyBridgeLabelVisibility();
  moveBridgeLabelsBelowNeighborhoodLabels();
}

function installNeighborhoodHandlers() {
  if (neighborhoodHandlersInstalledForStyle || !map.getLayer(NEIGHBORHOODS_CLICK_FILL_LAYER_ID)) return;
  neighborhoodHandlersInstalledForStyle = true;
  const hoverInput = window.matchMedia("(hover: hover) and (pointer: fine)");
  const clearHover = () => {
    if (neighborhoodNameTimeout === null) closeNeighborhoodNamePopup();
  };
  hoverInput.addEventListener("change", clearHover);
  window.matchMedia("(max-width: 1023px)").addEventListener("change", clearHover);
  map.on("mouseenter", NEIGHBORHOODS_CLICK_FILL_LAYER_ID, () => { map.getCanvas().style.cursor = "pointer"; });
  map.on("mouseleave", NEIGHBORHOODS_CLICK_FILL_LAYER_ID, () => {
    map.getCanvas().style.cursor = "";
    clearHover();
  });
  map.on("mousemove", NEIGHBORHOODS_CLICK_FILL_LAYER_ID, (event) => {
    if (neighborhoodNameTimeout !== null) return;
    if (isMobileViewport() || !hoverInput.matches || isNeighborhoodPopupBlocked(event.point)) return clearHover();
    const name = event.features?.[0]?.properties?.Name;
    if (!name) return clearHover();

    if (neighborhoodNamePopup) {
      neighborhoodNamePopup.setLngLat(event.lngLat).setText(name);
    } else {
      neighborhoodNamePopup = createNeighborhoodNamePopup(event.lngLat, name).addTo(map);
    }
  });
  map.on("click", NEIGHBORHOODS_CLICK_FILL_LAYER_ID, (event) => {
    closeNeighborhoodNamePopup();
    if (isNeighborhoodPopupBlocked(event.point)) return;
    const name = event.features?.[0]?.properties?.Name;
    if (!name) return;

    const popup = createNeighborhoodNamePopup(event.lngLat, name);
    neighborhoodNamePopup = popup;
    neighborhoodNameTimeout = window.setTimeout(() => {
      if (neighborhoodNamePopup === popup) closeNeighborhoodNamePopup();
    }, NEIGHBORHOOD_NAME_FLASH_MS);
    popup.addTo(map);
  });
}

function isNeighborhoodPopupBlocked(point) {
  return queryPopupPoint(point) || (map.getLayer(SUBWAY_HIT_LAYER_ID) &&
    map.queryRenderedFeatures(point, { layers: [SUBWAY_HIT_LAYER_ID] }).length > 0);
}

function createNeighborhoodNamePopup(lngLat, name) {
  return new maplibregl.Popup({
    className: "neighborhood-name-popup",
    closeButton: false,
    closeOnClick: false,
    focusAfterOpen: false,
    offset: 8,
  }).setLngLat(lngLat).setText(name);
}

function closeNeighborhoodNamePopup() {
  window.clearTimeout(neighborhoodNameTimeout);
  neighborhoodNameTimeout = null;
  neighborhoodNamePopup?.remove();
  neighborhoodNamePopup = null;
}

function applyNeighborhoodVisibility() {
  if (!map) return;
  const visibility = document.getElementById("toggleNeighborhoods")?.checked ? "visible" : "none";
  if (visibility === "none") closeNeighborhoodNamePopup();
  [NEIGHBORHOODS_FILL_LAYER_ID, NEIGHBORHOODS_OUTLINE_LAYER_ID, NEIGHBORHOODS_CLICK_FILL_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", visibility);
  });
}

function applyNeighborhoodLabelVisibility() {
  if (!map) return;
  const neighborhoodsVisible = document.getElementById("toggleNeighborhoods")?.checked ?? true;
  const labelsVisible = document.getElementById("toggleNeighborhoodLabels")?.checked ?? true;
  const visibility = neighborhoodsVisible && labelsVisible ? "visible" : "none";
  if (map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID)) {
    map.setLayoutProperty(NEIGHBORHOODS_LABEL_LAYER_ID, "visibility", visibility);
  }
}

function applyBridgeLabelVisibility() {
  if (!map) return;
  const visibility = document.getElementById("toggleBridgeLabels")?.checked ? "visible" : "none";
  if (map.getLayer(BRIDGES_LABEL_LAYER_ID)) {
    map.setLayoutProperty(BRIDGES_LABEL_LAYER_ID, "visibility", visibility);
  }
}

function getNeighborhoodLabelPaint() {
  const isSatellite = currentBasemap === "satellite";
  return {
    "text-color": isSatellite ? "rgba(255, 255, 255, 1)" : "#000000",
    "text-halo-color": isSatellite ? "#000000" : "#ffffff",
    "text-halo-width": isSatellite ? 1.6 : 2.4,
    "text-halo-blur": isSatellite ? 0 : 0.2,
    "text-opacity": 1,
  };
}

function getBridgeLabelPaint() {
  const isSatellite = currentBasemap === "satellite";
  return {
    "text-color": isSatellite ? "#ffffff" : "#064e3b",
    "text-halo-color": isSatellite ? "#000000" : "#ffffff",
    "text-halo-width": isSatellite ? 1.8 : 2.2,
    "text-halo-blur": isSatellite ? 0.2 : 0.3,
    "text-opacity": 1,
  };
}

function updateNeighborhoodLabelPaint() {
  if (!map?.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID)) return;
  const paint = getNeighborhoodLabelPaint();
  Object.entries(paint).forEach(([property, value]) => {
    map.setPaintProperty(NEIGHBORHOODS_LABEL_LAYER_ID, property, value);
  });
}

function updateBridgeLabelPaint() {
  if (!map?.getLayer(BRIDGES_LABEL_LAYER_ID)) return;
  const paint = getBridgeLabelPaint();
  Object.entries(paint).forEach(([property, value]) => {
    map.setPaintProperty(BRIDGES_LABEL_LAYER_ID, property, value);
  });
}

function latestSightingDate(features, today = new Date()) {
  const todayKey = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  let latestKey = 0;
  let latest = "";
  for (const feature of features) {
    const value = feature.properties?.["Date of Sighting"];
    const match = typeof value === "string" && /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
    if (!match) continue;

    const [, month, day, year] = match;
    const date = new Date(Date.UTC(+year, +month - 1, +day));
    if (date.getUTCFullYear() !== +year || date.getUTCMonth() + 1 !== +month || date.getUTCDate() !== +day) continue;

    const key = +year * 10000 + +month * 100 + +day;
    if (key <= latestKey || key > todayKey) continue;
    latestKey = key;
    latest = `${month.padStart(2, "0")}/${day.padStart(2, "0")}/${year}`;
  }
  return latest;
}

function loadSightingsData() {
  if (!sightingsDataPromise) {
    sightingsDataPromise = fetch("./data/icebreaker.geojson", { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`Could not load sightings: HTTP ${response.status}`);
        return response.json();
      })
      .then((data) => {
        const note = document.getElementById("sightingsUpdated");
        const latest = latestSightingDate(data.features);
        if (note && latest) {
          note.textContent = `updated ${latest}`;
          note.hidden = false;
        }
        return data;
      })
      .catch((error) => {
        sightingsDataPromise = undefined;
        throw error;
      });
  }
  return sightingsDataPromise;
}

function installSightingsLayer() {

  if (!map.getSource(SIGHTINGS_SOURCE_ID)) {
    map.addSource(SIGHTINGS_SOURCE_ID, {
      type: "geojson",
      data: { type: "FeatureCollection", features: [] },
    });
    const source = map.getSource(SIGHTINGS_SOURCE_ID);
    loadSightingsData().then((data) => {
      if (map.getSource(SIGHTINGS_SOURCE_ID) === source) source.setData(data);
    }).catch((error) => console.error("Could not load confirmed sightings.", error));
  }

  if (!map.getLayer(SIGHTINGS_HEATMAP_LAYER_ID)) {
    map.addLayer({
      id: SIGHTINGS_HEATMAP_LAYER_ID,
      type: "heatmap",
      source: SIGHTINGS_SOURCE_ID,
      paint: {
        // Style for merged hotspots.
        "heatmap-weight": ["interpolate", ["linear"], ["zoom"], 10, 0.9, 13, 1.1, 15, 1.3],
        "heatmap-intensity": ["interpolate", ["linear"], ["zoom"], 10, 1.2, 13, 1.7, 15, 2.1],
        "heatmap-radius": ["interpolate", ["linear"], ["zoom"], 10, 10, 12, 13, 14, 16, 15, 18],
        "heatmap-color": [
          "interpolate",
          ["linear"],
          ["heatmap-density"],
          0,
          "rgba(0, 0, 0, 0)",
          0.12,
          "rgba(185, 28, 28, 0.35)",
          0.3,
          "rgba(220, 38, 38, 0.82)",
          0.55,
          "rgba(220, 38, 38, 0.96)",
          0.78,
          "rgba(239, 68, 68, 1)",
          0.92,
          "rgba(255, 214, 10, 1)",
          1,
          "rgba(255, 249, 138, 1)",
        ],
        "heatmap-opacity": 0.96,
      },
    });
  }

  if (!map.getLayer(SIGHTINGS_LAYER_ID)) {
    map.addLayer({
      id: SIGHTINGS_LAYER_ID,
      type: "circle",
      source: SIGHTINGS_SOURCE_ID,
      // Keep points effectively hidden; hotspot remains the primary visualization.
      minzoom: 24,
      paint: {
        "circle-color": "#dc2626",
        "circle-radius": SIGHTINGS_POINT_RADIUS,
        "circle-stroke-color": "#7f1d1d",
        "circle-stroke-width": 2.2,
        "circle-opacity": 0.95,
      },
    });
  }

  if (!map.getLayer(SIGHTINGS_HIT_LAYER_ID)) {
    map.addLayer({
      id: SIGHTINGS_HIT_LAYER_ID,
      type: "circle",
      source: SIGHTINGS_SOURCE_ID,
      paint: {
        "circle-color": "#000000",
        "circle-radius": SIGHTINGS_INTERACTION_RADIUS,
        "circle-opacity": 0,
        "circle-stroke-width": 0,
      },
    });
  }

  applySightingsVisibility();
}

function applySightingsVisibility() {
  if (!map) return;
  const visibility = document.getElementById("toggleSightings")?.checked ? "visible" : "none";
  [SIGHTINGS_HEATMAP_LAYER_ID, SIGHTINGS_LAYER_ID, SIGHTINGS_HIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", visibility);
  });
  if (visibility === "visible") moveSightingsAboveSubway();
  else closePointPopup(SIGHTINGS_HIT_LAYER_ID);
}

function moveSightingsAboveSubway() {
  if (!map) return;
  const beforeLayerId = map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID) ? NEIGHBORHOODS_LABEL_LAYER_ID : undefined;
  [SIGHTINGS_HEATMAP_LAYER_ID, SIGHTINGS_LAYER_ID, SIGHTINGS_HIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.moveLayer(layerId, beforeLayerId);
  });
}

function installSchoolsLayer() {
  installSmallPointLayer(SCHOOLS_SOURCE_ID, SCHOOLS_LAYER_ID, SCHOOLS_HIT_LAYER_ID,
    "./data/schools.geojson", SCHOOLS_FILL_COLOR, SCHOOLS_STROKE_COLOR);
  applySchoolsVisibility();
}

function installWorshipLayer() {
  installSmallPointLayer(WORSHIP_SOURCE_ID, WORSHIP_LAYER_ID, WORSHIP_HIT_LAYER_ID,
    "./data/houses_of_worship.geojson", WORSHIP_COLOR, "#000000", WORSHIP_STROKE_WIDTH, WORSHIP_CIRCLE_RADIUS);
  applyWorshipVisibility();
}

function installSmallPointLayer(sourceId, layerId, hitLayerId, data, fillColor, strokeColor,
  strokeWidth = SCHOOLS_STROKE_WIDTH, circleRadius = SCHOOLS_CIRCLE_RADIUS) {
  if (!map.getSource(sourceId)) {
    map.addSource(sourceId, {
      type: "geojson",
      data,
    });
  }

  const beforeLayerId = map.getLayer(NEIGHBORHOODS_LABEL_LAYER_ID) ? NEIGHBORHOODS_LABEL_LAYER_ID : undefined;
  if (!map.getLayer(layerId)) {
    map.addLayer({
      id: layerId,
      type: "circle",
      source: sourceId,
      paint: {
        "circle-color": fillColor,
        "circle-radius": circleRadius,
        "circle-stroke-color": strokeColor,
        "circle-stroke-width": strokeWidth,
        "circle-opacity": 0.95,
      },
    }, beforeLayerId);
  }

  if (!map.getLayer(hitLayerId)) {
    map.addLayer({
      id: hitLayerId,
      type: "circle",
      source: sourceId,
      paint: {
        "circle-color": "#000000",
        "circle-radius": SCHOOLS_INTERACTION_RADIUS,
        "circle-opacity": 0,
        "circle-stroke-width": 0,
      },
    }, beforeLayerId);
  }
}

function applyWorshipVisibility() {
  if (!map) return;
  const visibility = document.getElementById("toggleWorship")?.checked ? "visible" : "none";
  [WORSHIP_LAYER_ID, WORSHIP_HIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", visibility);
  });
  if (visibility === "none") closePointPopup(WORSHIP_HIT_LAYER_ID);
}

function applySchoolsVisibility() {
  if (!map) return;
  if (map.isStyleLoaded() && (!map.getSource(SCHOOLS_SOURCE_ID) || !map.getLayer(SCHOOLS_LAYER_ID))) {
    installSchoolsLayer();
  }
  const visibility = document.getElementById("toggleSchools")?.checked ? "visible" : "none";
  [SCHOOLS_LAYER_ID, SCHOOLS_HIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", visibility);
  });
  if (visibility === "visible") moveSchoolsBelowNeighborhoodLabels();
  else closePointPopup(SCHOOLS_HIT_LAYER_ID);
}

function installSubwayLayer() {
  if (!map.getSource(SUBWAY_SOURCE_ID)) {
    map.addSource(SUBWAY_SOURCE_ID, {
      type: "geojson",
      data: subwayData,
    });
  }

  addSubwaySplitIcons();

  if (!map.getLayer(SUBWAY_SINGLE_LAYER_ID)) {
    map.addLayer({
      id: SUBWAY_SINGLE_LAYER_ID,
      type: "circle",
      source: SUBWAY_SOURCE_ID,
      filter: ["!", ["get", "HasColor2"]],
      paint: {
        "circle-color": ["coalesce", ["get", "SubwayColor"], "#111827"],
        "circle-radius": SUBWAY_POINT_RADIUS,
        "circle-stroke-color": "#ffffff",
        "circle-stroke-width": 1.2,
        "circle-opacity": 0.98,
      },
    }, NEIGHBORHOODS_LABEL_LAYER_ID);
  }

  if (!map.getLayer(SUBWAY_SPLIT_LAYER_ID)) {
    map.addLayer({
      id: SUBWAY_SPLIT_LAYER_ID,
      type: "symbol",
      source: SUBWAY_SOURCE_ID,
      filter: ["==", ["get", "HasColor2"], true],
      layout: {
        "icon-image": ["get", "SplitIconId"],
        "icon-size": ["interpolate", ["linear"], ["zoom"], 10, 0.15, 14, 0.22, 18, 0.3],
        "icon-allow-overlap": true,
        "icon-ignore-placement": true,
      },
    }, NEIGHBORHOODS_LABEL_LAYER_ID);
  }

  if (!map.getLayer(SUBWAY_HIT_LAYER_ID)) {
    map.addLayer({
      id: SUBWAY_HIT_LAYER_ID,
      type: "circle",
      source: SUBWAY_SOURCE_ID,
      paint: {
        "circle-color": "#000000",
        "circle-radius": SUBWAY_INTERACTION_RADIUS,
        "circle-opacity": 0,
        "circle-stroke-width": 0,
      },
    }, NEIGHBORHOODS_LABEL_LAYER_ID);
  }

  installSubwayHandlers();
  applySubwayVisibility();
}

function addSubwaySplitIcons() {
  const features = subwayData?.features || [];
  features.forEach((feature) => {
    const color = feature?.properties?.SubwayColor;
    const color2 = feature?.properties?.SubwayColor2;
    if (!color2) return;
    const iconId = getSubwaySplitIconId(color, color2);
    if (!map.hasImage(iconId)) map.addImage(iconId, createSplitCircleImageData(color, color2));
  });
}

function createSplitCircleImageData(color, color2) {
  const canvas = document.createElement("canvas");
  canvas.width = SUBWAY_ICON_SIZE;
  canvas.height = SUBWAY_ICON_SIZE;
  const ctx = canvas.getContext("2d");
  const center = SUBWAY_ICON_SIZE / 2;
  const radius = SUBWAY_ICON_SIZE / 2 - 4;

  ctx.save();
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, center, SUBWAY_ICON_SIZE);
  ctx.fillStyle = color2;
  ctx.fillRect(center, 0, center, SUBWAY_ICON_SIZE);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(center, center, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 6;
  ctx.stroke();

  return ctx.getImageData(0, 0, SUBWAY_ICON_SIZE, SUBWAY_ICON_SIZE);
}

function getSubwaySplitIconId(color, color2) {
  return `${SUBWAY_ICON_PREFIX}-${color}-${color2}`;
}

function normalizeSubwayColor(value, fallback) {
  const color = String(value ?? "").trim();
  return color && color.toLowerCase() !== "null" ? color : fallback;
}

function installSubwayHandlers() {
  if (subwayHandlersInstalledForStyle || !map.getLayer(SUBWAY_HIT_LAYER_ID)) return;
  subwayHandlersInstalledForStyle = true;

  map.on("mouseenter", SUBWAY_HIT_LAYER_ID, (event) => {
    map.getCanvas().style.cursor = "pointer";
    showSubwayHoverPopup(event);
  });
  map.on("mousemove", SUBWAY_HIT_LAYER_ID, showSubwayHoverPopup);
  map.on("mouseleave", SUBWAY_HIT_LAYER_ID, () => {
    map.getCanvas().style.cursor = "";
    subwayHoverPopup?.remove();
    subwayHoverPopup = null;
  });
  map.on("click", SUBWAY_HIT_LAYER_ID, (event) => {
    subwayHoverPopup?.remove();
    subwayHoverPopup = null;
    showSubwayPopup(event, true);
  });
}

function applySubwayVisibility() {
  if (!map) return;
  if (map.isStyleLoaded() && (!map.getSource(SUBWAY_SOURCE_ID) || !map.getLayer(SUBWAY_SINGLE_LAYER_ID))) {
    installSubwayLayer();
  }
  const visibility = document.getElementById("toggleSubway")?.checked ? "visible" : "none";
  [SUBWAY_SINGLE_LAYER_ID, SUBWAY_SPLIT_LAYER_ID, SUBWAY_HIT_LAYER_ID].forEach((layerId) => {
    if (map.getLayer(layerId)) map.setLayoutProperty(layerId, "visibility", visibility);
  });
  if (visibility === "visible") {
    moveSubwayBelowNeighborhoodLabels();
    moveSightingsAboveSubway();
  }
}

function showSubwayHoverPopup(event) {
  if (isMobileViewport()) {
    subwayHoverPopup?.remove();
    subwayHoverPopup = null;
    return;
  }
  subwayHoverPopup?.remove();
  subwayHoverPopup = showSubwayPopup(event, false);
}

function showSubwayPopup(event, closeButton) {
  const feature = event.features?.[0];
  if (!feature) return null;
  const properties = feature.properties || {};
  const train = String(properties.daytime_routes ?? properties.train ?? "").trim();
  const stopName = String(properties.stop_name ?? "").trim();
  const popupHtml = [
    `<div class="subway-popup">`,
    buildSubwayRouteIcons(train) || `<div class="subway-popup-routes-text">${escapeHtml(train)}</div>`,
    `<div class="subway-popup-stop-name">${escapeHtml(stopName)}</div>`,
    `</div>`,
  ].join("");

  const popup = new maplibregl.Popup({ closeButton, closeOnClick: closeButton, offset: 12, maxWidth: "none" })
    .setLngLat(event.lngLat)
    .setHTML(popupHtml)
    .addTo(map);
  installSubwayPopupIconFallbacks(popup);
  return popup;
}

function buildSubwayRouteIcons(train) {
  const routes = String(train ?? "")
    .split(",")
    .map((route) => route.trim())
    .filter(Boolean);
  if (!routes.length) return "";

  const icons = routes
    .map((route) => {
      const iconPath = new URL(`${SUBWAY_ROUTE_ICON_PATH}${encodeURIComponent(route)}.svg`, document.baseURI).href;
      const routeLabel = escapeHtml(route);
      return `<span class="subway-popup-icon-wrap"><img class="subway-popup-icon" src="${escapeHtml(iconPath)}" alt="${routeLabel} train" title="${routeLabel}" data-route="${routeLabel}" /></span>`;
    })
    .join("");
  return `<div class="subway-popup-icons" aria-label="${escapeHtml(train)}">${icons}</div>`;
}

function installSubwayPopupIconFallbacks(popup) {
  const popupElement = popup.getElement?.();
  popupElement?.querySelectorAll(".subway-popup-icon").forEach((icon) => {
    icon.addEventListener("error", () => {
      const route = icon.getAttribute("data-route") || icon.getAttribute("title") || "?";
      const fallback = document.createElement("span");
      fallback.className = "subway-popup-icon-fallback";
      fallback.textContent = route;
      icon.replaceWith(fallback);
    }, { once: true });
  });
}

function loadPointSearchData() {
  if (!pointSearchDataPromise) {
    const paths = ["./data/schools.geojson", "./data/houses_of_worship.geojson"];
    pointSearchDataPromise = Promise.allSettled(paths.map(async (path) => {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
      return (await response.json()).features;
    })).then((results) => {
      if (results.some((result) => result.status === "rejected")) {
        pointSearchDataPromise = undefined;
        results.filter((result) => result.status === "rejected")
          .forEach((result) => console.warn("Could not load a searchable layer:", result.reason));
      }
      return results.map((result) => result.value || []);
    });
  }
  return pointSearchDataPromise;
}

function normalizeLayerSearch(value) {
  return String(value ?? "").normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/\bp[\s.]*s[\s.]*0*(\d+)\b/g, "ps $1")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

function searchMapLayers(query, schools, worship, neighborhoods, stations = []) {
  const term = normalizeLayerSearch(query);
  if (!term) return [];
  const matches = [];

  function addMatch(name, codes, detail, type, getCoordinates) {
    if (!name) return;
    const title = normalizeLayerSearch(name);
    const exactCode = codes.some((code) => normalizeLayerSearch(code) === term);
    const score = exactCode || title === term ? 3 : title.startsWith(`${term} `) ? 2
      : term.length >= 2 && ` ${title} `.includes(` ${term} `) ? 1 : 0;
    if (!score) return;
    const coordinates = getCoordinates();
    if (!coordinates || !coordinates.slice(0, 2).every(Number.isFinite) || coordinates.length < 2) return;
    const [lon, lat] = coordinates;
    matches.push({ lon, lat, layerType: type, score, display_name: `${name} — ${type}${detail ? ` · ${detail}` : ""}` });
  }

  for (const { properties: p = {}, geometry } of schools) {
    const locationCode = p["Location Code"];
    const buildingCode = p["Building Code"];
    addMatch(p["School Name"], [locationCode, buildingCode], [locationCode, p.Address].filter(Boolean).join(" · "),
      "School", () => geometry?.coordinates);
  }
  for (const { properties: p = {}, geometry } of worship) {
    addMatch(p.NAME, [p.FID], p.STREET, "House of Worship", () => geometry?.coordinates);
  }
  for (const { properties: p = {}, geometry } of neighborhoods) {
    addMatch(p.Name, [p.ntaabbrev], "", "Neighborhood", () => getNeighborhoodLabelPointFromGeometry(geometry));
  }
  for (const { properties: p = {}, geometry } of stations) {
    addMatch(p.stop_name, [], p.daytime_routes || p.train, "Subway Station", () => geometry?.coordinates);
  }
  return matches.sort((a, b) => b.score - a.score || a.display_name.localeCompare(b.display_name)).slice(0, 12);
}

function setupSearchUI() {
  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const resultsList = document.getElementById("searchResults");
  if (!form || !input || !resultsList) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const query = input.value.trim();
    if (!query) {
      renderSearchResults([], "Enter an address, cross-streets, or a layer name or code.");
      return;
    }

    if (activeSearchController) activeSearchController.abort();
    const controller = new AbortController();
    activeSearchController = controller;

    renderSearchResults([], "Searching...");

    try {
      const [schools, worship] = await loadPointSearchData();
      if (controller.signal.aborted) return;
      const matches = searchMapLayers(query, schools, worship, neighborhoodsData?.features || [], subwayData?.features || []);
      const results = matches.length ? matches : await queryNominatim(query, controller.signal);
      if (!controller.signal.aborted) renderSearchResults(results);
    } catch (error) {
      if (controller.signal.aborted || error?.name === "AbortError") return;
      console.error("Search error:", error);
      renderSearchResults([], "Search failed. Please try again.");
    }
  });
}

async function queryNominatim(query, signal) {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", query);
  url.searchParams.set("format", "jsonv2");
  url.searchParams.set("limit", "5");
  // Restrict search results to NYC limits.
  url.searchParams.set(
    "viewbox",
    `${NYC_VIEWBOX.west},${NYC_VIEWBOX.north},${NYC_VIEWBOX.east},${NYC_VIEWBOX.south}`
  );
  url.searchParams.set("bounded", "1");
  url.searchParams.set("countrycodes", "us");

  const response = await fetch(url.toString(), {
    signal,
    headers: { Accept: "application/json" },
  });

  if (!response.ok) throw new Error(`Nominatim HTTP ${response.status}`);
  return response.json();
}

function renderSearchResults(results, message = "") {
  const resultsList = document.getElementById("searchResults");
  if (!resultsList) return;
  resultsList.innerHTML = "";

  if (message) {
    const li = document.createElement("li");
    li.textContent = message;
    resultsList.appendChild(li);
    return;
  }

  if (!results.length) {
    const li = document.createElement("li");
    li.textContent = "No results found.";
    resultsList.appendChild(li);
    return;
  }

  results.forEach((result) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = result.display_name || `${result.lat}, ${result.lon}`;
    button.addEventListener("click", () => {
      flyToSearchResult([Number(result.lon), Number(result.lat)], result.layerType);
      closeControlPanelOnMobile();
    });
    li.appendChild(button);
    resultsList.appendChild(li);
  });
}

function flyToSearchResult([lng, lat], layerType) {
  if (!map || !Number.isFinite(lng) || !Number.isFinite(lat)) return;

  if (layerType === "Subway Station") {
    const toggle = document.getElementById("toggleSubway");
    if (toggle && !toggle.checked) {
      toggle.checked = true;
      applySubwayVisibility();
    }
  }

  const zoom = layerType ? Math.max(map.getZoom(), layerType === "Neighborhood" ? 13.5 : 15) : 16;
  map.flyTo({ center: [lng, lat], zoom });

  if (searchMarker) searchMarker.remove();
  searchMarker = new maplibregl.Marker({ color: "#00e5ff" })
    .setLngLat([lng, lat])
    .addTo(map);

  if (searchMarkerTimeoutId) clearTimeout(searchMarkerTimeoutId);
  searchMarkerTimeoutId = setTimeout(() => {
    if (searchMarker) {
      searchMarker.remove();
      searchMarker = null;
    }
  }, 120000);
}

function queryPopupPoint(point) {
  const layers = POINT_HIT_LAYERS.filter((id) => map.getLayer(id));
  if (!layers.length) return null;
  return map.queryRenderedFeatures(point, { layers })[0] ?? null;
}

function installPointPopupHandlers() {
  const hoverInput = window.matchMedia("(hover: hover) and (pointer: fine)");
  let overPoint = false;
  const clearHover = () => {
    if (overPoint) map.getCanvas().style.cursor = "";
    overPoint = false;
    if (!activePointPopup?.pinned) closePointPopup();
  };

  map.on("mousemove", (event) => {
    if (isMobileViewport() || !hoverInput.matches) return clearHover();
    const feature = queryPopupPoint(event.point);
    if (!feature) return clearHover();
    overPoint = true;
    map.getCanvas().style.cursor = "pointer";
    openPointPopup(feature, false);
  });
  map.getCanvas().addEventListener("mouseleave", clearHover);
  map.on("movestart", clearHover);
  map.on("click", (event) => {
    const feature = queryPopupPoint(event.point);
    if (feature) openPointPopup(feature, true);
    else closePointPopup();
  });
}

function closePointPopup(layerId) {
  if (activePointPopup && (!layerId || activePointPopup.layerId === layerId)) {
    activePointPopup.popup.remove();
    activePointPopup = null;
  }
}

function openPointPopup(feature, pinned) {
  const layerId = feature.layer.id;
  const coordinates = feature.geometry.coordinates;
  const properties = feature.properties || {};
  const key = JSON.stringify([layerId, coordinates, properties]);
  if (activePointPopup?.key === key) {
    if (pinned && !activePointPopup.pinned) {
      activePointPopup.pinned = true;
      activePointPopup.popup.getElement().classList.remove("point-hover-popup");
    }
    return;
  }

  closePointPopup();
  let entries = Object.entries(properties);
  if (layerId === SIGHTINGS_HIT_LAYER_ID) {
    entries = entries.filter(([, value]) => String(value ?? "").trim());
  } else if (layerId === WORSHIP_HIT_LAYER_ID) {
    const firstKeys = ["NAME", "STREET", "ZIP"];
    entries = [
      ...firstKeys.map((field) => [field, properties[field]]),
      ...entries.filter(([field]) => !firstKeys.includes(field)),
    ];
  }
  const rows = entries
    .map(([key, value]) => `<tr><th>${escapeHtml(key)}</th><td>${escapeHtml(value)}</td></tr>`)
    .join("");

  const popup = new maplibregl.Popup({
    closeButton: true, closeOnClick: false, focusAfterOpen: pinned,
    className: pinned ? "" : "point-hover-popup", offset: 12, maxWidth: "320px",
  })
    .setLngLat(coordinates)
    .setHTML(`<table class="popup-table">${rows}</table>`)
    .addTo(map);
  activePointPopup = { popup, key, layerId, pinned };
  popup.on("close", () => {
    if (activePointPopup?.popup === popup) activePointPopup = null;
  });
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fitToBronx(animated = true) {
  if (!map) return;
  map.fitBounds(BRONX_BOUNDS, {
    ...FIT_OPTIONS,
    duration: animated ? 700 : 0,
  });
}

function showMapError(message) {
  const mapElement = document.getElementById("map");
  if (!mapElement) return;
  mapElement.innerHTML = `<div class="map-error">${escapeHtml(message)}</div>`;
}

function getBasemapStyle(name) {
  if (name === "satellite") {
    return {
      version: 8,
      name: "Free Hybrid Fallback",
      glyphs: "https://demotiles.maplibre.org/font/{fontstack}/{range}.pbf",
      sources: {
        esriSatellite: {
          type: "raster",
          tiles: [
            "https://services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
          ],
          tileSize: 256,
          attribution: "Imagery © Esri, Maxar, Earthstar Geographics, and the GIS User Community",
        },
        cartoLabels: {
          type: "raster",
          tiles: [
            "https://a.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png",
            "https://b.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png",
            "https://c.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png",
            "https://d.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}.png",
          ],
          tileSize: 256,
          attribution: "Labels © OpenStreetMap contributors, © CARTO",
        },
      },
      layers: [
        { id: "esri-satellite", type: "raster", source: "esriSatellite" },
        { id: "carto-labels", type: "raster", source: "cartoLabels" },
      ],
    };
  }

  return "https://tiles.openfreemap.org/styles/liberty";
}
