'use client';

import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-4 py-3 bg-neutral-800 shadow">
      <Link href="/">
        <div className="flex items-center gap-0">
          <img
            src="/images/crowArt.png"
            alt="Crowd Logo"
            className="w-10 h-10 object-contain drop-shadow-lg filter invert"
          />
          <span className="font-bold text-xl font-medium text-white pt-1">D</span>
        </div>
      </Link>
      <div className="flex gap-4">
        <Link href="/login">
          <span className="bg-stone-50 text-black font-medium px-5 py-2 rounded-lg font-semibold hover:bg-stone-200 transition">
            Sign In
          </span>
        </Link>
        <Link href="/register">
          <span className="bg-stone-50 text-black font-medium px-5 py-2 rounded-lg font-semibold hover:bg-stone-200 transition">
            Sign Up
          </span>
        </Link>
      </div>
    </nav>
  );
}