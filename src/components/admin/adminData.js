// Shared helpers for admin list pages (Career, Leads, …).
import { useEffect, useState } from 'react';
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore';
import { db } from '../../config/firebase';

export const formatDate = (ts) =>
  ts?.toDate
    ? ts.toDate().toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '—';

/** Live, newest-first view of a Firestore collection. */
export function useCollection(name) {
  const [state, setState] = useState({ items: [], loading: true, error: null });

  useEffect(() => {
    const q = query(collection(db, name), orderBy('createdAt', 'desc'));
    return onSnapshot(
      q,
      (snap) => setState({ items: snap.docs.map((d) => ({ id: d.id, ...d.data() })), loading: false, error: null }),
      (err) => {
        console.error(`Failed to load ${name}:`, err);
        setState({ items: [], loading: false, error: err });
      }
    );
  }, [name]);

  return state;
}

export function toCsv(rows, columns) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [columns.map((c) => esc(c.label)).join(','), ...rows.map((r) => columns.map((c) => esc(c.get(r))).join(','))].join('\n');
}

export function downloadCsv(filename, csv) {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}
