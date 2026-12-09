"use client";
import { useEffect, useRef, useState } from "react";

// Home v2 · proceso «más visual» (9-dic, JR pide opciones). Mismos textos que ProcessLinear (lib/home-config.ts);
// cada paso lleva una imagen REAL del producto: fotograma de la demo (cámara con detecciones, plano con zonas)
// y captura del panel. Variantes:
//   a · tres tarjetas con imagen, unidas por la línea de puntos con flujo
//   b · paso a paso: lista a la izquierda (avanza sola) e imagen grande a la derecha
//   c · zigzag: imagen y texto alternos, unidos por una línea vertical con los números
type Step = { title: string; desc: string };
const IMGS = ["/home-v2/proceso/paso1-camara.webp", "/home-v2/proceso/paso2-zonas.webp", "/home-v2/casos/cap-conteo.webp"];

function EmberLine({ text }: { text: string }) {
  const parts = text.split(/(Ember AI)/);
  return <span className="pv-ember">{parts.map((p, i) => (p === "Ember AI" ? <em key={i}>{p}</em> : p))}</span>;
}

export default function ProcessVisual({ title, titleHl, rotate, sub, steps, ember, variant = "a" }: {
  title: string; titleHl: string; rotate?: string[]; sub?: string; steps: Step[]; ember?: string; variant?: "a" | "b" | "c";
}) {
  const words = rotate && rotate.length > 1 ? rotate : [titleHl];
  const start = Math.max(0, words.indexOf(titleHl));
  const [i, setI] = useState(start);
  useEffect(() => {
    if (words.length < 2) return;
    const id = setInterval(() => setI((k) => (k + 1) % words.length), 3000);
    return () => clearInterval(id);
  }, [words.length]);

  // variante b: el paso activo avanza solo cada 5 s hasta que el usuario elige uno
  const [on, setOn] = useState(0);
  const [auto, setAuto] = useState(true);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (variant !== "b" || !auto) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const id = setInterval(() => setOn((k) => (k + 1) % 3), 5000);
    return () => clearInterval(id);
  }, [variant, auto]);

  const st = steps.slice(0, 3);
  const desc = (s: Step, k: number) => <>{s.desc}{k === 2 && ember ? <> <EmberLine text={ember} /></> : null}</>;

  return (
    <section ref={ref} className={`pv pv-${variant}`}>
      <div className="flame-container">
        <header className="pv-head">
          <h2 className="pv-h2">{title}{" "}<span key={i} className="pv-hl">{words[i]}</span></h2>
          {sub && <p className="pv-sub">{sub}</p>}
        </header>

        {variant === "a" && (
          <ol className="pva">
            {st.map((s, k) => (
              <li key={s.title} className="pva-st">
                <div className="pva-img"><img src={IMGS[k]} alt="" loading="lazy" /><span className="pv-badge">{String(k + 1).padStart(2, "0")}</span></div>
                <h3 className="pv-h3">{s.title}</h3>
                <p className="pv-p">{desc(s, k)}</p>
              </li>
            ))}
          </ol>
        )}

        {variant === "b" && (
          <div className="pvb">
            <ol className="pvb-list">
              {st.map((s, k) => (
                <li key={s.title}>
                  <button type="button" className={`pvb-it${k === on ? " is-on" : ""}`} aria-pressed={k === on} onClick={() => { setOn(k); setAuto(false); }}>
                    <span className="pvb-n">{String(k + 1).padStart(2, "0")}</span>
                    <span className="pvb-tx"><span className="pv-h3">{s.title}</span><span className="pv-p">{desc(s, k)}</span></span>
                    {k === on && auto && <i className="pvb-bar" key={`b${on}`} />}
                  </button>
                </li>
              ))}
            </ol>
            <div className="pvb-stage" aria-hidden="true">
              {st.map((s, k) => <img key={s.title} src={IMGS[k]} alt="" className={k === on ? "is-on" : ""} loading="lazy" />)}
            </div>
          </div>
        )}

        {variant === "c" && (
          <ol className="pvc">
            {st.map((s, k) => (
              <li key={s.title} className="pvc-st">
                <div className="pvc-img"><img src={IMGS[k]} alt="" loading="lazy" /></div>
                <span className="pvc-node">{String(k + 1).padStart(2, "0")}</span>
                <div className="pvc-tx"><h3 className="pv-h3">{s.title}</h3><p className="pv-p">{desc(s, k)}</p></div>
              </li>
            ))}
          </ol>
        )}
      </div>
      <style>{`
        .pv { background: #fff; color: var(--color-navy); padding: 104px 0; }
        .pv-head { text-align: center; max-width: 1100px; margin: 0 auto 64px; }
        .pv-h2 { font: 400 40px/1.1 var(--font-display); letter-spacing: -0.02em; margin: 0; color: var(--color-navy); }
        .pv-hl { white-space: nowrap; color: var(--color-accent); font-weight: 500; animation: pvIn 400ms ease both; }
        @keyframes pvIn { from { opacity: 0; } to { opacity: 1; } }
        @media (max-width: 1180px) { .pv-hl { display: block; } }
        .pv-sub { color: var(--color-ink-2); font-size: 17px; line-height: 1.5; margin: 12px 0 0; }
        .pv-h3 { display: block; font: 500 22px/1.25 var(--font-display); letter-spacing: -0.01em; margin: 0 0 10px; color: var(--color-navy); }
        .pv-p { display: block; color: var(--color-ink-2); font-size: 16px; line-height: 1.6; margin: 0; }
        .pv-ember { color: var(--color-navy); font-weight: 500; } .pv-ember em { font-style: normal; color: var(--color-accent-deep); }
        .pv-badge { position: absolute; left: 14px; top: 14px; width: 40px; height: 40px; border-radius: 50%; background: var(--color-navy); color: #fff;
          font: 500 14px/40px var(--font-display); text-align: center; letter-spacing: .04em; box-shadow: 0 0 0 5px rgb(255 255 255 / .85); }
        @keyframes pvFlujo { to { background-position: 12px 0; } }
        @keyframes pvFlujoV { to { background-position: 0 12px; } }
        .pv img { display: block; width: 100%; }

        /* A · tarjetas con imagen */
        .pva { position: relative; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 40px; list-style: none; margin: 0; padding: 0; }
        .pva::before { content: ""; position: absolute; top: calc(var(--imgh, 210px) / 2); left: 8%; right: 8%; height: 2px; z-index: 0;
          background-image: radial-gradient(circle, var(--color-accent) 1.6px, transparent 1.8px); background-size: 12px 2px; background-repeat: repeat-x; animation: pvFlujo 1.6s linear infinite; }
        .pva-st { position: relative; z-index: 1; }
        .pva-img { position: relative; height: var(--imgh, 210px); border-radius: 16px; overflow: hidden; background: #f3f6fa; margin-bottom: 24px;
          box-shadow: 0 0 0 1px rgb(21 22 58 / .08), 0 22px 48px -26px rgb(21 22 58 / .35); }
        .pva-img img { height: 100%; object-fit: cover; object-position: 0 0; }

        /* B · paso a paso */
        .pvb { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 56px; align-items: center; }
        .pvb-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
        .pvb-it { position: relative; overflow: hidden; display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 16px; width: 100%; text-align: left; padding: 20px 22px;
          border: 0; border-radius: 16px; background: none; cursor: pointer; color: inherit; transition: background 200ms ease; }
        .pvb-it:hover { background: #f5f8fc; }
        .pvb-it.is-on { background: #f1f6fb; box-shadow: inset 0 0 0 1px rgb(12 111 213 / .18); }
        .pvb-n { width: 44px; height: 44px; border-radius: 50%; border: 1.5px solid rgb(49 177 248 / .5); font: 500 14px/41px var(--font-display); text-align: center; color: var(--color-accent-deep); }
        .pvb-it.is-on .pvb-n { background: var(--color-navy); border-color: var(--color-navy); color: #fff; }
        .pvb-it .pv-p { display: none; } .pvb-it.is-on .pv-p { display: block; }
        .pvb-it .pv-h3 { margin: 9px 0 6px; } .pvb-it:not(.is-on) .pv-h3 { color: #50596e; }
        .pvb-bar { position: absolute; left: 0; bottom: 0; height: 3px; background: var(--color-accent); animation: pvBar 5s linear both; }
        @keyframes pvBar { from { width: 0; } to { width: 100%; } }
        .pvb-stage { position: relative; aspect-ratio: 1.6; border-radius: 18px; overflow: hidden; background: #f3f6fa;
          box-shadow: 0 0 0 1px rgb(21 22 58 / .08), 0 40px 80px -40px rgb(21 22 58 / .4); }
        .pvb-stage img { position: absolute; inset: 0; height: 100%; object-fit: cover; object-position: 0 0; opacity: 0; transform: scale(1.02); transition: opacity 500ms ease, transform 700ms ease; }
        .pvb-stage img.is-on { opacity: 1; transform: none; }

        /* C · zigzag */
        .pvc { position: relative; list-style: none; margin: 0 auto; padding: 0; max-width: 1060px; display: grid; gap: 56px; }
        .pvc::before { content: ""; position: absolute; left: 50%; top: 40px; bottom: 40px; width: 2px; margin-left: -1px;
          background-image: radial-gradient(circle, var(--color-accent) 1.6px, transparent 1.8px); background-size: 2px 12px; background-repeat: repeat-y; animation: pvFlujoV 1.6s linear infinite; }
        .pvc-st { position: relative; display: grid; grid-template-columns: minmax(0, 1fr) 88px minmax(0, 1fr); align-items: center; }
        .pvc-img { border-radius: 16px; overflow: hidden; aspect-ratio: 1.6; background: #f3f6fa; box-shadow: 0 0 0 1px rgb(21 22 58 / .08), 0 22px 48px -26px rgb(21 22 58 / .35); }
        .pvc-img img { height: 100%; object-fit: cover; object-position: 0 0; }
        .pvc-node { grid-column: 2; justify-self: center; position: relative; z-index: 1; width: 52px; height: 52px; border-radius: 50%; background: var(--color-navy); color: #fff;
          font: 500 15px/52px var(--font-display); text-align: center; box-shadow: 0 0 0 10px #fff; }
        .pvc-st .pvc-img { grid-column: 1; grid-row: 1; } .pvc-st .pvc-tx { grid-column: 3; grid-row: 1; }
        .pvc-st:nth-child(even) .pvc-img { grid-column: 3; } .pvc-st:nth-child(even) .pvc-tx { grid-column: 1; text-align: right; }
        .pvc-st .pvc-node { grid-row: 1; }
        .pvc-tx { max-width: 400px; } .pvc-st:nth-child(even) .pvc-tx { justify-self: end; }

        @media (max-width: 900px) {
          .pv { padding: 64px 0; } .pv-head { margin-bottom: 40px; } .pv-h2 { font-size: 31px; }
          .pva { grid-template-columns: 1fr; gap: 36px; } .pva::before { display: none; } .pva-img { height: auto; } .pva-img img { height: auto; }
          .pvb { grid-template-columns: 1fr; gap: 24px; } .pvb-stage { order: -1; }
          .pvc::before { left: 26px; } .pvc { gap: 40px; }
          .pvc-st, .pvc-st:nth-child(even) { grid-template-columns: 52px minmax(0, 1fr); gap: 8px 18px; align-items: start; }
          .pvc-st .pvc-node, .pvc-st:nth-child(even) .pvc-node { grid-column: 1; grid-row: 1 / span 2; align-self: start; box-shadow: 0 0 0 8px #fff; }
          .pvc-st .pvc-img, .pvc-st:nth-child(even) .pvc-img { grid-column: 2; grid-row: 2; }
          .pvc-st .pvc-tx, .pvc-st:nth-child(even) .pvc-tx { grid-column: 2; grid-row: 1; text-align: left; justify-self: start; }
        }
        @media (prefers-reduced-motion: reduce) { .pva::before, .pvc::before, .pvb-bar { animation: none !important; } .pv-hl { animation: none; } .pvb-stage img { transition: none; } }
      `}</style>
    </section>
  );
}
