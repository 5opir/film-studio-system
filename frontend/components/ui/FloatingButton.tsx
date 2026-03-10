'use client';
import { Plus } from 'lucide-react';

interface Props {
  onClick: () => void;
}

export default function FloatingButton({ onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-8 left-8 z-50 w-16 h-16 bg-rose-600 hover:bg-rose-700 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
    >
      <Plus className="w-8 h-8" />
    </button>
  );
}