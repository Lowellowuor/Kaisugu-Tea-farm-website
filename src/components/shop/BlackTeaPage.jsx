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
  FaWeight,
  FaPercentage,
  FaRecycle,
  FaBrain,
  FaHeartbeat,
  FaBatteryFull,
  FaEye,
  FaShieldAlt
} from 'react-icons/fa';

// Black tea types data
const blackTeaTypes = [
  {
    id: 'assam',
    name: 'Assam',
    origin: 'India',
    description: 'Bold, malty, and robust with a deep amber color',
    characteristics: ['Malty', 'Robust', 'Full-bodied', 'Energizing'],
    brewing: {
      temperature: '95-100°C',
      time: '3-5 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'High',
    pairings: ['Milk', 'Sugar', 'Spices', 'Breakfast foods'],
    emoji: '🇮🇳'
  },
  {
    id: 'ceylon',
    name: 'Ceylon',
    origin: 'Sri Lanka',
    description: 'Bright, brisk, and citrusy with golden hues',
    characteristics: ['Citrusy', 'Bright', 'Medium-bodied', 'Aromatic'],
    brewing: {
      temperature: '90-95°C',
      time: '3-4 minutes',
      servings: '20-25 cups per 100g'
    },
    caffeine: 'Medium-High',
    pairings: ['Lemon', 'Honey', 'Pastries', 'Fruit'],
    emoji: '☀️'
  },
  {
    id: 'darjeeling',
    name: 'Darjeeling',
    origin: 'India',
    description: 'Delicate, floral, and muscatel - the "Champagne of Teas"',
    characteristics: ['Floral', 'Muscatel', 'Delicate', 'Complex'],
    brewing: {
      temperature: '85-90°C',
      time: '2-3 minutes',
      servings: '25-30 cups per 100g'
    },
    caffeine: 'Medium',
    pairings: ['Plain', 'Light snacks', 'Afternoon tea'],
    emoji: '⛰️'
  },
  {
    id: 'kericho-gold',
    name: 'Kericho Gold',
    origin: 'Kenya',
    description: 'Rich, smooth, and coppery with bright notes',
    characteristics: ['Coppery', 'Smooth', 'Bright', 'Rich'],
    brewing: {
      temperature: '95-100°C',
      time: '4-5 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'High',
    pairings: ['Milk', 'Sugar', 'Chocolate', 'Biscuits'],
    emoji: '🌟'
  },
  {
    id: 'earl-grey',
    name: 'Earl Grey',
    origin: 'Blend',
    description: 'Classic black tea infused with bergamot oil',
    characteristics: ['Bergamot', 'Aromatic', 'Citrusy', 'Traditional'],
    brewing: {
      temperature: '95-100°C',
      time: '3-4 minutes',
      servings: '20-25 cups per 100g'
    },
    caffeine: 'Medium',
    pairings: ['Plain', 'Shortbread', 'Scones', 'Lemon'],
    emoji: '🫖'
  },
  {
    id: 'lapsang-souchong',
    name: 'Lapsang Souchong',
    origin: 'China',
    description: 'Smoky, piney, and distinctive smoked tea',
    characteristics: ['Smoky', 'Piney', 'Strong', 'Unique'],
    brewing: {
      temperature: '95-100°C',
      time: '3-4 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'Medium',
    pairings: ['Savory foods', 'Cheese', 'Smoked meats'],
    emoji: '🔥'
  }
];

// Health benefits data - Updated with green theme icons and content
const healthBenefits = [
  {
    title: 'Rich in Antioxidants',
    description: 'Contains powerful polyphenols that combat oxidative stress',
    icon: <FaShieldAlt className="text-2xl" />,
    details: ['Supports heart health', 'Reduces inflammation', 'Protects cells from damage'],
    color: 'from-emerald-500 to-green-600'
  },
  {
    title: 'Natural Energy Boost',
    description: 'Balanced caffeine with L-theanine for sustained focus',
    icon: <FaBatteryFull className="text-2xl" />,
    details: ['Improves mental alertness', 'Enhances concentration', 'Sustained energy'],
    color: 'from-teal-500 to-emerald-600'
  },
  {
    title: 'Digestive Support',
    description: 'Promotes healthy digestion and gut microbiome',
    icon: <FaRecycle className="text-2xl" />,
    details: ['Aids digestion', 'Reduces bloating', 'Supports gut health'],
    color: 'from-green-500 to-emerald-600'
  },
  {
    title: 'Immune System',
    description: 'Contains antimicrobial and immune-boosting properties',
    icon: <FaHeartbeat className="text-2xl" />,
    details: ['Antibacterial properties', 'Viral protection', 'Overall wellness'],
    color: 'from-lime-500 to-green-600'
  }
];

// Brewing styles for black tea
const brewingStyles = [
  {
    name: 'Traditional Brew',
    description: 'Classic method using a teapot or infuser',
    steps: [
      'Heat water to 95-100°C',
      'Use 2-3g tea per 200ml water',
      'Steep for 3-5 minutes',
      'Add milk or lemon as desired'
    ],
    icon: '🫖',
    bestFor: 'Assam, English Breakfast',
    color: 'emerald'
  },
  {
    name: 'Gongfu Style',
    description: 'Chinese method with multiple short infusions',
    steps: [
      'Use 5-7g tea in gaiwan',
      'Water at 95-100°C',
      'Short steeps (15-30 seconds)',
      'Multiple infusions (5-8 times)'
    ],
    icon: '🍂',
    bestFor: 'High-quality loose leaf',
    color: 'green'
  },
  {
    name: 'Iced Tea',
    description: 'Cold brew method for refreshing iced tea',
    steps: [
      'Add 15g tea to 1L cold water',
      'Refrigerate for 8-12 hours',
      'Strain and serve over ice',
      'Sweeten to taste'
    ],
    icon: '🧊',
    bestFor: 'Summer refreshment, Sweet tea',
    color: 'teal'
  },
  {
    name: 'Masala Chai',
    description: 'Indian spiced tea preparation',
    steps: [
      'Simmer spices in water',
      'Add tea leaves and steep',
      'Add milk and simmer',
      'Sweeten and strain'
    ],
    icon: '🌿',
    bestFor: 'Assam, strong black teas',
    color: 'cyan'
  }
];

const BlackTeaPage = () => {
  const [selectedType, setSelectedType] = useState('kericho-gold');
  const [products, setProducts] = useState([]);
  const [brewingTime, setBrewingTime] = useState(4);
  const [waterTemp, setWaterTemp] = useState(95);
  const [selectedBrewing, setSelectedBrewing] = useState('traditional');

  // Fetch black tea products
  useEffect(() => {
    setTimeout(() => {
      const blackTeaProducts = generateBlackTeaProducts();
      setProducts(blackTeaProducts);
    }, 500);
  }, []);

  const selectedTeaType = blackTeaTypes.find(type => type.id === selectedType);
  const selectedBrewingStyle = brewingStyles.find(style => style.name.toLowerCase().includes(selectedBrewing));

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section - Updated to green theme */}
      <section className="relative bg-gradient-to-r from-emerald-700 to-green-800 dark:from-emerald-900 dark:to-green-900 text-white py-16 md:py-24 overflow-hidden">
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
                  <span className="text-sm">The World's Most Popular Tea</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Discover <span className="text-emerald-300">Black Tea</span>
                </h1>
                
                <p className="text-xl text-emerald-100 mb-8 max-w-2xl">
                  Bold, robust, and full of character. Black tea offers a rich experience 
                  with complex flavors ranging from malty and earthy to fruity and floral.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors flex items-center space-x-2">
                    <FaShoppingBag />
                    <span>Shop Black Tea</span>
                  </button>
                  <Link
                    to="/tea-guide/brewing"
                    className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center space-x-2"
                  >
                    <FaBookOpen />
                    <span>Brewing Guide</span>
                  </Link>
                </div>
              </div>
              
              <div className="mt-12 lg:mt-0 lg:ml-12">
                <div className="relative">
                  <div className="text-9xl animate-float">🫖</div>
                  <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Rich
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Bold
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Black Tea Types - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Types of Black Tea
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                Explore different varieties from around the world, each with unique characteristics
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {blackTeaTypes.map((type) => (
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
                          <span className="text-xs px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300">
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
                            <FaThermometerHalf />
                            <span>Temp</span>
                          </div>
                          <div className="font-semibold text-gray-900 dark:text-white">
                            {type.brewing.temperature}
                          </div>
                        </div>
                        <div>
                          <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                            <FaRegClock />
                            <span>Time</span>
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
                          {selectedTeaType?.name} Black Tea
                        </h2>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaMountain />
                            <span>{selectedTeaType?.origin}</span>
                          </span>
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaBatteryFull />
                            <span>{selectedTeaType?.caffeine} Caffeine</span>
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
                          Perfect Pairings
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedTeaType?.pairings.map((pairing, idx) => (
                            <span
                              key={idx}
                              className="px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full"
                            >
                              {pairing}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-8 text-white text-center">
                      <div className="text-5xl mb-4">☕</div>
                      <h3 className="text-xl font-bold mb-2">Perfect Brew</h3>
                      <p className="text-emerald-100 mb-4">
                        Use freshly boiled water for optimal extraction
                      </p>
                      <div className="text-sm text-emerald-200">
                        <div className="flex items-center justify-center space-x-2 mb-2">
                          <FaThermometerHalf />
                          <span>Ideal: {selectedTeaType?.brewing.temperature}</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                          <FaClock />
                          <span>Steep: {selectedTeaType?.brewing.time}</span>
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

      {/* Health Benefits - Updated with green theme components */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Health Benefits of Black Tea
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                Beyond its rich flavor, black tea offers numerous health benefits backed by science
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthBenefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all hover:shadow-xl"
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl mb-4">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    {benefit.description}
                  </p>
                  <ul className="space-y-2">
                    {benefit.details.map((detail, detailIdx) => (
                      <li key={detailIdx} className="flex items-center space-x-2 text-sm text-gray-700 dark:text-gray-300">
                        <FaCheckCircle className="text-emerald-500" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brewing Methods Section */}
      <section className="py-16 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Brewing Methods
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Different techniques to bring out the best in your black tea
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
                              Use freshly boiled water (95-100°C) for optimal flavor extraction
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
                              Adjust steeping time to taste: longer for stronger, shorter for milder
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
                        Follow these steps for the perfect cup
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

      {/* Interactive Brewing Guide - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Interactive Brewing Guide
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Adjust the parameters to find your perfect brew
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
                          {brewingTime} min
                        </span>
                      </div>
                      <input
                        type="range"
                        min="1"
                        max="10"
                        step="0.5"
                        value={brewingTime}
                        onChange={(e) => setBrewingTime(parseFloat(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Light (1-2 min)</span>
                        <span>Strong (5+ min)</span>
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
                        min="70"
                        max="100"
                        step="1"
                        value={waterTemp}
                        onChange={(e) => setWaterTemp(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Cool (70°C)</span>
                        <span>Boiling (100°C)</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Your Perfect Brew:
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {brewingTime < 3 ? 'Light and delicate flavor' :
                       brewingTime < 5 ? 'Well-balanced and aromatic' :
                       'Strong, bold, and full-bodied'}
                      {' '}
                      {waterTemp < 85 ? 'with subtle notes' :
                       waterTemp < 95 ? 'with good extraction' :
                       'with maximum flavor extraction'}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="relative mb-8">
                    <div className="text-8xl animate-float">☕</div>
                    <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      {waterTemp}°C
                    </div>
                    <div className="absolute -bottom-4 -left-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                      {brewingTime} min
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                      Pro Tips
                    </h3>
                    <ul className="space-y-3 text-left">
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Use filtered water for best taste</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Pre-warm your teapot or cup</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Use 2-3 grams of tea per 200ml water</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Black Tea Products - Updated to green theme */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Premium Black Teas
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Hand-picked selection of our finest black teas
                </p>
              </div>
              <Link
                to="/shop/black"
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
              <div className="text-6xl mb-6">🎁</div>
              <h2 className="text-3xl font-bold mb-4">
                Start Your Black Tea Journey
              </h2>
              <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of tea lovers who've discovered the perfect black tea. 
                Try our sampler pack and find your favorite.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors flex items-center justify-center space-x-2">
                  <FaShoppingBag />
                  <span>Shop Black Tea Collection</span>
                </button>
                <Link
                  to="/tea-guide"
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Learn More About Tea
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Product Card Component for Black Tea - Updated to green theme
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
              badge.type === 'best' ? 'bg-emerald-500' :
              badge.type === 'organic' ? 'bg-green-500' :
              'bg-gray-800'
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
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {product.origin}
            </p>
          </div>
          <div className="flex items-center">
            <FaStar className="text-amber-500 mr-1" />
            <span className="font-bold">{product.rating}</span>
          </div>
        </div>

        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {product.characteristics?.slice(0, 3).map((char, idx) => (
            <span
              key={idx}
              className="text-xs bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 px-3 py-1 rounded-full"
            >
              {char}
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

// Helper function to generate black tea products
const generateBlackTeaProducts = () => {
  return [
    {
      id: 'kericho-gold-premium',
      name: 'Kericho Gold Premium',
      origin: 'Kenya, Kericho Highlands',
      description: 'Exceptional single-origin black tea with golden tips and malty sweetness',
      price: 24.99,
      rating: 4.9,
      emoji: '🌟',
      badges: [{ text: 'Best Seller', type: 'best' }, { text: 'Organic', type: 'organic' }],
      characteristics: ['Malty', 'Sweet', 'Golden Tips', 'Smooth']
    },
    {
      id: 'assam-monsoon',
      name: 'Assam Monsoon',
      origin: 'India, Assam Valley',
      description: 'Robust and full-bodied with distinct malty notes and bright color',
      price: 19.99,
      rating: 4.7,
      emoji: '🌧️',
      badges: [{ text: 'Rainforest Alliance', type: 'organic' }],
      characteristics: ['Malty', 'Robust', 'Full-bodied', 'Bright']
    },
    {
      id: 'darjeeling-first-flush',
      name: 'Darjeeling First Flush',
      origin: 'India, Darjeeling',
      description: 'Delicate muscatel flavor with floral notes - the champagne of teas',
      price: 34.99,
      rating: 4.8,
      emoji: '⛰️',
      badges: [{ text: 'Limited', type: 'best' }, { text: 'Estate Grown', type: 'organic' }],
      characteristics: ['Floral', 'Muscatel', 'Delicate', 'Aromatic']
    },
    {
      id: 'ceylon-uppa',
      name: 'Ceylon UPPA',
      origin: 'Sri Lanka, Uva Province',
      description: 'Bright, brisk, and citrusy with a beautiful golden-orange liquor',
      price: 21.99,
      rating: 4.6,
      emoji: '☀️',
      badges: [{ text: 'Single Origin', type: 'organic' }],
      characteristics: ['Citrusy', 'Bright', 'Brisk', 'Golden']
    },
    {
      id: 'earl-grey-royal',
      name: 'Earl Grey Royal',
      origin: 'Blend',
      description: 'Premium black tea infused with natural bergamot oil from Italy',
      price: 18.99,
      rating: 4.5,
      emoji: '👑',
      badges: [{ text: 'Classic', type: 'best' }],
      characteristics: ['Bergamot', 'Aromatic', 'Smooth', 'Traditional']
    },
    {
      id: 'english-breakfast',
      name: 'English Breakfast',
      origin: 'Blend',
      description: 'A hearty blend perfect for morning, with strength and rich flavor',
      price: 16.99,
      rating: 4.4,
      emoji: '🫖',
      badges: [{ text: 'Everyday', type: 'best' }],
      characteristics: ['Robust', 'Rich', 'Energizing', 'Classic']
    }
  ];
};

export default BlackTeaPage;