import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, firebaseConfigured } from './firebase.js';
import { copy } from './data.js';
import LoginPage from './components/LoginPage.jsx';
import Portal from './components/Portal.jsx';
import { LoaderCircle } from 'lucide-react';

export default function App() {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [lang, setLang] = useState(() => localStorage.getItem('portal-lang') || 'ar');
  const t = { ...copy[lang], ar: lang === 'ar' };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    localStorage.setItem('portal-lang', lang);
  }, [lang]);

  useEffect(() => {
    if (!firebaseConfigured) { setLoading(false); return undefined; }
    return onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (!currentUser) { setProfile(null); setLoading(false); return; }
      try {
        const snap = await getDoc(doc(db, 'users', currentUser.uid));
        setProfile(snap.exists() ? snap.data() : { displayName: currentUser.displayName || currentUser.email?.split('@')[0], role: 'employee', department: '' });
      } catch (error) {
        console.error('Unable to load user profile', error);
        setProfile({ displayName: currentUser.displayName || currentUser.email?.split('@')[0], role: 'employee', department: '' });
      }
      setLoading(false);
    });
  }, []);

  if (!firebaseConfigured) return <LoginPage t={t} lang={lang} setLang={setLang} configurationError />;
  if (loading) return <div className="grid min-h-screen place-items-center text-brand"><LoaderCircle className="animate-spin" size={32} /></div>;
  if (!user) return <LoginPage t={t} lang={lang} setLang={setLang} />;
  return <Portal user={user} profile={profile} t={t} lang={lang} setLang={setLang} onLogout={() => auth.signOut()} />;
}
