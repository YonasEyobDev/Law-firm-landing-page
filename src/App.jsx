import "./App.css";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import ExperienceStats from "@/components/sections/ExperienceStats";
import PracticeAreas from "@/components/sections/PracticeAreas";
import Attorneys from "@/components/sections/Attorneys";
import Testimonials from "@/components/sections/Testimonials";
import CtaBanner from "@/components/sections/CtaBanner";
import Footer from "@/components/sections/Footer";

function App() {
  return (
    <div className="min-h-screen bg-lf-cream">
      <Navbar />
      <Hero />
      <ExperienceStats />
      <PracticeAreas />
      <Attorneys />
      <Testimonials />
      <CtaBanner />
      <Footer />
    </div>
  );
}

export default App;
