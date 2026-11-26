import { FormEvent, useMemo, useState } from 'react';
import {
  Search,
  Phone,
  Mail,
  MessageSquare,
  Navigation,
  MapPin,
  Plus,
  Trash2,
  RotateCcw,
  Copy,
  Check,
  X,
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { INDIA_MAP_VIEWBOX, INDIA_STATES } from '../data/indiaMapData';
import {
  DistributorLocation,
  loadDistributors,
  resetDistributorsToDefault,
  saveDistributors,
} from '../data/distributors';
import { COMPANY_INFO } from '../data/company';

interface DistributorNetworkProps {
  onOpenContactForPartnership: (stateName: string) => void;
}

const KEY_STATE_LABELS: Record<string, string> = {
  gj: 'GJ',
  mh: 'MH',
  rj: 'RJ',
  mp: 'MP',
  ka: 'KA',
  tn: 'TN',
  dl: 'DL',
  pb: 'PB',
  up: 'UP',
  wb: 'WB',
  tg: 'TG',
  ap: 'AP',
  kl: 'KL',
  as: 'AS',
};

export default function DistributorNetwork({
  onOpenContactForPartnership,
}: DistributorNetworkProps) {
  const [distributors, setDistributors] = useState<DistributorLocation[]>(() =>
    loadDistributors()
  );
  const [selectedStateId, setSelectedStateId] = useState<string>('gj');
  const [hoveredStateId, setHoveredStateId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [copiedJson, setCopiedJson] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Editable form state for adding a verified distributor entry
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newAddress, setNewAddress] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newWhatsapp, setNewWhatsapp] = useState('');
  const [newStateId, setNewStateId] = useState('gj');
  const [formError, setFormError] = useState('');

  const activeState = useMemo(
    () => INDIA_STATES.find((s) => s.id === selectedStateId) ?? INDIA_STATES[0],
    [selectedStateId]
  );

  const statesWithDistributors = useMemo(() => {
    const map = new Map<string, DistributorLocation[]>();
    for (const d of distributors) {
      const list = map.get(d.stateId) ?? [];
      list.push(d);
      map.set(d.stateId, list);
    }
    return map;
  }, [distributors]);

  const selectedEntries = statesWithDistributors.get(selectedStateId) ?? [];

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const matchingStates = INDIA_STATES.filter(
      (s) =>
        s.name.toLowerCase().includes(q) || s.id.toLowerCase() === q
    ).map((s) => ({
      type: 'state' as const,
      stateId: s.id,
      label: s.name,
      sub: `${statesWithDistributors.get(s.id)?.length ?? 0} listed`,
    }));

    const matchingCities = distributors
      .filter(
        (d) =>
          d.city.toLowerCase().includes(q) ||
          d.name.toLowerCase().includes(q) ||
          d.stateName.toLowerCase().includes(q)
      )
      .map((d) => ({
        type: 'distributor' as const,
        stateId: d.stateId,
        label: `${d.city} — ${d.name}`,
        sub: d.stateName,
      }));

    return [...matchingCities, ...matchingStates].slice(0, 6);
  }, [searchQuery, distributors, statesWithDistributors]);

  const handleAddDistributor = (e: FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newCity.trim() || !newAddress.trim() || !newPhone.trim()) {
      setFormError('Please enter distributor name, city, address, and phone number.');
      return;
    }
    const targetState = INDIA_STATES.find((s) => s.id === newStateId);
    if (!targetState) return;

    const cleanPhoneDigits = newWhatsapp.trim()
      ? newWhatsapp.replace(/\D/g, '')
      : newPhone.replace(/\D/g, '');

    const entry: DistributorLocation = {
      id: `dist-${Date.now()}`,
      stateId: targetState.id,
      stateName: targetState.name,
      name: newName.trim(),
      role: 'Authorized Regional Distributor',
      city: newCity.trim(),
      address: newAddress.trim(),
      phone: newPhone.trim(),
      email: newEmail.trim() || COMPANY_INFO.emailCorporate,
      whatsapp: cleanPhoneDigits || COMPANY_INFO.phonePrimaryRaw,
      directionsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${newAddress.trim()}, ${newCity.trim()}, ${targetState.name}, India`
      )}`,
      productsCovered: ['Lamiclean', 'Bond Clean', 'Fire Guard', 'Insta Resin'],
      svgX: targetState.cx,
      svgY: targetState.cy,
      verified: false,
    };

    const next = [...distributors, entry];
    setDistributors(next);
    saveDistributors(next);
    setSelectedStateId(targetState.id);
    setNewName('');
    setNewCity('');
    setNewAddress('');
    setNewPhone('');
    setNewEmail('');
    setNewWhatsapp('');
    setFormError('');
    setIsEditorOpen(false);
  };

  const handleDeleteEntry = (id: string) => {
    const next = distributors.filter((d) => d.id !== id);
    setDistributors(next);
    saveDistributors(next);
  };

  const handleResetDefaults = () => {
    const defaults = resetDistributorsToDefault();
    setDistributors(defaults);
    setSelectedStateId('gj');
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(distributors, null, 2));
      setCopiedJson(true);
      setTimeout(() => setCopiedJson(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section
      id="network"
      className="bg-[#17251E] text-[#F3F0E7] py-20 sm:py-28 lg:py-32 border-t border-[#323D35] relative overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Search Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#323D35]">
          <div className="max-w-2xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-widest text-[#C8E66B]">
              03 · India Distribution Network
            </p>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-[-0.03em] leading-[0.98] text-[#F3F0E7] text-balance">
              Pan-India Dispatch. Direct From Kutch.
            </h2>
            <p className="text-sm sm:text-base text-[#F3F0E7]/75 max-w-xl leading-relaxed">
              Select any Indian state or Electric Lime hub marker to inspect
              verified distribution contacts, direct dispatch details, or manage
              regional distributor entries.
            </p>
          </div>

          {/* Search & Editable Network Controls */}
          <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative w-full sm:w-80">
              <Search
                className="w-4 h-4 text-[#F3F0E7]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search state or city (e.g. Gujarat)..."
                aria-label="Search distributor state or city"
                className="w-full pl-10 pr-4 py-3 bg-[#203128] border border-[#323D35] text-sm text-[#F3F0E7] placeholder:text-[#F3F0E7]/45 focus:border-[#C8E66B] focus:outline-none"
              />

              {searchResults.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-1 z-30 bg-[#F3F0E7] text-[#17251E] border border-[#323D35] shadow-xl divide-y divide-[#17251E]/10">
                  {searchResults.map((res, idx) => (
                    <button
                      key={`${res.stateId}-${idx}`}
                      type="button"
                      onClick={() => {
                        setSelectedStateId(res.stateId);
                        setSearchQuery('');
                      }}
                      className="w-full px-4 py-2.5 text-left hover:bg-[#C8E66B]/30 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                    >
                      <span className="text-sm font-medium truncate">
                        {res.label}
                      </span>
                      <span className="text-xs font-mono text-[#323D35] shrink-0">
                        {res.sub}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setNewStateId(selectedStateId);
                setIsEditorOpen((prev) => !prev);
              }}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#323D35] text-xs font-semibold text-[#F3F0E7] hover:border-[#C8E66B] hover:text-[#C8E66B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              {isEditorOpen ? 'Close Directory Editor' : 'Manage Distributors'}
            </button>
          </div>
        </div>

        {/* Editable Network Drawer / Inline Panel */}
        <AnimatePresence>
          {isEditorOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mt-8 p-6 sm:p-8 bg-[#F3F0E7] text-[#17251E] border border-[#323D35]"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#17251E]/15">
                <div>
                  <h3 className="font-display text-xl font-bold">
                    Editable Distributor Directory
                  </h3>
                  <p className="text-xs sm:text-sm text-[#323D35] mt-1">
                    Add verified regional partners locally or export JSON to
                    update <code className="font-mono">src/data/distributors.ts</code>.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#17251E]/25 text-xs font-semibold hover:bg-[#17251E] hover:text-[#F3F0E7] transition-colors cursor-pointer"
                  >
                    {copiedJson ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    {copiedJson ? 'Copied JSON' : 'Copy JSON'}
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#17251E]/25 text-xs font-semibold hover:bg-[#17251E] hover:text-[#F3F0E7] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Reset to Verified
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditorOpen(false)}
                    aria-label="Close editor"
                    className="p-2 hover:bg-[#17251E]/10 cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <form
                onSubmit={handleAddDistributor}
                className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    State / Territory *
                  </label>
                  <select
                    value={newStateId}
                    onChange={(e) => setNewStateId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  >
                    {INDIA_STATES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Distributor Name *
                  </label>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="e.g. Shree Panel Distributors"
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    City *
                  </label>
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="e.g. Ahmedabad"
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-1">
                  <label className="block text-xs font-semibold mb-1.5">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Full commercial address"
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    value={newPhone}
                    onChange={(e) => setNewPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1.5">
                    Email / WhatsApp (Optional)
                  </label>
                  <input
                    type="email"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    placeholder="partner@domain.in"
                    className="w-full px-3 py-2.5 bg-white border border-[#17251E]/25 text-sm"
                  />
                </div>

                {formError && (
                  <p className="sm:col-span-2 lg:col-span-3 text-xs font-semibold text-red-700">
                    {formError}
                  </p>
                )}

                <div className="sm:col-span-2 lg:col-span-3 flex justify-end pt-2">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#17251E] text-[#C8E66B] text-sm font-semibold hover:bg-[#323D35] transition-colors cursor-pointer"
                  >
                    Save Distributor to Map
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Interactive India Map + Warm Ivory Distributor Detail Panel */}
        <div className="pt-10 lg:pt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Interactive India SVG Map */}
          <div className="lg:col-span-7 bg-[#14201A] border border-[#323D35] p-4 sm:p-6 lg:p-8 relative">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#323D35]/70 mb-4">
              <div className="flex items-center gap-4 text-xs text-[#F3F0E7]/75">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C8E66B]" />
                  Verified Distribution Hub
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 border border-[#F3F0E7]/60 bg-[#323D35]" />
                  Selected State
                </span>
              </div>
              <span className="font-mono text-xs text-[#C8E66B] tabular-nums">
                {hoveredStateId
                  ? INDIA_STATES.find((s) => s.id === hoveredStateId)?.name
                  : activeState.name}
              </span>
            </div>

            <div className="relative w-full max-w-[560px] mx-auto select-none">
              <svg
                viewBox={INDIA_MAP_VIEWBOX}
                role="img"
                aria-label="Interactive India Distributor Network Map"
                className="w-full h-auto overflow-visible"
              >
                {/* All 36 Indian States & UTs */}
                {INDIA_STATES.map((state) => {
                  const isSelected = state.id === selectedStateId;
                  const isHovered = state.id === hoveredStateId;
                  const hasDistributors = statesWithDistributors.has(state.id);

                  let fill = '#1E2D25';
                  if (hasDistributors) fill = '#2A3F33';
                  if (isHovered) fill = '#323D35';
                  if (isSelected) fill = '#3B4D41';

                  return (
                    <path
                      key={state.id}
                      d={state.path}
                      fill={fill}
                      stroke={isSelected ? '#C8E66B' : '#F3F0E7'}
                      strokeOpacity={isSelected ? 1 : 0.42}
                      strokeWidth={isSelected ? 1.4 : 0.65}
                      strokeLinejoin="round"
                      onClick={() => setSelectedStateId(state.id)}
                      onMouseEnter={() => setHoveredStateId(state.id)}
                      onMouseLeave={() => setHoveredStateId(null)}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${state.name}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedStateId(state.id);
                        }
                      }}
                      className="cursor-pointer transition-colors duration-150 focus:outline-none"
                    />
                  );
                })}

                {/* Clean State Abbreviation Labels */}
                {INDIA_STATES.map((state) => {
                  const code = KEY_STATE_LABELS[state.id];
                  if (!code) return null;
                  const isSelected = state.id === selectedStateId;
                  return (
                    <text
                      key={`label-${state.id}`}
                      x={state.cx}
                      y={state.cy}
                      textAnchor="middle"
                      dominantBaseline="central"
                      pointerEvents="none"
                      className="font-mono text-[8.5px] font-medium select-none"
                      fill={isSelected ? '#C8E66B' : '#F3F0E7'}
                      fillOpacity={isSelected ? 1 : 0.55}
                    >
                      {code}
                    </text>
                  );
                })}

                {/* Electric Lime Markers for Distributor Locations */}
                {distributors.map((dist, idx) => {
                  const fallbackState = INDIA_STATES.find(
                    (s) => s.id === dist.stateId
                  );
                  const mx = dist.svgX ?? fallbackState?.cx ?? 50;
                  const my = dist.svgY ?? fallbackState?.cy ?? 340;
                  const isActiveState = dist.stateId === selectedStateId;

                  return (
                    <g
                      key={dist.id}
                      transform={`translate(${mx}, ${my})`}
                      onClick={() => setSelectedStateId(dist.stateId)}
                      className="cursor-pointer"
                    >
                      {!prefersReducedMotion && (
                        <circle
                          r={isActiveState ? 13 : 9}
                          fill="#C8E66B"
                          fillOpacity={0.22}
                        >
                          <animate
                            attributeName="r"
                            values="6;15;6"
                            dur={`${2.6 + idx * 0.4}s`}
                            repeatCount="indefinite"
                          />
                          <animate
                            attributeName="opacity"
                            values="0.5;0;0.5"
                            dur={`${2.6 + idx * 0.4}s`}
                            repeatCount="indefinite"
                          />
                        </circle>
                      )}
                      <circle
                        r={5.5}
                        fill="#C8E66B"
                        stroke="#17251E"
                        strokeWidth={1.75}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Quick Mobile / Touch State Selector Strip */}
            <div className="mt-4 pt-4 border-t border-[#323D35]/70 flex flex-wrap items-center gap-2">
              <span className="text-xs text-[#F3F0E7]/55 mr-1">Quick Jump:</span>
              {['gj', 'mh', 'dl', 'ka', 'tn', 'rj', 'pb', 'wb'].map((stId) => {
                const st = INDIA_STATES.find((s) => s.id === stId);
                if (!st) return null;
                const active = selectedStateId === stId;
                const hasHub = statesWithDistributors.has(stId);
                return (
                  <button
                    key={stId}
                    type="button"
                    onClick={() => setSelectedStateId(stId)}
                    className={`px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#C8E66B] text-[#17251E] font-semibold'
                        : hasHub
                          ? 'border border-[#C8E66B]/60 text-[#C8E66B]'
                          : 'border border-[#323D35] text-[#F3F0E7]/75 hover:border-[#F3F0E7]/60'
                    }`}
                  >
                    {st.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Warm Ivory Side Panel / Distributor Popup */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedStateId}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#F3F0E7] text-[#17251E] p-6 sm:p-8 border border-[#323D35]"
              >
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#17251E]/15">
                  <div>
                    <p className="font-mono text-xs text-[#323D35]">
                      Region Directory · {activeState.id.toUpperCase()}
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#17251E] mt-1">
                      {activeState.name}
                    </h3>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#17251E] tabular-nums pt-1">
                    {selectedEntries.length}{' '}
                    {selectedEntries.length === 1 ? 'Hub' : 'Hubs'}
                  </span>
                </div>

                {selectedEntries.length > 0 ? (
                  <div className="divide-y divide-[#17251E]/15">
                    {selectedEntries.map((entry) => (
                      <div key={entry.id} className="py-6 space-y-4 first:pt-5 last:pb-2">
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <p className="text-xs font-medium text-[#323D35]">
                              {entry.role}
                            </p>
                            <h4 className="font-display text-lg sm:text-xl font-bold text-[#17251E] mt-0.5">
                              {entry.name}
                            </h4>
                          </div>
                          {!entry.verified && (
                            <button
                              type="button"
                              onClick={() => handleDeleteEntry(entry.id)}
                              aria-label={`Remove ${entry.name}`}
                              className="p-1.5 text-[#323D35] hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                        <div className="space-y-2 text-sm text-[#17251E]/85">
                          <div className="flex items-start gap-2.5">
                            <MapPin
                              className="w-4 h-4 text-[#323D35] mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <div>
                              <span className="font-semibold">{entry.city}</span>
                              <span className="block text-[#17251E]/75">
                                {entry.address}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <Phone
                              className="w-4 h-4 text-[#323D35] shrink-0"
                              aria-hidden="true"
                            />
                            <a
                              href={`tel:${entry.phone.replace(/\s+/g, '')}`}
                              className="font-medium hover:underline"
                            >
                              {entry.phone}
                            </a>
                          </div>

                          <div className="flex items-center gap-2.5">
                            <Mail
                              className="w-4 h-4 text-[#323D35] shrink-0"
                              aria-hidden="true"
                            />
                            <a
                              href={`mailto:${entry.email}`}
                              className="font-medium hover:underline break-all"
                            >
                              {entry.email}
                            </a>
                          </div>
                        </div>

                        <p className="text-xs font-mono text-[#323D35]">
                          Supplied Formulations: {entry.productsCovered.join(' · ')}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                          <a
                            href={`https://wa.me/${entry.whatsapp}?text=${encodeURIComponent(
                              `Hi ${entry.name}, I would like to enquire about Array Industries products in ${entry.city}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#C8E66B] text-[#17251E] text-xs font-bold hover:bg-[#d8f08a] transition-colors whitespace-nowrap"
                          >
                            <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                            WhatsApp Desk
                          </a>

                          <a
                            href={entry.directionsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-[#17251E] text-[#F3F0E7] text-xs font-semibold hover:bg-[#323D35] transition-colors whitespace-nowrap"
                          >
                            <Navigation className="w-3.5 h-3.5 text-[#C8E66B]" aria-hidden="true" />
                            Get Directions
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-7 space-y-5">
                    <p className="text-sm sm:text-[15px] text-[#17251E]/85 leading-relaxed">
                      No regional stockist is publicly listed for{' '}
                      <strong>{activeState.name}</strong> yet. All commercial,
                      bulk (2L–50L), and mill resin orders in {activeState.name}{' '}
                      are fulfilled directly via our corporate dispatch hub in
                      Gandhidham, Gujarat.
                    </p>

                    <div className="p-4 bg-white/60 border border-[#17251E]/15 space-y-2 text-sm">
                      <p className="font-display font-bold text-[#17251E]">
                        Direct Corporate Dispatch — {COMPANY_INFO.headquartersShort}
                      </p>
                      <p className="text-xs text-[#323D35]">
                        {COMPANY_INFO.registeredAddress}
                      </p>
                      <div className="flex flex-wrap gap-x-5 gap-y-1 pt-1 font-medium text-xs">
                        <a
                          href={`tel:+${COMPANY_INFO.phonePrimaryRaw}`}
                          className="hover:underline"
                        >
                          {COMPANY_INFO.phonePrimary}
                        </a>
                        <a
                          href={`mailto:${COMPANY_INFO.emailCorporate}`}
                          className="hover:underline"
                        >
                          {COMPANY_INFO.emailCorporate}
                        </a>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={`https://wa.me/${COMPANY_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
                          `Hi Array Industries, I am enquiring for product supply / dealership in ${activeState.name}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#C8E66B] text-[#17251E] text-xs font-bold hover:bg-[#d8f08a] transition-colors whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        Order for {activeState.name}
                      </a>

                      <button
                        type="button"
                        onClick={() => onOpenContactForPartnership(activeState.name)}
                        className="inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#17251E] text-[#F3F0E7] text-xs font-semibold hover:bg-[#323D35] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Apply as Distributor
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
