'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/tracking', label: 'Tracking' }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/95 backdrop-blur-xl">
      <div className="container flex items-center justify-between py-4 md:py-5">
        <Link href="/" className="group flex items-center gap-3 text-slate-900">
          <div className="flex h-11 w-11 items-center justify-center rounded-3xl bg-slate-900 text-white shadow-soft">
            CS
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Champion</p>
            <p className="text-lg font-semibold">Shipping Logistics</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-700 transition hover:text-slate-900">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 md:inline-flex">
            Get a Quote
          </Link>
          <button
            aria-label="Toggle menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-sm md:hidden"
            onClick={() => setOpen(!open)}
          >
            <span className="text-2xl">{open ? '×' : '☰'}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-slate-200 bg-white md:hidden"
          >
            <div className="container flex flex-col gap-4 py-5">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href} className="text-base font-semibold text-slate-700 transition hover:text-slate-900" onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/contact" className="rounded-2xl bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-700" onClick={() => setOpen(false)}>
                Start Shipping
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
