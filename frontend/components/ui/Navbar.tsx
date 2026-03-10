'use client';
import Link from 'next/link';
import { Film } from 'lucide-react'; // Убрал Play, если не нужен
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import LoginModal from '@/components/auth/LoginModal';
import RegisterModal from '@/components/auth/RegisterModal';

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<{ _id: string; role: string } | null>(null);
  const [showLogin, setShowLogin] = useState(false);
  const [showRegister, setShowRegister] = useState(false);

  useEffect(() => {
    async function fetchUser() {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const res = await api.get('/api/auth/me');
          setUser(res.data);
          localStorage.setItem('userId', res.data._id);
        } catch (err) {
          console.error('Error fetching user:', err);
        }
      }
    }
    fetchUser();
  }, []);

  const handleSuccess = async (userData: any, token: string) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userId', userData._id || userData.id);
    try {
      const res = await api.get('/api/auth/me'); // Добавьте get для верификации
      setUser(res.data);
    } catch (err) {
      console.error(err);
    }
    router.push('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    setUser(null);
    router.push('/'); // Перенаправление на главную
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Film className="w-8 h-8 text-rose-600" />
          <span className="text-2xl font-bold tracking-tighter">ОЛЬМО</span>
        </div>
        <div className="flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-rose-500 transition-colors">Главная</Link>
          <Link href="/cinema" className="hover:text-rose-500 transition-colors">Кино и сериалы</Link>
          <Link href="/ads" className="hover:text-rose-500 transition-colors">Реклама и клипы</Link>
          <Link href="#" className="hover:text-rose-500 transition-colors">О студии</Link>
        </div>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <button 
                onClick={() => router.push('/dashboard')} 
                className="px-5 py-2 text-sm bg-rose-600 hover:bg-rose-700 rounded-full transition"
              >
                Личный кабинет ({user.role})
              </button>
              <button 
                onClick={handleLogout} 
                className="px-5 py-2 text-sm border border-zinc-700 rounded-full hover:bg-zinc-900 transition"
              >
                Выйти
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => setShowLogin(true)} 
                className="px-5 py-2 text-sm border border-zinc-700 rounded-full hover:bg-zinc-900 transition"
              >
                Войти
              </button>
              <button 
                onClick={() => setShowRegister(true)} 
                className="px-5 py-2 text-sm bg-rose-600 hover:bg-rose-700 rounded-full transition"
              >
                Зарегистрироваться
              </button>
            </>
          )}
        </div>
      </div>

      <LoginModal 
        open={showLogin} 
        onClose={() => setShowLogin(false)} 
        onSuccess={handleSuccess} 
      />
      <RegisterModal 
        open={showRegister} 
        onClose={() => setShowRegister(false)} 
        onSuccess={handleSuccess} 
      />
    </nav>
  );
}