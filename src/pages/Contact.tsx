import { motion } from 'motion/react';
import { MessageCircle, Mail, Phone, MapPin, Send, ShieldCheck, Star } from 'lucide-react';

export default function Contact() {
  return (
    <div className="pt-20">
      <section className="py-24 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <span className="inline-block bg-brand-gold/10 text-brand-gold px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
                  Get In Touch
                </span>
                <h1 className="text-5xl md:text-6xl mb-8">Let's Start Your <br /><span className="italic text-brand-gold">Transformation.</span></h1>
                <p className="text-lg text-brand-muted mb-12 leading-relaxed">
                  Have questions about the Cosmelan treatment? Ready to book your free consultation? Our expert team is here to help you achieve your skin goals.
                </p>

                <div className="space-y-8 mb-12">
                  <div className="flex items-center gap-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-brand-gold">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-brand-muted mb-1">Call Us</p>
                      <p className="text-xl font-bold">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-brand-gold">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-brand-muted mb-1">Email Us</p>
                      <p className="text-xl font-bold">hello@luminaskin.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="bg-white p-4 rounded-2xl shadow-sm text-brand-gold">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-widest font-bold text-brand-muted mb-1">Visit Us</p>
                      <p className="text-xl font-bold">123 Beauty Lane, Beverly Hills, CA</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-3xl shadow-sm border border-brand-gold/10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex text-brand-gold">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                    </div>
                    <span className="font-bold">4.9/5 Rating</span>
                  </div>
                  <p className="text-brand-muted text-sm italic">"The consultation was so thorough and professional. I felt completely at ease."</p>
                </div>
              </motion.div>
            </div>

            {/* Booking Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-brand-gold text-white px-6 py-2 rounded-bl-2xl text-xs font-bold uppercase tracking-widest">
                Free Consultation
              </div>
              <h3 className="text-3xl mb-8 font-serif">Book Your Slot</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-brand-muted">Full Name</label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      className="w-full bg-brand-beige border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest font-bold text-brand-muted">Email Address</label>
                    <input
                      type="email"
                      placeholder="jane@example.com"
                      className="w-full bg-brand-beige border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-brand-muted">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-brand-beige border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-brand-muted">Primary Concern</label>
                  <select className="w-full bg-brand-beige border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all appearance-none">
                    <option>Melasma</option>
                    <option>Sun Damage / Age Spots</option>
                    <option>Acne Scarring (PIH)</option>
                    <option>General Uneven Tone</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-brand-muted">Message (Optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your skin journey..."
                    className="w-full bg-brand-beige border-none rounded-xl px-6 py-4 focus:ring-2 focus:ring-brand-gold outline-none transition-all"
                  ></textarea>
                </div>
                <button className="w-full bg-brand-ink text-white py-5 rounded-full text-lg font-bold hover:bg-brand-gold transition-all shadow-xl flex items-center justify-center gap-3">
                  Request Consultation
                  <Send size={18} />
                </button>
                <div className="flex items-center justify-center gap-2 text-xs text-brand-muted mt-4">
                  <ShieldCheck size={14} className="text-brand-gold" />
                  Your data is 100% secure and private.
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WhatsApp Section */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-[#25D366]/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8 text-[#25D366]">
            <MessageCircle size={40} />
          </div>
          <h2 className="text-4xl mb-6">Need a Quick Answer?</h2>
          <p className="text-brand-muted text-lg mb-10">
            Chat with our skin specialists directly on WhatsApp for instant advice and booking support.
          </p>
          <a
            href="https://wa.me/15551234567"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#25D366] text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-[#128C7E] transition-all shadow-xl"
          >
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
