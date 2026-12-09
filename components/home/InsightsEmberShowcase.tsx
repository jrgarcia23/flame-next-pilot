"use client";
import { useEffect, useRef, useState } from "react";
import Icon from "@/components/templates/Icon";
import EmberMark from "@/components/home/EmberMark";

// Bloque de la home v2 «Insights & Ember AI» con el DISEÑO NUEVO del panel (maqueta Insights + Ember, 23-nov):
// a la izquierda, el briefing del día de Flame Insights (tarjeta azul + KPI + hallazgo); a la derecha, Ember AI
// en panel lateral, con la gota azul, que contesta sobre el informe y señala de dónde sale cada respuesta.
// Los textos de la columna izquierda llegan por `copy` (cfg.ember en lib/home-config.ts).
// Cifras ILUSTRATIVAS: las de la org de demostración (Cosmetic One, domingo 22-nov) que usa la maqueta y el vídeo.
type Lang = "es" | "en";
type Hl = "h" | "k0" | "k1" | "k2" | "f" | "";
type Msg = { u: string; e: string; hl: Hl; src: string[] };

const T: Record<Lang, {
  eyebrow: string; h: React.ReactNode; p: string; bul: string[]; cta: string;
  app: string; daily: string; weekly: string; tag: string; date: string; greet: string; head: string; sum: string; ask: string;
  kpis: [string, string, string, "up" | "down" | ""][];
  fTag: string; fTitle: string; fBig: string; fBigL: string; fPair: [string, number, string][];
  emberName: string; tabThis: string; tabAll: string; about: string; hello: string; title: string; titleHl: string;
  sugg: string[]; input: string; disclaimer: string; chat: Msg[];
}> = {
  es: {
    eyebrow: "Insights & Ember AI",
    h: <>No solo datos. <span>Respuestas.</span></>,
    p: "Flame Insights escribe cada día y cada semana un briefing de cada espacio. Y Ember AI contesta lo que preguntes sobre él.",
    bul: ["Briefings diarios y semanales con conclusiones", "Pregunta a tus datos en lenguaje natural"],
    cta: "Conoce Insights y Ember AI",
    app: "Flame Insights", daily: "Diario", weekly: "Semanal",
    tag: "Briefing del día", date: "Domingo, 22 nov", greet: "Buenos días",
    head: "21.367 entradas, un 4,6 % menos que un domingo normal",
    sum: "Hermosilla Madrid cayó un 13,9 %, mientras que Madrid Centro subió un 5,1 %.",
    ask: "Preguntar a Ember sobre este informe",
    kpis: [["Entradas", "21.367", "−4,6 % vs domingo normal", "down"], ["Hora punta", "17:00", "2.950 entradas", ""], ["Clientes sin atender", "28,9 %", "−2,1 p. p.", "up"]],
    fTag: "Hallazgo", fTitle: "Hermosilla Madrid explica la mitad de la caída de entradas", fBig: "−13,9 %", fBigL: "Entradas en Hermosilla",
    fPair: [["Domingo normal", 100, "4.117"], ["Domingo 22", 86, "3.543"]],
    emberName: "Ember AI", tabThis: "Este informe", tabAll: "Todos mis locales", about: "Briefing del día · 22 nov",
    hello: "Buenos días", title: "¿Qué quieres saber de", titleHl: "este informe?",
    sugg: ["¿Por qué bajan las entradas?", "¿Cuándo debería reforzar el personal?", "¿Qué tienda me preocupa más?"],
    input: "Pregunta sobre este informe…", disclaimer: "Las respuestas las genera una IA.",
    chat: [
      { u: "¿Por qué bajan las entradas?", e: "Casi la mitad de la caída sale de una sola tienda: <b>Hermosilla Madrid</b> bajó un 13,9 % y explica el <b>49,6 %</b> del cambio total.", hl: "f", src: ["Resumen", "Hallazgo: Hermosilla"] },
      { u: "¿Cuándo debería reforzar el personal?", e: "<b>Entre las 16:00 y las 18:00.</b> El pico llegó a las 17:00, con <b>2.950 entradas</b>.", hl: "k1", src: ["Hallazgo: horas punta"] },
      { u: "¿Y cómo fue la atención?", e: "Mejor de lo habitual: el <b>28,9 %</b> de los clientes se quedó sin atender, 2,1 puntos menos que la referencia.", hl: "k2", src: ["Atención al cliente"] },
    ],
  },
  en: {
    eyebrow: "Insights & Ember AI",
    h: <>Not just data. <span>Answers.</span></>,
    p: "Flame Insights writes a daily and weekly briefing for every space. And Ember AI answers whatever you ask about it.",
    bul: ["Daily and weekly briefings with conclusions", "Ask your data in plain language"],
    cta: "Discover Insights and Ember AI",
    app: "Flame Insights", daily: "Daily", weekly: "Weekly",
    tag: "Daily briefing", date: "Sunday, 22 Nov", greet: "Good morning",
    head: "21,367 entries, 4.6% fewer than a normal Sunday",
    sum: "Hermosilla Madrid fell 13.9%, while Madrid Centro rose 5.1%.",
    ask: "Ask Ember about this report",
    kpis: [["Entries", "21,367", "−4.6% vs normal Sunday", "down"], ["Peak hour", "17:00", "2,950 entries", ""], ["Customers left unattended", "28.9%", "−2.1 pp", "up"]],
    fTag: "Finding", fTitle: "Hermosilla Madrid explains half of the drop in entries", fBig: "−13.9%", fBigL: "Entries in Hermosilla",
    fPair: [["Normal Sunday", 100, "4,117"], ["Sunday 22", 86, "3,543"]],
    emberName: "Ember AI", tabThis: "This report", tabAll: "All my locations", about: "Daily briefing · 22 Nov",
    hello: "Good morning", title: "What would you like to know about", titleHl: "this report?",
    sugg: ["Why are entries down?", "When should I add staff?", "Which store worries me most?"],
    input: "Ask about this report…", disclaimer: "Answers are generated by AI.",
    chat: [
      { u: "Why are entries down?", e: "Almost half of the drop comes from a single store: <b>Hermosilla Madrid</b> fell 13.9% and explains <b>49.6%</b> of the total change.", hl: "f", src: ["Summary", "Finding: Hermosilla"] },
      { u: "When should I add staff?", e: "<b>Between 16:00 and 18:00.</b> The peak came at 17:00, with <b>2,950 entries</b>.", hl: "k1", src: ["Finding: peak hours"] },
      { u: "And how was customer service?", e: "Better than usual: <b>28.9%</b> of customers were left unattended, 2.1 points below the benchmark.", hl: "k2", src: ["Customer service"] },
    ],
  },
};

export type EmberCopy = { eyebrow: string; title: string; titleHl: string; sub: string; bullets: string[]; cta: string; ctaHref?: string; chatName: string; chatStatus: string };

export default function InsightsEmberShowcase({ lang, ctaHref, copy }: { lang: Lang; ctaHref: string; copy?: EmberCopy }) {
  const t = T[lang];
  const c = copy;
  const [step, setStep] = useState(0);      // nº de respuestas mostradas
  const [asking, setAsking] = useState(-1); // pregunta en curso (Ember escribiendo)
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  // La conversación arranca cuando el bloque entra en pantalla
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); io.disconnect(); } }, { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visible) return;
    const reduce = typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { setStep(1); return; }
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!cancelled) {
        setStep(0); setAsking(-1); await sleep(2200);
        for (let i = 0; i < t.chat.length && !cancelled; i++) {
          setAsking(i); await sleep(1400); if (cancelled) return;
          setAsking(-1); setStep(i + 1); await sleep(3600);
        }
        await sleep(1800);
      }
    })();
    return () => { cancelled = true; };
  }, [t.chat.length, visible]);
  useEffect(() => { const b = bodyRef.current; if (b) b.scrollTop = b.scrollHeight; }, [step, asking]);
  const hl: Hl = step > 0 && asking < 0 ? t.chat[step - 1].hl : "";
  const started = step > 0 || asking >= 0;

  return (
    <section ref={ref} className="ie relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(900px 520px at 85% 10%, rgb(12 111 213 / 0.22), transparent 60%), radial-gradient(700px 450px at 5% 100%, rgb(49 177 248 / 0.08), transparent 70%)" }} />
      <div className="flame-container relative z-10 ie-grid">
        <div className="ie-copy">
          <span className="ie-eyebrow">{c ? c.eyebrow : t.eyebrow}</span>
          <h2 className="ie-h2">{c ? <>{c.title} <span>{c.titleHl}</span></> : t.h}</h2>
          <p className="ie-p">{c ? c.sub : t.p}</p>
          <ul className="ie-bul">{(c ? c.bullets : t.bul).map((b) => <li key={b}><span className="ie-check"><Icon name="check" className="w-3.5 h-3.5" /></span>{b}</li>)}</ul>
          <a href={ctaHref} className="cta-btn cta-btn--lg" style={{ background: "var(--color-accent)", color: "#fff", fontWeight: 700 }}>{c ? c.cta : t.cta} <Icon name="arrow" className="w-4 h-4" /></a>
        </div>

        <div className="ie-app" aria-hidden="true">
          <div className="ie-top">
            <span className="ie-logo"><svg viewBox="0 0 24 24" width="15" height="15"><path d="M12 2.8c3.6 4.2 6.4 7.7 6.4 11.4A6.4 6.4 0 0 1 12 20.6a6.4 6.4 0 0 1-6.4-6.4C5.6 10.5 8.4 7 12 2.8Z" fill="#fff" /></svg></span>
            <strong>{t.app}</strong>
            <span className="ie-seg"><b>{t.daily}</b><span>{t.weekly}</span></span>
            <span className="ie-etog"><EmberMark size={18} />Ember</span>
          </div>

          <div className="ie-body">
            <div className="ie-main">
              <div className={`ie-hero${hl === "h" ? " is-hl" : ""}`}>
                <svg className="ie-rings" viewBox="0 0 200 200"><g fill="none" stroke="#fff" strokeWidth="1">{[20, 40, 60, 80, 98].map((r) => <circle key={r} cx="100" cy="100" r={r} />)}</g></svg>
                <div className="ie-tagrow"><span className="ie-tag"><span className="ie-tagi"><Icon name="sparkle" className="w-3 h-3" /></span>{t.tag}</span><small>{t.date}</small></div>
                <p className="ie-greet">{t.greet}</p>
                <h3 className="ie-head">{t.head}</h3>
                <p className="ie-sum">{t.sum}</p>
                <span className="ie-askbtn"><EmberMark size={14} />{t.ask}</span>
              </div>
              <div className="ie-kpis">
                {t.kpis.map(([l, v, d, dir], k) => (
                  <div key={l} className={`ie-kpi${hl === `k${k}` ? " is-hl" : ""}`}><span>{l}</span><b>{v}</b><em className={dir}>{dir === "down" ? "↘ " : dir === "up" ? "↘ " : ""}{d}</em></div>
                ))}
              </div>
              <div className={`ie-find${hl === "f" ? " is-hl" : ""}`}>
                <div className="ie-find-l"><span className="ie-ftag">{t.fTag}</span><strong>{t.fTitle}</strong>
                  {t.fPair.map(([l, w, v]) => <div key={l} className="ie-pair"><span>{l}</span><i><s style={{ width: `${w}%` }} /></i><b>{v}</b></div>)}
                </div>
                <div className="ie-find-r"><b>{t.fBig}</b><span>{t.fBigL}</span></div>
              </div>
            </div>

            <div className="ie-ember">
              <div className="ie-ehead"><EmberMark size={22} /><strong>{c?.chatName?.split(" · ")[0] || t.emberName}</strong><i className="ie-on" /></div>
              <div className="ie-tabs"><b>{t.tabThis}</b><span>{t.tabAll}</span></div>
              <div className="ie-about"><Icon name="sparkle" className="w-3 h-3" />{t.about}</div>
              <div className="ie-ebody" ref={bodyRef}>
                {!started && (
                  <div className="ie-welcome">
                    <EmberMark size={46} />
                    <small>{t.hello}</small>
                    <p>{t.title} <span>{t.titleHl}</span></p>
                    {t.sugg.map((s) => <div key={s} className="ie-sugg">{s}</div>)}
                  </div>
                )}
                {t.chat.slice(0, step).map((m, i) => (
                  <div key={i} className="ie-msgs">
                    <div className="ie-u">{m.u}</div>
                    <div className="ie-e"><span dangerouslySetInnerHTML={{ __html: m.e }} /><div className="ie-src">{m.src.map((s) => <span key={s}>{s}</span>)}</div></div>
                  </div>
                ))}
                {asking >= 0 && <div className="ie-msgs"><div className="ie-u">{t.chat[asking].u}</div><div className="ie-e ie-typing"><span /><span /><span /></div></div>}
              </div>
              <div className="ie-input"><span>{t.input}</span><i>↑</i></div>
              <small className="ie-disc">{t.disclaimer}</small>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .ie { background: var(--color-navy); color: #fff; padding: clamp(72px, 8vw, 112px) 0; }
        .ie-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: clamp(32px, 4.5vw, 72px); align-items: center; }
        .ie-eyebrow { display: inline-block; font-size: 12.5px; font-weight: 700; letter-spacing: 0.14em; text-transform: uppercase; color: var(--color-accent); margin-bottom: 14px; }
        .ie-h2 { font: 400 clamp(34px, 3.6vw, 52px)/1.06 var(--font-display); letter-spacing: -0.02em; margin: 0 0 20px; color: #fff; }
        .ie-h2 span { color: var(--color-accent); font-weight: 500; }
        .ie-p { font-size: clamp(16.5px, 1.2vw, 18px); line-height: 1.65; color: rgb(255 255 255 / 0.76); margin: 0 0 22px; }
        .ie-bul { list-style: none; padding: 0; margin: 0 0 30px; display: grid; gap: 10px; }
        .ie-bul li { display: flex; gap: 10px; align-items: center; font-size: 15.5px; font-weight: 500; }
        .ie-check { display: inline-flex; width: 22px; height: 22px; align-items: center; justify-content: center; border-radius: 999px; background: rgb(49 177 248 / 0.2); color: var(--color-accent); flex-shrink: 0; }

        .ie-app { background: #f4f6fa; color: var(--color-navy); border-radius: 18px; overflow: hidden; box-shadow: 0 50px 100px -40px rgb(0 0 0 / 0.7), 0 0 0 1px rgb(255 255 255 / 0.08); }
        .ie-top { display: flex; align-items: center; gap: 10px; padding: 10px 14px; background: #fff; border-bottom: 1px solid var(--color-rule); }
        .ie-top strong { font: 600 14.5px var(--font-display); }
        .ie-logo { width: 26px; height: 26px; border-radius: 8px; background: #0c6fd5; display: inline-flex; align-items: center; justify-content: center; }
        .ie-seg { display: inline-flex; margin-left: 8px; padding: 3px; border-radius: 9px; background: #eef1f6; font-size: 11.5px; }
        .ie-seg b { background: #fff; border-radius: 7px; padding: 3px 9px; font-weight: 600; box-shadow: 0 1px 2px rgb(0 0 0 / 0.08); } .ie-seg span { padding: 3px 9px; color: var(--color-ink-3); }
        .ie-etog { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; height: 30px; padding: 0 11px 0 8px; border-radius: 9px; background: var(--color-navy); color: #fff; font-size: 12.5px; font-weight: 600; }

        .ie-body { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr); min-height: 470px; }
        .ie-main { padding: 14px; display: flex; flex-direction: column; gap: 10px; min-width: 0; }
        .ie-hero { position: relative; overflow: hidden; background: #0c6fd5; color: #fff; border-radius: 14px; padding: 16px 18px 46px; transition: box-shadow 300ms ease; }
        .ie-rings { position: absolute; right: -50px; top: -30px; width: 230px; height: 230px; opacity: 0.2; pointer-events: none; }
        .ie-tagrow { position: relative; display: flex; align-items: center; gap: 8px; }
        .ie-tagrow small { font-size: 11px; color: rgb(255 255 255 / 0.72); }
        .ie-tag { display: inline-flex; align-items: center; gap: 6px; height: 24px; padding: 0 10px 0 4px; border-radius: 999px; background: rgb(255 255 255 / 0.14); border: 1px solid rgb(255 255 255 / 0.22); font: 600 11px var(--font-display); }
        .ie-tagi { width: 17px; height: 17px; border-radius: 999px; background: #fff; color: #0c6fd5; display: inline-flex; align-items: center; justify-content: center; }
        .ie-greet { position: relative; margin: 12px 0 3px; font-size: 12px; color: rgb(255 255 255 / 0.82); }
        .ie-head { position: relative; font: 600 clamp(17px, 1.55vw, 21px)/1.15 var(--font-display); margin: 0 0 7px; max-width: 22ch; color: #fff; }
        .ie-sum { position: relative; margin: 0 0 11px; font-size: 12px; line-height: 1.5; color: rgb(255 255 255 / 0.88); max-width: 46ch; }
        .ie-askbtn { position: relative; display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 600; padding: 5px 10px 5px 6px; border-radius: 8px; background: rgb(255 255 255 / 0.12); border: 1px solid rgb(255 255 255 / 0.3); }
        .ie-askbtn svg { background: #fff; border-radius: 999px; padding: 1px; box-sizing: content-box; }
        .ie-kpis { display: grid; grid-template-columns: repeat(3, 1fr); margin: -44px 10px 0; position: relative; background: #fff; border-radius: 12px; box-shadow: 0 10px 26px -12px rgb(21 22 58 / 0.3); }
        .ie-kpi { padding: 10px 12px; display: flex; flex-direction: column; gap: 2px; border-left: 1px solid var(--color-rule); border-radius: 12px; transition: box-shadow 300ms ease, background 300ms ease; min-width: 0; }
        .ie-kpi:first-child { border-left: 0; }
        .ie-kpi span { font-size: 10.5px; color: var(--color-ink-3); line-height: 1.25; } .ie-kpi b { font: 600 19px var(--font-display); }
        .ie-kpi em { font-style: normal; font-size: 10px; font-weight: 600; color: var(--color-ink-3); line-height: 1.3; } .ie-kpi em.down { color: #d6345a; } .ie-kpi em.up { color: #1d9e6b; }
        .ie-find { display: flex; gap: 14px; align-items: center; background: #fff; border: 1px solid var(--color-rule); border-radius: 12px; padding: 11px 13px; transition: box-shadow 300ms ease, border-color 300ms ease; }
        .ie-find-l { flex: 1; min-width: 0; } .ie-find-l strong { display: block; font: 600 12.5px/1.3 var(--font-display); margin: 3px 0 7px; }
        .ie-ftag { font-size: 9.5px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; color: #0c6fd5; }
        .ie-pair { display: grid; grid-template-columns: 82px 1fr 36px; gap: 8px; align-items: center; font-size: 10.5px; margin: 3px 0; color: var(--color-ink-2); }
        .ie-pair i { height: 7px; border-radius: 999px; background: #eef1f6; overflow: hidden; } .ie-pair s { display: block; height: 100%; border-radius: 999px; background: #0c6fd5; }
        .ie-pair:first-of-type s { background: #b9cde6; } .ie-pair b { text-align: right; font-weight: 600; color: var(--color-navy); }
        .ie-find-r { text-align: right; } .ie-find-r b { display: block; font: 600 22px var(--font-display); color: #d6345a; } .ie-find-r span { font-size: 10px; color: var(--color-ink-3); }
        .ie-main .is-hl { border-color: #0c6fd5 !important; box-shadow: 0 0 0 3px rgb(12 111 213 / 0.28); position: relative; z-index: 2; }
        .ie-kpi.is-hl { background: #eef5fd; }

        .ie-ember { background: #fff; border-left: 1px solid var(--color-rule); display: flex; flex-direction: column; min-width: 0; }
        .ie-ehead { display: flex; align-items: center; gap: 8px; padding: 11px 13px; border-bottom: 1px solid var(--color-rule); }
        .ie-ehead strong { font: 600 14px var(--font-display); } .ie-on { width: 7px; height: 7px; border-radius: 999px; background: #22c55e; }
        .ie-tabs { display: grid; grid-template-columns: 1fr 1fr; margin: 10px 12px 6px; padding: 3px; border-radius: 9px; background: #eef1f6; font-size: 10.5px; text-align: center; }
        .ie-tabs b { background: #fff; border-radius: 7px; padding: 4px 0; font-weight: 600; box-shadow: 0 1px 2px rgb(0 0 0 / 0.08); } .ie-tabs span { padding: 4px 0; color: var(--color-ink-3); }
        .ie-about { display: flex; align-items: center; gap: 5px; margin: 0 13px 6px; font-size: 10.5px; color: var(--color-ink-3); }
        .ie-ebody { flex: 1; height: 280px; overflow: hidden; padding: 8px 12px; display: flex; flex-direction: column; gap: 10px; border-top: 1px solid var(--color-rule); }
        .ie-welcome { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 4px; animation: ieIn 350ms ease both; }
        .ie-welcome small { font-size: 9.5px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #0c6fd5; }
        .ie-welcome p { font: 600 14.5px/1.25 var(--font-display); margin: 0 0 8px; } .ie-welcome p span { color: #0c6fd5; }
        .ie-sugg { width: 100%; text-align: left; font-size: 11px; padding: 7px 10px; border: 1px solid var(--color-rule-strong); border-radius: 9px; }
        .ie-msgs { display: flex; flex-direction: column; gap: 6px; animation: ieIn 350ms ease both; }
        .ie-u { align-self: flex-end; max-width: 88%; background: var(--color-navy); color: #fff; font-size: 11.5px; padding: 7px 11px; border-radius: 12px 12px 4px 12px; }
        .ie-e { align-self: flex-start; max-width: 96%; font-size: 11.5px; line-height: 1.5; color: var(--color-ink); }
        .ie-e b { color: var(--color-navy); }
        .ie-src { display: flex; flex-wrap: wrap; gap: 4px; margin-top: 6px; } .ie-src span { font-size: 9.5px; font-weight: 600; color: #0c6fd5; background: #eef5fd; border: 1px solid rgb(12 111 213 / 0.25); border-radius: 999px; padding: 2px 7px; }
        .ie-typing { display: inline-flex; gap: 4px; padding: 6px 0; } .ie-typing span { width: 6px; height: 6px; border-radius: 999px; background: #0c6fd5; animation: ieDot 1s infinite ease-in-out; } .ie-typing span:nth-child(2) { animation-delay: .15s; } .ie-typing span:nth-child(3) { animation-delay: .3s; }
        .ie-input { display: flex; align-items: center; justify-content: space-between; margin: 8px 12px 4px; padding: 8px 8px 8px 11px; border: 1px solid var(--color-rule-strong); border-radius: 11px; font-size: 11px; color: var(--color-ink-4); }
        .ie-input i { font-style: normal; width: 22px; height: 22px; border-radius: 999px; background: #e4e8ef; color: #fff; display: inline-flex; align-items: center; justify-content: center; font-size: 12px; }
        .ie-disc { display: block; text-align: center; font-size: 9.5px; color: var(--color-ink-4); padding: 0 12px 9px; }
        @keyframes ieIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: none; } }
        @keyframes ieDot { 0%, 80%, 100% { opacity: .3; } 40% { opacity: 1; } }
        @media (max-width: 1100px) { .ie-grid { grid-template-columns: 1fr; } }
        @media (max-width: 700px) {
          .ie-body { grid-template-columns: 1fr; } .ie-ember { border-left: 0; border-top: 1px solid var(--color-rule); }
          .ie-seg { display: none; } .ie-kpis { margin: -44px 6px 0; } .ie-kpi { padding: 9px 8px; } .ie-kpi b { font-size: 16px; }
          .ie-ebody { height: 250px; }
        }
        @media (prefers-reduced-motion: reduce) { .ie-msgs, .ie-welcome, .ie-typing span { animation: none !important; } .ie-kpi, .ie-find, .ie-hero { transition: none !important; } }
      `}</style>
    </section>
  );
}
