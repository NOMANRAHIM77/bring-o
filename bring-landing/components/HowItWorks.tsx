import { Mail, Handshake, CreditCard, CheckCheck } from "lucide-react";

const steps = [
  {
    icon: Mail,
    title: "Post Request",
    description: "User submits the desired product, budget, and destination.",
  },
  {
    icon: Handshake,
    title: "Traveler accept",
    description: "A verified traveler heading your way accepts the request.",
  },
  {
    icon: CreditCard,
    title: "Escrow Payment",
    description: "Funds are secured safely until delivery is confirmed.",
  },
  {
    icon: CheckCheck,
    title: "Delivery Completed",
    description: "OTP verification on handover releases the payment.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-brand-400 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-900/70">
          How it works
        </p>
        <h2 className="mt-3 text-3xl font-bold text-gray-900 sm:text-4xl">
          From request to doorstep in 4 steps
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-gray-900/70">
          A transparent flow designed around trust and speed — every step
          protected by escrow.
        </p>

        <div className="relative mt-16 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div
            className="absolute left-0 right-0 top-8 hidden border-t-2 border-dashed border-gray-900/20 lg:block"
            style={{ marginInline: "12.5%" }}
            aria-hidden
          />
          {steps.map((step) => (
            <div
              key={step.title}
              className="relative z-10 flex flex-col items-center text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                <step.icon className="h-7 w-7 text-gray-900" strokeWidth={1.75} />
              </span>
              <h3 className="mt-4 font-semibold text-gray-900">
                {step.title}
              </h3>
              <p className="mt-1.5 max-w-[200px] text-sm text-gray-900/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
