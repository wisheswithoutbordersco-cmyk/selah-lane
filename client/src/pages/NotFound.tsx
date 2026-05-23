// ============================================================
// SELAH LANE — 404 Not Found
// ============================================================

import { useLocation } from 'wouter';

export default function NotFound() {
  const [, setLocation] = useLocation();

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
      style={{ background: 'linear-gradient(180deg, #0A192F 0%, #0D1F3C 100%)' }}
    >
      <p
        className="text-[#7CA982] text-6xl font-bold mb-4"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Selah.
      </p>
      <p
        className="text-[#E0E0E0] text-lg font-semibold mb-2"
        style={{ fontFamily: 'Playfair Display, serif' }}
      >
        Page not found
      </p>
      <p
        className="text-[#A0A0A0] text-sm mb-8"
        style={{ fontFamily: 'Lato, sans-serif' }}
      >
        "Be still, and know that I am God." — Psalm 46:10
      </p>
      <button
        onClick={() => setLocation('/')}
        className="px-6 py-3 rounded-2xl font-semibold text-[#0A192F] transition-all active:scale-95"
        style={{
          background: '#7CA982',
          fontFamily: 'Lato, sans-serif',
          boxShadow: '0 0 20px rgba(124,169,130,0.3)',
        }}
      >
        Return to Sanctuary
      </button>
    </div>
  );
}
