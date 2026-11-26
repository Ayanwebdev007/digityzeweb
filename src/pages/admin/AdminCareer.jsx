import { useEffect, useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref } from 'firebase/storage';
import { db, storage } from '../../config/firebase';
import AdminLayout from '../../components/admin/AdminLayout';

const STATUSES = [
  { value: 'new', label: 'New', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'reviewing', label: 'Reviewing', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'shortlisted', label: 'Shortlisted', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'rejected', label: 'Rejected', className: 'bg-slate-100 text-slate-600 border-slate-200' },
];
const statusMeta = (value) => STATUSES.find((s) => s.value === value) ?? STATUSES[0];

const formatDate = (ts) =>
  ts?.toDate
    ? ts.toDate().toLocaleString(undefined, { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
    : '—';

function useCollection(name) {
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

function toCsv(rows, columns) {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [columns.map((c) => esc(c.label)).join(','), ...rows.map((r) => columns.map((c) => esc(c.get(r))).join(','))].join('\n');
}

function downloadCsv(filename, csv) {
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: filename });
  a.click();
  URL.revokeObjectURL(url);
}

function StateBox({ loading, error, empty, emptyText }) {
  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-brand-accent" />
      </div>
    );
  }
  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 rounded-2xl p-6 text-sm">
        <p className="font-semibold">Couldn't load data.</p>
        <p className="mt-1">
          {error.code === 'permission-denied'
            ? 'Permission denied — make sure the Firestore rules from firestore.rules are deployed.'
            : error.message}
        </p>
      </div>
    );
  }
  if (empty) {
    return (
      <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-xs px-6">
        <p className="text-slate-500 text-sm">{emptyText}</p>
      </div>
    );
  }
  return null;
}

function Applications() {
  const { items, loading, error } = useCollection('careerApplications');
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((a) => {
      if (statusFilter !== 'all' && (a.status ?? 'new') !== statusFilter) return false;
      if (!q) return true;
      return [a.fullName, a.email, a.phone, a.location, a.jobTitle, a.reference].some((v) => v?.toLowerCase().includes(q));
    });
  }, [items, statusFilter, search]);

  const counts = useMemo(() => {
    const c = { all: items.length };
    STATUSES.forEach((s) => (c[s.value] = 0));
    items.forEach((a) => (c[a.status ?? 'new'] += 1));
    return c;
  }, [items]);

  const openResume = async (app) => {
    // Open the tab synchronously so popup blockers allow it, then point it at the file.
    const win = window.open('', '_blank');
    try {
      const url = await getDownloadURL(ref(storage, app.resumePath));
      if (win) win.location.href = url;
      else window.location.href = url;
    } catch (err) {
      win?.close();
      console.error('Failed to open resume:', err);
      alert('Could not open the resume. It may have been deleted, or Storage rules are not deployed.');
    }
  };

  const setStatus = async (app, status) => {
    try {
      await updateDoc(doc(db, 'careerApplications', app.id), { status });
    } catch (err) {
      console.error('Failed to update status:', err);
      alert('Failed to update status.');
    }
  };

  const remove = async (app) => {
    if (!window.confirm(`Delete the application from ${app.fullName}? This also deletes their resume.`)) return;
    setBusyId(app.id);
    try {
      await deleteDoc(doc(db, 'careerApplications', app.id));
      if (app.resumePath) {
        try {
          await deleteObject(ref(storage, app.resumePath));
        } catch (err) {
          console.error('Resume delete failed:', err);
        }
      }
    } catch (err) {
      console.error('Failed to delete application:', err);
      alert('Failed to delete application.');
    } finally {
      setBusyId(null);
    }
  };

  const exportCsv = () =>
    downloadCsv(
      `career-applications-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(filtered, [
        { label: 'Applied', get: (a) => formatDate(a.createdAt) },
        { label: 'Reference', get: (a) => a.reference },
        { label: 'Role', get: (a) => a.jobTitle },
        { label: 'Status', get: (a) => statusMeta(a.status).label },
        { label: 'Name', get: (a) => a.fullName },
        { label: 'Email', get: (a) => a.email },
        { label: 'Phone', get: (a) => a.phone },
        { label: 'Location', get: (a) => a.location },
        { label: 'Experience', get: (a) => a.experience },
        { label: 'LinkedIn', get: (a) => a.linkedin },
      ])
    );

  const box = StateBox({ loading, error, empty: items.length === 0, emptyText: 'No applications yet.' });

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex flex-wrap gap-2">
          {[{ value: 'all', label: 'All' }, ...STATUSES].map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setStatusFilter(s.value)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium border cursor-pointer ${
                statusFilter === s.value
                  ? 'bg-brand-primary text-white border-brand-primary'
                  : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {s.label} <span className="opacity-70">({counts[s.value] ?? 0})</span>
            </button>
          ))}
        </div>
        <div className="flex gap-2 sm:ml-auto">
          <input
            type="search"
            placeholder="Search name, email, phone, ref…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-64 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:border-brand-primary"
          />
          <button
            type="button"
            onClick={exportCsv}
            disabled={filtered.length === 0}
            className="shrink-0 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 disabled:opacity-50 cursor-pointer"
          >
            Export CSV
          </button>
        </div>
      </div>

      {box ?? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  {['Applicant', 'Contact', 'Experience', 'Role', 'Applied', 'Status', ''].map((h) => (
                    <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-sm text-slate-500">
                      No applications match this filter.
                    </td>
                  </tr>
                ) : (
                  filtered.map((a) => (
                    <tr key={a.id} className="align-top">
                      <td className="py-4 px-4 text-sm">
                        <p className="font-semibold text-slate-900">{a.fullName}</p>
                        <p className="text-slate-500">{a.location}</p>
                        {a.reference && <p className="text-xs text-slate-400 font-mono">{a.reference}</p>}
                        {/^https?:\/\//i.test(a.linkedin ?? '') && (
                          <a href={a.linkedin} target="_blank" rel="noopener noreferrer" className="text-brand-accent text-xs font-medium">
                            LinkedIn ↗
                          </a>
                        )}
                      </td>
                      <td className="py-4 px-4 text-sm whitespace-nowrap">
                        <a href={`mailto:${a.email}`} className="block text-slate-900">{a.email}</a>
                        <a href={`tel:${a.phone}`} className="block text-slate-500">{a.phone}</a>
                      </td>
                      <td className="py-4 px-4 text-sm text-slate-700 whitespace-nowrap">{a.experience}</td>
                      <td className="py-4 px-4 text-sm text-slate-700 whitespace-nowrap">{a.jobTitle}</td>
                      <td className="py-4 px-4 text-sm text-slate-500 whitespace-nowrap">{formatDate(a.createdAt)}</td>
                      <td className="py-4 px-4 text-sm">
                        <select
                          value={a.status ?? 'new'}
                          onChange={(e) => setStatus(a, e.target.value)}
                          aria-label={`Status for ${a.fullName}`}
                          className={`px-2 py-1 rounded-lg border text-xs font-semibold cursor-pointer ${statusMeta(a.status).className}`}
                        >
                          {STATUSES.map((s) => (
                            <option key={s.value} value={s.value}>
                              {s.label}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="py-4 px-4 text-sm text-right whitespace-nowrap space-x-3">
                        <button type="button" onClick={() => openResume(a)} className="text-brand-accent font-medium cursor-pointer">
                          Resume
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(a)}
                          disabled={busyId === a.id}
                          className="text-red-600 font-medium cursor-pointer disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function NotifyRequests() {
  const { items, loading, error } = useCollection('careerNotifications');

  const remove = async (n) => {
    if (!window.confirm(`Remove ${n.email} from the ${n.role} notify list?`)) return;
    try {
      await deleteDoc(doc(db, 'careerNotifications', n.id));
    } catch (err) {
      console.error('Failed to delete notify request:', err);
      alert('Failed to delete.');
    }
  };

  const exportCsv = () =>
    downloadCsv(
      `career-notify-requests-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(items, [
        { label: 'Requested', get: (n) => formatDate(n.createdAt) },
        { label: 'Role', get: (n) => n.role },
        { label: 'Email', get: (n) => n.email },
      ])
    );

  const box = StateBox({ loading, error, empty: items.length === 0, emptyText: 'No notify requests yet.' });

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={exportCsv}
          disabled={items.length === 0}
          className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700 disabled:opacity-50 cursor-pointer"
        >
          Export CSV
        </button>
      </div>

      {box ?? (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  {['Email', 'Role', 'Requested', ''].map((h) => (
                    <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {items.map((n) => (
                  <tr key={n.id}>
                    <td className="py-3.5 px-4 text-sm">
                      <a href={`mailto:${n.email}`} className="text-slate-900 font-medium">{n.email}</a>
                    </td>
                    <td className="py-3.5 px-4 text-sm text-slate-700">{n.role}</td>
                    <td className="py-3.5 px-4 text-sm text-slate-500 whitespace-nowrap">{formatDate(n.createdAt)}</td>
                    <td className="py-3.5 px-4 text-sm text-right">
                      <button type="button" onClick={() => remove(n)} className="text-red-600 font-medium cursor-pointer">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

const TABS = [
  { id: 'applications', label: 'Applications' },
  { id: 'notify', label: 'Notify Requests' },
];

export default function AdminCareer() {
  const [tab, setTab] = useState('applications');

  return (
    <>
      <Helmet>
        <title>Career | Admin Console | Digityze International</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <AdminLayout title="Career" subtitle="Job applications and notify-me requests">
        <div className="flex gap-1 border-b border-slate-200 mb-5" role="tablist">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`px-4 py-2.5 text-sm font-semibold border-b-2 -mb-px cursor-pointer ${
                tab === t.id ? 'border-brand-primary text-brand-primary' : 'border-transparent text-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === 'applications' ? <Applications /> : <NotifyRequests />}
      </AdminLayout>
    </>
  );
}
