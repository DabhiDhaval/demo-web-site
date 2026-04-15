import { Link } from 'react-router-dom';
import { Diamond, Instagram, Twitter, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#0F0F0F] text-[#B0B0B0] pt-20 pb-10 border-t border-[#2A2A2A] bg-noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center space-x-2 mb-6 group">
              <Diamond className="h-8 w-8 text-[#D4AF37] group-hover:text-[#F1C40F] transition-colors" strokeWidth={1.5} />
              <span className="text-2xl font-serif font-semibold tracking-[0.14em] text-[#D4AF37]">Shiv Gems</span>
            </Link>
            <p className="text-[#B0B0B0] text-sm font-light leading-relaxed mb-6 max-w-xs">
              Crafting timeless beauty and redefining elegance since 2002. Proudly sourced and precisely hand-cut in Surat, India.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex justify-center items-center text-[#B0B0B0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all transform hover:-translate-y-1">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex justify-center items-center text-[#B0B0B0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all transform hover:-translate-y-1">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex justify-center items-center text-[#B0B0B0] hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all transform hover:-translate-y-1">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-semibold tracking-[0.2em] text-xs uppercase mb-6">Collections</h4>
            <ul className="space-y-4 text-sm font-light text-[#B0B0B0]">
              <li><Link to="/products" className="hover:text-[#D4AF37] transition-colors">Engagement Rings</Link></li>
              <li><Link to="/products" className="hover:text-[#D4AF37] transition-colors">Fine Necklaces</Link></li>
              <li><Link to="/products" className="hover:text-[#D4AF37] transition-colors">Diamond Bracelets</Link></li>
              <li><Link to="/products" className="hover:text-[#D4AF37] transition-colors">Luxury Earrings</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-semibold tracking-[0.2em] text-xs uppercase mb-6">Maison</h4>
            <ul className="space-y-4 text-sm font-light text-[#B0B0B0]">
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">Our Heritage</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Boutiques</Link></li>
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">Sustainability</Link></li>
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Careers</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-semibold tracking-[0.2em] text-xs uppercase mb-6">Client Care</h4>
            <ul className="space-y-4 text-sm font-light text-[#B0B0B0]">
              <li><Link to="/contact" className="hover:text-[#D4AF37] transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Diamond Care Guide</a></li>
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#2A2A2A] pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light text-[#7A7A7A]">
          <p>© {new Date().getFullYear()} Shiv Gems. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors">Site Map</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
