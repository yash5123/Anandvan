import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-earth-900 text-earth-100 pt-16 pb-8 border-t border-earth-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Mission */}
          <div className="col-span-1 md:col-span-1 lg:col-span-1">
            <h2 className="font-serif text-3xl font-bold mb-4 text-white">AnandVan</h2>
            <p className="text-earth-300 text-sm leading-relaxed mb-6">
              A community born out of compassion, dedicated to empowering physically challenged artisans and promoting organic, sustainable living.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-earth-800 rounded-full hover:bg-nature-600 transition-colors">
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="p-2 bg-earth-800 rounded-full hover:bg-nature-600 transition-colors">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="p-2 bg-earth-800 rounded-full hover:bg-nature-600 transition-colors">
                <Twitter className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white uppercase tracking-wider text-sm">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="hover:text-nature-400 transition-colors">Our Story</Link></li>
              <li><Link to="/shop" className="hover:text-nature-400 transition-colors">Artisan Shop</Link></li>
              <li><Link to="/community" className="hover:text-nature-400 transition-colors">Meet the Residents</Link></li>
              <li><Link to="/donate" className="hover:text-nature-400 transition-colors">Support Us</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white uppercase tracking-wider text-sm">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/faq" className="hover:text-nature-400 transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="hover:text-nature-400 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/privacy" className="hover:text-nature-400 transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-nature-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-white uppercase tracking-wider text-sm">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-nature-400 mt-1 flex-shrink-0" />
                <span className="text-sm">AnandVan Agrotourism,<br/>Wardha Road, Nagpur,<br/>Maharashtra 440015</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-nature-400 flex-shrink-0" />
                <span className="text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-nature-400 flex-shrink-0" />
                <span className="text-sm">hello@anandvan.org</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="border-t border-earth-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-earth-400">
          <p>&copy; {new Date().getFullYear()} AnandVan Resort. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-nature-500" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
};

// Quick fix for Heart icon not being imported from lucide-react at the top
import { Heart } from 'lucide-react';

export default Footer;
