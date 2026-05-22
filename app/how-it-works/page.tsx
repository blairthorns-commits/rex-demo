export default function HowItWorks() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-16 text-[#07365c] md:py-24">
      <section className="mx-auto max-w-7xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
          <span className="h-px w-8 bg-[#e8a746]"></span>
          How It Works
        </div>

        <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
          Invest in 4 Simple Steps
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
          From sign-up to earning rental income — the whole process takes minutes.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {steps.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm md:p-8"
            >
              <p className="text-4xl font-black text-slate-200 md:text-5xl">
                {step.number}
              </p>

              <div className="mt-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fff3df] text-2xl">
                {step.icon}
              </div>

              <h3 className="mt-6 text-lg font-black text-[#07365c]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const steps = [
  {
    number: "01",
    icon: "♙",
    title: "Create Your Account",
    text: "Complete KYC in minutes. Our streamlined verification is fully compliant with VARA regulations.",
  },
  {
    number: "02",
    icon: "⌂",
    title: "Browse Properties",
    text: "Explore curated, income-generating properties across Dubai — towers, villas, and communities.",
  },
  {
    number: "03",
    icon: "▣",
    title: "Buy REX Tokens",
    text: "Invest from AED 500 via REX tokens. Each token represents fractional ownership backed by a legal title deed.",
  },
  {
    number: "04",
    icon: "$",
    title: "Earn & Grow",
    text: "Receive monthly rental income and benefit from capital appreciation as your portfolio grows.",
  },
];
