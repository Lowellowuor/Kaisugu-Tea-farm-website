import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaShoppingCart, 
  FaStar,
  FaHeart,
  FaEye,
  FaGift,
  FaTag,
  FaShippingFast,
  FaAward,
  FaCheckCircle,
  FaBoxOpen,
  FaRibbon,
  FaCalendarAlt,
  FaRegClock,
  FaUserFriends,
  FaRegCalendarCheck,
  FaPalette,
  FaMagic,
  FaLeaf,
  FaCrown,
  FaGem,
  FaBox,
  FaTshirt,
  FaBookOpen,
  FaFire,
  FaRegHeart,
  FaTools,
  FaMugHot,
  FaTemperatureHigh,
  FaClock,
  FaCrown as FaCrownIcon,
  FaWeight,
  FaRecycle,
  FaShieldAlt
} from 'react-icons/fa';

// Gift set categories - Updated to green theme
const giftSetCategories = [
  {
    id: 'starter',
    name: 'Beginner Kits',
    description: 'Perfect introductions to tea for new enthusiasts',
    icon: '🎯',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    priceRange: '$25-75',
    occasions: ['Birthdays', 'Housewarming', 'Thank You']
  },
  {
    id: 'premium',
    name: 'Premium Collections',
    description: 'Luxury gift sets for the discerning tea lover',
    icon: '👑',
    color: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-800 dark:text-green-300',
    priceRange: '$75-200',
    occasions: ['Anniversaries', 'Corporate Gifts', 'Special Occasions']
  },
  {
    id: 'seasonal',
    name: 'Seasonal Sets',
    description: 'Limited edition sets for holidays and seasons',
    icon: '🎄',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-800 dark:text-teal-300',
    priceRange: '$35-120',
    occasions: ['Christmas', 'Thanksgiving', 'New Year', 'Seasonal']
  },
  {
    id: 'wellness',
    name: 'Wellness Kits',
    description: 'Teas and tools for health and relaxation',
    icon: '🧘',
    color: 'bg-lime-50 dark:bg-lime-900/20',
    textColor: 'text-lime-800 dark:text-lime-300',
    priceRange: '$40-90',
    occasions: ['Get Well', 'Self-Care', 'Stress Relief']
  },
  {
    id: 'world-tour',
    name: 'World Tea Tour',
    description: 'Global tea selections from different regions',
    icon: '🌍',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    priceRange: '$50-150',
    occasions: ['Graduation', 'Retirement', 'Adventure Lovers']
  },
  {
    id: 'corporate',
    name: 'Corporate Gifts',
    description: 'Professional gift sets for businesses',
    icon: '💼',
    color: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-800 dark:text-green-300',
    priceRange: '$45-180',
    occasions: ['Client Gifts', 'Employee Recognition', 'Business']
  },
  {
    id: 'custom',
    name: 'Customizable Sets',
    description: 'Build your own perfect gift combination',
    icon: '🎨',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-800 dark:text-teal-300',
    priceRange: '$30-250',
    occasions: ['All Occasions', 'Personalized']
  },
  {
    id: 'accessory',
    name: 'Tea Accessory Sets',
    description: 'Complete tea brewing tool collections',
    icon: '🫖',
    color: 'bg-lime-50 dark:bg-lime-900/20',
    textColor: 'text-lime-800 dark:text-lime-300',
    priceRange: '$55-180',
    occasions: ['Weddings', 'Housewarming', 'Tea Enthusiasts']
  }
];

// Occasion guide - Updated to green theme
const occasionGuide = [
  {
    occasion: 'Birthday',
    description: 'Celebrate with personalized tea selections',
    recommendations: ['Customizable Sets', 'Premium Collections'],
    budget: '$30-100',
    color: 'bg-gradient-to-r from-emerald-500 to-green-600',
    icon: '🎂'
  },
  {
    occasion: 'Anniversary',
    description: 'Romantic and elegant tea experiences',
    recommendations: ['Premium Collections', 'Limited Edition'],
    budget: '$50-200',
    color: 'bg-gradient-to-r from-green-500 to-teal-600',
    icon: '💝'
  },
  {
    occasion: 'Corporate',
    description: 'Professional gifts for business partners',
    recommendations: ['Corporate Gifts', 'Premium Collections'],
    budget: '$45-180',
    color: 'bg-gradient-to-r from-teal-500 to-emerald-600',
    icon: '💼'
  },
  {
    occasion: 'Get Well',
    description: 'Healing blends for recovery and comfort',
    recommendations: ['Wellness Kits', 'Herbal Collections'],
    budget: '$35-80',
    color: 'bg-gradient-to-r from-lime-500 to-green-600',
    icon: '🌿'
  },
  {
    occasion: 'Holiday',
    description: 'Festive seasonal tea collections',
    recommendations: ['Seasonal Sets', 'Limited Edition'],
    budget: '$40-120',
    color: 'bg-gradient-to-r from-emerald-600 to-green-700',
    icon: '🎄'
  },
  {
    occasion: 'Thank You',
    description: 'Thoughtful gifts of appreciation',
    recommendations: ['Beginner Kits', 'Tea Samplers'],
    budget: '$25-60',
    color: 'bg-gradient-to-r from-green-500 to-emerald-600',
    icon: '🙏'
  }
];

// Personalization options - Updated to green theme
const personalizationOptions = [
  {
    type: 'Monogram',
    description: 'Add initials or name to packaging',
    icon: '✏️',
    price: '+$8.99',
    time: '1-2 days',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400'
  },
  {
    type: 'Custom Message',
    description: 'Personalized gift card message',
    icon: '💌',
    price: 'Free',
    time: 'Immediate',
    color: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-green-600 dark:text-green-400'
  },
  {
    type: 'Tea Selection',
    description: 'Choose specific teas for the set',
    icon: '🍃',
    price: '+$5.99',
    time: '1 day',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    iconColor: 'text-teal-600 dark:text-teal-400'
  },
  {
    type: 'Gift Wrapping',
    description: 'Premium gift wrapping service',
    icon: '🎀',
    price: '+$12.99',
    time: '1 day',
    color: 'bg-lime-50 dark:bg-lime-900/20',
    iconColor: 'text-lime-600 dark:text-lime-400'
  },
  {
    type: 'Rush Delivery',
    description: 'Express 2-day shipping',
    icon: '⚡',
    price: '+$15.99',
    time: '2 days',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    iconColor: 'text-emerald-600 dark:text-emerald-400'
  },
  {
    type: 'Digital Card',
    description: 'Custom digital greeting card',
    icon: '📱',
    price: '+$3.99',
    time: 'Immediate',
    color: 'bg-green-50 dark:bg-green-900/20',
    iconColor: 'text-green-600 dark:text-green-400'
  }
];

// Bundle deals - Updated to green theme
const bundleDeals = [
  {
    name: 'Ultimate Tea Lover',
    description: 'Complete tea experience with accessories',
    items: ['5 Premium Teas', 'Ceramic Teapot', 'Set of Cups', 'Tea Infuser'],
    originalPrice: '$189',
    discountPrice: '$149',
    savings: '$40',
    emoji: '👑',
    color: 'from-emerald-500 to-green-600'
  },
  {
    name: 'Wellness Retreat',
    description: 'Relaxation and health-focused collection',
    items: ['8 Herbal Teas', 'Thermal Mug', 'Tea Timer', 'Wellness Guide'],
    originalPrice: '$129',
    discountPrice: '$99',
    savings: '$30',
    emoji: '🧘',
    color: 'from-green-500 to-teal-600'
  },
  {
    name: 'World Explorer',
    description: 'Global tea journey from 8 countries',
    items: ['8 International Teas', 'Travel Infuser', 'Tasting Journal', 'Map'],
    originalPrice: '$159',
    discountPrice: '$129',
    savings: '$30',
    emoji: '🌍',
    color: 'from-teal-500 to-emerald-600'
  },
  {
    name: 'Office Refresh',
    description: 'Perfect for workplace tea breaks',
    items: ['6 Tea Varieties', 'Infuser Mug', 'Honey Sticks', 'Desk Organizer'],
    originalPrice: '$89',
    discountPrice: '$69',
    savings: '$20',
    emoji: '💼',
    color: 'from-lime-500 to-green-600'
  }
];

const GiftSetsPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 300]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOccasion, setSelectedOccasion] = useState('birthday');
  const [selectedBundle, setSelectedBundle] = useState('ultimate');

  // Fetch products (simulated)
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const sampleProducts = generateGiftSetProducts();
      setProducts(sampleProducts);
      setFilteredProducts(sampleProducts);
      setLoading(false);
    }, 500);
  }, []);

  // Filter products based on selections
  useEffect(() => {
    let filtered = [...products];

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(product => 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        product.occasion.some(occ => occ.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
        filtered.sort((a, b) => b.soldCount - a.soldCount);
        break;
      default:
        filtered.sort((a, b) => b.featured - a.featured);
    }

    setFilteredProducts(filtered);
  }, [selectedCategory, searchQuery, sortBy, priceRange, products]);

  const selectedOccasionData = occasionGuide.find(occ => occ.occasion.toLowerCase() === selectedOccasion);
  const selectedBundleData = bundleDeals.find(bundle => bundle.name.toLowerCase().includes(selectedBundle));

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Hero Banner - Updated to green theme */}
      <section className="relative bg-gradient-to-r from-emerald-700 to-green-800 dark:from-emerald-900 dark:to-green-900 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <FaGift className="text-emerald-300" />
                <span className="text-sm">Perfect Gifts for Every Tea Lover</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Curated <span className="text-emerald-300">Tea Gift Sets</span>
              </h1>
              
              <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
                Beautifully packaged, thoughtfully curated tea collections 
                that make the perfect gift for any occasion.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                  <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search gift sets by occasion, recipient, or budget..."
                    className="w-full pl-14 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-emerald-500 text-white px-6 py-2 rounded-xl hover:bg-emerald-600 transition-colors">
                    Find Gifts
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">100+</div>
                  <div className="text-emerald-200 text-sm">Gift Sets</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">24h</div>
                  <div className="text-emerald-200 text-sm">Express Shipping</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">Free</div>
                  <div className="text-emerald-200 text-sm">Gift Wrapping</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">4.9★</div>
                  <div className="text-emerald-200 text-sm">Gift Satisfaction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Gift Finder Wizard - Updated to green theme */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-3xl p-8">
              <div className="flex flex-col lg:flex-row items-center">
                <div className="flex-1 mb-8 lg:mb-0 lg:pr-12">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Find the Perfect Gift in Minutes
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">
                    Answer a few questions and we'll recommend the ideal gift set
                  </p>
                  <Link
                    to="/gift-finder"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    <FaMagic />
                    <span>Start Gift Finder</span>
                  </Link>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                      <FaCalendarAlt className="text-emerald-600 dark:text-emerald-400 text-2xl" />
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Select Occasion</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                      <FaUserFriends className="text-emerald-600 dark:text-emerald-400 text-2xl" />
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Choose Recipient</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                      <FaTag className="text-emerald-600 dark:text-emerald-400 text-2xl" />
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Set Budget</div>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center mx-auto mb-3">
                      <FaGift className="text-emerald-600 dark:text-emerald-400 text-2xl" />
                    </div>
                    <div className="text-sm font-medium text-gray-900 dark:text-white">Get Recommendations</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Controls - Updated to green theme */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Category Navigation */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    selectedCategory === 'all'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/50'
                  }`}
                >
                  All Gift Sets ({products.length})
                </button>
                {giftSetCategories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all flex items-center space-x-2 ${
                      selectedCategory === category.id
                        ? `${category.color} ${category.textColor} border-2 border-emerald-500`
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-lg">{category.icon}</span>
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>

              {/* Sort & Filter Controls */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-emerald-600 dark:text-emerald-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none text-emerald-800 dark:text-emerald-300"
                  >
                    <option value="featured">Featured Gifts</option>
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">New Arrivals</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-emerald-600 dark:text-emerald-400">Budget:</span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">${priceRange[0]} - ${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Occasion Guide - Updated to green theme */}
      <section className="py-12 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Gifts for Every Occasion
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Find the perfect tea gift set for any celebration
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
              {occasionGuide.map((occasion) => (
                <button
                  key={occasion.occasion}
                  onClick={() => setSelectedOccasion(occasion.occasion.toLowerCase())}
                  className={`text-center transition-all duration-300 rounded-2xl p-4 ${
                    selectedOccasion === occasion.occasion.toLowerCase()
                      ? `${occasion.color} text-white transform scale-105`
                      : 'bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="text-3xl mb-2">{occasion.icon}</div>
                  <div className="font-medium mb-1">{occasion.occasion}</div>
                  <div className={`text-xs ${
                    selectedOccasion === occasion.occasion.toLowerCase() 
                      ? 'text-white/90' 
                      : 'text-gray-500 dark:text-gray-400'
                  }`}>
                    {occasion.budget}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Occasion Details */}
            {selectedOccasionData && (
              <div className="bg-white dark:bg-gray-900 rounded-3xl border border-emerald-200 dark:border-emerald-800 p-8">
                <div className="flex flex-col lg:flex-row items-center lg:items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-4xl">{selectedOccasionData.icon}</div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {selectedOccasionData.occasion} Gift Guide
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {selectedOccasionData.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Recommended Gift Sets
                        </h4>
                        <div className="space-y-3">
                          {selectedOccasionData.recommendations.map((rec, idx) => {
                            const category = giftSetCategories.find(cat => cat.name === rec);
                            return (
                              <div
                                key={idx}
                                className="flex items-center space-x-3 p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl"
                              >
                                <div className="text-2xl">{category?.icon || '🎁'}</div>
                                <div>
                                  <div className="font-medium text-gray-900 dark:text-white">
                                    {rec}
                                  </div>
                                  <div className="text-sm text-gray-600 dark:text-gray-400">
                                    {category?.priceRange || '$30-150'}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Budget: {selectedOccasionData.budget}
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <FaGift className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Popular Choices
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {selectedOccasionData.occasion === 'Birthday' && 'Personalized tea sets with custom messages are most popular'}
                              {selectedOccasionData.occasion === 'Anniversary' && 'Premium tea collections in elegant packaging'}
                              {selectedOccasionData.occasion === 'Corporate' && 'Professional gift boxes with company branding options'}
                              {selectedOccasionData.occasion === 'Get Well' && 'Wellness-focused herbal tea collections'}
                              {selectedOccasionData.occasion === 'Holiday' && 'Seasonal limited edition gift sets'}
                              {selectedOccasionData.occasion === 'Thank You' && 'Thoughtful tea sampler collections'}
                            </p>
                          </div>

                          <div className="p-4 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <FaShippingFast className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Delivery Tips
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Order at least 3 days in advance for standard shipping. 
                              Rush delivery available for last-minute gifts.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-8 text-white text-center">
                      <div className="text-5xl mb-4">{selectedOccasionData.icon}</div>
                      <h3 className="text-xl font-bold mb-2">Perfect {selectedOccasionData.occasion} Gift</h3>
                      <p className="text-emerald-100 mb-6">
                        Browse our curated {selectedOccasionData.occasion.toLowerCase()} collection
                      </p>
                      <Link
                        to={`/gifts/${selectedOccasionData.occasion.toLowerCase()}`}
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
                      >
                        <span>Shop {selectedOccasionData.occasion} Gifts</span>
                        <FaGift />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Products Section - Updated to green theme */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Category Header */}
            {selectedCategory !== 'all' && (
              <div className="mb-12">
                {(() => {
                  const category = giftSetCategories.find(c => c.id === selectedCategory);
                  if (!category) return null;
                  
                  return (
                    <div className={`${category.color} rounded-2xl p-8`}>
                      <div className="flex flex-col md:flex-row items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-4">
                            <span className="text-4xl">{category.icon}</span>
                            <div>
                              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                                {category.name}
                              </h2>
                              <p className="text-gray-600 dark:text-gray-300">
                                {category.description}
                              </p>
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-4">
                            <div className="flex items-center space-x-2">
                              <FaTag className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-sm text-emerald-700 dark:text-emerald-300">
                                Price range: {category.priceRange}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <FaCalendarAlt className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-sm text-emerald-700 dark:text-emerald-300">
                                Perfect for: {category.occasions.join(', ')}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 md:mt-0 md:ml-8">
                          <Link
                            to={`/gift-guide/${category.id}`}
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-white dark:bg-gray-800 text-emerald-700 dark:text-emerald-300 rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                          >
                            <FaBookOpen />
                            <span>Gift Guide</span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Products Grid */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedCategory === 'all' ? 'All Gift Sets' : `${giftSetCategories.find(c => c.id === selectedCategory)?.name}`}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Beautifully packaged and ready to gift
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Showing {filteredProducts.length} of {products.length} gift sets
                  </p>
                  <div className="relative">
                    <select
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="pl-4 pr-8 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none text-emerald-800 dark:text-emerald-300"
                    >
                      <option value={50}>Under $50</option>
                      <option value={100}>Under $100</option>
                      <option value={200}>Under $200</option>
                      <option value={300}>All budgets</option>
                    </select>
                  </div>
                </div>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, idx) => (
                    <div key={idx} className="animate-pulse">
                      <div className="h-64 bg-emerald-200 dark:bg-emerald-900/30 rounded-t-2xl"></div>
                      <div className="p-6 bg-white dark:bg-gray-900 rounded-b-2xl">
                        <div className="h-4 bg-emerald-200 dark:bg-emerald-900/30 rounded mb-4"></div>
                        <div className="h-6 bg-emerald-200 dark:bg-emerald-900/30 rounded mb-2"></div>
                        <div className="h-4 bg-emerald-200 dark:bg-emerald-900/30 rounded mb-4"></div>
                        <div className="h-10 bg-emerald-200 dark:bg-emerald-900/30 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product) => (
                      <GiftSetCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination - Updated to green theme */}
                  <div className="mt-12 flex justify-center">
                    <div className="flex items-center space-x-2">
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        ←
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-600 text-white">
                        1
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        2
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        3
                      </button>
                      <span className="text-emerald-500">...</span>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        8
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        →
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="text-6xl mb-6">🎁</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    No gift sets found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Try adjusting your filters or check out our gift finder
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setPriceRange([0, 300]);
                    }}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>

            {/* Bundle Deals - Updated to green theme */}
            <div className="mt-16">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Special Bundle Deals
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Complete gift packages with exceptional value
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {bundleDeals.map((bundle, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedBundle(bundle.name.toLowerCase().split(' ')[0])}
                    className={`cursor-pointer transition-all duration-300 rounded-2xl p-6 border-2 ${
                      selectedBundle === bundle.name.toLowerCase().split(' ')[0]
                        ? 'border-emerald-500 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20'
                        : 'bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300'
                    }`}
                  >
                    <div className="text-4xl mb-4">{bundle.emoji}</div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {bundle.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {bundle.description}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      {bundle.items.slice(0, 3).map((item, itemIdx) => (
                        <div key={itemIdx} className="flex items-center space-x-2 text-sm">
                          <FaCheckCircle className="text-emerald-500" />
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </div>
                      ))}
                      {bundle.items.length > 3 && (
                        <div className="text-xs text-emerald-600 dark:text-emerald-400">
                          +{bundle.items.length - 3} more items
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                          {bundle.discountPrice}
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                            {bundle.originalPrice}
                          </span>
                          <span className="text-sm font-bold text-green-600 dark:text-green-400">
                            Save {bundle.savings}
                          </span>
                        </div>
                      </div>
                      <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                        Select
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Personalization Options - Updated to green theme */}
            <div className="mt-16 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-3xl p-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Make It Personal
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Add special touches to make your gift unforgettable
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {personalizationOptions.map((option, idx) => (
                  <div
                    key={idx}
                    className={`${option.color} rounded-2xl p-4 text-center hover:shadow-lg transition-all cursor-pointer group`}
                  >
                    <div className={`text-3xl mb-3 group-hover:scale-110 transition-transform ${option.iconColor}`}>
                      {option.icon}
                    </div>
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {option.type}
                    </h4>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mb-2">
                      {option.description}
                    </p>
                    <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                      {option.price}
                    </div>
                    <div className="text-xs text-emerald-500 dark:text-emerald-400 mt-1">
                      {option.time}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 text-center">
                <Link
                  to="/custom-gift-builder"
                  className="inline-flex items-center space-x-2 px-8 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                >
                  <FaPalette />
                  <span>Design Custom Gift Set</span>
                </Link>
              </div>
            </div>

            {/* Gift Services - Updated to green theme */}
            <div className="mt-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="bg-gradient-to-br from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                      <FaShippingFast className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        Free Gift Wrapping
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Beautiful presentation included
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    All gift sets come with complimentary elegant wrapping, ribbon, and gift tag.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-green-50 to-lime-50 dark:from-green-900/20 dark:to-lime-900/20 rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                      <FaRegCalendarCheck className="text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        Scheduled Delivery
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Deliver on the perfect date
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Choose delivery date up to 90 days in advance. Perfect for birthdays and holidays.
                  </p>
                </div>

                <div className="bg-gradient-to-br from-teal-50 to-emerald-50 dark:from-teal-900/20 dark:to-emerald-900/20 rounded-2xl p-6">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-3 bg-teal-100 dark:bg-teal-900/30 rounded-xl">
                      <FaRegHeart className="text-teal-600 dark:text-teal-400" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 dark:text-white">
                        Gift Registry
                      </h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Create your tea wishlist
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 text-sm">
                    Create a personal tea gift registry for weddings, birthdays, or special events.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-3xl p-12 text-center text-white">
              <div className="text-6xl mb-6">🎁</div>
              <h2 className="text-3xl font-bold mb-4">
                The Perfect Gift Awaits
              </h2>
              <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                From thoughtful tea samplers to luxurious collections, 
                find the ideal gift that will be remembered and cherished.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors flex items-center justify-center space-x-2">
                  <FaGift />
                  <span>Shop All Gift Sets</span>
                </button>
                <Link
                  to="/gift-finder"
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Find Perfect Gift
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Gift Set Card Component - Updated to green theme
const GiftSetCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/gift-set/${product.id}`}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Gift Set Image */}
      <div className="relative h-64 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
        <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-700 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}>
          <div className="text-6xl animate-float">{product.emoji}</div>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.badges.map((badge, idx) => (
            <span
              key={idx}
              className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
                badge.type === 'featured' ? 'bg-emerald-500' :
                badge.type === 'bestseller' ? 'bg-green-500' :
                badge.type === 'new' ? 'bg-teal-500' :
                badge.type === 'limited' ? 'bg-lime-500' : 'bg-gray-800'
              }`}
            >
              {badge.text}
            </span>
          ))}
        </div>

        {/* Quick Actions */}
        <div className={`absolute top-4 right-4 flex flex-col gap-2 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all">
            <FaHeart className="text-emerald-600 dark:text-emerald-400" />
          </button>
          <button className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all">
            <FaEye className="text-emerald-600 dark:text-emerald-400" />
          </button>
        </div>

        {/* Occasion Tags */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex flex-wrap gap-2">
            {product.occasion.slice(0, 2).map((occ, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-700 dark:text-emerald-300"
              >
                {occ}
              </span>
            ))}
            {product.occasion.length > 2 && (
              <span className="px-3 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-700 dark:text-emerald-300">
                +{product.occasion.length - 2} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Gift Set Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              {product.category}
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="font-bold">{product.rating}</span>
            <span className="text-xs text-emerald-500 dark:text-emerald-400 ml-1">({product.reviewCount})</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Included Items */}
        {product.includes && (
          <div className="mb-4">
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-300 mb-2">
              Includes:
            </p>
            <div className="flex flex-wrap gap-2">
              {product.includes.slice(0, 3).map((item, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
                >
                  {item}
                </span>
              ))}
              {product.includes.length > 3 && (
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">
                  +{product.includes.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              ${product.price}
            </div>
            {product.originalPrice && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-emerald-500 dark:text-emerald-400 line-through">
                  ${product.originalPrice}
                </span>
                <span className="text-sm font-bold text-green-600 dark:text-green-400">
                  Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                </span>
              </div>
            )}
            <p className="text-xs text-emerald-500 dark:text-emerald-400 mt-1">
              • Free gift wrapping • Ships in {product.shipsIn}
            </p>
          </div>
          
          <button className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 bg-emerald-600 text-white p-3 rounded-full hover:bg-emerald-700">
            <FaShoppingCart />
          </button>
        </div>
      </div>
    </Link>
  );
};

// Helper function to generate sample gift sets
const generateGiftSetProducts = () => {
  const products = [];
  const categories = ['starter', 'premium', 'seasonal', 'wellness', 'world-tour', 'corporate', 'custom', 'accessory'];
  
  categories.forEach((category, categoryIndex) => {
    const categoryInfo = giftSetCategories.find(c => c.id === category);
    
    for (let i = 1; i <= 6; i++) {
      const setTypes = {
        starter: ['Tea Discovery Set', 'Beginner\'s Sampler', 'Tea Starter Kit', 'Introductory Collection'],
        premium: ['Luxury Tea Chest', 'Premium Reserve Collection', 'Artisanal Tea Set', 'Exclusive Tea Experience'],
        seasonal: ['Holiday Tea Collection', 'Winter Warmth Set', 'Festive Tea Box', 'Seasonal Celebration'],
        wellness: ['Wellness Retreat Kit', 'Relaxation Collection', 'Herbal Healing Set', 'Mindful Tea Box'],
        'world-tour': ['Global Tea Journey', 'World Tea Explorer', 'International Tea Set', 'Cultural Tea Collection'],
        corporate: ['Executive Tea Gift', 'Professional Tea Set', 'Business Gift Box', 'Office Tea Collection'],
        custom: ['Personalized Tea Box', 'Custom Tea Selection', 'Build-Your-Own Set', 'Tailored Tea Collection'],
        accessory: ['Tea Brewing Kit', 'Accessory Starter Set', 'Tea Tool Collection', 'Brewing Essentials']
      };
      
      const descriptions = {
        starter: 'Perfect introduction to the world of tea with a variety of samples',
        premium: 'Luxurious collection of rare and premium teas in elegant packaging',
        seasonal: 'Festive seasonal blends perfect for holiday gifting',
        wellness: 'Curated selection of herbal and wellness-focused teas',
        'world-tour': 'Global tea experience featuring teas from around the world',
        corporate: 'Professional gift set ideal for business occasions',
        custom: 'Personalized tea selection tailored to recipient\'s tastes',
        accessory: 'Complete set of essential tea brewing tools and accessories'
      };
      
      const includes = {
        starter: ['5 Tea Samples', 'Brewing Guide', 'Tasting Notes', 'Gift Card'],
        premium: ['8 Premium Teas', 'Ceramic Teapot', 'Silk Tea Bag', 'Tasting Journal'],
        seasonal: ['6 Seasonal Blends', 'Festive Tin', 'Recipe Cards', 'Holiday Card'],
        wellness: ['7 Herbal Blends', 'Tea Infuser', 'Wellness Guide', 'Aromatherapy Samples'],
        'world-tour': ['8 Country Teas', 'Travel Map', 'Brewing Timer', 'Cultural Guide'],
        corporate: ['6 Tea Varieties', 'Logo Option', 'Business Card Holder', 'Thank You Card'],
        custom: ['Custom Tea Selection', 'Personalized Message', 'Choice of Packaging', 'Gift Note'],
        accessory: ['Teapot', 'Infuser', 'Tea Cups', 'Timer', 'Measuring Spoon']
      };
      
      products.push({
        id: `${category}-${i}`,
        name: setTypes[category][(i-1) % setTypes[category].length],
        description: descriptions[category],
        category: category,
        price: 29.99 + (i * 15) + (categoryIndex * 20),
        originalPrice: category === 'premium' || category === 'world-tour' ? 
                       (49.99 + (i * 20) + (categoryIndex * 25)) : null,
        rating: 4.5 + (Math.random() * 0.5),
        reviewCount: Math.floor(Math.random() * 500) + 50,
        soldCount: Math.floor(Math.random() * 1000) + 100,
        occasion: categoryInfo.occasions,
        shipsIn: i === 1 ? '1-2 days' : i === 2 ? '2-3 days' : '3-5 days',
        includes: includes[category],
        emoji: categoryInfo.icon,
        badges: [
          { text: i === 1 ? 'Bestseller' : 'Featured', type: i === 1 ? 'bestseller' : 'featured' },
          ...(category === 'seasonal' ? [{ text: 'Limited', type: 'limited' }] : []),
          ...(i === 1 && category === 'premium' ? [{ text: 'Luxury', type: 'featured' }] : [])
        ],
        tags: categoryInfo.occasions,
        featured: i === 1 || i === 2
      });
    }
  });
  
  return products;
};

export default GiftSetsPage;