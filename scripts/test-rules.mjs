// Security-rules smoke test. Run with `npm run test:rules` (starts the Firebase
// emulators, runs this file, then shuts them down). Never touches the live project.
import { initializeApp, deleteApp } from 'firebase/app';
import {
  getFirestore, connectFirestoreEmulator, collection, addDoc, getDocs, doc, getDoc,
  setDoc, updateDoc, deleteDoc, serverTimestamp,
} from 'firebase/firestore';
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import { getStorage, connectStorageEmulator, ref, uploadBytes, getBytes, deleteObject } from 'firebase/storage';

const app = initializeApp({
  apiKey: 'fake-api-key',
  projectId: 'digityzewebsite',
  storageBucket: 'digityzewebsite.firebasestorage.app',
});
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);
connectFirestoreEmulator(db, '127.0.0.1', 8080);
connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
connectStorageEmulator(storage, '127.0.0.1', 9199);

let failures = 0;
async function expect(label, shouldSucceed, fn) {
  let ok;
  let detail = '';
  try {
    await fn();
    ok = true;
  } catch (e) {
    ok = false;
    detail = e.code || e.message;
  }
  const pass = ok === shouldSucceed;
  if (!pass) failures++;
  console.log(`${pass ? 'PASS' : 'FAIL'}  ${shouldSucceed ? 'allow' : 'deny '}  ${label}${!pass && detail ? `  (${detail})` : ''}`);
}

const pdf = new TextEncoder().encode('%PDF-1.4 test');
const validApp = (resumePath) => ({
  role: 'business-consultant',
  jobTitle: 'Business Consultant',
  fullName: 'Test Applicant',
  email: 'test@example.com',
  phone: '+91 90000 00000',
  location: 'Bengaluru, KA',
  experience: '1–3 years',
  linkedin: '',
  resumePath,
  createdAt: serverTimestamp(),
});

let appId;
const resumePath = `career_resumes/business-consultant/${Date.now()}_cv.pdf`;

console.log('\n— Public visitor (signed out) —');
await expect('read insights', true, () => getDocs(collection(db, 'insights')));
await expect('write insights', false, () => setDoc(doc(db, 'insights', 'x'), { title: 'hack' }));
await expect('upload PDF resume', true, () => uploadBytes(ref(storage, resumePath), pdf, { contentType: 'application/pdf' }));
await expect('upload non-document file', false, () =>
  uploadBytes(ref(storage, 'career_resumes/business-consultant/x.html'), pdf, { contentType: 'text/html' }));
await expect('upload 6 MB resume', false, () =>
  uploadBytes(ref(storage, 'career_resumes/business-consultant/big.pdf'), new Uint8Array(6 * 1024 * 1024), { contentType: 'application/pdf' }));
await expect('read a resume', false, () => getBytes(ref(storage, resumePath)));
await expect('upload to blog_images', false, () => uploadBytes(ref(storage, 'blog_images/x.png'), pdf, { contentType: 'image/png' }));
await expect('submit valid application', true, async () => {
  appId = (await addDoc(collection(db, 'careerApplications'), validApp(resumePath))).id;
});
await expect('submit application with extra field', false, () =>
  addDoc(collection(db, 'careerApplications'), { ...validApp(resumePath), status: 'shortlisted' }));
await expect('submit application with bad email', false, () =>
  addDoc(collection(db, 'careerApplications'), { ...validApp(resumePath), email: 'not-an-email' }));
await expect('submit application with fake date', false, () =>
  addDoc(collection(db, 'careerApplications'), { ...validApp(resumePath), createdAt: new Date(2000, 0, 1) }));
await expect('read applications list', false, () => getDocs(collection(db, 'careerApplications')));
await expect('read own application', false, () => getDoc(doc(db, 'careerApplications', appId)));
await expect('change application status', false, () => updateDoc(doc(db, 'careerApplications', appId), { status: 'shortlisted' }));
await expect('submit notify request', true, () =>
  addDoc(collection(db, 'careerNotifications'), { email: 'n@example.com', role: 'Product Manager', createdAt: serverTimestamp() }));
await expect('read notify requests', false, () => getDocs(collection(db, 'careerNotifications')));

const validLead = () => ({
  fullName: 'John Smith',
  company: 'Smith Construction LLC',
  email: 'john@example.com',
  phone: '(555) 123-4567',
  state: 'TX',
  interest: 'Website + free personalized demo',
  message: 'Roofing, Dallas',
  refCompany: 'Smith Construction LLC',
  source: 'construction-websites',
  createdAt: serverTimestamp(),
});
let leadId;
await expect('submit valid construction lead', true, async () => {
  leadId = (await addDoc(collection(db, 'constructionLeads'), validLead())).id;
});
await expect('submit lead with only required fields', true, () =>
  addDoc(collection(db, 'constructionLeads'), {
    fullName: 'A', company: 'B', email: 'a@b.co', phone: '1', createdAt: serverTimestamp(),
  }));
await expect('submit lead with extra field', false, () =>
  addDoc(collection(db, 'constructionLeads'), { ...validLead(), status: 'won' }));
await expect('submit lead with bad email', false, () =>
  addDoc(collection(db, 'constructionLeads'), { ...validLead(), email: 'nope' }));
await expect('submit lead with empty company', false, () =>
  addDoc(collection(db, 'constructionLeads'), { ...validLead(), company: '' }));
await expect('submit lead with oversized message', false, () =>
  addDoc(collection(db, 'constructionLeads'), { ...validLead(), message: 'x'.repeat(2001) }));
await expect('submit lead with fake date', false, () =>
  addDoc(collection(db, 'constructionLeads'), { ...validLead(), createdAt: new Date(2000, 0, 1) }));
await expect('read leads list', false, () => getDocs(collection(db, 'constructionLeads')));
await expect('change lead status', false, () => updateDoc(doc(db, 'constructionLeads', leadId), { status: 'won' }));
await expect('write unknown collection', false, () => addDoc(collection(db, 'other'), { a: 1 }));

console.log('\n— Admin (signed in) —');
await createUserWithEmailAndPassword(auth, `admin${Date.now()}@example.com`, 'test-password-123');
await expect('read applications list', true, () => getDocs(collection(db, 'careerApplications')));
await expect('change application status', true, () => updateDoc(doc(db, 'careerApplications', appId), { status: 'shortlisted' }));
await expect('read a resume', true, () => getBytes(ref(storage, resumePath)));
await expect('read notify requests', true, () => getDocs(collection(db, 'careerNotifications')));
await expect('write insights', true, () => setDoc(doc(db, 'insights', 'test-post'), { title: 'ok' }));
await expect('upload to blog_images', true, () => uploadBytes(ref(storage, 'blog_images/x.png'), pdf, { contentType: 'image/png' }));
await expect('delete resume', true, () => deleteObject(ref(storage, resumePath)));
await expect('delete application', true, () => deleteDoc(doc(db, 'careerApplications', appId)));
await expect('read leads list', true, () => getDocs(collection(db, 'constructionLeads')));
await expect('change lead status + notes', true, () =>
  updateDoc(doc(db, 'constructionLeads', leadId), { status: 'contacted', notes: 'Called, wants demo' }));
await expect('delete lead', true, () => deleteDoc(doc(db, 'constructionLeads', leadId)));
await signOut(auth);

await deleteApp(app);
console.log(failures ? `\n${failures} check(s) FAILED` : '\nAll rule checks passed');
process.exit(failures ? 1 : 0);
