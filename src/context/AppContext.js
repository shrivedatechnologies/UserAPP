import React, { useState, useEffect, useCallback, createContext, useContext } from 'react';
import { AppState } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Ctx = createContext();

export const useApp = () => useContext(Ctx);

const KEY = 'tiffin:v1';

export function AppProvider({ children }) {
  const [ready, setReady] = useState(false);
  const [db, setDb] = useState({ users: [], user: null, activeOrder: null, vip: null });
  const [cardUnlocked, setCardUnlocked] = useState(false);
  const [pending, setPending] = useState(null); // payment in progress

  useEffect(() => {
    AsyncStorage.getItem(KEY).then((raw) => { if (raw) setDb(JSON.parse(raw)); }).finally(() => setReady(true));
  }, []);
  const save = useCallback((patch) => setDb((p) => {
    const n = { ...p, ...patch }; AsyncStorage.setItem(KEY, JSON.stringify(n)); return n;
  }), []);

  // Re-lock VIP card whenever app leaves foreground
  useEffect(() => {
    const s = AppState.addEventListener('change', (st) => { if (st !== 'active') setCardUnlocked(false); });
    return () => s.remove();
  }, []);

  const v = { ...db, ready, save, cardUnlocked, setCardUnlocked, pending, setPending };
  return <Ctx.Provider value={v}>{children}</Ctx.Provider>;
}
