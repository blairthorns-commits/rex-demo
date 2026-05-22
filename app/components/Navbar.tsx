"use client";

import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-slate-800 bg-white px-6 py-5 text-[#071b31]">
      <div className="flex items-center justify-between">
        <a href="/">
          <Image src="/logo.png" alt="REX Logo" width={140} height={40} />
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-md border border-slate-300 px-4 py-2 font-bold md:hidden"
        >
          ☰
        </button>

        <div className="hidden items-center gap-6 text-sm font-bold md:flex">
          <a href="/">Home</a>
          <a href="/why-choose-rex">Why REX</a>
          <a href="/how-it-works">How It Works</a>
          <a href="/available-properties">Properties</a>
          <a href="/tokenization">Tokenization</a>
          <a href="/developers">Developers</a>
        </div>

        <div className="hidden gap-3 md:flex">
          <a href="/login" className="rounded-md border border-[#e8a746] px-5 py-3 font-bold text-[#e8a746]">
            Login
          </a>
          <a href="/signup" className="rounded-md bg-[#e8a746] px-5 py-3 font-bold text-black">
            Sign Up
          </a>
        </div>
      </div>

      {open && (
        <div className="mt-6 flex flex-col gap-4 border-t border-slate-200 pt-6 font-bold md:hidden">
          <a href="/">Home</a>
          <a href="/why-choose-rex">Why REX</a>
          <a href="/how-it-works">How It Works</a>
          <a href="/available-properties">Properties</a>
          <a href="/tokenization">Tokenization</a>
          <a href="/developers">Developers</a>

          <div className="mt-4 flex flex-col gap-3">
            <a href="/login" className="rounded-md border border-[#e8a746] px-5 py-3 text-center font-bold text-[#e8a746]">
              Login
            </a>
            <a href="/signup" className="rounded-md bg-[#e8a746] px-5 py-3 text-center font-bold text-black">
              Sign Up
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}