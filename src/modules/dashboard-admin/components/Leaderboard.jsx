export default function Leaderboard({ topRestaurants }) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl p-4 border-2 border-yellow-500/30 shadow-2xl overflow-hidden">
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(234, 179, 8, 0.1) 25%, rgba(234, 179, 8, 0.1) 26%, transparent 27%),
            linear-gradient(90deg, transparent 24%, rgba(234, 179, 8, 0.1) 25%, rgba(234, 179, 8, 0.1) 26%, transparent 27%)
          `,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      {/* Top glowing line - REMOVED animation */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent"></div>

      {/* Corner accents - REMOVED pulse */}
      <div className="absolute top-4 right-4 w-12 h-12 border-t-2 border-r-2 border-yellow-500/40"></div>
      <div className="absolute bottom-4 left-4 w-12 h-12 border-b-2 border-l-2 border-yellow-500/40"></div>

      <div className="relative z-10">
        {/* Header with trophy - NO pulse */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2.5 mb-2">
            {/* Trophy icon - Left - NO pulse */}
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-400 rounded-full blur-lg opacity-30"></div>
              <div className="relative w-7 h-7 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
            
            {/* Title - System font */}
            <h2 className="text-lg font-bold text-yellow-400 tracking-wide" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              BẢNG XẾP HẠNG
            </h2>

            {/* Trophy icon - Right - NO pulse */}
            <div className="relative">
              <div className="absolute inset-0 bg-yellow-400 rounded-full blur-lg opacity-30"></div>
              <div className="relative w-7 h-7 bg-gradient-to-br from-yellow-400 via-yellow-500 to-orange-500 rounded-full flex items-center justify-center shadow-xl">
                <svg className="w-4 h-4 text-black" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
          </div>
          <p className="text-[9px] text-gray-400 uppercase tracking-wider font-medium" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
            Top 5 Cửa Hàng Xuất Sắc
          </p>
        </div>

        {/* Leaderboard entries - Better spacing */}
        <div className="space-y-2.5">
          {topRestaurants.slice(0, 5).map((r, i) => {
            const isTop3 = i < 3;
            const rankColors = [
              'from-yellow-400 to-yellow-600',
              'from-gray-300 to-gray-500',
              'from-orange-400 to-orange-600'
            ];
            const glowColors = ['#facc15', '#d1d5db', '#fb923c'];
            
            return (
              <div
                key={i}
                className="group relative"
                style={{
                  animation: `slideIn 0.4s ease-out ${i * 0.08}s backwards`
                }}
              >
                {isTop3 && (
                  <div 
                    className="absolute inset-0 rounded-xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                    style={{ backgroundColor: glowColors[i] }}
                  ></div>
                )}

                <div className="relative flex items-center gap-3 p-3 rounded-xl border bg-black/60 backdrop-blur-sm border-gray-800 hover:border-gray-700 transition-all duration-300 hover:scale-[1.01] hover:shadow-lg">
                  {/* Rank badge - NO pulse */}
                  <div className="relative flex-shrink-0">
                    {isTop3 ? (
                      <div className="relative">
                        <div className={`absolute inset-0 bg-gradient-to-br ${rankColors[i]} rounded-lg blur-sm opacity-40`}></div>
                        <div className={`relative w-9 h-9 bg-gradient-to-br ${rankColors[i]} rounded-lg flex items-center justify-center shadow-xl border border-white/20`}>
                          <span className="text-base font-bold text-black" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{r.rank}</span>
                        </div>
                        {i === 0 && (
                          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-yellow-400 rounded-full flex items-center justify-center">
                            <svg className="w-2 h-2 text-black" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z" />
                            </svg>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="w-9 h-9 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg flex items-center justify-center border border-gray-700">
                        <span className="text-base font-bold text-gray-400" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>{r.rank}</span>
                      </div>
                    )}
                  </div>

                  {/* Restaurant info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <h3 className="font-bold text-sm text-white truncate">
                        {r.name}
                      </h3>
                      {isTop3 && (
                        <div className="flex-shrink-0 px-1.5 py-0.5 bg-yellow-500/20 border border-yellow-500/50 rounded">
                          <span className="text-[8px] font-bold text-yellow-400 uppercase">Hot</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Score bar - NO slide animation */}
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 bg-gray-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${(r.score / 100) * 100}%`,
                            background: isTop3 
                              ? `linear-gradient(to right, ${glowColors[i]}, ${glowColors[i]}dd)`
                              : 'linear-gradient(to right, #4b5563, #6b7280)',
                            boxShadow: isTop3 ? `0 0 8px ${glowColors[i]}70` : 'none'
                          }}
                        ></div>
                      </div>
                      <span className={`text-xs font-bold ${isTop3 ? 'text-yellow-400' : 'text-gray-400'}`} style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
                        {r.score}
                      </span>
                    </div>
                  </div>

                  {/* Trend indicator */}
                  <div className="flex-shrink-0 flex items-center gap-1.5">
                    <div className={`text-base ${r.trend === '↑' ? 'text-green-400' : r.trend === '↓' ? 'text-red-400' : 'text-gray-400'}`}>
                      {r.trend}
                    </div>
                    <span className="text-[10px] font-bold text-gray-400">{r.points}</span>
                  </div>

                  {/* Scan line effect - REMOVED */}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer - Static */}
        <div className="mt-4 pt-3 border-t border-gray-700/50">
          <div className="flex items-center justify-center gap-3 text-[10px]">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              <span className="text-gray-400 font-medium" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>LIVE</span>
            </div>
            <div className="w-px h-3 bg-gray-700"></div>
            <span className="text-gray-400 font-medium" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
              Cập nhật: <span className="text-yellow-400">2 phút trước</span>
            </span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
}