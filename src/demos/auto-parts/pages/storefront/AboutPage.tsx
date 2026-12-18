import { motion } from 'framer-motion';
import { Award, Users, Truck, ShieldCheck } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-navy-900 to-navy-800 text-white">
        <div className="container-app py-16 md:py-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl">
            <span className="text-accent-400 text-xs font-semibold uppercase tracking-wider">About Us</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold mt-2 mb-4">
              Your Trusted Source for Quality Auto Parts
            </h1>
            <p className="text-navy-300 text-lg leading-relaxed">
              AutoParts Pro is a demo e-commerce platform showcasing a premium automotive spare parts shopping experience. All data is fictional and for demonstration purposes only.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-navy-100">
        <div className="container-app py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '25+', label: 'Demo Products' },
              { value: '6', label: 'Categories' },
              { value: '16+', label: 'Fictional Brands' },
              { value: '100%', label: 'Demo Data' },
            ].map((s) => (
              <motion.div key={s.label} {...fadeUp}>
                <p className="font-display text-3xl font-bold text-accent-600">{s.value}</p>
                <p className="text-sm text-navy-500 mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="bg-navy-50">
        <div className="container-app py-14">
          <motion.div {...fadeUp} className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy-900 mb-4">
              What This Demo Showcases
            </h2>
            <p className="text-navy-600 leading-relaxed">
              This is a fully interactive demonstration of a premium automotive e-commerce experience built by Sam Tech Builds. It features a complete customer shopping journey from browsing to checkout, plus a comprehensive admin dashboard for managing products, orders, and analytics.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: Award, title: 'Premium UI/UX', desc: 'Polished, responsive design built with modern frameworks and best practices.' },
              { icon: Users, title: 'Full Shopping Journey', desc: 'Browse, search, filter, add to cart, checkout, and track orders — all interactive.' },
              { icon: Truck, title: 'Order Management', desc: 'Complete admin dashboard with product CRUD, order management, and customer overview.' },
              { icon: ShieldCheck, title: 'No Backend Needed', desc: 'Runs entirely in the browser with LocalStorage persistence. No server required.' },
            ].map((item) => (
              <motion.div key={item.title} {...fadeUp} className="bg-white rounded-xl border border-navy-200 p-5">
                <div className="w-10 h-10 rounded-lg bg-accent-50 flex items-center justify-center mb-3">
                  <item.icon className="w-5 h-5 text-accent-600" />
                </div>
                <h3 className="font-semibold text-navy-900 mb-1.5">{item.title}</h3>
                <p className="text-sm text-navy-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="bg-white">
        <div className="container-app py-14 text-center max-w-2xl mx-auto">
          <h2 className="font-display text-xl font-bold text-navy-900 mb-3">Demo Disclaimer</h2>
          <p className="text-sm text-navy-500 leading-relaxed">
            AutoParts Pro is a fictional demo store. All products, customers, orders, reviews, and compatibility records are fictional demo data. Payments are simulated — no real money moves. No real transactions occur. This demo is built by Sam Tech Builds to showcase e-commerce development capabilities.
          </p>
        </div>
      </section>
    </>
  );
}
