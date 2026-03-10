'use client';
import ReactPlayer from 'react-player';
import { useState } from 'react';

const Player = ReactPlayer as any;

interface Props {
  title: string;
  description: string;
  videoUrl: string;
  company: string;
}

export default function ReelCard({ title, description, videoUrl, company }: Props) {
  const [showPlayer, setShowPlayer] = useState(false);

  return (
    <div className="bg-zinc-900 rounded-3xl overflow-hidden group relative">
      <div className="relative aspect-video bg-black cursor-pointer" onClick={() => setShowPlayer(true)}>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-16 h-16 bg-rose-600/80 rounded-full flex items-center justify-center">
            <svg className="w-8 h-8 ml-1" fill="white" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
        <img
          src="https://via.placeholder.com/640x360?text=Reel+Cover"
          alt="cover"
          className="w-full h-full object-cover"
        />
      </div>
      {showPlayer && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
          onClick={() => setShowPlayer(false)}
        >
          <div className="max-w-4xl w-full p-4" onClick={e => e.stopPropagation()}>
            <Player url={videoUrl} width="100%" height="auto" controls playing />
          </div>
        </div>
      )}
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-1">{title}</h3>
        <p className="text-sm text-rose-500 mb-2">{company}</p>
        <p className="text-zinc-400 line-clamp-3">{description}</p>
      </div>
    </div>
  );
}