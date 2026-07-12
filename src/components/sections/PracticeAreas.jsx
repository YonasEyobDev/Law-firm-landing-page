import {
  Building2,
  HeartHandshake,
  Landmark,
  Shield,
  Home,
  Briefcase,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const AREAS = [
  {
    icon: Building2,
    title: "Corporate Law",
    description:
      "Guiding businesses through formation, contracts, mergers, and compliance with clear, practical counsel.",
  },
  {
    icon: HeartHandshake,
    title: "Family Law",
    description:
      "Handling divorce, custody, and estate matters with discretion and a focus on fair outcomes.",
  },
  {
    icon: Shield,
    title: "Personal Injury",
    description:
      "Advocating for clients harmed by negligence, from initial claim through settlement or trial.",
  },
  {
    icon: Landmark,
    title: "Tax Law",
    description:
      "Structuring finances and resolving disputes with tax authorities for individuals and companies.",
  },
  {
    icon: Home,
    title: "Real Estate Law",
    description:
      "Supporting property transactions, leases, and disputes with thorough due diligence.",
  },
  {
    icon: Briefcase,
    title: "Employment Law",
    description:
      "Protecting the rights of employers and employees in workplace disputes and agreements.",
  },
];

export default function PracticeAreas() {
  return (
    <section id="practice-areas" className="bg-lf-cream-soft py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            Practice <span className="accent">areas</span>
          </h2>
          <p className="section-subtitle mx-auto">
            We cover a broad range of legal disciplines, giving clients a
            single trusted firm for matters that span multiple areas of law.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map(({ icon: Icon, title, description }) => (
            <Card
              key={title}
              className="border-lf-text-muted/10 bg-lf-cream transition-shadow hover:shadow-lg"
            >
              <CardContent className="p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lf-black">
                  <Icon className="h-5 w-5 text-lf-gold" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-lf-text-dark">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-lf-muted">
                  {description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
