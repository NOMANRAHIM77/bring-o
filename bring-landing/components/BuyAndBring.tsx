import {
  Smartphone,
  Shirt,
  Footprints,
  Sparkles,
  Gamepad2,
  Gem,
} from "lucide-react";

const categories = [
  { label: "Electronics", icon: Smartphone },
  { label: "Fashion", icon: Shirt },
  { label: "Sneakers", icon: Footprints },
  { label: "Beauty", icon: Sparkles },
  { label: "Gaming", icon: Gamepad2 },
  { label: "Luxury Items", icon: Gem },
];

const products = [
  {
    name: "iPhone 17 Pro",
    origin: "Requested from USA",
    status: "Traveler Found",
    statusStyle: "bg-emerald-50 text-emerald-600",
    eta: "Delivery in 3 days",
  },
  {
    name: "Nike Air Jordan",
    origin: "Requested from Japan",
    status: "2 Travelers Matched",
    statusStyle: "bg-amber-50 text-amber-600",
    eta: "Delivery in 3 days",
  },
  {
    name: "PS5 Pro Bundle",
    origin: "Requested from UK",
    status: "Searching travelers",
    statusStyle: "bg-gray-100 text-gray-500",
    eta: "Est. 4 days",
  },
];

export default function BuyAndBring() {
  return (
    <section className="bg-gray-50 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
            Buy & Bring
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Need Something Not Available Locally?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Request any product from anywhere. We match it to travelers
            buying and bringing it to you.
          </p>
        </div>

        {/* Category pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {categories.map((cat) => (
            <button
              key={cat.label}
              className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-brand-400 hover:text-gray-900"
            >
              <cat.icon className="h-4 w-4" />
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {products.map((product) => (
            <div
              key={product.name}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="aspect-square w-full bg-gray-200" />
              <div className="p-5">
                <p className="font-semibold text-gray-900">{product.name}</p>
                <p className="mt-1 text-sm text-gray-500">{product.origin}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${product.statusStyle}`}
                  >
                    {product.status}
                  </span>
                  <span className="text-xs text-gray-500">{product.eta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
