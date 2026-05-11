'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { stateServices } from '../lib/state-data';

export default function StateAccordion() {
  const [query, setQuery] = useState('');
  const [openState, setOpenState] = useState('CA');

  const filteredStates = useMemo(() => {
    return stateServices.filter((entry) => entry.name.toLowerCase().includes(query.toLowerCase()) || entry.id.toLowerCase().includes(query.toLowerCase()));
  }, [query]);

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Service finder</p>
          <h2 className="mt-3 text-3xl font-semibold text-slate-950">Browse state service points</h2>
        </div>
        <label className="w-full sm:w-auto">
          <span className="sr-only">Search states</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search states or abbreviations"
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-[360px]"
          />
        </label>
      </div>

      <div className="grid gap-6">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {filteredStates.map((item) => {
            const isActive = item.id === openState;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setOpenState(item.id)}
                className={`rounded-3xl border px-4 py-4 text-left transition ${
                  isActive ? 'border-blue-600 bg-blue-50 text-slate-950 shadow-soft' : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm uppercase tracking-[0.3em] text-slate-500">{item.id}</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-600">{item.coverage}</span>
                </div>
                <p className="mt-3 text-lg font-semibold text-slate-900">{item.name}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.city} · {item.phone}</p>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {filteredStates.map((item) => {
            if (item.id !== openState) return null;
            return (
              <motion.div key={item.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="rounded-[2rem] border border-blue-200/80 bg-blue-50 p-8 shadow-soft">
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <p className="text-sm uppercase tracking-[0.35em] text-blue-700">{item.name}</p>
                    <h3 className="mt-3 text-3xl font-semibold text-slate-950">{item.city} logistics terminal</h3>
                    <p className="mt-4 max-w-xl text-base leading-8 text-slate-700">
                      Full-service shipping support for vehicles of all classes, with direct carrier connections and premium monitoring across the entire delivery path.
                    </p>
                  </div>
                  <div className="rounded-[1.5rem] bg-white p-6 shadow-sm">
                    <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Service details</p>
                    <div className="mt-5 space-y-4 text-sm text-slate-700">
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">Address</p>
                        <p className="mt-2">{item.address}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">Phone</p>
                        <p className="mt-2">{item.phone}</p>
                      </div>
                      <div className="rounded-3xl bg-slate-50 p-4">
                        <p className="font-semibold text-slate-900">Availability</p>
                        <p className="mt-2">{item.availability}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </section>
  );
}
