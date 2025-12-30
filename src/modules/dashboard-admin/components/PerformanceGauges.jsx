export default function PerformanceGauges({ gauges }) {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-3xl p-8 border-2 border-yellow-500/30 shadow-2xl overflow-hidden">
      {/* Animated racing grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute inset-0 animate-pulse" style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(234, 179, 8, 0.1) 25%, rgba(234, 179, 8, 0.1) 26%, transparent 27%, transparent 74%, rgba(234, 179, 8, 0.1) 75%, rgba(234, 179, 8, 0.1) 76%, transparent 77%, transparent),
            linear-gradient(90deg, transparent 24%, rgba(234, 179, 8, 0.1) 25%, rgba(234, 179, 8, 0.1) 26%, transparent 27%, transparent 74%, rgba(234, 179, 8, 0.1) 75%, rgba(234, 179, 8, 0.1) 76%, transparent 77%, transparent)
          `,
          backgroundSize: '50px 50px',
          animationDuration: '3s'
        }}></div>
      </div>

      {/* Animated top racing stripe */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent">
        <div className="h-full w-1/3 bg-white/50 animate-[slide_2s_ease-in-out_infinite]"></div>
      </div>
      
      {/* Corner accents */}
      <div className="absolute top-4 right-4 w-16 h-16 border-t-2 border-r-2 border-yellow-500/30 rounded-tr-2xl animate-pulse"></div>
      <div className="absolute bottom-4 left-4 w-16 h-16 border-b-2 border-l-2 border-red-500/30 rounded-bl-2xl animate-pulse" style={{ animationDelay: '1s' }}></div>

      <div className="relative z-10">
        {/* Header with racing flag */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-red-500 rounded-lg flex items-center justify-center shadow-lg animate-pulse">
              <svg className="w-5 h-5 text-black" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zM8 7a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zM14 4a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" />
              </svg>
            </div>
            <div className="h-8 w-1 bg-gradient-to-b from-yellow-400 to-red-500"></div>
            <span className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em]">Performance Telemetry</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gauges.map((gauge, i) => (
            <div key={i} className="relative group">
              {/* Outer container with glow */}
              <div className="relative bg-black/60 backdrop-blur-sm rounded-2xl p-6 border-2 border-gray-800 hover:border-gray-700 transition-all duration-500 hover:shadow-2xl hover:shadow-gray-900/50 hover:scale-105">
                
                {/* Animated top accent bar */}
                <div className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-gray-700 via-gray-600 to-gray-700 group-hover:from-yellow-400 group-hover:via-red-500 group-hover:to-yellow-400 transition-all duration-500"></div>
                  <div className="absolute inset-0 w-1/3 bg-white/30 animate-[slide_3s_ease-in-out_infinite]" style={{ animationDelay: `${i * 0.5}s` }}></div>
                </div>

                {/* Category badge with pulse - Enhanced */}
                <div className="flex items-center justify-between mb-4">
                  <div className="relative px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border-2 bg-gradient-to-r from-gray-800 to-black border-gray-600 text-white shadow-lg transition-all duration-300 group-hover:from-yellow-500/30 group-hover:to-red-500/30 group-hover:border-yellow-500 group-hover:text-yellow-300 group-hover:shadow-yellow-500/50">
                    {/* Glow effect */}
                    <div className="absolute inset-0 rounded-full blur-md opacity-0 group-hover:opacity-50 transition-opacity duration-300" style={{ background: `linear-gradient(to right, ${gauge.color}, ${gauge.color})` }}></div>
                    <span className="relative z-10">{gauge.name}</span>
                  </div>
                  <div className="w-2 h-2 rounded-full bg-gray-700 group-hover:bg-yellow-400 group-hover:animate-pulse transition-all duration-300"></div>
                </div>

                {/* Main gauge with sci-fi HUD circles */}
                <div className="relative w-full aspect-square mb-4">
                  {/* Outer rotating ring system */}
                  <svg className="absolute inset-0 -rotate-90" viewBox="0 0 200 200">
                    {/* Main background track */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="85" 
                      fill="none" 
                      stroke="rgba(55,65,81,0.3)" 
                      strokeWidth="2" 
                      strokeDasharray="2 4"
                      className="animate-[spin_20s_linear_infinite]"
                    />
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="78" 
                      fill="none" 
                      stroke="rgba(31,41,55,0.5)" 
                      strokeWidth="10"
                    />
                    
                    {/* Main progress arc with glow */}
                    <circle
                      cx="100"
                      cy="100"
                      r="78"
                      fill="none"
                      stroke={`url(#gradient-${i})`}
                      strokeWidth="10"
                      strokeLinecap="round"
                      strokeDasharray="490"
                      strokeDashoffset={gauge.progressOffset}
                      className="transition-all duration-1000"
                      style={{ 
                        filter: `drop-shadow(0 0 8px ${gauge.color}80) drop-shadow(0 0 16px ${gauge.color}40)`,
                      }}
                    />
                    
                    {/* Gradient definition */}
                    <defs>
                      <linearGradient id={`gradient-${i}`} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={gauge.color} stopOpacity="0.8" />
                        <stop offset="100%" stopColor={gauge.color} stopOpacity="1" />
                      </linearGradient>
                    </defs>
                  </svg>

                  {/* Multiple sci-fi HUD rings - Different speeds & directions */}
                  <svg className="absolute inset-6" viewBox="0 0 200 200">
                    {/* Ring 1 - Outermost, clockwise fast */}
                    <g className="animate-[spin_8s_linear_infinite]">
                      <circle 
                        cx="100" 
                        cy="100" 
                        r="80" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="1" 
                        opacity="0.4"
                        strokeDasharray="20 10 5 10"
                      />
                      {/* Marker dots on ring 1 */}
                      <circle cx="180" cy="100" r="2" fill={gauge.color} opacity="0.8" />
                      <circle cx="20" cy="100" r="2" fill={gauge.color} opacity="0.8" />
                    </g>
                    
                    {/* Ring 2 - Counter-clockwise medium */}
                    <g className="animate-[spin_12s_linear_infinite_reverse]">
                      <circle 
                        cx="100" 
                        cy="100" 
                        r="70" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="0.5" 
                        opacity="0.3"
                        strokeDasharray="15 8 3 8"
                      />
                      {/* Scanning arc on ring 2 */}
                      <path 
                        d="M 100 30 A 70 70 0 0 1 170 100" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="2" 
                        opacity="0.6"
                        strokeLinecap="round"
                      />
                    </g>
                    
                    {/* Ring 3 - Clockwise slow */}
                    <g className="animate-[spin_16s_linear_infinite]">
                      <circle 
                        cx="100" 
                        cy="100" 
                        r="60" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="0.5" 
                        opacity="0.25"
                        strokeDasharray="10 5 2 5"
                      />
                      {/* Tech segments */}
                      <circle cx="100" cy="40" r="1.5" fill={gauge.color} opacity="0.7" />
                      <circle cx="160" cy="100" r="1.5" fill={gauge.color} opacity="0.7" />
                      <circle cx="100" cy="160" r="1.5" fill={gauge.color} opacity="0.7" />
                      <circle cx="40" cy="100" r="1.5" fill={gauge.color} opacity="0.7" />
                    </g>
                    
                    {/* Ring 4 - Counter-clockwise fast */}
                    <g className="animate-[spin_10s_linear_infinite_reverse]">
                      <circle 
                        cx="100" 
                        cy="100" 
                        r="50" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="1" 
                        opacity="0.2"
                        strokeDasharray="8 4 2 4"
                      />
                    </g>
                    
                    {/* Ring 5 - Clockwise very slow with pulse */}
                    <g className="animate-[spin_20s_linear_infinite]">
                      <circle 
                        cx="100" 
                        cy="100" 
                        r="40" 
                        fill="none" 
                        stroke={gauge.color} 
                        strokeWidth="0.5" 
                        opacity="0.15"
                        strokeDasharray="5 3"
                        className="animate-pulse"
                      />
                      {/* Crosshair markers */}
                      <line x1="100" y1="58" x2="100" y2="62" stroke={gauge.color} strokeWidth="1" opacity="0.5" />
                      <line x1="100" y1="138" x2="100" y2="142" stroke={gauge.color} strokeWidth="1" opacity="0.5" />
                      <line x1="58" y1="100" x2="62" y2="100" stroke={gauge.color} strokeWidth="1" opacity="0.5" />
                      <line x1="138" y1="100" x2="142" y2="100" stroke={gauge.color} strokeWidth="1" opacity="0.5" />
                    </g>
                    
                    {/* Center pulsing circle */}
                    <circle 
                      cx="100" 
                      cy="100" 
                      r="30" 
                      fill="none" 
                      stroke={gauge.color} 
                      strokeWidth="0.5" 
                      opacity="0.3"
                      className="animate-[pulse_3s_ease-in-out_infinite]"
                    />
                    
                    {/* Innermost rotating radar sweep */}
                    <g className="animate-[spin_6s_linear_infinite]">
                      <line 
                        x1="100" 
                        y1="100" 
                        x2="100" 
                        y2="75" 
                        stroke={gauge.color} 
                        strokeWidth="2" 
                        opacity="0.6"
                        strokeLinecap="round"
                      />
                      <circle cx="100" cy="100" r="3" fill={gauge.color} opacity="0.8" />
                    </g>
                  </svg>

                  {/* Center display */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    {/* Value with enhanced glow */}
                    <div className="relative">
                      <div className="text-5xl md:text-6xl font-black tracking-tighter" style={{ 
                        color: gauge.color,
                        textShadow: `0 0 20px ${gauge.color}60, 0 0 40px ${gauge.color}30, 0 0 60px ${gauge.color}20`,
                        animation: 'pulse 2s ease-in-out infinite'
                      }}>
                        {gauge.value}
                        <span className="text-3xl">{gauge.unit}</span>
                      </div>
                      {/* Multi-layer animated underline */}
                      <div className="relative w-full h-1 mt-2 rounded-full overflow-hidden">
                        <div className="absolute inset-0 rounded-full" style={{
                          background: `linear-gradient(to right, transparent, ${gauge.color}40, transparent)`
                        }}></div>
                        <div className="absolute inset-0 w-1/3 bg-white/30 animate-[slide_2s_ease-in-out_infinite]" style={{ 
                          boxShadow: `0 0 10px ${gauge.color}80`
                        }}></div>
                      </div>
                    </div>
                    
                    {/* Label with tech brackets */}
                    <div className="relative mt-2">
                      <span className="text-[10px] text-gray-500 uppercase tracking-[0.3em] font-bold">
                        [ {gauge.label} ]
                      </span>
                    </div>
                  </div>

                  {/* INDICATORS - Inside gauge with proper spacing */}
                  <div className="absolute inset-0 pointer-events-none">
                    {gauge.indicators.map((ind, idx) => {
                      // Vòng tròn gauge có radius 78 (viewBox 200x200, center 100,100)
                      // Đặt indicators ở vị trí 85-90% radius để nằm trong nhưng không chạm value
                      const positions = [
                        { top: '8%', left: '50%', transform: 'translateX(-50%)' }, // Top
                        { bottom: '12%', left: '12%' }, // Bottom left
                        { bottom: '12%', right: '12%' }, // Bottom right
                      ];
                      
                      return (
                        <div
                          key={idx}
                          className="absolute pointer-events-auto"
                          style={positions[idx]}
                        >
                          {/* Compact HUD indicator */}
                          <div
                            className="relative px-1.5 py-0.5 bg-black/95 backdrop-blur-md rounded border shadow-lg transition-all duration-300 hover:scale-105 animate-[fadeIn_0.8s_ease-in]"
                            style={{ 
                              borderColor: gauge.color,
                              boxShadow: `0 0 10px ${gauge.color}25`,
                              animationDelay: `${idx * 0.3}s`
                            }}
                          >
                            {/* Corner brackets - mini */}
                            <div className="absolute top-0 left-0 w-1 h-1 border-t border-l" style={{ borderColor: gauge.color }}></div>
                            <div className="absolute top-0 right-0 w-1 h-1 border-t border-r" style={{ borderColor: gauge.color }}></div>
                            <div className="absolute bottom-0 left-0 w-1 h-1 border-b border-l" style={{ borderColor: gauge.color }}></div>
                            <div className="absolute bottom-0 right-0 w-1 h-1 border-b border-r" style={{ borderColor: gauge.color }}></div>
                            
                            <div className="relative flex items-center gap-1">
                              {/* Dot indicator */}
                              <div className="w-1 h-1 rounded-full animate-pulse" style={{ backgroundColor: gauge.color }}></div>
                              
                              {/* Inline text */}
                              <div className="flex items-center gap-0.5">
                                <span className="text-[6px] text-gray-400 uppercase font-bold whitespace-nowrap">{ind.name}</span>
                                <span className="text-[9px] font-black whitespace-nowrap" style={{ 
                                  color: gauge.color,
                                  textShadow: `0 0 4px ${gauge.color}40`
                                }}>
                                  {ind.value}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Tech corner details with animation */}
                  <div className="absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 opacity-30 animate-pulse" style={{ borderColor: gauge.color }}>
                    <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: gauge.color }}></div>
                  </div>
                  <div className="absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 opacity-30 animate-pulse" style={{ borderColor: gauge.color, animationDelay: '0.5s' }}>
                    <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full" style={{ backgroundColor: gauge.color }}></div>
                  </div>
                </div>

                {/* Animated bottom status bar */}
                <div className="relative h-1 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="absolute inset-0 rounded-full transition-all duration-1000" 
                    style={{ 
                      width: `${100 - (parseInt(gauge.progressOffset) / 534 * 100)}%`,
                      backgroundColor: gauge.color,
                      boxShadow: `0 0 10px ${gauge.color}60`
                    }}
                  >
                    <div className="absolute inset-0 w-1/4 bg-white/30 animate-[slide_2s_ease-in-out_infinite]"></div>
                  </div>
                </div>
              </div>

              {/* External glow effect on hover */}
              <div className="absolute inset-0 -z-10 rounded-2xl blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500" style={{ 
                backgroundColor: gauge.color 
              }}></div>
            </div>
          ))}
        </div>

        {/* Bottom telemetry bar with animations */}
        <div className="mt-8 flex items-center justify-center gap-4 text-xs text-gray-600">
          <div className="flex items-center gap-2">
            <div className="relative">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
              <div className="absolute inset-0 w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
            </div>
            <span className="font-medium">LIVE TELEMETRY</span>
          </div>
          <div className="w-px h-4 bg-gray-700"></div>
          <div className="flex items-center gap-2">
            <svg className="w-3 h-3 animate-spin" style={{ animationDuration: '3s' }} fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">UPDATED 2 MIN AGO</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slide {
          0%, 100% { transform: translateX(-100%); }
          50% { transform: translateX(400%); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanLine {
          0%, 100% { transform: translateY(-100%); }
          50% { transform: translateY(200%); }
        }
      `}</style>
    </div>
  );
}