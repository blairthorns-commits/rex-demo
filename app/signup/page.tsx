export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#071b31] px-4 py-12 sm:px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-10">
        <div className="text-center">
          <h1 className="text-4xl font-black text-[#07365c] sm:text-5xl">
            REX
          </h1>

          <p className="mt-4 text-sm text-slate-500 sm:text-base">
            Create your investor account
          </p>
        </div>

        <div className="mt-8 space-y-5 sm:mt-10">
          <div>
            <label className="text-sm font-bold text-[#07365c]">
              Full Name
            </label>
            <input
              type="text"
              placeholder="Your full name"
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-[#07365c]"
            />
          </div>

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
              placeholder="Create a password"
              className="mt-2 w-full rounded-md border border-slate-300 px-4 py-3 text-[#07365c]"
            />
          </div>

          <button className="w-full rounded-md bg-[#e8a746] px-6 py-4 font-bold text-black">
            Create Account
          </button>

          <p className="text-center text-sm text-slate-500">
            Already have an account?{" "}
            <a href="/login" className="font-bold text-[#07365c]">
              Log in
            </a>
          </p>
        </div>
      </div>
    </main>
  );
}
