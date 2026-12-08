import BubbleMenu from "./components/BubbleMenu";
import Hero from "./components/Hero";
import FeaturedWork from "./components/FeaturedWork";
import CaseStudy from "./components/CaseStudy";
import { About, Contact, Footer } from "./components/Sections";
import { useRoute, useRouteScroll } from "./lib/router";
import { BUBBLE_MENU_ITEMS } from "./site";

export default function App() {
  const route = useRoute();
  useRouteScroll(route);

  return (
    <div className="relative min-h-screen bg-paper">
      <div
        id="page-edge"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-16 md:h-20"
      />
      <BubbleMenu
        className="bubble-menu--portfolio"
        logo={<span className="bubble-wordmark">Priya Manna</span>}
        items={BUBBLE_MENU_ITEMS}
        menuBg="#FAFAF8"
        menuContentColor="#0E0E0C"
        useFixedPosition
      />
      {route.name === "caseStudy" ? (
        <CaseStudy slug={route.slug} />
      ) : (
        <>
          <main>
            <div id="top" className="home-reveal">
              <div className="home-reveal__hero">
                <Hero />
              </div>
              <FeaturedWork />
            </div>
            <About />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
