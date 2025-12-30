import { useState } from 'react';
import PerformanceGauges from '../components/PerformanceGauges';
import Leaderboard from '../components/Leaderboard';
import RaceTrack from '../components/RaceTrack';
import KandoLiveFeed from '../components/KandoLiveFeed'; // ← ĐÃ IMPORT ĐÚNG!

export default function OverviewPage() {
  const [activeGauge, setActiveGauge] = useState(null);

  const gauges = [
    {
      name: 'TÀI CHÍNH',
      color: '#10b981',
      progressOffset: '141',
      value: '85',
      unit: '%',
      label: 'Overall',
      indicators: [
        { name: 'Food Cost', value: '28%' },
        { name: 'Labor', value: '22%' },
        { name: 'Revenue', value: '105%' },
      ],
    },
    {
      name: 'KHÁCH HÀNG',
      color: '#f59e0b',
      progressOffset: '56',
      value: '4.8',
      unit: '★',
      label: 'Rating',
      indicators: [
        { name: 'Google', value: '4.8★' },
        { name: 'Facebook', value: '4.7★' },
        { name: 'Low Reviews', value: '2' },
      ],
    },
    {
      name: 'NỘI BỘ',
      color: '#3b82f6',
      progressOffset: '113',
      value: '92',
      unit: '',
      label: 'Score',
      indicators: [
        { name: 'Audit', value: '92/100' },
        { name: 'Stories', value: '8/10' },
        { name: 'Team Sync', value: '✓' },
      ],
    },
  ];

  const topRestaurants = [
    { rank: 1, name: 'Lotus Thảo Điền', score: 98, trend: '↑', points: '+12' },
    { rank: 2, name: 'Lotus Landmark 81', score: 95, trend: '↑', points: '+8' },
    { rank: 3, name: 'Lotus Vạn Hạnh', score: 92, trend: '→', points: '0' },
    { rank: 4, name: 'Lotus Vincom Center', score: 89, trend: '↑', points: '+5' },
    { rank: 5, name: 'Lotus Parkson', score: 87, trend: '↓', points: '-3' },
    { rank: 6, name: 'Lotus Crescent Mall', score: 85, trend: '→', points: '0' },
  ];

  const allStores = Array.from({ length: 45 }, (_, i) => ({
    id: i + 1,
    name: i < topRestaurants.length ? topRestaurants[i].name : `Lotus Store ${i + 1}`,
    score: i < topRestaurants.length ? topRestaurants[i].score : Math.floor(Math.random() * 20 + 70),
  }));

  return (
    <div className="w-full pt-6">
      {/* HEADER */}
      <div className="relative mb-8 pb-4 border-b-2 border-yellow-500/20">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/5 to-transparent" />
        <div className="relative flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-yellow-400">TỔNG QUAN HỆ THỐNG</h1>
              <p className="text-xs text-gray-400 font-medium tracking-wider mt-0.5">Lotus Kando Grand Prix 2026</p>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-xs">
              <div className="text-center">
                <div className="text-gray-500 text-[10px] uppercase font-medium">Stores</div>
                <div className="text-yellow-400 font-bold text-lg">45</div>
              </div>
              <div className="w-px h-8 bg-gray-700"></div>
              <div className="text-center">
                <div className="text-gray-500 text-[10px] uppercase font-medium">Period</div>
                <div className="text-gray-300 font-medium text-sm">Dec 2025</div>
              </div>
              <div className="w-px h-8 bg-gray-700"></div>
              <div className="text-center">
                <div className="text-gray-500 text-[10px] uppercase font-medium">Avg</div>
                <div className="text-green-400 font-bold text-lg">91</div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <span className="text-[10px] text-green-400 font-medium uppercase">Live</span>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6 mb-6">
        <PerformanceGauges gauges={gauges} activeGauge={activeGauge} setActiveGauge={setActiveGauge} />
        <Leaderboard topRestaurants={topRestaurants} />
      </div>

      {/* RACE TRACK */}
      <div className="mt-6">
        <RaceTrack stores={allStores} />
      </div>

      {/* KANDO LIVE FEED – ĐÃ HOÀN HẢO! */}
      <KandoLiveFeed />
    </div>
  );
}