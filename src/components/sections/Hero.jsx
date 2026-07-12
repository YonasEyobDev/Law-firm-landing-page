import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pt-12 lg:grid-cols-2 lg:px-10 lg:pt-16">
        {/* Text content */}
        <div className="max-w-xl">
          <h1 className="text-4xl font-bold leading-tight text-lf-light sm:text-5xl">
            Law &amp; Solutions:
            <br />
            <span className="text-lf-gold">Your Trusted Advocate</span>
          </h1>
          <p className="mt-6 text-base leading-relaxed text-lf-light/70">
            At Sterling &amp; Hale, your legal needs are at the center of
            everything we do. With a team of highly experienced and
            specialized attorneys, we are committed to delivering complete,
            personalized legal solutions tailored to every client.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button className="btn-gold" asChild>
              <a href="#contact">
                Get in Touch <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
            <Button variant="outline" className="btn-outline-gold" asChild>
              <a href="#practice-areas">Our Services</a>
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="hero-image-fade relative overflow-hidden rounded-2xl">
          <img
            src="https://images.unsplash.com/photo-1589994965851-a8f479c573a9?w=900&q=80"
            alt="Statue of Justice"
            className="h-[420px] w-full object-cover lg:h-[480px]"
          />
        </div>
      </div>

      {/* Curved bottom edge into the cream body */}
      <div className="hero-curve">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none">
          <path d="M0,80 C480,0 960,0 1440,80 L1440,80 L0,80 Z" />
        </svg>
      </div>
    </section>
  );
}
