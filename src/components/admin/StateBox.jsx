// Loading / error / empty placeholder for admin list pages.
/** Loading / error / empty placeholder. Returns null when there is data to show. */
export default function StateBox({ loading, error, empty, emptyText }) {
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
