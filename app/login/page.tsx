export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071b31] px-4 py-12 sm:px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-10">
        <div className="text-center">
          <h1 className="text-4xl font-black text-[#07365c] sm:text-5xl">
            REX
          </h1>

          <p className="mt-4 text-sm text-slate-500 sm:text-base">
            Access your investor dashboard
          </p>
        </div>

        <div className="mt-8 space-y-5 sm:mt-10">
          <div>
            <label className="text-sm font-bold text-[#07365c]">
              Email Address
            </label>

            <input
              type="email"
              placeholder="you@example.com"
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-[#07365c]"
            />
          </div>

          <div>
            <label className="text-sm font-bold text-[#07365c]">
              Password
            </label>

            <input
              type="password"
              placeholder="••••••••"
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-[#07365c]"
            />
          </div>

          <a
  href="/dashboard"
  className="block w-full rounded-md bg-[#e8a746] px-6 py-4 text-center font-bold text-black"
>
  Log In
</a>

          <p className="text-center text-sm text-slate-500">
            New to REX?{" "}
            <a href="/signup" className="font-bold text-[#07365c]">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}