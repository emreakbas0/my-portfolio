import { useEffect, useEffectEvent, useRef } from "react";
import L from "leaflet";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";
import type { Position } from "geojson";
import atlas from "world-atlas/countries-50m.json";
import { usePortfolio } from "../shell";
import { countries, places, type Place } from "./places";

const topology = atlas as unknown as Topology<{ countries: GeometryCollection }>;
const land = feature(topology, topology.objects.countries);

// Natural Earth joins rings at the date line. Split them at the edges of the flat map.
function splitRing(ring: Position[]): Position[][] {
  if (!ring.some(([x], i) => i && Math.abs(x - ring[i - 1][0]) > 180)) return [ring];
  if (ring.every(([, y]) => y < -60)) {
    // Close the Antarctic coast via the pole instead of drawing a horizontal chord.
    if (ring.every(([, y]) => y < -89)) return [];
    const [, latitude] = ring[0];
    return [[...ring.slice(0, -1), [180, latitude], [180, -90], [-180, -90], ring[0]]];
  }
  const bounds = L.bounds([-180, -90], [180, 90]);
  return [0, -360].map(offset => {
    const points = ring.map(([x, y]) => L.point((x < 0 ? x + 360 : x) + offset, y));
    const clipped = L.PolyUtil.clipPolygon(points, bounds).map(({ x, y }) => [x, y]);
    return clipped.length ? [...clipped, clipped[0]] : [];
  }).filter(part => part.length >= 4);
}

for (const { geometry } of land.features) {
  if (geometry.type === "MultiPolygon") {
    geometry.coordinates = geometry.coordinates.flatMap(polygon =>
      polygon.length === 1 || polygon[0].every(([, y]) => y < -89)
        ? polygon.flatMap(splitRing).map(ring => [ring])
        : [polygon]
    );
  }
}
const visited = L.latLngBounds(places.map(p => L.latLng(p.lat, p.lng)));
const world = L.latLngBounds([-59, -180], [84, 180]);

type Props = {
  view: { target: "world" | "visited" | Place };
  onSelect: (place: Place) => void;
};

export default function TravelMap({ view, onSelect }: Props) {
  const { lang, tr, paused } = usePortfolio();
  const host = useRef<HTMLDivElement>(null);
  const instance = useRef<L.Map | null>(null);
  const choose = useEffectEvent(onSelect);

  useEffect(() => {
    const element = host.current!;
    const motion = !paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const map = L.map(element, {
      zoomAnimation: motion, fadeAnimation: motion, inertia: motion,
      crs: L.CRS.EPSG4326, zoomSnap: 0, minZoom: -1.2, maxZoom: 7,
      zoomControl: false, scrollWheelZoom: false, attributionControl: false,
      maxBounds: [[-95, -190], [95, 190]], maxBoundsViscosity: 1,
    });
    // Establish the renderer bounds before adding any vector layers.
    map.fitBounds(visited, { padding: [36, 92], maxZoom: 5, animate: false });
    instance.current = map;
    L.control.zoom({
      position: "bottomleft",
      zoomInTitle: tr ? "Yakınlaştır" : "Zoom in",
      zoomOutTitle: tr ? "Uzaklaştır" : "Zoom out",
    }).addTo(map);
    L.control.attribution({ prefix: false }).addTo(map)
      .addAttribution('<a href="https://leafletjs.com/">Leaflet</a> · <a href="/world-atlas-license.txt">Natural Earth</a>');

    L.geoJSON(land, {
      style: item => ({
        className: countries.has(String(item?.id)) ? "visited-land" : "other-land",
        weight: 0.8, fillOpacity: 1, smoothFactor: 0.6,
      }),
      onEachFeature(item, layer) {
        const local = places.filter(p => p.countryId === item.id);
        if (local.length === 0) return;
        layer.bindTooltip(local[0].country[lang], { sticky: true });
        layer.on("click", () => {
          if (local.length === 1) choose(local[0]);
          else map.fitBounds(L.latLngBounds(local.map(p => L.latLng(p.lat, p.lng))), { padding: [50, 50] });
        });
      },
    }).addTo(map);

    places.forEach((place, i) => {
      L.circleMarker([place.lat, place.lng], {
        radius: 7, className: "city-pin", weight: 3, fillOpacity: 1,
      }).addTo(map).bindTooltip(place.city[lang], {
        permanent: true, direction: i % 2 ? "left" : "right",
        offset: [i % 2 ? -10 : 10, 0], className: "city-label",
      }).on("click", () => choose(place));
    });

    const resize = new ResizeObserver(() => {
      map.invalidateSize({ pan: false });
      if (map.getZoom() < 1.5) map.fitBounds(world, { animate: false });
    });
    resize.observe(element);
    return () => {
      resize.disconnect();
      map.remove();
      instance.current = null;
    };
  }, [lang, tr, paused]);

  useEffect(() => {
    const map = instance.current!;
    const { target } = view;
    const animate = !paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (target === "world") map.fitBounds(world, { animate });
    else if (target === "visited") {
      map.fitBounds(visited, { padding: [36, 92], maxZoom: 5, animate });
    } else map.setView([target.lat, target.lng], 6.3, { animate });
  }, [view, lang, tr, paused]);

  return <div ref={host} className="travel-map" aria-label={tr ? "Dünya haritası" : "World map"} />;
}
