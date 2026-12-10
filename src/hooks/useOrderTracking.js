import { useEffect, useState } from 'react';
import { USE_API, WS_URL } from '../config/env';
import { getToken } from '../api/client';

/** Live order status + rider location over WebSocket, with exponential-backoff reconnect. */
export function useOrderTracking(orderId) {
  const [live, setLive] = useState({ status: null, location: null });
  useEffect(() => {
    const token = getToken();
    if (!USE_API || !token || !orderId) return;
    let ws, timer, retry = 0, closed = false;
    const open = () => {
      ws = new WebSocket(`${WS_URL}/v1/ws/orders/${orderId}?token=${token}`);
      ws.onopen = () => { retry = 0; };
      ws.onmessage = (e) => {
        const m = JSON.parse(e.data);
        setLive((p) => ({
          status: m.status ?? p.status,
          location: m.type === 'location' ? { lat: m.lat, lng: m.lng } : (m.location ?? p.location),
        }));
      };
      ws.onclose = () => { if (!closed) timer = setTimeout(open, Math.min(30000, 1000 * 2 ** retry++)); };
    };
    open();
    return () => { closed = true; clearTimeout(timer); ws && ws.close(); };
  }, [orderId]);
  return live;
}
