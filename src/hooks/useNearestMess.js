import { useEffect, useState } from 'react';
import * as Location from 'expo-location';
import { USE_API } from '../config/env';
import { api } from '../api';

/** Asks for location once, then asks the backend which mess is nearest and delivers here. */
export function useNearestMess() {
  const [s, setS] = useState({ mess: null, loading: USE_API, error: null });
  useEffect(() => {
    if (!USE_API) return;
    let off = false;
    (async () => {
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (perm.status !== 'granted') throw new Error('Turn on location to see the nearest mess.');
        const pos = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const r = await api.nearestMess(pos.coords.latitude, pos.coords.longitude);
        const mess = r.messes[0] || null;
        if (!off) setS({ mess, loading: false, error: mess ? null : 'No mess delivers to your location yet.' });
      } catch (e) {
        if (!off) setS({ mess: null, loading: false, error: e.message });
      }
    })();
    return () => { off = true; };
  }, []);
  return s;
}
