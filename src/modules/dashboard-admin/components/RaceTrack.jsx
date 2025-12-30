import { useState } from 'react';

export default function RaceTrack({ stores }) {
  const [hoveredStore, setHoveredStore] = useState(null);
  const [selectedStore, setSelectedStore] = useState(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [selectedQuarter, setSelectedQuarter] = useState(1);

  const getQuarterScore = (store) => {
    const scoreKey = `q${selectedQuarter}_score`;
    return store[scoreKey] || store.score || 0;
  };

  const sortedStores = [...stores].sort((a, b) => getQuarterScore(b) - getQuarterScore(a)).slice(0, 20);

  const getCarColor = (index) => {
    if (index === 0) return { main: '#fbbf24', dark: '#d97706', light: '#fef3c7' };
    if (index === 1) return { main: '#d1d5db', dark: '#6b7280', light: '#f3f4f6' };
    if (index === 2) return { main: '#fb923c', dark: '#ea580c', light: '#fed7aa' };
    if (index < 10) return { main: '#3b82f6', dark: '#1e40af', light: '#dbeafe' };
    if (index < 20) return { main: '#10b981', dark: '#047857', light: '#d1fae5' };
    return { main: '#6b7280', dark: '#374151', light: '#e5e7eb' };
  };

  const getCarPosition = (index, total) => {
    const trackWidth = 1400;
    const trackHeight = 700;
    
    const rectWidth = 1100;
    const rectHeight = 500;
    const startX = (trackWidth - rectWidth) / 2;
    const startY = (trackHeight - rectHeight) / 2;
    
    // Single lane - all cars in one racing line
    const laneOffset = 35; // Middle racing line
    
    const topLength = rectWidth - laneOffset * 2;
    const rightLength = rectHeight - laneOffset * 2;
    const bottomLength = rectWidth - laneOffset * 2;
    const leftLength = rectHeight - laneOffset * 2;
    const totalPerimeter = topLength + rightLength + bottomLength + leftLength;
    
    // Space between cars
    const carSpacing = totalPerimeter / total;
    
    // Progress around track - #1 is at finish line, #2 behind, etc.
    // Position 0 (1st place) is at the end of top straight (finish line)
    // Others follow behind in order
    let progress = (topLength - 50) - (index * carSpacing);
    
    // Wrap around if negative
    if (progress < 0) {
      progress = totalPerimeter + progress;
    }
    
    let x, y, rotation;
    
    if (progress < topLength) {
      x = startX + laneOffset + progress;
      y = startY + laneOffset;
      rotation = 0;
    } else if (progress < topLength + rightLength) {
      const rightProgress = progress - topLength;
      x = startX + rectWidth - laneOffset;
      y = startY + laneOffset + rightProgress;
      rotation = 90;
    } else if (progress < topLength + rightLength + bottomLength) {
      const bottomProgress = progress - topLength - rightLength;
      x = startX + rectWidth - laneOffset - bottomProgress;
      y = startY + rectHeight - laneOffset;
      rotation = 180;
    } else {
      const leftProgress = progress - topLength - rightLength - bottomLength;
      x = startX + laneOffset;
      y = startY + rectHeight - laneOffset - leftProgress;
      rotation = 270;
    }

    return { x, y, rotation };
  };

  const quarterNames = {
    1: 'Q1 (Tháng 1-3)',
    2: 'Q2 (Tháng 4-6)', 
    3: 'Q3 (Tháng 7-9)',
    4: 'Q4 (Tháng 10-12)'
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl p-4 border-2 border-yellow-500/30 shadow-2xl overflow-hidden">
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(234, 179, 8, 0.15) 25%, rgba(234, 179, 8, 0.15) 26%, transparent 27%),
            linear-gradient(90deg, transparent 24%, rgba(234, 179, 8, 0.15) 25%, rgba(234, 179, 8, 0.15) 26%, transparent 27%)
          `,
          backgroundSize: '50px 50px'
        }}></div>
      </div>

      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
              </svg>
            </div>
            <div>
              <h2 className="text-xl font-bold text-yellow-400 tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                🏁 ĐƯỜNG ĐUA GRAND PRIX - {quarterNames[selectedQuarter]}
              </h2>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                Top 20 Nhà Hàng • Chặng {selectedQuarter}/4 • Click Để Xem Chi Tiết
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-400 mr-1">Chặng:</span>
              {[1, 2, 3, 4].map(q => (
                <button
                  key={q}
                  onClick={() => {
                    setSelectedQuarter(q);
                    setSelectedStore(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedQuarter === q
                      ? 'bg-yellow-400 text-black shadow-lg scale-105'
                      : 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-600'
                  }`}
                >
                  Q{q}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-4 border-l border-gray-700 pl-4">
              <button
                onClick={() => setZoomLevel(Math.max(0.6, zoomLevel - 0.2))}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-xs text-gray-300 transition-colors"
              >
                −
              </button>
              <span className="text-xs text-gray-400 font-mono w-12 text-center">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel(Math.min(1.5, zoomLevel + 0.2))}
                className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 border border-gray-600 rounded-lg text-xs text-gray-300 transition-colors"
              >
                +
              </button>
            </div>
          </div>
        </div>

        <div className="relative w-full overflow-x-auto overflow-y-hidden rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 p-4">
          <div 
            className="relative mx-auto transition-transform duration-300"
            style={{ 
              width: '1400px', 
              height: '700px',
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'center center'
            }}
          >
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1400 700">
              <defs>
                <linearGradient id="asphaltGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#374151" />
                  <stop offset="50%" stopColor="#1f2937" />
                  <stop offset="100%" stopColor="#374151" />
                </linearGradient>
              </defs>

              <rect x="130" y="90" width="1140" height="520" rx="40" fill="url(#asphaltGradient)" opacity="0.6" />
              <rect x="110" y="70" width="1180" height="560" rx="50" fill="none" stroke="#dc2626" strokeWidth="8" opacity="0.6" />
              <rect x="130" y="90" width="1140" height="520" rx="40" fill="none" stroke="#4b5563" strokeWidth="2" strokeDasharray="20,10" opacity="0.5" />
              <rect x="150" y="110" width="1100" height="480" rx="35" fill="none" stroke="#facc15" strokeWidth="3" opacity="0.8" />
              <rect x="170" y="130" width="1060" height="440" rx="30" fill="none" stroke="#4b5563" strokeWidth="2" strokeDasharray="20,10" opacity="0.5" />
              <rect x="190" y="150" width="1020" height="400" rx="25" fill="none" stroke="#16a34a" strokeWidth="6" opacity="0.4" />

              <g transform="translate(150, 85)">
                {Array.from({ length: 20 }).map((_, i) => (
                  <rect key={i} x={i * 10} y="0" width="10" height="8" fill={i % 2 === 0 ? '#ffffff' : '#000000'} />
                ))}
                {Array.from({ length: 20 }).map((_, i) => (
                  <rect key={`b-${i}`} x={i * 10} y="8" width="10" height="8" fill={i % 2 === 0 ? '#000000' : '#ffffff'} />
                ))}
              </g>

              <text x="350" y="75" textAnchor="middle" fill="#facc15" fontSize="14" fontWeight="bold" fontFamily="system-ui">
                🏁 START / FINISH
              </text>

              <g>
                <circle cx="1230" cy="120" r="8" fill="#22c55e" opacity="0.8" />
                <text x="1230" y="105" textAnchor="middle" fill="#22c55e" fontSize="10" fontWeight="bold">T1</text>
                <circle cx="1230" cy="580" r="8" fill="#3b82f6" opacity="0.8" />
                <text x="1230" y="565" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="bold">T2</text>
                <circle cx="170" cy="580" r="8" fill="#f59e0b" opacity="0.8" />
                <text x="170" y="565" textAnchor="middle" fill="#f59e0b" fontSize="10" fontWeight="bold">T3</text>
                <circle cx="170" cy="120" r="8" fill="#a855f7" opacity="0.8" />
                <text x="170" y="105" textAnchor="middle" fill="#a855f7" fontSize="10" fontWeight="bold">T4</text>
              </g>

              <rect x="400" y="95" width="400" height="10" fill="#8b5cf6" opacity="0.4" rx="2" />
              <text x="600" y="92" textAnchor="middle" fill="#a78bfa" fontSize="9" fontWeight="bold">DRS ZONE</text>

              <text x="700" y="80" textAnchor="middle" fill="#22c55e" fontSize="11" fontWeight="bold">SECTOR 1</text>
              <text x="1280" y="350" textAnchor="middle" fill="#3b82f6" fontSize="11" fontWeight="bold" transform="rotate(90 1280 350)">S2</text>
              <text x="700" y="630" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold">SECTOR 3</text>
            </svg>

            {sortedStores.map((store, index) => {
              const pos = getCarPosition(index, sortedStores.length);
              const colors = getCarColor(index);
              const isHovered = hoveredStore === store.id;
              const isSelected = selectedStore?.id === store.id;

              return (
                <div
                  key={store.id}
                  className="absolute transition-all duration-500 cursor-pointer"
                  style={{
                    left: `${pos.x}px`,
                    top: `${pos.y}px`,
                    transform: `translate(-50%, -50%) rotate(${pos.rotation}deg) scale(${isHovered || isSelected ? 1.5 : 1})`,
                    zIndex: isSelected ? 200 : isHovered ? 100 : 50 - index,
                  }}
                  onMouseEnter={() => setHoveredStore(store.id)}
                  onMouseLeave={() => setHoveredStore(null)}
                  onClick={() => setSelectedStore(store)}
                >
                  <div className="relative">
                    {(isHovered || isSelected) && (
                      <div 
                        className="absolute inset-0 rounded-lg blur-xl animate-pulse"
                        style={{ backgroundColor: colors.main, opacity: 0.8, width: '60px', height: '40px', left: '-6px', top: '-6px' }}
                      ></div>
                    )}

                    <svg width="56" height="36" viewBox="0 0 56 36" className="relative drop-shadow-2xl">
                      <defs>
                        <linearGradient id={`carGrad${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor={colors.light} />
                          <stop offset="50%" stopColor={colors.main} />
                          <stop offset="100%" stopColor={colors.dark} />
                        </linearGradient>
                        <radialGradient id={`wheel${index}`}>
                          <stop offset="0%" stopColor="#374151" />
                          <stop offset="70%" stopColor="#1f2937" />
                          <stop offset="100%" stopColor="#000000" />
                        </radialGradient>
                        <filter id={`shadow${index}`}>
                          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.6"/>
                        </filter>
                      </defs>

                      {/* Rear wing (spoiler) */}
                      <rect x="2" y="12" width="1.5" height="8" fill={colors.dark} rx="0.3" />
                      <rect x="2" y="20" width="1.5" height="8" fill={colors.dark} rx="0.3" />
                      <path d="M 0 10 L 5 10 L 5 12 L 0 13 Z" fill={`url(#carGrad${index})`} stroke={colors.dark} strokeWidth="0.5" />
                      <path d="M 0 28 L 5 30 L 5 32 L 0 32 Z" fill={`url(#carGrad${index})`} stroke={colors.dark} strokeWidth="0.5" />

                      {/* Rear wheels (bigger) */}
                      <ellipse cx="10" cy="9" rx="4" ry="5" fill={`url(#wheel${index})`} stroke="#000" strokeWidth="1.2" />
                      <ellipse cx="10" cy="9" rx="2.5" ry="3" fill="#1f2937" />
                      <circle cx="10" cy="9" r="1.2" fill="#4b5563" />
                      
                      <ellipse cx="10" cy="33" rx="4" ry="5" fill={`url(#wheel${index})`} stroke="#000" strokeWidth="1.2" />
                      <ellipse cx="10" cy="33" rx="2.5" ry="3" fill="#1f2937" />
                      <circle cx="10" cy="33" r="1.2" fill="#4b5563" />

                      {/* Main body - aerodynamic shape */}
                      <path 
                        d="M 12 14 L 18 11 L 32 11 L 38 14 L 48 15 L 52 16.5 L 52 25.5 L 48 27 L 38 28 L 32 31 L 18 31 L 12 28 Z" 
                        fill={`url(#carGrad${index})`}
                        stroke={colors.dark}
                        strokeWidth="1.5"
                        filter={`url(#shadow${index})`}
                      />

                      {/* Cockpit/Driver area */}
                      <ellipse cx="24" cy="21" rx="6" ry="7" fill="rgba(20, 30, 50, 0.8)" stroke={colors.dark} strokeWidth="1" />
                      
                      {/* Helmet visible */}
                      <ellipse cx="24" cy="20" rx="2.5" ry="3" fill="rgba(100, 150, 200, 0.7)" />
                      <path d="M 22 19 Q 24 17 26 19" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" fill="none" />

                      {/* Side pods */}
                      <ellipse cx="30" cy="16" rx="3" ry="2" fill={colors.main} opacity="0.7" />
                      <ellipse cx="30" cy="26" rx="3" ry="2" fill={colors.main} opacity="0.7" />

                      {/* Air intake */}
                      <rect x="20" y="12" width="8" height="2" rx="1" fill="rgba(0,0,0,0.6)" />

                      {/* Racing number plate */}
                      <rect x="28" y="19" width="6" height="4" rx="0.5" fill="rgba(255,255,255,0.9)" />
                      <text x="31" y="22.5" fontSize="3" fontWeight="bold" fill={colors.dark} textAnchor="middle">{(index + 1) % 100}</text>

                      {/* Front wheels (smaller) */}
                      <ellipse cx="42" cy="12" rx="3" ry="4" fill={`url(#wheel${index})`} stroke="#000" strokeWidth="1" />
                      <ellipse cx="42" cy="12" rx="2" ry="2.5" fill="#1f2937" />
                      <circle cx="42" cy="12" r="1" fill="#4b5563" />
                      
                      <ellipse cx="42" cy="30" rx="3" ry="4" fill={`url(#wheel${index})`} stroke="#000" strokeWidth="1" />
                      <ellipse cx="42" cy="30" rx="2" ry="2.5" fill="#1f2937" />
                      <circle cx="42" cy="30" r="1" fill="#4b5563" />

                      {/* Front wing */}
                      <path d="M 48 13 L 54 12 L 54 14 L 48 14.5 Z" fill={colors.main} stroke={colors.dark} strokeWidth="0.5" opacity="0.9" />
                      <path d="M 48 27.5 L 54 28 L 54 30 L 48 29 Z" fill={colors.main} stroke={colors.dark} strokeWidth="0.5" opacity="0.9" />
                      <rect x="48" y="14.5" width="6" height="13" fill={`url(#carGrad${index})`} stroke={colors.dark} strokeWidth="0.8" rx="1" />

                      {/* Racing stripes */}
                      <line x1="15" y1="18" x2="45" y2="18" stroke="white" strokeWidth="0.8" opacity="0.6" />
                      <line x1="15" y1="21" x2="45" y2="21" stroke={colors.light} strokeWidth="1.2" opacity="0.8" />
                      <line x1="15" y1="24" x2="45" y2="24" stroke="white" strokeWidth="0.8" opacity="0.6" />

                      {/* Exhaust pipes */}
                      <circle cx="13" cy="16" r="1" fill="#ff6b6b" opacity="0.8" />
                      <circle cx="13" cy="26" r="1" fill="#ff6b6b" opacity="0.8" />
                    </svg>

                    {/* Position badge */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-black rounded-full flex items-center justify-center border-2 border-white shadow-xl" style={{ borderColor: isSelected ? '#facc15' : 'white' }}>
                      <span className="text-[9px] font-black text-white">{index + 1}</span>
                    </div>

                    {/* Store name label */}
                    <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap">
                      <div className="bg-black/90 px-2 py-0.5 rounded text-[8px] font-bold text-yellow-400 border border-yellow-400/30 shadow-lg">
                        {store.name}
                      </div>
                    </div>

                    {/* Medal for top 3 */}
                    {index < 3 && (
                      <div className="absolute -left-2 -top-1">
                        <div className="text-xl drop-shadow-lg">
                          {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                        </div>
                      </div>
                    )}

                    {/* Hover tooltip */}
                    {isHovered && !isSelected && (
                      <div 
                        className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap pointer-events-none"
                        style={{ bottom: 'calc(100% + 16px)' }}
                      >
                        <div className="bg-black/95 backdrop-blur-sm px-3 py-2 rounded-lg border-2 border-yellow-400 shadow-2xl">
                          <div className="text-yellow-400 font-bold text-xs mb-0.5" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                            #{index + 1} • {store.name}
                          </div>
                          <div className="text-gray-300 text-[10px] font-mono">
                            Score: <span className="text-green-400 font-bold">{getQuarterScore(store)}</span> • {quarterNames[selectedQuarter]}
                          </div>
                          <div className="text-yellow-300 text-[9px] mt-0.5 italic">Click để xem chi tiết</div>
                        </div>
                        <div className="absolute left-1/2 -translate-x-1/2 -bottom-2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-yellow-400"></div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-yellow-400/50">
              <div className="text-yellow-400 text-xs font-bold mb-1">🏁 {quarterNames[selectedQuarter]}</div>
              <div className="text-gray-300 text-[10px] font-mono">
                Racers: <span className="text-white font-bold">20</span>
              </div>
              <div className="text-gray-300 text-[10px] font-mono">
                Chặng: <span className="text-white font-bold">{selectedQuarter}/4</span>
              </div>
            </div>
          </div>
        </div>

        {selectedStore && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[1000] flex items-center justify-center p-4" onClick={() => setSelectedStore(null)}>
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border-2 border-yellow-400 shadow-2xl relative max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => setSelectedStore(null)}
                className="absolute top-3 right-3 w-8 h-8 bg-red-500 hover:bg-red-600 rounded-full flex items-center justify-center text-white font-bold transition-colors z-10"
              >
                ✕
              </button>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center shadow-xl">
                    <div className="text-center">
                      <div className="text-2xl font-black text-black">#{sortedStores.findIndex(s => s.id === selectedStore.id) + 1}</div>
                      <div className="text-[8px] font-bold text-black/70">RANK</div>
                    </div>
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold text-yellow-400" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                      {selectedStore.name}
                    </h3>
                    {sortedStores.findIndex(s => s.id === selectedStore.id) < 3 && (
                      <span className="text-2xl">
                        {sortedStores.findIndex(s => s.id === selectedStore.id) === 0 ? '🥇' : 
                         sortedStores.findIndex(s => s.id === selectedStore.id) === 1 ? '🥈' : '🥉'}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-black/40 rounded-lg p-3 border border-green-500/30">
                      <div className="text-gray-400 text-xs mb-1">Điểm Số {quarterNames[selectedQuarter]}</div>
                      <div className="text-green-400 text-2xl font-bold font-mono">{getQuarterScore(selectedStore)}</div>
                    </div>

                    <div className="bg-black/40 rounded-lg p-3 border border-blue-500/30">
                      <div className="text-gray-400 text-xs mb-1">Chặng Đua</div>
                      <div className="text-blue-400 text-2xl font-bold">Q{selectedQuarter}</div>
                    </div>

                    <div className="bg-black/40 rounded-lg p-3 border border-purple-500/30">
                      <div className="text-gray-400 text-xs mb-1">Đối Thủ</div>
                      <div className="text-purple-400 text-2xl font-bold">{sortedStores.length}</div>
                    </div>

                    <div className="bg-black/40 rounded-lg p-3 border border-orange-500/30">
                      <div className="text-gray-400 text-xs mb-1">Vị Trí</div>
                      <div className="text-orange-400 text-2xl font-bold">
                        #{sortedStores.findIndex(s => s.id === selectedStore.id) + 1}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4">
                    <div className="text-gray-400 text-xs mb-2">Performance vs Top Score</div>
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-green-500 via-yellow-400 to-red-500 transition-all duration-500"
                        style={{ width: `${(getQuarterScore(selectedStore) / getQuarterScore(sortedStores[0])) * 100}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>0</span>
                      <span>{Math.round((getQuarterScore(selectedStore) / getQuarterScore(sortedStores[0])) * 100)}%</span>
                      <span>{getQuarterScore(sortedStores[0])}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-700/50">
                    <div className="text-gray-400 text-xs mb-2">So Sánh Tất Cả Các Chặng</div>
                    <div className="grid grid-cols-4 gap-2">
                      {[1, 2, 3, 4].map(q => {
                        const qScore = selectedStore[`q${q}_score`] || selectedStore.score || 0;
                        return (
                          <div key={q} className={`bg-black/20 rounded p-2 text-center border ${selectedQuarter === q ? 'border-yellow-400' : 'border-gray-700'}`}>
                            <div className="text-gray-400 text-[9px] mb-1">Q{q}</div>
                            <div className="text-white text-sm font-bold font-mono">{qScore}</div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-4 pt-3 border-t border-gray-700/50">
          <div className="flex flex-wrap items-center justify-center gap-4 text-[10px]">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">1st Place</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-gray-200 to-gray-400 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">2nd Place</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-orange-400 to-orange-600 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">3rd Place</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-blue-400 to-blue-600 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">Top 4-10</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-green-400 to-green-600 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">Top 11-20</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 bg-gradient-to-br from-gray-500 to-gray-700 rounded shadow-lg"></div>
              <span className="text-gray-400 font-medium">Others</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}