'use client';
import ReactPlayer from 'react-player';
import { useRouter } from 'next/navigation';

const Player = ReactPlayer as any;

interface Props {
  _id: string;
  title: string;
  description: string;
  trailerUrl: string;
}

export default function FilmCard({ _id, title, description, trailerUrl }: Props) {
  const router = useRouter();

  return (
    <div className="bg-zinc-900 rounded-3xl overflow-hidden group">
      <div className="relative aspect-video bg-black">
        <Player
          url={trailerUrl}
          width="100%"
          height="100%"
          light
          playing={false}
        />
      </div>
      <div className="p-6">
        <h3 className="text-2xl font-semibold mb-2">{title}</h3>
        <p className="text-zinc-400 line-clamp-3">{description}</p>
        <button
          onClick={() => router.push(`/cinema/${_id}`)}
          className="mt-6 text-rose-500 font-medium hover:text-rose-400 transition"
        >
          Подробнее →
        </button>
      </div>
    </div>
  );
}