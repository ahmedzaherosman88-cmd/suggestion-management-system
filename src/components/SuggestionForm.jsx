import { useState } from 'react';
import { ArrowRight, Paperclip, UploadCloud } from 'lucide-react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
import { db, storage } from '../firebase.js';
import { categories } from '../data.js';

const departments = ['الموارد البشرية', 'المالية', 'تقنية المعلومات', 'العمليات', 'المبيعات', 'التسويق', 'الخدمات العامة', 'نجاح العملاء'];
const maxBytes = 10 * 1024 * 1024;

export default function SuggestionForm({ user, profile, t, onCancel, onSuccess }) {
  const [title, setTitle] = useState(''); const [description, setDescription] = useState(''); const [category, setCategory] = useState(''); const [department, setDepartment] = useState(profile?.department || ''); const [file, setFile] = useState(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError('');
    if (!title.trim() || !description.trim() || !category || !department) { setError(t.required); return; }
    if (file && file.size > maxBytes) { setError(t.fileError); return; }
    setBusy(true);
    try {
      let attachment = null;
      if (file) {
        const path = `suggestions/${user.uid}/${Date.now()}-${file.name.replace(/[^\w.-]/g, '_')}`;
        const result = await uploadBytes(ref(storage, path), file, { contentType: file.type });
        attachment = { name: file.name, path, url: await getDownloadURL(result.ref), size: file.size, contentType: file.type };
      }
      await addDoc(collection(db, 'suggestions'), { title: title.trim(), description: description.trim(), category, department, authorId: user.uid, authorName: profile?.displayName || user.displayName || user.email, status: 'New', attachment, reviewNote: '', createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
      onSuccess();
    } catch (err) { console.error(err); setError(err.code === 'storage/unauthorized' ? t.fileError : t.required); }
    finally { setBusy(false); }
  };
  return <div className="mx-auto max-w-3xl"><button onClick={onCancel} className="mb-5 flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-ink"><ArrowRight size={16}/>{t.dashboard}</button><div className="mb-6"><h1 className="text-2xl font-extrabold tracking-tight">{t.formTitle}</h1><p className="mt-2 text-sm text-slate-500">{t.formHint}</p></div>
    <form onSubmit={submit} className="space-y-6 rounded-2xl border border-slate-100 bg-white p-5 shadow-card md:p-8"><div><label className="mb-2 block text-sm font-extrabold">{t.title}<b className="text-rose-500"> *</b></label><input required value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder={t.titlePlaceholder} className="h-12 w-full rounded-xl border border-slate-200 px-4 text-sm outline-none focus:border-brand focus:ring-4 focus:ring-blue-50"/><div className="mt-1 text-end text-[10px] text-slate-400">{title.length}/120</div></div>
    <div className="grid gap-5 sm:grid-cols-2"><div><label className="mb-2 block text-sm font-extrabold">{t.category}<b className="text-rose-500"> *</b></label><select required value={category} onChange={(e) => setCategory(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-brand"><option value="">{t.chooseCategory}</option>{categories.map((item) => <option key={item.id} value={item.id}>{item[t.ar ? 'ar' : 'en']}</option>)}</select></div><div><label className="mb-2 block text-sm font-extrabold">{t.department}<b className="text-rose-500"> *</b></label><select required value={department} onChange={(e) => setDepartment(e.target.value)} className="h-12 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-brand"><option value="">{t.chooseDepartment}</option>{departments.map((item) => <option key={item} value={item}>{item}</option>)}</select></div></div>
    <div><label className="mb-2 block text-sm font-extrabold">{t.description}<b className="text-rose-500"> *</b></label><textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={6} maxLength={2000} placeholder={t.descriptionPlaceholder} className="w-full resize-y rounded-xl border border-slate-200 p-4 text-sm leading-6 outline-none focus:border-brand focus:ring-4 focus:ring-blue-50"/><div className="mt-1 text-end text-[10px] text-slate-400">{description.length}/2000</div></div>
    <div><label className="mb-2 block text-sm font-extrabold">{t.attachment}</label><label className="flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-slate-200 px-4 py-7 text-center transition hover:border-brand hover:bg-blue-50/30"><UploadCloud size={24} className="mb-2 text-brand"/><span className="text-sm font-bold">{file?.name || t.uploadHint}</span><span className="mt-1 text-xs text-slate-400">{t.fileHint}</span><input type="file" accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" className="sr-only" onChange={(e) => setFile(e.target.files?.[0] || null)}/></label>{file && <div className="mt-2 flex items-center gap-2 text-xs text-slate-500"><Paperclip size={13}/>{file.name} · {(file.size / 1024 / 1024).toFixed(1)} MB</div>}</div>
    {error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}<div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row"><button type="button" onClick={onCancel} className="h-11 rounded-xl border border-slate-200 px-5 text-sm font-bold text-slate-600 hover:bg-slate-50">{t.cancel}</button><button disabled={busy} className="h-11 rounded-xl bg-brand px-6 text-sm font-extrabold text-white hover:bg-blue-700 disabled:opacity-60">{busy ? '…' : t.submitBtn}</button></div></form>
  </div>;
}
