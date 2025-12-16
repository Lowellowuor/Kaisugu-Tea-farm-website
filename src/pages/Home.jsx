import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaGlobe, 
  FaShippingFast, 
  FaShieldAlt, 
  FaStar, 
  FaArrowRight,
  FaPlayCircle,
  FaMapMarkerAlt,
  FaAward,
  FaHeart,
  FaUsers,
  FaTrophy,
  FaClock,
  FaCheckCircle,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaSearch,
  FaFilter,
  FaChevronDown,
  FaShoppingBag,
  FaGift,
  FaCalendarAlt,
  FaChartLine,
  FaSeedling,
  FaRecycle,
  FaHandsHelping,
  FaMoneyBillWave,
  FaMoon,
  FaSun,
  FaShoppingCart
} from 'react-icons/fa';

const Home = () => {
  const [activeCurrency, setActiveCurrency] = useState('USD');
  const [selectedLanguage, setSelectedLanguage] = useState('EN');
  const [activeTeaType, setActiveTeaType] = useState('all');
  const [showTeaQuiz, setShowTeaQuiz] = useState(false);
  const [subscriptionPlan, setSubscriptionPlan] = useState('monthly');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Toggle dark mode
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  // International features
  const currencies = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
    { code: 'KES', symbol: 'KSh', name: 'Kenyan Shilling' },
  ];

  const languages = [
    { code: 'EN', name: 'English', flag: '🇬🇧' },
    { code: 'SW', name: 'Swahili', flag: '🇰🇪' },
    { code: 'FR', name: 'French', flag: '🇫🇷' },
    { code: 'AR', name: 'Arabic', flag: '🇦🇪' },
    { code: 'ZH', name: 'Chinese', flag: '🇨🇳' },
  ];

  const teaTypes = [
    { id: 'all', name: 'All Teas', icon: '🍵' , path: '/teas/all'},
    { id: 'black', name: 'Black Tea', icon: '🫖', path: '/black-tea' },
    { id: 'green', name: 'Green Tea', icon: '🌿' },
    { id: 'purple', name: 'Purple Tea', icon: '💜' },
    { id: 'white', name: 'White Tea', icon: '⚪' },
    { id: 'herbal', name: 'Herbal', icon: '🌼' },
  ];

  // Global shipping info
  const shippingDestinations = [
    { country: 'USA', delivery: '3-5 days', freeOver: 50 },
    { country: 'UK', delivery: '4-7 days', freeOver: 45 },
    { country: 'Germany', delivery: '5-8 days', freeOver: 55 },
    { country: 'UAE', delivery: '2-4 days', freeOver: 40 },
    { country: 'Japan', delivery: '7-10 days', freeOver: 60 },
  ];

  // Featured products with international pricing
  const featuredProducts = [
    {
      id: 1,
      name: "Kericho Gold Premium",
      description: "Award-winning black tea with golden tips",
      category: "black",
      image: "🫖",
      ratings: 4.9,
      reviewCount: 234,
      prices: {
        USD: 24.99,
        EUR: 22.99,
        GBP: 19.99,
        KES: 3200
      },
      badges: ['Best Seller', 'Award 2024'],
      origin: "Kericho Highlands",
      tastingNotes: ["Malty", "Honey", "Citrus"],
      stock: 42
    },
    {
      id: 2,
      name: "Purple Tea Limited Edition",
      description: "Rare antioxidant-rich purple tea leaves",
      category: "purple",
      image: "💜",
      ratings: 4.8,
      reviewCount: 156,
      prices: {
        USD: 34.99,
        EUR: 32.99,
        GBP: 28.99,
        KES: 4500
      },
      badges: ['Limited', 'Organic'],
      origin: "Single Estate",
      tastingNotes: ["Floral", "Berry", "Earthy"],
      stock: 18
    },
    {
      id: 3,
      name: "Green Tea Ceremony Grade",
      description: "Hand-picked first flush green tea",
      category: "green",
      image: "🌿",
      ratings: 4.7,
      reviewCount: 189,
      prices: {
        USD: 28.99,
        EUR: 26.99,
        GBP: 23.99,
        KES: 3800
      },
      badges: ['Premium', 'Fresh'],
      origin: "High Altitude",
      tastingNotes: ["Grassy", "Sweet", "Umami"],
      stock: 56
    },
    {
      id: 4,
      name: "Tea Connoisseur Collection",
      description: "Curated set of our finest teas",
      category: "gift",
      image: "🎁",
      ratings: 5.0,
      reviewCount: 89,
      prices: {
        USD: 89.99,
        EUR: 82.99,
        GBP: 74.99,
        KES: 12000
      },
      badges: ['Gift Ready', 'Popular'],
      origin: "Mixed Selection",
      tastingNotes: ["Varied", "Complex", "Balanced"],
      stock: 25
    },
  ];

  // International certifications
  const certifications = [
    { name: "USDA Organic", icon: "🌱", description: "Certified organic by USDA" },
    { name: "Fair Trade", icon: "🤝", description: "Fair trade certified" },
    { name: "Rainforest Alliance", icon: "🌳", description: "Sustainably farmed" },
    { name: "ISO 22000", icon: "🏆", description: "Food safety certified" },
    { name: "Halal Certified", icon: "☪️", description: "Halal certified" },
    { name: "Kosher Certified", icon: "✡️", description: "Kosher certified" },
  ];

  // Global testimonials
  const testimonials = [
    {
      name: "Sarah M.",
      location: "New York, USA",
      text: "The Kericho Gold tea is exceptional. It arrives fresh every time, and the quality rivals teas costing twice as much.",
      rating: 5,
      flag: "🇺🇸"
    },
    {
      name: "Ahmed R.",
      location: "Dubai, UAE",
      text: "As someone who's tried teas worldwide, Kaisugu's purple tea is unique. The international shipping was surprisingly fast.",
      rating: 5,
      flag: "🇦🇪"
    },
    {
      name: "Marie L.",
      location: "Paris, France",
      text: "Beautiful packaging and exquisite taste. My French tea-drinking friends were impressed by the quality from Kenya.",
      rating: 5,
      flag: "🇫🇷"
    },
    {
      name: "Kenji T.",
      location: "Tokyo, Japan",
      text: "The attention to detail in processing is evident. This tea deserves its place among world-class teas.",
      rating: 5,
      flag: "🇯🇵"
    },
  ];

  // Subscription plans
  const subscriptionPlans = [
    {
      name: "Tea Explorer",
      price: { USD: 24.99, EUR: 22.99, GBP: 19.99, KES: 3200 },
      frequency: "monthly",
      features: ["2 teas monthly", "Free shipping", "Brewing guide", "Member discount"],
      popular: false
    },
    {
      name: "Tea Connoisseur",
      price: { USD: 44.99, EUR: 41.99, GBP: 37.99, KES: 5800 },
      frequency: "monthly",
      features: ["4 teas monthly", "Free shipping worldwide", "Exclusive blends", "Early access", "Tea tasting kit"],
      popular: true
    },
    {
      name: "Tea Master",
      price: { USD: 79.99, EUR: 74.99, GBP: 67.99, KES: 10500 },
      frequency: "monthly",
      features: ["6 teas monthly", "Priority shipping", "All exclusive blends", "Virtual tea sessions", "Gift packages"],
      popular: false
    },
  ];

  const currentCurrency = currencies.find(c => c.code === activeCurrency);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
      {/* Global Header Bar */}
      <div className="bg-gradient-to-r from-green-800 to-green-900 dark:from-green-900 dark:to-green-950 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-2 md:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <FaShippingFast className="text-green-300" />
                <span className="text-sm font-medium">Free shipping to 50+ countries</span>
              </div>
              <div className="hidden md:flex items-center space-x-2">
                <FaClock className="text-green-300" />
                <span className="text-sm">24/7 Customer Support</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-6">
              {/* Currency Selector */}
              <div className="relative group">
                <button className="flex items-center space-x-2 text-sm hover:text-green-300 transition-colors">
                  <span>{currentCurrency.symbol} {currentCurrency.code}</span>
                  <FaChevronDown className="w-3 h-3" />
                </button>
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-200 dark:border-gray-700">
                  {currencies.map((currency) => (
                    <button
                      key={currency.code}
                      onClick={() => setActiveCurrency(currency.code)}
                      className={`w-full text-left px-4 py-3 hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors flex justify-between items-center ${
                        activeCurrency === currency.code ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold' : ''
                      }`}
                    >
                      <span>{currency.name}</span>
                      <span className="font-mono">{currency.symbol} {currency.code}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Language Selector */}
              <div className="relative group">
                <button className="flex items-center space-x-2 text-sm hover:text-green-300 transition-colors">
                  <span>{languages.find(l => l.code === selectedLanguage)?.flag} {selectedLanguage}</span>
                  <FaChevronDown className="w-3 h-3" />
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-200 dark:border-gray-700">
                  {languages.map((language) => (
                    <button
                      key={language.code}
                      onClick={() => setSelectedLanguage(language.code)}
                      className={`w-full text-left px-4 py-3 hover:bg-green-50 dark:hover:bg-green-900/30 transition-colors ${
                        selectedLanguage === language.code ? 'bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-semibold' : ''
                      }`}
                    >
                      <span className="mr-2">{language.flag}</span>
                      {language.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <button
                onClick={() => {
                  setIsDarkMode(!isDarkMode);
                  document.documentElement.classList.toggle('dark');
                }}
                className="p-1.5 rounded-full hover:bg-white/10 transition-colors"
                aria-label="Toggle dark mode"
              >
                {isDarkMode ? (
                  <FaSun className="w-4 h-4 text-yellow-400" />
                ) : (
                  <FaMoon className="w-4 h-4 text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-green-700 dark:from-green-950 dark:via-green-900 dark:to-green-800 text-white">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
        </div>

        <div className="relative container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <FaLeaf className="text-green-300" />
                  <span className="text-sm">Since 1990 • Kericho, Kenya</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  Premium Tea from <br />
                  <span className="text-yellow-300 dark:text-yellow-400">Kenya's Heartland</span>
                </h1>
                
                <p className="text-xl text-green-100 dark:text-green-200 mb-8 max-w-2xl">
                  Single-origin, hand-picked tea from the fertile highlands of Kericho. 
                  Sustainably grown, ethically sourced, and delivered fresh to your doorstep worldwide.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                  <Link 
                    to="/shop" 
                    className="group inline-flex items-center justify-center px-8 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all hover:scale-105 shadow-lg"
                  >
                    Shop Collection
                    <FaArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
                  </Link>
                  
                  <Link 
                    to="/Seasonal-collection"
                    className="group inline-flex items-center justify-center px-8 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all border border-white/20"
                  >
                    <FaCalendarAlt className="mr-2" />
                    Seasonal Collection
                  </Link>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap items-center gap-6">
                  <div className="flex items-center space-x-2">
                    <FaShieldAlt className="text-green-300" />
                    <span className="text-sm">Secure Checkout</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaCheckCircle className="text-green-300" />
                    <span className="text-sm">30-Day Guarantee</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaGlobe className="text-green-300" />
                    <span className="text-sm">Global Shipping</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FaShoppingCart className="text-green-300" />
                    <span className="text-sm">Free Shipping Over $50</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-800/80 to-green-600/80 dark:from-green-900/80 dark:to-green-700/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/10">
                    <div className="text-center mb-6">
                      <div className="text-8xl mb-4 animate-pulse">🌍</div>
                      <h3 className="text-2xl font-bold mb-2">Global Tea Community</h3>
                      <p className="text-green-200 dark:text-green-300">Serving tea lovers in 50+ countries</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      {shippingDestinations.slice(0, 4).map((dest, index) => (
                        <div key={index} className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                          <div className="font-bold text-lg">{dest.country}</div>
                          <div className="text-sm text-green-200 dark:text-green-300">{dest.delivery}</div>
                          <div className="text-xs text-green-300 dark:text-green-400">Free over {currentCurrency.symbol}{dest.freeOver}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 hover:-translate-y-2 transition-all duration-300">
                <div className="inline-flex p-3 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-xl mb-4">
                  <FaSeedling className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Sustainable Farming</h3>
                <p className="text-gray-600 dark:text-gray-400">Organic practices that protect Kericho's ecosystem</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 hover:-translate-y-2 transition-all duration-300">
                <div className="inline-flex p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-xl mb-4">
                  <FaHandsHelping className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Fair Trade</h3>
                <p className="text-gray-600 dark:text-gray-400">Supporting 150+ local farming families</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 hover:-translate-y-2 transition-all duration-300">
                <div className="inline-flex p-3 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-xl mb-4">
                  <FaRecycle className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Eco Packaging</h3>
                <p className="text-gray-600 dark:text-gray-400">100% compostable and plastic-free materials</p>
              </div>
              
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700 hover:shadow-2xl dark:hover:shadow-gray-900/50 hover:-translate-y-2 transition-all duration-300">
                <div className="inline-flex p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded-xl mb-4">
                  <FaAward className="text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">Award Winning</h3>
                <p className="text-gray-600 dark:text-gray-400">International tea competition gold medals</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-2">
                  International Best Sellers
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Most loved by our global community
                </p>
              </div>
              
              <div className="mt-4 md:mt-0">
                <div className="flex flex-wrap gap-2">
                  {teaTypes.map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setActiveTeaType(type.id)}
                      className={`px-4 py-2 rounded-full transition-all ${
                        activeTeaType === type.id
                          ? 'bg-green-600 dark:bg-green-700 text-white'
                          : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }`}
                    >
                      <span className="mr-2">{type.icon}</span>
                      {type.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div
                  key={product.id}
                  className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                >
                  <div className="relative h-56 bg-gradient-to-br from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20 flex items-center justify-center">
                    <div className="text-7xl transform group-hover:scale-110 transition-transform duration-500">
                      {product.image}
                    </div>
                    
                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                      {product.badges.map((badge, idx) => (
                        <span
                          key={idx}
                          className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm text-green-700 dark:text-green-400 text-xs font-semibold px-3 py-1 rounded-full"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                    
                    <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full p-2">
                      <div className="flex items-center">
                        <FaStar className="text-yellow-500 mr-1" />
                        <span className="font-bold dark:text-white">{product.ratings}</span>
                        <span className="text-xs text-gray-600 dark:text-gray-400 ml-1">({product.reviewCount})</span>
                      </div>
                    </div>
                    
                    {product.stock < 30 && (
                      <div className="absolute bottom-4 left-4 right-4">
                        <div className="bg-red-500/90 dark:bg-red-600/90 text-white text-xs font-semibold px-3 py-1 rounded-full text-center">
                          Only {product.stock} left in stock
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-6">
                    <div className="mb-3">
                      <p className="text-sm text-green-600 dark:text-green-400 font-semibold uppercase tracking-wider">
                        {product.category} • {product.origin}
                      </p>
                      <h3 className="text-xl font-bold text-gray-800 dark:text-white mt-1">{product.name}</h3>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{product.description}</p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.tastingNotes.map((note, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                          {currentCurrency.symbol} {product.prices[activeCurrency]}
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">per 100g • Free shipping available</p>
                      </div>
                      
                      <Link
                        to={`/product/${product.id}`}
                        className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 bg-green-500 dark:bg-green-600 text-white p-3 rounded-full hover:bg-green-600 dark:hover:bg-green-700"
                        aria-label={`View ${product.name}`}
                      >
                        <FaShoppingBag />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 text-white rounded-lg hover:from-green-700 hover:to-green-800 dark:hover:from-green-800 dark:hover:to-green-900 transition-all shadow-lg hover:shadow-xl"
              >
                <FaArrowRight className="w-4 h-4 mr-2 transform rotate-180" />
                View All Products
                <FaArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* International Certifications */}
      <section className="py-16 bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                Globally Recognized & Certified
              </h2>
              <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
                Meeting the highest international standards for quality, safety, and sustainability
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/30 hover:shadow-xl dark:hover:shadow-gray-900/50 transition-shadow border border-gray-100 dark:border-gray-700"
                >
                  <div className="text-4xl mb-4">{cert.icon}</div>
                  <h3 className="font-semibold text-gray-800 dark:text-white mb-2">{cert.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{cert.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Global Testimonials */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-4">
                Loved Around the World
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                What our international customers are saying
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700">
                  <div className="flex items-center mb-4">
                    <div className="text-2xl mr-3">{testimonial.flag}</div>
                    <div>
                      <h4 className="font-bold text-gray-800 dark:text-white">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-500" />
                    ))}
                  </div>
                  
                  <p className="text-gray-700 dark:text-gray-300 italic">"{testimonial.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Plans */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-green-950 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                Global Tea Subscription
              </h2>
              <p className="text-green-100 dark:text-green-200 text-lg">
                Curated teas delivered worldwide every month
              </p>
            </div>

            <div className="flex justify-center mb-8">
              <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full p-1 inline-flex">
                <button
                  onClick={() => setSubscriptionPlan('monthly')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    subscriptionPlan === 'monthly' ? 'bg-white text-green-700 dark:bg-green-100 dark:text-green-800' : 'text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setSubscriptionPlan('quarterly')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    subscriptionPlan === 'quarterly' ? 'bg-white text-green-700 dark:bg-green-100 dark:text-green-800' : 'text-white'
                  }`}
                >
                  Quarterly
                </button>
                <button
                  onClick={() => setSubscriptionPlan('annual')}
                  className={`px-6 py-2 rounded-full transition-all ${
                    subscriptionPlan === 'annual' ? 'bg-white text-green-700 dark:bg-green-100 dark:text-green-800' : 'text-white'
                  }`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {subscriptionPlans.map((plan, index) => (
                <div
                  key={index}
                  className={`bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-2xl p-8 border-2 transition-all hover:scale-105 ${
                    plan.popular ? 'border-yellow-500 dark:border-yellow-600 relative' : 'border-white/20'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-yellow-500 dark:bg-yellow-600 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                      MOST POPULAR
                    </div>
                  )}
                  
                  <h3 className="text-2xl font-bold mb-4">{plan.name}</h3>
                  
                  <div className="mb-6">
                    <span className="text-4xl font-bold">
                      {currentCurrency.symbol} {plan.price[activeCurrency]}
                    </span>
                    <span className="text-green-200 dark:text-green-300"> / month</span>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center">
                        <FaCheckCircle className="text-green-300 mr-3" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <button className="w-full bg-white dark:bg-green-100 text-green-700 dark:text-green-800 py-3 rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-green-200 transition-colors">
                    Subscribe Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-green-600 to-green-800 dark:from-green-900 dark:to-green-950 rounded-3xl p-8 md:p-12 text-white text-center border border-green-700 dark:border-green-800">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Experience World-Class Kenyan Tea?
              </h2>
              <p className="text-green-100 dark:text-green-200 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of international tea lovers who trust Kaisugu for premium, 
                single-origin tea from Kericho's fertile highlands.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  to="/shop"
                  className="bg-yellow-500 dark:bg-yellow-600 text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-colors"
                >
                  Shop All Teas
                </Link>
                <Link
                  to="/Seasonal-collection"
                  className="bg-white/10 dark:bg-white/5 backdrop-blur-sm text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white/20 dark:hover:bg-white/10 transition-colors border border-white/20"
                >
                  <FaCalendarAlt className="inline mr-2" />
                  Seasonal Collection
                </Link>
              </div>
              
              <p className="text-green-200 dark:text-green-300 text-sm mt-6">
                Free worldwide shipping • 30-day money-back guarantee • 24/7 customer support
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;