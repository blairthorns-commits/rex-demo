export default function Dashboard() {
  return (
    <main className="min-h-screen bg-slate-100 px-6 py-16 text-[#07365c] md:py-24">
      <section className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#e8a746]">
              Investor Dashboard
            </p>
            <h1 className="mt-3 text-3xl font-black md:text-5xl">
              Welcome back, Danni
            </h1>
            <p className="mt-3 text-slate-600">
              Track your REX property tokens, income, and portfolio performance.
            </p>
          </div>

          <button className="rounded-md bg-[#e8a746] px-6 py-4 font-bold text-black">
            Invest More →
          </button>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <p className="text-sm text-slate-500">{stat.label}</p>
              <h2 className="mt-3 text-3xl font-black">{stat.value}</h2>
              <p className="mt-2 text-sm text-emerald-600">{stat.change}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">
            <h2 className="text-2xl font-black">Property Holdings</h2>

            <div className="mt-6 space-y-5">
              {holdings.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200 p-5"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-black">{item.name}</h3>
                      <p className="text-sm text-slate-500">{item.location}</p>
                    </div>

                    <p className="font-black text-[#e8a746]">{item.value}</p>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-3">
                    <p className="text-sm text-slate-500">
                      Tokens: <strong className="text-[#07365c]">{item.tokens}</strong>
                    </p>
                    <p className="text-sm text-slate-500">
                      Yield: <strong className="text-[#07365c]">{item.yield}</strong>
                    </p>
                    <p className="text-sm text-slate-500">
                      Income: <strong className="text-[#07365c]">{item.income}</strong>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#07365c] p-6 text-white shadow-sm">
            <h2 className="text-2xl font-black">Recent Activity</h2>

            <div className="mt-6 space-y-5">
              {activity.map((item) => (
                <div key={item.title} className="border-b border-white/10 pb-4">
                  <p className="font-bold">{item.title}</p>
                  <p className="mt-1 text-sm text-slate-300">{item.date}</p>
                  <p className="mt-2 text-sm font-bold text-[#e8a746]">
                    {item.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

const stats = [
  {
    label: "Portfolio Value",
    value: "AED 84,500",
    change: "+8.4% this year",
  },
  {
    label: "Tokens Owned",
    value: "12,840",
    change: "+420 this month",
  },
  {
    label: "Monthly Income",
    value: "AED 1,240",
    change: "+AED 180 vs last month",
  },
  {
    label: "Properties",
    value: "3",
    change: "Across Dubai",
  },
];

const holdings = [
  {
    name: "The Crown Residences",
    location: "Downtown Dubai",
    value: "AED 42,000",
    tokens: "6,200",
    yield: "9.2%",
    income: "AED 620/mo",
  },
  {
    name: "Palm Serenity Villa",
    location: "Palm Jumeirah",
    value: "AED 28,500",
    tokens: "4,100",
    yield: "7.8%",
    income: "AED 410/mo",
  },
  {
    name: "Emaar Beachfront Units",
    location: "Emaar Beachfront",
    value: "AED 14,000",
    tokens: "2,540",
    yield: "8.6%",
    income: "AED 210/mo",
  },
];

const activity = [
  {
    title: "Rental Income Received",
    date: "May 2026",
    amount: "+AED 1,240",
  },
  {
    title: "Tokens Purchased",
    date: "18 May 2026",
    amount: "AED 5,000",
  },
  {
    title: "Portfolio Revalued",
    date: "12 May 2026",
    amount: "+3.2%",
  },
];