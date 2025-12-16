import React from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaFacebook, 
  FaTwitter, 
  FaInstagram, 
  FaPinterest,
  FaYoutube,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
  FaTruck,
  FaShieldAlt,
  FaRecycle,
  FaHeart
} from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Quick Links
  const shopLinks = [
    { name: 'Black Tea', path: '/Black-tea' },
    { name: 'Green Tea', path: '/green-tea' },
    { name: 'Herbal Tea', path: '/herbal-tea' },
    { name: 'Tea Accessories', path: '/tea-accessories' },
    { name: 'Gift Sets', path: '/gift-sets' },
    { name: 'Seasonal Collections', path: '/seasonal-collection' },
  ];

  const companyLinks = [
    { name: 'Our Story', path: '/about' },
    { name: 'Sustainability', path: '/sustainability' },
    { name: 'Tea Plantations', path: '/plantations' },
    { name: 'Careers', path: '/careers' },
    { name: 'Press & Media', path: '/press' },
    { name: 'Wholesale Inquiries', path: '/wholesale' },
  ];

  const supportLinks = [
    { name: 'Contact Us', path: '/contact' },
    { name: 'FAQs', path: '/faq' },
    { name: 'Shipping Policy', path: '/shipping' },
    { name: 'Returns & Exchanges', path: '/returns' },
    { name: 'Privacy Policy', path: '/privacy' },
    { name: 'Terms of Service', path: '/terms' },
  ];

  const socialLinks = [
    { icon: FaFacebook, url: 'https://facebook.com/kaisugu', label: 'Facebook' },
    { icon: FaInstagram, url: 'https://instagram.com/kaisugu', label: 'Instagram' },
    { icon: FaTwitter, url: 'https://twitter.com/kaisugu', label: 'Twitter' },
    { icon: FaPinterest, url: 'https://pinterest.com/kaisugu', label: 'Pinterest' },
    { icon: FaYoutube, url: 'https://youtube.com/kaisugu', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950 border-t border-gray-200 dark:border-gray-800">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <FaLeaf className="w-12 h-12 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Stay Steeped in Tradition
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
              Join our tea community and be the first to know about new blends, exclusive offers, 
              and tea rituals from the heart of Kericho.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 px-6 py-4 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400 text-gray-900 dark:text-white"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
              >
                Subscribe
              </button>
            </form>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <FaLeaf className="w-10 h-10 text-green-600 dark:text-green-400" />
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-800 dark:from-green-400 dark:to-green-600 bg-clip-text text-transparent">
                  Kaisugu
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">Since 1985</p>
              </div>
            </Link>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Family-owned tea estate delivering premium Kericho tea directly from our plantations to your cup.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-green-100 dark:hover:bg-green-900/30 hover:text-green-600 dark:hover:text-green-400 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Shop Tea</h3>
            <ul className="space-y-3">
              {shopLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Our Company</h3>
            <ul className="space-y-3">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support & Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">Support</h3>
            <ul className="space-y-3 mb-8">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity mr-2"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <FaEnvelope className="w-5 h-5 text-green-600 dark:text-green-400 mt-1" />
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">Email Us</p>
                  <a href="mailto:info@kaisugu.com" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                    info@kaisugu.com
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaPhone className="w-5 h-5 text-green-600 dark:text-green-400 mt-1" />
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">Call Us</p>
                  <a href="tel:+254712345678" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                    +254 712 345 678
                  </a>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <FaMapMarkerAlt className="w-5 h-5 text-green-600 dark:text-green-400 mt-1" />
                <div>
                  <p className="text-gray-900 dark:text-white font-medium">Visit Us</p>
                  <p className="text-gray-600 dark:text-gray-400">
                    Kericho Tea Estate,<br />
                    Kericho, Kenya
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <FaTruck className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Free Shipping</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">On orders over $50</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaShieldAlt className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Secure Payment</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">100% Protected</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaRecycle className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Sustainable</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">Eco-Friendly Packaging</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <FaHeart className="w-8 h-8 text-green-600 dark:text-green-400" />
              <div>
                <p className="font-semibold text-gray-900 dark:text-white">Satisfaction</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">30-Day Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Methods & Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            {/* Payment Methods */}
            <div className="flex items-center space-x-4">
              <span className="text-gray-600 dark:text-gray-400 text-sm">We accept:</span>
              <div className="flex items-center space-x-3">
                <FaCcVisa className="w-8 h-8 text-gray-400" />
                <FaCcMastercard className="w-8 h-8 text-gray-400" />
                <FaCcPaypal className="w-8 h-8 text-gray-400" />
                <FaCcApplePay className="w-8 h-8 text-gray-400" />
              </div>
            </div>

            {/* Copyright */}
            <div className="text-center md:text-right">
              <p className="text-gray-600 dark:text-gray-400">
                © {currentYear} Kaisugu Tea Estates. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Proudly Kenyan • Sustainably Grown • Ethically Sourced
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 w-12 h-12 bg-green-600 text-white rounded-full shadow-lg hover:bg-green-700 transition-colors flex items-center justify-center z-40"
        aria-label="Back to top"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </footer>
  );
};

export default Footer;