import { Scale, ShieldCheck } from "lucide-react";

const STATS = [
  { number: "+200", label: "Cases per year" },
  { number: "65%", label: "Favorable verdicts" },
  { number: "90%", label: "Client satisfaction" },
];

export default function ExperienceStats() {
  return (
    <section id="about" className="bg-lf-cream py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
          {/* Left: tag + scale image */}
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-lf-gold">
              24/7
            </p>
            <p className="mt-1 text-sm text-lf-muted">
              Available around the clock. Ready to assist whenever you need
              us.
            </p>
            <div className="mt-8 overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1587574293340-e0011c4e8ecf?w=900&q=80"
                alt="Bronze scales of justice"
                className="h-[320px] w-full object-cover"
              />
            </div>
          </div>

          {/* Right: heading + bullets */}
          <div>
            <h2 className="section-title">
              Our extensive legal <span className="accent">expertise</span>
            </h2>
            <p className="section-subtitle">
              With nearly three decades in the field, Sterling &amp; Hale has
              built broad legal experience that places us among the most
              respected firms in the region. We combine deep technical
              knowledge, innovation, and a thorough understanding of the
              complexities of law, serving clients nationally and
              internationally.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:gap-10">
              <div className="flex items-center gap-3">
                <Scale className="h-5 w-5 text-lf-gold" />
                <span className="text-sm font-medium text-lf-text-dark">
                  Corporate Legal Matters
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-5 w-5 text-lf-gold" />
                <span className="text-sm font-medium text-lf-text-dark">
                  Personal Injury Law
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Stat badges + feature images */}
        <div className="mt-16 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="flex flex-wrap items-center gap-6">
            {STATS.map((stat) => (
              <div key={stat.label} className="stat-badge">
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
            <a
              href="#attorneys"
              className="flex flex-1 items-center justify-between rounded-full border border-lf-text-muted/20 px-6 py-4 text-sm text-lf-text-dark transition-colors hover:border-lf-gold"
            >
              Discover more about our attorneys
              <span className="ml-4 text-lf-gold">&rarr;</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <figure className="overflow-hidden rounded-2xl bg-lf-black-soft">
              <img
                src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=500&q=80"
                alt="Judge's gavel"
                className="h-40 w-full object-cover opacity-90"
              />
              <figcaption className="p-3 text-xs text-lf-light/80">
                Ensuring equality and justice
              </figcaption>
            </figure>
            <figure className="overflow-hidden rounded-2xl">
              <img
                src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=500&q=80"
                alt="Attorneys reviewing documents"
                className="h-40 w-full object-cover"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
