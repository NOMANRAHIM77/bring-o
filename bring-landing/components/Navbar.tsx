import { Package } from "lucide-react";

const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Market place", href: "#marketplace" },
  { label: "Trust & safety", href: "#trust-safety" },
  { label: "For travelers", href: "#for-travelers" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-400">
            <Package className="h-5 w-5 text-gray-900" strokeWidth={2.25} />
          </span>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            Bring
          </span>
        </a>

        {/* Center nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button className="rounded-full border border-gray-300 px-5 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50">
            Sign in
          </button>
          <button className="rounded-full bg-brand-400 px-5 py-2 text-sm font-semibold text-gray-900 shadow-sm transition-colors hover:bg-brand-500">
            Request a product
          </button>
        </div>
      </div>
    </header>
  );
}
