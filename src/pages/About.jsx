import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf, 
  FaMapMarkerAlt, 
  FaUsers, 
  FaAward, 
  FaSeedling, 
  FaGlobeAfrica, 
  FaHeart,
  FaTrophy,
  FaRecycle,
  FaWater,
  FaTree,
  FaHandsHelping,
  FaCoffee,
  FaMountain,
  FaSun,
  FaCloudRain,
  FaStar,
  FaCheckCircle,
  FaArrowRight,
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaWhatsapp,
  FaEnvelope,
  FaPhone,
  FaCalendarAlt,
  FaGlobe,
  FaShieldAlt,
  FaTruck,
  FaPercent,
  FaShoppingBag,
  FaCrown
} from 'react-icons/fa';

const About = () => {
  const [activeTab, setActiveTab] = useState('story');

  const teamMembers = [
    {
      id: 1,
      name: "James Kiptoo",
      role: "Founder & Tea Master",
      description: "Third-generation tea farmer with 30+ years experience in Kericho's finest gardens",
      image: "👨🏾‍🌾",
      expertise: ["Tea Cultivation", "Quality Control", "Sustainable Farming"],
      quote: "Every leaf tells a story of our land and people."
    },
    {
      id: 2,
      name: "Sarah Chemutai",
      role: "Head of Operations",
      description: "Ensures every leaf meets our international quality standards",
      image: "👩🏾‍🔬",
      expertise: ["Processing", "Export Standards", "Team Management"],
      quote: "Precision in every process creates perfection in every cup."
    },
    {
      id: 3,
      name: "David Langat",
      role: "Global Export Director",
      description: "Manages worldwide distribution and logistics to 50+ countries",
      image: "👨🏾‍💼",
      expertise: ["International Trade", "Logistics", "Market Expansion"],
      quote: "Bringing Kericho's finest to the world's teacups."
    },
    {
      id: 4,
      name: "Grace Wanjiru",
      role: "Customer Experience Director",
      description: "Your direct connection to our tea gardens and community",
      image: "👩🏾‍💻",
      expertise: ["Customer Relations", "Tea Education", "Community Outreach"],
      quote: "Every customer becomes part of our tea family."
    }
  ];

  const coreValues = [
    {
      icon: <FaSeedling className="text-3xl" />,
      title: "Sustainable Excellence",
      description: "Organic practices that protect Kericho's ecosystem while producing world-class tea",
      color: "from-green-500 to-emerald-500",
      bg: "bg-green-50 dark:bg-green-900/20"
    },
    {
      icon: <FaHandsHelping className="text-3xl" />,
      title: "Community First",
      description: "Supporting 150+ local families with fair wages, education, and healthcare",
      color: "from-yellow-500 to-orange-500",
      bg: "bg-yellow-50 dark:bg-yellow-900/20"
    },
    {
      icon: <FaAward className="text-3xl" />,
      title: "Premium Quality",
      description: "Hand-picked selection of only the finest 'two leaves and a bud'",
      color: "from-purple-500 to-pink-500",
      bg: "bg-purple-50 dark:bg-purple-900/20"
    },
    {
      icon: <FaGlobeAfrica className="text-3xl" />,
      title: "Global Integrity",
      description: "Meeting 15+ international certifications while preserving Kenyan heritage",
      color: "from-blue-500 to-cyan-500",
      bg: "bg-blue-50 dark:bg-blue-900/20"
    }
  ];

  const sustainabilityStats = [
    { icon: "♻️", value: "100%", label: "Compostable Packaging", description: "Zero plastic in our supply chain" },
    { icon: "🌧️", value: "85%", label: "Rainwater Usage", description: "Water conservation systems" },
    { icon: "👥", value: "200+", label: "Families Supported", description: "Fair trade certified employment" },
    { icon: "🌳", value: "10K+", label: "Trees Planted", description: "Annual reforestation program" },
    { icon: "☀️", value: "60%", label: "Solar Powered", description: "Renewable energy operations" },
    { icon: "🏆", value: "15+", label: "Certifications", description: "International quality standards" }
  ];

  const timeline = [
    {
      year: "1990",
      title: "Family Roots",
      description: "Started with 5-acre family farm in Kericho Highlands",
      icon: "🌱",
      milestone: "First tea bushes planted"
    },
    {
      year: "2005",
      title: "Modern Expansion",
      description: "Expanded to 50 acres with sustainable farming practices",
      icon: "📈",
      milestone: "Organic certification achieved"
    },
    {
      year: "2015",
      title: "Global Debut",
      description: "First international export to European markets",
      icon: "🌍",
      milestone: "Exported to 5 countries"
    },
    {
      year: "2020",
      title: "Brand Evolution",
      description: "Launched Kaisugu Tea direct-to-consumer globally",
      icon: "🚀",
      milestone: "Online platform launched"
    },
    {
      year: "2024",
      title: "Industry Recognition",
      description: "Award-winning teas served in 50+ countries worldwide",
      icon: "🏆",
      milestone: "International tea awards"
    }
  ];

  const certifications = [
    { name: "USDA Organic", icon: "🌱", year: "2010" },
    { name: "Fair Trade", icon: "🤝", year: "2012" },
    { name: "Rainforest Alliance", icon: "🌳", year: "2015" },
    { name: "ISO 22000", icon: "🏆", year: "2018" },
    { name: "Halal Certified", icon: "☪️", year: "2019" },
    { name: "Kosher Certified", icon: "✡️", year: "2020" },
  ];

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
                  <FaLeaf className="text-green-300" />
                  <span className="text-sm">Since 1990 • Kericho, Kenya</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  Our Journey from <br />
                  <span className="text-yellow-300 dark:text-yellow-400">Kericho to the World</span>
                </h1>
                
                <p className="text-xl text-green-100 dark:text-green-200 mb-10 max-w-2xl">
                  Three generations dedicated to cultivating exceptional tea in Kenya's fertile highlands. 
                  From humble beginnings to global recognition, every cup carries our family's legacy.
                </p>
                
                <div className="flex flex-wrap items-center gap-8">
                  <Link 
                    to="/shop" 
                    className="group inline-flex items-center space-x-3 px-8 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all hover:scale-105 shadow-lg"
                  >
                    <FaShoppingBag />
                    <span>Shop Collection</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <FaAward className="text-green-300" />
                      <span className="text-sm">Award Winning</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaGlobe className="text-green-300" />
                      <span className="text-sm">50+ Countries</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaCheckCircle className="text-green-300" />
                      <span className="text-sm">Organic Certified</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-800/80 to-emerald-700/80 dark:from-green-900/80 dark:to-emerald-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/10">
                    <div className="text-center mb-8">
                      <div className="text-8xl mb-6 animate-pulse">⛰️</div>
                      <h3 className="text-2xl font-bold mb-3">Kericho Highlands</h3>
                      <p className="text-green-200 dark:text-green-300">The Perfect Tea Terroir</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                        <div className="flex items-center space-x-3">
                          <FaMountain className="text-green-300" />
                          <div>
                            <div className="font-bold text-lg">2,000m</div>
                            <div className="text-xs text-green-300">Altitude</div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                        <div className="flex items-center space-x-3">
                          <FaCloudRain className="text-green-300" />
                          <div>
                            <div className="font-bold text-lg">1,800mm</div>
                            <div className="text-xs text-green-300">Annual Rainfall</div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                        <div className="flex items-center space-x-3">
                          <FaSun className="text-green-300" />
                          <div>
                            <div className="font-bold text-lg">18-22°C</div>
                            <div className="text-xs text-green-300">Average Temp</div>
                          </div>
                        </div>
                      </div>
                      <div className="bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
                        <div className="flex items-center space-x-3">
                          <FaCalendarAlt className="text-green-300" />
                          <div>
                            <div className="font-bold text-lg">30+ Years</div>
                            <div className="text-xs text-green-300">Family Heritage</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl blur-xl opacity-20 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs Navigation */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {['story', 'values', 'team', 'sustainability', 'certifications'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 rounded-full font-medium transition-all ${
                    activeTab === tab
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
                >
                  {tab === 'story' && 'Our Story'}
                  {tab === 'values' && 'Core Values'}
                  {tab === 'team' && 'Our Team'}
                  {tab === 'sustainability' && 'Sustainability'}
                  {tab === 'certifications' && 'Certifications'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            {/* Story Tab */}
            {activeTab === 'story' && (
              <div className="space-y-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-8">
                      The Kaisugu Legacy
                    </h2>
                    <div className="space-y-6 text-gray-600 dark:text-gray-300 text-lg">
                      <p>
                        <span className="text-green-600 dark:text-green-400 font-semibold">In 1990</span>, James Kiptoo planted the first tea bushes on our family's 5-acre plot 
                        in the Kericho Highlands. With rich volcanic soil and perfect climate conditions, 
                        the bushes thrived beyond expectations.
                      </p>
                      <p>
                        What began as a small family operation has grown into an internationally 
                        recognized brand, but our commitment remains unchanged: <span className="text-green-600 dark:text-green-400 font-semibold">quality over quantity, 
                        sustainability over shortcuts, and community over profits.</span>
                      </p>
                      <p>
                        Today, we steward 150 acres of pristine tea gardens, each bush nurtured 
                        with the same care and attention our family has practiced for generations.
                      </p>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="bg-gradient-to-br from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20 rounded-3xl p-8">
                      <div className="text-center">
                        <div className="text-8xl mb-6 animate-float">🌱</div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">From Seed to Cup</h3>
                        <p className="text-gray-600 dark:text-gray-300 mb-6">Our complete journey from planting to your teacup</p>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl">
                            <span className="font-medium">Plucking</span>
                            <span className="text-green-600 dark:text-green-400">Hand-picked daily</span>
                          </div>
                          <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl">
                            <span className="font-medium">Processing</span>
                            <span className="text-green-600 dark:text-green-400">Within 24 hours</span>
                          </div>
                          <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-xl">
                            <span className="font-medium">Quality Check</span>
                            <span className="text-green-600 dark:text-green-400">3-stage inspection</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-12 text-center">
                    Our Milestone Journey
                  </h3>
                  <div className="relative">
                    <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 to-emerald-500 hidden md:block"></div>
                    
                    <div className="space-y-12">
                      {timeline.map((item, index) => (
                        <div key={index} className={`flex flex-col md:flex-row items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                          {/* Year */}
                          <div className="md:w-1/2 text-center md:text-right px-4 mb-6 md:mb-0">
                            <div className="inline-flex flex-col items-center">
                              <div className="text-4xl mb-2">{item.icon}</div>
                              <div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-lg">
                                {item.year}
                              </div>
                              <div className="mt-2 text-sm text-gray-500 dark:text-gray-400 font-medium">
                                {item.milestone}
                              </div>
                            </div>
                          </div>
                          
                          {/* Timeline dot */}
                          <div className="hidden md:flex w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full border-4 border-white dark:border-gray-900 z-10 items-center justify-center">
                            <FaStar className="text-white text-sm" />
                          </div>
                          
                          {/* Event */}
                          <div className="md:w-1/2 px-4">
                            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100 dark:border-gray-700">
                              <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                                {item.title}
                              </h3>
                              <p className="text-gray-600 dark:text-gray-300">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Values Tab */}
            {activeTab === 'values' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Our Guiding Principles
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    These values shape every decision we make, from farming practices to 
                    customer relationships
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  {coreValues.map((value, index) => (
                    <div
                      key={index}
                      className={`${value.bg} rounded-2xl p-8 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-500 hover:-translate-y-2`}
                    >
                      <div className="flex items-start space-x-6">
                        <div className={`p-4 bg-gradient-to-r ${value.color} text-white rounded-2xl`}>
                          {value.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-3">
                            {value.title}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300">
                            {value.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 rounded-2xl p-12 text-white text-center">
                  <FaLeaf className="text-6xl mx-auto mb-8 text-yellow-300" />
                  <h3 className="text-3xl font-bold mb-6">Our Promise to You</h3>
                  <p className="text-xl text-green-100 dark:text-green-200 mb-10 max-w-3xl mx-auto">
                    Every cup of Kaisugu tea represents our commitment to excellence, 
                    sustainability, and the rich heritage of Kenyan tea cultivation.
                  </p>
                  <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto">
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-2xl font-bold">100%</div>
                      <div className="text-green-200 text-sm">Transparent Sourcing</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-2xl font-bold">0%</div>
                      <div className="text-green-200 text-sm">Chemical Pesticides</div>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                      <div className="text-2xl font-bold">24h</div>
                      <div className="text-green-200 text-sm">Freshness Guarantee</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Team Tab */}
            {activeTab === 'team' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Meet Our Tea Family
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    Passionate individuals dedicated to bringing you the finest Kenyan tea
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {teamMembers.map(member => (
                    <div
                      key={member.id}
                      className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                    >
                      <div className="h-48 bg-gradient-to-br from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20 flex items-center justify-center">
                        <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500">
                          {member.image}
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                          {member.name}
                        </h3>
                        <p className="text-green-600 dark:text-green-400 font-semibold mb-3">
                          {member.role}
                        </p>
                        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                          {member.description}
                        </p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          {member.expertise.map((skill, idx) => (
                            <span
                              key={idx}
                              className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                        
                        <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                          <p className="text-sm text-gray-500 dark:text-gray-400 italic">
                            "{member.quote}"
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-green-50 to-yellow-50 dark:from-green-900/20 dark:to-yellow-900/20 rounded-2xl p-8">
                  <div className="flex flex-col lg:flex-row items-center gap-8">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                        Join Our Growing Team
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 mb-6">
                        We're always looking for passionate individuals who share our 
                        commitment to quality and sustainability.
                      </p>
                      <button className="px-8 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors">
                        View Career Opportunities
                      </button>
                    </div>
                    <div className="flex-1">
                      <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                        <div className="text-center">
                          <div className="text-5xl mb-4">👨‍👩‍👧‍👦</div>
                          <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">150+</div>
                          <div className="text-gray-600 dark:text-gray-300">Team Members</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Sustainability Tab */}
            {activeTab === 'sustainability' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Our Commitment to the Planet
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    Building a sustainable future while producing exceptional tea
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {sustainabilityStats.map((stat, index) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/30 hover:shadow-xl dark:hover:shadow-gray-900/50 transition-shadow border border-gray-100 dark:border-gray-700"
                    >
                      <div className="text-4xl mb-4">{stat.icon}</div>
                      <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                        {stat.value}
                      </div>
                      <div className="font-semibold text-gray-800 dark:text-white mb-2">
                        {stat.label}
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        {stat.description}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30">
                    <div className="flex items-center space-x-4 mb-8">
                      <FaTree className="text-4xl text-green-600 dark:text-green-400" />
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                          Environmental Stewardship
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">Our eco-friendly initiatives</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-700 dark:text-gray-300">Carbon Reduction</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">65%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-green-500 h-2 rounded-full" style={{width: '65%'}}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-700 dark:text-gray-300">Wildlife Conservation</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">100 acres</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-blue-500 h-2 rounded-full" style={{width: '100%'}}></div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-gray-700 dark:text-gray-300">Waste Reduction</span>
                          <span className="font-semibold text-green-600 dark:text-green-400">90%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                          <div className="bg-purple-500 h-2 rounded-full" style={{width: '90%'}}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30">
                    <div className="flex items-center space-x-4 mb-8">
                      <FaHandsHelping className="text-4xl text-green-600 dark:text-green-400" />
                      <div>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                          Community Impact
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">Investing in our people</p>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <div>
                          <div className="font-bold text-gray-800 dark:text-white">Education Support</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">3 local schools funded</div>
                        </div>
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">250+</div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl">
                        <div>
                          <div className="font-bold text-gray-800 dark:text-white">Healthcare Access</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Mobile clinic program</div>
                        </div>
                        <div className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">Monthly</div>
                      </div>
                      
                      <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <div>
                          <div className="font-bold text-gray-800 dark:text-white">Skills Training</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Annual workshops</div>
                        </div>
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">50+</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Certifications Tab */}
            {activeTab === 'certifications' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Internationally Recognized Excellence
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    Meeting the highest global standards for quality, safety, and sustainability
                  </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                  {certifications.map((cert, index) => (
                    <div
                      key={index}
                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/30 hover:shadow-xl dark:hover:shadow-gray-900/50 transition-shadow border border-gray-100 dark:border-gray-700 group"
                    >
                      <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                        {cert.icon}
                      </div>
                      <h3 className="font-semibold text-gray-800 dark:text-white mb-2">
                        {cert.name}
                      </h3>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        Certified since {cert.year}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-green-600 to-emerald-700 dark:from-green-800 dark:to-emerald-900 rounded-2xl p-12 text-white">
                  <div className="flex flex-col lg:flex-row items-center gap-12">
                    <div className="flex-1">
                      <FaTrophy className="text-6xl text-yellow-300 mb-8" />
                      <h3 className="text-3xl font-bold mb-6">Award-Winning Quality</h3>
                      <p className="text-green-100 dark:text-green-200 mb-8 text-lg">
                        Our commitment to excellence has been recognized with multiple 
                        international tea competition awards.
                      </p>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-2xl font-bold">Gold</div>
                          <div className="text-green-200">2023 Tea Masters Cup</div>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                          <div className="text-2xl font-bold">Platinum</div>
                          <div className="text-green-200">2022 World Tea Awards</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                        <h4 className="text-xl font-bold mb-6">Our Quality Guarantee</h4>
                        <div className="space-y-4">
                          <div className="flex items-center">
                            <FaCheckCircle className="text-green-300 mr-3" />
                            <span>30-day freshness guarantee</span>
                          </div>
                          <div className="flex items-center">
                            <FaCheckCircle className="text-green-300 mr-3" />
                            <span>Direct from farm sourcing</span>
                          </div>
                          <div className="flex items-center">
                            <FaCheckCircle className="text-green-300 mr-3" />
                            <span>Triple quality inspection</span>
                          </div>
                          <div className="flex items-center">
                            <FaCheckCircle className="text-green-300 mr-3" />
                            <span>Traceable from bush to cup</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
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
                <span className="font-medium">Premium Kenyan Tea</span>
              </div>
              
              <h2 className="text-3xl md:text-4xl font-bold mb-8">
                Experience the Kaisugu Difference
              </h2>
              
              <p className="text-green-100 dark:text-green-200 text-lg mb-10 max-w-2xl mx-auto">
                Join our global community of tea lovers who appreciate quality, 
                sustainability, and authentic Kenyan flavor in every cup.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <Link
                  to="/shop"
                  className="group inline-flex items-center justify-center space-x-3 px-10 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all shadow-lg hover:shadow-xl"
                >
                  <FaShoppingBag />
                  <span>Shop Premium Teas</span>
                  <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
                
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center space-x-3 px-10 py-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm text-white rounded-full font-semibold text-lg hover:bg-white/20 dark:hover:bg-white/10 transition-all border border-white/20"
                >
                  <FaEnvelope />
                  <span>Get in Touch</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;