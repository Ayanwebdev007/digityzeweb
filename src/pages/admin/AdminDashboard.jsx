import { useState, useEffect } from 'react';
import { collection, query, orderBy, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { ref, deleteObject } from 'firebase/storage';
import { db, storage } from '../../config/firebase';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/admin/AdminLayout';

export default function AdminDashboard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(collection(db, 'insights'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const postsData = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setPosts(postsData);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this post? This will also delete its image.')) {
      try {
        const postToDelete = posts.find((p) => p.id === id);

        await deleteDoc(doc(db, 'insights', id));

        if (postToDelete?.image) {
          try {
            const imageRef = ref(storage, postToDelete.image);
            await deleteObject(imageRef);
          } catch (storageError) {
            console.error('Error deleting image from storage: ', storageError);
          }
        }
      } catch (error) {
        console.error('Error deleting document: ', error);
        alert('Failed to delete post.');
      }
    }
  };

  return (
    <>
      <Helmet>
        <title>Insights | Admin Console | Digityze International</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <AdminLayout
        title="Insights"
        actions={
          <Link
            to="/admin/editor"
            className="inline-flex items-center gap-2 bg-brand-primary text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-accent transition-colors shadow-xs"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Insight
          </Link>
        }
      >
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-brand-accent"></div>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200 shadow-xs px-6">
            <div className="mx-auto w-12 h-12 rounded-2xl bg-blue-50 text-brand-accent flex items-center justify-center mb-4">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H15M9 11l3 3m0 0l3-3m-3 3V8" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">No Insights yet</h3>
            <p className="text-slate-500 text-sm mb-6">Get started by creating your first Digityze Insight.</p>
            <Link
              to="/admin/editor"
              className="inline-flex items-center gap-2 bg-brand-primary text-white px-5 py-2.5 rounded-xl font-semibold text-sm hover:bg-brand-accent transition-colors"
            >
              Create First Insight
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="py-3.5 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                    <th className="py-3.5 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="py-3.5 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                    <th className="py-3.5 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {posts.map((post) => (
                    <tr key={post.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-6 text-sm text-slate-900 font-medium">
                        {post.title}
                      </td>
                      <td className="py-4 px-6 text-sm">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-50 text-brand-accent border border-blue-100">
                          {post.category}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-sm text-slate-500 whitespace-nowrap">
                        {post.createdAt?.toDate().toLocaleDateString() || 'Draft'}
                      </td>
                      <td className="py-4 px-6 text-right whitespace-nowrap space-x-3">
                        <Link
                          to={`/insights/${post.slug || post.id}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-slate-500 hover:text-brand-primary text-sm font-medium transition-colors"
                        >
                          View
                        </Link>
                        <Link
                          to={`/admin/editor/${post.id}`}
                          className="text-brand-accent hover:text-brand-primary text-sm font-medium transition-colors"
                        >
                          Edit
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(post.id)}
                          className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors cursor-pointer"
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
        )}
      </AdminLayout>
    </>
  );
}
