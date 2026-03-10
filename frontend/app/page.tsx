'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import FilmCard from '@/components/ui/FilmCard';
import ReelCard from '@/components/ui/ReelCard';
import api from '@/lib/api';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'cinema' | 'ads'>('cinema');
  const [showModal, setShowModal] = useState(false);

  // Для кино
  const [films, setFilms] = useState<{ art: any[], doc: any[] }>({ art: [], doc: [] });
  const [cinemaSubTab, setCinemaSubTab] = useState<'art' | 'doc'>('art');

  // Для рекламы
  const [reels, setReels] = useState<any[]>([]);
  const [adsSubTab, setAdsSubTab] = useState<'ad' | 'image' | 'clip' | 'reels'>('ad');
  const [filteredReels, setFilteredReels] = useState<any[]>([]);

  useEffect(() => {
    async function fetchData() {
      try {
        // Загрузка фильмов
        const filmsRes = await api.get('/api/films');
        const art = filmsRes.data.filter((f: any) => f.type === 'Художественные');
        const doc = filmsRes.data.filter((f: any) => f.type === 'Документальные');
        setFilms({ art, doc });

        // Загрузка reels
        const reelsRes = await api.get('/api/reels');
        setReels(reelsRes.data);
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    let typeMap: { [key: string]: string } = {
      ad: 'Реклама',
      image: 'Имидж',
      clip: 'Клип',
      reels: 'Reels',
    };
    const selectedType = typeMap[adsSubTab];
    const filtered = reels.filter((r: any) => r.type === selectedType);
    setFilteredReels(filtered);
  }, [adsSubTab, reels]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto text-center pt-32">
        <h1 className="text-6xl font-bold mb-12">Киностудия «ОЛЬМО»</h1>
        <p className="text-xl text-zinc-400">Снимаем кино, рекламу, клипы и Reels</p>
      </div>

      {/* Два больших блока */}
      <div className="flex justify-center gap-8 my-12">
        <button
          onClick={() => setActiveTab('cinema')}
          className={`px-10 py-4 text-2xl font-semibold rounded-xl transition-all ${
            activeTab === 'cinema'
              ? 'bg-rose-600 text-white scale-105'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
        >
          Кино и сериалы
        </button>
        <button
          onClick={() => setActiveTab('ads')}
          className={`px-10 py-4 text-2xl font-semibold rounded-xl transition-all ${
            activeTab === 'ads'
              ? 'bg-rose-600 text-white scale-105'
              : 'bg-zinc-900 hover:bg-zinc-800'
          }`}
        >
          Реклама, клипы и Reels
        </button>
      </div>

      {/* Контент в зависимости от таба */}
      {activeTab === 'cinema' ? (
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex justify-center gap-6 mb-12 overflow-x-auto">
            <button
              onClick={() => setCinemaSubTab('art')}
              className={`px-8 py-3 text-xl rounded-full transition ${cinemaSubTab === 'art' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
            >
              Художественные
            </button>
            <button
              onClick={() => setCinemaSubTab('doc')}
              className={`px-8 py-3 text-xl rounded-full transition ${cinemaSubTab === 'doc' ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
            >
              Документальные
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {films[cinemaSubTab].map((film: any) => (
              <FilmCard
                key={film._id}
                _id={film._id}
                title={film.title}
                description={film.description}
                trailerUrl={film.trailerUrl}
              />
            ))}
          </div>

          {films[cinemaSubTab].length === 0 && (
            <div className="text-center text-zinc-500 text-xl py-20">
              В этой категории пока нет фильмов
            </div>
          )}
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex justify-center gap-6 mb-12 overflow-x-auto">
            {[
              { label: 'Реклама', value: 'ad' },
              { label: 'Имидж', value: 'image' },
              { label: 'Клип', value: 'clip' },
              { label: 'Reels', value: 'reels' },
            ].map((t) => (
              <button
                key={t.value}
                onClick={() => setAdsSubTab(t.value as any)}
                className={`px-8 py-3 text-xl rounded-full transition whitespace-nowrap ${adsSubTab === t.value ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReels.map((reel: any) => (
              <ReelCard
                key={reel._id}
                title={reel.title}
                description={reel.description}
                videoUrl={reel.videoUrl}
                company={reel.company}
              />
            ))}
          </div>

          {filteredReels.length === 0 && (
            <div className="text-center text-zinc-500 text-xl py-20">
              В этой категории пока нет контента
            </div>
          )}
        </div>
      )}

      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
