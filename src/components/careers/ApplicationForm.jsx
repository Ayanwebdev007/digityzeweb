import { useState } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../../config/firebase';
import { EMAIL_PATTERN } from '../../data/careers';

const EXPERIENCE_OPTIONS = [
  'No experience (fresher)',
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  '5+ years',
];

const MAX_RESUME_MB = 5;
const RESUME_TYPES = '.pdf,.doc,.docx';
// Set explicitly: some browsers report an empty type for .doc/.docx, which the Storage rules reject.
const MIME_BY_EXT = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const initialForm = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  experience: '',
  linkedin: '',
};

const inputClass =
  'w-full px-3.5 py-3 sm:py-2.5 rounded-lg border border-slate-300 bg-white text-base sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20';

function Field({ id, label, optional, children }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-bold text-slate-700 mb-1">
        {label}
        {optional && <span className="font-medium text-slate-400"> (optional)</span>}
      </label>
      {children}
    </div>
  );
}

export default function ApplicationForm({ role }) {
  const [form, setForm] = useState(initialForm);
  const [resume, setResume] = useState(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const pickFile = (file) => {
    setFileError('');
    if (!file) return;
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (!MIME_BY_EXT[ext]) {
      setFileError('Please upload a PDF, DOC or DOCX file.');
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      setFileError(`Please upload a file smaller than ${MAX_RESUME_MB} MB.`);
      return;
    }
    setResume(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    pickFile(e.dataTransfer.files?.[0] ?? null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) {
      setFileError('Please attach your resume.');
      return;
    }
    setStatus('sending');
    try {
      const safeName = resume.name.replace(/[^\w.-]+/g, '_');
      const resumePath = `career_resumes/${role.slug}/${Date.now()}_${safeName}`;
      const ext = resume.name.split('.').pop()?.toLowerCase();
      await uploadBytes(ref(storage, resumePath), resume, { contentType: MIME_BY_EXT[ext] });

      await addDoc(collection(db, 'careerApplications'), {
        role: role.slug,
        jobTitle: role.details.jobTitle,
        fullName: form.fullName.trim(),
        email: form.email.trim().toLowerCase(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        experience: form.experience,
        linkedin: form.linkedin.trim(),
        resumePath,
        createdAt: serverTimestamp(),
      });
      setStatus('done');
    } catch (err) {
      console.error('Failed to submit application:', err);
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-xl bg-emerald-50 p-6 text-center">
        <h3 className="text-2xl font-black text-slate-900 tracking-tight">Application received</h3>
        <p className="text-slate-600 mt-2">
          Thanks, {form.fullName.split(' ')[0] || 'there'}. We'll review your application and, if shortlisted, contact you at{' '}
          <span className="font-semibold text-slate-800">{form.email}</span>.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-4">
        <Field id="app-name" label="Full Name">
          <input id="app-name" type="text" required maxLength={120} autoComplete="name" value={form.fullName} onChange={update('fullName')} className={inputClass} />
        </Field>
        <Field id="app-email" label="Email Address">
          <input id="app-email" type="email" required pattern={EMAIL_PATTERN} title="Please enter a valid email address" maxLength={254} autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} />
        </Field>
        <Field id="app-phone" label="Phone / WhatsApp">
          <input id="app-phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+91" value={form.phone} onChange={update('phone')} className={inputClass} />
        </Field>
        <Field id="app-location" label="Current Location">
          <input id="app-location" type="text" required maxLength={120} placeholder="City, State" value={form.location} onChange={update('location')} className={inputClass} />
        </Field>
        <Field id="app-experience" label="Relevant Experience">
          <select id="app-experience" required value={form.experience} onChange={update('experience')} className={inputClass}>
            <option value="" disabled>
              Select experience
            </option>
            {EXPERIENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </Field>
        <Field id="app-linkedin" label="LinkedIn Profile" optional>
          <input id="app-linkedin" type="url" maxLength={300} placeholder="https://linkedin.com/in/…" value={form.linkedin} onChange={update('linkedin')} className={inputClass} />
        </Field>
      </div>

      <div>
        <span className="block text-xs font-bold text-slate-700 mb-1">Resume</span>
        <label
          htmlFor="app-resume"
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          className={`flex items-center gap-3 rounded-lg border-2 border-dashed px-4 py-3 cursor-pointer ${
            dragging ? 'border-brand-primary bg-blue-50' : 'border-slate-300 bg-slate-50'
          }`}
        >
          <svg className="w-6 h-6 shrink-0 text-brand-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
          <span className="min-w-0 flex-1 text-sm">
            {resume ? (
              <span className="block font-bold text-slate-900 truncate">{resume.name}</span>
            ) : (
              <span className="block font-bold text-slate-900">
                Drop your resume or <span className="text-brand-primary">browse</span>
              </span>
            )}
            <span id="app-resume-hint" className="block text-xs text-slate-500">
              PDF, DOC or DOCX, up to {MAX_RESUME_MB} MB
            </span>
          </span>
          <input
            id="app-resume"
            type="file"
            accept={RESUME_TYPES}
            onChange={(e) => {
              pickFile(e.target.files?.[0] ?? null);
              e.target.value = '';
            }}
            aria-describedby="app-resume-hint"
            className="sr-only"
          />
        </label>
        {fileError && <p className="text-xs text-red-600 mt-1.5">{fileError}</p>}
      </div>

      {status === 'error' && (
        <p className="text-sm text-red-600">Something went wrong while submitting. Please try again.</p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full px-6 py-3.5 sm:py-3 bg-brand-primary text-white text-base sm:text-sm font-bold rounded-lg disabled:opacity-60"
      >
        {status === 'sending' ? 'Submitting…' : 'Submit Application'}
      </button>
    </form>
  );
}
