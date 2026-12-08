import { motion, AnimatePresence } from "framer-motion";
import { useMemo, useState } from "react";
import { Reveal } from "./motion.jsx";
import CHECKS from "./checks.json";
import { SCRIPTS } from "./data.js";

const KIND = {
  time: ["Timeline", "bg-[#fdf3e2] text-rust"],
  math: ["Doesn't add up", "bg-[#fbe4e8] text-berry"],
  app: ["App date", "bg-[#fdf3e2] text-rust"],
  rival: ["Rival brand", "bg-[#fdf3e2] text-rust"],
  ccpa: ["CCPA consent", "bg-sky text-blue"],
};

export function Checker() {
  const [filter, setFilter] = useState("all");
  const [sel, setSel] = useState(20);
  const list = useMemo(() => CHECKS.filter((c) => filter === "all" || c.flags.some((f) => f.k !== "ccpa")), [filter]);
  const pick = (n) => {
    setSel(n);
    if (window.innerWidth < 1024) {
      const el = document.getElementById("detail");
      if (el) setTimeout(() => (window.__lenis ? window.__lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: "smooth" })), 60);
    }
  };
  const cur = CHECKS.find((c) => c.n === sel) || CHECKS[0];
  const odd = CHECKS.filter((c) => c.flags.some((f) => f.k !== "ccpa")).length;
  return (
    <section id="check" className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="mb-3 text-[14px] font-bold text-blue">Try it</p>
        <h2 className="kin max-w-[900px] text-[clamp(34px,5vw,70px)] text-ink2">All 32 toppers, checked.</h2>
        <p className="mt-5 max-w-[660px] text-[17px] leading-relaxed text-mute">
          Tap a card. Every one needs signed consent under the CCPA rules. {odd} have a second problem: a date, a sum or an app that doesn't line up. Names are left out on purpose.
        </p>
      </Reveal>
      <div className="mt-8 flex gap-2" role="tablist" aria-label="Filter">
        {[["all", `All ${CHECKS.length}`], ["odd", `Something doesn't add up (${odd})`]].map(([k, l]) => (
          <button key={k} role="tab" aria-selected={filter === k} onClick={() => setFilter(k)}
            className={`rounded-[12px] px-4 py-2 text-[14px] font-bold transition-colors ${filter === k ? "bg-ink2 text-white" : "bg-white text-ink hover:bg-sand"}`}>{l}</button>
        ))}
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
          {list.map((c) => {
            const bad = c.flags.some((f) => f.k === "math");
            const warn = c.flags.some((f) => f.k !== "ccpa");
            return (
              <motion.button layout key={c.n} onClick={() => pick(c.n)} aria-pressed={c.n === sel}
                className={`rounded-[14px] border p-3 text-left transition-colors ${c.n === sel ? "border-ink2 bg-white" : "border-transparent bg-white/70 hover:bg-white"}`}>
                <div className="flex items-center justify-between">
                  <span className="mono text-[12px] text-mute">#{c.n} · {c.year}</span>
                  <span className={`h-2.5 w-2.5 rounded-full ${bad ? "bg-berry" : warn ? "bg-rust" : "bg-blue/60"}`} />
                </div>
                <p className="mt-2 text-[14px] font-bold leading-snug text-ink2">{c.claim}</p>
                <p className="mt-1 text-[12.5px] text-mute">{c.score} · {c.college}</p>
              </motion.button>
            );
          })}
        </div>
        <div id="detail" className="lg:sticky lg:top-[110px] lg:self-start">
          <AnimatePresence mode="wait">
            <motion.div key={cur.n} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: .35 }}
              className="rounded-[18px] bg-white p-6 sm:p-7" aria-live="polite">
              <p className="mono text-[12px] text-mute">#{cur.n} · NEET {cur.year} · {cur.score}/720</p>
              <p className="kin mt-2 text-[clamp(26px,2.6vw,36px)] text-ink2">{cur.claim}</p>
              <p className="mt-1 text-[15px] text-mute">{cur.college}</p>
              {cur.bit && <p className="mt-4 border-l-4 border-sun pl-3 text-[15.5px] italic text-ink">"{cur.bit}"</p>}
              <ul className="mt-5 space-y-2.5">
                {cur.flags.map((f, k) => (
                  <li key={k} className="rounded-[12px] border border-line p-3">
                    <span className={`inline-block rounded-[8px] px-2 py-0.5 text-[12px] font-bold ${KIND[f.k][1]}`}>{KIND[f.k][0]}</span>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-ink">{f.t}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[13px] text-mute">Quotes are short excerpts from educato.com/in/medical/neet-ug, read on 8 Dec 2026.</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

export function Scripts() {
  const [id, setId] = useState("dropper");
  const s = SCRIPTS.find((x) => x.id === id);
  return (
    <section id="scripts" className="bg-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="mb-3 text-[14px] font-bold text-blue">What I'd brief creators to make</p>
          <h2 className="kin max-w-[900px] text-[clamp(34px,5vw,70px)] text-ink2">Six Hinglish scripts. Zero made-up ranks.</h2>
          <p className="mt-5 max-w-[640px] text-[17px] leading-relaxed text-mute">Each one shows one feature and one honest moment. Only the last uses a result, and only after consent.</p>
        </Reveal>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.35fr_300px] [&>*]:min-w-0">
          <div className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible">
            {SCRIPTS.map((x) => (
              <button key={x.id} onClick={() => setId(x.id)} aria-pressed={x.id === id}
                className={`shrink-0 rounded-[14px] px-4 py-3 text-left transition-colors ${x.id === id ? "bg-ink2 text-white" : "bg-cream hover:bg-sand"}`}>
                <span className={`text-[12px] font-bold uppercase tracking-[0.06em] ${x.id === id ? "text-sun" : "text-blue"}`}>{x.exam} · {x.len}</span>
                <span className="block text-[15px] font-bold">{x.title}</span>
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={s.id} initial={{ opacity: 0, y: 10, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0 }} transition={{ duration: .35 }}
              className="rounded-[18px] bg-cream p-6 sm:p-8">
              <p className="text-[13px] font-bold text-mute">Creator: {s.who}</p>
              <p className="kin mt-3 text-[clamp(26px,3vw,40px)] text-ink2">"{s.hook}"</p>
              <ol className="mt-6 space-y-3">
                {s.beats.map((b, k) => (
                  <li key={k} className="grid grid-cols-[28px_1fr] text-[15.5px] leading-relaxed"><span className="mono pt-[3px] text-[12px] text-mute">{String(k + 1).padStart(2, "0")}</span><span>{b}</span></li>
                ))}
              </ol>
              <div className="mt-6 flex flex-wrap gap-2">
                {s.text.map((t) => <span key={t} className="rounded-[10px] bg-white px-3 py-1.5 text-[13.5px] font-bold text-ink2">{t}</span>)}
              </div>
              <p className="mt-6 rounded-[12px] bg-sky px-4 py-3 text-[14.5px] text-blue"><b>Rules check:</b> {s.rule}</p>
            </motion.div>
          </AnimatePresence>
          <Reveal className="mx-auto w-full max-w-[300px]">
            <video src="./video/sample.mp4" poster="./img/sample-poster.jpg" controls muted playsInline loop preload="none"
              className="aspect-[9/16] w-full rounded-[18px] bg-sand object-cover" />
            <p className="mt-3 text-[13px] leading-relaxed text-mute">The screen half of script one, cut from your App Store images. A creator films the face half.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
