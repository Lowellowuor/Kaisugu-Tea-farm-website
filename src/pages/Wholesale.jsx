import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaBuilding,
  FaUsers,
  FaTruck,
  FaChartLine,
  FaShieldAlt,
  FaCertificate,
  FaGlobe,
  FaHeadset,
  FaBoxOpen,
  FaPercent,
  FaClipboardCheck,
  FaFileContract,
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaArrowRight,
  FaCheckCircle,
  FaLeaf,
  FaShoppingBag,
  FaCalculator,
  FaGift,
  FaChevronDown,
  FaChevronUp,
  FaCrown,
  FaAward,
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaGlobeAmericas,
  FaHandshake,
  FaSyncAlt,
  FaShippingFast,
  FaQrcode,
  FaThermometerHalf,
  FaSeedling,
  FaRecycle,
  FaHandsHelping,
  FaMoneyBillWave,
  FaCog,
  FaTags,
  FaWarehouse,
  FaBalanceScale
} from 'react-icons/fa';

const Wholesale = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    country: '',
    businessType: '',
    monthlyVolume: '',
    productsOfInterest: [],
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [activeFAQ, setActiveFAQ] = useState(null);

  const businessTypes = [
    'Hotel/Restaurant/Cafe',
    'Retail Store',
    'Online Retailer',
    'Supermarket Chain',
    'Corporate Gifting',
    'Tea Room/Cafe',
    'Distributor',
    'Other'
  ];

  const products = [
    { id: 'black', name: 'Black Tea', icon: '🫖', color: 'bg-amber-50 dark:bg-amber-900/20' },
    { id: 'green', name: 'Green Tea', icon: '🌿', color: 'bg-emerald-50 dark:bg-emerald-900/20' },
    { id: 'purple', name: 'Purple Tea', icon: '💜', color: 'bg-purple-50 dark:bg-purple-900/20' },
    { id: 'white', name: 'White Tea', icon: '⚪', color: 'bg-gray-50 dark:bg-gray-900/20' },
    { id: 'herbal', name: 'Herbal Blends', icon: '🌼', color: 'bg-rose-50 dark:bg-rose-900/20' },
    { id: 'gift', name: 'Gift Sets', icon: '🎁', color: 'bg-pink-50 dark:bg-pink-900/20' },
    { id: 'private', name: 'Private Label', icon: '🏷️', color: 'bg-blue-50 dark:bg-blue-900/20' },
    { id: 'custom', name: 'Custom Blends', icon: '✨', color: 'bg-yellow-50 dark:bg-yellow-900/20' }
  ];

  const volumeOptions = [
    { value: 'less-10', label: 'Less than 10kg/month', icon: '📦' },
    { value: '10-50', label: '10-50kg/month', icon: '📊' },
    { value: '50-200', label: '50-200kg/month', icon: '🚚' },
    { value: '200-500', label: '200-500kg/month', icon: '🌍' },
    { value: '500-plus', label: '500kg+/month', icon: '🏭' }
  ];

  const benefits = [
    {
      icon: <FaPercent className="text-3xl" />,
      title: "Volume-Based Pricing",
      description: "Competitive wholesale rates with tiered discounts for larger orders",
      color: "from-green-500 to-emerald-500",
      bg: "bg-green-50 dark:bg-green-900/20"
    },
    {
      icon: <FaTruck className="text-3xl" />,
      title: "Global Logistics",
      description: "Door-to-door shipping to 50+ countries with consolidated shipments",
      color: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50 dark:bg-blue-900/20"
    },
    {
      icon: <FaCertificate className="text-3xl" />,
      title: "Quality Assurance",
      description: "Batch tracking, certificates of analysis, and consistent premium quality",
      color: "from-purple-500 to-pink-500",
      bg: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      icon: <FaFileContract className="text-3xl" />,
      title: "Flexible Terms",
      description: "Net 30/60 payment terms, flexible MOQs for established partners",
      color: "from-yellow-500 to-orange-500",
      bg: "bg-yellow-50 dark:bg-yellow-900/20"
    },
    {
      icon: <FaBoxOpen className="text-3xl" />,
      title: "Private Labeling",
      description: "Complete branding solutions with custom packaging and exclusive blends",
      color: "from-indigo-500 to-purple-500",
      bg: "bg-indigo-50 dark:bg-indigo-900/20"
    },
    {
      icon: <FaHeadset className="text-3xl" />,
      title: "Dedicated Support",
      description: "Personal account manager and priority customer service 24/7",
      color: "from-rose-500 to-pink-500",
      bg: "bg-rose-50 dark:bg-rose-900/20"
    }
  ];

  const clientTypes = [
    {
      type: "Hospitality",
      examples: ["Hotels", "Restaurants", "Cafes", "Resorts", "Spas"],
      icon: "🏨",
      color: "bg-gradient-to-r from-amber-500 to-orange-500",
      count: "150+ Partners"
    },
    {
      type: "Retail",
      examples: ["Specialty Stores", "Supermarkets", "Online Retailers", "Boutiques"],
      icon: "🛒",
      color: "bg-gradient-to-r from-emerald-500 to-teal-500",
      count: "200+ Partners"
    },
    {
      type: "Corporate",
      examples: ["Office Supplies", "Corporate Gifting", "Employee Wellness", "Events"],
      icon: "🏢",
      color: "bg-gradient-to-r from-blue-500 to-cyan-500",
      count: "100+ Partners"
    },
    {
      type: "Wellness",
      examples: ["Health Centers", "Yoga Studios", "Retreats", "Nutritionists"],
      icon: "🧘",
      color: "bg-gradient-to-r from-purple-500 to-pink-500",
      count: "50+ Partners"
    }
  ];

  const faqs = [
    {
      question: "What is the minimum order quantity?",
      answer: "Our standard MOQ is 10kg per tea type for bulk orders. For private labeling, the MOQ is 50 units per SKU. We're flexible and can discuss lower quantities for new business relationships to help you get started."
    },
    {
      question: "Do you offer private labeling?",
      answer: "Yes! We offer comprehensive private labeling services including custom packaging design, exclusive blends, and your branding on all materials. Our design team will work with you to create packaging that reflects your brand identity. MOQ for private label is 50 units."
    },
    {
      question: "What shipping options are available?",
      answer: "We ship worldwide via DHL, FedEx, UPS, and sea freight. For large orders, we offer FOB Mombasa with competitive rates. Lead times are 7-14 days for air freight and 30-45 days for sea freight. All shipments include full documentation and tracking."
    },
    {
      question: "What certifications do you have?",
      answer: "We are certified organic (USDA, EU), Fair Trade, Rainforest Alliance, ISO 22000, and provide Halal and Kosher certificates upon request. We also comply with FDA and EU food safety regulations. All necessary documentation is included with shipments."
    },
    {
      question: "Can you create custom tea blends?",
      answer: "Absolutely! Our tea masters can create exclusive blends tailored to your specifications. Whether you need a signature blend for your cafe or a special formulation for your brand, we have the expertise to bring your vision to life. MOQ for custom blends is 25kg."
    },
    {
      question: "What payment terms do you offer?",
      answer: "We offer flexible payment terms including 30% deposit with balance before shipment, Net 30 for established partners, and LC at sight for new relationships. We accept bank transfers, credit cards, and PayPal for smaller orders."
    }
  ];

  const packagingOptions = [
    {
      type: "Bulk Packaging",
      options: ["1kg vacuum packs", "5kg foil bags", "25kg food-grade bags"],
      icon: "📦",
      bestFor: "Large volume users, manufacturers"
    },
    {
      type: "Retail Ready",
      options: ["100g tins", "Tea bags (individually wrapped)", "Gift boxes", "Display units"],
      icon: "🏪",
      bestFor: "Retail stores, boutiques"
    },
    {
      type: "Custom Solutions",
      options: ["Private label packaging", "Custom shapes/sizes", "Sustainable materials", "Bespoke design"],
      icon: "✨",
      bestFor: "Brands, exclusive partnerships"
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Wholesale inquiry:', formData);
    setSubmitted(true);
    
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        companyName: '',
        contactName: '',
        email: '',
        phone: '',
        country: '',
        businessType: '',
        monthlyVolume: '',
        productsOfInterest: [],
        message: ''
      });
    }, 5000);
  };

  const handleProductToggle = (productId) => {
    setFormData(prev => ({
      ...prev,
      productsOfInterest: prev.productsOfInterest.includes(productId)
        ? prev.productsOfInterest.filter(id => id !== productId)
        : [...prev.productsOfInterest, productId]
    }));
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
                  <FaBuilding className="text-green-300" />
                  <span className="text-sm">B2B Solutions • Since 1990</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  Premium Tea <br />
                  <span className="text-yellow-300 dark:text-yellow-400">Wholesale Partnerships</span>
                </h1>
                
                <p className="text-xl text-green-100 dark:text-green-200 mb-10 max-w-2xl">
                  Partner with Kenya's finest tea estate. Direct sourcing, competitive pricing, 
                  and comprehensive B2B solutions for businesses worldwide.
                </p>
                
                <div className="flex flex-wrap items-center gap-8">
                  <button
                    onClick={() => document.getElementById('wholesale-form').scrollIntoView({ behavior: 'smooth' })}
                    className="group inline-flex items-center space-x-3 px-8 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all hover:scale-105 shadow-lg"
                  >
                    <FaCalculator />
                    <span>Request Wholesale Pricing</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <FaGlobe className="text-green-300" />
                      <span className="text-sm">50+ Countries</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaUsers className="text-green-300" />
                      <span className="text-sm">500+ Partners</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaClock className="text-green-300" />
                      <span className="text-sm">24h Response</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-800/80 to-emerald-700/80 dark:from-green-900/80 dark:to-emerald-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/10">
                    <div className="text-center mb-8">
                      <div className="text-8xl mb-6 animate-pulse">🤝</div>
                      <h3 className="text-2xl font-bold mb-3">Partner Benefits</h3>
                      <p className="text-green-200 dark:text-green-300">Exclusive wholesale advantages</p>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Minimum Order', value: '10kg', icon: '📦' },
                        { label: 'Lead Time', value: '7-14 Days', icon: '⏱️' },
                        { label: 'Payment Terms', value: 'Net 30', icon: '💳' },
                        { label: 'Private Label', value: 'Available', icon: '🏷️' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                          <div className="flex items-center space-x-3">
                            <span className="text-xl">{item.icon}</span>
                            <span className="font-medium">{item.label}</span>
                          </div>
                          <span className="font-bold text-yellow-300">{item.value}</span>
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

      {/* Benefits Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Comprehensive B2B Solutions
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                Everything your business needs to succeed with premium Kenyan tea
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className={`${benefit.bg} rounded-2xl p-8 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2`}
                >
                  <div className={`inline-flex p-4 bg-gradient-to-r ${benefit.color} text-white rounded-2xl mb-6`}>
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Trusted by Industry Leaders
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Serving diverse businesses across multiple sectors worldwide
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {clientTypes.map((client, index) => (
                <div
                  key={index}
                  className="group bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                >
                  <div className={`${client.color} w-16 h-16 rounded-2xl flex items-center justify-center text-white text-3xl mb-6`}>
                    {client.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
                    {client.type}
                  </h3>
                  <ul className="space-y-2 mb-6">
                    {client.examples.map((example, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300">
                        <FaCheckCircle className="text-green-500 mr-2" />
                        {example}
                      </li>
                    ))}
                  </ul>
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                    <div className="text-green-600 dark:text-green-400 font-bold">
                      {client.count}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Product Selection & Packaging */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Premium Products & Flexible Packaging
              </h2>
              <p className="text-gray-600 dark:text-gray-300">
                Available in bulk quantities with customized solutions for your business
              </p>
            </div>

            {/* Product Selection */}
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
                Select Your Tea Interests
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                {products.map((product) => (
                  <button
                    key={product.id}
                    onClick={() => handleProductToggle(product.id)}
                    className={`flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 border-2 ${
                      formData.productsOfInterest.includes(product.id)
                        ? `${product.color} border-green-500 scale-105 shadow-lg`
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-green-500'
                    }`}
                  >
                    <span className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">
                      {product.icon}
                    </span>
                    <span className="text-sm font-medium text-gray-800 dark:text-white text-center">
                      {product.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Packaging Options */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 p-8">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-8 text-center">
                Packaging Solutions
              </h3>
              <div className="grid md:grid-cols-3 gap-8">
                {packagingOptions.map((option, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-gray-50 to-white dark:from-gray-900/50 dark:to-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700"
                  >
                    <div className="text-5xl mb-4 text-center">{option.icon}</div>
                    <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-4 text-center">
                      {option.type}
                    </h4>
                    <ul className="space-y-2 mb-6">
                      {option.options.map((item, idx) => (
                        <li key={idx} className="flex items-center text-gray-600 dark:text-gray-300">
                          <FaCheckCircle className="text-green-500 mr-2" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      <span className="font-semibold">Best for:</span> {option.bestFor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inquiry Form */}
      <section id="wholesale-form" className="py-16 bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-emerald-950 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {submitted ? (
              <div className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white rounded-2xl p-8 text-center shadow-2xl">
                <div className="text-8xl mb-6 animate-pulse">🎉</div>
                <h2 className="text-3xl font-bold mb-6">Thank You for Your Interest!</h2>
                <p className="text-gray-600 dark:text-gray-300 mb-8 text-lg">
                  Your wholesale inquiry has been received. Our business development 
                  team will contact you within 24 hours with custom pricing and 
                  partnership information.
                </p>
                <div className="bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20 rounded-xl p-6 mb-8">
                  <div className="flex items-center justify-center space-x-4">
                    <FaEnvelope className="text-green-600 dark:text-green-400" />
                    <span className="font-semibold">wholesale@kaisugutea.com</span>
                  </div>
                </div>
                <Link
                  to="/contact"
                  className="inline-flex items-center space-x-2 text-green-600 dark:text-green-400 font-semibold hover:text-green-700 dark:hover:text-green-300"
                >
                  <span>Contact us for immediate assistance</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
              </div>
            ) : (
              <>
                <div className="text-center mb-12">
                  <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
                    <FaCalculator className="text-yellow-300" />
                    <span className="font-medium">Custom Wholesale Quote</span>
                  </div>
                  <h2 className="text-4xl font-bold mb-6">
                    Request Partnership Details
                  </h2>
                  <p className="text-green-100 dark:text-green-200 text-lg">
                    Complete the form below for personalized wholesale pricing and terms
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Your company name"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Contact Person *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Your full name"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="business@example.com"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="+1 234 567 8900"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Country *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.country}
                        onChange={(e) => setFormData({...formData, country: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                        placeholder="Your country"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium mb-3">
                        Business Type *
                      </label>
                      <select
                        required
                        value={formData.businessType}
                        onChange={(e) => setFormData({...formData, businessType: e.target.value})}
                        className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      >
                        <option value="">Select business type</option>
                        {businessTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-4">
                      Estimated Monthly Volume *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                      {volumeOptions.map((volume) => (
                        <button
                          key={volume.value}
                          type="button"
                          onClick={() => setFormData({...formData, monthlyVolume: volume.value})}
                          className={`flex flex-col items-center p-4 rounded-xl transition-all ${
                            formData.monthlyVolume === volume.value
                              ? 'bg-yellow-500 text-gray-900 scale-105 shadow-lg'
                              : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          <span className="text-2xl mb-2">{volume.icon}</span>
                          <span className="text-sm text-center">{volume.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-4">
                      Products of Interest *
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {products.map((product) => (
                        <button
                          key={product.id}
                          type="button"
                          onClick={() => handleProductToggle(product.id)}
                          className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                            formData.productsOfInterest.includes(product.id)
                              ? 'bg-yellow-500 text-gray-900'
                              : 'bg-white/10 hover:bg-white/20'
                          }`}
                        >
                          <span className="text-2xl">{product.icon}</span>
                          <span>{product.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Additional Information
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows="4"
                      className="w-full px-6 py-4 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                      placeholder="Tell us about your specific requirements, packaging needs, target market, or any other details..."
                    />
                  </div>

                  <div className="flex items-start space-x-4 p-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl">
                    <input
                      type="checkbox"
                      required
                      className="w-5 h-5 rounded mt-1"
                    />
                    <label className="text-sm">
                      I agree to receive wholesale pricing, business communications, and partnership information from Kaisugu Tea. We respect your privacy and will never share your information.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full group bg-yellow-500 dark:bg-yellow-600 text-gray-900 py-5 rounded-xl font-bold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center space-x-3"
                  >
                    <FaCalculator />
                    <span>Request Wholesale Pricing</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Wholesale Partnership FAQ
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Common questions from our business partners
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-gray-900/30 overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white pr-8">
                      {faq.question}
                    </h3>
                    {activeFAQ === index ? (
                      <FaChevronUp className="text-green-600 dark:text-green-400 flex-shrink-0" />
                    ) : (
                      <FaChevronDown className="text-gray-400 flex-shrink-0" />
                    )}
                  </button>
                  
                  {activeFAQ === index && (
                    <div className="px-6 pb-6">
                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <p className="text-gray-600 dark:text-gray-300">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 text-white rounded-full px-6 py-3 mb-8">
                <FaHandshake className="text-yellow-300" />
                <span className="font-medium">Business Development Team</span>
              </div>
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                Connect With Our Specialists
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg">
                Contact our wholesale team for personalized partnership discussions
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 text-center">
                <div className="inline-flex p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl mb-6">
                  <FaPhoneAlt className="text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Direct Call</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">Speak directly with our business development manager</p>
                <a
                  href="tel:+254700123456"
                  className="inline-flex items-center justify-center bg-green-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors shadow-md hover:shadow-lg"
                >
                  <FaPhoneAlt className="mr-2" />
                  +254 700 123 456
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Mon-Fri, 8AM-5PM EAT • Immediate assistance
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 text-center">
                <div className="inline-flex p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-2xl mb-6">
                  <FaEnvelope className="text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Email</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">For detailed inquiries and documentation requests</p>
                <a
                  href="mailto:wholesale@kaisugutea.com"
                  className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
                >
                  <FaEnvelope className="mr-2" />
                  wholesale@kaisugutea.com
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  Response within 24 hours • Comprehensive support
                </p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700 text-center">
                <div className="inline-flex p-4 bg-gradient-to-r from-green-500 to-whatsapp-green text-white rounded-2xl mb-6">
                  <FaWhatsapp className="text-3xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-4">WhatsApp Business</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">Quick chat for urgent matters and instant quotes</p>
                <a
                  href="https://wa.me/254700123456"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-whatsapp-green text-white px-8 py-3 rounded-full font-semibold hover:bg-whatsapp-green-dark transition-colors shadow-md hover:shadow-lg"
                >
                  <FaWhatsapp className="mr-2" />
                  Start Business Chat
                </a>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-4">
                  24/7 availability • File sharing available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-emerald-950 rounded-3xl p-8 md:p-12 text-white text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
                <FaCrown className="text-yellow-300" />
                <span className="font-medium">Premium Partnership</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Ready to Partner with Kenya's Finest?
              </h2>
              
              <p className="text-green-100 dark:text-green-200 text-lg mb-10 max-w-2xl mx-auto">
                Join 500+ businesses worldwide who trust Kaisugu Tea for premium quality, 
                competitive pricing, and reliable partnerships.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <button
                  onClick={() => document.getElementById('wholesale-form').scrollIntoView({ behavior: 'smooth' })}
                  className="group inline-flex items-center justify-center space-x-3 px-10 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all shadow-lg hover:shadow-xl"
                >
                  <FaCalculator />
                  <span>Request Pricing Now</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
                
                <Link
                  to="/catalog"
                  className="group inline-flex items-center justify-center space-x-3 px-10 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all border border-white/20"
                >
                  <FaBoxOpen />
                  <span>View Product Catalog</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Add WhatsApp green color to Tailwind config (you might need to add this to your config)
const whatsappGreen = {
  'whatsapp-green': '#25D366',
  'whatsapp-green-dark': '#128C7E',
};

export default Wholesale;