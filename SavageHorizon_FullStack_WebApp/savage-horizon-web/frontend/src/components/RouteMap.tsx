"use client";

import { useEffect, useRef, useState } from "react";
import type LType from "leaflet";
import { NAIROBI_HUB, type Destination } from "@/data/destinations";
import { Navigation, Clock, Route as RouteIcon } from "lucide-react";

interface RouteMapProps {
  destination: Destination;
}

export default function RouteMap({ destination }: RouteMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LType.Map | null>(null);
  const layerGroupRef = useRef<LType.LayerGroup | null>(null);
  const [liveStats, setLiveStats] = useState<{ km: number; hrs: string; source: string } | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const L = (await import("leaflet")).default;
      if (!active || !mapContainerRef.current) return;

      if (!mapRef.current) {
        mapRef.current = L.map(mapContainerRef.current, {
          zoomControl: true,
          scrollWheelZoom: false,
        }).setView([NAIROBI_HUB.lat, NAIROBI_HUB.lng], 6);

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors",
          maxZoom: 18,
        }).addTo(mapRef.current);

        layerGroupRef.current = L.layerGroup().addTo(mapRef.current);
      }

      const group = layerGroupRef.current!;
      group.clearLayers();

      const startIcon = L.divIcon({
        className: "",
        html: `<div style="background:#0E3B2E;color:#F6B731;border:3px solid #F5E9D2;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:11px;box-shadow:0 3px 8px rgba(0,0,0,0.4);">N</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });

      const endIcon = L.divIcon({
        className: "",
        html: `<div style="background:#E8651A;color:#FFFFFF;border:3px solid #F5E9D2;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:12px;box-shadow:0 3px 8px rgba(0,0,0,0.4);">★</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      L.marker([NAIROBI_HUB.lat, NAIROBI_HUB.lng], { icon: startIcon })
        .bindPopup(`<strong>${NAIROBI_HUB.name}</strong><br/>Safari departure point`)
        .addTo(group);

      L.marker([destination.lat, destination.lng], { icon: endIcon })
        .bindPopup(
          `<strong>${destination.name}</strong><br/>${destination.country}<br/>${destination.driveDurationLabel}`
        )
        .addTo(group);

      // Try OSRM public driving route for real road geometry (skip straight to fly-in arc for Victoria Falls)
      let drewOsrm = false;
      if (destination.slug !== "victoria-falls") {
        try {
          const url = `https://router.project-osrm.org/route/v1/driving/${NAIROBI_HUB.lng},${NAIROBI_HUB.lat};${destination.lng},${destination.lat}?overview=full&geometries=geojson`;
          const res = await fetch(url);
          if (res.ok) {
            const data = await res.json();
            const route = data.routes?.[0];
            if (route?.geometry?.coordinates?.length) {
              const latlngs: [number, number][] = route.geometry.coordinates.map(
                ([lng, lat]: [number, number]) => [lat, lng]
              );
              const line = L.polyline(latlngs, {
                color: "#E8651A",
                weight: 4.5,
                opacity: 0.92,
              }).addTo(group);
              mapRef.current!.fitBounds(line.getBounds(), { padding: [38, 38] });
              const km = Math.round(route.distance / 1000);
              const mins = Math.round(route.duration / 60);
              const h = Math.floor(mins / 60);
              const m = mins % 60;
              if (active) setLiveStats({ km, hrs: `${h} hrs ${m} min`, source: "OSRM live road route" });
              drewOsrm = true;
            }
          }
        } catch {
          // Graceful fallback to styled arc
        }
      }

      if (!drewOsrm) {
        const line = L.polyline(
          [
            [NAIROBI_HUB.lat, NAIROBI_HUB.lng],
            [destination.lat, destination.lng],
          ],
          { color: "#0E3B2E", weight: 3.5, dashArray: "8, 8", opacity: 0.85 }
        ).addTo(group);
        mapRef.current!.fitBounds(line.getBounds(), { padding: [44, 44] });
        if (active) {
          setLiveStats({
            km: destination.distanceFromNairobiKm,
            hrs: destination.driveDurationLabel,
            source: destination.slug === "victoria-falls" ? "Regional air corridor" : "Estimated overland corridor",
          });
        }
      }
    })();

    return () => {
      active = false;
    };
  }, [destination]);

  return (
    <div className="rounded-2xl overflow-hidden border border-sand-dark bg-white shadow-md">
      <div className="bg-forest text-sand px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <RouteIcon className="w-4 h-4 text-gold" />
          <span>OpenStreetMap Route: Nairobi → {destination.name}</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1 bg-forest-light px-2.5 py-1 rounded-full text-gold font-semibold">
            <Navigation className="w-3 h-3" />
            {liveStats ? `${liveStats.km} km` : `${destination.distanceFromNairobiKm} km`}
          </span>
          <span className="inline-flex items-center gap-1 bg-ember px-2.5 py-1 rounded-full text-white font-semibold">
            <Clock className="w-3 h-3" />
            {liveStats ? liveStats.hrs : destination.driveDurationLabel}
          </span>
        </div>
      </div>

      <div ref={mapContainerRef} className="w-full h-[320px] sm:h-[360px]" />

      <div className="px-4 py-2.5 bg-sand-light text-xs text-bush-soft flex flex-wrap items-center justify-between gap-2 border-t border-sand-dark">
        <span>
          <strong>Route Notes:</strong> {destination.routeNotes}
        </span>
        {liveStats && <span className="text-clay font-medium">{liveStats.source}</span>}
      </div>
    </div>
  );
}
