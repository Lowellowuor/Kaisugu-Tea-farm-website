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
  FaCalendarAlt,
  FaSnowflake,
  FaSun,
  FaLeaf,
  FaFire,
  FaBookOpen,
  FaTools,
  FaMugHot,
  FaTemperatureHigh,
  FaClock,
  FaCrown,
  FaGem,
  FaWeight,
  FaRecycle,
  FaShieldAlt,
  FaRegCalendarAlt,
  FaUmbrellaBeach,
  FaTree,
  FaSpider,
  FaGhost,
  FaCandyCane,
  FaHeart as FaHeartSolid,
  FaArrowRight,
  FaShareAlt,
  FaBox
} from 'react-icons/fa';

// Seasonal collections data
const seasonalCollections = [
  {
    id: 'winter-wonderland',
    name: 'Winter Wonderland',
    description: 'Cozy, warming teas perfect for cold winter days',
    season: 'Winter',
    icon: '❄️',
    color: 'bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20',
    textColor: 'text-blue-800 dark:text-blue-300',
    featured: true,
    items: ['Spiced Chai', 'Citrus Spice', 'Vanilla Rooibos', 'Gingerbread', 'Peppermint'],
    temperature: 'Hot',
    mood: 'Cozy & Warming'
  },
  {
    id: 'spring-bloom',
    name: 'Spring Bloom',
    description: 'Fresh, floral teas celebrating new beginnings',
    season: 'Spring',
    icon: '🌸',
    color: 'bg-gradient-to-r from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20',
    textColor: 'text-pink-800 dark:text-pink-300',
    featured: true,
    items: ['Jasmine Green', 'Cherry Blossom', 'Lemon Verbena', 'Earl Grey', 'White Peach'],
    temperature: 'Warm',
    mood: 'Fresh & Uplifting'
  },
  {
    id: 'summer-breeze',
    name: 'Summer Breeze',
    description: 'Refreshing iced teas and light infusions',
    season: 'Summer',
    icon: '🌊',
    color: 'bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20',
    textColor: 'text-cyan-800 dark:text-cyan-300',
    featured: true,
    items: ['Mint Green', 'Berry Medley', 'Passionfruit', 'Lemongrass', 'Cucumber Mint'],
    temperature: 'Iced',
    mood: 'Refreshing & Energizing'
  },
  {
    id: 'autumn-harvest',
    name: 'Autumn Harvest',
    description: 'Rich, spiced teas with autumn flavors',
    season: 'Autumn',
    icon: '🍂',
    color: 'bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20',
    textColor: 'text-amber-800 dark:text-amber-300',
    featured: true,
    items: ['Pumpkin Spice', 'Apple Cinnamon', 'Maple Oolong', 'Chai Latte', 'Caramel Rooibos'],
    temperature: 'Hot',
    mood: 'Comforting & Rich'
  },
  {
    id: 'holiday-cheer',
    name: 'Holiday Cheer',
    description: 'Festive blends for holiday celebrations',
    season: 'Winter',
    icon: '🎄',
    color: 'bg-gradient-to-r from-red-50 to-green-50 dark:from-red-900/20 dark:to-green-900/20',
    textColor: 'text-red-800 dark:text-red-300',
    featured: false,
    items: ['Christmas Spice', 'Eggnog', 'Cranberry Orange', 'Ginger Snap', 'Hot Cocoa'],
    temperature: 'Hot',
    mood: 'Festive & Joyful'
  },
  {
    id: 'new-year-revive',
    name: 'New Year Revive',
    description: 'Cleansing and rejuvenating blends for the new year',
    season: 'Winter',
    icon: '🎆',
    color: 'bg-gradient-to-r from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20',
    textColor: 'text-purple-800 dark:text-purple-300',
    featured: false,
    items: ['Detox Green', 'Lemon Ginger', 'Turmeric Gold', 'Matcha Energy', 'Herbal Cleanse'],
    temperature: 'Both',
    mood: 'Cleansing & Energizing'
  },
  {
    id: 'valentine-blends',
    name: 'Valentine Blends',
    description: 'Romantic and sweet tea experiences',
    season: 'Spring',
    icon: '💝',
    color: 'bg-gradient-to-r from-rose-50 to-pink-50 dark:from-rose-900/20 dark:to-pink-900/20',
    textColor: 'text-rose-800 dark:text-rose-300',
    featured: false,
    items: ['Rose Oolong', 'Chocolate Strawberry', 'Vanilla Caramel', 'Honey Lavender', 'Berry Love'],
    temperature: 'Warm',
    mood: 'Romantic & Sweet'
  },
  {
    id: 'summer-solstice',
    name: 'Summer Solstice',
    description: 'Sun-infused herbal and fruit blends',
    season: 'Summer',
    icon: '☀️',
    color: 'bg-gradient-to-r from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20',
    textColor: 'text-yellow-800 dark:text-yellow-300',
    featured: false,
    items: ['Sun Tea', 'Tropical Fruit', 'Peach Iced Tea', 'Citrus Splash', 'Herbal Lemonade'],
    temperature: 'Iced',
    mood: 'Bright & Tropical'
  }
];

// Seasonal categories
const seasonalCategories = [
  {
    id: 'limited-edition',
    name: 'Limited Edition',
    description: 'Once-a-year specialty releases',
    icon: '🏆',
    color: 'bg-emerald-50 dark:bg-emerald-900/20',
    textColor: 'text-emerald-800 dark:text-emerald-300',
    count: 8
  },
  {
    id: 'holiday-special',
    name: 'Holiday Specials',
    description: 'Festive blends for celebrations',
    icon: '🎁',
    color: 'bg-green-50 dark:bg-green-900/20',
    textColor: 'text-green-800 dark:text-green-300',
    count: 12
  },
  {
    id: 'seasonal-favorites',
    name: 'Seasonal Favorites',
    description: 'Returning customer favorites',
    icon: '⭐',
    color: 'bg-teal-50 dark:bg-teal-900/20',
    textColor: 'text-teal-800 dark:text-teal-300',
    count: 15
  },
  {
    id: 'gift-sets',
    name: 'Seasonal Gift Sets',
    description: 'Perfectly packaged seasonal gifts',
    icon: '🎀',
    color: 'bg-lime-50 dark:bg-lime-900/20',
    textColor: 'text-lime-800 dark:text-lime-300',
    count: 6
  },
  {
    id: 'iced-teas',
    name: 'Summer Iced Teas',
    description: 'Refreshing blends for warm days',
    icon: '🧊',
    color: 'bg-cyan-50 dark:bg-cyan-900/20',
    textColor: 'text-cyan-800 dark:text-cyan-300',
    count: 10
  },
  {
    id: 'warmers',
    name: 'Winter Warmers',
    description: 'Cozy blends for cold weather',
    icon: '🔥',
    color: 'bg-amber-50 dark:bg-amber-900/20',
    textColor: 'text-amber-800 dark:text-amber-300',
    count: 9
  }
];

// Upcoming releases
const upcomingReleases = [
  {
    name: 'Winter Solstice Reserve',
    releaseDate: 'Dec 21, 2024',
    description: 'A special reserve blend celebrating the longest night',
    icon: '🌌',
    status: 'Coming Soon',
    color: 'from-blue-500 to-purple-600'
  },
  {
    name: 'Spring Equinox Collection',
    releaseDate: 'Mar 20, 2025',
    description: 'Fresh floral blends for spring renewal',
    icon: '🌼',
    status: 'Available Spring 2025',
    color: 'from-green-500 to-teal-600'
  },
  {
    name: 'Summer Garden Party',
    releaseDate: 'Jun 15, 2025',
    description: 'Light and refreshing garden-inspired teas',
    icon: '🌺',
    status: 'Planned',
    color: 'from-pink-500 to-rose-600'
  },
  {
    name: 'Autumn Equinox Spice',
    releaseDate: 'Sep 22, 2025',
    description: 'Warming spice blends for autumn evenings',
    icon: '🍁',
    status: 'In Development',
    color: 'from-orange-500 to-amber-600'
  }
];

// Seasonal recipes
const seasonalRecipes = [
  {
    name: 'Spiced Apple Cider Tea',
    season: 'Autumn',
    ingredients: ['Apple Cinnamon Tea', 'Fresh Apple Juice', 'Cinnamon Stick', 'Orange Slice'],
    prepTime: '10 min',
    icon: '🍎',
    difficulty: 'Easy'
  },
  {
    name: 'Iced Berry Sangria Tea',
    season: 'Summer',
    ingredients: ['Berry Medley Tea', 'Mixed Berries', 'Lemon Slices', 'Mint', 'Sparkling Water'],
    prepTime: '15 min',
    icon: '🍹',
    difficulty: 'Medium'
  },
  {
    name: 'Winter Spice Latte',
    season: 'Winter',
    ingredients: ['Chai Tea', 'Milk', 'Honey', 'Whipped Cream', 'Nutmeg'],
    prepTime: '8 min',
    icon: '☕',
    difficulty: 'Easy'
  },
  {
    name: 'Spring Garden Cooler',
    season: 'Spring',
    ingredients: ['Jasmine Green Tea', 'Cucumber', 'Lime', 'Mint', 'Honey'],
    prepTime: '12 min',
    icon: '🌿',
    difficulty: 'Medium'
  }
];

const SeasonalCollectionsPage = () => {
  const [selectedSeason, setSelectedSeason] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [collections, setCollections] = useState([]);
  const [filteredCollections, setFilteredCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSeason, setCurrentSeason] = useState('winter');
  const [selectedCollection, setSelectedCollection] = useState('winter-wonderland');

  // Fetch collections (simulated)
  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const sampleCollections = generateSeasonalCollections();
      setCollections(sampleCollections);
      setFilteredCollections(sampleCollections);
      setLoading(false);
    }, 500);
  }, []);

  // Set current season based on month
  useEffect(() => {
    const month = new Date().getMonth();
    if (month >= 11 || month <= 1) setCurrentSeason('winter');
    else if (month >= 2 && month <= 4) setCurrentSeason('spring');
    else if (month >= 5 && month <= 7) setCurrentSeason('summer');
    else setCurrentSeason('autumn');
  }, []);

  // Filter collections based on selections
  useEffect(() => {
    let filtered = [...collections];

    // Filter by season
    if (selectedSeason !== 'all') {
      filtered = filtered.filter(collection => collection.season.toLowerCase() === selectedSeason);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(collection => 
        collection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        collection.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        collection.items.some(item => item.toLowerCase().includes(searchQuery.toLowerCase())) ||
        collection.mood.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by price range
    filtered = filtered.filter(collection => 
      collection.startingPrice >= priceRange[0] && collection.startingPrice <= priceRange[1]
    );

    // Sort collections
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.startingPrice - b.startingPrice);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.startingPrice - a.startingPrice);
        break;
      case 'newest':
        filtered.sort((a, b) => new Date(b.releaseDate) - new Date(a.releaseDate));
        break;
      case 'popular':
        filtered.sort((a, b) => b.salesCount - a.salesCount);
        break;
      default:
        filtered.sort((a, b) => b.featured - a.featured);
    }

    setFilteredCollections(filtered);
  }, [selectedSeason, searchQuery, sortBy, priceRange, collections]);

  const selectedCollectionData = seasonalCollections.find(col => col.id === selectedCollection);
  const currentSeasonData = seasonalCollections.filter(col => col.season.toLowerCase() === currentSeason);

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
                <FaCalendarAlt className="text-emerald-300" />
                <span className="text-sm">Limited Time Seasonal Collections</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="text-emerald-300">Seasonal</span> Tea Collections
              </h1>
              
              <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
                Discover limited edition teas crafted to celebrate each season's 
                unique flavors, aromas, and moods. Available for a limited time only.
              </p>
              
              {/* Current Season Badge */}
              <div className="inline-flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
                <div className="text-2xl">
                  {currentSeason === 'winter' && '❄️'}
                  {currentSeason === 'spring' && '🌸'}
                  {currentSeason === 'summer' && '☀️'}
                  {currentSeason === 'autumn' && '🍂'}
                </div>
                <div>
                  <div className="font-semibold">Current Season: {currentSeason.charAt(0).toUpperCase() + currentSeason.slice(1)}</div>
                  <div className="text-sm text-emerald-200">
                    {currentSeason === 'winter' && 'Cozy warming blends'}
                    {currentSeason === 'spring' && 'Fresh floral infusions'}
                    {currentSeason === 'summer' && 'Refreshing iced teas'}
                    {currentSeason === 'autumn' && 'Rich spiced creations'}
                  </div>
                </div>
              </div>

              {/* Search Bar */}
              <div className="max-w-2xl mx-auto mb-12">
                <div className="relative">
                  <FaSearch className="absolute left-6 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search seasonal collections, flavors, or moods..."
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
                  <div className="text-3xl font-bold text-emerald-300">4</div>
                  <div className="text-emerald-200 text-sm">Seasons</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">24+</div>
                  <div className="text-emerald-200 text-sm">Limited Editions</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">45</div>
                  <div className="text-emerald-200 text-sm">Days Average</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-emerald-300">4.8★</div>
                  <div className="text-emerald-200 text-sm">Seasonal Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Current Season Highlight - Updated to green theme */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-3xl p-8 text-white">
              <div className="flex flex-col lg:flex-row items-center">
                <div className="flex-1 mb-8 lg:mb-0 lg:pr-12">
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="text-5xl">
                      {currentSeason === 'winter' && '❄️'}
                      {currentSeason === 'spring' && '🌸'}
                      {currentSeason === 'summer' && '☀️'}
                      {currentSeason === 'autumn' && '🍂'}
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold">
                        {currentSeason.charAt(0).toUpperCase() + currentSeason.slice(1)} Collection
                      </h2>
                      <p className="text-emerald-100">
                        Limited edition teas available this season only
                      </p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    {currentSeasonData.slice(0, 2).map((collection, idx) => (
                      <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                        <div className="flex items-center space-x-3 mb-2">
                          <div className="text-2xl">{collection.icon}</div>
                          <div>
                            <div className="font-semibold">{collection.name}</div>
                            <div className="text-sm text-emerald-200">{collection.mood}</div>
                          </div>
                        </div>
                        <div className="text-sm text-emerald-100">
                          {collection.items.slice(0, 2).join(', ')}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to={`/season/${currentSeason}`}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
                  >
                    <span>Shop {currentSeason} Collection</span>
                    <FaArrowRight />
                  </Link>
                </div>
                
                <div className="lg:w-1/3">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                    <h3 className="text-xl font-bold mb-4">Seasonal Reminder</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <FaCalendarAlt className="text-emerald-300" />
                        <div>
                          <div className="font-semibold">Available Until</div>
                          <div className="text-sm text-emerald-200">
                            {currentSeason === 'winter' && 'February 28, 2025'}
                            {currentSeason === 'spring' && 'May 31, 2025'}
                            {currentSeason === 'summer' && 'August 31, 2025'}
                            {currentSeason === 'autumn' && 'November 30, 2025'}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaShippingFast className="text-emerald-300" />
                        <div>
                          <div className="font-semibold">Free Shipping</div>
                          <div className="text-sm text-emerald-200">
                            On all seasonal orders over $50
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <FaGift className="text-emerald-300" />
                        <div>
                          <div className="font-semibold">Seasonal Packaging</div>
                          <div className="text-sm text-emerald-200">
                            Special themed gift boxes
                          </div>
                        </div>
                      </div>
                    </div>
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
              {/* Season Navigation */}
              <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-hide">
                <button
                  onClick={() => setSelectedSeason('all')}
                  className={`px-4 py-2 rounded-full whitespace-nowrap transition-all ${
                    selectedSeason === 'all'
                      ? 'bg-emerald-600 text-white'
                      : 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-200 dark:hover:bg-emerald-900/50'
                  }`}
                >
                  All Seasons ({collections.length})
                </button>
                {['winter', 'spring', 'summer', 'autumn'].map(season => (
                  <button
                    key={season}
                    onClick={() => setSelectedSeason(season)}
                    className={`px-4 py-2 rounded-full whitespace-nowrap transition-all flex items-center space-x-2 ${
                      selectedSeason === season
                        ? `bg-${season === 'winter' ? 'blue' : season === 'spring' ? 'pink' : season === 'summer' ? 'yellow' : 'orange'}-100 dark:bg-${season === 'winter' ? 'blue' : season === 'spring' ? 'pink' : season === 'summer' ? 'yellow' : 'orange'}-900/30 text-${season === 'winter' ? 'blue' : season === 'spring' ? 'pink' : season === 'summer' ? 'yellow' : 'orange'}-800 dark:text-${season === 'winter' ? 'blue' : season === 'spring' ? 'pink' : season === 'summer' ? 'yellow' : 'orange'}-300 border-2 border-emerald-500`
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                  >
                    <span className="text-lg">
                      {season === 'winter' && '❄️'}
                      {season === 'spring' && '🌸'}
                      {season === 'summer' && '☀️'}
                      {season === 'autumn' && '🍂'}
                    </span>
                    <span className="capitalize">{season}</span>
                    <span className="text-xs">
                      ({collections.filter(c => c.season.toLowerCase() === season).length})
                    </span>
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
                    <option value="newest">Newest Releases</option>
                    <option value="popular">Most Popular</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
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
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Featured Seasonal Collections
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Handcrafted blends celebrating the essence of each season
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {seasonalCollections.filter(c => c.featured).map((collection) => (
                <button
                  key={collection.id}
                  onClick={() => setSelectedCollection(collection.id)}
                  className={`text-left transition-all duration-300 rounded-2xl p-6 ${collection.color} ${
                    selectedCollection === collection.id
                      ? 'ring-2 ring-emerald-500 transform scale-105'
                      : 'hover:ring-2 hover:ring-emerald-300'
                  }`}
                >
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="text-3xl">{collection.icon}</div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        {collection.season}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                        {collection.name}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    {collection.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {collection.items.slice(0, 3).map((item, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-white/50 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full"
                      >
                        {item}
                      </span>
                    ))}
                    {collection.items.length > 3 && (
                      <span className="text-xs bg-white/50 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                        +{collection.items.length - 3} more
                      </span>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {/* Collection Details */}
            {selectedCollectionData && (
              <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-3xl p-8 mb-12">
                <div className="flex flex-col lg:flex-row">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-6xl">{selectedCollectionData.icon}</div>
                      <div>
                        <div className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
                          {selectedCollectionData.season} Collection
                        </div>
                        <h3 className="text-3xl font-bold text-gray-900 dark:text-white">
                          {selectedCollectionData.name}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                          {selectedCollectionData.description}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Seasonal Mood</h4>
                          <div className="inline-flex items-center space-x-2 px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                            {selectedCollectionData.mood.includes('Warming') && <FaFire className="text-orange-500" />}
                            {selectedCollectionData.mood.includes('Fresh') && <FaLeaf className="text-green-500" />}
                            {selectedCollectionData.mood.includes('Refreshing') && <FaSnowflake className="text-cyan-500" />}
                            {selectedCollectionData.mood.includes('Comforting') && <FaHeartSolid className="text-pink-500" />}
                            <span className="text-emerald-800 dark:text-emerald-300">{selectedCollectionData.mood}</span>
                          </div>
                        </div>
                        
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Best Served</h4>
                          <div className="flex items-center space-x-2">
                            {selectedCollectionData.temperature === 'Hot' && <FaTemperatureHigh className="text-red-500" />}
                            {selectedCollectionData.temperature === 'Iced' && <FaSnowflake className="text-blue-500" />}
                            {selectedCollectionData.temperature === 'Warm' && <FaTemperatureHigh className="text-orange-500" />}
                            {selectedCollectionData.temperature === 'Both' && (
                              <>
                                <FaTemperatureHigh className="text-red-500" />
                                <FaSnowflake className="text-blue-500" />
                              </>
                            )}
                            <span className="text-gray-700 dark:text-gray-300">{selectedCollectionData.temperature}</span>
                          </div>
                        </div>
                      </div>

                      <div className="md:col-span-2">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Featured Blends</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                          {selectedCollectionData.items.map((item, idx) => (
                            <div
                              key={idx}
                              className="bg-white dark:bg-gray-900 rounded-xl p-3 text-center"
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
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <Link
                      to={`/collections/${selectedCollectionData.id}`}
                      className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                    >
                      <span>Shop This Collection</span>
                      <FaEye />
                    </Link>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Collections Section - Updated to green theme */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Category Header */}
            {selectedSeason !== 'all' && (
              <div className="mb-12">
                <div className={`${selectedSeason === 'winter' ? 'bg-blue-50 dark:bg-blue-900/20' : selectedSeason === 'spring' ? 'bg-pink-50 dark:bg-pink-900/20' : selectedSeason === 'summer' ? 'bg-cyan-50 dark:bg-cyan-900/20' : 'bg-amber-50 dark:bg-amber-900/20'} rounded-2xl p-8`}>
                  <div className="flex flex-col md:flex-row items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="text-4xl">
                          {selectedSeason === 'winter' && '❄️'}
                          {selectedSeason === 'spring' && '🌸'}
                          {selectedSeason === 'summer' && '☀️'}
                          {selectedSeason === 'autumn' && '🍂'}
                        </span>
                        <div>
                          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 capitalize">
                            {selectedSeason} Collections
                          </h2>
                          <p className="text-gray-600 dark:text-gray-300">
                            {selectedSeason === 'winter' && 'Cozy warming blends for cold days'}
                            {selectedSeason === 'spring' && 'Fresh floral infusions for renewal'}
                            {selectedSeason === 'summer' && 'Refreshing iced teas for warm days'}
                            {selectedSeason === 'autumn' && 'Rich spiced creations for crisp evenings'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center space-x-2">
                          <FaCalendarAlt className="text-emerald-600 dark:text-emerald-400" />
                          <span className="text-sm text-emerald-700 dark:text-emerald-300">
                            Available until {
                              selectedSeason === 'winter' ? 'February 28' :
                              selectedSeason === 'spring' ? 'May 31' :
                              selectedSeason === 'summer' ? 'August 31' : 'November 30'
                            }
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <FaShippingFast className="text-emerald-600 dark:text-emerald-400" />
                          <span className="text-sm text-emerald-700 dark:text-emerald-300">
                            Free shipping over $50
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 md:mt-0 md:ml-8">
                      <Link
                        to={`/season-guide/${selectedSeason}`}
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-white dark:bg-gray-800 text-gray-900 dark:text-white rounded-xl hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                      >
                        <FaBookOpen />
                        <span>Seasonal Guide</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Collections Grid */}
            <div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {selectedSeason === 'all' ? 'All Seasonal Collections' : `${selectedSeason.charAt(0).toUpperCase() + selectedSeason.slice(1)} Collections`}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-1">
                    Limited edition teas available for a short time
                  </p>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="text-gray-600 dark:text-gray-400">
                    Showing {filteredCollections.length} of {collections.length} collections
                  </p>
                  <div className="relative">
                    <select
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="pl-4 pr-8 py-2 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 appearance-none text-emerald-800 dark:text-emerald-300"
                    >
                      <option value={30}>Under $30</option>
                      <option value={50}>Under $50</option>
                      <option value={100}>All prices</option>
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
              ) : filteredCollections.length > 0 ? (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredCollections.map((collection) => (
                      <SeasonalCollectionCard key={collection.id} collection={collection} />
                    ))}
                  </div>

                  {/* Pagination */}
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
                  <div className="text-6xl mb-6">🍂</div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    No collections found
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-8">
                    Try adjusting your filters or browse all seasons
                  </p>
                  <button
                    onClick={() => {
                      setSelectedSeason('all');
                      setSearchQuery('');
                      setPriceRange([0, 100]);
                    }}
                    className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}
            </div>

            {/* Seasonal Categories */}
            <div className="mt-16">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Seasonal Categories
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Explore seasonal teas by type and occasion
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {seasonalCategories.map((category, idx) => (
                  <Link
                    key={category.id}
                    to={`/seasonal/${category.id}`}
                    className={`${category.color} rounded-2xl p-6 hover:shadow-lg transition-all group`}
                  >
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="text-3xl">{category.icon}</div>
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {category.name}
                        </h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {category.count} items
                      </span>
                      <FaArrowRight className="text-emerald-600 dark:text-emerald-400 group-hover:translate-x-2 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Seasonal Recipes */}
            <div className="mt-16 bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-3xl p-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  Seasonal Tea Recipes
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Creative ways to enjoy seasonal teas
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {seasonalRecipes.map((recipe, idx) => (
                  <div
                    key={idx}
                    className="bg-white dark:bg-gray-900 rounded-2xl p-6 hover:shadow-xl transition-all"
                  >
                    <div className="text-4xl mb-4">{recipe.icon}</div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {recipe.name}
                    </h4>
                    <div className="flex items-center space-x-4 mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        recipe.season === 'Winter' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                        recipe.season === 'Spring' ? 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300' :
                        recipe.season === 'Summer' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300' :
                        'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-300'
                      }`}>
                        {recipe.season}
                      </span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {recipe.prepTime}
                      </span>
                    </div>
                    
                    <div className="mb-4">
                      <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">Ingredients:</p>
                      <div className="flex flex-wrap gap-2">
                        {recipe.ingredients.slice(0, 3).map((ingredient, i) => (
                          <span
                            key={i}
                            className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-2 py-1 rounded-full"
                          >
                            {ingredient}
                          </span>
                        ))}
                        {recipe.ingredients.length > 3 && (
                          <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full">
                            +{recipe.ingredients.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>
                    
                    <button className="w-full text-sm text-emerald-600 dark:text-emerald-400 font-medium hover:text-emerald-700 dark:hover:text-emerald-300 transition-colors">
                      View Recipe →
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Upcoming Releases */}
            <div className="mt-16">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Coming Soon
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Future seasonal releases to look forward to
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {upcomingReleases.map((release, idx) => (
                  <div
                    key={idx}
                    className="bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 rounded-2xl p-6 border border-emerald-200 dark:border-emerald-800"
                  >
                    <div className="text-4xl mb-4">{release.icon}</div>
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                      {release.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                      {release.description}
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <FaCalendarAlt className="text-emerald-600 dark:text-emerald-400" />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {release.releaseDate}
                        </span>
                      </div>
                      <div className={`px-3 py-1 rounded-full text-xs font-medium inline-flex items-center ${
                        release.status === 'Coming Soon' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300' :
                        release.status === 'Available Spring 2025' ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300' :
                        release.status === 'Planned' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300' :
                        'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300'
                      }`}>
                        {release.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Seasonal Subscription CTA */}
            <div className="mt-16 bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-3xl p-8 text-white">
              <div className="flex flex-col lg:flex-row items-center justify-between">
                <div className="flex-1 mb-8 lg:mb-0">
                  <h3 className="text-2xl font-bold mb-4">Never Miss a Season</h3>
                  <p className="text-emerald-100 mb-6">
                    Subscribe to our seasonal tea club and receive each new collection automatically.
                    Includes exclusive blends and early access to limited releases.
                  </p>
                  <Link
                    to="/seasonal-subscription"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors font-semibold"
                  >
                    <span>Join Seasonal Club</span>
                    <FaGift />
                  </Link>
                </div>
                
                <div className="flex-1 lg:text-right">
                  <div className="inline-flex items-center space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="text-4xl">🎁</div>
                    <div>
                      <div className="text-xl font-bold">Club Benefits</div>
                      <div className="text-emerald-100">
                        Early access • Exclusive blends • 15% discount • Free shipping
                      </div>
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

// Seasonal Collection Card Component
const SeasonalCollectionCard = ({ collection }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Link
      to={`/seasonal/${collection.id}`}
      className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-emerald-200 dark:border-emerald-800 hover:border-emerald-300 dark:hover:border-emerald-700 transition-all hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Collection Image */}
      <div className={`relative h-64 ${collection.color}`}>
        <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-700 ${
          isHovered ? 'scale-110' : 'scale-100'
        }`}>
          <div className="text-6xl animate-float">{collection.icon}</div>
        </div>

        {/* Season Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
            collection.season === 'Winter' ? 'bg-blue-500' :
            collection.season === 'Spring' ? 'bg-pink-500' :
            collection.season === 'Summer' ? 'bg-yellow-500' : 'bg-orange-500'
          }`}>
            {collection.season}
          </span>
        </div>

        {/* Limited Edition Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-white">
            Limited
          </span>
        </div>

        {/* Quick Actions */}
        <div className={`absolute bottom-4 right-4 flex gap-2 transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <button className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all">
            <FaHeart className="text-emerald-600 dark:text-emerald-400" />
          </button>
          <button className="p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-md hover:shadow-lg transition-all">
            <FaShareAlt className="text-emerald-600 dark:text-emerald-400" />
          </button>
        </div>
      </div>

      {/* Collection Info */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <div>
            <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">
              Seasonal Collection
            </span>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {collection.name}
            </h3>
          </div>
          <div className="flex items-center">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="font-bold">{collection.rating}</span>
            <span className="text-xs text-emerald-500 dark:text-emerald-400 ml-1">({collection.reviewCount})</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {collection.description}
        </p>

        {/* Features */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center space-x-1">
            {collection.temperature === 'Hot' && <FaTemperatureHigh className="text-red-500" />}
            {collection.temperature === 'Iced' && <FaSnowflake className="text-blue-500" />}
            {collection.temperature === 'Warm' && <FaTemperatureHigh className="text-orange-500" />}
            {collection.temperature === 'Both' && (
              <>
                <FaTemperatureHigh className="text-red-500 text-sm" />
                <FaSnowflake className="text-blue-500 text-sm" />
              </>
            )}
            <span className="text-xs text-gray-600 dark:text-gray-400">{collection.temperature}</span>
          </div>
          <div className="flex items-center space-x-1">
            <FaLeaf className="text-green-500" />
            <span className="text-xs text-gray-600 dark:text-gray-400">{collection.blendCount} blends</span>
          </div>
        </div>

        {/* Flavor Notes */}
        {collection.flavorNotes && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {collection.flavorNotes.slice(0, 3).map((flavor, idx) => (
                <span
                  key={idx}
                  className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
                >
                  {flavor}
                </span>
              ))}
              {collection.flavorNotes.length > 3 && (
                <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full">
                  +{collection.flavorNotes.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              ${collection.startingPrice}
            </div>
            <p className="text-xs text-emerald-500 dark:text-emerald-400 mt-1">
              • Available until {collection.availableUntil}
              {collection.shipsIn && ` • Ships in ${collection.shipsIn}`}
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
    'Spiced Chai': '☕',
    'Citrus Spice': '🍊',
    'Vanilla Rooibos': '🌿',
    'Gingerbread': '🍪',
    'Peppermint': '❄️',
    'Jasmine Green': '🌸',
    'Cherry Blossom': '🌸',
    'Lemon Verbena': '🍋',
    'Earl Grey': '🍵',
    'White Peach': '🍑',
    'Mint Green': '🌿',
    'Berry Medley': '🫐',
    'Passionfruit': '🥭',
    'Lemongrass': '🌾',
    'Cucumber Mint': '🥒',
    'Pumpkin Spice': '🎃',
    'Apple Cinnamon': '🍎',
    'Maple Oolong': '🍁',
    'Chai Latte': '☕',
    'Caramel Rooibos': '🍮',
    'Christmas Spice': '🎄',
    'Eggnog': '🥛',
    'Cranberry Orange': '🍊',
    'Ginger Snap': '🍪',
    'Hot Cocoa': '☕',
    'Detox Green': '🌿',
    'Lemon Ginger': '🍋',
    'Turmeric Gold': '🟡',
    'Matcha Energy': '🍵',
    'Herbal Cleanse': '💚',
    'Rose Oolong': '🌹',
    'Chocolate Strawberry': '🍓',
    'Vanilla Caramel': '🍮',
    'Honey Lavender': '🍯',
    'Berry Love': '🫐',
    'Sun Tea': '☀️',
    'Tropical Fruit': '🍍',
    'Peach Iced Tea': '🍑',
    'Citrus Splash': '🍊',
    'Herbal Lemonade': '🍋'
  };
  return icons[itemName] || '🍵';
};

// Helper function to generate sample seasonal collections
const generateSeasonalCollections = () => {
  const collections = [];
  
  seasonalCollections.forEach((baseCollection, idx) => {
    const priceRanges = {
      'Winter': [24.99, 39.99],
      'Spring': [22.99, 37.99],
      'Summer': [21.99, 36.99],
      'Autumn': [25.99, 41.99]
    };
    
    const availableUntil = {
      'Winter': 'Feb 28, 2025',
      'Spring': 'May 31, 2025',
      'Summer': 'Aug 31, 2025',
      'Autumn': 'Nov 30, 2025'
    };
    
    const releaseDate = new Date();
    releaseDate.setMonth(releaseDate.getMonth() - Math.floor(Math.random() * 3));
    
    const flavorNotes = {
      'Winter Wonderland': ['Spicy', 'Warming', 'Sweet', 'Citrus'],
      'Spring Bloom': ['Floral', 'Fresh', 'Light', 'Fruity'],
      'Summer Breeze': ['Refreshing', 'Fruity', 'Minty', 'Light'],
      'Autumn Harvest': ['Spiced', 'Rich', 'Sweet', 'Comforting'],
      'Holiday Cheer': ['Festive', 'Spiced', 'Sweet', 'Creamy'],
      'New Year Revive': ['Cleansing', 'Energizing', 'Herbal', 'Fresh'],
      'Valentine Blends': ['Romantic', 'Sweet', 'Floral', 'Rich'],
      'Summer Solstice': ['Tropical', 'Fruity', 'Bright', 'Refreshing']
    };
    
    collections.push({
      id: baseCollection.id,
      name: baseCollection.name,
      description: baseCollection.description,
      season: baseCollection.season,
      icon: baseCollection.icon,
      color: baseCollection.color,
      textColor: baseCollection.textColor,
      featured: baseCollection.featured,
      items: baseCollection.items,
      temperature: baseCollection.temperature,
      mood: baseCollection.mood,
      startingPrice: priceRanges[baseCollection.season][0] + (Math.random() * (priceRanges[baseCollection.season][1] - priceRanges[baseCollection.season][0])),
      rating: 4.5 + (Math.random() * 0.5),
      reviewCount: Math.floor(Math.random() * 300) + 50,
      salesCount: Math.floor(Math.random() * 1000) + 100,
      blendCount: baseCollection.items.length,
      flavorNotes: flavorNotes[baseCollection.name] || ['Aromatic', 'Delicate', 'Balanced'],
      availableUntil: availableUntil[baseCollection.season],
      releaseDate: releaseDate.toISOString().split('T')[0],
      shipsIn: '1-2 days'
    });
  });
  
  return collections;
};

export default SeasonalCollectionsPage;