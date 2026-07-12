import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section id="contact" className="bg-lf-black py-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center lg:flex-row lg:text-left lg:px-10">
        <div>
          <h2 className="text-2xl font-bold text-lf-light sm:text-3xl">
            Need legal guidance? <span className="text-lf-gold">Let's talk.</span>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-lf-light/70">
            Schedule a free initial consultation and let our team assess your
            case with no obligation.
          </p>
        </div>
        <Button className="btn-gold whitespace-nowrap" asChild>
          <a href="mailto:contact@sterlinghale.com">
            Book a Consultation <ArrowRight className="ml-2 h-4 w-4" />
          </a>
        </Button>
      </div>
    </section>
  );
}
