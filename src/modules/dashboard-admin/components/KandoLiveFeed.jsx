import React, { useState, useEffect } from 'react';

/* ================= MOCK DATA ================= */
const MOCK_KANDO = [
  {
    id: 1,
    from: 'Cao Triều',
    to: 'Chị Lan',
    store: 'Lotus Thảo Điền',
    type: 'Xuất sắc phục vụ',
    message:
      'Xử lý bàn khách khó cực kỳ chuyên nghiệp, giữ trải nghiệm hoàn hảo suốt ca cao điểm.',
    time: '15 phút trước',
    avatar: 'CL',
    status: 'approved',
  },
  {
    id: 2,
    from: 'Thạnh Phú',
    to: 'Anh Tuấn',
    store: 'Lotus Landmark 81',
    type: 'Hỗ trợ đồng đội',
    message:
      'Chủ động hỗ trợ bếp trong giờ cao điểm, giúp team vận hành mượt mà.',
    time: '1 giờ trước',
    avatar: 'AT',
    status: 'approved',
  },
  {
    id: 3,
    from: 'Thanh Hào',
    to: 'Thiên Vy',
    store: 'Lotus Crescent Mall',
    type: 'Ý tưởng sáng tạo',
    message:
      'Đề xuất upsell combo mới giúp tăng giá trị mỗi bàn rõ rệt.',
    time: 'Hôm qua',
    avatar: 'EV',
    status: 'approved',
  },
  {
    id: 4,
    from: 'Nhật Trường',
    to: 'Chị Hương',
    store: 'Lotus Vincom Center',
    type: 'Xuất sắc phục vụ',
    message:
      'Ghi nhớ sở thích khách VIP, tạo trải nghiệm cá nhân hóa rất ấn tượng.',
    time: 'Hôm qua',
    avatar: 'CH',
    status: 'approved',
  },
];

/* ================= COMPONENT ================= */
export default function KandoWall({ kandoList = [] }) {
  const source = Array.isArray(kandoList) && kandoList.length > 0 ? kandoList : MOCK_KANDO;

  const approved = source
    .filter(k => k.status === 'approved');

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto carousel: Hiển thị 4 card/lần, slide tự động mỗi 8 giây
  useEffect(() => {
    if (approved.length <= 4) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 4) % approved.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [approved.length]);

  const visibleCards = [...approved.slice(currentIndex), ...approved.slice(0, currentIndex)].slice(0, 4);

  return (
    <div className="relative bg-gradient-to-br from-gray-950 via-black to-gray-950 rounded-3xl p-10 border border-amber-500/20 shadow-2xl overflow-hidden">

      {/* Subtle luxury golden bokeh particles background - sang trọng, không lộn xộn */}
      <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-screen">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'ur[](https://thumbs.dreamstime.com/b/elegant-golden-glittering-particle-stream-dark-background-magic-glow-luxury-texture-abstract-gold-bokeh-375708871.jpg)'
          }}
        />
      </div>

      {/* Soft amber-gold glow */}
      <div className="absolute inset-0 opacity-15">
        <div className="absolute inset-0 bg-gradient-to-tr from-amber-600/20 via-transparent to-yellow-600/20 blur-3xl" />
      </div>

      {/* Subtle luxury grid */}
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: `
            linear-gradient(0deg, transparent 24%, rgba(251,191,36,0.08) 25%, rgba(251,191,36,0.08) 26%, transparent 27%),
            linear-gradient(90deg, transparent 24%, rgba(251,191,36,0.08) 25%, rgba(251,191,36,0.08) 26%, transparent 27%)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* ===== HEADER - Clean, không trophy/cup nữa ===== */}
      <div className="relative z-10 text-center mb-12">
        <h2 className="text-5xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-yellow-300 to-amber-200 drop-shadow-2xl">
          KANDO BOX
        </h2>
        <p className="mt-4 text-base uppercase tracking-widest text-amber-200/70 font-medium">
          Những khoảnh khắc cảm động • Ghi nhận từ trái tim đồng đội
        </p>
        <div className="mt-6 mx-auto w-48 h-1.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-400 shadow-lg shadow-amber-500/40" />
      </div>

      {/* ===== CARD GRID / CAROUSEL ===== */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-4 gap-8">
        {visibleCards.map((k, index) => (
          <div
            key={k.id + currentIndex} // Key thay đổi để trigger animation
            className="group relative bg-gradient-to-br from-gray-900/95 via-black/98 to-gray-900/95 
                       backdrop-blur-md border border-amber-500/15 rounded-3xl p-7 
                       hover:border-amber-400/60 hover:shadow-2xl hover:shadow-amber-500/40 
                       transition-all duration-700 ease-out transform hover:-translate-y-3 hover:scale-[1.02]
                       animate-fadeIn" // Animation nhẹ khi slide
          >
            {/* Elegant gold ribbon badge hover - tinh tế hơn, không quá to */}
            <div className="absolute -top-6 -right-6 z-20 opacity-0 group-hover:opacity-100 transition-all duration-700 transform group-hover:scale-110">
              <img 
                src="https://img.freepik.com/premium-photo/golden-award-ribbon-with-rosette_53876-202098.jpg"
                alt="KANDO Ribbon"
                className="w-28 h-28 object-contain drop-shadow-2xl"
              />
            </div>

            {/* Gold corner accents */}
            <div className="absolute top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-amber-400/50 rounded-tr-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-700" />
            <div className="absolute bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-yellow-400/50 rounded-bl-3xl opacity-0 group-hover:opacity-80 transition-opacity duration-700 delay-100" />

            {/* Store tag */}
            <div className="mb-5">
              <span className="inline-block text-xs uppercase tracking-widest px-4 py-1.5 rounded-full 
                               bg-gradient-to-r from-amber-500/15 to-yellow-600/15 border border-amber-400/40 text-amber-200 font-semibold">
                {k.store}
              </span>
            </div>

            {/* Avatar + Info */}
            <div className="flex items-center gap-5 mb-6">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400 to-yellow-400 rounded-full blur-md opacity-40 group-hover:opacity-70 transition-opacity duration-500" />
                <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 via-amber-400 to-yellow-400 
                                flex items-center justify-center text-black font-black text-xl shadow-xl">
                  {k.avatar}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xl font-extrabold text-white truncate drop-shadow-md">
                  {k.to}
                </p>
                <p className="text-sm text-amber-200/70 truncate">
                  Ghi nhận bởi <span className="font-semibold">{k.from}</span>
                </p>
              </div>
            </div>

            {/* Type badge */}
            <div className="mb-5">
              <span className="text-base font-bold uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-amber-200 drop-shadow">
                {k.type}
              </span>
            </div>

            {/* Message */}
            <p className="text-base text-gray-200 leading-relaxed line-clamp-5 mb-6 italic">
              "{k.message}"
            </p>

            {/* Footer - Trở lại ngôi sao vàng gradient đơn giản, tinh tế */}
            <div className="flex items-center justify-between pt-5 border-t border-amber-500/15">
              <span className="text-sm text-gray-400 font-medium">{k.time}</span>
              <div className="flex items-center gap-3">
                <span className="text-base font-extrabold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-400">
                  KANDO
                </span>
                <svg className="w-8 h-8 text-amber-300 drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.963a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.963c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.54-1.118l1.287-3.963a1 1 0 00-.364-1.118L2.317 9.39c-.784-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.963z" />
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel indicators nếu có nhiều Kando */}
      {approved.length > 4 && (
        <div className="relative z-10 mt-8 flex justify-center gap-2">
          {Array(Math.ceil(approved.length / 4)).fill().map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-500 ${
                i === Math.floor(currentIndex / 4) ? 'bg-amber-400 w-8' : 'bg-amber-700/50'
              }`}
            />
          ))}
        </div>
      )}

      {/* Bottom luxury glow */}
      <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-transparent via-amber-400/60 to-transparent blur-md opacity-60" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-yellow-400/60 to-transparent opacity-50" />

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
      `}</style>
    </div>
  );
}