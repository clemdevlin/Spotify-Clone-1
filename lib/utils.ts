import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ----Time & duration ----
export function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';

  const totalSEconds = Math.floor(seconds);
  const hours = Math.floor(totalSEconds / 3600);
  const minutes = Math.floor((totalSEconds % 3600) / 60);
  const secs = totalSEconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }
  
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
}

// ---- Greetings ----
export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours();

  // Late night / Midnight
  if(hour < 5) return 'Good evening';
  if(hour < 12) return 'Good morning';
  if(hour < 18) return 'Good afternoon';
  return "Good evening";
}


// ---- Visual identity -----
const HEX_PALATTE = [
  '#1e3a3a',
  '#3a1e3a',
  '#3a2e1e',
  '#1e2a3a',
  '#3a1e1e',
  '#2a3a1e',
  '#1e3a2e',
  '#3a2a1e',
  '#23163a'
];

export function pickAccentHex(seed: string): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i++){
    hash = (hash * 31 + seed.charCodeAt(i)) | 0;
  }
  return HEX_PALATTE[Math.abs(hash) % HEX_PALATTE.length];
}