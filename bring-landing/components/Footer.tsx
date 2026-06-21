import { Package, Facebook, Twitter, Instagram, Linkedin } from "lucide-react";

const columns = [
  {
    title: "Company",
    links: ["About", "How it works", "Trust & safety", "Blog"],
  },
  {
    title: "For You",
    links: ["Become a traveler", "FAQs", "Trust & safety", "Contact"],
  },
  {
    title: "Legal",
    links: ["Privacy policy", "Terms & conditions"],
  },
];

const socials = [Facebook, Twitter, Instagram, Linkedin];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 pb-8 pt-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-400">
                <Package className="h-5 w-5 text-gray-900" strokeWidth={2.25} />
              </span>
              <span className="text-xl font-bold tracking-tight text-gray-900">
                Bring
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-600">
              The peer-to-peer global delivery marketplace. Buy anything from
              abroad, delivered by trusted travelers.
            </p>
            <div className="mt-5 flex items-center gap-3">
              {socials.map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-gray-200 text-gray-500 transition-colors hover:border-brand-400 hover:text-gray-900"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-sm font-semibold text-gray-900">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-600 transition-colors hover:text-gray-900"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-gray-200 pt-8 text-xs text-gray-500 sm:flex-row">
          <p>© 2026 Bring. All rights reserved.</p>
          <p>Made for a more connected, borderless world.</p>
        </div>
      </div>
    </footer>
  );
}
