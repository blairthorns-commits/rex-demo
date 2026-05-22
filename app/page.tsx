export default function Home() {
  return (
    <main className="min-h-screen bg-[#071b31] text-white">
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:py-28">
        <div className="max-w-4xl">
          <div className="inline-flex rounded-full border border-[#e8a746] px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#e8a746] sm:text-xs">
            VARA Regulated · UAE Based
          </div>

          <h1 className="mt-8 text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Welcome to REX.
            <br />
            <span className="text-[#e8a746]">Real estate investing</span>
            <br />
            made simple.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg md:text-xl">
            REX helps people invest in income-generating UAE real estate through
            secure, token-based ownership.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="/available-properties"
              className="rounded-md bg-[#e8a746] px-8 py-4 text-center font-bold text-black"
            >
              Start Investing →
            </a>

            <a
              href="/how-it-works"
              className="rounded-md border border-slate-500 px-8 py-4 text-center font-bold"
            >
              Learn How It Works
            </a>
          </div>
        </div>
      </section>

      <section
        id="about"
        className="border-t border-slate-700 px-6 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black md:text-4xl">What is REX?</h2>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300 md:text-lg">
            REX is a digital real estate investment platform designed to make
            property ownership more accessible, transparent, and easier to
            manage.
          </p>
        </div>
      </section>

      <section
        id="benefits"
        className="px-6 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black md:text-4xl">
            Why invest with REX?
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-700 bg-[#0d2744] p-6">
              <h3 className="text-xl font-black text-[#e8a746]">Accessible</h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                Start with lower investment amounts compared to traditional
                property ownership.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-[#0d2744] p-6">
              <h3 className="text-xl font-black text-[#e8a746]">
                Transparent
              </h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                View your investment, performance, and property details from one
                simple dashboard.
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-[#0d2744] p-6 sm:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-black text-[#e8a746]">
                Income-Focused
              </h3>
              <p className="mt-3 leading-relaxed text-slate-300">
                Invest in property opportunities designed around potential
                rental income and long-term value.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="how"
        className="border-t border-slate-700 px-6 py-14 md:px-10 md:py-20"
      >
        <div className="mx-auto max-w-7xl">
          <h2 className="text-3xl font-black md:text-4xl">How it works</h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-4xl font-black text-[#e8a746]">01</p>
              <h3 className="mt-3 text-xl font-bold">Create your account</h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                Sign up and complete your basic investor profile.
              </p>
            </div>

            <div>
              <p className="text-4xl font-black text-[#e8a746]">02</p>
              <h3 className="mt-3 text-xl font-bold">Choose a property</h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                Browse available real estate investment opportunities.
              </p>
            </div>

            <div className="sm:col-span-2 lg:col-span-1">
              <p className="text-4xl font-black text-[#e8a746]">03</p>
              <h3 className="mt-3 text-xl font-bold">Start investing</h3>
              <p className="mt-2 leading-relaxed text-slate-300">
                Invest securely and track your ownership from your dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

