import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Heart, Phone, Mail, Globe } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-earth-900 dark:bg-nature-950 text-earth-100 pt-16 pb-8 border-t border-earth-800 dark:border-nature-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Brand & Mission */}
          <div className="col-span-1">
            <h2 className="font-serif text-3xl font-bold mb-4 text-white dark:text-nature-50 transition-colors duration-300">AnandVan</h2>
            <p className="text-earth-300 dark:text-nature-400 text-sm leading-relaxed mb-6 transition-colors duration-300">
              A community born out of compassion, dedicated to empowering physically challenged artisans and promoting organic, sustainable living.
            </p>
            {/* Facebook */}
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com/Anandwansmartvillage/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-earth-800 dark:bg-nature-900 rounded-full hover:bg-[#1877F2] dark:hover:bg-[#1877F2] transition-colors"
                aria-label="Follow us on Facebook"
              >
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                </svg>
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="font-bold mb-4 text-white dark:text-nature-200 uppercase tracking-wider text-sm transition-colors duration-300">Explore</h3>
            <ul className="space-y-3">
              <li><Link to="/shop" className="hover:text-nature-400 transition-colors">Artisan Shop</Link></li>
              <li><Link to="/community" className="hover:text-nature-400 transition-colors">Meet the Residents</Link></li>
              <li><Link to="/donate" className="hover:text-nature-400 transition-colors">Support Us</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-bold mb-4 text-white dark:text-nature-200 uppercase tracking-wider text-sm transition-colors duration-300">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-nature-400 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed text-earth-300 dark:text-nature-400">
                  <strong className="text-white dark:text-nature-50">Anandwan</strong><br/>
                  Dr. Vikas Amte<br/>
                  Maharogi Sewa Samiti, Warora<br/>
                  At & Post Anandwan 442914,<br/>
                  Tal: Warora, Dist. Chandrapur, Maharashtra.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-nature-400 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed text-earth-300 dark:text-nature-400">
                  Tel: +91-7176-282034 / 282425<br/>
                  Fax: 07176-282134
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-nature-400 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed text-earth-300 dark:text-nature-400">
                  <a href="mailto:anandwan@gmail.com" className="hover:text-nature-400 transition-colors">anandwan@gmail.com</a><br/>
                  <a href="mailto:visitors@anandwan.in" className="hover:text-nature-400 transition-colors">visitors@anandwan.in</a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-nature-400 mt-1 flex-shrink-0" />
                <span className="text-sm leading-relaxed text-earth-300 dark:text-nature-400">
                  <a href="http://anandwan.in" target="_blank" rel="noopener noreferrer" className="hover:text-nature-400 transition-colors">http://anandwan.in</a>
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="border-t border-earth-800 dark:border-nature-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-earth-400 dark:text-nature-500 transition-colors duration-300">
          <p>&copy; {new Date().getFullYear()} AnandVan Resort. All rights reserved.</p>
          <p className="mt-2 md:mt-0 flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-nature-500" /> for the community
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
