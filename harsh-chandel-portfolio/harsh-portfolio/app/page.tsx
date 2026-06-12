import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import CaseStudies from "@/components/CaseStudies";
import {
  CreativeGallery,
  Skills,
  Results,
  Testimonials,
  About,
  Contact,
  Footer,
} from "@/components/Sections";

// Charts are heavy — load them client-side after first paint
const Dashboard = dynamic(() => import("@/components/Dashboard"), {
  loading: () => (
    <div className="mx-auto max-w-6xl px-5 py-28 sm:px-8">
      <div className="glass h-[480px] animate-pulse" />
    </div>
  ),
});

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Dashboard />
      <CaseStudies />
      <CreativeGallery />
      <Skills />
      <Results />
      <Testimonials />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
