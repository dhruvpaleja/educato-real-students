import { SmoothScroll } from "./motion.jsx";
import Hero from "./Hero.jsx";
import { Checker, Scripts } from "./Tools.jsx";
import { Strip, Nav, Marquee, Facts, Rules, Brief, Gap, Role, Final } from "./Sections.jsx";

export default function App() {
  return (
    <>
      <SmoothScroll />
      <Strip />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <Facts />
        <Checker />
        <Rules />
        <Scripts />
        <Brief />
        <Gap />
        <Role />
        <Final />
      </main>
    </>
  );
}
