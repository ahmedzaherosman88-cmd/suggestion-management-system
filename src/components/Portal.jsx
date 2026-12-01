import { useEffect, useMemo, useState } from 'react';
import { collection, onSnapshot, orderBy, query, where } from 'firebase/firestore';
import { Bell, LayoutDashboard, Lightbulb, LogOut, Menu, Plus, ShieldCheck, X } from 'lucide-react';
import { db } from '../firebase.js';
import Dashboard from './Dashboard.jsx';
import SuggestionList from './SuggestionList.jsx';
import SuggestionForm from './SuggestionForm.jsx';
import AdminDashboard from './AdminDashboard.jsx';

export default function Portal({ user, profile, t, lang, setLang, onLogout }) {
  const [ideas, setIdeas] = useState([]);
  const [page, setPage] = useState('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const isAdmin = profile?.role === 'admin';
  useEffect(() => {
    const base = collection(db, 'suggestions');
    const q = isAdmin ? query(base, orderBy('createdAt', 'desc')) : query(base, where('authorId', '==', user.uid), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => setIdeas(snapshot.docs.map((item) => ({ id: item.id, ...item.data() }))), (error) => console.error('Suggestions subscription failed', error));
  }, [user.uid, isAdmin]);
  const visibleIdeas = useMemo(() => ideas, [ideas]);
  const nav = [
    { id: 'dashboard', title: t.dashboard, icon: LayoutDashboard },
    { id: 'ideas', title: isAdmin ? t.admin : t.myIdeas, icon: isAdmin ? ShieldCheck : Lightbulb },
    { id: 'submit', title: t.submit, icon: Plus },
  ];
  const changePage = (id) => { setPage(id); setMenuOpen(false); };
  return <div className="min-h-screen bg-mist text-ink" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
    {menuOpen && <button aria-label="Close menu" className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden" onClick={() => setMenuOpen(false)}/>}
    <aside className={`fixed inset-y-0 z-40 flex w-[260px] flex-col border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${lang === 'ar' ? 'right-0 border-l' : 'left-0 border-r'} ${menuOpen ? 'translate-x-0' : lang === 'ar' ? 'translate-x-full' : '-translate-x-full'} lg:transform-none`}>
      <div className="mb-10 flex items-center gap-3 px-1"><div className="grid h-10 w-10 place-items-center rounded-xl bg-brand text-white"><Lightbulb size={22}/></div><div><div className="text-[15px] font-extrabold tracking-tight">{t.short}</div><div className="text-[11px] text-slate-400">{t.app}</div></div><button className="ms-auto lg:hidden" onClick={() => setMenuOpen(false)} aria-label="Close"><X size={20}/></button></div>
      <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-slate-400">{t.dashboard}</div><nav className="space-y-1">{nav.map(({ id, title, icon: Icon }) => <button key={id} onClick={() => changePage(id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold transition ${page === id ? 'bg-blue-50 text-brand' : 'text-slate-500 hover:bg-slate-50 hover:text-ink'}`}><Icon size={18}/>{title}</button>)}</nav>
      <div className="mt-auto rounded-2xl bg-[#f7f8fc] p-4"><div className="mb-3 grid h-9 w-9 place-items-center rounded-xl bg-amber-100 text-amber-600"><Lightbulb size={18}/></div><div className="text-sm font-extrabold">{t.short}</div><p className="mt-1 text-xs leading-5 text-slate-500">{t.helpText}</p><button onClick={() => changePage('submit')} className="mt-3 text-xs font-bold text-brand">{t.newIdea} ←</button></div>
    </aside>
    <div className={`min-h-screen lg:${lang === 'ar' ? 'mr-[260px]' : 'ml-[260px]'}`}><header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur md:px-8"><div className="flex items-center gap-3"><button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Open menu"><Menu size={21}/></button><div className="hidden text-sm font-bold text-slate-500 sm:block">{t.app}</div><div className="sm:hidden text-sm font-extrabold">{t.short}</div></div><div className="flex items-center gap-2 md:gap-4"><button onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-bold text-slate-600">{lang === 'ar' ? 'English' : 'العربية'}</button><button className="relative rounded-lg p-2 text-slate-500" aria-label="Notifications"><Bell size={18}/></button><div className="hidden h-8 w-px bg-slate-100 sm:block"/><div className="grid h-9 w-9 place-items-center rounded-full bg-[#e6ebff] text-xs font-extrabold text-brand">{(profile?.displayName || user.email || 'م').slice(0, 1).toUpperCase()}</div><div className="hidden sm:block"><div className="text-xs font-bold">{profile?.displayName || user.email}</div><div className="text-[10px] text-slate-400">{profile?.department || (isAdmin ? t.admin : t.anonymous)}</div></div><button onClick={onLogout} title={t.logout} className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-rose-500"><LogOut size={16}/></button></div></header>
      <main className="mx-auto max-w-[1440px] p-5 md:p-8">{page === 'dashboard' && <Dashboard suggestions={visibleIdeas} profile={profile} t={t} isAdmin={isAdmin} onNavigate={changePage}/ >}{page === 'ideas' && (isAdmin ? <AdminDashboard suggestions={visibleIdeas} t={t}/> : <SuggestionList suggestions={visibleIdeas} t={t} onNavigate={changePage}/ >)}{page === 'submit' && <SuggestionForm user={user} profile={profile} t={t} onCancel={() => changePage('dashboard')} onSuccess={() => changePage('ideas')}/>}<footer className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-200/70 pt-5 text-xs text-slate-400 sm:flex-row"><span>© {new Date().getFullYear()} · {t.app}</span><span>{t.helpText}</span></footer></main></div>
  </div>;
}
