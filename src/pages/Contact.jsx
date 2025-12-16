import { useState, useEffect } from 'react';
import { 
  FaPhoneAlt, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaClock,
  FaWhatsapp,
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaPaperPlane,
  FaLeaf,
  FaHeadset,
  FaShippingFast,
  FaCheckCircle,
  FaArrowRight,
  FaUser,
  FaBuilding,
  FaGlobe,
  FaComments,
  FaCrown,
  FaGlobeAmericas,
  FaHandshake,
  FaStar,
  FaShieldAlt,
  FaTruck,
  FaPercent,
  FaRecycle,
  FaAward,
  FaSeedling,
  FaHandsHelping,
  FaCog,
  FaQrcode,
  FaChevronDown,
  FaChevronUp,
  FaThermometerHalf,
  FaVideo,
  FaEye,
  FaHeart,
  FaShareAlt,
  FaShoppingBag,
  FaGift,
  FaCalendarAlt,
  FaChartLine,
  FaMoneyBillWave,
  FaSun,
  FaMoon,
  FaSearch,
  FaFilter,
  FaSortAmountDown,
  FaUsers,
  FaFire,
  FaTag,
  FaBoxOpen,
  FaQuestionCircle
} from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    inquiryType: 'general'
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeFAQ, setActiveFAQ] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry', icon: '💬', color: 'bg-blue-50 dark:bg-blue-900/20' },
    { value: 'product', label: 'Product Questions', icon: '🍵', color: 'bg-green-50 dark:bg-green-900/20' },
    { value: 'order', label: 'Order Support', icon: '📦', color: 'bg-yellow-50 dark:bg-yellow-900/20' },
    { value: 'wholesale', label: 'Wholesale/B2B', icon: '🏢', color: 'bg-purple-50 dark:bg-purple-900/20' },
    { value: 'shipping', label: 'Shipping & Delivery', icon: '🚚', color: 'bg-indigo-50 dark:bg-indigo-900/20' },
    { value: 'returns', label: 'Returns & Refunds', icon: '🔄', color: 'bg-rose-50 dark:bg-rose-900/20' },
    { value: 'partnership', label: 'Partnerships', icon: '🤝', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { value: 'media', label: 'Media & Press', icon: '📰', color: 'bg-cyan-50 dark:bg-cyan-900/20' },
  ];

  const contactMethods = [
    {
      icon: <FaPhoneAlt className="text-2xl" />,
      title: 'Direct Call',
      details: ['+254 700 123 456', '+254 711 987 654'],
      description: 'Available 24/7 for urgent matters and immediate assistance',
      color: 'from-blue-500 to-cyan-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20',
      action: 'tel:+254700123456'
    },
    {
      icon: <FaWhatsapp className="text-2xl" />,
      title: 'WhatsApp Business',
      details: ['+254 700 123 456'],
      description: 'Quick response with file sharing and instant messaging',
      color: 'from-green-500 to-emerald-500',
      bg: 'bg-green-50 dark:bg-green-900/20',
      action: 'https://wa.me/254700123456'
    },
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: 'Email Support',
      details: ['info@kaisugutea.com', 'support@kaisugutea.com'],
      description: 'Comprehensive support with detailed responses within 24 hours',
      color: 'from-red-500 to-pink-500',
      bg: 'bg-red-50 dark:bg-red-900/20',
      action: 'mailto:info@kaisugutea.com'
    },
    {
      icon: <FaComments className="text-2xl" />,
      title: 'Live Chat',
      details: ['Available on website'],
      description: 'Real-time chat with our customer support team',
      color: 'from-purple-500 to-indigo-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20',
      action: '#chat'
    }
  ];

  const socialMedia = [
    { 
      platform: 'Instagram', 
      icon: <FaInstagram />, 
      handle: '@kaisugutea', 
      link: 'https://instagram.com/kaisugutea', 
      color: 'from-pink-500 to-rose-500',
      followers: '25K+'
    },
    { 
      platform: 'Facebook', 
      icon: <FaFacebook />, 
      handle: '/kaisugutea', 
      link: 'https://facebook.com/kaisugutea', 
      color: 'from-blue-600 to-blue-800',
      followers: '15K+'
    },
    { 
      platform: 'Twitter', 
      icon: <FaTwitter />, 
      handle: '@kaisugu_tea', 
      link: 'https://twitter.com/kaisugu_tea', 
      color: 'from-blue-400 to-cyan-400',
      followers: '12K+'
    },
    { 
      platform: 'LinkedIn', 
      icon: <FaLinkedin />, 
      handle: 'Kaisugu Tea Co.', 
      link: 'https://linkedin.com/company/kaisugu-tea', 
      color: 'from-blue-700 to-blue-900',
      followers: '5K+'
    },
  ];

  const faqs = [
    {
      question: 'What are your customer support hours?',
      answer: 'Our customer service team is available 24/7 via email and WhatsApp. Phone support operates Monday to Friday from 8:00 AM to 8:00 PM EAT, and Saturday from 9:00 AM to 5:00 PM EAT. Live chat is available during business hours with response times under 5 minutes.'
    },
    {
      question: 'How long does international shipping take?',
      answer: 'International shipping via DHL Express typically takes 5-10 business days. We also offer expedited shipping options with delivery in 2-3 business days. For bulk orders, sea freight takes 30-45 days. All shipments include real-time tracking and insurance coverage.'
    },
    {
      question: 'Do you ship to my country?',
      answer: 'We ship to over 50 countries worldwide including USA, Canada, UK, EU countries, UAE, Australia, and Japan. Enter your address at checkout to see exact shipping options and costs for your location. For countries not listed, please contact us for special arrangements.'
    },
    {
      question: 'Can I visit your tea gardens in Kericho?',
      answer: 'Absolutely! We offer guided tours of our sustainable tea gardens in Kericho. Tours are available by appointment Monday through Saturday. Please contact us at least 2 weeks in advance to schedule your visit. We also offer virtual tours for international partners.'
    },
    {
      question: 'What is your return policy?',
      answer: 'We offer a 30-day satisfaction guarantee. If you\'re not completely satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Products must be in original condition with at least 50% remaining. Contact our support team to initiate a return.'
    },
    {
      question: 'Do you offer corporate/bulk discounts?',
      answer: 'Yes, we offer significant discounts for corporate orders and bulk purchases. For orders over $500, you receive a 15% discount. For orders over $1,000, we offer 25% off plus free shipping. Contact our wholesale department for customized pricing for larger volumes.'
    }
  ];

  const regionalOffices = [
    {
      location: 'Kericho HQ',
      address: 'Tea Gardens Road, Kericho County, Kenya',
      phone: '+254 700 123 456',
      hours: 'Mon-Fri: 8AM-8PM EAT',
      icon: '⛰️'
    },
    {
      location: 'Dubai Office',
      address: 'Business Bay, Dubai, UAE',
      phone: '+971 4 123 4567',
      hours: 'Sun-Thu: 9AM-6PM GST',
      icon: '🏙️'
    },
    {
      location: 'London Office',
      address: 'Mayfair, London, UK',
      phone: '+44 20 7123 4567',
      hours: 'Mon-Fri: 9AM-5PM GMT',
      icon: '🇬🇧'
    },
    {
      location: 'New York Office',
      address: 'Manhattan, New York, USA',
      phone: '+1 212 123 4567',
      hours: 'Mon-Fri: 9AM-5PM EST',
      icon: '🗽'
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    console.log('Contact form submitted:', formData);
    setSubmitted(true);
    setIsSubmitting(false);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        inquiryType: 'general'
      });
    }, 5000);
  };

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone: 'Africa/Nairobi'
    });
  };

  const isBusinessHours = () => {
    const hour = currentTime.getHours();
    const day = currentTime.getDay();
    return day >= 1 && day <= 5 && hour >= 8 && hour < 20;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-900 dark:from-green-950 dark:via-green-900 dark:to-emerald-950 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
                  <FaHeadset className="text-green-300" />
                  <span className="text-sm">24/7 Global Support • Since 1990</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  We're Here to <br />
                  <span className="text-yellow-300 dark:text-yellow-400">Help You</span>
                </h1>
                
                <p className="text-xl text-green-100 dark:text-green-200 mb-10 max-w-2xl">
                  Questions about our premium Kericho tea, orders, or partnerships? 
                  Our dedicated global team is always ready to assist you with exceptional service.
                </p>
                
                <div className="flex flex-wrap items-center gap-8">
                  <button
                    onClick={() => document.getElementById('contact-form').scrollIntoView({ behavior: 'smooth' })}
                    className="group inline-flex items-center space-x-3 px-8 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all hover:scale-105 shadow-lg"
                  >
                    <FaPaperPlane />
                    <span>Send Us a Message</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  
                  <div className="flex items-center space-x-6">
                    <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full ${isBusinessHours() ? 'bg-green-500' : 'bg-yellow-500'}`}>
                      <div className={`w-2 h-2 rounded-full animate-pulse ${isBusinessHours() ? 'bg-white' : 'bg-yellow-200'}`}></div>
                      <span className="text-sm">
                        {isBusinessHours() ? 'Live Support' : 'After Hours'}
                      </span>
                    </div>
                    <span className="text-green-200 dark:text-green-300">
                      Kenya: {formatTime(currentTime)} EAT
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-800/80 to-emerald-700/80 dark:from-green-900/80 dark:to-emerald-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/10">
                    <div className="text-center mb-8">
                      <div className="text-8xl mb-6 animate-pulse">⚡</div>
                      <h3 className="text-2xl font-bold mb-3">Quick Response Guarantee</h3>
                      <p className="text-green-200 dark:text-green-300">Industry-leading support times</p>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Email Response', value: 'Within 24h', icon: '📧', badge: 'Guaranteed' },
                        { label: 'Phone Support', value: 'Instant', icon: '📞', badge: '24/7' },
                        { label: 'Live Chat', value: '1-5 min', icon: '💬', badge: 'Real-time' },
                        { label: 'WhatsApp', value: '5 min', icon: '💚', badge: 'Business' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                          <div className="flex items-center space-x-3">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                              <div className="font-medium">{item.label}</div>
                              <div className="text-xs text-green-300">{item.badge}</div>
                            </div>
                          </div>
                          <span className="font-bold text-yellow-300 text-lg">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl blur-xl opacity-20 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods Grid */}
      <section className="py-16 relative -mt-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {contactMethods.map((method, index) => (
                <a
                  key={index}
                  href={method.action}
                  target={method.action.includes('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group"
                >
                  <div className={`${method.bg} rounded-2xl p-8 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2`}>
                    <div className={`inline-flex p-4 bg-gradient-to-r ${method.color} text-white rounded-2xl mb-6`}>
                      {method.icon}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                      {method.title}
                    </h3>
                    <div className="space-y-2 mb-4">
                      {method.details.map((detail, idx) => (
                        <p key={idx} className="text-gray-700 dark:text-gray-300 font-medium">
                          {detail}
                        </p>
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
                      {method.description}
                    </p>
                    <div className="inline-flex items-center text-green-600 dark:text-green-400 font-semibold group-hover:text-green-700 dark:group-hover:text-green-300">
                      Contact now
                      <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Information */}
      <section id="contact-form" className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Contact Form */}
              <div className="lg:col-span-2">
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl dark:shadow-gray-900/30 p-8 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center mb-8">
                    <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl mr-4">
                      <FaPaperPlane className="text-2xl" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
                        Send Us a Message
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300">
                        We'll respond with personalized assistance
                      </p>
                    </div>
                  </div>

                  {submitted ? (
                    <div className="text-center py-12">
                      <div className="text-8xl mb-6 animate-pulse">🎉</div>
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                        Message Sent Successfully!
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                        Thank you for contacting Kaisugu Tea. Our team will 
                        review your inquiry and respond within 24 hours with 
                        comprehensive assistance.
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                          href="/shop"
                          className="group inline-flex items-center justify-center px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-all"
                        >
                          <FaShoppingBag className="mr-2" />
                          Continue Shopping
                        </a>
                        <button
                          onClick={() => setSubmitted(false)}
                          className="group inline-flex items-center justify-center px-8 py-3 border-2 border-green-600 text-green-600 dark:text-green-400 rounded-full font-semibold hover:bg-green-50 dark:hover:bg-green-900/20 transition-all"
                        >
                          Send Another Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-8">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Your Name *
                          </label>
                          <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              required
                              value={formData.name}
                              onChange={(e) => setFormData({...formData, name: e.target.value})}
                              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                              placeholder="John Doe"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Email Address *
                          </label>
                          <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="email"
                              required
                              value={formData.email}
                              onChange={(e) => setFormData({...formData, email: e.target.value})}
                              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                              placeholder="john@example.com"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Phone Number
                          </label>
                          <div className="relative">
                            <FaPhoneAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="tel"
                              value={formData.phone}
                              onChange={(e) => setFormData({...formData, phone: e.target.value})}
                              className="w-full pl-12 pr-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                              placeholder="+1 234 567 8900"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                            Inquiry Type *
                          </label>
                          <select
                            required
                            value={formData.inquiryType}
                            onChange={(e) => setFormData({...formData, inquiryType: e.target.value})}
                            className="w-full px-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                          >
                            {inquiryTypes.map((type) => (
                              <option key={type.value} value={type.value} className="dark:bg-gray-800">
                                {type.icon} {type.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                          Subject *
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.subject}
                          onChange={(e) => setFormData({...formData, subject: e.target.value})}
                          className="w-full px-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                          placeholder="How can we help you today?"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                          Your Message *
                        </label>
                        <textarea
                          required
                          value={formData.message}
                          onChange={(e) => setFormData({...formData, message: e.target.value})}
                          rows="6"
                          className="w-full px-4 py-4 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all text-gray-900 dark:text-white"
                          placeholder="Please provide details about your inquiry, including any specific questions or requirements..."
                        />
                      </div>

                      <div className="flex items-start space-x-4 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <input
                          type="checkbox"
                          required
                          className="w-5 h-5 rounded mt-1 text-green-600 focus:ring-green-500"
                        />
                        <label className="text-sm text-gray-700 dark:text-gray-300">
                          I agree to receive communications from Kaisugu Tea regarding my inquiry. 
                          We respect your privacy and will handle your information according to our 
                          <a href="/privacy" className="text-green-600 dark:text-green-400 ml-1">Privacy Policy</a>.
                        </label>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full group bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-700 dark:to-emerald-700 text-white py-5 rounded-xl font-bold text-lg hover:from-green-700 hover:to-emerald-700 dark:hover:from-green-800 dark:hover:to-emerald-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-3"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Sending Message...</span>
                          </>
                        ) : (
                          <>
                            <FaPaperPlane />
                            <span>Send Message</span>
                            <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>

              {/* Side Information */}
              <div className="space-y-8">
                {/* Headquarters */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-8 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center mb-8">
                    <div className="p-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl mr-4">
                      <FaBuilding className="text-2xl" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        Global Headquarters
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">Kericho, Kenya</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <FaMapMarkerAlt className="text-green-600 dark:text-green-400 mt-1 mr-3 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white mb-1">
                          Kaisugu Tea Estates
                        </p>
                        <p className="text-gray-600 dark:text-gray-300">
                          Tea Gardens Road, Kericho County<br />
                          P.O. Box 123-20200<br />
                          Kericho, Kenya
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-center">
                      <FaClock className="text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-800 dark:text-white mb-1">Business Hours</p>
                        <p className="text-gray-600 dark:text-gray-300">
                          Monday - Friday: 8:00 AM - 8:00 PM EAT<br />
                          Saturday: 9:00 AM - 5:00 PM EAT<br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                      <a
                        href="https://maps.google.com/?q=Kericho+Tea+Gardens+Kenya"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-xl font-semibold hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                      >
                        <FaMapMarkerAlt className="mr-2" />
                        View on Google Maps
                        <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 p-8 border border-gray-100 dark:border-gray-700">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-8">
                    Connect With Our Community
                  </h3>
                  
                  <div className="space-y-4">
                    {socialMedia.map((social, index) => (
                      <a
                        key={index}
                        href={social.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center p-4 rounded-xl border border-gray-200 dark:border-gray-700 hover:border-green-500 dark:hover:border-green-500 transition-all hover:shadow-md"
                      >
                        <div className={`p-3 bg-gradient-to-r ${social.color} text-white rounded-xl mr-4`}>
                          {social.icon}
                        </div>
                        <div className="flex-1">
                          <div className="font-semibold text-gray-800 dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                            {social.platform}
                          </div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">
                            {social.handle} • {social.followers} followers
                          </div>
                        </div>
                        <FaArrowRight className="text-gray-400 group-hover:text-green-500 group-hover:translate-x-1 transition-transform" />
                      </a>
                    ))}
                  </div>
                </div>

                {/* Live Chat CTA */}
                <div className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 rounded-2xl p-8 text-white">
                  <div className="text-6xl mb-6">💬</div>
                  <h3 className="text-2xl font-bold mb-4">Instant Support</h3>
                  <p className="text-green-100 dark:text-green-200 mb-8">
                    Chat with our support team in real-time for immediate assistance
                  </p>
                  <button className="group w-full bg-white text-green-700 dark:text-green-800 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors flex items-center justify-center space-x-3 shadow-lg hover:shadow-xl">
                    <FaComments />
                    <span>Start Live Chat Now</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  <p className="text-green-200 dark:text-green-300 text-sm text-center mt-4">
                    Average wait time: 2 minutes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Offices */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 text-white rounded-full px-6 py-3 mb-8">
                <FaGlobeAmericas className="text-yellow-300" />
                <span className="font-medium">Global Presence</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Our Regional Offices
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                Strategic locations worldwide to serve our international partners
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {regionalOffices.map((office, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                >
                  <div className="text-5xl mb-6 text-center">{office.icon}</div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4 text-center">
                    {office.location}
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <FaMapMarkerAlt className="text-green-600 dark:text-green-400 mt-1 mr-3 flex-shrink-0" />
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {office.address}
                      </p>
                    </div>
                    <div className="flex items-center">
                      <FaPhoneAlt className="text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                      <p className="text-gray-700 dark:text-gray-300 font-medium">
                        {office.phone}
                      </p>
                    </div>
                    <div className="flex items-center">
                      <FaClock className="text-green-600 dark:text-green-400 mr-3 flex-shrink-0" />
                      <p className="text-gray-600 dark:text-gray-300 text-sm">
                        {office.hours}
                      </p>
                    </div>
                  </div>
                  <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <a
                      href={`tel:${office.phone.replace(/[^0-9+]/g, '')}`}
                      className="group inline-flex items-center justify-center w-full bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 py-3 rounded-xl font-semibold hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                    >
                      Call {office.location}
                      <FaArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Quick answers to common customer inquiries
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 overflow-hidden border border-gray-100 dark:border-gray-700"
                >
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                        <FaQuestionCircle className="text-green-600 dark:text-green-400" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                        {faq.question}
                      </h3>
                    </div>
                    {activeFAQ === index ? (
                      <FaChevronUp className="text-green-600 dark:text-green-400 flex-shrink-0" />
                    ) : (
                      <FaChevronDown className="text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  {activeFAQ === index && (
                    <div className="px-6 pb-6">
                      <div className="pl-14 pt-4">
                        <p className="text-gray-600 dark:text-gray-300">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <a
                href="/faq"
                className="group inline-flex items-center space-x-2 text-green-600 dark:text-green-400 font-semibold text-lg hover:text-green-700 dark:hover:text-green-300"
              >
                <span>View Complete FAQ</span>
                <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Global Support Network */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-emerald-950 rounded-3xl p-8 md:p-12 text-white">
              <div className="flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-1">
                  <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
                    <FaHeadset className="text-yellow-300" />
                    <span className="font-medium">Global Support Network</span>
                  </div>
                  
                  <h2 className="text-3xl md:text-4xl font-bold mb-8">
                    Worldwide Assistance, Local Expertise
                  </h2>
                  
                  <p className="text-green-100 dark:text-green-200 text-lg mb-10 max-w-2xl">
                    No matter where you are in the world, our multilingual team is here to help. 
                    We provide localized support tailored to your region and time zone.
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                      <div className="text-3xl font-bold mb-2">50+</div>
                      <div className="text-green-200">Countries Served</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                      <div className="text-3xl font-bold mb-2">5</div>
                      <div className="text-green-200">Languages Supported</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                      <div className="text-3xl font-bold mb-2">24/7</div>
                      <div className="text-green-200">Global Support</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                      <div className="text-3xl font-bold mb-2">98%</div>
                      <div className="text-green-200">Satisfaction Rate</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                    <h3 className="text-2xl font-bold mb-6 text-center">Support Languages</h3>
                    <div className="flex flex-wrap justify-center gap-4 mb-8">
                      <span className="bg-white text-green-700 px-6 py-3 rounded-full font-semibold">English</span>
                      <span className="bg-white/20 px-6 py-3 rounded-full font-semibold">Swahili</span>
                      <span className="bg-white/20 px-6 py-3 rounded-full font-semibold">French</span>
                      <span className="bg-white/20 px-6 py-3 rounded-full font-semibold">Arabic</span>
                      <span className="bg-white/20 px-6 py-3 rounded-full font-semibold">Chinese</span>
                    </div>
                    <div className="text-center">
                      <div className="text-6xl mb-6">🌐</div>
                      <p className="text-green-200">
                        Localized support for every region
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;