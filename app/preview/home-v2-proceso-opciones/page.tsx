import type { Metadata } from "next";
import ProcessVisual from "@/components/home/ProcessVisual";
import { HOME_CFG_ES } from "@/lib/home-config";

export const metadata: Metadata = {
  title: "[DRAFT] Home v2 · opciones del proceso · Flame Analytics",
  robots: { index: false, follow: false },
};

// Opciones del bloque de proceso (9-dic) para que JR elija: A tarjetas, B paso a paso, C zigzag.
export default function ProcesoOpciones() {
  const c = HOME_CFG_ES;
  const props = { title: c.stepsTitle, titleHl: c.stepsTitleHl, rotate: c.stepsTitleRotate, sub: c.stepsSub,
    steps: c.steps.map((s) => ({ title: s.title, desc: s.desc })), ember: c.stepsEmber };
  return (
    <main>
      {(["a", "b", "c"] as const).map((v) => (
        <div key={v} id={`opcion-${v}`}>
          <p style={{ textAlign: "center", padding: "28px 0 0", font: "700 13px var(--font-display)", letterSpacing: ".14em", color: "#c2410c" }}>OPCIÓN {v.toUpperCase()}</p>
          <ProcessVisual {...props} variant={v} />
          <hr style={{ border: 0, borderTop: "6px solid #f3f3f3", margin: 0 }} />
        </div>
      ))}
    </main>
  );
}
