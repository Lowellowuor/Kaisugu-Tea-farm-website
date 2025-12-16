import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaClock, 
  FaThermometerHalf, 
  FaStar,
  FaShoppingBag,
  FaArrowRight,
  FaTint,
  FaMountain,
  FaSeedling,
  FaCheckCircle,
  FaBookOpen,
  FaRegClock,
  FaBed,
  FaBrain,
  FaHeartbeat,
  FaUtensils,
  FaMugHot,
  FaFlask,
  FaCalendarAlt,
  FaRecycle,
  FaShieldAlt,
  FaEye,
  FaWind
} from 'react-icons/fa';

// Herbal tea types data
const herbalTeaTypes = [
  {
    id: 'chamomile',
    name: 'Chamomile',
    origin: 'Global',
    description: 'Gentle, floral infusion known for calming properties and sleep support',
    characteristics: ['Floral', 'Sweet', 'Apple-like', 'Calming'],
    caffeine: 'Caffeine-Free',
    benefits: ['Sleep aid', 'Relaxation', 'Digestive support', 'Anti-inflammatory'],
    brewing: {
      temperature: '95-100°C',
      time: '5-7 minutes',
      servings: '20-25 cups per 100g'
    },
    bestTime: 'Evening, Before bed',
    emoji: '🌼'
  },
  {
    id: 'peppermint',
    name: 'Peppermint',
    origin: 'Global',
    description: 'Refreshing and invigorating with digestive benefits and cooling sensation',
    characteristics: ['Minty', 'Cooling', 'Refreshing', 'Digestive'],
    caffeine: 'Caffeine-Free',
    benefits: ['Digestive aid', 'Headache relief', 'Energy boost', 'Sinuses'],
    brewing: {
      temperature: '95-100°C',
      time: '3-5 minutes',
      servings: '25-30 cups per 100g'
    },
    bestTime: 'After meals, Morning',
    emoji: '🌿'
  },
  {
    id: 'hibiscus',
    name: 'Hibiscus',
    origin: 'Tropical regions',
    description: 'Tart, cranberry-like flavor with vibrant red color and vitamin C boost',
    characteristics: ['Tart', 'Fruity', 'Vibrant', 'Tangy'],
    caffeine: 'Caffeine-Free',
    benefits: ['Vitamin C', 'Blood pressure', 'Antioxidant', 'Immune support'],
    brewing: {
      temperature: '95-100°C',
      time: '5-10 minutes',
      servings: '15-20 cups per 100g'
    },
    bestTime: 'Afternoon, Iced',
    emoji: '🌺'
  },
  {
    id: 'rooibos',
    name: 'Rooibos',
    origin: 'South Africa',
    description: 'South African red bush tea with sweet, nutty flavor and antioxidant properties',
    characteristics: ['Sweet', 'Nutty', 'Smooth', 'Malty'],
    caffeine: 'Caffeine-Free',
    benefits: ['Antioxidant-rich', 'Skin health', 'Bone health', 'Allergy relief'],
    brewing: {
      temperature: '95-100°C',
      time: '5-7 minutes',
      servings: '20-25 cups per 100g'
    },
    bestTime: 'Any time',
    emoji: '🇿🇦'
  },
  {
    id: 'lemon-ginger',
    name: 'Lemon Ginger',
    origin: 'Blend',
    description: 'Warming and zesty blend perfect for immunity and digestion',
    characteristics: ['Spicy', 'Citrusy', 'Warming', 'Zesty'],
    caffeine: 'Caffeine-Free',
    benefits: ['Immunity boost', 'Digestion', 'Nausea relief', 'Anti-inflammatory'],
    brewing: {
      temperature: '95-100°C',
      time: '7-10 minutes',
      servings: '15-20 cups per 100g'
    },
    bestTime: 'Morning, When feeling unwell',
    emoji: '🍋'
  },
  {
    id: 'lavender',
    name: 'Lavender',
    origin: 'Mediterranean',
    description: 'Floral and aromatic with strong calming and sleep-inducing properties',
    characteristics: ['Floral', 'Aromatic', 'Calming', 'Herbal'],
    caffeine: 'Caffeine-Free',
    benefits: ['Anxiety relief', 'Sleep aid', 'Headache relief', 'Skin health'],
    brewing: {
      temperature: '95-100°C',
      time: '5-8 minutes',
      servings: '20-25 cups per 100g'
    },
    bestTime: 'Evening, Before bed',
    emoji: '💜'
  }
];

// Health benefits categories - Updated with green theme
const healthCategories = [
  {
    id: 'relaxation',
    name: 'Relaxation & Sleep',
    teas: ['Chamomile', 'Lavender', 'Lemon Balm', 'Valerian'],
    benefits: ['Reduces anxiety', 'Improves sleep quality', 'Calms nervous system'],
    icon: <FaBed className="text-2xl" />,
    color: 'from-emerald-500 to-green-600'
  },
  {
    id: 'digestion',
    name: 'Digestive Health',
    teas: ['Peppermint', 'Ginger', 'Fennel', 'Chamomile'],
    benefits: ['Soothes stomach', 'Reduces bloating', 'Aids digestion'],
    icon: <FaRecycle className="text-2xl" />,
    color: 'from-teal-500 to-emerald-600'
  },
  {
    id: 'immunity',
    name: 'Immunity Boost',
    teas: ['Echinacea', 'Ginger', 'Turmeric', 'Elderberry'],
    benefits: ['Fights colds', 'Reduces inflammation', 'Antiviral properties'],
    icon: <FaShieldAlt className="text-2xl" />,
    color: 'from-green-500 to-emerald-600'
  },
  {
    id: 'detox',
    name: 'Detox & Cleansing',
    teas: ['Dandelion', 'Nettle', 'Burdock Root', 'Milk Thistle'],
    benefits: ['Liver support', 'Kidney health', 'Natural diuretic'],
    icon: <FaWind className="text-2xl" />,
    color: 'from-lime-500 to-green-600'
  }
];

// Time-based recommendations - Updated with green theme
const timeRecommendations = [
  {
    time: 'Morning',
    description: 'Energizing and digestive blends to start your day',
    teas: ['Peppermint', 'Ginger', 'Lemon Verbena', 'Rosemary'],
    benefits: ['Wake up gently', 'Boost digestion', 'Energize naturally'],
    icon: '🌅',
    color: 'bg-emerald-100 dark:bg-emerald-900/20'
  },
  {
    time: 'Afternoon',
    description: 'Balancing and focusing blends for midday',
    teas: ['Rooibos', 'Hibiscus', 'Holy Basil', 'Gotu Kola'],
    benefits: ['Sustain energy', 'Improve focus', 'Reduce stress'],
    icon: '☀️',
    color: 'bg-green-100 dark:bg-green-900/20'
  },
  {
    time: 'Evening',
    description: 'Calming and relaxing blends to wind down',
    teas: ['Chamomile', 'Lavender', 'Passionflower', 'Valerian'],
    benefits: ['Promote relaxation', 'Prepare for sleep', 'Reduce anxiety'],
    icon: '🌙',
    color: 'bg-teal-100 dark:bg-teal-900/20'
  }
];

// Recipe ideas
const teaRecipes = [
  {
    name: 'Immune Booster',
    ingredients: ['Ginger', 'Turmeric', 'Lemon', 'Honey'],
    benefits: 'Fights colds, reduces inflammation',
    preparation: 'Simmer fresh ginger and turmeric, add lemon and honey',
    emoji: '🛡️'
  },
  {
    name: 'Sleep Well Blend',
    ingredients: ['Chamomile', 'Lavender', 'Valerian Root'],
    benefits: 'Promotes deep sleep, reduces anxiety',
    preparation: 'Steep blend for 10 minutes, add warm milk if desired',
    emoji: '😴'
  },
  {
    name: 'Digestive Relief',
    ingredients: ['Peppermint', 'Fennel', 'Ginger'],
    benefits: 'Soothes stomach, reduces bloating',
    preparation: 'Steep after meals, can drink warm or cold',
    emoji: '🌿'
  },
  {
    name: 'Stress Relief',
    ingredients: ['Holy Basil', 'Lemon Balm', 'Rooibos'],
    benefits: 'Calms nerves, reduces cortisol',
    preparation: 'Steep for 7 minutes, enjoy warm',
    emoji: '🧘'
  }
];

// Brewing styles for herbal tea
const brewingStyles = [
  {
    name: 'Traditional Steep',
    description: 'Standard method for dried herbs and flowers',
    steps: [
      'Heat water to 95-100°C',
      'Use 2-3g herbs per 200ml water',
      'Steep for 5-10 minutes',
      'Cover while steeping to preserve oils'
    ],
    icon: '🫖',
    bestFor: 'Flowers, leaves, chamomile, mint',
    color: 'emerald'
  },
  {
    name: 'Root Decoction',
    description: 'Method for roots, bark, and hard plant materials',
    steps: [
      'Simmer herbs in water for 10-20 minutes',
      'Use 5-7g herbs per 500ml water',
      'Strain and drink warm',
      'Store leftover decoction for 2-3 days'
    ],
    icon: '🌱',
    bestFor: 'Ginger, turmeric, dandelion root',
    color: 'green'
  },
  {
    name: 'Sun Tea',
    description: 'Gentle cold infusion using sunlight',
    steps: [
      'Add herbs to glass jar with water',
      'Place in sunlight for 4-8 hours',
      'Strain and refrigerate',
      'Enjoy within 24 hours'
    ],
    icon: '☀️',
    bestFor: 'Summer infusions, delicate herbs',
    color: 'teal'
  },
  {
    name: 'Medicinal Brew',
    description: 'Strong extraction for maximum benefits',
    steps: [
      'Use 5g herbs per 200ml water',
      'Simmer covered for 15-30 minutes',
      'Strain and drink 2-3 times daily',
      'Consult herbalist for dosages'
    ],
    icon: '⚕️',
    bestFor: 'Medicinal herbs, chronic conditions',
    color: 'cyan'
  }
];

const HerbalTeaPage = () => {
  const [selectedType, setSelectedType] = useState('chamomile');
  const [products, setProducts] = useState([]);
  const [brewingTime, setBrewingTime] = useState(7);
  const [waterTemp, setWaterTemp] = useState(98);
  const [selectedCategory, setSelectedCategory] = useState('relaxation');
  const [selectedTime, setSelectedTime] = useState('evening');
  const [selectedBrewing, setSelectedBrewing] = useState('traditional');

  // Fetch herbal tea products
  useEffect(() => {
    setTimeout(() => {
      const herbalTeaProducts = generateHerbalTeaProducts();
      setProducts(herbalTeaProducts);
    }, 500);
  }, []);

  const selectedTeaType = herbalTeaTypes.find(type => type.id === selectedType);
  const selectedHealthCategory = healthCategories.find(cat => cat.id === selectedCategory);
  const selectedTimeRecommendation = timeRecommendations.find(time => time.time.toLowerCase() === selectedTime);
  const selectedBrewingStyle = brewingStyles.find(style => style.name.toLowerCase().includes(selectedBrewing));

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section - Updated to green theme */}
      <section className="relative bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 text-white py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center">
              <div className="flex-1 text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <FaLeaf className="text-emerald-300" />
                  <span className="text-sm">Nature's Medicine Cabinet • 100% Caffeine-Free</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Discover <span className="text-emerald-300">Herbal Infusions</span>
                </h1>
                
                <p className="text-xl text-emerald-100 mb-8 max-w-2xl">
                  Nourish your body naturally with caffeine-free herbal blends designed for 
                  wellness, relaxation, and healing. Nature's gentle remedies in every cup.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors flex items-center space-x-2">
                    <FaShoppingBag />
                    <span>Shop Herbal Teas</span>
                  </button>
                  <Link
                    to="/wellness-guide"
                    className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center space-x-2"
                  >
                    <FaBookOpen />
                    <span>Wellness Guide</span>
                  </Link>
                </div>
              </div>
              
              <div className="mt-12 lg:mt-0 lg:ml-12">
                <div className="relative">
                  <div className="text-9xl animate-float">🌸</div>
                  <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Caffeine-Free
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Natural
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Herbal Tea Types - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Popular Herbal Infusions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                Explore nature's remedies, each with unique healing properties and flavors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {herbalTeaTypes.map((type) => (
                <div
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`cursor-pointer transition-all duration-300 rounded-2xl p-6 border-2 ${
                    selectedType === type.id
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                      : 'border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-4xl">{type.emoji}</div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                          {type.name}
                        </h3>
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 mb-1">
                            {type.origin}
                          </span>
                          <span className="text-xs px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300">
                            {type.caffeine}
                          </span>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        {type.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {type.characteristics.slice(0, 3).map((char, idx) => (
                          <span
                            key={idx}
                            className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
                          >
                            {char}
                          </span>
                        ))}
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                            <FaClock />
                            <span>Best Time</span>
                          </div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {type.bestTime}
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                            <FaRegClock />
                            <span>Steep Time</span>
                          </div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {type.brewing.time}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Selected Tea Details - Updated to green theme */}
      <section className="py-16 bg-emerald-50 dark:bg-gray-900/50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl overflow-hidden">
              <div className="p-8 md:p-12">
                <div className="flex flex-col lg:flex-row items-center lg:items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="text-6xl">{selectedTeaType?.emoji}</div>
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                          {selectedTeaType?.name} Herbal Tea
                        </h2>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaMountain />
                            <span>{selectedTeaType?.origin}</span>
                          </span>
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaSeedling />
                            <span>{selectedTeaType?.caffeine}</span>
                          </span>
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaCalendarAlt />
                            <span>Best: {selectedTeaType?.bestTime}</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="text-gray-700 dark:text-gray-300 text-lg mb-8">
                      {selectedTeaType?.description}
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                          Health Benefits
                        </h3>
                        <ul className="space-y-3">
                          {selectedTeaType?.benefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                              <FaCheckCircle className="text-emerald-500" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>

                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
                          Brewing Guide
                        </h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <FaThermometerHalf className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-gray-700 dark:text-gray-300">Water Temperature</span>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {selectedTeaType?.brewing.temperature}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <FaClock className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-gray-700 dark:text-gray-300">Steeping Time</span>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {selectedTeaType?.brewing.time}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <FaTint className="text-emerald-600 dark:text-emerald-400" />
                              <span className="text-gray-700 dark:text-gray-300">Servings</span>
                            </div>
                            <span className="font-bold text-gray-900 dark:text-white">
                              {selectedTeaType?.brewing.servings}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                          Best Paired With
                        </h3>
                        <div className="space-y-4">
                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <FaUtensils className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">Food Pairings</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {selectedTeaType?.id === 'chamomile' && 'Light cookies, honey, milk'}
                              {selectedTeaType?.id === 'peppermint' && 'Chocolate, citrus desserts, salads'}
                              {selectedTeaType?.id === 'hibiscus' && 'Fruit salads, spicy foods, iced with lemon'}
                              {selectedTeaType?.id === 'rooibos' && 'Dairy, nuts, baked goods'}
                              {selectedTeaType?.id === 'lemon-ginger' && 'Honey, lemon slices, light snacks'}
                              {selectedTeaType?.id === 'lavender' && 'Lavender honey, shortbread, berries'}
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <FaMugHot className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">Enhancements</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {selectedTeaType?.id === 'chamomile' && 'Add honey and warm milk for sleep'}
                              {selectedTeaType?.id === 'peppermint' && 'Add fresh mint leaves and lemon'}
                              {selectedTeaType?.id === 'hibiscus' && 'Add citrus and sweetener to balance tartness'}
                              {selectedTeaType?.id === 'rooibos' && 'Excellent with milk and sugar'}
                              {selectedTeaType?.id === 'lemon-ginger' && 'Add extra fresh ginger and lemon'}
                              {selectedTeaType?.id === 'lavender' && 'Add a touch of honey for sweetness'}
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <FaFlask className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">Medicinal Uses</span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              {selectedTeaType?.id === 'chamomile' && 'Traditional sleep aid, anxiety relief'}
                              {selectedTeaType?.id === 'peppermint' && 'Digestive issues, headache relief'}
                              {selectedTeaType?.id === 'hibiscus' && 'Blood pressure, immune support'}
                              {selectedTeaType?.id === 'rooibos' && 'Allergies, skin conditions, antioxidants'}
                              {selectedTeaType?.id === 'lemon-ginger' && 'Cold and flu, nausea, inflammation'}
                              {selectedTeaType?.id === 'lavender' && 'Anxiety, insomnia, headache relief'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-8 text-white text-center">
                      <div className="text-5xl mb-4">{selectedTeaType?.emoji}</div>
                      <h3 className="text-xl font-bold mb-2">Wellness Tip</h3>
                      <p className="text-emerald-100 mb-4">
                        {selectedTeaType?.id === 'chamomile' && 'Drink 30 minutes before bed for best sleep'}
                        {selectedTeaType?.id === 'peppermint' && 'Drink after meals for digestive support'}
                        {selectedTeaType?.id === 'hibiscus' && 'Drink daily for blood pressure benefits'}
                        {selectedTeaType?.id === 'rooibos' && 'Safe for children and pregnant women'}
                        {selectedTeaType?.id === 'lemon-ginger' && 'Drink warm when feeling unwell'}
                        {selectedTeaType?.id === 'lavender' && 'Use in aromatherapy and tea for anxiety'}
                      </p>
                      <div className="text-sm text-emerald-200">
                        <div className="flex items-center justify-center space-x-2 mb-2">
                          <FaClock />
                          <span>Best Time: {selectedTeaType?.bestTime}</span>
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

      {/* Health Categories - Updated with green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Herbal Tea by Wellness Goal
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                Choose herbs based on your specific wellness needs and goals
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {healthCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`text-left transition-all duration-300 rounded-2xl p-6 ${
                    selectedCategory === category.id
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 border-2 border-emerald-500'
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl mb-4">
                    {category.icon}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {category.name}
                  </h3>
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
                      Recommended teas:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {category.teas.slice(0, 3).map((tea, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
                        >
                          {tea}
                        </span>
                      ))}
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {category.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700 dark:text-gray-300">
                        <FaCheckCircle className="text-emerald-500 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            {/* Selected Category Details */}
            {selectedHealthCategory && (
              <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8 mt-8">
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl">
                    {selectedHealthCategory.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {selectedHealthCategory.name}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Recommended herbal teas and their specific benefits
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedHealthCategory.teas.map((tea, idx) => {
                    const teaInfo = herbalTeaTypes.find(t => t.name === tea) || 
                                    { emoji: '🌿', description: 'Traditional herbal remedy' };
                    return (
                      <div
                        key={idx}
                        className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/10 dark:to-green-900/10 rounded-2xl p-6"
                      >
                        <div className="flex items-center space-x-3 mb-4">
                          <div className="text-3xl">{teaInfo.emoji}</div>
                          <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {tea}
                          </h4>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                          {teaInfo.description}
                        </p>
                        <div className="space-y-2">
                          <div className="flex items-center space-x-2 text-sm">
                            <FaClock className="text-emerald-500" />
                            <span className="text-gray-700 dark:text-gray-300">
                              Steep: {teaInfo.brewing?.time || '5-7 minutes'}
                            </span>
                          </div>
                          <div className="flex items-center space-x-2 text-sm">
                            <FaThermometerHalf className="text-emerald-500" />
                            <span className="text-gray-700 dark:text-gray-300">
                              Temp: {teaInfo.brewing?.temperature || '95-100°C'}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Brewing Methods Section */}
      <section className="py-16 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Herbal Brewing Methods
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Different techniques to extract maximum benefits from herbs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {brewingStyles.map((style) => (
                <button
                  key={style.name}
                  onClick={() => setSelectedBrewing(style.name.toLowerCase())}
                  className={`text-left transition-all duration-300 rounded-2xl p-6 ${
                    selectedBrewing === style.name.toLowerCase()
                      ? 'bg-emerald-100 dark:bg-emerald-900/30 border-2 border-emerald-500'
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="text-3xl mb-4">{style.icon}</div>
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                    {style.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {style.description}
                  </p>
                  <div className="text-xs text-emerald-600 dark:text-emerald-400">
                    Best for: {style.bestFor}
                  </div>
                </button>
              ))}
            </div>

            {/* Selected Brewing Details */}
            {selectedBrewingStyle && (
              <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8">
                <div className="flex flex-col lg:flex-row items-center lg:items-start">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                      {selectedBrewingStyle.name} Instructions
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Steps
                        </h4>
                        <ul className="space-y-4">
                          {selectedBrewingStyle.steps.map((step, idx) => (
                            <li key={idx} className="flex items-start space-x-3">
                              <div className="flex-shrink-0 w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-full flex items-center justify-center">
                                <span className="font-bold text-emerald-600 dark:text-emerald-400">
                                  {idx + 1}
                                </span>
                              </div>
                              <span className="text-gray-700 dark:text-gray-300 pt-1">
                                {step}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          Tips & Notes
                        </h4>
                        <div className="space-y-4">
                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                              <FaThermometerHalf className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Temperature Control
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Roots and barks need boiling water, delicate flowers need slightly cooler
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                              <FaRegClock className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Steeping Time
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Medicinal herbs need longer steeping (10+ minutes) for full benefits
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                              <FaRecycle className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Reuse Herbs
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Many herbs can be steeped multiple times, especially roots and barks
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-8 text-white text-center">
                      <div className="text-5xl mb-4">{selectedBrewingStyle.icon}</div>
                      <h3 className="text-xl font-bold mb-2">Perfect Brew</h3>
                      <p className="text-emerald-100 mb-6">
                        Follow these steps for maximum herbal benefits
                      </p>
                      <Link
                        to={`/brew-guide/${selectedBrewingStyle.name.toLowerCase().replace(' ', '-')}`}
                        className="inline-flex items-center space-x-2 px-6 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors"
                      >
                        <span>Detailed Guide</span>
                        <FaArrowRight />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Time-based Recommendations - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Herbal Tea for Every Time of Day
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Match your herbal infusion to your daily rhythm for maximum benefits
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {timeRecommendations.map((time) => (
                <button
                  key={time.time}
                  onClick={() => setSelectedTime(time.time.toLowerCase())}
                  className={`text-left transition-all duration-300 rounded-2xl p-6 ${
                    selectedTime === time.time.toLowerCase()
                      ? `${time.color} border-2 border-emerald-500`
                      : 'bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="text-3xl mb-4">{time.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                    {time.time}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                    {time.description}
                  </p>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">
                      Top Recommendations:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {time.teas.slice(0, 4).map((tea, idx) => (
                        <span
                          key={idx}
                          className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
                        >
                          {tea}
                        </span>
                      ))}
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {time.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm text-gray-700 dark:text-gray-300">
                        <FaCheckCircle className="text-emerald-500 mt-0.5" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            {/* Selected Time Details */}
            {selectedTimeRecommendation && (
              <div className="mt-8 bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="text-4xl">{selectedTimeRecommendation.icon}</div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                        {selectedTimeRecommendation.time} Ritual
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {selectedTimeRecommendation.description}
                      </p>
                    </div>
                  </div>
                  
                  <div className="hidden md:block">
                    <div className="text-5xl animate-pulse">
                      {selectedTime === 'morning' ? '🌅' : 
                       selectedTime === 'afternoon' ? '☀️' : '🌙'}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Recommended Preparation
                    </h4>
                    <div className="space-y-4">
                      {selectedTime === 'morning' && (
                        <>
                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Wake-up Blend:</strong> Combine peppermint and ginger for an energizing start.
                            </p>
                          </div>
                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Digestive Aid:</strong> Drink 30 minutes before breakfast to stimulate digestion.
                            </p>
                          </div>
                        </>
                      )}
                      {selectedTime === 'afternoon' && (
                        <>
                          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Focus Blend:</strong> Rooibos with holy basil for sustained concentration.
                            </p>
                          </div>
                          <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Stress Relief:</strong> Sip hibiscus tea to combat afternoon stress.
                            </p>
                          </div>
                        </>
                      )}
                      {selectedTime === 'evening' && (
                        <>
                          <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Sleep Ritual:</strong> Chamomile with lavender 1 hour before bedtime.
                            </p>
                          </div>
                          <div className="p-4 bg-teal-50 dark:bg-teal-900/20 rounded-xl">
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              <strong>Digital Detox:</strong> Replace screen time with calming herbal tea.
                            </p>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Tea Recipes for {selectedTimeRecommendation.time}
                    </h4>
                    <div className="space-y-4">
                      {teaRecipes
                        .filter(recipe => {
                          if (selectedTime === 'morning') return recipe.name.includes('Immune') || recipe.name.includes('Digestive');
                          if (selectedTime === 'afternoon') return recipe.name.includes('Stress');
                          return recipe.name.includes('Sleep');
                        })
                        .map((recipe, idx) => (
                          <div key={idx} className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-3 mb-2">
                              <div className="text-2xl">{recipe.emoji}</div>
                              <h5 className="font-semibold text-gray-900 dark:text-white">{recipe.name}</h5>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              <strong>Benefits:</strong> {recipe.benefits}
                            </p>
                            <p className="text-sm text-gray-700 dark:text-gray-300">
                              {recipe.preparation}
                            </p>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Brewing Guide - Updated to green theme */}
      <section className="py-16 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Herbal Tea Brewing Guide
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Herbal teas often benefit from longer steeping times to extract medicinal properties
              </p>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-xl p-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <div className="space-y-8">
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-lg font-semibold text-gray-900 dark:text-white">
                          Steeping Time
                        </label>
                        <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                          {brewingTime} minutes
                        </span>
                      </div>
                      <input
                        type="range"
                        min="3"
                        max="15"
                        step="1"
                        value={brewingTime}
                        onChange={(e) => setBrewingTime(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Light (3-5 min)</span>
                        <span>Medicinal (10-15 min)</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <label className="text-lg font-semibold text-gray-900 dark:text-white">
                          Water Temperature
                        </label>
                        <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                          {waterTemp}°C
                        </span>
                      </div>
                      <input
                        type="range"
                        min="85"
                        max="100"
                        step="1"
                        value={waterTemp}
                        onChange={(e) => setWaterTemp(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Warm (85°C)</span>
                        <span>Boiling (100°C)</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Extraction Level:
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {brewingTime < 5 ? 'Light flavor extraction, delicate taste' :
                       brewingTime < 8 ? 'Moderate extraction, balanced flavor and benefits' :
                       brewingTime < 12 ? 'Strong medicinal extraction, maximum benefits' :
                       'Very strong extraction, potent medicinal properties'}
                    </p>
                    <div className="mt-4 p-3 bg-green-100 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-800 dark:text-green-200">
                        💡 Tip: For medicinal benefits, steep herbs for 10+ minutes.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="relative mb-8">
                    <div className="text-8xl animate-float">🌿</div>
                    <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      {waterTemp}°C
                    </div>
                    <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      {brewingTime} min
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Herbal Brewing Tips
                    </h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Use boiling water for roots, bark, and berries</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Cover while steeping to preserve volatile oils</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Roots and barks need longer steeping than flowers</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Fresh herbs need less time than dried herbs</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Herbal Tea Products - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Premium Herbal Blends
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  100% caffeine-free herbal infusions for wellness and relaxation
                </p>
              </div>
              <Link
                to="/shop/herbal"
                className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-semibold hover:text-emerald-700 dark:hover:text-emerald-300"
              >
                <span>View All</span>
                <FaArrowRight />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.slice(0, 6).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-3xl p-12 text-center text-white">
              <div className="text-6xl mb-6">💚</div>
              <h2 className="text-3xl font-bold mb-4">
                Create Your Herbal Wellness Ritual
              </h2>
              <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                Experience the healing power of nature. Start with our wellness sampler 
                and discover herbal blends tailored to your needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors flex items-center justify-center space-x-2">
                  <FaShoppingBag />
                  <span>Shop Herbal Collection</span>
                </button>
                <Link
                  to="/wellness-assessment"
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Get Personalized Recommendations
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Product Card Component for Herbal Tea - Updated to green theme
const ProductCard = ({ product }) => {
  return (
    <div className="group bg-white dark:bg-gray-900 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all hover:shadow-xl">
      <div className="relative h-48 bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl animate-float">{product.emoji}</div>
        </div>
        
        {product.badges?.map((badge, idx) => (
          <div
            key={idx}
            className="absolute top-4 left-4"
          >
            <span className={`px-3 py-1 rounded-full text-xs font-bold text-white ${
              badge.type === 'wellness' ? 'bg-emerald-500' :
              badge.type === 'organic' ? 'bg-green-500' :
              badge.type === 'caffeine-free' ? 'bg-blue-500' : 'bg-gray-800'
            }`}>
              {badge.text}
            </span>
          </div>
        ))}
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              {product.name}
            </h3>
            <div className="flex items-center space-x-2 mt-1">
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {product.origin}
              </span>
              <span className="text-xs px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full">
                {product.caffeine}
              </span>
            </div>
          </div>
          <div className="flex items-center">
            <FaStar className="text-yellow-500 mr-1" />
            <span className="font-bold">{product.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {product.benefits?.slice(0, 3).map((benefit, idx) => (
            <span
              key={idx}
              className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
            >
              {benefit}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <div>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              ${product.price}
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              per 100g • Free shipping
            </p>
          </div>
          
          <button className="opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300 bg-emerald-500 text-white p-3 rounded-full hover:bg-emerald-600">
            <FaShoppingBag />
          </button>
        </div>
      </div>
    </div>
  );
};

// Helper function to generate herbal tea products
const generateHerbalTeaProducts = () => {
  return [
    {
      id: 'chamomile-dream',
      name: 'Chamomile Dream',
      origin: 'Egypt',
      caffeine: 'Caffeine-Free',
      description: 'Premium Egyptian chamomile flowers for deep relaxation and sleep',
      price: 18.99,
      rating: 4.8,
      emoji: '🌼',
      badges: [{ text: 'Sleep Aid', type: 'wellness' }, { text: 'Organic', type: 'organic' }],
      benefits: ['Promotes sleep', 'Reduces anxiety', 'Calms nerves', 'Digestive aid']
    },
    {
      id: 'peppermint-refresh',
      name: 'Peppermint Refresh',
      origin: 'USA, Pacific Northwest',
      caffeine: 'Caffeine-Free',
      description: 'Organic peppermint leaves for digestive health and fresh breath',
      price: 16.99,
      rating: 4.7,
      emoji: '🌿',
      badges: [{ text: 'Digestive', type: 'wellness' }, { text: 'Organic', type: 'organic' }],
      benefits: ['Aids digestion', 'Freshens breath', 'Headache relief', 'Energizing']
    },
    {
      id: 'hibiscus-sunrise',
      name: 'Hibiscus Sunrise',
      origin: 'Sudan',
      caffeine: 'Caffeine-Free',
      description: 'Vibrant hibiscus flowers rich in vitamin C and antioxidants',
      price: 15.99,
      rating: 4.6,
      emoji: '🌺',
      badges: [{ text: 'Vitamin C', type: 'wellness' }, { text: 'Antioxidant', type: 'organic' }],
      benefits: ['High in vitamin C', 'Blood pressure', 'Immune support', 'Antioxidant']
    },
    {
      id: 'rooibos-nectar',
      name: 'Rooibos Nectar',
      origin: 'South Africa',
      caffeine: 'Caffeine-Free',
      description: 'Sweet, naturally caffeine-free red bush tea with antioxidant properties',
      price: 19.99,
      rating: 4.7,
      emoji: '🇿🇦',
      badges: [{ text: 'Antioxidant', type: 'wellness' }, { text: 'Caffeine-Free', type: 'caffeine-free' }],
      benefits: ['Rich in antioxidants', 'Skin health', 'Allergy relief', 'Bone health']
    },
    {
      id: 'ginger-wellness',
      name: 'Ginger Wellness',
      origin: 'India',
      caffeine: 'Caffeine-Free',
      description: 'Potent ginger root blend for immunity and digestive health',
      price: 17.99,
      rating: 4.8,
      emoji: '🍋',
      badges: [{ text: 'Immune Boost', type: 'wellness' }, { text: 'Digestive', type: 'organic' }],
      benefits: ['Boosts immunity', 'Aids digestion', 'Nausea relief', 'Anti-inflammatory']
    },
    {
      id: 'lavender-serenity',
      name: 'Lavender Serenity',
      origin: 'France, Provence',
      caffeine: 'Caffeine-Free',
      description: 'Premium French lavender buds for relaxation and stress relief',
      price: 22.99,
      rating: 4.9,
      emoji: '💜',
      badges: [{ text: 'Relaxation', type: 'wellness' }, { text: 'Organic', type: 'organic' }],
      benefits: ['Reduces anxiety', 'Promotes sleep', 'Headache relief', 'Calming']
    }
  ];
};

export default HerbalTeaPage;