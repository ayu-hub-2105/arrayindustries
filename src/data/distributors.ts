export interface DistributorLocation {
  id: string;
  stateId: string;
  stateName: string;
  name: string;
  role: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  whatsapp: string;
  directionsUrl: string;
  productsCovered: string[];
  svgX?: number;
  svgY?: number;
  verified: boolean;
}

const STORAGE_KEY = 'array_industries_distributors_v1';

/**
 * Editable Distributor Directory.
 * Only verified Array Industries LLP locations from official records are preloaded.
 * Add regional distributor entries directly here or via the interactive Network Editor.
 */
export const DEFAULT_DISTRIBUTORS: DistributorLocation[] = [
  {
    id: 'array-hq-gujarat',
    stateId: 'gj',
    stateName: 'Gujarat',
    name: 'Array Industries LLP — Corporate & National Distribution Hub',
    role: 'Headquarters · Direct Factory Dispatch & Distribution Desk',
    city: 'Gandhidham (Kachchh)',
    address:
      'Plot No. D 25, S. No. 98, Sharma Resort, Gadpadar, Kachchh, Gandhidham, Gujarat 370240',
    phone: '+91 96383 64848',
    email: 'info@arrayindustries.in',
    whatsapp: '919638364848',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Gadpadar,+Gandhidham,+Gujarat+370240,+India',
    productsCovered: ['Lamiclean', 'Bond Clean', 'Fire Guard', 'Insta Resin'],
    svgX: 35,
    svgY: 344,
    verified: true,
  },
  {
    id: 'array-insta-resin-desk',
    stateId: 'gj',
    stateName: 'Gujarat',
    name: 'Array Industries — Insta Resin Technical & Bulk Supply Desk',
    role: 'Industrial Resin & Mill Direct Orders',
    city: 'Gandhidham (Kachchh)',
    address:
      'Gadpadar Industrial Corridor, Kachchh, Gandhidham, Gujarat 370240 (Orders: lamicleanindia@gmail.com)',
    phone: '+91 93222 86098',
    email: 'lamicleanindia@gmail.com',
    whatsapp: '919322286098',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Gadpadar,+Gandhidham,+Gujarat+370240,+India',
    productsCovered: ['Insta Resin (UF / MUF / PF)', 'Fire Guard', 'Bulk 2L–50L Lamiclean'],
    svgX: 46,
    svgY: 350,
    verified: true,
  },
];

export function loadDistributors(): DistributorLocation[] {
  if (typeof window === 'undefined') return DEFAULT_DISTRIBUTORS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_DISTRIBUTORS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return DEFAULT_DISTRIBUTORS;
  } catch {
    return DEFAULT_DISTRIBUTORS;
  }
}

export function saveDistributors(entries: DistributorLocation[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Ignore storage quota issues gracefully
  }
}

export function resetDistributorsToDefault(): DistributorLocation[] {
  if (typeof window !== 'undefined') {
    window.localStorage.removeItem(STORAGE_KEY);
  }
  return DEFAULT_DISTRIBUTORS;
}
