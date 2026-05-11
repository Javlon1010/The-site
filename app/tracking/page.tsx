import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const statuses = [
  { label: 'Pickup scheduled', detail: 'Your vehicle is scheduled for local carrier pickup.' },
  { label: 'In transit', detail: 'The load is on the road with real-time monitoring.' },
  { label: 'Customs clearance', detail: 'Inspection reviewed and route is confirmed.' },
  { label: 'Final delivery', detail: 'Final mile transport is being prepared.' }
];

export default function TrackingPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <div className="space-y-4 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Tracking</p>
            <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Track your vehicle shipment status instantly.</h1>
            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600">
              Enter your shipment reference to see progress updates, delivery forecasts, and the exact status of your vehicle in transit.
            </p>
          </div>
          <form className="mt-10 flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              placeholder="Enter shipment ID"
              className="min-w-0 flex-1 rounded-full border border-slate-200 bg-slate-50 px-6 py-4 text-sm text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <button type="submit" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-4 text-sm font-semibold text-white transition hover:bg-blue-500">
              Check Status
            </button>
          </form>
        </div>

        <section className="mt-16 grid gap-10 xl:grid-cols-[0.9fr_0.85fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <h2 className="text-3xl font-semibold text-slate-950">Shipment progress</h2>
            <div className="mt-8 space-y-6">
              {statuses.map((status, index) => (
                <div key={status.label} className="rounded-[1.8rem] border border-slate-200 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Step {index + 1}</p>
                      <p className="mt-2 text-xl font-semibold text-slate-950">{status.label}</p>
                    </div>
                    <div className="h-4 w-4 rounded-full bg-blue-600" />
                  </div>
                  <p className="mt-4 text-slate-600 leading-7">{status.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-blue-950 p-8 text-white shadow-soft sm:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-300">Delivery progress</p>
            <div className="mt-8 space-y-6">
              <div className="space-y-4 rounded-[1.8rem] bg-blue-900/80 p-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-lg font-semibold">Route status</p>
                  <span className="rounded-full bg-blue-500 px-4 py-1 text-sm font-semibold text-white">On schedule</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full w-[75%] rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" />
                </div>
                <p className="text-sm text-blue-200">75% complete · final delivery expected within 2 days</p>
              </div>
              <div className="rounded-[1.8rem] bg-blue-900/80 p-6">
                <h3 className="text-lg font-semibold">Recent updates</h3>
                <ul className="mt-4 space-y-3 text-sm text-blue-200">
                  <li>• Vehicle loaded and departed from Kansas City terminal</li>
                  <li>• Guarded transfer completed in Nashville</li>
                  <li>• ETA refined based on live traffic and weather data</li>
                </ul>
              </div>
              <div className="rounded-[1.8rem] bg-blue-900/80 p-6">
                <h3 className="text-lg font-semibold">Next milestone</h3>
                <p className="mt-3 text-sm leading-7 text-blue-200">Scheduled final mile pickup at the local delivery terminal and customer confirmation within 12 hours.</p>
              </div>
            </div>
          </div>
        </section>
      </section>
      <Footer />
    </main>
  );
}
