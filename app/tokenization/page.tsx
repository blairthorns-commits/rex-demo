export default function Tokenization() {
  return (
    <main className="min-h-screen bg-white px-6 py-16 text-[#07365c] md:py-24">
      <section className="mx-auto max-w-7xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
          <span className="h-px w-8 bg-[#e8a746]"></span>
          The Process
        </div>

        <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
          Real Estate Tokenization, Explained
        </h1>

        <p className="mx-auto mt-5 max-w-3xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
          A groundbreaking process that leverages blockchain to redefine how
          property investments work — from asset valuation to your monthly income.
        </p>

        <div className="relative mt-16 grid gap-10 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5 lg:gap-12">
          <div className="absolute left-[10%] right-[10%] top-10 hidden h-px bg-[#e8a746] md:block"></div>

          {steps.map((step, index) => (
            <div key={step.title} className="relative text-center">
              <div
                className={`relative z-10 mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 ${
                  index === 0
                    ? "border-[#f4d8a8] bg-[#e8a746] shadow-[0_0_0_10px_#fff3df]"
                    : "border-slate-200 bg-white"
                }`}
              >
                <span className="text-3xl text-[#07365c]">{step.icon}</span>

                <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#07365c] text-xs font-black text-white">
                  {index + 1}
                </span>
              </div>

              <h3 className="mt-7 font-black">{step.title}</h3>

              <p className="mx-auto mt-3 max-w-[230px] text-sm leading-6 text-slate-500">
                {step.text}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20 mb-24">
          <a
            href="/"
            className="inline-block rounded-md border border-[#07365c] px-8 py-4 font-bold"
          >
            ← Back to Home
          </a>
        </div>
      </section>
      <section className="bg-[#071b31] px-6 py-16 text-white md:py-24">
  <div className="mx-auto max-w-6xl text-center">
    <div className="mb-4 flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
      <span className="h-px w-8 bg-[#e8a746]"></span>
      Why Tokenization
    </div>

    <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
      Why Embrace Real Estate
      <br />
      Tokenization?
    </h2>

    <p className="mx-auto mt-5 max-w-2xl text-slate-300">
      Blockchain-driven real estate is revolutionizing how we invest in and
      manage property — unlocking possibilities previously reserved for
      institutional players.
    </p>

    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="rounded-xl border border-slate-700 bg-[#0d2744] p-6 text-left"
        >
          <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-lg border border-[#e8a746]/40 bg-[#e8a746]/10 text-xl text-[#e8a746]">
            {benefit.icon}
          </div>

          <h3 className="font-black">{benefit.title}</h3>

          <p className="mt-3 text-sm leading-7 text-slate-300">
            {benefit.text}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
    </main>
  );
}

const steps = [
  {
    title: "Asset Valuation",
    icon: "≡",
    text: "Licensed professionals determine the fair market value of every property before it's listed.",
  },
  {
    title: "Tokenization",
    icon: "▱",
    text: "The property is divided into digital tokens, each representing a specific fractional ownership share.",
  },
  {
    title: "Token Offering",
    icon: "▰",
    text: "Tokens are offered to investors through Security Token Offerings on the REX platform.",
  },
  {
    title: "Secondary Market",
    icon: "↔",
    text: "A compliant secondary marketplace enables seamless token trading, liquidity, and price discovery.",
  },
  {
    title: "Income Generation",
    icon: "$",
    text: "Rental income and property returns are distributed proportionately to all token holders monthly.",
  },
];

const benefits = [
  {
    icon: "↗",
    title: "Increased Liquidity",
    text: "Traditional real estate is locked in long investment cycles. Tokenization enables easier buying and selling of fractions, improving accessibility.",
  },
  {
    icon: "♙",
    title: "Fractional Ownership",
    text: "Participate with smaller capital amounts and access real estate opportunities that were previously harder to enter.",
  },
  {
    icon: "◎",
    title: "Global Reach",
    text: "Investors can access and transact in tokenized real estate from different locations, expanding the investor pool.",
  },
  {
    icon: "▣",
    title: "Transparency & Security",
    text: "Blockchain records can support transparent ownership, transactions, and reduced administrative overhead.",
  },
  {
    icon: "⌁",
    title: "Enhanced Efficiency",
    text: "Smart contracts can help streamline rent collection, distributions, and management processes.",
  },
  {
    icon: "▢",
    title: "Secondary Market",
    text: "Compliant marketplaces can support token trading, liquidity, and price discovery.",
  },
];
