import { motion } from 'motion/react';
import { ShieldCheck, Heart, Award, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-5xl md:text-7xl mb-8">Our Mission is <br /><span className="italic text-brand-gold">Your Confidence.</span></h1>
            <p className="text-xl text-brand-muted max-w-3xl mx-auto leading-relaxed">
              Lumina Skin was founded with a single goal: to provide world-class, clinical-grade solutions for those struggling with pigmentation. We believe everyone deserves to feel beautiful in their own skin.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <img
                src="https://picsum.photos/seed/founder/800/1000"
                alt="Our Story"
                className="rounded-[40px] shadow-2xl"
              />
              <div className="absolute -bottom-8 -right-8 bg-brand-gold p-12 rounded-3xl shadow-xl text-white hidden md:block">
                <p className="text-4xl font-serif mb-2">10+</p>
                <p className="text-xs uppercase tracking-widest font-bold">Years of Expertise</p>
              </div>
            </div>
            <div>
              <h2 className="text-4xl mb-8">Dermatologist Inspired. <br />Results Driven.</h2>
              <div className="space-y-6 text-brand-muted leading-relaxed">
                <p>
                  For over a decade, we have specialized in the most challenging skin conditions. We saw the emotional toll that melasma and hyperpigmentation takes on our clients, and we knew there had to be a better way.
                </p>
                <p>
                  By partnering with world-leading laboratories and focusing exclusively on Cosmelan®—the gold standard in depigmentation—we have helped over 10,000 women reclaim their radiance and their self-esteem.
                </p>
                <p>
                  Our approach combines intensive clinical treatments with a rigorous home maintenance protocol, ensuring that your results aren't just fast, but permanent.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-12">
                <div className="flex items-center gap-4">
                  <div className="bg-brand-beige p-3 rounded-full text-brand-gold">
                    <ShieldCheck size={24} />
                  </div>
                  <span className="font-bold text-sm">Clinical Grade</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="bg-brand-beige p-3 rounded-full text-brand-gold">
                    <Award size={24} />
                  </div>
                  <span className="font-bold text-sm">Certified Experts</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-brand-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">What We Stand For</h2>
            <p className="text-brand-muted">The core values that drive every treatment and product we offer.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <Heart />, title: "Empathy First", desc: "We understand the journey you're on and we're here to support you every step of the way." },
              { icon: <ShieldCheck />, title: "Scientific Rigor", desc: "We only use treatments that are clinically proven to be safe and effective." },
              { icon: <Users />, title: "Inclusivity", desc: "Our treatments are designed for all skin types, ethnicities, and backgrounds." }
            ].map((value, idx) => (
              <div key={idx} className="text-center">
                <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm text-brand-gold">
                  {value.icon}
                </div>
                <h4 className="text-2xl mb-4 font-serif">{value.title}</h4>
                <p className="text-brand-muted leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-brand-ink text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl mb-8">Ready to Meet the New You?</h2>
          <p className="text-white/70 text-lg mb-12">
            Don't let pigmentation hold you back any longer. Book your free consultation today and take the first step towards the skin you've always dreamed of.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-brand-gold text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-white hover:text-brand-ink transition-all"
          >
            Book My Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
