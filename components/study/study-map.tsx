"use client";

import world from "@svg-maps/world";
import { Building2, MapPinned, Minus, Plus, Search, X } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";
import { CountryFlag } from "@/components/ui/flag";
import { countries, countryById } from "@/data/countries";
import { normalizeSearchValue } from "@/lib/normalize";

type MapLocation = { id: string; name: string; path: string };

export function StudyMap() {
  const [selectedId, setSelectedId] = useState("fr");
  const [query, setQuery] = useState("");
  const [zoom, setZoom] = useState(1);
  const reduceMotion = useReducedMotion();
  const selected = countryById.get(selectedId) ?? countries[0];

  const matches = useMemo(() => {
    const normalized = normalizeSearchValue(query);
    if (!normalized) return [];
    return countries.filter((country) => normalizeSearchValue(country.name).includes(normalized)).slice(0, 7);
  }, [query]);

  function selectCountry(id: string) {
    setSelectedId(id);
    setQuery("");
  }

  return (
    <div className="study-layout">
      <div className="map-card">
        <div className="map-toolbar">
          <div className="country-search">
            <Search size={18} aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Buscar país..." aria-label="Buscar país" autoComplete="off" />
            {query && <button type="button" onClick={() => setQuery("")} aria-label="Limpiar búsqueda"><X size={17} /></button>}
            {query && (
              <div className="search-results" role="listbox" aria-label="Resultados de búsqueda">
                {matches.length > 0 ? matches.map((country) => (
                  <button key={country.id} type="button" role="option" aria-selected={selectedId === country.id} onClick={() => selectCountry(country.id)}>
                    <CountryFlag iso2={country.iso2} label={country.name} /><span>{country.name}</span>
                  </button>
                )) : <p>No encontramos ese país.</p>}
              </div>
            )}
          </div>
          <div className="zoom-controls" aria-label="Controles de zoom">
            <button type="button" onClick={() => setZoom((value) => Math.max(1, value - 0.25))} disabled={zoom === 1} aria-label="Alejar mapa"><Minus size={18} /></button>
            <span>{Math.round(zoom * 100)}%</span>
            <button type="button" onClick={() => setZoom((value) => Math.min(1.75, value + 0.25))} disabled={zoom === 1.75} aria-label="Acercar mapa"><Plus size={18} /></button>
          </div>
        </div>

        <div className="world-map-wrap">
          <svg className="world-map" viewBox={world.viewBox} role="img" aria-labelledby="map-title map-description">
            <title id="map-title">Mapa mundial interactivo</title>
            <desc id="map-description">Selecciona uno de los 52 países del temario para consultar sus datos.</desc>
            <g className="world-map__paths" transform={`translate(505 333) scale(${zoom}) translate(-505 -333)`}>
              {(world.locations as MapLocation[]).map((location) => {
                const country = countryById.get(location.id);
                const active = Boolean(country);
                const selectedPath = location.id === selectedId;
                return (
                  <path
                    key={location.id}
                    d={location.path}
                    className={`${active ? "is-active" : "is-muted"}${selectedPath ? " is-selected" : ""}`}
                    tabIndex={active ? 0 : -1}
                    role={active ? "button" : undefined}
                    aria-label={active ? `Seleccionar ${country?.name}` : undefined}
                    onClick={() => active && selectCountry(location.id)}
                    onKeyDown={(event) => {
                      if (active && (event.key === "Enter" || event.key === " ")) {
                        event.preventDefault();
                        selectCountry(location.id);
                      }
                    }}
                  >
                    <title>{country?.name ?? location.name}</title>
                  </path>
                );
              })}
            </g>
          </svg>
          <div className="map-legend"><span><i className="legend-active" /> Temario</span><span><i className="legend-selected" /> Seleccionado</span></div>
        </div>
      </div>

      <motion.aside key={selected.id} className="country-panel" initial={reduceMotion ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.24 }} aria-live="polite">
        <div className="country-panel__head"><CountryFlag iso2={selected.iso2} label={selected.name} large /><div><span className="eyebrow">País seleccionado</span><h2>{selected.name}</h2></div></div>
        <dl className="country-facts">
          <div><dt><Building2 size={20} /> Capital</dt><dd>{selected.capital}</dd></div>
          <div><dt><MapPinned size={20} /> Región geográfica</dt><dd>{selected.geographicLocation}</dd></div>
          <div><dt><span className="city-icon" aria-hidden="true">▥</span> Ciudades principales</dt><dd>{selected.majorCities.join(", ")}</dd></div>
        </dl>
        <p className="country-panel__tip">También puedes recorrer el mapa con Tab y seleccionar con Enter.</p>
      </motion.aside>
    </div>
  );
}
