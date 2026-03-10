'use client';
import ReactPlayer from 'react-player';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import { useState } from 'react';

// Пример данных — позже подгружайте из API по slug
const filmData = {
  title: 'Последний рубеж',
  description: 'Полное описание фильма...',
  trailerUrl: '', // Rutube embed
  posterUrl: 'https://pic.rutube.ru/playlist/2025/12/09/8b/b2/761109f5-d4c4-11f0-bba5-a63963cb84a2.jpg',
  credits: 'Режиссёр: Имя\nАктёры: Список...',
  fullVideoUrl: null, // Если в открытом доступе
};

export default function FilmPage({ params }: { params: { slug: string } }) {
  const [showModal, setShowModal] = useState(false);
  const router = useRouter();

  // Здесь можно fetch данных по params.slug из API

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        <button onClick={() => router.back()} className="mb-6 text-rose-500 hover:text-rose-400">
          ← Назад
        </button>
        <h1 className="text-5xl font-bold mb-8">{filmData.title}</h1>
        
        <div className="aspect-video mb-8 bg-black rounded-2xl overflow-hidden">
          <ReactPlayer 
            url={filmData.fullVideoUrl || filmData.trailerUrl} 
            width="100%" 
            height="100%" 
            controls 
          />
        </div>
        
        <img 
          src={filmData.posterUrl} 
          alt="Постер" 
          className="w-full max-w-md mx-auto mb-8 rounded-2xl"
        />
        
        <p className="text-xl mb-12">{filmData.description}</p>
        
        <div className="bg-zinc-900 p-8 rounded-2xl">
          <h2 className="text-3xl font-bold mb-6">Титры</h2>
          <pre className="whitespace-pre-wrap text-zinc-300">{filmData.credits}</pre>
        </div>
      </div>
      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}