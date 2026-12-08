import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { easeOut, Arrow } from "./motion.jsx";
import { TICKER } from "./data.js";

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % TICKER.length), 3400);
    return () => clearInterval(t);
  }, []);
  const words = ["Real", "students", "sell", "NEET", "prep."];
  const words2 = ["Perfect", "toppers", "get", "you", "a", "notice."];

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="mx-auto grid max-w-[1240px] gap-12 px-5 pb-16 pt-14 sm:px-8 md:grid-cols-[1.25fr_1fr] md:items-center md:pb-24 md:pt-20">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: easeOut }}
            className="mb-5 text-[15px] font-bold text-blue">For the UGC Campaign Manager role, India · a sample by Dhruv</motion.p>
          <h1 className="kin text-[clamp(44px,7.6vw,108px)] text-ink2">
            {words.map((w, k) => (
              <motion.span key={k} className="mr-[0.2em] inline-block" initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: .1 + k * .07, ease: easeOut }}>{w}</motion.span>
            ))}
            <span className="mt-3 block text-[0.52em] leading-[1.02] text-mute">
              {words2.map((w, k) => (
                <motion.span key={k} className="mr-[0.22em] inline-block" initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1, delay: .5 + k * .05, ease: easeOut }}>{w}</motion.span>
              ))}
            </span>
          </h1>
          <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: .9, ease: easeOut }}
            className="mt-7 max-w-[580px] text-[17.5px] leading-relaxed text-mute">
            Your India NEET page names 32 toppers, each with a score, a college and a year. Some of the stories don't add up, and India's 2024 rules for coaching ads ask for signed consent behind every one. Here is how I'd launch your UGC program in India with real students instead.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.05, ease: easeOut }}
            className="mt-8 flex flex-wrap gap-3">
            <a href="#check" className="btn bg-blue text-white hover:bg-blue2">Check the toppers <Arrow className="h-4 w-4" /></a>
            <a href="#scripts" className="btn bg-sky text-blue hover:bg-[#d8e7f8]">Read the scripts</a>
          </motion.div>
        </div>

        <div className="relative">
          <motion.div style={{ y: y2 }} className="absolute -right-10 -top-10 h-[78%] w-[86%] rounded-[46%_54%_38%_62%/52%_40%_60%_48%] bg-sand" />
          <motion.div style={{ y: y1 }} className="relative">
            <motion.img src="./img/plumi.svg" alt="" aria-hidden initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .3, ease: easeOut }}
              className="bob mx-auto h-[clamp(170px,20vw,250px)] w-auto" />
            <div className="relative mx-auto -mt-2 max-w-[420px] rounded-[18px] bg-white p-5 shadow-[0_24px_60px_-30px_#3f3f3f66]" aria-live="polite">
              <div className="mb-3 flex items-center justify-between text-[12px] font-bold uppercase tracking-[0.08em] text-mute">
                <span>From your India pages</span><span className="mono normal-case tracking-normal">{i + 1}/{TICKER.length}</span>
              </div>
              <AnimatePresence mode="wait">
                <motion.div key={i} initial={{ opacity: 0, y: 8, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .4 }}>
                  <p className="text-[17px] font-bold leading-snug text-ink2">{TICKER[i][0]}</p>
                  <p className="mt-3 flex gap-2 rounded-[12px] bg-[#fdf3e2] px-3 py-2.5 text-[14.5px] leading-snug text-rust">
                    <span aria-hidden>↳</span><span>{TICKER[i][1]}</span>
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
