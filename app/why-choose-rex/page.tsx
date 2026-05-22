export default function InvestorPortal() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-24 text-[#07365c]">
      {/* TRUST SECTION */}
      <section className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2 lg:items-center">
        <div>
          <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
            <span className="h-px w-8 bg-[#e8a746]"></span>
            Why Choose REX
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
            Built on Trust, Backed by Law
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-slate-600 md:text-lg md:leading-8">
            The first tokenized real estate platform in the UAE combining
            blockchain technology with full regulatory compliance.
          </p>

          <div className="mt-10 space-y-8">
            {trustItems.map((item) => (
              <div key={item.title} className="flex gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#fff3df] text-xl text-[#e8a746]">
                  {item.icon}
                </div>

                <div>
                  <h3 className="font-black">{item.title}</h3>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[32px] bg-[#07365c] p-6 text-white md:p-10">
          <div className="className=flex min-h-[320px] flex-col justify-end rounded-[24px] bg-[#0d4a73] p-6 md:min-h-[420px] md:p-8">
            <div className="mb-5 inline-flex w-fit rounded-full border border-[#e8a746] px-4 py-2 text-xs font-bold text-[#e8a746]">
              VARA Licensed · Dubai, UAE
            </div>

            <h2 className="text-4xl font-black">
              Regulated.
              <br />
              Transparent. Yours.
            </h2>

            <p className="mt-5 leading-7 text-slate-300">
              REX is the only tokenized real estate platform in the UAE with
              direct Dubai Land Department coordination and full VARA oversight.
            </p>
          </div>
        </div>
      </section>

      {/* LOGIN SECTION */}
      <section className="mx-auto mt-24 grid max-w-6xl gap-10 lg:mt-32 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div className="rounded-[32px] bg-[#07365c] p-10 text-white">
          <h2 className="text-6xl font-black">REX</h2>

          <div className="mt-6 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
            <span className="h-px w-8 bg-[#e8a746]"></span>
            Investor Portal
          </div>

          <h3 className="mt-6 text-4xl font-black leading-tight md:text-5xl">
            Your Wealth.
            <br />
            <span className="text-[#e8a746]">Your Platform.</span>
          </h3>

          <p className="mt-6 max-w-md leading-8 text-slate-300">
            Access your personalized investment dashboard, track real-time
            yields, and discover new opportunities — all in one place.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-slate-200">
            <li>✓ Real-time portfolio tracking and yield analytics</li>
            <li>✓ Automated monthly income distributions</li>
            <li>✓ Secondary market token trading</li>
            <li>✓ KYC-verified and VARA-compliant account</li>
            <li>✓ Downloadable tax and income reports</li>
          </ul>
        </div>

        <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm md:p-10">
          <div className="text-center">
            <h2 className="text-4xl font-black text-[#07365c] md:text-5xl">REX</h2>

            <h3 className="mt-6 text-2xl font-black md:text-3xl">
              Investor Login
            </h3>

            <p className="mt-2 text-slate-500">
              Access your REX investment account
            </p>
          </div>

          <div className="mt-10 space-y-5">
            <div>
              <label className="text-sm font-bold">
                Email Address
              </label>

              <input
                type="email"
                placeholder="you@example.com"
                className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3"
              />
            </div>

            <div>
              <label className="text-sm font-bold">
                Password
              </label>

              <input
                type="password"
                placeholder="••••••••"
                className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#" className="font-bold text-[#07365c]">
                Forgot password?
              </a>
            </div>

            <button className="w-full rounded-md bg-[#07365c] px-6 py-4 font-bold text-white">
              Log In to Dashboard
            </button>

            <div className="flex items-center gap-4 py-3">
              <div className="h-px flex-1 bg-slate-200"></div>
              <span className="text-sm text-slate-400">or</span>
              <div className="h-px flex-1 bg-slate-200"></div>
            </div>

            <p className="text-center text-sm text-slate-500">
              New to REX?{" "}
              <a href="#" className="font-bold text-[#07365c]">
                Create your investor account →
              </a>
            </p>

            <div className="rounded-xl bg-slate-100 px-4 py-4 text-center text-sm text-slate-500">
              🔒 Regulated by VARA · Secured with end-to-end encryption
            </div>
          </div>
        </div>
      </section>
    <div className="mt-24 text-center">
  <a
    href="/"
    className="inline-block rounded-md border border-[#07365c] px-8 py-4 font-bold text-[#07365c]"
  >
    ← Back to Home
  </a>
</div>
    </main>
  );
}

const trustItems = [
  {
    icon: "▣",
    title: "VARA Regulated",
    text: "Fully licensed under the Virtual Assets Regulatory Authority in Dubai — your investment is protected by law.",
  },
  {
    icon: "▭",
    title: "DLD Title Deed Backed",
    text: "Every REX token is backed by a real Dubai Land Department-registered title deed.",
  },
  {
    icon: "◷",
    title: "Monthly Rental Income",
    text: "Receive your share of rental income every month, automatically distributed to your REX wallet.",
  },
  {
    icon: "⌁",
    title: "Secondary Market Trading",
    text: "Trade your tokens on REX’s secondary market anytime. Your investment remains liquid.",
  },
];