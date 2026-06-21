import Image from "next/image";
import { CheckCircle2, MapPin, Plane } from "lucide-react";

const checklist = [
  "Up to 70% cheaper",
  "Delivery in 1-3 days",
  "Verified traveler",
  "190+ countries",
];

function RouteMapCard() {
  return (
    <div className="absolute -bottom-10 -left-6 w-64 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl sm:-left-10 sm:w-72">
      <svg viewBox="0 0 260 140" className="h-28 w-full rounded-xl bg-gray-50">
        {/* faux world map dots */}
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={i}
            cx={10 + (i % 12) * 21}
            cy={12 + Math.floor(i / 12) * 24}
            r="1.4"
            fill="#E5E7EB"
          />
        ))}
        {/* dashed route */}
        <path
          d="M40 30 Q 130 10 215 110"
          fill="none"
          stroke="#F2BB22"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
        <circle cx="40" cy="30" r="5" fill="#111827" />
        <circle cx="215" cy="110" r="5" fill="#F2BB22" />
      </svg>
      <div className="mt-3 flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-gray-700">
          <MapPin className="h-3.5 w-3.5 text-gray-900" />
          <span>
            <span className="block font-semibold text-gray-900">New York</span>
            <span className="text-gray-400">US</span>
          </span>
        </div>
        <Plane className="h-4 w-4 rotate-45 text-brand-500" />
        <div className="flex items-center gap-1.5 text-right text-gray-700">
          <span>
            <span className="block font-semibold text-gray-900">Karachi</span>
            <span className="text-gray-400">PK</span>
          </span>
          <MapPin className="h-3.5 w-3.5 text-brand-500" />
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pb-28 pt-16 lg:pb-32 lg:pt-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        {/* Left column */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-gray-100 px-4 py-1.5 text-xs font-medium text-gray-600">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
            Peer-to-peer global delivery marketplace
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Buy Anything{" "}
            <span className="text-brand-500">From</span>{" "}
            <span className="underline decoration-brand-400 decoration-4 underline-offset-4">
              Abroad.
            </span>{" "}
            Delivered by Trusted Travelers.
          </h1>

          <p className="mt-6 max-w-md text-lg text-gray-600">
            Skip expensive international shipping. Connect with verified
            travelers.
          </p>

          <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
            {checklist.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-gray-700"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="rounded-full bg-brand-400 px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-colors hover:bg-brand-500">
              Request a product
            </button>
            <button className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-900 transition-colors hover:bg-gray-50">
              Become a traveler
            </button>
          </div>
        </div>

        {/* Right column */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-xl">
            <Image
              src="https://images.pexels.com/photos/8931661/pexels-photo-8931661.jpeg"
              alt="Traveler handing over a package to a customer"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 480px, 90vw"
            />
          </div>
          <RouteMapCard />
        </div>
      </div>
    </section>
  );
}
