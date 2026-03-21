'use client';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/ui/Navbar';
import FloatingButton from '@/components/ui/FloatingButton';
import RequestModal from '@/components/ui/RequestModal';
import { useState, useEffect, use } from 'react';
import api from '@/lib/api';
import { convertToEmbedUrl } from '@/lib/utils';

interface Film {
  _id: string;
  title: string;
  description: string;
  trailerUrl: string;
  posterUrl?: string;
  credits?: string;
  fullVideoUrl?: string;
  type: string;
}

export default function FilmPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [showModal, setShowModal] = useState(false);
  const [filmData, setFilmData] = useState<Film | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchFilm() {
      try {
        const res = await api.get(`/api/films/${resolvedParams.id}`);
        setFilmData(res.data);
      } catch (err) {
        console.error('Error fetching film:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFilm();
  }, [resolvedParams.id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-2xl">Загрузка...</div>
        </div>
      </div>
    );
  }

  if (!filmData) {
    return (
      <div className="min-h-screen bg-zinc-950 text-white">
        <Navbar />
        <div className="flex items-center justify-center h-screen">
          <div className="text-2xl">Фильм не найден</div>
        </div>
      </div>
    );
  }

  const videoUrl = convertToEmbedUrl(filmData.fullVideoUrl || filmData.trailerUrl);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navbar />
      <div className="max-w-5xl mx-auto px-6 pt-32 pb-20">
        <button onClick={() => router.back()} className="mb-6 text-rose-500 hover:text-rose-400">
          ← Назад
        </button>
        <h1 className="text-5xl font-bold mb-8">{filmData.title}</h1>

        <div className="aspect-video mb-8 bg-black rounded-2xl overflow-hidden">
          {videoUrl ? (
            <iframe
              width="100%"
              height="100%"
              src={videoUrl}
              title={filmData.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="flex items-center justify-center h-full text-zinc-500">
              Видео недоступно
            </div>
          )}
        </div>

        {filmData.posterUrl && (
          <img
            src={filmData.posterUrl}
            alt="Постер"
            className="w-full max-w-md mx-auto mb-8 rounded-2xl"
          />
        )}

        <p className="text-xl mb-12">{filmData.description}</p>

        {filmData.credits && (
          <div className="bg-zinc-900 p-8 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">Титры</h2>
            <pre className="whitespace-pre-wrap text-zinc-300">{filmData.credits}</pre>
          </div>
        )}
      </div>
      <FloatingButton onClick={() => setShowModal(true)} />
      <RequestModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}
