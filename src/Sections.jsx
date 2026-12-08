import { motion } from "framer-motion";
import { Reveal, Arrow, easeOut } from "./motion.jsx";
import { MAIL, REPO, NEET, UPSC, CCPA, FACTS, RULES, BRIEF, CONSENT, GAP, ROLE } from "./data.js";

export function Strip() {
  return (
    <div className="bg-ink2 px-5 py-2 text-center text-[13px] text-white/85">
      Not Educato's site. A sample made by Dhruv Paleja for the India UGC role, using public pages. No names of students are shown.
    </div>
  );
}

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between px-5 py-3 sm:px-8">
        <a href="#top" className="flex items-center gap-2.5 font-extrabold tracking-[-0.03em] text-ink2">
          <img src="./img/icon.jpg" alt="" className="h-8 w-8 rounded-[9px]" /> Educato India <span className="hidden font-semibold text-mute sm:inline">· real students</span>
        </a>
        <nav className="flex items-center gap-1 text-[14px] font-bold">
          <a href="#check" className="hidden rounded-[10px] px-3 py-2 hover:bg-sand md:block">Checker</a>
          <a href="#rules" className="hidden rounded-[10px] px-3 py-2 hover:bg-sand md:block">Rules</a>
          <a href="#scripts" className="hidden rounded-[10px] px-3 py-2 hover:bg-sand md:block">Scripts</a>
          <a href={MAIL} className="btn ml-2 bg-ink2 !py-2.5 text-white hover:bg-black">Talk to Dhruv</a>
        </nav>
      </div>
    </header>
  );
}

export function Marquee() {
  const imgs = [1, 2, 3, 4, 5, 6, 7];
  const row = [...imgs, ...imgs];
  return (
    <section aria-label="Educato's App Store screens" className="overflow-hidden border-y border-line bg-sand/60 py-8">
      <div className="marq flex w-max gap-5 pr-5">
        {row.map((n, k) => (
          <img key={k} src={`./img/s${n}.jpg`} alt={k < 7 ? `Educato App Store screen ${n}` : ""} aria-hidden={k >= 7}
            loading="lazy" className="h-[300px] w-auto rounded-[16px] sm:h-[380px]" />
        ))}
      </div>
      <p className="mx-auto mt-5 max-w-[1240px] px-5 text-[13px] text-mute sm:px-8">Your own App Store screens. Every script below films one of these, plus a real face.</p>
    </section>
  );
}

export function Facts() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-10 md:grid-cols-[1fr_1.3fr] [&>*]:min-w-0">
        <Reveal>
          <p className="mb-3 text-[14px] font-bold text-blue">Why this matters first</p>
          <h2 className="kin text-[clamp(32px,4.4vw,60px)] text-ink2">A topper page is the first thing a parent checks.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mute">
            Indian students and parents read these pages closely, and so does the consumer regulator. A UGC program built on top of claims that can't be checked starts on weak ground. Four dates tell the story:
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-[14px] font-bold">
            <a href={NEET} target="_blank" rel="noreferrer" className="text-blue underline-offset-4 hover:underline">NEET UG page ↗</a>
            <a href={UPSC} target="_blank" rel="noreferrer" className="text-blue underline-offset-4 hover:underline">UPSC page ↗</a>
          </div>
        </Reveal>
        <ol className="relative border-l-2 border-line pl-7">
          {FACTS.map(([a, b], k) => (
            <Reveal key={a} delay={k * .08} className="relative pb-8 last:pb-0">
              <span className="absolute -left-[37px] top-2 h-4 w-4 rounded-full border-4 border-cream bg-blue" />
              <p className="kin text-[clamp(28px,3.4vw,46px)] text-ink2">{a}</p>
              <p className="mt-1 max-w-[460px] text-[16px] text-mute">{b}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Rules() {
  return (
    <section id="rules" className="bg-ink2 text-white">
      <div className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <p className="mb-3 text-[14px] font-bold text-sun">India's rules for coaching ads, Nov 2024</p>
          <h2 className="kin max-w-[880px] text-[clamp(34px,5vw,70px)]">Four rules every testimonial has to pass.</h2>
        </Reveal>
        <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 [&>*]:min-w-0">
          {RULES.map(([h, t], k) => (
            <Reveal key={h} delay={k * .06} className="border-t border-white/20 pt-6">
              <p className="mono text-[13px] text-sun">0{k + 1}</p>
              <h3 className="mt-2 text-[24px] font-extrabold tracking-[-0.03em]">{h}</h3>
              <p className="mt-2 max-w-[520px] text-[16px] leading-relaxed text-white/75">{t}</p>
            </Reveal>
          ))}
        </div>
        <a href={CCPA} target="_blank" rel="noreferrer" className="btn mt-12 bg-white/10 text-white hover:bg-white/20">Read the government release <Arrow className="h-4 w-4" /></a>
      </div>
    </section>
  );
}

export function Brief() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] [&>*]:min-w-0">
        <div>
          <Reveal>
            <p className="mb-3 text-[14px] font-bold text-blue">The creator brief</p>
            <h2 className="kin text-[clamp(32px,4.4vw,60px)] text-ink2">Sound like a classmate, not an ad.</h2>
          </Reveal>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {BRIEF.map(([a, b], k) => (
              <Reveal key={a} delay={k * .04} className="grid gap-2 py-5 sm:grid-cols-[150px_1fr]">
                <dt className="font-extrabold text-ink2">{a}</dt>
                <dd className="text-[16px] leading-relaxed text-ink">{b}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
        <Reveal className="lg:pt-24">
          <div className="rounded-[20px] bg-sun/90 p-7 text-ink2">
            <p className="text-[13px] font-bold uppercase tracking-[0.08em]">Consent form, before any result goes live</p>
            <ul className="mt-5 space-y-3">
              {CONSENT.map((c) => (
                <li key={c} className="flex gap-3 text-[15.5px] leading-snug"><span className="mt-[3px] grid h-5 w-5 shrink-0 place-items-center rounded-[6px] bg-ink2 text-[12px] text-sun">✓</span>{c}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Gap() {
  return (
    <section className="bg-sky/70">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-16 sm:px-8 sm:py-24 md:grid-cols-[1fr_1.2fr] md:items-center [&>*]:min-w-0">
        <Reveal>
          <p className="mb-3 text-[14px] font-bold text-blue">Where UGC can lead</p>
          <h2 className="kin text-[clamp(32px,4.4vw,60px)] text-ink2">JEE students are looking. There's no page for them yet.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-mute">Your India pages cover three exams. The biggest one isn't there. Creator videos about JEE, CUET and CAT can test which page to build next before anyone writes it.</p>
        </Reveal>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {GAP.map(([e, s], k) => {
            const live = s === "page live";
            return (
              <motion.li key={e} initial={{ opacity: 0, scale: .94 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: .6, delay: k * .06, ease: easeOut }}
                className={`rounded-[16px] p-4 ${live ? "bg-white" : "border-2 border-dashed border-blue/40"}`}>
                <p className="text-[17px] font-extrabold tracking-[-0.02em] text-ink2">{e}</p>
                <p className={`mt-1 text-[13.5px] font-bold ${live ? "text-teal" : "text-blue"}`}>{live ? "page live" : "no page yet"}</p>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function Role() {
  return (
    <section className="mx-auto max-w-[1240px] px-5 py-16 sm:px-8 sm:py-24">
      <Reveal>
        <p className="mb-3 text-[14px] font-bold text-blue">How I'd run it</p>
        <h2 className="kin max-w-[900px] text-[clamp(34px,5vw,70px)] text-ink2">From Mumbai, in Hinglish, starting this week.</h2>
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        {ROLE.map(([h, t], k) => (
          <Reveal key={h} delay={k * .06}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-coral">{h}</p>
            <p className="mt-3 text-[16px] leading-relaxed text-ink">{t}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Final() {
  return (
    <section className="px-5 pb-10 sm:px-8">
      <div className="mx-auto max-w-[1240px] overflow-hidden rounded-[28px] bg-blue px-6 py-16 text-white sm:px-14 sm:py-20">
        <Reveal>
          <h2 className="kin max-w-[880px] text-[clamp(36px,5.6vw,80px)]">Let's find the real ones.</h2>
          <p className="mt-5 max-w-[620px] text-[17.5px] leading-relaxed text-white/85">
            I'm Dhruv, in Mumbai. I make short videos, write scripts, and build for the web. I'd start on Educato India's creator program right away, full time or as a trial.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={MAIL} className="btn bg-white text-blue hover:bg-sky">Email Dhruv <Arrow className="h-4 w-4" /></a>
            <a href={REPO} target="_blank" rel="noreferrer" className="btn bg-white/15 text-white hover:bg-white/25">See the code</a>
          </div>
        </Reveal>
      </div>
      <p className="mx-auto mt-6 max-w-[1240px] text-[12.5px] leading-relaxed text-mute">
        Educato, its logo, mascot and app screens belong to Educato. Shown here only to make the sample concrete. Testimonial checks use public pages read on 8 Dec 2026, the Wayback Machine and the App Store; anything that can't be confirmed is marked as a question, not an accusation.
      </p>
    </section>
  );
}
