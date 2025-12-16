import { useParams, Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaSeedling, 
  FaTint, 
  FaThermometerHalf,
  FaClock,
  FaMugHot,
  FaMapMarkerAlt,
  FaArrowRight,
  FaShoppingCart,
  FaHeart,
  FaShareAlt,
  FaStar,
  FaFilter,
  FaSortAmountDown
} from 'react-icons/fa';

// Tea category details
const teaCategoryDetails = {
  black: {
    name: 'Black Tea',
    description: 'Fully oxidized tea leaves producing robust, malty flavors with rich amber liquor. Perfect for morning energy.',
    characteristics: [
      { icon: '🫖', label: 'Full-bodied', value: 'Rich & robust' },
      { icon: '☕', label: 'Caffeine', value: 'High' },
      { icon: '⏳', label: 'Brew Time', value: '3-5 minutes' },
      { icon: '🌡️', label: 'Water Temp', value: '95-100°C' }
    ],
    healthBenefits: [
      'Boosts energy and alertness',
      'Rich in antioxidants',
      'Supports heart health',
      'May improve gut health'
    ],
    brewingGuide: {
      western: '1 tsp per cup, 95°C water, steep 3-5 minutes',
      gongfu: '5g per 100ml, 95°C water, multiple quick infusions',
      iced: 'Double strength, pour over ice'
    },
    origin: 'Kericho Highlands, Kenya',
    processing: 'Withering → Rolling → Oxidation → Firing'
  },
  green: {
    name: 'Green Tea',
    description: 'Minimally oxidized tea preserving natural antioxidants with fresh, grassy notes. Ideal for daily wellness.',
    characteristics: [
      { icon: '🌿', label: 'Light-bodied', value: 'Fresh & vegetal' },
      { icon: '🍃', label: 'Caffeine', value: 'Medium' },
      { icon: '⏳', label: 'Brew Time', value: '2-3 minutes' },
      { icon: '🌡️', label: 'Water Temp', value: '70-80°C' }
    ],
    healthBenefits: [
      'Rich in antioxidants (EGCG)',
      'Boosts metabolism',
      'Supports brain function',
      'Promotes skin health'
    ],
    brewingGuide: {
      western: '1 tsp per cup, 80°C water, steep 2-3 minutes',
      gongfu: '4g per 100ml, 75°C water, multiple infusions',
      matcha: '1 tsp powder, 80°C water, whisk until frothy'
    },
    origin: 'High-altitude gardens',
    processing: 'Steaming/Firing → Rolling → Drying'
  },
  // Add other categories...
};

const TeaCategoryPage = () => {
  const { category } = useParams();
  const categoryData = teaCategoryDetails[category] || teaCategoryDetails.black;
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50 dark:from-gray-900 dark:to-gray-950">
      {/* Category Hero */}
      <section className={`relative py-16 md:py-24 ${
        category === 'black' ? 'bg-gradient-to-r from-amber-900 to-amber-700' :
        category === 'green' ? 'bg-gradient-to-r from-emerald-900 to-emerald-700' :
        category === 'purple' ? 'bg-gradient-to-r from-purple-900 to-purple-700' :
        'bg-gradient-to-r from-green-900 to-green-700'
      } text-white`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'/%3E%3C/svg%3E")`
          }}></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                  <FaLeaf />
                  <span className="text-sm">Premium {categoryData.name}</span>
                </div>
                
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                  Discover {categoryData.name}
                </h1>
                
                <p className="text-xl text-white/90 mb-8 max-w-2xl">
                  {categoryData.description}
                </p>
                
                <div className="flex flex-wrap gap-4 mb-8">
                  <Link 
                    to="#products" 
                    className="px-8 py-3 bg-white text-gray-900 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Shop {categoryData.name}
                  </Link>
                  <Link 
                    to="/tea-guide"
                    className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition-colors"
                  >
                    Brewing Guide
                  </Link>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
                  <h3 className="text-2xl font-bold mb-6">Quick Facts</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {categoryData.characteristics.map((char, idx) => (
                      <div key={idx} className="bg-white/10 rounded-xl p-4">
                        <div className="text-2xl mb-2">{char.icon}</div>
                        <div className="text-sm opacity-90">{char.label}</div>
                        <div className="font-bold">{char.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Details */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Left Column - Health Benefits */}
              <div className="lg:col-span-2">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
                  Health Benefits of {categoryData.name}
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  {categoryData.healthBenefits.map((benefit, idx) => (
                    <div key={idx} className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
                      <div className="flex items-start space-x-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                          <FaLeaf className="text-green-600 dark:text-green-400" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Benefit {idx + 1}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-400">
                            {benefit}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Brewing Guide */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Brewing Guide
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {Object.entries(categoryData.brewingGuide).map(([method, instructions]) => (
                      <div key={method} className="bg-white dark:bg-gray-800 rounded-xl p-6">
                        <div className="text-3xl mb-4">
                          {method === 'western' ? '🫖' : method === 'gongfu' ? '🏮' : '❄️'}
                        </div>
                        <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                          {method.charAt(0).toUpperCase() + method.slice(1)} Style
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-sm">
                          {instructions}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column - Origin & Processing */}
              <div className="space-y-8">
                <div className="card">
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <FaMapMarkerAlt className="text-green-600 dark:text-green-400" />
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Origin
                      </h3>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {categoryData.origin}
                    </p>
                    <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                      <FaClock className="mr-2" />
                      <span>Harvested seasonally for peak flavor</span>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="p-6">
                    <div className="flex items-center space-x-3 mb-6">
                      <FaLeaf className="text-green-600 dark:text-green-400" />
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Processing
                      </h3>
                    </div>
                    <div className="space-y-4">
                      {categoryData.processing.split('→').map((step, idx) => (
                        <div key={idx} className="flex items-center">
                          <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mr-3">
                            <span className="text-green-600 dark:text-green-400 font-bold">
                              {idx + 1}
                            </span>
                          </div>
                          <span className="text-gray-700 dark:text-gray-300">
                            {step.trim()}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="card">
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                      Perfect Pairings
                    </h3>
                    <div className="space-y-3">
                      {category === 'black' && (
                        <>
                          <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                            <span className="font-medium">Scones & Pastries</span>
                            <span className="text-amber-600 dark:text-amber-400">★</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                            <span className="font-medium">Chocolate</span>
                            <span className="text-amber-600 dark:text-amber-400">★</span>
                          </div>
                        </>
                      )}
                      {category === 'green' && (
                        <>
                          <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <span className="font-medium">Sushi</span>
                            <span className="text-emerald-600 dark:text-emerald-400">★</span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl">
                            <span className="font-medium">Light Salads</span>
                            <span className="text-emerald-600 dark:text-emerald-400">★</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                  {categoryData.name} Collection
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  Hand-picked selections from our finest gardens
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <FaFilter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl">
                    <option>Filter by</option>
                    <option>Price</option>
                    <option>Rating</option>
                    <option>Newest</option>
                  </select>
                </div>
                
                <div className="relative">
                  <FaSortAmountDown className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <select className="pl-10 pr-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-xl">
                    <option>Sort by</option>
                    <option>Featured</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((item) => (
                <div key={item} className="card-hover">
                  {/* Product Card Content */}
                  <div className="p-6">
                    <div className="text-center mb-6">
                      <div className="text-6xl mb-4">
                        {category === 'black' ? '🫖' : 
                         category === 'green' ? '🌿' : 
                         category === 'purple' ? '💜' : '🍵'}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {categoryData.name} {item === 1 ? 'Premium' : item === 2 ? 'Reserve' : 'Classic'}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                        Premium selection from Kericho Highlands
                      </p>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                      <div>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                          ${19.99 + (item * 5)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          per 100g
                        </div>
                      </div>
                      <div className="flex items-center">
                        <FaStar className="text-yellow-500 mr-1" />
                        <span className="font-bold">4.8</span>
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                          (126)
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button className="flex-1 btn-primary py-3 text-sm">
                        <FaShoppingCart className="mr-2" />
                        Add to Cart
                      </button>
                      <button className="p-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700">
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Button */}
            <div className="text-center mt-12">
              <Link
                to="/shop"
                className="inline-flex items-center space-x-2 px-8 py-3 bg-green-600 text-white rounded-full font-semibold hover:bg-green-700 transition-colors"
              >
                <span>View All {categoryData.name} Teas</span>
                <FaArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TeaCategoryPage;