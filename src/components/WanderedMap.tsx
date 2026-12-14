import { useMemo, useRef } from "react";
import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";
import { Link, useNavigate } from "react-router-dom";
import { useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { mapPins } from "@/data/posts";
import "leaflet/dist/leaflet.css";

const createPin = (index: number, planned = false) =>
  L.divIcon({
    className: "",
    html: `<svg class="map-pin" style="animation-delay:${index * 120}ms" width="24" height="33" viewBox="-1 -1 30 40" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 0C6.3 0 0 6.3 0 14c0 10.5 14 24 14 24s14-13.5 14-24c0-7.7-6.3-14-14-14z" ${
        planned
          ? 'fill="hsl(30 33% 96%)" stroke="hsl(16 50% 48%)" stroke-width="2.5" stroke-dasharray="4 2.5"'
          : 'fill="hsl(16 50% 48%)" stroke="hsl(30 33% 96%)" stroke-width="1.5"'
      }/>
      <circle cx="14" cy="14" r="5" fill="${planned ? "hsl(16 50% 48%)" : "hsl(30 33% 96%)"}"/>
    </svg>`,
    iconSize: [24, 33],
    iconAnchor: [12, 32],
    tooltipAnchor: [0, -30],
  });

const WanderedMap = () => {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(mapRef, { once: true, amount: 0.4 });

  const bounds = useMemo(
    () => L.latLngBounds(mapPins.map((p) => [p.lat, p.lng] as [number, number])),
    []
  );
  const icons = useMemo(() => mapPins.map((p, i) => createPin(i, p.planned)), []);

  if (mapPins.length === 0) return null;

  const visited = mapPins.filter((p) => !p.planned).length;
  const planned = mapPins.length - visited;

  return (
    <section
      id="wandered-to"
      aria-labelledby="wandered-to-title"
      className="container scroll-mt-20 pb-20"
    >
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <span className="mb-1 block font-body text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Every pin is a story
          </span>
          <h2
            id="wandered-to-title"
            className="font-heading text-3xl font-bold text-foreground md:text-4xl"
          >
            Wandered to
          </h2>
        </div>
        <span className="hidden shrink-0 font-body text-xs tracking-[0.16em] text-muted-foreground sm:block">
          {visited} {visited === 1 ? "place" : "places"} so far
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-border bg-secondary/30">
        {/* isolate keeps Leaflet's high z-indexes underneath the sticky header */}
        <div
          ref={mapRef}
          data-in-view={inView}
          className="wandered-map relative isolate aspect-square sm:aspect-[16/10] lg:aspect-[21/9]"
        >
          <MapContainer
            bounds={bounds}
            boundsOptions={{ padding: [36, 36] }}
            zoomSnap={0.5}
            minZoom={3}
            scrollWheelZoom={false}
            // On phones one finger should scroll the page; pinch still moves the map.
            dragging={!L.Browser.mobile}
            attributionControl={false}
            className="h-full w-full"
          >
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {mapPins.map((pin, i) => (
              <Marker
                key={`${pin.slug}-${pin.name}`}
                position={[pin.lat, pin.lng]}
                icon={icons[i]}
                // Keyboard and screen reader users get the list of links below.
                keyboard={false}
                riseOnHover
                eventHandlers={{ click: () => navigate(`/post/${pin.slug}`) }}
              >
                <Tooltip direction="top" className="map-note">
                  <strong>{pin.name}</strong>
                  <span>{pin.title}</span>
                </Tooltip>
              </Marker>
            ))}
          </MapContainer>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2.5 border-t border-border px-4 py-4 md:px-5">
          {mapPins.map((pin) => (
            <li key={`${pin.slug}-${pin.name}`}>
              <Link
                to={`/post/${pin.slug}`}
                title={pin.title}
                className="inline-flex items-center gap-1.5 font-body text-xs uppercase tracking-[0.12em] text-muted-foreground transition-colors hover:text-primary"
              >
                <MapPin
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-primary"
                  strokeDasharray={pin.planned ? "3 2" : undefined}
                />
                {pin.name}
                {pin.planned && (
                  <span className="normal-case italic tracking-normal">(still calling)</span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-3 flex flex-wrap justify-between gap-x-6 gap-y-1 font-body text-xs text-muted-foreground">
        <span className="italic">
          {planned > 0 && "Dashed pins are places I haven’t reached yet."}
        </span>
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-foreground"
        >
          © OpenStreetMap contributors
        </a>
      </div>
    </section>
  );
};

export default WanderedMap;
