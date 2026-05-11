'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { stateServices, StateService } from '../lib/state-data';

const regions = [
  'AK','HI','WA','OR','CA','NV','ID','MT','WY','UT','AZ','CO','NM','ND','SD','NE','KS','OK','TX','MN','IA','MO','AR','LA','WI','IL','TN','MS','MI','IN','OH','KY','WV','VA','NC','SC','GA','FL','ME','NH','VT','MA','RI','CT','NY','PA','NJ','DE','MD','AL'
];

export default function InteractiveMap() {
  const [activeState, setActiveState] = useState<StateService>(stateServices[0]);

  const selectedState = useMemo(
    () => stateServices.find((state) => state.id === activeState.id) ?? stateServices[0],
    [activeState]
  );

  return (
    <section className="container mt-16">
      <div className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-soft backdrop-blur-xl md:p-10">
        <div className="mb-8 flex flex-col gap-4 text-center">
          <p className="text-sm uppercase tracking-[0.35em] text-slate-500">Interactive Service Map</p>
          <h2 className="text-3xl font-semibold text-slate-900 sm:text-4xl">Click any state for local service details</h2>
          <p className="mx-auto max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Our nationwide logistics network means every state is supported by a regional coordinator, carrier team, and local terminal access.
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[2fr_1.2fr]">
          <div className="rounded-[2rem] border border-slate-200/70 bg-slate-950/5 p-4 shadow-innerGlass">
            <div className="grid gap-2 sm:grid-cols-8">
              {regions.map((code) => {
                const isActive = code === selectedState.id;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setActiveState(stateServices.find((item) => item.id === code) ?? stateServices[0])}
                    className={`group rounded-2xl border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                      isActive ? 'border-blue-600 bg-blue-600 text-white shadow-soft' : 'border-slate-200 bg-white/90 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            key={selectedState.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-[2rem] border border-slate-200/90 bg-white p-6 shadow-soft"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.32em] text-slate-500">Selected State</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-900">{selectedState.name}</h3>
              </div>
              <span className="rounded-2xl bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700">{selectedState.coverage}</span>
            </div>
            <div className="mt-6 space-y-5 text-sm text-slate-600">
              <div className="rounded-3xl bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Service Hub</p>
                <p className="mt-2 font-semibold text-slate-900">{selectedState.city}</p>
                <p>{selectedState.address}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Contact</p>
                  <p className="mt-2 font-semibold text-slate-900">{selectedState.phone}</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-4">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Availability</p>
                  <p className="mt-2 font-semibold text-slate-900">{selectedState.availability}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
