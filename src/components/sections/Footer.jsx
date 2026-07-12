import { Scale } from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
} from "./icons/SocialIcons";

const LINK_COLUMNS = [
  {
    title: "Firm",
    links: ["About", "Attorneys", "Careers", "Contact"],
  },
  {
    title: "Practice Areas",
    links: ["Corporate Law", "Family Law", "Personal Injury", "Tax Law"],
  },
  {
    title: "Resources",
    links: ["Blog", "FAQs", "Privacy Policy", "Terms of Service"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-lf-black-soft pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-10 border-b border-lf-light/10 pb-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2">
              <Scale className="h-6 w-6 text-lf-gold" />
              <span className="text-lg font-semibold text-lf-light">
                STERLING <span className="text-lf-gold">&amp; HALE</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-lf-light/60">
              Committed to delivering complete, personalized legal solutions
              for every client, every case.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="#"
                aria-label="Facebook"
                className="rounded-full border border-lf-light/15 p-2 text-lf-light/70 hover:border-lf-gold hover:text-lf-gold"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="rounded-full border border-lf-light/15 p-2 text-lf-light/70 hover:border-lf-gold hover:text-lf-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="rounded-full border border-lf-light/15 p-2 text-lf-light/70 hover:border-lf-gold hover:text-lf-gold"
              >
                <LinkedinIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          {LINK_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-lf-light">
                {col.title}
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-lf-light/60 hover:text-lf-gold"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-3 py-6 text-xs text-lf-light/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Sterling &amp; Hale. All rights reserved.</p>
          <p>Designed for portfolio / showcase purposes.</p>
        </div>
      </div>
    </footer>
  );
}
