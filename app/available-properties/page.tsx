export default function AvailableProperties() {
  return (
    <main className="min-h-screen bg-slate-50 px-6 py-16 text-[#07365c] md:py-24">
      <section className="mx-auto max-w-7xl">
        <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-[#e8a746]">
          <span className="h-px w-8 bg-[#e8a746]"></span>
          Available Properties
        </div>

        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <h1 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
            Handpicked Opportunities
          </h1>

          <div className="flex flex-wrap gap-3">
            {["All", "Apartments", "Villas", "Commercial", "Communities"].map(
              (item) => (
                <button
                  key={item}
                  className={`rounded-full border px-5 py-3 text-sm font-bold ${
                    item === "All"
                      ? "bg-[#07365c] text-white"
                      : "border-slate-300 bg-white text-slate-600"
                  }`}
                >
                  {item}
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {properties.map((property) => (
            <div
              key={property.title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div
                className={`flex h-44 items-center justify-center sm:h-52 ${property.bg}`}
              >
                <div className="text-6xl opacity-40 sm:text-7xl">🏢</div>
              </div>

              <div className="p-5 sm:p-6">
                <p className="text-xs font-black uppercase tracking-widest text-[#e8a746]">
                  {property.type}
                </p>

                <h3 className="mt-2 text-lg font-black sm:text-xl">
                  {property.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  📍 {property.location}
                </p>

                <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-slate-50 p-4">
                  <div>
                    <p className="text-base font-black sm:text-lg">
                      {property.yield}
                    </p>
                    <p className="text-[10px] uppercase text-slate-500 sm:text-xs">
                      Yield
                    </p>
                  </div>

                  <div>
                    <p className="text-base font-black sm:text-lg">
                      {property.value}
                    </p>
                    <p className="text-[10px] uppercase text-slate-500 sm:text-xs">
                      Value
                    </p>
                  </div>

                  <div>
                    <p className="text-base font-black sm:text-lg">
                      {property.hold}
                    </p>
                    <p className="text-[10px] uppercase text-slate-500 sm:text-xs">
                      Hold
                    </p>
                  </div>
                </div>

                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="text-slate-500">Funding Progress</span>
                    <strong>{property.progress}%</strong>
                  </div>

                  <div className="h-2 rounded-full bg-slate-200">
                    <div
                      className="h-2 rounded-full bg-[#e8a746]"
                      style={{ width: `${property.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-500">
                    From{" "}
                    <strong className="text-[#07365c]">
                      {property.minimum}
                    </strong>
                  </p>

                  <button className="rounded-md bg-[#07365c] px-5 py-3 text-sm font-bold text-white">
                    Invest Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}const properties = [
  {
    type: "Residential Tower",
    title: "The Crown Residences",
    location: "Downtown Dubai",
    yield: "9.2%",
    value: "AED 1.2M",
    hold: "2 yrs",
    progress: 78,
    minimum: "AED 2,500",
    bg: "bg-[#174b70]",
  },
  {
    type: "Private Villa",
    title: "Palm Serenity Villa",
    location: "Palm Jumeirah, Dubai",
    yield: "7.8%",
    value: "AED 3.5M",
    hold: "3 yrs",
    progress: 45,
    minimum: "AED 5,000",
    bg: "bg-[#183d24]",
  },
  {
    type: "Master Community",
    title: "Emaar Beachfront Units",
    location: "Emaar Beachfront, Dubai",
    yield: "8.6%",
    value: "AED 800K",
    hold: "1.5 yr",
    progress: 91,
    minimum: "AED 500",
    bg: "bg-[#2b173d]",
  },
];