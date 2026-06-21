import { Star } from "lucide-react";

const testimonials = Array.from({ length: 6 }).map(() => ({
  quote:
    "Got my iPhone from the US in 2 days for a fraction of the shipping cost. The traveler was verified and super friendly.",
  name: "Sara Anwar",
  location: "PK, Pakistan",
}));

export default function Testimonials() {
  return (
    <section className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
            Loved by Shoppers and Travelers Worldwide
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-6"
            >
              <div className="flex gap-1 text-brand-400">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} className="h-4 w-4 fill-brand-400" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed text-gray-700">
                {t.quote}
              </p>
              <div className="mt-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-300 text-sm font-semibold text-white">
                  SA
                </span>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {t.name}
                  </p>
                  <p className="text-xs text-gray-500">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
