import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const team = [
  { name: 'Avery Thompson', role: 'CEO', detail: 'Oversees nationwide operations and premium service delivery.' },
  { name: 'Jordan Lee', role: 'Operations Director', detail: 'Manages carrier coordination and shipment planning.' },
  { name: 'Morgan Reid', role: 'Client Success Lead', detail: 'Ensures every transport plan meets customer expectations.' }
];

const certifications = ['FMCSA Registered', 'Commercial Liability Insurance', 'Carrier Safety Verified', 'ISO-inspired Quality Processes'];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.8fr] lg:items-end">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">About us</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Built to move vehicles with confidence and clarity.</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Champion Shipping Logistics was founded to simplify car transport for consumers, dealerships, and fleets with premium support, nationwide coverage, and total transparency from booking through delivery.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-soft sm:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Mission</p>
            <h2 className="mt-4 text-3xl font-semibold">Deliver peace of mind on every shipment.</h2>
            <p className="mt-4 text-base leading-8 text-slate-300">
              We focus on fast responses, licensed carriers, and premium customer experiences to make nationwide vehicle transport feel simple and professional.
            </p>
          </div>
        </div>

        <section className="mt-16 grid gap-10 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-slate-950">Our story</h3>
            <p className="mt-4 text-slate-600 leading-8">
              From our first coast-to-coast load to a growing fleet of trusted carriers, Champion has maintained a professional approach with lean operations and a focus on customer trust.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-slate-950">Why customers trust us</h3>
            <ul className="mt-4 space-y-3 text-slate-600">
              <li>Transparent quotes with no hidden fees</li>
              <li>Licensed carriers and insured transport</li>
              <li>Proactive delivery updates and support</li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft">
            <h3 className="text-xl font-semibold text-slate-950">Vision</h3>
            <p className="mt-4 text-slate-600 leading-8">
              To set the standard for modern vehicle logistics with an emphasis on convenience, quality, and responsive service across America.
            </p>
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-semibold text-slate-950">Meet the team</h2>
              <p className="mt-4 text-slate-600 leading-8">
                Our leadership blends logistics experience with customer-centric service design so every shipment receives professional care.
              </p>
            </div>
            <div className="space-y-4">
              {team.map((member) => (
                <div key={member.name} className="rounded-[1.8rem] border border-slate-200 bg-slate-50 p-6">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{member.role}</p>
                  <p className="mt-3 text-xl font-semibold text-slate-950">{member.name}</p>
                  <p className="mt-2 text-slate-600">{member.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-16 rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-soft sm:p-12">
          <div className="space-y-6">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-400">Certifications & licenses</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {certifications.map((item) => (
                <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="font-semibold text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </section>
      <Footer />
    </main>
  );
}
