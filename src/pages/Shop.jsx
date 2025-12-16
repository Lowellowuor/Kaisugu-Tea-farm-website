import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaSearch, 
  FaFilter, 
  FaLeaf, 
  FaShoppingCart, 
  FaStar,
  FaTruck,
  FaClock,
  FaShieldAlt,
  FaHeart,
  FaEye,
  FaFire,
  FaSortAmountDown,
  FaTag,
  FaSeedling,
  FaAward,
  FaMapMarkerAlt,
  FaThermometerHalf,
  FaShoppingBag,
  FaArrowRight,
  FaGlobe,
  FaPercent,
  FaCrown,
  FaCheckCircle
} from 'react-icons/fa';

// Sample tea categories
const teaCategories = [
  {
    id: 'black',
    name: 'Black Tea',
    description: 'Full-bodied & robust teas, perfect for morning energy',
    icon: '🫖',
    color: 'bg-amber-50 dark:bg-amber-900/20',
    textColor: 'text-amber-800 dark:text-amber-300',
    count: 24,
    features: ['Malty', 'Rich', 'Energizing', 'Traditional']
  },
  {
    id: 'green',
    name: 'Green Tea',
    description: 'Delicate & refreshing teas with antioxidant benefits',
    icon: '🌿',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    count: 18,
    features: ['Grassy', 'Fresh', 'Antioxidant-rich', 'Light']
  },
  {
    id: 'purple',
    name: 'Purple Tea',
    description: 'Rare antioxidant-rich teas with unique floral notes',
    icon: '💜',
    color: 'bg-purple-50 dark:bg-purple-900/20',
    textColor: 'text-purple-800 dark:text-purple-300',
    count: 8,
    features: ['Rare', 'Antioxidant', 'Floral', 'Exclusive']
  },
  {
    id: 'white',
    name: 'White Tea',
    description: 'Minimally processed teas with delicate flavors',
    icon: '⚪',
    color: 'bg-gray-50 dark:bg-gray-900/20',
    textColor: 'text-gray-800 dark:text-gray-300',
    count: 12,
    features: ['Delicate', 'Subtle', 'Minimal Processing', 'Premium']
  },
  {
    id: 'herbal',
    name: 'Herbal Infusions',
    description: 'Caffeine-free blends with various health benefits',
    icon: '🌼',
    color: 'bg-rose-50 dark:bg-rose-900/20',
    textColor: 'text-rose-800 dark:text-rose-300',
    count: 16,
    features: ['Caffeine-free', 'Relaxing', 'Medicinal', 'Aromatic']
  },
  {
    id: 'oolong',
    name: 'Oolong Tea',
    description: 'Partially oxidized teas with complex flavor profiles',
    icon: '🍃',
    color: 'bg-orange-50 dark:bg-orange-900/20',
    textColor: 'text-orange-800 dark:text-orange-300',
    count: 10,
    features: ['Complex', 'Aromatic', 'Semi-oxidized', 'Artisanal']
  },
  {
    id: 'gift',
    name: 'Gift Sets',
    description: 'Curated collections perfect for gifting',
    icon: '🎁',
    color: 'bg-pink-50 dark:bg-pink-900/20',
    textColor: 'text-pink-800 dark:text-pink-300',
    count: 15,
    features: ['Gift-ready', 'Curated', 'Luxury', 'Presentation']
  },
  {
    id: 'seasonal',
    name: 'Seasonal Blends',
    description: 'Limited edition teas for special occasions',
    icon: '🎄',
    color: 'bg-blue-50 dark:bg-blue-900/20',
    textColor: 'text-blue-800 dark:text-blue-300',
    count: 6,
    features: ['Limited', 'Seasonal', 'Special', 'Festive']
  },
];

const ShopPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch products (simulated)
  useEffect(() => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      const sampleProducts = generateSampleProducts();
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
        product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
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

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-green-800 to-emerald-900 dark:from-green-900 dark:to-emerald-950 text-white py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <div className="inline-flex items-center space-x-2 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                <FaLeaf className="text-green-300" />
                <span className="text-sm">Premium Kericho Tea • Since 1990</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Explore Our <span className="text-yellow-300">Tea Collection</span>
              </h1>
              
              <p className="text-xl text-green-100 dark:text-green-200 mb-8 max-w-2xl mx-auto">
                Discover hand-picked, single-origin teas from the fertile highlands of Kericho. 
                Each cup tells a story of sustainable farming and artisanal craftsmanship.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                  <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search teas, flavors, or brewing styles..."
                    className="w-full pl-14 pr-4 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-green-200 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                  />
                  <button className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-yellow-500 text-gray-900 px-6 py-2 rounded-xl hover:bg-yellow-600 transition-colors">
                    Search
                  </button>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">150+</div>
                  <div className="text-green-200 text-sm">Tea Varieties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">50+</div>
                  <div className="text-green-200 text-sm">Countries Served</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">4.9★</div>
                  <div className="text-green-200 text-sm">Customer Rating</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-yellow-300">30K+</div>
                  <div className="text-green-200 text-sm">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Controls */}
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
                      ? 'bg-green-600 text-white'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  All Teas ({products.length})
                </button>
                {teaCategories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                      selectedCategory === category.id
                        ? `${category.color} ${category.textColor} border-2 border-current`
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name} ({category.count})
                  </button>
                ))}
              </div>

              {/* Sort & Filter Controls */}
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FaSortAmountDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="pl-10 pr-4 py-2 bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>

                <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors">
                  <FaFilter />
                  <span>Filter</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Category Header */}
            {selectedCategory !== 'all' && (
              <div className="mb-12">
                {(() => {
                  const category = teaCategories.find(c => c.id === selectedCategory);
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
                          
                          <div className="flex flex-wrap gap-2 mt-4">
                            {category.features.map((feature, idx) => (
                              <span
                                key={idx}
                                className={`px-3 py-1 rounded-full text-sm font-medium ${category.textColor} bg-white/50 dark:bg-black/30`}
                              >
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-6 md:mt-0 md:ml-8">
                          <Link
                            to={`/tea-guide/${category.id}`}
                            className="inline-flex items-center space-x-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                          >
                            <span>Learn About {category.name}</span>
                            <FaArrowRight />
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
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedCategory === 'all' ? 'All Premium Teas' : `${teaCategories.find(c => c.id === selectedCategory)?.name} Collection`}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Showing {filteredProducts.length} of {products.length} teas
                </p>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[...Array(6)].map((_, idx) => (
                    <div key={idx} className="card animate-pulse">
                      <div className="h-64 bg-gray-200 dark:bg-gray-800 rounded-t-2xl"></div>
                      <div className="p-6">
                        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded mb-4"></div>
                        <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded mb-4"></div>
                        <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded"></div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProducts.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>

                  {/* Pagination */}
                  <div className="mt-12 flex justify-center">
                    <div className="flex items-center space-x-2">
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        ←
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-green-600 text-white">
                        1
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        2
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        3
                      </button>
                      <span className="text-gray-500">...</span>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        8
                      </button>
                      <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700">
                        →
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="text-center py-16">
                  <div className="text-6xl mb-6">🍃</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    No teas found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Try adjusting your filters or search for something else
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                      setSearchQuery('');
                      setPriceRange([0, 100]);
                    }}
                    className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>

            {/* Tea Guide CTA */}
            <div className="mt-16 bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 rounded-2xl p-8 text-white">
              <div className="flex flex-col lg:flex-row items-center justify-between">
                <div className="flex-1 mb-8 lg:mb-0">
                  <h3 className="text-2xl font-bold mb-4">Not sure where to start?</h3>
                  <p className="text-green-100 mb-6">
                    Take our tea personality quiz to discover teas perfect for your taste and lifestyle.
                  </p>
                  <Link
                    to="/tea-quiz"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-yellow-500 text-gray-900 rounded-xl hover:bg-yellow-600 transition-colors font-semibold"
                  >
                    <span>Take Tea Quiz</span>
                    <FaArrowRight />
                  </Link>
                </div>
                
                <div className="flex-1 lg:text-right">
                  <div className="inline-flex items-center space-x-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-4xl">🎯</div>
                    <div>
                      <div className="text-xl font-bold">Personalized Recommendations</div>
                      <div className="text-green-200">Based on your taste preferences</div>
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

// Product Card Component
const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/product/${product.id}`}
      className="card-hover group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Product Image */}
      <div className="relative h-64 overflow-hidden bg-gradient-to-br from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20">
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
                badge.type === 'best' ? 'bg-yellow-500' :
                badge.type === 'organic' ? 'bg-green-500' :
                badge.type === 'limited' ? 'bg-purple-500' : 'bg-gray-800'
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
            <FaHeart className="text-gray-600 dark:text-gray-400" />
          </button>
          <button className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all">
            <FaEye className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>

        {/* Stock Indicator */}
        {product.stock < 30 && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full text-center animate-pulse">
              🔥 Only {product.stock} left!
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-semibold text-green-600 dark:text-green-400 uppercase tracking-wider">
              {product.category}
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
              {product.name}
            </h3>
          </div>
          <div className="flex items-center">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="font-bold">{product.rating}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">({product.reviewCount})</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {product.tags.map((tag, idx) => (
            <span
              key={idx}
              className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              ${product.price}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              per 100g • Free shipping
            </p>
          </div>
          
          <button className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 bg-green-500 dark:bg-green-600 text-white p-3 rounded-full hover:bg-green-600 dark:hover:bg-green-700">
            <FaShoppingBag />
          </button>
        </div>
      </div>
    </Link>
  );
};

// Helper function to generate sample products
const generateSampleProducts = () => {
  const products = [];
  const categories = ['black', 'green', 'purple', 'white', 'herbal', 'oolong'];
  
  categories.forEach((category, categoryIndex) => {
    const categoryInfo = teaCategories.find(c => c.id === category);
    
    for (let i = 1; i <= 8; i++) {
      products.push({
        id: `${category}-${i}`,
        name: `${categoryInfo?.name} ${i === 1 ? 'Premium' : i === 2 ? 'Reserve' : i === 3 ? 'Gold' : 'Classic'}`,
        description: `Premium ${category} tea with exquisite flavors and aroma. Perfect for ${category === 'black' ? 'morning energy' : category === 'green' ? 'afternoon refreshment' : 'evening relaxation'}.`,
        category: category,
        price: 19.99 + (i * 5),
        rating: 4.5 + (Math.random() * 0.5),
        reviewCount: Math.floor(Math.random() * 500) + 50,
        soldCount: Math.floor(Math.random() * 1000) + 100,
        stock: Math.floor(Math.random() * 100) + 10,
        featured: i <= 2,
        emoji: categoryInfo?.icon || '🍵',
        badges: [
          { text: i === 1 ? 'Best Seller' : 'Premium', type: 'best' },
          { text: 'Organic', type: 'organic' },
          ...(i === 1 ? [{ text: 'Limited', type: 'limited' }] : [])
        ],
        tags: categoryInfo?.features?.slice(0, 3) || []
      });
    }
  });
  
  return products;
};

export default ShopPage;