"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useState } from "react";
import { usePortfolio } from "../shell";
import { continents, coordinates, countries, places, type Place } from "./places";

const TravelMap = dynamic(() => import("./travel-map"), { ssr: false });

export default function Journal() {
  const { t, lang, tr } = usePortfolio();
  const [view, setView] = useState<{ target: "world" | "visited" | Place }>({ target: "visited" });
  const selected = typeof view.target === "object" ? view.target : null;
  const stats = [
    [countries.size, tr ? "Ülke" : "Countries"],
    [places.length, tr ? "Şehir" : "Cities"],
    [continents.size, tr ? "Kıta" : continents.size === 1 ? "Continent" : "Continents"],
  ];

  return (
    <main className="inside journal">
      <Link className="back" href="/">←　{t.home}</Link>
      <div className="journal-title">
        <h1>{t.journal}<span>.</span></h1>
        <dl>{stats.map(([count, label]) => (
          <div key={label}><dt>{label}</dt><dd>{count}</dd></div>
        ))}</dl>
      </div>
      <div className="atlas">
        <section className="box map-panel" aria-label={tr ? "Seyahat haritası" : "Travel map"}>
          <div className="map-actions">
            <button aria-pressed={view.target === "visited"} onClick={() => setView({ target: "visited" })}>
              {tr ? "Gezdiğim yerler" : "Visited"}
            </button>
            <button aria-pressed={view.target === "world"} onClick={() => setView({ target: "world" })}>
              {tr ? "Dünya" : "World"}
            </button>
          </div>
          <TravelMap view={view} onSelect={target => setView({ target })} />
        </section>
        <section className="box stops">
          <h2>{tr ? "Duraklarım" : "Places visited"}</h2>
          {places.map(place => (
            <div className="stop" key={place.slug}>
              <button aria-pressed={place === selected} onClick={() => setView({ target: place })}>
                <span className="tag">{place.country[lang]}</span>
                <strong>{place.city[lang]} <span aria-hidden="true">⌖</span></strong>
                <small>{coordinates(place)}</small>
              </button>
              <Link href={`/travel/${place.slug}`}>
                {place.city[lang]} {tr ? "günlüğü" : "journal"} ↗
              </Link>
            </div>
          ))}
          <p aria-live="polite">{selected
            ? (tr ? "Haritada seçili şehir: " : "Selected city: ") + selected.city[lang]
            : (tr ? "Haritada yakınlaşmak için bir şehir seç." : "Select a city to zoom in on the map.")}</p>
        </section>
      </div>
    </main>
  );
}
