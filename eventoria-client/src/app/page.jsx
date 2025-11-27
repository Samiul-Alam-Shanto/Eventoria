import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import Features from "@/components/home/Features";
import Testimonials from "@/components/home/Testimonials";
import Cta from "@/components/home/Cta";

export default function Home() {
  return (
    <div className="bg-black min-h-screen text-white selection:bg-primary selection:text-black">
      <Hero />
      <Stats />
      <Features />
      <Testimonials />
      <Cta />
    </div>
  );
}
