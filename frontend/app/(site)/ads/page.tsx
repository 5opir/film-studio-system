'use client';
import { useState, useEffect } from 'react';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import ReelCard from '@/components/ui/ReelCard';
import api from '@/lib/api';

export default function Ads() {
  const [reels, setReels] = useState<any[]>([]);
  const [filteredReels, setFilteredReels] = useState<any[]>([]);
  const [subTab, setSubTab] = useState<'ad' | 'image' | 'clip' | 'reels'>('ad');
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    async function fetchReels() {
      try {
        const res = await api.get('/api/reels');
        setReels(res.data);
        // Изначальный фильтр для 'ad'
        const filtered = res.data.filter((r: any) => r.type === 'Реклама');
        setFilteredReels(filtered);
      } catch (err) {
        console.error('Error fetching reels:', err);
      }
    }
    fetchReels();
  }, []);

  useEffect(() => {
    let typeMap: { [key: string]: string } = {
      ad: 'Реклама',
      image: 'Имидж',
      clip: 'Клип',
      reels: 'Reels',
    };
    const selectedType = typeMap[subTab];
    const filtered = reels.filter((r: any) => r.type === selectedType);
    setFilteredReels(filtered);
  }, [subTab, reels]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-20">
        <h1 className="text-5xl font-bold mb-12 text-center">Реклама, клипы и Reels</h1>
        
        <div className="flex justify-center gap-6 mb-12 overflow-x-auto pb-4">
          {[
            { label: 'Реклама', value: 'ad' },
            { label: 'Имидж', value: 'image' },
            { label: 'Клип', value: 'clip' },
            { label: 'Reels', value: 'reels' },
          ].map((t) => (
            <button 
              key={t.value}
              onClick={() => setSubTab(t.value as any)}
              className={`px-8 py-3 text-xl rounded-full transition whitespace-nowrap ${subTab === t.value ? 'bg-rose-600' : 'bg-zinc-900 hover:bg-zinc-800'}`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredReels.map((reel: any, i: number) => (
            <ReelCard key={i} title={reel.title} description={reel.description} videoUrl={reel.videoUrl} company={reel.company} />
          ))}
        </div>
      </div>
      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}