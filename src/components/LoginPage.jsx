import { useState } from 'react';
import { Lightbulb, Languages, LockKeyhole, Mail, Sparkles } from 'lucide-react';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase.js';

export default function LoginPage({ t, lang, setLang, configurationError = false }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const submit = async (event) => {
    event.preventDefault(); setError(''); setBusy(true);
    try { await signInWithEmailAndPassword(auth, email.trim(), password); }
    catch { setError(t.signInError); }
    finally { setBusy(false); }
  };
  return <div className="grid min-h-screen bg-white lg:grid-cols-[1.05fr_.95fr]" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    <section className="relative hidden overflow-hidden bg-[#172b68] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16"><div className="absolute -start-24 -top-32 h-96 w-96 rounded-full border border-white/10"/><div className="absolute -bottom-36 end-0 h-[480px] w-[480px] rounded-full bg-blue-500/20 blur-3xl"/><div className="relative flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-white/15"><Lightbulb size={23}/></div><span className="text-lg font-bold">{t.short}</span></div><div className="relative max-w-lg"><div className="mb-6 grid h-12 w-12 place-items-center rounded-2xl bg-amber-300 text-amber-900"><Sparkles size={24}/></div><h1 className="text-4xl font-extrabold leading-tight xl:text-5xl">{t.app}</h1><p className="mt-5 max-w-sm text-lg leading-8 text-blue-100">{t.helpText}</p><div className="mt-9 flex flex-wrap gap-2">{['جديد', 'قيد المراجعة', 'معتمد', 'قيد التنفيذ', 'مغلق'].map((step) => <span key={step} className="rounded-full bg-white/10 px-3 py-1.5 text-xs">{step}</span>)}</div></div><div className="relative text-xs text-blue-200">© {new Date().getFullYear()} · {t.app}</div></section>
    <section className="flex min-h-screen flex-col items-center justify-center px-6 py-10 sm:px-12"><div className="mb-12 flex w-full max-w-[420px] items-center justify-between lg:justify-end"><div className="flex items-center gap-2 lg:hidden"><div className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-white"><Lightbulb size={19}/></div><span className="font-bold">{t.short}</span></div><button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600"><Languages size={15}/>{lang === 'ar' ? 'English' : 'العربية'}</button></div>
    <div className="w-full max-w-[420px]"><div className="mb-8"><div className="text-xs font-bold uppercase tracking-[.14em] text-brand">{t.login}</div><h2 className="mt-3 text-3xl font-extrabold tracking-tight">{t.short}</h2><p className="mt-2 text-sm leading-6 text-slate-500">{t.loginSubtitle}</p></div>{configurationError && <p role="alert" className="mb-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">{t.configError}</p>}
    <form onSubmit={submit} className="space-y-4"><label className="block text-sm font-bold">{t.email}<span className="relative mt-2 block"><Mail className="absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input required type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="name@company.com" className="h-12 w-full rounded-xl border border-slate-200 ps-11 pe-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-50"/></span></label><label className="block text-sm font-bold">{t.password}<span className="relative mt-2 block"><LockKeyhole className="absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" size={17}/><input required type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="h-12 w-full rounded-xl border border-slate-200 ps-11 pe-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-blue-50"/></span></label>{error && <p role="alert" className="rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600">{error}</p>}<button disabled={busy || configurationError} className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand text-sm font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50">{busy ? '…' : t.signIn}</button></form></div></section>
  </div>;
}
