import { useMemo, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db } from '../../config/firebase';
import AdminLayout from '../../components/admin/AdminLayout';
import StateBox from '../../components/admin/StateBox';
import { downloadCsv, formatDate, toCsv, useCollection } from '../../components/admin/adminData';

// Enquiries from the /construction-websites landing page.
const COLLECTION = 'constructionLeads';

const STATUSES = [
  { value: 'new', label: 'New', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  { value: 'contacted', label: 'Contacted', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  { value: 'demo', label: 'Demo sent', className: 'bg-violet-50 text-violet-700 border-violet-200' },
  { value: 'won', label: 'Won', className: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  { value: 'lost', label: 'Lost', className: 'bg-slate-100 text-slate-600 border-slate-200' },
];
const statusMeta = (value) => STATUSES.find((s) => s.value === value) ?? STATUSES[0];

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

async function patchLead(lead, data) {
  try {
    await updateDoc(doc(db, COLLECTION, lead.id), data);
  } catch (err) {
    console.error('Failed to update lead:', err);
    alert('Failed to save the change.');
  }
}

function StatusSelect({ lead }) {
  return (
    <select
      value={lead.status ?? 'new'}
      onChange={(e) => patchLead(lead, { status: e.target.value })}
      aria-label={`Status for ${lead.company}`}
      className={`px-2 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${statusMeta(lead.status).className}`}
    >
      {STATUSES.map((s) => (
        <option key={s.value} value={s.value}>{s.label}</option>
      ))}
    </select>
  );
}

/** Free-text caller notes, saved when the field loses focus. */
function NotesField({ lead }) {
  const [value, setValue] = useState(lead.notes ?? '');
  const [saved, setSaved] = useState(false);

  const save = async () => {
    if (value === (lead.notes ?? '')) return;
    await patchLead(lead, { notes: value.slice(0, 2000) });
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  };

  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={save}
        rows={2}
        placeholder="Add a note…"
        aria-label={`Notes for ${lead.company}`}
        className="w-full min-w-[180px] px-2.5 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm focus:outline-none focus:border-brand-primary focus:bg-white resize-y"
      />
      {saved && <span className="absolute right-2 bottom-2 text-[11px] font-semibold text-emerald-600">Saved</span>}
    </div>
  );
}

function ContactLinks({ lead }) {
  return (
    <>
      <a href={`tel:${lead.phone}`} className="block text-slate-900 font-medium">{lead.phone}</a>
      <a href={`mailto:${lead.email}`} className="block text-slate-500 break-all">{lead.email}</a>
    </>
  );
}

function LinkBadge({ lead }) {
  if (!lead.refCompany) return null;
  return (
    <span
      title={`Opened the personalized link for "${lead.refCompany}"`}
      className="inline-block mt-1 px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-[11px] font-semibold text-amber-700"
    >
      via link: {lead.refCompany}
    </span>
  );
}

export default function AdminLeads() {
  const { items, loading, error } = useCollection(COLLECTION);
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState(null);
  const [openedAt] = useState(() => Date.now()); // reference time for "last 7 days"

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((l) => {
      if (statusFilter !== 'all' && (l.status ?? 'new') !== statusFilter) return false;
      if (!q) return true;
      return [l.company, l.fullName, l.email, l.phone, l.state, l.message, l.notes, l.refCompany].some((v) =>
        v?.toLowerCase().includes(q)
      );
    });
  }, [items, statusFilter, search]);

  const counts = useMemo(() => {
    const c = { all: items.length, week: 0 };
    STATUSES.forEach((s) => (c[s.value] = 0));
    const since = openedAt - WEEK_MS;
    items.forEach((l) => {
      c[l.status ?? 'new'] += 1;
      if (l.createdAt?.toMillis?.() > since) c.week += 1;
    });
    return c;
  }, [items, openedAt]);

  const remove = async (lead) => {
    if (!window.confirm(`Delete the lead from ${lead.company}? This cannot be undone.`)) return;
    setBusyId(lead.id);
    try {
      await deleteDoc(doc(db, COLLECTION, lead.id));
    } catch (err) {
      console.error('Failed to delete lead:', err);
      alert('Failed to delete lead.');
    } finally {
      setBusyId(null);
    }
  };

  const exportCsv = () =>
    downloadCsv(
      `construction-leads-${new Date().toISOString().slice(0, 10)}.csv`,
      toCsv(filtered, [
        { label: 'Received', get: (l) => formatDate(l.createdAt) },
        { label: 'Status', get: (l) => statusMeta(l.status).label },
        { label: 'Company', get: (l) => l.company },
        { label: 'Name', get: (l) => l.fullName },
        { label: 'Phone', get: (l) => l.phone },
        { label: 'Email', get: (l) => l.email },
        { label: 'State', get: (l) => l.state },
        { label: 'Interested in', get: (l) => l.interest },
        { label: 'Trade & service area', get: (l) => l.message },
        { label: 'Personalized link', get: (l) => l.refCompany },
        { label: 'Notes', get: (l) => l.notes },
      ])
    );

  const box = StateBox({
    loading,
    error,
    empty: items.length === 0,
    emptyText: 'No leads yet. Enquiries from /construction-websites will appear here instantly.',
  });

  const stats = [
    { label: 'Total leads', value: counts.all },
    { label: 'New', value: counts.new, accent: 'text-blue-700' },
    { label: 'Last 7 days', value: counts.week },
    { label: 'Won', value: counts.won, accent: 'text-emerald-700' },
  ];

  return (
    <>
      <Helmet>
        <title>Leads | Admin Console | Digityze International</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <AdminLayout
        title="Leads"
        subtitle="Enquiries from the Construction Websites page"
        actions={
          <a
            href="/construction-websites"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-700"
          >
            View page ↗
          </a>
        }
      >
        <div className="space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{s.label}</p>
                <p className={`mt-1 text-2xl font-bold ${s.accent ?? 'text-slate-900'}`}>{loading ? '—' : s.value}</p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="flex flex-wrap gap-2">
              {[{ value: 'all', label: 'All' }, ...STATUSES].map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => setStatusFilter(s.value)}
                  className={`px-3 py-1.5 rounded-lg text-sm font-medium border cursor-pointer ${
                    statusFilter === s.value ? 'bg-brand-primary text-white border-brand-primary' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {s.label} <span className="opacity-70">({counts[s.value] ?? 0})</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2 lg:ml-auto">
              <input
                type="search"
                placeholder="Search company, name, phone, state…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full lg:w-72 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:border-brand-primary"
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

          {box ??
            (filtered.length === 0 ? (
              <div className="text-center py-14 bg-white rounded-2xl border border-slate-200 text-sm text-slate-500">
                No leads match this filter.
              </div>
            ) : (
              <>
                {/* Phone / tablet: cards */}
                <div className="md:hidden space-y-3">
                  {filtered.map((l) => (
                    <div key={l.id} className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">{l.company}</p>
                          <p className="text-sm text-slate-500">
                            {l.fullName}{l.state ? ` · ${l.state}` : ''}
                          </p>
                          <LinkBadge lead={l} />
                        </div>
                        <StatusSelect lead={l} />
                      </div>
                      <div className="text-sm"><ContactLinks lead={l} /></div>
                      {(l.interest || l.message) && (
                        <div className="text-sm text-slate-700 bg-slate-50 rounded-lg p-2.5">
                          {l.interest && <p className="font-medium">{l.interest}</p>}
                          {l.message && <p className="text-slate-500 whitespace-pre-line">{l.message}</p>}
                        </div>
                      )}
                      <NotesField key={l.id} lead={l} />
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>{formatDate(l.createdAt)}</span>
                        <button
                          type="button"
                          onClick={() => remove(l)}
                          disabled={busyId === l.id}
                          className="text-red-600 font-medium text-sm cursor-pointer disabled:opacity-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Desktop: table */}
                <div className="hidden md:block bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50">
                          {['Company', 'Contact', 'Details', 'Received', 'Status', 'Notes', ''].map((h) => (
                            <th key={h} className="py-3 px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider whitespace-nowrap">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filtered.map((l) => (
                          <tr key={l.id} className="align-top">
                            <td className="py-4 px-4 text-sm">
                              <p className="font-semibold text-slate-900">{l.company}</p>
                              <p className="text-slate-500">{l.fullName}{l.state ? ` · ${l.state}` : ''}</p>
                              <LinkBadge lead={l} />
                            </td>
                            <td className="py-4 px-4 text-sm whitespace-nowrap"><ContactLinks lead={l} /></td>
                            <td className="py-4 px-4 text-sm max-w-xs">
                              {l.interest && <p className="text-slate-700 font-medium">{l.interest}</p>}
                              {l.message && <p className="text-slate-500 whitespace-pre-line">{l.message}</p>}
                            </td>
                            <td className="py-4 px-4 text-sm text-slate-500 whitespace-nowrap">{formatDate(l.createdAt)}</td>
                            <td className="py-4 px-4 text-sm"><StatusSelect lead={l} /></td>
                            <td className="py-4 px-4 text-sm w-64"><NotesField key={l.id} lead={l} /></td>
                            <td className="py-4 px-4 text-sm text-right">
                              <button
                                type="button"
                                onClick={() => remove(l)}
                                disabled={busyId === l.id}
                                className="text-red-600 font-medium cursor-pointer disabled:opacity-50"
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            ))}
        </div>
      </AdminLayout>
    </>
  );
}
