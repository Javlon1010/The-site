import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
          <h1 className="text-4xl font-semibold text-slate-950">Privacy Policy</h1>
          <p className="mt-6 text-base leading-8 text-slate-600">
            Champion Shipping Logistics LLC respects your privacy and is committed to protecting your personal information. We collect and use data only to provide quotes, shipment updates, and customer service support.
          </p>
          <div className="mt-10 space-y-6 text-slate-600">
            <p>We do not sell your information to third parties. We protect the data you share with industry-standard security measures and only retain it as needed for service delivery.</p>
            <p>For questions about privacy or data handling, contact hello@championshipping.com.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
