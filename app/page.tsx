'use client';

import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import InteractiveMap from '../components/InteractiveMap';

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(15,23,42,0.08),_transparent_30%),#f8fafc]">
      <Navbar />

      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="container grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 shadow-sm">
              Trusted national vehicle transport specialists
            </div>
            <div className="max-w-3xl space-y-6">
              <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Reliable Vehicle Shipping Across America
              </motion.h1>
              <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6 }} className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                Champion Shipping Logistics delivers premium auto transport with licensed carriers, door-to-door support, and real-time shipment tracking from coast to coast.
              </motion.p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <a href="/contact" className="inline-flex items-center justify-center rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-slate-800">
                Get a Quote
              </a>
              <a href="/tracking" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-7 py-4 text-sm font-semibold text-slate-900 transition hover:border-slate-300">
                Track Shipment
              </a>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { label: '98.7%', value: 'On-time delivery' },
                { label: '50+', value: 'States covered' },
                { label: '10k+', value: 'Cars shipped' },
                { label: '4.9/5', value: 'Customer rating' }
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-soft">
                  <p className="text-sm uppercase tracking-[0.32em] text-slate-500">{stat.label}</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-950">{stat.value}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-slate-950/95 p-8 text-white shadow-soft">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.28),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(96,165,250,0.24),_transparent_35%)]" />
            <div className="relative z-10 grid gap-6">
              <div className="space-y-3">
                <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Premium transportation</p>
                <h2 className="text-3xl font-semibold text-white sm:text-4xl">Nationwide vehicle logistics with white-glove care.</h2>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-300">Average transit time</p>
                    <p className="mt-2 text-2xl font-semibold">4-8 days</p>
                  </div>
                  <div className="rounded-3xl bg-slate-800/90 px-4 py-3 text-sm">Door delivery</div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">Licensed partners</p>
                  <p className="mt-2 text-xl font-semibold">FMCSA & DOT compliant</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="text-sm text-slate-300">Tracking access</p>
                  <p className="mt-2 text-xl font-semibold">Live status updates</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container mt-14 rounded-[2rem] border border-slate-200/70 bg-white p-8 shadow-soft sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_0.7fr] lg:items-end">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Why choose Champion</p>
            <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Nationwide logistics that makes shipping effortless.</h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Our modern process blends premium service, transparent pricing, and logistics expertise so your vehicle moves when and where you need it.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              'Nationwide coverage',
              'Licensed & insured',
              'Door-to-door delivery',
              'Real-time tracking',
              'Fast dispatch support',
              'Experienced drivers'
            ].map((item) => (
              <div key={item} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-soft">
                <p className="text-sm font-semibold text-slate-900">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <InteractiveMap />

      <section className="container mt-16 rounded-[2rem] border border-slate-200/75 bg-white p-8 shadow-soft sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.75fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Performance metrics</p>
            <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Trusted logistics results backed by clear data.</h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Every shipment is treated as a priority, and our operational metrics demonstrate why customers choose Champion for nationwide auto transport.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { label: 'Cars shipped', value: '12,400+' },
              { label: 'States covered', value: '50' },
              { label: 'Satisfaction rate', value: '99%' },
              { label: 'Years of experience', value: '14' }
            ].map((stat) => (
              <div key={stat.label} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-7 shadow-sm">
                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">{stat.label}</p>
                <p className="mt-4 text-4xl font-semibold text-slate-950">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mt-16 rounded-[2rem] border border-slate-200/70 bg-slate-950 px-8 py-12 text-white shadow-soft sm:px-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Customer reviews</p>
            <h2 className="text-3xl font-semibold sm:text-4xl">Real feedback from satisfied transport customers.</h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              Our clients praise the seamless booking, dependable carriers, and responsive support they experience with every shipment.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              { name: 'Marissa K.', city: 'Houston, TX', quote: 'Flawless service from pickup to delivery. The vehicle arrived on time and handling was excellent.', rating: 5 },
              { name: 'Daniel P.', city: 'Miami, FL', quote: 'Best nationwide transport team we have used. Great communication and premium care.', rating: 5 }
            ].map((review) => (
              <motion.div key={review.name} whileHover={{ y: -4 }} className="rounded-[2rem] border border-white/10 bg-slate-900/90 p-8 shadow-soft">
                <div className="flex items-center gap-3 text-sm text-slate-400">
                  <span className="rounded-full bg-blue-500/15 px-3 py-1">Verified</span>
                  <span>{review.city}</span>
                </div>
                <p className="mt-6 text-lg leading-8 text-white">“{review.quote}”</p>
                <div className="mt-6 flex items-center gap-3 text-sm text-slate-300">
                  <p className="font-semibold text-white">{review.name}</p>
                  <div className="flex items-center gap-1">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="container mt-16 rounded-[2rem] border border-slate-200/75 bg-white p-8 shadow-soft sm:p-12">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.8fr] lg:items-center">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Quick quote</p>
            <h2 className="text-3xl font-semibold text-slate-950 sm:text-4xl">Request your shipment estimate in seconds.</h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Our quote request form is designed to capture essential shipment details fast so our logistics team can provide an accurate estimate immediately.
            </p>
          </div>

          <form className="grid gap-4 rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm sm:grid-cols-2">
            {[
              { label: 'Pickup location', type: 'text', name: 'pickup' },
              { label: 'Delivery location', type: 'text', name: 'delivery' },
              { label: 'Vehicle type', type: 'text', name: 'vehicle' },
              { label: 'Customer name', type: 'text', name: 'name' },
              { label: 'Phone number', type: 'tel', name: 'phone' },
              { label: 'Email', type: 'email', name: 'email' }
            ].map((field) => (
              <label key={field.name} className="flex flex-col gap-3 text-sm text-slate-700">
                <span className="font-medium">{field.label}</span>
                <input
                  type={field.type}
                  name={field.name}
                  placeholder={field.label}
                  className="rounded-3xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
            ))}
            <button type="submit" className="sm:col-span-2 rounded-full bg-blue-600 px-6 py-4 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500">
              Request Quote Now
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
