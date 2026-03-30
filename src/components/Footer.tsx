import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-beige pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-3xl tracking-widest text-brand-gold uppercase">Lumina Skin</span>
            </Link>
            <p className="text-brand-muted max-w-md leading-relaxed">
              The world's leading destination for clinical-grade pigmentation treatment. We help you reclaim your confidence through science-backed skincare and professional expertise.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-brand-ink">Quick Links</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li><Link to="/" className="hover:text-brand-gold transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-brand-gold transition-colors">The Treatment</Link></li>
              <li><Link to="/product" className="hover:text-brand-gold transition-colors">Shop Cosmelan</Link></li>
              <li><Link to="/contact" className="hover:text-brand-gold transition-colors">Book Consultation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-lg mb-6 text-brand-ink">Contact Us</h4>
            <ul className="space-y-4 text-sm text-brand-muted">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-gold" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-gold" />
                <span>hello@luminaskin.com</span>
              </li>
              <li className="flex items-center gap-4 pt-2">
                <Instagram size={20} className="hover:text-brand-gold cursor-pointer" />
                <Facebook size={20} className="hover:text-brand-gold cursor-pointer" />
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-ink/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-muted uppercase tracking-widest">
          <p>© 2026 Lumina Skin. All Rights Reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-brand-ink cursor-pointer">Privacy Policy</span>
            <span className="hover:text-brand-ink cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
