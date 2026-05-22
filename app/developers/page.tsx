export default function Developers() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-[#07365c] md:py-24">
      <section className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
            <span className="h-px w-8 bg-[#e8a746]"></span>
            For Real Estate Developers
          </div>

          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            A Decentralized Platform
            <br />
            That Attracts Global
            <br />
            Investment
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
            Utilize blockchain technology to digitize and manage your real
            estate assets — enabling transparent tracking, streamlined funding,
            and a borderless investor base.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-7 flex h-10 w-10 items-center justify-center rounded-lg bg-[#fff3df] text-xl text-[#e8a746]">
                  {feature.icon}
                </div>

                <h3 className="font-black">{feature.title}</h3>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] bg-[#07365c] p-5 text-white shadow-xl sm:p-8">
          <h2 className="mb-6 font-black">🔗 On-Chain Property Ledger</h2>

          <div className="space-y-4">
            {ledgerItems.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-lg border border-white/10 bg-white/10 p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[#e8a746]/20 text-xs font-black text-[#e8a746]">
                    {item.code}
                  </div>

                  <div>
                    <h3 className="text-sm font-black">{item.title}</h3>
                    <p className="text-xs leading-5 text-slate-300">
                      {item.text}
                    </p>
                  </div>
                </div>

                <span className="w-fit rounded bg-emerald-500/20 px-3 py-1 text-xs font-black text-emerald-300">
                  {item.status}
                </span>
              </div>
            ))}
          </div>

          <button className="mt-7 w-full rounded-md bg-[#e8a746] px-6 py-4 font-bold text-black sm:w-auto">
            List Your Property on REX →
          </button>
        </div>
      </section>

      <section className="mt-20 md:mt-28">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <div>
            <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
              <span className="h-px w-8 bg-[#e8a746]"></span>
              Secondary Market
            </div>

            <h2 className="text-3xl font-black leading-tight sm:text-4xl">
              Trade Tokens. Stay Liquid.
            </h2>

            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
              REX enables a fully compliant secondary marketplace for tokenized
              real estate — facilitating seamless trading, price discovery, and
              liquidity for all investors, globally.
            </p>

            <div className="mt-8 space-y-6">
              {marketFeatures.map((feature) => (
                <div key={feature.title} className="flex gap-4">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#fff3df] text-xs font-black text-[#e8a746]">
                    {feature.number}
                  </div>

                  <div>
                    <h3 className="font-black">{feature.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-500">
                      {feature.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-8 w-full rounded-md bg-[#e8a746] px-6 py-4 font-bold text-black sm:w-auto">
              Explore the Marketplace →
            </button>
          </div>

          <div className="overflow-hidden rounded-[28px] bg-[#071b31] p-5 text-white shadow-xl sm:p-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <h3 className="font-black">REX Secondary Market</h3>
              <span className="w-fit rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-black text-emerald-300">
                ● LIVE
              </span>
            </div>

            <div className="overflow-x-auto">
              <div className="min-w-[620px]">
                <div className="grid grid-cols-4 border-b border-white/10 pb-3 text-xs uppercase text-slate-400">
                  <span>Property Token</span>
                  <span>Price / Token</span>
                  <span>24h</span>
                  <span>Volume</span>
                </div>

                <div className="space-y-4 py-5">
                  {marketTokens.map((token) => (
                    <div
                      key={token.name}
                      className="grid grid-cols-4 items-center border-b border-white/10 pb-3 text-sm"
                    >
                      <div>
                        <p className="font-black">{token.name}</p>
                        <p className="text-xs text-slate-400">
                          📍 {token.location}
                        </p>
                      </div>

                      <p className="font-black">{token.price}</p>

                      <p
                        className={`w-fit rounded px-2 py-1 text-xs font-black ${
                          token.change.startsWith("+")
                            ? "bg-emerald-500/20 text-emerald-300"
                            : "bg-red-500/20 text-red-300"
                        }`}
                      >
                        {token.change}
                      </p>

                      <p className="text-xs text-slate-400">{token.volume}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[#e8a746]/40 bg-white/10 p-5">
              <div className="flex justify-between gap-6 text-sm">
                <span className="text-slate-400">Total 24h Volume</span>
                <strong className="text-[#e8a746]">AED 1.4M</strong>
              </div>

              <div className="mt-3 flex justify-between gap-6 text-sm">
                <span className="text-slate-400">Active Listings</span>
                <strong>3,824 tokens</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 bg-[#e8a746] px-6 py-12 md:mt-24 md:py-16">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <h2 className="max-w-xl text-2xl font-black text-[#071b31] sm:text-3xl">
              Ready to Own a Piece of Dubai&apos;s Finest Properties?
            </h2>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="/available-properties"
                className="rounded-md bg-[#071b31] px-8 py-4 text-center font-bold text-white"
              >
                Start Investing Today
              </a>

              <a
                href="/how-it-works"
                className="rounded-md border border-[#071b31] px-8 py-4 text-center font-bold text-[#071b31]"
              >
                Learn How It Works
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}const features = [
  {
    icon: "▭",
    title: "Digitize Property Assets",
    text: "Convert physical property deeds into on-chain digital tokens backed by the DLD framework.",
  },
  {
    icon: "♙",
    title: "Enable Fractional Ownership",
    text: "Open your project to thousands of retail and qualified investors, not just a handful of buyers.",
  },
  {
    icon: "$",
    title: "Streamline Project Funding",
    text: "Raise capital faster through token offerings instead of slow traditional financing channels.",
  },
  {
    icon: "▣",
    title: "Secure On-Chain Tracking",
    text: "Every investment activity is immutably recorded on-chain, providing full auditability for all parties.",
  },
];const ledgerItems = [
  {
    code: "DLD",
    title: "Title Deed Registration",
    text: "Dubai Land Department · Block #8823D4",
    status: "VERIFIED",
  },
  {
    code: "TOK",
    title: "Token Issuance · The Crown Residences",
    text: "1,200,000 REX Tokens Minted",
    status: "LIVE",
  },
  {
    code: "INV",
    title: "Investor Distribution",
    text: "4,812 Token Holders · 78% Allocated",
    status: "SYNCING",
  },
  {
    code: "RNT",
    title: "Rental Income Distribution",
    text: "AED 48,300 distributed · May 2025",
    status: "SETTLED",
  },
  {
    code: "MKT",
    title: "Secondary Market Activity",
    text: "231 trades this month · Vol: AED 1.2M",
    status: "ACTIVE",
  },
];

const marketFeatures = [
  {
    number: "01",
    title: "Compliant Trading Infrastructure",
    text: "All secondary trades are executed within REX's regulated framework — full KYC, AML, and regulatory oversight on every transaction.",
  },
  {
    number: "02",
    title: "Efficient Price Discovery",
    text: "Live market data and transparent order books ensure fair pricing for both buyers and sellers at all times.",
  },
  {
    number: "03",
    title: "Global Investor Access",
    text: "International investors can participate in Dubai's real estate market through secondary token purchases — no property visit required.",
  },
];

const marketTokens = [
  {
    name: "CRN · Crown Residences",
    location: "Downtown Dubai",
    price: "AED 1.08",
    change: "+2.4%",
    volume: "AED 284K",
  },
  {
    name: "PLM · Palm Serenity",
    location: "Palm Jumeirah",
    price: "AED 2.31",
    change: "-0.8%",
    volume: "AED 97K",
  },
  {
    name: "EMR · Emaar Beachfront",
    location: "JBR, Dubai",
    price: "AED 0.92",
    change: "+1.1%",
    volume: "AED 321K",
  },
  {
    name: "CRK · Creek Horizon",
    location: "Business Bay",
    price: "AED 1.54",
    change: "+3.7%",
    volume: "AED 178K",
  },
  {
    name: "MRN · Marina Heights",
    location: "Dubai Marina",
    price: "AED 1.19",
    change: "-0.3%",
    volume: "AED 63K",
  },
];