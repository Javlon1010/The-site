import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import StateAccordion from '../../components/StateAccordion';

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <div className="space-y-4 text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Services</p>
            <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Comprehensive state-by-state vehicle shipping solutions</h1>
            <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600">
              Explore our nationwide service network, see regional terminals, and find your local shipping support with fast access to city-level logistics teams.
            </p>
          </div>
        </div>

        <StateAccordion />
      </section>
      <Footer />
    </main>
  );
}
