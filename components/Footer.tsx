'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const links = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'Tracking', href: '/tracking' }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/95 py-12">
      <div className="container grid gap-10 md:grid-cols-3">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Champion Shipping Logistics</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
            Premium vehicle transport services across the United States with licensed, insured delivery and dedicated support for every shipment.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-sm text-slate-700">
            <span className="rounded-2xl bg-slate-100 px-4 py-2">24/7 Support</span>
            <span className="rounded-2xl bg-slate-100 px-4 py-2">Door-to-door</span>
            <span className="rounded-2xl bg-slate-100 px-4 py-2">Fast Dispatch</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-900">Quick links</h3>
          <div className="mt-6 grid gap-3 text-sm text-slate-600 sm:grid-cols-2">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-slate-900">
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-900">Contact</h3>
          <div className="mt-6 space-y-4 text-sm text-slate-600">
            <p>1234 Champion Way, Suite 210</p>
            <p>Orlando, FL 32801</p>
            <p>Phone: (855) 247-6246</p>
            <p>Email: hello@championshipping.com</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-slate-600">
            <span className="rounded-2xl bg-slate-100 px-4 py-2">Facebook</span>
            <span className="rounded-2xl bg-slate-100 px-4 py-2">LinkedIn</span>
            <span className="rounded-2xl bg-slate-100 px-4 py-2">Instagram</span>
          </div>
        </motion.div>
      </div>

      <div className="container mt-10 border-t border-slate-200 pt-6 text-center text-sm text-slate-500">
        <p>© 2026 Champion Shipping Logistics LLC. All rights reserved. <span className="mx-1">•</span> <Link href="/privacy" className="hover:text-slate-900">Privacy Policy</Link> <span className="mx-1">•</span> <Link href="/terms" className="hover:text-slate-900">Terms & Conditions</Link></p>
      </div>
    </footer>
  );
}
