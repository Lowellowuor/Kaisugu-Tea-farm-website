import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaShoppingCart, 
  FaStar,
  FaHeart,
  FaEye,
  FaTag,
  FaShippingFast,
  FaAward,
  FaCheckCircle,
  FaGift,
  FaTools,
  FaMugHot,
  FaTemperatureHigh,
  FaClock,
  FaLeaf,
  FaBookOpen,
  FaCrown,
  FaGem,
  FaWeight,
  FaCalendarAlt,
  FaRecycle,
  FaShieldAlt
} from 'react-icons/fa';

// Tea accessory categories - Updated with green theme
const accessoryCategories = [
  {
    id: 'teapots',
    name: 'Teapots',
    description: 'Traditional and modern teapots for perfect brewing',
    icon: '🫖',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    count: 24
  },
  {
    id: 'teacups',
    name: 'Teacups & Mugs',
    description: 'Elegant cups and mugs to enhance your tea experience',
    icon: '☕',
    color: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-800 dark:text-green-300',
    count: 36
  },
  {
    id: 'infusers',
    name: 'Infusers & Strainers',
    description: 'Tools for loose leaf tea brewing and straining',
    icon: '🍵',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-800 dark:text-teal-300',
    count: 18
  },
  {
    id: 'kettles',
    name: 'Electric Kettles',
    description: 'Temperature-controlled kettles for precise brewing',
    icon: '♨️',
    color: 'bg-lime-50 dark:bg-lime-900/20',
    textColor: 'text-lime-800 dark:text-lime-300',
    count: 12
  },
  {
    id: 'storage',
    name: 'Tea Storage',
    description: 'Airtight containers to preserve tea freshness',
    icon: '📦',
    color: 'bg-gray-50 dark:bg-gray-900/20',
    textColor: 'text-gray-800 dark:text-gray-300',
    count: 15
  },
  {
    id: 'sets',
    name: 'Tea Sets',
    description: 'Complete sets for gifting and special occasions',
    icon: '🎁',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    count: 8
  },
  {
    id: 'tools',
    name: 'Brewing Tools',
    description: 'Specialized tools for tea preparation',
    icon: '🔧',
    color: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-800 dark:text-green-300',
    count: 22
  },
  {
    id: 'gift',
    name: 'Gift Accessories',
    description: 'Perfect accessories for tea lovers',
    icon: '🎀',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-800 dark:text-teal-300',
    count: 14
  }
];

// Featured collections - Updated with green theme
const featuredCollections = [
  {
    id: 'ceremonial',
    name: 'Japanese Ceremonial',
    description: 'Traditional tools for matcha and Japanese tea ceremonies',
    items: ['Chasen', 'Chawan', 'Chashaku', 'Natsume'],
    image: '🎎',
    color: 'from-emerald-500 to-green-600'
  },
  {
    id: 'gongfu',
    name: 'Chinese Gongfu',
    description: 'Tools for the Chinese Gongfu tea ceremony',
    items: ['Gaiwan', 'Tea Tray', 'Fairness Cup', 'Tea Pets'],
    image: '🐉',
    color: 'from-green-500 to-teal-600'
  },
  {
    id: 'modern',
    name: 'Modern Brewing',
    description: 'Contemporary tools for precision brewing',
    items: ['Gooseneck Kettle', 'Scale', 'Timer', 'Thermometer'],
    image: '⚡',
    color: 'from-teal-500 to-emerald-600'
  },
  {
    id: 'travel',
    name: 'Travel Essentials',
    description: 'Portable accessories for tea on the go',
    items: ['Travel Mug', 'Portable Infuser', 'Tea Bags', 'Case'],
    image: '✈️',
    color: 'from-lime-500 to-green-600'
  }
];

// Gift guides
const giftGuides = [
  {
    audience: 'For Beginners',
    budget: '$20-50',
    items: ['Basic Teapot', 'Infuser Basket', 'Tea Sampler', 'Thermometer'],
    description: 'Perfect starter kit for new tea enthusiasts',
    icon: '🎯'
  },
  {
    audience: 'For Experts',
    budget: '$100-300',
    items: ['Temperature Kettle', 'Ceramic Gaiwan', 'Yixing Teapot', 'Scale'],
    description: 'Professional tools for serious tea connoisseurs',
    icon: '👑'
  },
  {
    audience: 'For the Office',
    budget: '$30-80',
    items: ['Travel Mug', 'Tea Infuser Bottle', 'Desk Organizer', 'Assorted Teas'],
    description: 'Office-friendly accessories for tea breaks',
    icon: '💼'
  },
  {
    audience: 'For Gifting',
    budget: '$50-150',
    items: ['Tea Set', 'Gift Box', 'Infuser Set', 'Artisanal Tea'],
    description: 'Beautifully packaged sets perfect for gifts',
    icon: '🎁'
  }
];

const TeaAccessoriesPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCollection, setSelectedCollection] = useState('ceremonial');

  // Fetch products (simulated)
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const sampleProducts = generateAccessoryProducts();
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
        product.material?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features?.some(feature => feature.toLowerCase().includes(searchQuery.toLowerCase()))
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

  const selectedCollectionData = featuredCollections.find(col => col.id === selectedCollection);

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
                <FaTools className="text-emerald-300" />
                <span className="text-sm">Premium Tea Tools & Accessories</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Elevate Your <span className="text-emerald-300">Tea Experience</span>
              </h1>
              
              <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
                Discover artisan-crafted teaware, precision tools, and elegant accessories 
                to transform your tea ritual into a moment of perfection.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                  <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search teapots, kettles, infusers, or accessories..."
                    className="w-full pl-14 pr-4 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-emerald-500 text-white px-6 py-2 rounded-xl hover:bg-emerald-600 transition-colors">
                    Search
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">150+</div>
                  <div className="text-emerald-200 text-sm">Accessory Types</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">4.8★</div>
                  <div className="text-emerald-200 text-sm">Customer Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">2-Year</div>
                  <div className="text-emerald-200 text-sm">Warranty</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">Free</div>
                  <div className="text-emerald-200 text-sm">Shipping Over $50</div>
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
                  All Accessories ({products.length})
                </button>
                {accessoryCategories.map(category => (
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
                    <span>{category.name} ({category.count})</span>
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
                    <option value="featured">Featured</option>
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest Arrivals</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <span className="text-sm text-emerald-600 dark:text-emerald-400">Price:</span>
                  <span className="font-semibold text-emerald-800 dark:text-emerald-300">${priceRange[0]} - ${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collections - Updated to green theme */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Curated Collections
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Explore our specially curated collections for different tea traditions and brewing styles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {featuredCollections.map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection.id)}
                  className={`text-left transition-all duration-300 rounded-2xl p-6 ${
                    selectedCollection === collection.id
                      ? 'bg-gradient-to-r ' + collection.color + ' text-white transform scale-105'
                      : 'bg-white dark:bg-gray-900 border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 dark:hover:border-emerald-700'
                  }`}
                >
                  <div className="text-4xl mb-4">{collection.image}</div>
                  <h3 className="text-xl font-bold mb-2">{collection.name}</h3>
                  <p className={`text-sm mb-4 ${
                    selectedCollection === collection.id ? 'text-white/90' : 'text-gray-600 dark:text-gray-400'
                  }`}>
                    {collection.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {collection.items.slice(0, 3).map((item, idx) => (
                      <span
                        key={idx}
                        className={`text-xs px-3 py-1 rounded-full ${
                          selectedCollection === collection.id
                            ? 'bg-white/20 text-white'
                            : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              ))}
            </div>

            {/* Collection Details */}
            {selectedCollectionData && (
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-3xl p-8">
                <div className="flex flex-col lg:flex-row items-center lg:items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-6xl">{selectedCollectionData.image}</div>
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {selectedCollectionData.name} Collection
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {selectedCollectionData.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {selectedCollectionData.items.map((item, idx) => (
                        <div
                          key={idx}
                          className="bg-white dark:bg-gray-900 rounded-xl p-4 text-center"
                        >
                          <div className="text-2xl mb-2">
                            {getItemIcon(item)}
                          </div>
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {item}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <Link
                      to={`/collections/${selectedCollectionData.id}`}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <span>View Full Collection</span>
                      <FaEye />
                    </Link>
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
                  const category = accessoryCategories.find(c => c.id === selectedCategory);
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
                          
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-2">
                              <FaShippingFast className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-sm text-emerald-700 dark:text-emerald-300">
                                Free shipping over $50
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <FaAward className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-sm text-emerald-700 dark:text-emerald-300">
                                2-year warranty
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 md:mt-0 md:ml-8">
                          <Link
                            to={`/guides/${category.id}`}
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                          >
                            <FaBookOpen />
                            <span>Buying Guide</span>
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
                    {selectedCategory === 'all' ? 'All Accessories' : `${accessoryCategories.find(c => c.id === selectedCategory)?.name}`}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Premium tools to elevate your tea experience
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Showing {filteredProducts.length} of {products.length} items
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
                      <option value={500}>All prices</option>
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
                      <AccessoryCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="mt-12 flex justify-center">
                    <div className="flex items-center space-x-2">
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-200 dark:hover:bg-emerald-900/50">
                        ←
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-600 dark:bg-emerald-700 text-white">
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
                  <div className="text-6xl mb-6">🔍</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    No accessories found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Try adjusting your filters or search for something else
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setPriceRange([0, 500]);
                    }}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>

            {/* Gift Guide - Updated to green theme */}
            <div className="mt-16">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Gift Guide for Tea Lovers
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Perfect gift ideas for every tea enthusiast in your life
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {giftGuides.map((guide, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl p-6"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="text-2xl">{guide.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-900 dark:text-white">{guide.audience}</h4>
                        <div className="text-sm text-emerald-600 dark:text-emerald-400">{guide.budget}</div>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                      {guide.description}
                    </p>
                    
                    <div className="space-y-2">
                      {guide.items.map((item, itemIdx) => (
                        <div
                          key={itemIdx}
                          className="flex items-center space-x-2 text-sm"
                        >
                          <FaCheckCircle className="text-emerald-500" />
                          <span className="text-gray-700 dark:text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                    
                    <button className="w-full mt-6 px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors">
                      View Gift Ideas
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Accessory Guide CTA - Updated to green theme */}
            <div className="mt-16 bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-2xl p-8 text-white">
              <div className="flex flex-col lg:flex-row items-center justify-between">
                <div className="flex-1 mb-8 lg:mb-0">
                  <h3 className="text-2xl font-bold mb-4">Need help choosing?</h3>
                  <p className="text-emerald-100 mb-6">
                    Take our accessory quiz to find the perfect tools for your brewing style and preferences.
                  </p>
                  <Link
                    to="/accessory-quiz"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors font-semibold"
                  >
                    <span>Take Accessory Quiz</span>
                    <FaEye />
                  </Link>
                </div>
                
                <div className="flex-1 lg:text-right">
                  <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-4xl">🎯</div>
                    <div>
                      <div className="text-xl font-bold">Personalized Recommendations</div>
                      <div className="text-emerald-100">Based on your brewing style and preferences</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Care & Maintenance - Updated to green theme */}
      <section className="py-16 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Care & Maintenance Guide
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Keep your tea accessories in perfect condition for years to come
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                <div className="text-3xl mb-4">🫖</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Teapot Care
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Hand wash only with mild soap</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Air dry completely before storage</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Never use abrasive cleaners</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                <div className="text-3xl mb-4">⚡</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Electric Kettle Care
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Descale monthly with vinegar solution</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Wipe exterior with damp cloth</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Unplug when not in use</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800">
                <div className="text-3xl mb-4">💎</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  Fine China Care
                </h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Avoid extreme temperature changes</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Store with felt separators</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <FaCheckCircle className="text-emerald-500 mt-1" />
                    <span className="text-gray-700 dark:text-gray-300">Hand wash gently</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Accessory Card Component - Updated to green theme
const AccessoryCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/accessory/${product.id}`}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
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
                badge.type === 'new' ? 'bg-teal-500' : 'bg-gray-800'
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

        {/* Material Indicator */}
        {product.material && (
          <div className="absolute bottom-4 left-4">
            <span className="px-3 py-1.5 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-full text-xs font-medium text-emerald-700 dark:text-emerald-300">
              {product.material}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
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

        {product.features && (
          <div className="flex flex-wrap gap-2 mb-4">
            {product.features.slice(0, 3).map((feature, idx) => (
              <span
                key={idx}
                className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
              >
                {feature}
              </span>
            ))}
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
              {product.dimensions && `• ${product.dimensions}`}
              {product.capacity && ` • ${product.capacity}`}
              {product.warranty && ` • ${product.warranty} warranty`}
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

// Helper function to get icon for collection items
const getItemIcon = (itemName) => {
  const icons = {
    'Chasen': '🎋',
    'Chawan': '🍵',
    'Chashaku': '🥄',
    'Natsume': '🎁',
    'Gaiwan': '🫖',
    'Tea Tray': '💧',
    'Fairness Cup': '⚖️',
    'Tea Pets': '🐉',
    'Gooseneck Kettle': '♨️',
    'Scale': '⚖️',
    'Timer': '⏱️',
    'Thermometer': '🌡️',
    'Travel Mug': '🧳',
    'Portable Infuser': '🍃',
    'Tea Bags': '🛍️',
    'Case': '💼'
  };
  return icons[itemName] || '🎁';
};

// Helper function to generate sample accessories
const generateAccessoryProducts = () => {
  const products = [];
  
  // Teapots
  for (let i = 1; i <= 4; i++) {
    products.push({
      id: `teapot-${i}`,
      name: i === 1 ? 'Ceramic Teapot Set' : 
             i === 2 ? 'Cast Iron Tetsubin' :
             i === 3 ? 'Glass Teapot' : 'Yixing Clay Teapot',
      description: i === 1 ? 'Handcrafted ceramic teapot with matching cups' :
                   i === 2 ? 'Traditional Japanese cast iron teapot' :
                   i === 3 ? 'Heat-resistant glass teapot with infuser' :
                   'Premium Yixing purple clay teapot',
      category: 'teapots',
      price: i === 1 ? 45.99 : i === 2 ? 89.99 : i === 3 ? 34.99 : 129.99,
      originalPrice: i === 4 ? 159.99 : null,
      rating: 4.5 + (Math.random() * 0.5),
      reviewCount: Math.floor(Math.random() * 500) + 50,
      soldCount: Math.floor(Math.random() * 1000) + 100,
      material: i === 1 ? 'Ceramic' : i === 2 ? 'Cast Iron' : i === 3 ? 'Glass' : 'Yixing Clay',
      capacity: i === 1 ? '750ml' : i === 2 ? '800ml' : i === 3 ? '600ml' : '400ml',
      dimensions: i === 1 ? '6.5" x 5.5"' : i === 2 ? '7" x 6"' : i === 3 ? '5" x 4"' : '5.5" x 4.5"',
      warranty: '2 years',
      emoji: i === 1 ? '🫖' : i === 2 ? '⚫' : i === 3 ? '🔮' : '🏺',
      badges: [
        { text: i === 4 ? 'Premium' : 'Featured', type: 'featured' },
        ...(i === 2 ? [{ text: 'Traditional', type: 'featured' }] : []),
        ...(i === 4 ? [{ text: 'Collector', type: 'featured' }] : [])
      ],
      features: i === 1 ? ['Handmade', 'Set of 4 cups', 'Drip-free'] :
                i === 2 ? ['Enamel coated', 'Heat retention', 'Traditional'] :
                i === 3 ? ['Heat resistant', 'Infuser included', 'Modern'] :
                ['Purple clay', 'Seasoning required', 'Collectible']
    });
  }

  // Teacups & Mugs
  for (let i = 1; i <= 4; i++) {
    products.push({
      id: `teacup-${i}`,
      name: i === 1 ? 'Porcelain Tea Cup Set' : 
             i === 2 ? 'Double Wall Glass Cups' :
             i === 3 ? 'Stoneware Mugs' : 'Hand-painted Set',
      description: i === 1 ? 'Fine bone china tea cups with saucers' :
                   i === 2 ? 'Insulated double wall glass tea cups' :
                   i === 3 ? 'Artisan stoneware tea mugs' :
                   'Hand-painted ceramic tea set',
      category: 'teacups',
      price: i === 1 ? 29.99 : i === 2 ? 24.99 : i === 3 ? 39.99 : 54.99,
      rating: 4.6 + (Math.random() * 0.4),
      reviewCount: Math.floor(Math.random() * 400) + 50,
      material: i === 1 ? 'Bone China' : i === 2 ? 'Glass' : i === 3 ? 'Stoneware' : 'Ceramic',
      capacity: i === 1 ? '150ml' : i === 2 ? '180ml' : i === 3 ? '300ml' : '200ml',
      warranty: '1 year',
      emoji: i === 1 ? '☕' : i === 2 ? '🥛' : i === 3 ? '🍶' : '🎨',
      badges: [
        { text: i === 1 ? 'Fine China' : 'Featured', type: 'featured' },
        ...(i === 4 ? [{ text: 'Hand-painted', type: 'featured' }] : [])
      ],
      features: i === 1 ? ['Set of 6', 'With saucers', 'Elegant'] :
                i === 2 ? ['Double wall', 'Heat resistant', 'Modern'] :
                i === 3 ? ['Handcrafted', 'Microwave safe', 'Rustic'] :
                ['Artisan made', 'Unique designs', 'Collectible']
    });
  }

  // Infusers & Strainers
  for (let i = 1; i <= 4; i++) {
    products.push({
      id: `infuser-${i}`,
      name: i === 1 ? 'Silicone Infuser Basket' : 
             i === 2 ? 'Stainless Steel Ball Infuser' :
             i === 3 ? 'Ceramic Gaiwan' : 'Travel Infuser Bottle',
      description: i === 1 ? 'Large silicone infuser basket for mugs and teapots' :
                   i === 2 ? 'Stainless steel mesh tea ball with chain' :
                   i === 3 ? 'Traditional Chinese lidded brewing bowl' :
                   'Insulated bottle with built-in infuser',
      category: 'infusers',
      price: i === 1 ? 12.99 : i === 2 ? 8.99 : i === 3 ? 19.99 : 24.99,
      rating: 4.4 + (Math.random() * 0.6),
      reviewCount: Math.floor(Math.random() * 600) + 100,
      material: i === 1 ? 'Food-grade Silicone' : i === 2 ? 'Stainless Steel' : i === 3 ? 'Ceramic' : 'Stainless Steel',
      capacity: i === 1 ? 'For 16oz mug' : i === 2 ? 'For 8-12oz' : i === 3 ? '150ml' : '500ml',
      emoji: i === 1 ? '🧺' : i === 2 ? '🔗' : i === 3 ? '🍵' : '🧳',
      badges: [
        { text: 'Bestseller', type: 'bestseller' },
        ...(i === 4 ? [{ text: 'Travel', type: 'featured' }] : [])
      ],
      features: i === 1 ? ['Silicone', 'Easy clean', 'BPA free'] :
                i === 2 ? ['Fine mesh', 'With chain', 'Durable'] :
                i === 3 ? ['Traditional', 'Lidded', 'Porcelain'] :
                ['Insulated', 'Leak-proof', 'Portable']
    });
  }

  // Electric Kettles
  for (let i = 1; i <= 4; i++) {
    products.push({
      id: `kettle-${i}`,
      name: i === 1 ? 'Gooseneck Electric Kettle' : 
             i === 2 ? 'Temperature Control Kettle' :
             i === 3 ? 'Fast Boil Kettle' : 'Smart Wi-Fi Kettle',
      description: i === 1 ? 'Precision pour gooseneck kettle for pour-over brewing' :
                   i === 2 ? 'Variable temperature electric kettle with digital display' :
                   i === 3 ? 'Rapid boil electric kettle with keep-warm function' :
                   'Wi-Fi enabled smart kettle with app control',
      category: 'kettles',
      price: i === 1 ? 79.99 : i === 2 ? 69.99 : i === 3 ? 49.99 : 99.99,
      originalPrice: i === 4 ? 129.99 : null,
      rating: 4.7 + (Math.random() * 0.3),
      reviewCount: Math.floor(Math.random() * 800) + 200,
      material: 'Stainless Steel',
      capacity: i === 1 ? '1.0L' : i === 2 ? '1.2L' : i === 3 ? '1.5L' : '1.0L',
      warranty: '2 years',
      emoji: i === 1 ? '🦢' : i === 2 ? '🌡️' : i === 3 ? '⚡' : '📱',
      badges: [
        { text: i === 4 ? 'Smart' : 'Featured', type: 'featured' },
        { text: 'Temperature Control', type: 'featured' }
      ],
      features: i === 1 ? ['Gooseneck spout', 'Precision pour', 'Modern'] :
                i === 2 ? ['Variable temp', 'Hold function', 'Digital'] :
                i === 3 ? ['Fast boil', 'Auto shut-off', 'Economical'] :
                ['Wi-Fi enabled', 'App control', 'Scheduling']
    });
  }

  // Add more products for other categories...
  
  return products;
};

export default TeaAccessoriesPage;