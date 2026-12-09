import EmberMark from "@/components/home/EmberMark";

// Imágenes de los 3 pasos del proceso (home v2, 9-dic). Lienzo SVG 640×400 que escala con su caja:
//  1 · «Conecta tus cámaras»: tus cámaras y contadores actuales → Flame (software de IA) → vídeo con detecciones.
//      Rótulos tomados del propio texto del paso («Sin hardware adicional») y de /hypersensor/ («software de IA»).
//  2 · «Dibuja tus zonas»: fotograma de la demo con el plano y sus zonas.
//  3 · «Mide lo que importa»: captura del panel + Ember AI respondiendo con los datos que se ven en la captura
//      (día de más afluencia 12/18/2025, hora punta 21:00).
const FONT = { fontFamily: "var(--font-display)" } as const;

function Flow({ d, delay = 0 }: { d: string; delay?: number }) {
  return <path d={d} fill="none" stroke="#31b1f8" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="2 9" className="pvx-flow" style={{ animationDelay: `${delay}s` }} />;
}

function Device({ y, label, kind }: { y: number; label: string; kind: "cam" | "dome" | "counter" }) {
  return (
    <g transform={`translate(24 ${y})`}>
      <rect width="206" height="66" rx="15" fill="#fff" stroke="rgb(21 22 58 / .1)" />
      <g transform="translate(14 15)">
        <rect width="36" height="36" rx="10" fill="#eef5fd" />
        <svg x="6" y="6" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#15163a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {kind === "cam" && <><path d="M16.75 12h3.632a1 1 0 0 1 .894 1.447l-2.034 4.069a1 1 0 0 1-1.708.134l-2.124-2.97" /><path d="M17.106 9.053a1 1 0 0 1 .447 1.341l-3.106 6.211a1 1 0 0 1-1.342.447L3.61 12.3a2.92 2.92 0 0 1-1.3-3.91L3.69 5.6a2.92 2.92 0 0 1 3.92-1.3z" /><path d="M2 19h3.76a2 2 0 0 0 1.8-1.1L9 15" /><path d="M2 21v-4" /></>}
          {kind === "dome" && <><path d="M4 8h16" /><path d="M6 8v1a6 6 0 0 0 12 0V8" /><circle cx="12" cy="10.5" r="2.2" /><path d="M9 4h6v4H9z" /></>}
          {kind === "counter" && <><rect x="3" y="7" width="18" height="10" rx="2.5" /><path d="M7 12h6" /><path d="M11 10l2 2-2 2" /><circle cx="17" cy="12" r="1.2" /></>}
        </svg>
      </g>
      <text x="62" y="39" fontSize="15" fontWeight="500" fill="#15163a" style={FONT}>{label}</text>
    </g>
  );
}

function Paso1({ lang }: { lang: "es" | "en" }) {
  const t = lang === "en"
    ? { yours: "YOUR EXISTING CAMERAS", cctv: "CCTV camera", dome: "Dome camera", counter: "People counter", ai: "AI software", out: "No additional hardware" }
    : { yours: "TUS CÁMARAS ACTUALES", cctv: "Cámara CCTV", dome: "Cámara domo", counter: "Contador de personas", ai: "Software de IA", out: "Sin hardware adicional" };
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="pvx" role="img" aria-label={t.yours}>
      <rect width="640" height="400" fill="#f1f6fb" />
      <text x="26" y="56" fontSize="12" fontWeight="700" letterSpacing="1.4" fill="#1d8bca" style={FONT}>{t.yours}</text>
      <Device y={72} label={t.cctv} kind="cam" />
      <Device y={170} label={t.dome} kind="dome" />
      <Device y={268} label={t.counter} kind="counter" />
      <Flow d="M230 105 C 268 105, 262 203, 294 203" />
      <Flow d="M230 203 L 294 203" delay={0.3} />
      <Flow d="M230 301 C 268 301, 262 203, 294 203" delay={0.6} />
      <circle cx="330" cy="203" r="50" fill="rgb(12 111 213 / .12)" className="pvx-pulse" />
      <circle cx="330" cy="203" r="36" fill="#15163a" />
      <path d="M330 183c6 7 10.8 12.8 10.8 19.1a10.8 10.8 0 0 1-21.6 0c0-6.3 4.8-12.1 10.8-19.1Z" fill="#fff" />
      <text x="330" y="268" textAnchor="middle" fontSize="15" fontWeight="600" fill="#15163a" style={FONT}>Flame</text>
      <text x="330" y="286" textAnchor="middle" fontSize="12.5" fill="#64748b" style={FONT}>{t.ai}</text>
      <Flow d="M366 203 L 392 203" delay={0.9} />
      <g>
        <rect x="392" y="104" width="228" height="176" rx="15" fill="#fff" stroke="rgb(21 22 58 / .1)" />
        <clipPath id="pvx-feed"><rect x="400" y="112" width="212" height="160" rx="10" /></clipPath>
        <image href="/home-v2/proceso/paso1-camara.webp" x="400" y="112" width="212" height="160" preserveAspectRatio="xMidYMid slice" clipPath="url(#pvx-feed)" />
        <circle cx="413" cy="124" r="4.5" fill="#ef4444" className="pvx-rec" />
      </g>
      <g transform="translate(410 298)">
        <rect width="192" height="34" rx="17" fill="#15163a" />
        <path d="M16 17l4 4 8-8" fill="none" stroke="#31b1f8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="38" y="22" fontSize="13.5" fontWeight="500" fill="#fff" style={FONT}>{t.out}</text>
      </g>
    </svg>
  );
}

function Paso3({ lang }: { lang: "es" | "en" }) {
  const t = lang === "en"
    ? { q: "Which day had the most visits?", a: <>On <b>18 December</b>. The busiest hour was <b>21:00</b>.</>, src: "Dashboard · Affluence", input: "Ask your data…" }
    : { q: "¿Qué día tuvo más visitas?", a: <>El <b>18 de diciembre</b>. La hora con más afluencia fue las <b>21:00</b>.</>, src: "Panel · Afluencia", input: "Pregunta a tus datos…" };
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="pvx" role="img" aria-label="Ember AI">
      <rect width="640" height="400" fill="#f1f6fb" />
      <image href="/home-v2/casos/cap-conteo.webp" x="0" y="0" width="640" height="400" preserveAspectRatio="xMinYMin slice" />
      <rect width="640" height="400" fill="url(#pvx-fade)" />
      <defs><linearGradient id="pvx-fade" x1="0" x2="1"><stop offset=".5" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#15163a" stopOpacity=".18" /></linearGradient></defs>
      <foreignObject x="384" y="44" width="236" height="312">
        <div className="pvx-chat">
          <div className="pvx-ch"><EmberMark size={20} /><strong>Ember AI</strong><i /></div>
          <div className="pvx-cb">
            <div className="pvx-u">{t.q}</div>
            <div className="pvx-e">{t.a}<span className="pvx-src">{t.src}</span></div>
          </div>
          <div className="pvx-in">{t.input}<span>↑</span></div>
        </div>
      </foreignObject>
    </svg>
  );
}

export default function StepVisual({ k, lang = "es", className = "" }: { k: number; lang?: "es" | "en"; className?: string }) {
  return (
    <div className={`pv-vis ${className}`}>
      {k === 0 && <Paso1 lang={lang} />}
      {k === 1 && <img src="/home-v2/proceso/paso2-zonas.webp" alt="" loading="lazy" />}
      {k === 2 && <Paso3 lang={lang} />}
      <style>{`
        .pv-vis { position: relative; width: 100%; height: 100%; }
        .pv-vis > img, .pv-vis > svg { display: block; width: 100%; height: 100%; object-fit: cover; object-position: 0 0; }
        .pvx-flow { animation: pvxFlow 1.2s linear infinite; }
        @keyframes pvxFlow { to { stroke-dashoffset: -22; } }
        .pvx-pulse { transform-origin: 330px 203px; animation: pvxPulse 2.4s ease-in-out infinite; }
        @keyframes pvxPulse { 0%, 100% { transform: scale(.9); opacity: .9; } 50% { transform: scale(1.12); opacity: .4; } }
        .pvx-rec { animation: pvxRec 1.4s steps(2) infinite; } @keyframes pvxRec { 50% { opacity: .15; } }
        .pvx-chat { height: 100%; box-sizing: border-box; display: flex; flex-direction: column; background: #fff; border-radius: 16px; overflow: hidden; font-family: var(--font-body, system-ui);
          box-shadow: 0 0 0 1px rgb(21 22 58 / .1), 0 20px 40px -18px rgb(21 22 58 / .45); color: #15163a; }
        .pvx-ch { display: flex; align-items: center; gap: 7px; padding: 10px 12px; border-bottom: 1px solid rgb(21 22 58 / .08); font: 600 13px var(--font-display); }
        .pvx-ch i { width: 6px; height: 6px; border-radius: 50%; background: #22c55e; }
        .pvx-cb { flex: 1; display: flex; flex-direction: column; justify-content: flex-end; gap: 9px; padding: 12px; background: #f7f9fc; }
        .pvx-u { align-self: flex-end; max-width: 88%; background: #15163a; color: #fff; font-size: 12px; line-height: 1.35; padding: 7px 10px; border-radius: 12px 12px 3px 12px; }
        .pvx-e { font-size: 12.5px; line-height: 1.5; } .pvx-e b { color: #0c6fd5; }
        .pvx-src { display: inline-block; margin-top: 7px; font-size: 10px; font-weight: 600; color: #0c6fd5; background: #eef5fd; border: 1px solid rgb(12 111 213 / .25); border-radius: 999px; padding: 2px 8px; }
        .pvx-in { display: flex; justify-content: space-between; align-items: center; margin: 10px; padding: 7px 8px 7px 11px; border: 1px solid rgb(21 22 58 / .16); border-radius: 10px; font-size: 11.5px; color: #94a3b8; }
        .pvx-in span { width: 20px; height: 20px; border-radius: 50%; background: #0c6fd5; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 11px; }
        @media (prefers-reduced-motion: reduce) { .pvx-flow, .pvx-pulse, .pvx-rec { animation: none !important; } }
      `}</style>
    </div>
  );
}
