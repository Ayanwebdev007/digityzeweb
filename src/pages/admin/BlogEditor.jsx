import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { db, storage } from '../../config/firebase';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { Helmet } from 'react-helmet-async';
import AdminLayout from '../../components/admin/AdminLayout';

const CATEGORIES = ['Technology', 'Strategy', 'Design', 'Marketing', 'Automation', 'Cloud'];

export default function BlogEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [excerpt, setExcerpt] = useState('');
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [readTime, setReadTime] = useState('5 min read');

  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  useEffect(() => {
    if (isEditing) {
      const fetchPost = async () => {
        try {
          const docRef = doc(db, 'insights', id);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setTitle(data.title);
            setSlug(data.slug || id);
            setCategory(data.category);
            setExcerpt(data.excerpt);
            setContent(data.content);
            setImageUrl(data.image);
            setReadTime(data.readTime || '5 min read');
          } else {
            alert('Insight not found!');
            navigate('/admin/dashboard');
          }
        } catch (error) {
          console.error('Error fetching post:', error);
        } finally {
          setLoading(false);
        }
      };
      fetchPost();
    }
  }, [id, navigate, isEditing]);

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (!isEditing) {
      setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, ''));
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadingImage(true);

    // Client-side image compression to WebP
    const compressedFile = await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;

          const MAX_SIZE = 1200;
          if (width > height && width > MAX_SIZE) {
            height *= MAX_SIZE / width;
            width = MAX_SIZE;
          } else if (height > MAX_SIZE) {
            width *= MAX_SIZE / height;
            height = MAX_SIZE;
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);

          canvas.toBlob(
            (blob) => {
              resolve(new File([blob], file.name.replace(/\.[^/.]+$/, '') + '.webp', { type: 'image/webp' }));
            },
            'image/webp',
            0.85
          );
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    });

    const storageRef = ref(storage, `blog_images/${Date.now()}_${compressedFile.name}`);
    const uploadTask = uploadBytesResumable(storageRef, compressedFile);

    uploadTask.on(
      'state_changed',
      () => {},
      (error) => {
        console.error('Error uploading image:', error);
        alert('Failed to upload image.');
        setUploadingImage(false);
      },
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        setImageUrl(downloadURL);
        setUploadingImage(false);
      }
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!title || !content || !slug) {
      alert('Title, slug, and content are required.');
      return;
    }

    setSaving(true);
    const postData = {
      title,
      slug,
      category,
      excerpt,
      content,
      image: imageUrl,
      readTime,
      updatedAt: serverTimestamp(),
    };

    try {
      if (isEditing) {
        await setDoc(doc(db, 'insights', id), postData, { merge: true });
      } else {
        postData.createdAt = serverTimestamp();
        await setDoc(doc(db, 'insights', slug), postData);
      }
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Error saving Insight:', error);
      alert('Failed to save Insight.');
      setSaving(false);
    }
  };

  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ['bold', 'italic', 'underline', 'strike', 'blockquote'],
      [{ list: 'ordered' }, { list: 'bullet' }],
      ['link', 'image'],
      ['clean'],
    ],
  };

  return (
    <>
      <Helmet>
        <title>{isEditing ? 'Edit Insight' : 'New Insight'} | Admin Console</title>
        <meta name="robots" content="noindex, nofollow" />
        <style>{`
          .ql-snow .ql-picker { color: #334155; }
          .ql-snow .ql-stroke { stroke: #334155; }
          .ql-snow .ql-fill { fill: #334155; }
          .ql-toolbar.ql-snow { border-color: #e2e8f0; border-radius: 0.75rem 0.75rem 0 0; background: #f8fafc; }
          .ql-container.ql-snow { border-color: #e2e8f0; border-radius: 0 0 0.75rem 0.75rem; min-height: 380px; color: #0f172a; background: #ffffff; font-size: 1rem; }
          .ql-editor { min-height: 380px; }
          .ql-editor.ql-blank::before { color: #94a3b8; font-style: normal; }
        `}</style>
      </Helmet>

      <AdminLayout
        title={isEditing ? 'Edit Insight' : 'Create New Insight'}
        subtitle="Write, format, and publish an article to Digityze Insights"
        actions={
          <Link
            to="/admin/dashboard"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Insights
          </Link>
        }
      >
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-10 w-10 border-2 border-slate-200 border-t-brand-accent"></div>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-6 bg-white p-6 md:p-8 rounded-2xl border border-slate-200 shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={handleTitleChange}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-accent/25 focus:border-brand-accent transition-all"
                  placeholder="The Future of AI in Enterprise"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">URL Slug</label>
                <input
                  type="text"
                  required
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  disabled={isEditing}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-700 focus:outline-none focus:ring-2 focus:ring-brand-accent/25 focus:border-brand-accent disabled:bg-slate-100 disabled:text-slate-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-accent/25 focus:border-brand-accent transition-all"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Read Time</label>
                <input
                  type="text"
                  value={readTime}
                  onChange={(e) => setReadTime(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-accent/25 focus:border-brand-accent transition-all"
                  placeholder="5 min read"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Short Excerpt</label>
                <textarea
                  required
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-accent/25 focus:border-brand-accent transition-all resize-none"
                  placeholder="A brief summary of the article for the Insights page card..."
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Cover Image</label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
                  {imageUrl && (
                    <img
                      src={imageUrl}
                      alt="Cover Preview"
                      className="h-24 w-40 object-cover rounded-lg border border-slate-200 bg-white shrink-0"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploadingImage}
                      className="block w-full text-sm text-slate-600 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border file:border-slate-200 file:text-xs file:font-semibold file:uppercase file:tracking-wider file:bg-white file:text-slate-700 hover:file:bg-slate-100 transition-all cursor-pointer disabled:opacity-50"
                    />
                    {uploadingImage && (
                      <p className="text-brand-accent text-xs mt-2 font-medium animate-pulse">
                        Compressing and uploading image...
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Content</label>
                <div className="rounded-xl">
                  <ReactQuill theme="snow" value={content} onChange={setContent} modules={modules} />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200 flex justify-end gap-3">
              <Link
                to="/admin/dashboard"
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={saving || uploadingImage}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-primary hover:bg-brand-accent focus:ring-2 focus:ring-offset-2 focus:ring-brand-accent transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-xs cursor-pointer"
              >
                {saving ? 'Publishing...' : isEditing ? 'Update Insight' : 'Publish Insight'}
              </button>
            </div>
          </form>
        )}
      </AdminLayout>
    </>
  );
}
