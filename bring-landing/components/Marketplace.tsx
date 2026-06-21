import { Search, Star, BadgeCheck, Plane, ChevronDown } from "lucide-react";

const travelers = Array.from({ length: 6 }).map(() => ({
  name: "Sara Anwar",
  route: "USA → Germany",
  rating: "4.5",
  deliveries: 87,
  available: 87,
  flyIn: "Fly in 2 days",
}));

function FilterField({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex-1">
      <label className="mb-1.5 block text-xs font-medium text-gray-500">
        {label}
      </label>
      <button className="flex w-full items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2.5 text-left text-sm text-gray-800 transition-colors hover:border-gray-300">
        <span className="truncate">{value}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-gray-400" />
      </button>
    </div>
  );
}

function TravelerCard({
  traveler,
}: {
  traveler: (typeof travelers)[number];
}) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-300 text-sm font-semibold text-white">
            SA
          </span>
          <div>
            <p className="font-semibold text-gray-900">{traveler.name}</p>
            <p className="text-sm text-gray-500">{traveler.route}</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-600">
          <BadgeCheck className="h-3.5 w-3.5" />
          Verified
        </span>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-2 text-center">
        <div>
          <div className="flex items-center justify-center gap-1 text-sm font-semibold text-gray-900">
            <Star className="h-3.5 w-3.5 fill-brand-400 text-brand-400" />
            {traveler.rating}
          </div>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-gray-400">
            Ratings
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {traveler.deliveries}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-gray-400">
            Deliveries
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-gray-900">
            {traveler.available}
          </p>
          <p className="mt-0.5 text-[11px] uppercase tracking-wide text-gray-400">
            Available
          </p>
        </div>
      </div>

      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-gray-100">
        <div className="h-full w-[70%] rounded-full bg-blue-500" />
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="flex items-center gap-1.5 text-sm text-gray-600">
          <Plane className="h-3.5 w-3.5 rotate-45 text-gray-400" />
          {traveler.flyIn}
        </span>
        <button className="rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-800 transition-colors hover:bg-gray-50">
          Profile
        </button>
      </div>
    </div>
  );
}

export default function Marketplace() {
  return (
    <section id="marketplace" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
            Marketplace
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Find Travelers Already Heading Your Way
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Browse verified travelers like Airbnb hosts — filter by route,
            date, and luggage capacity.
          </p>
        </div>

        {/* Filter bar */}
        <div className="mt-12 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:flex-row md:items-end">
          <FilterField label="From:" value="Karachi, Pakistan" />
          <FilterField label="To:" value="Karachi, Pakistan" />
          <FilterField label="Date:" value="05-06 2026" />
          <FilterField label="Weight:" value="8kg +" />
          <FilterField label="Price:" value="$0-130" />
          <button className="flex items-center justify-center gap-2 rounded-lg bg-brand-400 px-6 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition-colors hover:bg-brand-500 md:self-end">
            <Search className="h-4 w-4" />
            Search
          </button>
        </div>

        {/* Traveler grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {travelers.map((traveler, i) => (
            <TravelerCard key={i} traveler={traveler} />
          ))}
        </div>
      </div>
    </section>
  );
}
