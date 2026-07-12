import { useState } from "react";
import { Search, Phone, Menu, X, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Practice Areas", href: "#practice-areas" },
  { label: "Attorneys", href: "#attorneys" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-lf-black">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-2">
          <Scale className="h-6 w-6 text-lf-gold" />
          <span className="text-lg font-semibold tracking-wide text-lf-light">
            STERLING <span className="text-lf-gold">&amp; HALE</span>
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-lf-light/80 transition-colors hover:text-lf-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            aria-label="Search"
            className="rounded-full border border-lf-light/20 p-2 text-lf-light transition-colors hover:border-lf-gold hover:text-lf-gold"
          >
            <Search className="h-4 w-4" />
          </button>
          <a
            href="tel:+10000000000"
            className="flex items-center gap-2 rounded-full border border-lf-light/20 px-4 py-2 text-sm text-lf-light transition-colors hover:border-lf-gold hover:text-lf-gold"
          >
            <Phone className="h-4 w-4" />
            (000) 000-0000
          </a>
        </div>

        {/* Mobile menu trigger */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <button
              aria-label="Open menu"
              className="text-lf-light lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="bg-lf-black border-lf-light/10">
            <div className="mt-10 flex flex-col gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base text-lf-light/90 hover:text-lf-gold"
                >
                  {link.label}
                </a>
              ))}
              <Button className="btn-gold w-full" asChild>
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
