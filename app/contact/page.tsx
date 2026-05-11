import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import FAQAccordion from '../../components/FAQAccordion';

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <Navbar />
      <section className="container py-20">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_0.8fr] lg:items-center">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <p className="text-sm uppercase tracking-[0.35em] text-blue-700">Get in touch</p>
            <h1 className="mt-4 text-4xl font-semibold text-slate-950 sm:text-5xl">Contact Champion Shipping Logistics</h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
              Ready to move your vehicle? Our team is available around the clock to answer questions, schedule pick-up, and give you a fast quote.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Office location</p>
                <p className="mt-3 text-lg font-semibold text-slate-950">Orlando, FL</p>
                <p className="mt-2 text-slate-600">1234 Champion Way, Suite 210</p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Hours</p>
                <p className="mt-3 text-lg font-semibold text-slate-950">24/7 Support</p>
                <p className="mt-2 text-slate-600">Phone and emergency dispatch available anytime.</p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-soft">
              <h2 className="text-xl font-semibold text-slate-950">Need a fast answer?</h2>
              <p className="mt-3 text-slate-600 leading-7">Reach our logistics specialists via phone, email, or our live chat placeholder for immediate support.</p>
              <div className="mt-6 space-y-4 text-sm text-slate-700">
                <p><span className="font-semibold">Phone:</span> (855) 247-6246</p>
                <p><span className="font-semibold">Email:</span> hello@championshipping.com</p>
                <p><span className="font-semibold">Emergency:</span> (855) 247-6246 ext. 1</p>
              </div>
            </div>
            <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-slate-300">Live chat</p>
              <h2 className="mt-4 text-xl font-semibold">Instant support coming soon</h2>
              <p className="mt-4 text-slate-300 leading-7">A modern live chat widget placeholder keeps the design ready for future integration with a premium customer support channel.</p>
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_0.95fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <h2 className="text-3xl font-semibold text-slate-950">Send us a message</h2>
            <form className="mt-8 grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-3 text-sm text-slate-700">
                  <span>Name</span>
                  <input className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Your full name" />
                </label>
                <label className="flex flex-col gap-3 text-sm text-slate-700">
                  <span>Email</span>
                  <input type="email" className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="you@example.com" />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-3 text-sm text-slate-700">
                  <span>Phone</span>
                  <input type="tel" className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="(555) 123-4567" />
                </label>
                <label className="flex flex-col gap-3 text-sm text-slate-700">
                  <span>Subject</span>
                  <input className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Shipping inquiry" />
                </label>
              </div>
              <label className="flex flex-col gap-3 text-sm text-slate-700">
                <span>Message</span>
                <textarea rows={5} className="rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Tell us about your shipment." />
              </label>
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-4 text-sm font-semibold text-white transition hover:bg-blue-500">
                Submit Inquiry
              </button>
            </form>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <h2 className="text-3xl font-semibold text-slate-950">Office & map</h2>
            <p className="mt-4 text-slate-600 leading-7">Visit our headquarters or use the embedded map to see our central service hub in Orlando, FL.</p>
            <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-slate-200 bg-slate-950 text-white shadow-soft">
              <iframe
                title="Champion Logistics Orlando"
                className="h-72 w-full border-0"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3549.5487318602142!2d-81.47898848499291!3d28.53833578238008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x88e77a207e07c53d%3A0x5cd6162c3e2c7b7e!2sOrlando%2C%20FL%2C%20USA!5e0!3m2!1sen!2sus!4v1710000000000"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[0.95fr_0.65fr] lg:items-start">
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft sm:p-12">
            <h2 className="text-3xl font-semibold text-slate-950">Emergency support</h2>
            <p className="mt-4 text-slate-600 leading-8">For urgent shipping issues, our emergency response team is available 24/7 to keep your vehicle delivery on track.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.8rem] bg-blue-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-blue-700">Immediate call</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">(855) 247-6246 ext. 1</p>
              </div>
              <div className="rounded-[1.8rem] bg-slate-50 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Email support</p>
                <p className="mt-3 text-xl font-semibold text-slate-950">support@championshipping.com</p>
              </div>
            </div>
          </div>

          <FAQAccordion />
        </div>
      </section>
      <Footer />
    </main>
  );
}
