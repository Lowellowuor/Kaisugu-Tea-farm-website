import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaLeaf,
  FaRecycle,
  FaTree,
  FaTint,
  FaSun,
  FaSeedling,
  FaHandsHelping,
  FaUsers,
  FaHeart,
  FaAward,
  FaChartLine,
  FaGlobe,
  FaArrowRight,
  FaCheckCircle,
  FaCrown,
  FaShieldAlt,
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaClock,
  FaThermometerHalf,
  FaWater,
  FaWind,
  FaMountain,
  FaCloudRain,
  FaBalanceScale,
  FaHandshake,
  FaCertificate,
  FaTrophy,
  FaStar,
  FaPlant,
  FaBug,
  FaCloud,
  FaBatteryFull,
  FaLeaf as FaLeafIcon,
  FaRecycle as FaRecycleIcon,
  FaHandsHelping as FaHandsHelpingIcon
} from 'react-icons/fa';

const Sustainability = () => {
  const [activeTab, setActiveTab] = useState('environment');
  const [selectedImpact, setSelectedImpact] = useState('carbon');

  const sustainabilityPillars = [
    {
      id: 'environment',
      title: 'Environmental Stewardship',
      description: 'Protecting Kericho\'s natural ecosystem',
      icon: <FaTree className="text-3xl" />,
      color: 'from-green-500 to-emerald-500',
      bg: 'bg-green-50 dark:bg-green-900/20'
    },
    {
      id: 'community',
      title: 'Community Empowerment',
      description: 'Supporting local farming families',
      icon: <FaUsers className="text-3xl" />,
      color: 'from-blue-500 to-cyan-500',
      bg: 'bg-blue-50 dark:bg-blue-900/20'
    },
    {
      id: 'economic',
      title: 'Economic Sustainability',
      description: 'Fair trade and ethical business',
      icon: <FaBalanceScale className="text-3xl" />,
      color: 'from-yellow-500 to-orange-500',
      bg: 'bg-yellow-50 dark:bg-yellow-900/20'
    },
    {
      id: 'quality',
      title: 'Quality & Innovation',
      description: 'Sustainable farming innovations',
      icon: <FaAward className="text-3xl" />,
      color: 'from-purple-500 to-pink-500',
      bg: 'bg-purple-50 dark:bg-purple-900/20'
    }
  ];

  const environmentalInitiatives = [
    {
      title: 'Organic Farming',
      description: '100% chemical-free cultivation since 1990',
      icon: '🌱',
      impact: 'Preserved 500+ acres of biodiversity',
      metrics: [
        { label: 'Chemical Reduction', value: '100%', color: 'bg-green-500' },
        { label: 'Soil Health', value: '+85%', color: 'bg-emerald-500' }
      ]
    },
    {
      title: 'Water Conservation',
      description: 'Advanced rainwater harvesting systems',
      icon: '💧',
      impact: 'Saved 2.5M liters annually',
      metrics: [
        { label: 'Rainwater Usage', value: '85%', color: 'bg-blue-500' },
        { label: 'Water Recycling', value: '90%', color: 'bg-cyan-500' }
      ]
    },
    {
      title: 'Renewable Energy',
      description: 'Solar-powered processing facilities',
      icon: '☀️',
      impact: 'Reduced carbon emissions by 65%',
      metrics: [
        { label: 'Solar Power', value: '60%', color: 'bg-yellow-500' },
        { label: 'Carbon Reduction', value: '65%', color: 'bg-orange-500' }
      ]
    },
    {
      title: 'Waste Management',
      description: 'Zero-waste processing and packaging',
      icon: '♻️',
      impact: '100% compostable packaging',
      metrics: [
        { label: 'Waste Recycled', value: '95%', color: 'bg-purple-500' },
        { label: 'Plastic Free', value: '100%', color: 'bg-pink-500' }
      ]
    }
  ];

  const communityImpact = [
    {
      metric: '200+',
      label: 'Families Supported',
      description: 'Fair wages and housing for farming families',
      icon: '👨‍👩‍👧‍👦',
      growth: '+15% annually'
    },
    {
      metric: '5',
      label: 'Schools Built',
      description: 'Education facilities for workers children',
      icon: '🏫',
      growth: '500+ students'
    },
    {
      metric: '100%',
      label: 'Healthcare Access',
      description: 'Comprehensive medical coverage',
      icon: '🏥',
      growth: 'Monthly mobile clinics'
    },
    {
      metric: '50+',
      label: 'Women Empowered',
      description: 'Leadership roles for women in tea farming',
      icon: '👩‍🌾',
      growth: '30% management roles'
    }
  ];

  const impactMetrics = [
    {
      id: 'carbon',
      title: 'Carbon Footprint',
      current: 1.2,
      target: 0.8,
      unit: 'kg CO₂/kg tea',
      icon: <FaThermometerHalf />,
      description: 'Target: Carbon negative by 2025',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 'water',
      title: 'Water Usage',
      current: 12,
      target: 8,
      unit: 'liters/kg tea',
      icon: <FaTint />,
      description: 'Target: Reduce by 35% by 2024',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 'waste',
      title: 'Zero Waste',
      current: 95,
      target: 100,
      unit: '% recycled',
      icon: <FaRecycle />,
      description: 'Target: 100% circular by 2023',
      color: 'from-purple-500 to-pink-500'
    },
    {
      id: 'energy',
      title: 'Renewable Energy',
      current: 60,
      target: 85,
      unit: '% solar power',
      icon: <FaSun />,
      description: 'Target: 85% renewable by 2024',
      color: 'from-yellow-500 to-orange-500'
    }
  ];

  const certifications = [
    {
      name: 'USDA Organic',
      issuer: 'United States Department of Agriculture',
      year: '2010',
      validity: 'Annual Renewal',
      icon: '🌱',
      description: 'Certified organic farming practices'
    },
    {
      name: 'Fair Trade',
      issuer: 'Fairtrade International',
      year: '2012',
      validity: 'Annual Audit',
      icon: '🤝',
      description: 'Fair wages and working conditions'
    },
    {
      name: 'Rainforest Alliance',
      issuer: 'Rainforest Alliance',
      year: '2015',
      validity: 'Annual Certification',
      icon: '🌳',
      description: 'Sustainable agriculture certification'
    },
    {
      name: 'Carbon Neutral',
      issuer: 'Climate Neutral Certified',
      year: '2020',
      validity: 'Annual Verification',
      icon: '⚖️',
      description: 'Carbon neutral operations'
    },
    {
      name: 'B Corp',
      issuer: 'B Lab',
      year: '2021',
      validity: 'Triennial Recertification',
      icon: '🏆',
      description: 'Meeting highest social/environmental standards'
    },
    {
      name: 'ISO 14001',
      issuer: 'International Standards Organization',
      year: '2018',
      validity: 'Annual Audit',
      icon: '📋',
      description: 'Environmental management system'
    }
  ];

  const sustainabilityGoals = [
    {
      year: '2023',
      goals: [
        'Achieve 100% plastic-free packaging',
        'Plant 5,000 native trees',
        'Reduce water usage by 25%'
      ],
      status: 'In Progress',
      icon: '🎯'
    },
    {
      year: '2024',
      goals: [
        'Transition to 85% renewable energy',
        'Expand organic certification',
        'Launch community health program'
      ],
      status: 'Planned',
      icon: '📈'
    },
    {
      year: '2025',
      goals: [
        'Become carbon negative',
        'Achieve zero waste certification',
        'Double fair trade premiums'
      ],
      status: 'Target',
      icon: '🌟'
    }
  ];

  const climateData = [
    { month: 'Jan', temperature: 18, rainfall: 120 },
    { month: 'Feb', temperature: 19, rainfall: 135 },
    { month: 'Mar', temperature: 20, rainfall: 180 },
    { month: 'Apr', temperature: 20, rainfall: 220 },
    { month: 'May', temperature: 19, rainfall: 210 },
    { month: 'Jun', temperature: 18, rainfall: 150 },
    { month: 'Jul', temperature: 17, rainfall: 110 },
    { month: 'Aug', temperature: 17, rainfall: 95 },
    { month: 'Sep', temperature: 18, rainfall: 100 },
    { month: 'Oct', temperature: 19, rainfall: 140 },
    { month: 'Nov', temperature: 19, rainfall: 160 },
    { month: 'Dec', temperature: 18, rainfall: 130 },
  ];

  const biodiversity = [
    { species: 'Native Trees', count: 42, protected: true },
    { species: 'Bird Species', count: 156, protected: true },
    { species: 'Butterflies', count: 89, protected: true },
    { species: 'Mammals', count: 23, protected: true },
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
                  <span className="text-sm">Sustainable Since 1990 • Kericho, Kenya</span>
                </div>
                
                <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                  Stewards of the <br />
                  <span className="text-yellow-300 dark:text-yellow-400">Earth & Community</span>
                </h1>
                
                <p className="text-xl text-green-100 dark:text-green-200 mb-10 max-w-2xl">
                  For three generations, we've cultivated tea in harmony with nature, 
                  protecting Kericho's pristine ecosystem while empowering local communities.
                </p>
                
                <div className="flex flex-wrap items-center gap-8">
                  <Link 
                    to="/impact-report" 
                    className="group inline-flex items-center space-x-3 px-8 py-4 bg-yellow-500 dark:bg-yellow-600 text-gray-900 rounded-full font-semibold text-lg hover:bg-yellow-600 dark:hover:bg-yellow-700 transition-all hover:scale-105 shadow-lg"
                  >
                    <FaChartLine />
                    <span>View Impact Report 2023</span>
                    <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
                  </Link>
                  
                  <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                      <FaTree className="text-green-300" />
                      <span className="text-sm">10,000+ Trees Planted</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaRecycle className="text-green-300" />
                      <span className="text-sm">100% Plastic Free</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaHandsHelping className="text-green-300" />
                      <span className="text-sm">200+ Families Supported</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex-1">
                <div className="relative">
                  <div className="bg-gradient-to-br from-green-800/80 to-emerald-700/80 dark:from-green-900/80 dark:to-emerald-800/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/10">
                    <div className="text-center mb-8">
                      <div className="text-8xl mb-6 animate-pulse">🌍</div>
                      <h3 className="text-2xl font-bold mb-3">Our Sustainability Score</h3>
                      <p className="text-green-200 dark:text-green-300">Industry-leading environmental performance</p>
                    </div>
                    
                    <div className="space-y-4">
                      {[
                        { label: 'Carbon Footprint', value: '1.2 kg CO₂/kg', rating: 'A+' },
                        { label: 'Water Usage', value: '12 L/kg', rating: 'A' },
                        { label: 'Renewable Energy', value: '60%', rating: 'A-' },
                        { label: 'Waste Recycled', value: '95%', rating: 'A+' }
                      ].map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between p-4 bg-white/10 dark:bg-white/5 backdrop-blur-sm rounded-xl border border-white/10">
                          <div className="flex items-center space-x-3">
                            <div className={`w-3 h-3 rounded-full ${idx === 0 ? 'bg-green-500' : idx === 1 ? 'bg-blue-500' : idx === 2 ? 'bg-yellow-500' : 'bg-purple-500'}`}></div>
                            <span className="font-medium">{item.label}</span>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-yellow-300">{item.value}</div>
                            <div className="text-xs text-green-300">{item.rating}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-400 rounded-3xl blur-xl opacity-20 -z-10"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Navigation */}
      <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-100 dark:border-gray-800">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {sustainabilityPillars.map((pillar) => (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`group flex flex-col items-center px-6 py-4 rounded-2xl transition-all duration-300 ${
                    activeTab === pillar.id
                      ? `${pillar.bg} border-2 border-current shadow-lg scale-105`
                      : 'bg-gray-50 dark:bg-gray-800 border-2 border-transparent hover:border-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  <div className={`p-3 bg-gradient-to-r ${pillar.color} text-white rounded-xl mb-3 group-hover:scale-110 transition-transform`}>
                    {pillar.icon}
                  </div>
                  <span className="font-semibold text-gray-800 dark:text-white mb-1">
                    {pillar.title}
                  </span>
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    {pillar.description}
                  </span>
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
            {/* Environmental Tab */}
            {activeTab === 'environment' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Environmental Stewardship
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    Protecting Kericho's pristine ecosystem through innovative, sustainable farming practices
                  </p>
                </div>

                {/* Environmental Initiatives */}
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
                    Our Environmental Initiatives
                  </h3>
                  <div className="grid md:grid-cols-2 gap-8">
                    {environmentalInitiatives.map((initiative, index) => (
                      <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                      >
                        <div className="flex items-start space-x-6">
                          <div className="text-5xl">{initiative.icon}</div>
                          <div className="flex-1">
                            <h4 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                              {initiative.title}
                            </h4>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">
                              {initiative.description}
                            </p>
                            <div className="mb-6">
                              <div className="text-sm text-gray-500 dark:text-gray-400 mb-2">Impact:</div>
                              <div className="font-semibold text-green-600 dark:text-green-400">
                                {initiative.impact}
                              </div>
                            </div>
                            <div className="flex space-x-4">
                              {initiative.metrics.map((metric, idx) => (
                                <div key={idx} className="text-center">
                                  <div className={`${metric.color} text-white px-4 py-2 rounded-lg font-bold text-lg mb-1`}>
                                    {metric.value}
                                  </div>
                                  <div className="text-xs text-gray-600 dark:text-gray-400">
                                    {metric.label}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Impact Metrics */}
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
                    Progress Tracking
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                    {impactMetrics.map((metric) => (
                      <button
                        key={metric.id}
                        onClick={() => setSelectedImpact(metric.id)}
                        className={`p-6 rounded-2xl transition-all ${
                          selectedImpact === metric.id
                            ? 'bg-gradient-to-r ' + metric.color + ' text-white scale-105 shadow-lg'
                            : 'bg-gray-50 dark:bg-gray-800 text-gray-800 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                        }`}
                      >
                        <div className="text-3xl mb-4">{metric.icon}</div>
                        <div className="text-2xl font-bold mb-2">{metric.current} {metric.unit}</div>
                        <div className="text-sm opacity-90">{metric.title}</div>
                      </button>
                    ))}
                  </div>

                  {/* Selected Metric Detail */}
                  {impactMetrics.map((metric) => (
                    metric.id === selectedImpact && (
                      <div key={metric.id} className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                          <div className="flex-1">
                            <h4 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
                              {metric.title} Progress
                            </h4>
                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                              {metric.description}
                            </p>
                            <div className="space-y-4">
                              <div>
                                <div className="flex justify-between text-sm mb-2">
                                  <span className="text-gray-700 dark:text-gray-300">Current: {metric.current} {metric.unit}</span>
                                  <span className="font-semibold text-green-600 dark:text-green-400">Target: {metric.target} {metric.unit}</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                                  <div 
                                    className="h-3 rounded-full bg-gradient-to-r from-green-500 to-emerald-500"
                                    style={{ width: `${(metric.current / metric.target) * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                              <div className="text-sm text-gray-600 dark:text-gray-400">
                                Progress: {((metric.current / metric.target) * 100).toFixed(1)}% towards target
                              </div>
                            </div>
                          </div>
                          <div className="flex-1">
                            <div className="bg-white dark:bg-gray-800 rounded-xl p-6">
                              <h5 className="font-bold text-gray-800 dark:text-white mb-4">Key Initiatives</h5>
                              <ul className="space-y-3">
                                <li className="flex items-center">
                                  <FaCheckCircle className="text-green-500 mr-3" />
                                  <span>Implemented solar drying systems</span>
                                </li>
                                <li className="flex items-center">
                                  <FaCheckCircle className="text-green-500 mr-3" />
                                  <span>Rainwater harvesting infrastructure</span>
                                </li>
                                <li className="flex items-center">
                                  <FaCheckCircle className="text-green-500 mr-3" />
                                  <span>Composting all organic waste</span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  ))}
                </div>

                {/* Climate & Biodiversity */}
                <div className="grid lg:grid-cols-2 gap-12">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      Kericho Climate Profile
                    </h3>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
                      <div className="flex items-center space-x-4 mb-6">
                        <FaCloudRain className="text-blue-500" />
                        <div>
                          <div className="font-bold text-gray-800 dark:text-white">Annual Rainfall: 1,800mm</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Perfect for tea cultivation</div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {climateData.slice(0, 6).map((data, idx) => (
                          <div key={idx} className="flex items-center justify-between">
                            <span className="text-gray-700 dark:text-gray-300">{data.month}</span>
                            <div className="flex items-center space-x-4">
                              <div className="flex items-center">
                                <FaThermometerHalf className="text-red-400 mr-2" />
                                <span>{data.temperature}°C</span>
                              </div>
                              <div className="flex items-center">
                                <FaTint className="text-blue-400 mr-2" />
                                <span>{data.rainfall}mm</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white mb-6">
                      Biodiversity Protection
                    </h3>
                    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6">
                      <div className="flex items-center space-x-4 mb-6">
                        <FaTree className="text-green-500" />
                        <div>
                          <div className="font-bold text-gray-800 dark:text-white">Protected Habitat: 100 acres</div>
                          <div className="text-sm text-gray-600 dark:text-gray-400">Native species conservation</div>
                        </div>
                      </div>
                      <div className="space-y-4">
                        {biodiversity.map((species, idx) => (
                          <div key={idx} className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                            <div className="flex items-center">
                              {species.protected && (
                                <FaShieldAlt className="text-green-500 mr-3" />
                              )}
                              <span className="font-medium text-gray-800 dark:text-white">
                                {species.species}
                              </span>
                            </div>
                            <span className="font-bold text-green-600 dark:text-green-400">
                              {species.count} species
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Community Tab */}
            {activeTab === 'community' && (
              <div className="space-y-16">
                <div className="text-center max-w-3xl mx-auto">
                  <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">
                    Community Empowerment
                  </h2>
                  <p className="text-xl text-gray-600 dark:text-gray-300">
                    Building sustainable livelihoods and supporting local communities in Kericho County
                  </p>
                </div>

                {/* Community Impact Stats */}
                <div>
                  <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8">
                    Our Community Impact
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {communityImpact.map((impact, index) => (
                      <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                      >
                        <div className="text-4xl mb-4">{impact.icon}</div>
                        <div className="text-3xl font-bold text-green-600 dark:text-green-400 mb-2">
                          {impact.metric}
                        </div>
                        <div className="font-semibold text-gray-800 dark:text-white mb-3">
                          {impact.label}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                          {impact.description}
                        </p>
                        <div className="text-xs text-green-500 dark:text-green-400 font-medium">
                          {impact.growth}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Community Programs */}
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 bg-blue-500 text-white rounded-xl">
                        <FaHandsHelpingIcon className="text-2xl" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 dark:text-white">Fair Trade Premiums</h4>
                        <p className="text-blue-600 dark:text-blue-400">Community Development Fund</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">5% of profits reinvested</span>
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">Community-elected committee</span>
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">Transparent allocation process</span>
                      </li>
                    </ul>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8">
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-3 bg-green-500 text-white rounded-xl">
                        <FaSeedling className="text-2xl" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-800 dark:text-white">Education Support</h4>
                        <p className="text-green-600 dark:text-green-400">School Building & Scholarships</p>
                      </div>
                    </div>
                    <ul className="space-y-4">
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">3 primary schools built</span>
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">University scholarships</span>
                      </li>
                      <li className="flex items-center">
                        <FaCheckCircle className="text-green-500 mr-3" />
                        <span className="text-gray-700 dark:text-gray-300">Adult education programs</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {/* Certifications */}
            <div className="mt-16">
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
                International Certifications
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {certifications.map((cert, index) => (
                                    <div
                                      key={index}
                                      className="bg-white dark:bg-gray-800 rounded-2xl p-6 text-center shadow-lg dark:shadow-gray-900/30 hover:shadow-2xl dark:hover:shadow-gray-900/50 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
                                    >
                                      <div className="text-4xl mb-4">{cert.icon}</div>
                                      <h4 className="font-bold text-gray-800 dark:text-white mb-3">{cert.name}</h4>
                                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{cert.description}</p>
                                      <div className="text-xs text-gray-500 dark:text-gray-500">
                                        <div className="font-semibold mb-2">{cert.issuer}</div>
                                        <div>Since {cert.year}</div>
                                        <div className="text-green-600 dark:text-green-400 mt-2">{cert.validity}</div>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                  
                              {/* Sustainability Goals Timeline */}
                              <div className="mt-16">
                                <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-8 text-center">
                                  Our Sustainability Journey
                                </h3>
                                <div className="grid md:grid-cols-3 gap-8">
                                  {sustainabilityGoals.map((goal, index) => (
                                    <div
                                      key={index}
                                      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg dark:shadow-gray-900/30 border border-gray-100 dark:border-gray-700"
                                    >
                                      <div className="flex items-center space-x-4 mb-6">
                                        <div className="text-4xl">{goal.icon}</div>
                                        <div>
                                          <div className="text-2xl font-bold text-gray-800 dark:text-white">{goal.year}</div>
                                          <div className={`text-sm font-semibold ${goal.status === 'In Progress' ? 'text-blue-600 dark:text-blue-400' : goal.status === 'Planned' ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'}`}>
                                            {goal.status}
                                          </div>
                                        </div>
                                      </div>
                                      <ul className="space-y-3">
                                        {goal.goals.map((item, idx) => (
                                          <li key={idx} className="flex items-start">
                                            <FaCheckCircle className="text-green-500 mr-3 mt-1 flex-shrink-0" />
                                            <span className="text-gray-700 dark:text-gray-300">{item}</span>
                                          </li>
                                        ))}
                                      </ul>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </section>
                  
                        {/* CTA Section */}
                        <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-700 dark:to-emerald-700 text-white">
                          <div className="container mx-auto px-4">
                            <div className="max-w-4xl mx-auto text-center">
                              <h2 className="text-4xl font-bold mb-6">Join Our Sustainability Mission</h2>
                              <p className="text-xl text-green-100 dark:text-green-200 mb-10">
                                Every purchase of Kaisugu tea supports our environmental and community initiatives.
                                Together, we're building a more sustainable future.
                              </p>
                              <Link 
                                to="/products" 
                                className="inline-flex items-center space-x-3 px-8 py-4 bg-white text-green-600 font-semibold rounded-full hover:bg-green-50 transition-all hover:scale-105 shadow-lg"
                              >
                                <span>Discover Our Tea</span>
                                <FaArrowRight />
                              </Link>
                            </div>
                          </div>
                        </section>
                      </div>
                    );
                  };
                  
                  export default Sustainability;