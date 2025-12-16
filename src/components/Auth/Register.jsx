import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  FaUser, 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaLeaf,
  FaGoogle, 
  FaFacebook, 
  FaApple,
  FaCheckCircle,
  FaArrowLeft,
  FaTrophy,
  FaGift,
  FaShippingFast,
  FaCrown
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Register = () => {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [currentStep, setCurrentStep] = useState(1) // For multi-step registration
  
  // Form data
  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    
    // Step 2: Security
    password: '',
    confirmPassword: '',
    
    // Step 3: Preferences
    preferences: {
      teaType: [],
      receiveOffers: true,
      newsletter: true,
      smsUpdates: false
    },
    
    // Terms
    agreeToTerms: false,
    agreeToPrivacy: false,
    ageVerification: false
  })
  
  // Password strength
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false
  })
  
  // Tea preferences options
  const teaTypes = [
    { id: 'black', name: 'Black Tea', icon: '🖤' },
    { id: 'green', name: 'Green Tea', icon: '💚' },
    { id: 'oolong', name: 'Oolong Tea', icon: '🧡' },
    { id: 'white', name: 'White Tea', icon: '🤍' },
    { id: 'herbal', name: 'Herbal Tea', icon: '💜' },
    { id: 'rooibos', name: 'Rooibos', icon: '❤️' },
    { id: 'matcha', name: 'Matcha', icon: '💚' },
    { id: 'chai', name: 'Chai', icon: '🧡' }
  ]
  
  // Handle input change
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (name.startsWith('preferences.')) {
      const prefKey = name.split('.')[1]
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: type === 'checkbox' ? checked : value
        }
      }))
    } else if (name === 'teaType') {
      // Handle tea type selection
      const updatedTypes = formData.preferences.teaType.includes(value)
        ? formData.preferences.teaType.filter(type => type !== value)
        : [...formData.preferences.teaType, value]
      
      setFormData(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          teaType: updatedTypes
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
      
      // Check password strength
      if (name === 'password') {
        checkPasswordStrength(value)
      }
    }
  }
  
  // Check password strength
  const checkPasswordStrength = (password) => {
    setPasswordStrength({
      hasMinLength: password.length >= 8,
      hasUppercase: /[A-Z]/.test(password),
      hasLowercase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
    })
  }
  
  // Calculate password strength score
  const getPasswordStrengthScore = () => {
    const score = Object.values(passwordStrength).filter(Boolean).length
    return (score / 5) * 100
  }
  
  // Get password strength text
  const getPasswordStrengthText = () => {
    const score = getPasswordStrengthScore()
    if (score === 0) return { text: 'Very Weak', color: 'text-red-500', bg: 'bg-red-500' }
    if (score <= 40) return { text: 'Weak', color: 'text-orange-500', bg: 'bg-orange-500' }
    if (score <= 70) return { text: 'Fair', color: 'text-yellow-500', bg: 'bg-yellow-500' }
    if (score <= 90) return { text: 'Good', color: 'text-lime-500', bg: 'bg-lime-500' }
    return { text: 'Strong', color: 'text-green-500', bg: 'bg-green-500' }
  }
  
  // Validate current step
  const validateStep = (step) => {
    switch(step) {
      case 1:
        if (!formData.firstName || !formData.lastName || !formData.email) {
          toast.error('Please fill in all required fields')
          return false
        }
        
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          toast.error('Please enter a valid email address')
          return false
        }
        
        return true
        
      case 2:
        if (!formData.password || !formData.confirmPassword) {
          toast.error('Please fill in all password fields')
          return false
        }
        
        if (formData.password !== formData.confirmPassword) {
          toast.error('Passwords do not match')
          return false
        }
        
        if (getPasswordStrengthScore() < 60) {
          toast.error('Please use a stronger password')
          return false
        }
        
        return true
        
      case 3:
        if (!formData.agreeToTerms || !formData.agreeToPrivacy || !formData.ageVerification) {
          toast.error('Please accept all terms and conditions')
          return false
        }
        
        return true
        
      default:
        return true
    }
  }
  
  // Next step
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  
  // Previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }
  
  // Handle social registration
  const handleSocialRegister = (provider) => {
    setIsLoading(true)
    
    // Simulate social registration
    setTimeout(() => {
      setIsLoading(false)
      toast.success(`Registering with ${provider}...`)
      
      // In real app, handle OAuth registration
      navigate('/')
    }, 1000)
  }
  
  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateStep(3)) return
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
      // In a real app, you would:
      // 1. Send registration data to backend
      // 2. Handle email verification
      // 3. Auto-login or redirect to verification page
      
      toast.success('Account created successfully! Welcome to Kaisugu')
      
      // Store in localStorage for demo
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        preferences: formData.preferences
      }))
      
      // Redirect to welcome page or home
      navigate('/')
    }, 2000)
  }
  
  // Step indicators
  const steps = [
    { number: 1, title: 'Personal Info', description: 'Basic information' },
    { number: 2, title: 'Security', description: 'Create password' },
    { number: 3, title: 'Preferences', description: 'Tea preferences' },
    { number: 4, title: 'Complete', description: 'Finish registration' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-900 dark:to-gray-950 py-8 px-4">
      <div className="container mx-auto max-w-6xl">
        {/* Back to Home */}
        <div className="mb-8">
          <Link
            to="/"
            className="inline-flex items-center text-green-600 dark:text-green-400 hover:underline"
          >
            <FaArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Registration Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="p-8 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center mb-4">
                  <FaLeaf className="w-8 h-8 text-green-600 dark:text-green-400 mr-3" />
                  <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-green-800 dark:from-green-400 dark:to-green-600 bg-clip-text text-transparent">
                    Join Kaisugu Tea
                  </h1>
                </div>
                <p className="text-gray-600 dark:text-gray-400">
                  Create your account and start your tea journey with premium Kericho tea
                </p>
              </div>
              
              {/* Step Indicators */}
              <div className="p-6 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
                <div className="flex justify-between items-center">
                  {steps.map((stepItem, index) => (
                    <div key={stepItem.number} className="flex items-center">
                      <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                        currentStep >= stepItem.number
                          ? 'border-green-500 bg-green-500 text-white'
                          : currentStep === stepItem.number
                          ? 'border-green-500 bg-white dark:bg-gray-800 text-green-500'
                          : 'border-gray-300 dark:border-gray-700 text-gray-400'
                      }`}>
                        {currentStep > stepItem.number ? (
                          <FaCheckCircle className="w-5 h-5" />
                        ) : (
                          <span className="font-bold">{stepItem.number}</span>
                        )}
                      </div>
                      <div className="ml-3 hidden md:block">
                        <div className={`text-sm font-medium ${
                          currentStep >= stepItem.number
                            ? 'text-green-600 dark:text-green-400'
                            : 'text-gray-500 dark:text-gray-400'
                        }`}>
                          {stepItem.title}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {stepItem.description}
                        </div>
                      </div>
                      {index < steps.length - 1 && (
                        <div className={`w-8 md:w-16 h-0.5 mx-3 ${
                          currentStep > stepItem.number
                            ? 'bg-green-500'
                            : 'bg-gray-300 dark:bg-gray-600'
                        }`}></div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Form Content */}
              <div className="p-8">
                <form onSubmit={handleSubmit}>
                  {/* Step 1: Personal Info */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          Tell us about yourself
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400 mb-6">
                          We'll use this information to personalize your tea experience
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            First Name *
                          </label>
                          <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="firstName"
                              value={formData.firstName}
                              onChange={handleInputChange}
                              placeholder="John"
                              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              required
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Last Name *
                          </label>
                          <div className="relative">
                            <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="lastName"
                              value={formData.lastName}
                              onChange={handleInputChange}
                              placeholder="Doe"
                              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              required
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Email Address *
                          </label>
                          <div className="relative">
                            <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="you@example.com"
                              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              required
                            />
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            We'll send your order confirmations here
                          </p>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Phone Number (Optional)
                          </label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400">
                              📱
                            </span>
                            <input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                              placeholder="+254 712 345 678"
                              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                            For delivery updates and offers
                          </p>
                        </div>
                      </div>
                      
                      {/* Quick Social Register */}
                      <div className="pt-6 border-t border-gray-200 dark:border-gray-700">
                        <p className="text-gray-600 dark:text-gray-400 text-center mb-4">
                          Or register quickly with
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                          <button
                            type="button"
                            onClick={() => handleSocialRegister('Google')}
                            disabled={isLoading}
                            className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                          >
                            <FaGoogle className="w-5 h-5 text-red-500" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSocialRegister('Facebook')}
                            disabled={isLoading}
                            className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                          >
                            <FaFacebook className="w-5 h-5 text-blue-600" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSocialRegister('Apple')}
                            disabled={isLoading}
                            className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                          >
                            <FaApple className="w-5 h-5 text-gray-900 dark:text-white" />
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {/* Step 2: Security */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          Create a secure password
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                          Choose a strong password to protect your account
                        </p>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Password *
                        </label>
                        <div className="relative">
                          <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type={showPassword ? "text" : "password"}
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            placeholder="Create a strong password"
                            className="w-full pl-12 pr-12 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                          >
                            {showPassword ? <FaEyeSlash className="w-5 h-5" /> : <FaEye className="w-5 h-5" />}
                          </button>
                        </div>
                        
                        {/* Password Strength */}
                        {formData.password && (
                          <div className="mt-4">
                            <div className="flex justify-between items-center mb-2">
                              <span className="text-sm text-gray-600 dark:text-gray-400">Password strength:</span>
                              <span className={`text-sm font-bold ${getPasswordStrengthText().color}`}>
                                {getPasswordStrengthText().text}
                              </span>
                            </div>
                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full transition-all ${getPasswordStrengthText().bg}`}
                                style={{ width: `${getPasswordStrengthScore()}%` }}
                              ></div>
                            </div>
                            
                            {/* Password Requirements */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                              <div className="flex items-center">
                                <FaCheckCircle className={`w-4 h-4 mr-3 ${passwordStrength.hasMinLength ? 'text-green-500' : 'text-gray-300'}`} />
                                <span className={`text-sm ${passwordStrength.hasMinLength ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                  At least 8 characters
                                </span>
                              </div>
                              <div className="flex items-center">
                                <FaCheckCircle className={`w-4 h-4 mr-3 ${passwordStrength.hasUppercase ? 'text-green-500' : 'text-gray-300'}`} />
                                <span className={`text-sm ${passwordStrength.hasUppercase ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                  Uppercase letter (A-Z)
                                </span>
                              </div>
                              <div className="flex items-center">
                                <FaCheckCircle className={`w-4 h-4 mr-3 ${passwordStrength.hasLowercase ? 'text-green-500' : 'text-gray-300'}`} />
                                <span className={`text-sm ${passwordStrength.hasLowercase ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                  Lowercase letter (a-z)
                                </span>
                              </div>
                              <div className="flex items-center">
                                <FaCheckCircle className={`w-4 h-4 mr-3 ${passwordStrength.hasNumber ? 'text-green-500' : 'text-gray-300'}`} />
                                <span className={`text-sm ${passwordStrength.hasNumber ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                  Number (0-9)
                                </span>
                              </div>
                              <div className="flex items-center md:col-span-2">
                                <FaCheckCircle className={`w-4 h-4 mr-3 ${passwordStrength.hasSpecialChar ? 'text-green-500' : 'text-gray-300'}`} />
                                <span className={`text-sm ${passwordStrength.hasSpecialChar ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                  Special character (!@#$%^&*)
                                </span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="password"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleInputChange}
                            placeholder="Confirm your password"
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            required
                          />
                        </div>
                        {formData.password && formData.confirmPassword && (
                          <div className="mt-2">
                            {formData.password === formData.confirmPassword ? (
                              <p className="text-green-600 dark:text-green-400 text-sm flex items-center">
                                <FaCheckCircle className="w-4 h-4 mr-1" />
                                Passwords match
                              </p>
                            ) : (
                              <p className="text-red-600 dark:text-red-400 text-sm">
                                Passwords do not match
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Step 3: Preferences & Terms */}
                  {currentStep === 3 && (
                    <div className="space-y-8">
                      <div>
                        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                          Customize your experience
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                          Tell us about your tea preferences and agree to our terms
                        </p>
                      </div>
                      
                      {/* Tea Preferences */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                          What types of tea do you enjoy? (Optional)
                        </h3>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                          {teaTypes.map((tea) => (
                            <label
                              key={tea.id}
                              className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                                formData.preferences.teaType.includes(tea.id)
                                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                  : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                              }`}
                            >
                              <input
                                type="checkbox"
                                name="teaType"
                                value={tea.id}
                                checked={formData.preferences.teaType.includes(tea.id)}
                                onChange={handleInputChange}
                                className="hidden"
                              />
                              <span className="text-2xl mb-2">{tea.icon}</span>
                              <span className="text-sm text-center">{tea.name}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                      
                      {/* Communication Preferences */}
                      <div className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          Communication Preferences
                        </h3>
                        
                        <label className="flex items-start p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                          <input
                            type="checkbox"
                            name="preferences.newsletter"
                            checked={formData.preferences.newsletter}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                          />
                          <div className="ml-3">
                            <div className="font-medium text-gray-900 dark:text-white">
                              Tea Newsletter
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              Receive weekly emails about new teas, brewing tips, and exclusive offers
                            </div>
                          </div>
                        </label>
                        
                        <label className="flex items-start p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                          <input
                            type="checkbox"
                            name="preferences.receiveOffers"
                            checked={formData.preferences.receiveOffers}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                          />
                          <div className="ml-3">
                            <div className="font-medium text-gray-900 dark:text-white">
                              Special Offers & Discounts
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              Get notified about flash sales, seasonal discounts, and member-only deals
                            </div>
                          </div>
                        </label>
                        
                        <label className="flex items-start p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                          <input
                            type="checkbox"
                            name="preferences.smsUpdates"
                            checked={formData.preferences.smsUpdates}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                          />
                          <div className="ml-3">
                            <div className="font-medium text-gray-900 dark:text-white">
                              SMS Order Updates
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                              Receive text messages about your order status and delivery updates
                            </div>
                          </div>
                        </label>
                      </div>
                      
                      {/* Terms & Conditions */}
                      <div className="space-y-4 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                        <h3 className="font-semibold text-gray-900 dark:text-white">
                          Terms & Agreements
                        </h3>
                        
                        <label className="flex items-start">
                          <input
                            type="checkbox"
                            name="agreeToTerms"
                            checked={formData.agreeToTerms}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                            required
                          />
                          <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                            I agree to the{' '}
                            <Link to="/terms" className="text-green-600 dark:text-green-400 hover:underline">
                              Terms of Service
                            </Link>
                            {' '}and understand this is a binding agreement
                          </span>
                        </label>
                        
                        <label className="flex items-start">
                          <input
                            type="checkbox"
                            name="agreeToPrivacy"
                            checked={formData.agreeToPrivacy}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                            required
                          />
                          <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                            I have read and agree to the{' '}
                            <Link to="/privacy" className="text-green-600 dark:text-green-400 hover:underline">
                              Privacy Policy
                            </Link>
                            {' '}regarding how my personal data will be used
                          </span>
                        </label>
                        
                        <label className="flex items-start">
                          <input
                            type="checkbox"
                            name="ageVerification"
                            checked={formData.ageVerification}
                            onChange={handleInputChange}
                            className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                            required
                          />
                          <span className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                            I confirm that I am at least 18 years of age
                          </span>
                        </label>
                      </div>
                    </div>
                  )}
                  
                  {/* Step 4: Completion */}
                  {currentStep === 4 && (
                    <div className="text-center py-8">
                      <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                        <FaCheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                      </div>
                      
                      <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        Ready to Join!
                      </h2>
                      
                      <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-md mx-auto">
                        You're all set to create your Kaisugu account. Review your information below and complete your registration.
                      </p>
                      
                      {/* Review Summary */}
                      <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 max-w-md mx-auto mb-8 text-left">
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Registration Summary</h3>
                        <div className="space-y-3">
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Name:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {formData.firstName} {formData.lastName}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Email:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {formData.email}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Tea Types:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {formData.preferences.teaType.length > 0 
                                ? `${formData.preferences.teaType.length} selected` 
                                : 'Any'}
                            </span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-600 dark:text-gray-400">Newsletter:</span>
                            <span className={`font-medium ${formData.preferences.newsletter ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                              {formData.preferences.newsletter ? 'Subscribed' : 'Not subscribed'}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full max-w-md py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isLoading ? (
                          <div className="flex items-center justify-center">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                            Creating Account...
                          </div>
                        ) : (
                          'Complete Registration'
                        )}
                      </button>
                    </div>
                  )}
                  
                  {/* Navigation Buttons */}
                  {currentStep < 4 && (
                    <div className="flex justify-between mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                      <button
                        type="button"
                        onClick={prevStep}
                        disabled={currentStep === 1}
                        className={`inline-flex items-center px-6 py-3 rounded-lg transition-colors ${
                          currentStep === 1
                            ? 'text-gray-400 cursor-not-allowed'
                            : 'text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400'
                        }`}
                      >
                        <FaArrowLeft className="w-4 h-4 mr-2" />
                        Back
                      </button>
                      
                      <button
                        type="button"
                        onClick={nextStep}
                        className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
                      >
                        {currentStep === 3 ? 'Review & Complete' : 'Continue'}
                        <FaArrowLeft className="w-4 h-4 ml-2 transform rotate-180" />
                      </button>
                    </div>
                  )}
                </form>
              </div>
              
              {/* Already have account */}
              <div className="p-6 border-t border-gray-200 dark:border-gray-700 text-center">
                <p className="text-gray-600 dark:text-gray-400">
                  Already have an account?{' '}
                  <Link to="/login" className="text-green-600 dark:text-green-400 font-bold hover:underline">
                    Sign In
                  </Link>
                </p>
              </div>
            </div>
          </div>
          
          {/* Right Column - Benefits */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              {/* Benefits Card */}
              <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-8 text-white mb-6">
                <h2 className="text-2xl font-bold mb-6">Member Benefits</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <FaTrophy className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Exclusive Access</h3>
                      <p className="opacity-90">Early access to limited edition teas and blends</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <FaGift className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Birthday Reward</h3>
                      <p className="opacity-90">Free tea on your birthday plus 20% off discount</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <FaShippingFast className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Free Shipping</h3>
                      <p className="opacity-90">Members get free shipping on all orders, no minimum</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-4 flex-shrink-0">
                      <FaCrown className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">Loyalty Program</h3>
                      <p className="opacity-90">Earn points with every purchase, redeem for free tea</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Trust Badges */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4">Secure Registration</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-3">
                      <FaLock className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">256-bit Encryption</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Bank-level security</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-3">
                      <FaLeaf className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">No Spam Promise</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">We respect your privacy</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mr-3">
                      <FaCheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <div className="font-medium text-gray-900 dark:text-white">Easy Cancellation</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">Cancel anytime, no fees</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Quick Stats */}
              <div className="mt-6 bg-gradient-to-r from-amber-500 to-amber-600 rounded-2xl p-6 text-white">
                <div className="text-center">
                  <div className="text-3xl font-bold mb-2">5,000+</div>
                  <div className="text-amber-100">Tea Lovers Joined</div>
                  <div className="text-sm opacity-90 mt-2">Join our community of tea enthusiasts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register