import { Mail } from "lucide-react";
import { LinkedinIcon } from "./icons/SocialIcons";

const ATTORNEYS = [
  {
    name: "James Sterling",
    role: "Corporate Law",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Marcus Polina",
    role: "Real Estate Law",
    image: "https://randomuser.me/api/portraits/men/54.jpg",
  },
  {
    name: "Andrea Kolls",
    role: "Family Law",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Caesar Octagon",
    role: "Tax Law",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
  },
  {
    name: "Marcia Oliveira",
    role: "Employment Law",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

export default function Attorneys() {
  return (
    <section id="attorneys" className="bg-lf-cream py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="section-title">
            Our <span className="accent">attorneys</span>
          </h2>
          <p className="section-subtitle mx-auto">
            A team of highly qualified, dedicated attorneys with broad
            experience across legal disciplines, carefully selected not only
            for academic and practical excellence, but for their ability to
            understand each client's individual needs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {ATTORNEYS.map((person) => (
            <div key={person.name} className="attorney-card">
              <img src={person.image} alt={person.name} />
              <div className="attorney-info">
                <p className="attorney-name">{person.name}</p>
                <p className="attorney-role">{person.role}</p>
                <div className="mt-2 flex gap-2">
                  <a
                    href="#"
                    aria-label={`${person.name} on LinkedIn`}
                    className="text-lf-light/70 hover:text-lf-gold"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    aria-label={`Email ${person.name}`}
                    className="text-lf-light/70 hover:text-lf-gold"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
