import SmoothScroll from "@/components/SmoothScroll";
import ProgressBar from "@/components/ProgressBar";
import StarField from "@/components/StarField";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import CodeBlock from "@/components/CodeBlock";
import ScrollRevealText from "@/components/ScrollRevealText";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import VerticalSidebar from "@/components/VerticalSidebar";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <ProgressBar />
      <StarField />
      <CustomCursor />
      <Navbar />
      <VerticalSidebar />
      <main className="relative z-10">
        <Hero />
        <CodeBlock text="Proficient in building scalable backend systems and AI integrations, continuously expanding my skill set to stay at the forefront of the industry." />
        <ScrollRevealText text="I believe in building backend systems that are not just functional, but elegant — designed to scale, built to last, and crafted with care." />
        <About />
        <Skills />
        <Projects />
        <Blog />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
