import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, Navigation, Phone, Mail, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/company';

export default function LocationSection() {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [mapReady, setMapReady] = useState(false);

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    const { lat, lng } = COMPANY_INFO.coordinates;

    const map = L.map(mapContainerRef.current, {
      center: [lat, lng],
      zoom: 13,
      scrollWheelZoom: false,
      attributionControl: true,
    });

    // Subtle OpenStreetMap layer with custom CSS desaturation in index.css
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    // Subtle industrial zone radius indicator
    L.circle([lat, lng], {
      color: '#17251E',
      fillColor: '#C8E66B',
      fillOpacity: 0.22,
      weight: 1.5,
      radius: 900,
    }).addTo(map);

    const customPin = L.divIcon({
      className: 'array-custom-leaflet-pin',
      html: `<div style="width:22px;height:22px;border-radius:9999px;background:#C8E66B;border:3px solid #17251E;box-shadow:0 4px 14px rgba(23,37,30,0.45);"></div>`,
      iconSize: [22, 22],
      iconAnchor: [11, 11],
      popupAnchor: [0, -14],
    });

    const marker = L.marker([lat, lng], { icon: customPin }).addTo(map);
    marker.bindPopup(
      `<div style="padding:14px 16px;min-width:220px;font-family:Manrope,sans-serif;">
        <div style="font-family:Sora,sans-serif;font-weight:700;font-size:14px;color:#17251E;">${COMPANY_INFO.legalName}</div>
        <div style="font-size:12px;color:#323D35;margin-top:4px;line-height:1.45;">Gadpadar, Kachchh, Gandhidham, Gujarat 370240</div>
        <a href="${COMPANY_INFO.googleMapsDirectionsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin-top:10px;padding:6px 10px;background:#C8E66B;color:#17251E;font-weight:700;font-size:11px;text-decoration:none;">Open in Google Maps</a>
      </div>`
    );

    mapInstanceRef.current = map;
    setMapReady(true);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  const handleRecenter = () => {
    if (!mapInstanceRef.current) return;
    mapInstanceRef.current.setView(
      [COMPANY_INFO.coordinates.lat, COMPANY_INFO.coordinates.lng],
      13,
      { animate: true }
    );
  };

  return (
    <section
      id="location"
      className="bg-[#F3F0E7] text-[#17251E] py-20 sm:py-28 lg:py-32 border-t border-[#17251E]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 border-b border-[#17251E]/15">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#323D35]">
              06 · Headquarters &amp; Dispatch
            </p>
            <h2 className="font-display text-4xl sm:text-5xl font-extrabold tracking-[-0.03em] leading-[1.02] text-[#17251E] text-balance">
              Rooted in Gandhidham, Kutch.
            </h2>
          </div>

          <button
            type="button"
            onClick={handleRecenter}
            className="self-start lg:self-auto px-4 py-2.5 border border-[#17251E]/25 text-xs font-semibold text-[#17251E] hover:bg-[#17251E] hover:text-[#F3F0E7] transition-colors cursor-pointer"
          >
            Recenter Headquarters Pin
          </button>
        </div>

        <div className="pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Interactive Leaflet Map */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[440px] bg-[#E3DFD3] border border-[#17251E]/20 overflow-hidden array-leaflet-container">
            <div
              ref={mapContainerRef}
              className="w-full h-full min-h-[360px] sm:min-h-[440px] z-0"
              aria-label="Interactive map showing Array Industries LLP headquarters in Gandhidham, Gujarat"
            />
            {!mapReady && (
              <div className="absolute inset-0 flex items-center justify-center bg-[#E3DFD3] text-sm text-[#323D35]">
                Loading interactive map...
              </div>
            )}
          </div>

          {/* Architectural Location Card */}
          <div className="lg:col-span-5 bg-[#17251E] text-[#F3F0E7] p-7 sm:p-10 flex flex-col justify-between gap-8 border border-[#323D35]">
            <div className="space-y-6">
              <div className="pb-5 border-b border-[#323D35]">
                <p className="font-mono text-xs text-[#C8E66B]">
                  Registered Corporate Office · LLPIN {COMPANY_INFO.llpin}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold mt-2">
                  {COMPANY_INFO.legalName}
                </h3>
              </div>

              <div className="space-y-5 text-sm sm:text-[15px]">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-4 h-4 text-[#C8E66B] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F3F0E7]">Address</p>
                    <p className="text-[#F3F0E7]/75 mt-1 leading-relaxed">
                      {COMPANY_INFO.registeredAddress}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-4 h-4 text-[#C8E66B] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#F3F0E7]">Telephone</p>
                    <p>
                      <a
                        href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                        className="text-[#F3F0E7]/85 hover:text-[#C8E66B] transition-colors"
                      >
                        {COMPANY_INFO.phonePrimary}
                      </a>
                      <span className="text-xs text-[#F3F0E7]/50 ml-2">
                        (General &amp; Distribution)
                      </span>
                    </p>
                    <p>
                      <a
                        href={`tel:+${COMPANY_INFO.phoneInstaResinRaw}`}
                        className="text-[#F3F0E7]/85 hover:text-[#C8E66B] transition-colors"
                      >
                        {COMPANY_INFO.phoneInstaResin}
                      </a>
                      <span className="text-xs text-[#F3F0E7]/50 ml-2">
                        (Insta Resin Direct)
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail
                    className="w-4 h-4 text-[#C8E66B] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#F3F0E7]">Email Desks</p>
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.emailCorporate}`}
                        className="text-[#F3F0E7]/85 hover:text-[#C8E66B] transition-colors break-all"
                      >
                        {COMPANY_INFO.emailCorporate}
                      </a>
                    </p>
                    <p>
                      <a
                        href={`mailto:${COMPANY_INFO.emailOrders}`}
                        className="text-[#F3F0E7]/85 hover:text-[#C8E66B] transition-colors break-all"
                      >
                        {COMPANY_INFO.emailOrders}
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#323D35] flex flex-col sm:flex-row gap-3">
              <a
                href={COMPANY_INFO.googleMapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#C8E66B] text-[#17251E] text-sm font-bold hover:bg-[#d8f08a] transition-colors whitespace-nowrap"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Google Maps Directions
              </a>
              <a
                href={COMPANY_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3.5 px-5 border border-[#323D35] text-[#F3F0E7] text-sm font-medium hover:border-[#C8E66B] transition-colors whitespace-nowrap"
              >
                View Pin
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
