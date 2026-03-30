import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle2, Star, ArrowRight, MessageCircle, ShieldCheck, Sparkles, Clock } from 'lucide-react';

export default function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center bg-brand-pink overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://picsum.photos/seed/skincare/1920/1080"
            alt="Radiant Skin"
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-pink via-brand-pink/80 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block bg-brand-gold/10 text-brand-gold px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                Clinical Grade Pigmentation Experts
              </span>
              <h1 className="text-5xl md:text-7xl font-serif leading-[1.1] mb-8 text-brand-ink">
                Reveal Your Most <br />
                <span className="italic text-brand-gold">Radiant Skin.</span>
              </h1>
              <p className="text-lg md:text-xl text-brand-muted mb-10 leading-relaxed">
                Say goodbye to melasma, sun spots, and acne scars with Cosmelan®—the world's #1 clinical-grade treatment for a flawless, even complexion.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/contact"
                  className="bg-brand-ink text-white px-8 py-4 rounded-full text-center font-medium hover:bg-brand-gold transition-all shadow-xl hover:shadow-brand-gold/20 flex items-center justify-center gap-2"
                >
                  Book Free Consultation
                  <ArrowRight size={18} />
                </Link>
                <Link
                  to="/product"
                  className="bg-white text-brand-ink border border-brand-ink/10 px-8 py-4 rounded-full text-center font-medium hover:bg-brand-beige transition-all"
                >
                  Shop Cosmelan Pack
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-12 flex items-center gap-6"
            >
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/100?img=${i + 10}`}
                    alt="User"
                    className="w-10 h-10 rounded-full border-2 border-white"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-brand-gold mb-1">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-brand-muted">Trusted by 10,000+ happy clients</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof / Transformations */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Real Transformations</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">See the clinical results achieved by our clients in as little as 4 weeks.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                issue: "Severe Melasma",
                result: "90% Reduction",
                quote: "I tried everything for 5 years. Cosmelan was the only thing that actually worked. My confidence is back!",
                image: "https://picsum.photos/seed/skin1/600/800"
              },
              {
                name: "Jessica L.",
                issue: "Sun Damage",
                result: "Flawless Glow",
                quote: "The process was simple and the results are permanent. My skin has never looked this even.",
                image: "https://picsum.photos/seed/skin2/600/800"
              },
              {
                name: "Elena R.",
                issue: "Post-Acne Scars",
                result: "Smooth Texture",
                quote: "Not only did the dark spots fade, but my overall skin texture is so much smoother now.",
                image: "https://picsum.photos/seed/skin3/600/800"
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -10 }}
                className="bg-brand-beige rounded-3xl overflow-hidden shadow-sm"
              >
                <div className="aspect-[3/4] relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur px-4 py-2 rounded-xl flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">{item.issue}</span>
                    <span className="text-xs font-bold text-brand-ink">{item.result}</span>
                  </div>
                </div>
                <div className="p-8">
                  <div className="flex text-brand-gold mb-4">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="italic text-brand-ink mb-6">"{item.quote}"</p>
                  <p className="font-bold text-sm">— {item.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-brand-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl mb-8">Your Journey to <br />Clear Skin</h2>
              <div className="space-y-12">
                {[
                  {
                    step: "01",
                    title: "Expert Consultation",
                    desc: "We analyze your skin type and pigmentation depth to create a personalized treatment plan."
                  },
                  {
                    step: "02",
                    title: "In-Clinic Treatment",
                    desc: "A professional-grade mask is applied to initiate the intensive depigmentation process."
                  },
                  {
                    step: "03",
                    title: "Home Maintenance",
                    desc: "Use the Cosmelan 2 cream to regulate melanin and maintain your radiant results."
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <span className="text-4xl font-serif text-brand-gold/30">{item.step}</span>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-brand-muted leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/contact"
                className="mt-12 inline-block bg-brand-ink text-white px-10 py-4 rounded-full font-medium hover:bg-brand-gold transition-all"
              >
                Start Your Journey
              </Link>
            </div>
            <div className="relative">
              <img
                src="https://picsum.photos/seed/clinic/800/1000"
                alt="Clinic Treatment"
                className="rounded-[40px] shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-3xl shadow-xl max-w-xs hidden md:block">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-brand-gold/10 p-3 rounded-full">
                    <ShieldCheck className="text-brand-gold" />
                  </div>
                  <span className="font-bold">Safe & Proven</span>
                </div>
                <p className="text-sm text-brand-muted">Dermatologist recommended for all skin types and ethnicities.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl mb-4">Why Choose Cosmelan?</h2>
            <p className="text-brand-muted max-w-2xl mx-auto">The world's most effective depigmentation treatment, designed for real, lasting results.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Sparkles />, title: "Rapid Results", desc: "See visible improvement in skin tone in as little as 14 days." },
              { icon: <ShieldCheck />, title: "All Skin Types", desc: "Safe and effective for all ethnicities and skin sensitivities." },
              { icon: <Clock />, title: "Long Lasting", desc: "Regulates melanin production to prevent future pigmentation." },
              { icon: <CheckCircle2 />, title: "Clinical Grade", desc: "Professional strength formula used by top dermatologists." }
            ].map((benefit, idx) => (
              <div key={idx} className="p-8 rounded-3xl border border-brand-beige hover:border-brand-gold transition-colors group">
                <div className="bg-brand-beige p-4 rounded-2xl w-fit mb-6 group-hover:bg-brand-gold group-hover:text-white transition-colors">
                  {benefit.icon}
                </div>
                <h4 className="text-xl font-bold mb-4">{benefit.title}</h4>
                <p className="text-brand-muted text-sm leading-relaxed">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgency / Scarcity */}
      <section className="py-20 bg-brand-ink text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl mb-6">Limited Consultation Slots Available</h2>
              <p className="text-white/70 text-lg mb-8">
                Due to high demand for our clinical specialists, we only accept 15 new pigmentation clients per month. Secure your spot today to start your transformation.
              </p>
              <div className="flex items-center gap-4 text-brand-gold font-bold uppercase tracking-widest text-sm">
                <span className="flex h-3 w-3 rounded-full bg-brand-gold animate-ping"></span>
                Only 4 slots left for April
              </div>
            </div>
            <Link
              to="/contact"
              className="bg-brand-gold text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-brand-ink transition-all whitespace-nowrap"
            >
              Claim Your Slot Now
            </Link>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Sparkles size={400} className="text-white" />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brand-beige">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl md:text-6xl mb-8">Ready for Flawless Skin?</h2>
          <p className="text-xl text-brand-muted mb-12">
            Join thousands of women who have reclaimed their confidence with Lumina Skin. Your journey to a brighter future starts here.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/contact"
              className="bg-brand-ink text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-brand-gold transition-all shadow-2xl"
            >
              Book My Consultation
            </Link>
            <Link
              to="/product"
              className="bg-white text-brand-ink border border-brand-ink/10 px-12 py-5 rounded-full text-lg font-bold hover:bg-brand-pink transition-all"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="sticky-cta">
        <Link
          to="/contact"
          className="block w-full bg-brand-ink text-white text-center py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2"
        >
          Book Consultation <ArrowRight size={18} />
        </Link>
      </div>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/15551234567"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-bubble"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
