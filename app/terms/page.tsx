import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <h1 className="text-4xl font-semibold text-slate-950">Terms & Conditions</h1>
          <p className="mt-6 text-base leading-8 text-slate-600">
            These terms govern the use of Champion Shipping Logistics LLC services and website. By requesting a quote or using our services, you agree to our logistics processes, billing practices, and service terms.
          </p>
          <div className="mt-10 space-y-6 text-slate-600">
            <p>All quotes are estimates and subject to final route confirmation. Shipping timelines depend on carrier availability, weather conditions, and route-specific factors.</p>
            <p>For full terms and service details, please contact hello@championshipping.com.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
