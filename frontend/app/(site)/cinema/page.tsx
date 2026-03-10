'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import FilmCard from '@/components/ui/FilmCard';
import api from '@/lib/api';

export default function Cinema() {
  const [films, setFilms] = useState<{ art: any[], doc: any[] }>({ art: [], doc: [] });
  const [subTab, setSubTab] = useState<'art' | 'doc'>('art');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function fetchFilms() {
      const res = await api.get('/api/films');
      const art = res.data.filter((f: any) => f.type === 'Художественные');
      const doc = res.data.filter((f: any) => f.type === 'Документальные');
      setFilms({ art, doc });
    }
    fetchFilms();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-5xl font-bold mb-12 text-center">Кино и сериалы</h1>
        
        <div className="flex justify-center gap-6 mb-12">
          <button 
            onClick={() => setSubTab('art')}
            className={`px-8 py-3 text-xl rounded-full transition ${subTab === 'art' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
          >
            Художественные
          </button>
          <button 
            onClick={() => setSubTab('doc')}
            className={`px-8 py-3 text-xl rounded-full transition ${subTab === 'doc' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
          >
            Документальные
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {films[subTab].map((film, i) => (
            <FilmCard key={i} {...film} />
          ))}
        </div>
      </div>
      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}