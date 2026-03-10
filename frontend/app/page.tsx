'use client';
import { useState } from 'react';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import FilmCard from '@/components/ui/FilmCard';
import ReelCard from '@/components/ui/ReelCard';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'cinema' | 'ads'>('cinema');
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />

      {/* Hero Section */}
      <div className="pt-20 pb-16 text-center">
        <h1 className="text-6xl font-bold mb-4">Киностудия «ОЛМО»</h1>
        <p className="text-xl text-zinc-400">Снимаем кино, рекламу, клипы и Reels</p>
      </div>

      {/* Два больших блока */}
      <div className="flex justify-center gap-8 mb-12">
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
          <div className="flex gap-4 mb-8">
            <button className="px-6 py-2 bg-zinc-800 rounded-full">Художественные</button>
            <button className="px-6 py-2 bg-zinc-800 rounded-full">Документальные</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Пример карточек — позже подгрузишь из API */}
            <FilmCard 
              title="Последний рубеж"
              description="Военная драма 2025"
              trailerUrl="https://rutube.ru/play/embed/123456789" 
            />
            {/* Добавь ещё карточки */}
          </div>
        </div>
      ) : (
        <div className="max-w-7xl mx-auto px-6 pb-20">
          <div className="flex gap-4 mb-8 overflow-x-auto pb-4">
            {['Реклама', 'Имидж', 'Клип', 'Reels'].map((t) => (
              <button key={t} className="px-8 py-3 bg-zinc-900 hover:bg-zinc-800 rounded-full whitespace-nowrap">
                {t}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* ReelCard примеры */}
          </div>
        </div>
      )}

      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}