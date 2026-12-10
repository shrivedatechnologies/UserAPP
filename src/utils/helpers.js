import { C } from '../theme/colors';
import { ZONES } from '../constants/data';

export const zoneOf = (a) => ZONES.find((z) => z.id === a?.zone) || ZONES[0];

export const rnd = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join('');

export const DAY = 86400000;

export const fmtDate = (t) => new Date(t).toLocaleDateString('en-IN', { month: '2-digit', year: '2-digit' });

export const vipStatus = (v) => {
  const left = (v.expiresAt - Date.now()) / DAY;
  if (left <= 0 || v.tiffinsLeft <= 0) return { key: 'expired', color: C.red, label: 'Expired' };
  if (left <= 5 || v.tiffinsLeft <= 4) return { key: 'near', color: C.gold, label: 'Expiring soon' };
  return { key: 'active', color: '#2FBF8A', label: 'Active' };
};
