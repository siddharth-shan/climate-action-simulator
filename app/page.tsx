'use client';

import { useGameStore } from '@/store/gameStore';
import LandingPage from '@/components/LandingPage';
import GameBoard from '@/components/GameBoard';

export default function Home() {
  const gameStatus = useGameStore((state) => state.gameStatus);

  return (
    <main>
      {gameStatus === 'menu' ? <LandingPage /> : <GameBoard />}
    </main>
  );
}
