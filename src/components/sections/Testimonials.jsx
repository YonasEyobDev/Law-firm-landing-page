import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const TESTIMONIALS = [
  {
    name: "Robert Hayes",
    role: "Business Owner",
    quote:
      "Sterling & Hale handled our company's merger with precision and care. Their communication throughout was outstanding.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
  },
  {
    name: "Linda Cho",
    role: "Individual Client",
    quote:
      "After my accident, their team guided me through every step of the claim. I felt supported the entire way.",
    image: "https://randomuser.me/api/portraits/women/29.jpg",
  },
  {
    name: "David Whitmore",
    role: "Property Investor",
    quote:
      "Thorough, responsive, and genuinely invested in getting the right outcome. I recommend them without hesitation.",
    image: "https://randomuser.me/api/portraits/men/61.jpg",
  },
];

export default function Testimonials() {
  return (
    <section className="bg-lf-cream-soft py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            What our <span className="accent">clients say</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Trust is earned case by case. Here's what people we've worked
            with have to say.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <Card key={t.name} className="border-lf-text-muted/10 bg-lf-cream">
              <CardContent className="p-6">
                <div className="flex gap-1 text-lf-gold">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-lf-text-dark">
                  "{t.quote}"
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={t.image} alt={t.name} />
                    <AvatarFallback>
                      {t.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-semibold text-lf-text-dark">
                      {t.name}
                    </p>
                    <p className="text-xs text-lf-muted">{t.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
