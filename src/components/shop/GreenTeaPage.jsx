import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaClock, 
  FaThermometerHalf, 
  FaStar,
  FaHeart,
  FaShoppingBag,
  FaArrowRight,
  FaTint,
  FaMountain,
  FaSeedling,
  FaAward,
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

// Green tea types data
const greenTeaTypes = [
  {
    id: 'sencha',
    name: 'Sencha',
    origin: 'Japan',
    description: 'Most popular Japanese green tea, steamed for fresh grassy flavor',
    characteristics: ['Grassy', 'Fresh', 'Vegetal', 'Balanced'],
    processing: 'Steamed',
    color: 'Bright green',
    brewing: {
      temperature: '70-80°C',
      time: '1-2 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'Medium',
    healthBenefits: ['High in antioxidants', 'Boosts metabolism', 'Supports brain health'],
    emoji: '🇯🇵'
  },
  {
    id: 'matcha',
    name: 'Matcha',
    origin: 'Japan',
    description: 'Stone-ground powdered tea with vibrant color and rich umami flavor',
    characteristics: ['Umami', 'Creamy', 'Vibrant', 'Earthy'],
    processing: 'Stone-ground',
    color: 'Vivid green',
    brewing: {
      temperature: '75-85°C',
      time: 'Whisked',
      servings: '20-30 servings per 30g'
    },
    caffeine: 'Medium-High',
    healthBenefits: ['Highest antioxidants', 'Calming energy', 'Detoxifying'],
    emoji: '🍵'
  },
  {
    id: 'dragon-well',
    name: 'Dragon Well (Longjing)',
    origin: 'China',
    description: 'Premium pan-fired tea with chestnut aroma and sweet aftertaste',
    characteristics: ['Chestnut', 'Sweet', 'Mellow', 'Pan-fired'],
    processing: 'Pan-fired',
    color: 'Jade green',
    brewing: {
      temperature: '75-85°C',
      time: '2-3 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'Low-Medium',
    healthBenefits: ['Digestive aid', 'Rich in catechins', 'Heart health'],
    emoji: '🐉'
  },
  {
    id: 'gyokuro',
    name: 'Gyokuro',
    origin: 'Japan',
    description: 'Shade-grown luxury tea with deep umami and sweet flavor',
    characteristics: ['Umami', 'Sweet', 'Rich', 'Shade-grown'],
    processing: 'Shade-grown & Steamed',
    color: 'Deep green',
    brewing: {
      temperature: '50-60°C',
      time: '2-3 minutes',
      servings: '10-15 cups per 100g'
    },
    caffeine: 'High',
    healthBenefits: ['High L-theanine', 'Mental clarity', 'Stress reduction'],
    emoji: '🌿'
  },
  {
    id: 'gunpowder',
    name: 'Gunpowder',
    origin: 'China',
    description: 'Pellet-rolled tea that unfurls when steeped, with smoky notes',
    characteristics: ['Smoky', 'Robust', 'Rolled', 'Long-lasting'],
    processing: 'Pan-fired & Rolled',
    color: 'Olive green',
    brewing: {
      temperature: '80-85°C',
      time: '2-3 minutes',
      servings: '20-25 cups per 100g'
    },
    caffeine: 'Medium',
    healthBenefits: ['Antioxidant-rich', 'Metabolism boost', 'Oral health'],
    emoji: '💣'
  },
  {
    id: 'jasmine',
    name: 'Jasmine Green',
    origin: 'China',
    description: 'Green tea scented with jasmine flowers for floral aroma',
    characteristics: ['Floral', 'Fragrant', 'Sweet', 'Aromatic'],
    processing: 'Scented',
    color: 'Pale green',
    brewing: {
      temperature: '75-80°C',
      time: '2-3 minutes',
      servings: '15-20 cups per 100g'
    },
    caffeine: 'Low',
    healthBenefits: ['Calming', 'Anti-stress', 'Mood enhancing'],
    emoji: '🌸'
  }
];

// Health benefits data
const healthBenefits = [
  {
    title: 'Rich in Antioxidants',
    description: 'High in EGCG (epigallocatechin gallate), a powerful antioxidant',
    icon: '🛡️',
    details: ['Fights free radicals', 'Slows aging', 'Protects cells']
  },
  {
    title: 'Brain Health',
    description: 'Contains L-theanine and caffeine for focused energy',
    icon: '🧠',
    details: ['Improves focus', 'Enhances memory', 'Calm alertness']
  },
  {
    title: 'Heart Health',
    description: 'Supports cardiovascular health and circulation',
    icon: '❤️',
    details: ['Lowers cholesterol', 'Reduces blood pressure', 'Improves circulation']
  },
  {
    title: 'Metabolism Boost',
    description: 'Natural metabolism booster and fat burner',
    icon: '⚡',
    details: ['Increases metabolism', 'Aids weight loss', 'Natural energy']
  }
];

// Brewing styles
const brewingStyles = [
  {
    name: 'Traditional Steeping',
    description: 'Classic method using a teapot or infuser',
    steps: [
      'Heat water to 70-80°C',
      'Use 2-3g tea per 200ml',
      'Steep for 1-3 minutes',
      'Enjoy multiple infusions'
    ],
    icon: '🫖',
    bestFor: 'Sencha, Dragon Well, Gunpowder'
  },
  {
    name: 'Matcha Preparation',
    description: 'Japanese ceremonial method for powdered tea',
    steps: [
      'Sift 1-2g matcha powder',
      'Add 70ml 75°C water',
      'Whisk in "W" motion until frothy',
      'Drink immediately'
    ],
    icon: '🍵',
    bestFor: 'Matcha, Ceremonial grades'
  },
  {
    name: 'Cold Brew',
    description: 'Slow extraction for smooth, sweet flavor',
    steps: [
      'Add 10g tea to 1L cold water',
      'Refrigerate for 6-12 hours',
      'Strain and serve over ice',
      'Store for up to 3 days'
    ],
    icon: '🧊',
    bestFor: 'All green teas, Summer refreshment'
  },
  {
    name: 'Gongfu Style',
    description: 'Chinese method with multiple short infusions',
    steps: [
      'Use 5-7g tea in gaiwan',
      'Water at 75-85°C',
      'Short steeps (20-60 seconds)',
      'Multiple infusions (5-8 times)'
    ],
    icon: '🍂',
    bestFor: 'High-quality loose leaf'
  }
];

const GreenTeaPage = () => {
  const [selectedType, setSelectedType] = useState('sencha');
  const [products, setProducts] = useState([]);
  const [brewingTime, setBrewingTime] = useState(2);
  const [waterTemp, setWaterTemp] = useState(75);
  const [selectedBrewing, setSelectedBrewing] = useState('traditional');

  // Fetch green tea products
  useEffect(() => {
    setTimeout(() => {
      const greenTeaProducts = generateGreenTeaProducts();
      setProducts(greenTeaProducts);
    }, 500);
  }, []);

  const selectedTeaType = greenTeaTypes.find(type => type.id === selectedType);
  const selectedBrewingStyle = brewingStyles.find(style => style.name.toLowerCase().includes(selectedBrewing));

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white dark:from-gray-900 dark:to-gray-950">
      {/* Hero Section */}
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
                  <span className="text-sm">Nature's Antioxidant Powerhouse</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Discover <span className="text-emerald-300">Green Tea</span>
                </h1>
                
                <p className="text-xl text-emerald-100 mb-8 max-w-2xl">
                  Delicate, refreshing, and packed with health benefits. Green tea offers 
                  a journey through ancient traditions and modern wellness.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <button className="px-8 py-3 bg-emerald-500 text-white rounded-xl font-semibold hover:bg-emerald-600 transition-colors flex items-center space-x-2">
                    <FaShoppingBag />
                    <span>Shop Green Tea</span>
                  </button>
                  <Link
                    to="/tea-guide/brewing/green"
                    className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/20 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors flex items-center space-x-2"
                  >
                    <FaBookOpen />
                    <span>Brewing Guide</span>
                  </Link>
                </div>
              </div>
              
              <div className="mt-12 lg:mt-0 lg:ml-12">
                <div className="relative">
                  <div className="text-9xl animate-float">🌿</div>
                  <div className="absolute -top-4 -right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse">
                    Antioxidant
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

      {/* Green Tea Types */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Varieties of Green Tea
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                From Japanese steamed teas to Chinese pan-fired varieties, each offers unique characteristics
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {greenTeaTypes.map((type) => (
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
                            {type.processing}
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

      {/* Selected Tea Details */}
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
                          {selectedTeaType?.name} Green Tea
                        </h2>
                        <div className="flex items-center space-x-4 mt-2">
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaMountain />
                            <span>{selectedTeaType?.origin}</span>
                          </span>
                          <span className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                            <FaSeedling />
                            <span>{selectedTeaType?.processing}</span>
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
                          Health Benefits
                        </h3>
                        <ul className="space-y-2">
                          {selectedTeaType?.healthBenefits.map((benefit, idx) => (
                            <li key={idx} className="flex items-center space-x-3 text-gray-700 dark:text-gray-300">
                              <FaCheckCircle className="text-emerald-500" />
                              <span>{benefit}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="lg:ml-12 mt-8 lg:mt-0">
                    <div className="bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl p-8 text-white text-center">
                      <div className="text-5xl mb-4">{selectedTeaType?.emoji}</div>
                      <h3 className="text-xl font-bold mb-2">Expert Tip</h3>
                      <p className="text-emerald-100 mb-4">
                        Use cooler water (never boiling) to avoid bitterness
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

      {/* Health Benefits */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Health & Wellness Benefits
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg max-w-3xl mx-auto">
                Green tea is packed with compounds that support overall health and wellbeing
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {healthBenefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-800 hover:border-emerald-300 dark:hover:border-emerald-600 transition-all hover:shadow-xl"
                >
                  <div className="text-4xl mb-4">{benefit.icon}</div>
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

            {/* Additional Info */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                    <FaBrain className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Mind & Focus
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  L-theanine promotes alpha brain waves for calm focus without drowsiness
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                    <FaHeartbeat className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Heart Health
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Regular consumption supports healthy cholesterol levels and blood pressure
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 to-green-50 dark:from-emerald-900/20 dark:to-green-900/20 rounded-2xl p-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
                    <FaShieldAlt className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Immunity Boost
                  </h3>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Antioxidants support immune function and protect against oxidative stress
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brewing Methods */}
      <section className="py-16 bg-gradient-to-b from-white to-emerald-50 dark:from-gray-900 dark:to-emerald-900/10">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Brewing Methods
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Different techniques to bring out the best in your green tea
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
                              Always use water below boiling point (70-85°C) to prevent bitterness
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                              <FaRegClock className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Multiple Infusions
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              High-quality green tea can be steeped multiple times, with increasing time
                            </p>
                          </div>

                          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <div className="flex items-center space-x-2 mb-2">
                              <FaRecycle className="text-emerald-600 dark:text-emerald-400" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Sustainable Brewing
                              </span>
                            </div>
                            <p className="text-sm text-gray-600 dark:text-gray-400">
                              Reuse tea leaves for cooking or add to compost for zero waste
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

      {/* Interactive Brewing Guide */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Interactive Brewing Guide
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Adjust parameters to find your perfect green tea brew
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
                        min="0.5"
                        max="5"
                        step="0.5"
                        value={brewingTime}
                        onChange={(e) => setBrewingTime(parseFloat(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Delicate (0.5-1 min)</span>
                        <span>Strong (3-5 min)</span>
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
                        min="60"
                        max="90"
                        step="1"
                        value={waterTemp}
                        onChange={(e) => setWaterTemp(parseInt(e.target.value))}
                        className="w-full h-3 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-500"
                      />
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-2">
                        <span>Cool (60°C)</span>
                        <span>Hot (90°C)</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                    <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Flavor Profile:
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">
                      {brewingTime < 1.5 && waterTemp < 75 ? 'Light, delicate, and sweet with subtle floral notes' :
                       brewingTime < 2.5 && waterTemp < 80 ? 'Well-balanced with grassy notes and slight sweetness' :
                       brewingTime < 3.5 ? 'Medium strength with vegetal notes and mild bitterness' :
                       'Strong, robust with pronounced bitterness and astringency'}
                    </p>
                    {waterTemp >= 85 && (
                      <div className="mt-4 p-3 bg-yellow-100 dark:bg-yellow-900/20 rounded-lg">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                          ⚠️ Water is too hot! Cool to 70-85°C to avoid bitterness.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className="relative mb-8">
                    <div className="text-8xl animate-float">🍵</div>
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
                        <span className="text-gray-700 dark:text-gray-300">Use spring or filtered water for best taste</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Pre-warm your teapot or cup with hot water</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Use 1-2 grams of tea per 100ml water</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <FaCheckCircle className="text-emerald-500 mt-1" />
                        <span className="text-gray-700 dark:text-gray-300">Store tea in airtight container away from light</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Green Tea Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between mb-12">
              <div>
                <h2 className="text-4xl font-bold text-gray-900 dark:text-white">
                  Premium Green Teas
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Hand-selected collection of our finest green teas
                </p>
              </div>
              <Link
                to="/shop/green"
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

      {/* CTA Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-r from-emerald-600 to-green-700 dark:from-emerald-800 dark:to-green-900 rounded-3xl p-12 text-center text-white">
              <div className="text-6xl mb-6">🌱</div>
              <h2 className="text-3xl font-bold mb-4">
                Begin Your Green Tea Journey
              </h2>
              <p className="text-emerald-100 text-lg mb-8 max-w-2xl mx-auto">
                Experience the perfect balance of flavor and wellness. 
                Start with our sampler pack and discover your favorite variety.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-3 bg-white text-emerald-600 rounded-xl font-semibold hover:bg-emerald-50 transition-colors flex items-center justify-center space-x-2">
                  <FaShoppingBag />
                  <span>Shop Green Tea Collection</span>
                </button>
                <Link
                  to="/wellness-guide"
                  className="px-8 py-3 bg-transparent border-2 border-white text-white rounded-xl font-semibold hover:bg-white/10 transition-colors"
                >
                  Wellness Benefits Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// Product Card Component for Green Tea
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
              badge.type === 'premium' ? 'bg-emerald-500' :
              badge.type === 'organic' ? 'bg-green-500' :
              badge.type === 'limited' ? 'bg-purple-500' : 'bg-gray-800'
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
              <span className="text-xs px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-800 dark:text-emerald-300 rounded-full">
                {product.processing}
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

// Helper function to generate green tea products
const generateGreenTeaProducts = () => {
  return [
    {
      id: 'sencha-premium',
      name: 'Premium Sencha',
      origin: 'Japan, Shizuoka',
      processing: 'Steamed',
      description: 'First flush sencha with vibrant green color and fresh grassy flavor',
      price: 28.99,
      rating: 4.8,
      emoji: '🇯🇵',
      badges: [{ text: 'Premium', type: 'premium' }, { text: 'First Flush', type: 'organic' }],
      characteristics: ['Grassy', 'Fresh', 'Vibrant', 'Umami']
    },
    {
      id: 'ceremonial-matcha',
      name: 'Ceremonial Matcha',
      origin: 'Japan, Uji',
      processing: 'Stone-ground',
      description: 'Highest grade matcha for traditional tea ceremony, smooth and sweet',
      price: 39.99,
      rating: 4.9,
      emoji: '🍵',
      badges: [{ text: 'Ceremonial', type: 'premium' }, { text: 'Organic', type: 'organic' }],
      characteristics: ['Umami', 'Sweet', 'Smooth', 'Vibrant']
    },
    {
      id: 'dragon-well-imperial',
      name: 'Dragon Well Imperial',
      origin: 'China, Hangzhou',
      processing: 'Pan-fired',
      description: 'Hand-picked before Qingming festival with chestnut aroma',
      price: 45.99,
      rating: 4.7,
      emoji: '🐉',
      badges: [{ text: 'Imperial', type: 'premium' }, { text: 'Pre-Qingming', type: 'limited' }],
      characteristics: ['Chestnut', 'Sweet', 'Mellow', 'Pan-fired']
    },
    {
      id: 'gyokuro-asahi',
      name: 'Gyokuro Asahi',
      origin: 'Japan, Kyoto',
      processing: 'Shade-grown',
      description: 'Luxury shade-grown tea with deep umami and sweet aftertaste',
      price: 52.99,
      rating: 4.8,
      emoji: '🌿',
      badges: [{ text: 'Luxury', type: 'premium' }, { text: 'Shade-grown', type: 'organic' }],
      characteristics: ['Umami', 'Sweet', 'Rich', 'Shade-grown']
    },
    {
      id: 'gunpowder-temple',
      name: 'Gunpowder Temple',
      origin: 'China, Zhejiang',
      processing: 'Pan-fired & Rolled',
      description: 'Tightly rolled pellets with smoky character and long-lasting flavor',
      price: 18.99,
      rating: 4.5,
      emoji: '💣',
      badges: [{ text: 'Classic', type: 'premium' }],
      characteristics: ['Smoky', 'Robust', 'Rolled', 'Long-lasting']
    },
    {
      id: 'jasmine-pearls',
      name: 'Jasmine Pearls',
      origin: 'China, Fujian',
      processing: 'Scented & Rolled',
      description: 'Hand-rolled pearls scented seven times with fresh jasmine flowers',
      price: 22.99,
      rating: 4.6,
      emoji: '🌸',
      badges: [{ text: 'Scented', type: 'premium' }, { text: 'Hand-rolled', type: 'organic' }],
      characteristics: ['Floral', 'Fragrant', 'Sweet', 'Rolled']
    }
  ];
};

export default GreenTeaPage;