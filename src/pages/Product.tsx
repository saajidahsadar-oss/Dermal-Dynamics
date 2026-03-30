import { motion } from 'motion/react';
import { ShoppingCart, Star, ShieldCheck, Truck, RefreshCw, Check, ChevronRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Product() {
  return (
    <div className="pt-20">
      <section className="py-12 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Product Images */}
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="aspect-square bg-brand-beige rounded-[40px] overflow-hidden"
              >
                <img
                  src="https://picsum.photos/seed/cosmelan2/800/800"
                  alt="Cosmelan 2 Maintenance Cream"
                  className="w-full h-full object-cover"
                />
              </motion.div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square bg-brand-beige rounded-2xl overflow-hidden cursor-pointer hover:opacity-80 transition-opacity">
                    <img src={`https://picsum.photos/seed/cosmelan${i}/200/200`} alt="Product" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-8">
                <div className="flex items-center gap-2 text-brand-gold mb-4">
                  <div className="flex">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <span className="text-sm font-bold">(428 Reviews)</span>
                </div>
                <h1 className="text-4xl md:text-5xl mb-4">Cosmelan 2 Maintenance Cream</h1>
                <p className="text-brand-gold text-2xl font-bold mb-6">$189.00</p>
                <p className="text-brand-muted text-lg leading-relaxed mb-8">
                  The world's #1 depigmentation maintenance cream. Designed to regulate melanin production and prevent the reappearance of dark spots, melasma, and hyperpigmentation.
                </p>
              </div>

              <div className="space-y-4 mb-10">
                {[
                  "Inhibits melanin synthesis at the source",
                  "Evens skin tone and boosts radiance",
                  "Safe for all skin types and ethnicities",
                  "Dermatologist-grade professional formula"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="bg-brand-gold/10 p-1 rounded-full">
                      <Check size={16} className="text-brand-gold" />
                    </div>
                    <span className="text-brand-ink font-medium">{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-4 mb-12">
                <button className="w-full bg-brand-ink text-white py-5 rounded-full text-lg font-bold hover:bg-brand-gold transition-all shadow-xl flex items-center justify-center gap-3">
                  <ShoppingCart size={20} />
                  Add to Cart — $189.00
                </button>
                <button className="w-full bg-brand-gold text-white py-5 rounded-full text-lg font-bold hover:bg-brand-ink transition-all shadow-xl">
                  Buy It Now
                </button>
              </div>

              <div className="grid grid-cols-3 gap-4 py-8 border-t border-brand-beige">
                <div className="text-center">
                  <Truck size={24} className="mx-auto mb-2 text-brand-gold" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">Free Shipping</p>
                </div>
                <div className="text-center border-x border-brand-beige">
                  <ShieldCheck size={24} className="mx-auto mb-2 text-brand-gold" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">Secure Payment</p>
                </div>
                <div className="text-center">
                  <RefreshCw size={24} className="mx-auto mb-2 text-brand-gold" />
                  <p className="text-[10px] uppercase tracking-widest font-bold">30-Day Returns</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How to Use / Timeline */}
      <section className="py-24 bg-brand-pink">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-4xl mb-8">How to Use for <br />Maximum Results</h2>
              <div className="space-y-8">
                {[
                  { title: "Cleanse", desc: "Start with a gentle, pH-balanced cleanser to prepare your skin." },
                  { title: "Apply", desc: "Apply a pea-sized amount of Cosmelan 2 to the entire face, avoiding the eye area." },
                  { title: "Protect", desc: "Mandatory: Apply SPF 50+ every 2 hours during the day to prevent new pigmentation." }
                ].map((step, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm">
                    <h4 className="font-bold text-brand-gold mb-2">Step {idx + 1}: {step.title}</h4>
                    <p className="text-brand-muted text-sm">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white p-12 rounded-[40px] shadow-xl">
              <h3 className="text-2xl mb-8 font-serif">Expected Results Timeline</h3>
              <div className="space-y-8">
                {[
                  { week: "Week 1-2", effect: "Initial peeling and brightening of the complexion." },
                  { week: "Week 4", effect: "Visible reduction in dark spots and melasma depth." },
                  { week: "Week 8-12", effect: "Significant evening of skin tone and long-term regulation." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6 items-start">
                    <div className="bg-brand-beige px-3 py-1 rounded text-xs font-bold whitespace-nowrap">{item.week}</div>
                    <p className="text-brand-muted text-sm leading-relaxed">{item.effect}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-16">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { q: "Is Cosmelan 2 safe for dark skin tones?", a: "Yes, Cosmelan is specifically designed to be safe and effective for all skin types (Fitzpatrick I-VI)." },
              { q: "Will my skin peel?", a: "Some mild peeling is normal during the first 1-2 weeks as the skin renews itself. This is a sign the treatment is working." },
              { q: "How long does one jar last?", a: "When used as directed, one 30g jar typically lasts 2-3 months." },
              { q: "Can I use it while pregnant?", a: "We recommend consulting with your doctor before using intensive depigmentation treatments during pregnancy." }
            ].map((faq, idx) => (
              <div key={idx} className="border-b border-brand-beige pb-6">
                <h4 className="text-lg font-bold mb-3 flex justify-between items-center cursor-pointer group">
                  {faq.q}
                  <ChevronRight size={20} className="text-brand-gold group-hover:translate-x-1 transition-transform" />
                </h4>
                <p className="text-brand-muted leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-brand-beige">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div>
              <h2 className="text-4xl mb-4">Customer Love</h2>
              <div className="flex items-center gap-4">
                <div className="flex text-brand-gold">
                  {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <span className="text-lg font-bold">4.9 / 5.0 based on 428 reviews</span>
              </div>
            </div>
            <button className="bg-brand-ink text-white px-8 py-4 rounded-full font-bold hover:bg-brand-gold transition-all">
              Write a Review
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: "Amanda K.", date: "March 12, 2026", text: "I've struggled with melasma for years after my second pregnancy. This cream is the only thing that has made a real difference. Worth every penny!" },
              { name: "Sophia L.", date: "February 28, 2026", text: "The shipping was fast and the product is definitely authentic. My skin is glowing and the dark spots are almost gone after 6 weeks." }
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-10 rounded-3xl shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex text-brand-gold">
                    {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <span className="text-xs text-brand-muted uppercase tracking-widest">{review.date}</span>
                </div>
                <p className="text-brand-ink mb-6 italic leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-brand-gold/10 rounded-full flex items-center justify-center text-brand-gold font-bold text-xs">
                    {review.name[0]}
                  </div>
                  <span className="font-bold text-sm">{review.name}</span>
                  <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold uppercase tracking-tighter">Verified Buyer</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-4xl mb-8">Ready to Transform Your Skin?</h2>
          <button className="bg-brand-ink text-white px-12 py-5 rounded-full text-lg font-bold hover:bg-brand-gold transition-all shadow-2xl w-full sm:w-auto">
            Add to Cart Now
          </button>
          <p className="mt-6 text-brand-muted text-sm">Free Express Shipping on all orders over $150</p>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <div className="sticky-cta">
        <button className="w-full bg-brand-ink text-white text-center py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2">
          Add to Cart — $189.00
        </button>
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
