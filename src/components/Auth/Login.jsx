import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { 
  FaEnvelope, 
  FaLock, 
  FaEye, 
  FaEyeSlash, 
  FaLeaf, 
  FaGoogle, 
  FaFacebook, 
  FaApple,
  FaCheckCircle,
  FaArrowLeft
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/'
  
  // Form states
  const [isLogin, setIsLogin] = useState(true) // Toggle between login/register
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  // Login form
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  })
  
  // Register form
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false,
    newsletter: true
  })
  
  // Password strength
  const [passwordStrength, setPasswordStrength] = useState({
    hasMinLength: false,
    hasUppercase: false,
    hasLowercase: false,
    hasNumber: false,
    hasSpecialChar: false
  })
  
  // Handle login input change
  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    })
  }
  
  // Handle register input change
  const handleRegisterChange = (e) => {
    const { name, value, type, checked } = e.target
    
    setRegisterData({
      ...registerData,
      [name]: type === 'checkbox' ? checked : value
    })
    
    // Check password strength
    if (name === 'password') {
      checkPasswordStrength(value)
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
  
  // Handle login submission
  const handleLoginSubmit = async (e) => {
    e.preventDefault()
    
    // Basic validation
    if (!loginData.email || !loginData.password) {
      toast.error('Please fill in all fields')
      return
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
      toast.error('Please enter a valid email address')
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
      // In a real app, you would:
      // 1. Make API call to authenticate
      // 2. Store token in localStorage/cookies
      // 3. Update auth context
      // 4. Redirect to previous page or home
      
      toast.success('Welcome back! Login successful')
      
      // Store in localStorage for demo
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify({
        firstName: 'James',
        lastName: 'Kiptoo',
        email: loginData.email
      }))
      
      navigate(from, { replace: true })
    }, 1500)
  }
  
  // Handle registration submission
  const handleRegisterSubmit = async (e) => {
    e.preventDefault()
    
    // Validation
    const errors = []
    
    if (!registerData.firstName || !registerData.lastName || !registerData.email || !registerData.password) {
      errors.push('Please fill in all required fields')
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(registerData.email)) {
      errors.push('Please enter a valid email address')
    }
    
    if (registerData.password !== registerData.confirmPassword) {
      errors.push('Passwords do not match')
    }
    
    if (getPasswordStrengthScore() < 60) {
      errors.push('Please use a stronger password')
    }
    
    if (!registerData.agreeToTerms) {
      errors.push('You must agree to the terms and conditions')
    }
    
    if (errors.length > 0) {
      errors.forEach(error => toast.error(error))
      return
    }
    
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      
      // In a real app, you would:
      // 1. Make API call to register
      // 2. Auto-login or redirect to login
      // 3. Send welcome email
      
      toast.success('Account created successfully! Welcome to Kaisugu')
      
      // Store in localStorage for demo
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify({
        firstName: registerData.firstName,
        lastName: registerData.lastName,
        email: registerData.email
      }))
      
      // Switch to login mode and auto-fill
      setIsLogin(true)
      setLoginData({
        email: registerData.email,
        password: registerData.password
      })
      
      toast.success('You can now login with your new account')
    }, 1500)
  }
  
  // Handle social login
  const handleSocialLogin = (provider) => {
    setIsLoading(true)
    
    // Simulate social login
    setTimeout(() => {
      setIsLoading(false)
      
      // In a real app, you would:
      // 1. Redirect to OAuth provider
      // 2. Handle callback
      // 3. Store token
      
      toast.success(`Logging in with ${provider}...`)
      
      localStorage.setItem('isLoggedIn', 'true')
      localStorage.setItem('user', JSON.stringify({
        firstName: 'John',
        lastName: 'Doe',
        email: 'john@example.com'
      }))
      
      navigate(from, { replace: true })
    }, 1000)
  }
  
  // Forgot password
  const handleForgotPassword = () => {
    if (!loginData.email) {
      toast.error('Please enter your email address first')
      return
    }
    
    toast.success(`Password reset link sent to ${loginData.email}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 dark:from-gray-900 dark:to-gray-950 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Back to Home */}
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center text-green-600 dark:text-green-400 hover:underline"
          >
            <FaArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
        
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* Left Side - Form */}
            <div className="p-8 md:p-12">
              {/* Logo */}
              <div className="flex items-center mb-8">
                <FaLeaf className="w-8 h-8 text-green-600 dark:text-green-400 mr-3" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-green-800 dark:from-green-400 dark:to-green-600 bg-clip-text text-transparent">
                  Kaisugu
                </h1>
              </div>
              
              {/* Toggle between Login/Register */}
              <div className="flex mb-8">
                <button
                  onClick={() => setIsLogin(true)}
                  className={`flex-1 py-3 text-center font-bold text-lg border-b-2 transition-all ${
                    isLogin
                      ? 'border-green-500 text-green-600 dark:text-green-400'
                      : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsLogin(false)}
                  className={`flex-1 py-3 text-center font-bold text-lg border-b-2 transition-all ${
                    !isLogin
                      ? 'border-green-500 text-green-600 dark:text-green-400'
                      : 'border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  Create Account
                </button>
              </div>
              
              {/* Social Login */}
              <div className="mb-8">
                <p className="text-gray-600 dark:text-gray-400 text-center mb-4">
                  Sign in with your social account
                </p>
                <div className="grid grid-cols-3 gap-3">
                  <button
                    onClick={() => handleSocialLogin('Google')}
                    disabled={isLoading}
                    className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    <FaGoogle className="w-5 h-5 text-red-500" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Facebook')}
                    disabled={isLoading}
                    className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    <FaFacebook className="w-5 h-5 text-blue-600" />
                  </button>
                  <button
                    onClick={() => handleSocialLogin('Apple')}
                    disabled={isLoading}
                    className="flex items-center justify-center p-3 bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                  >
                    <FaApple className="w-5 h-5 text-gray-900 dark:text-white" />
                  </button>
                </div>
                <div className="flex items-center my-6">
                  <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                  <span className="mx-4 text-gray-500 dark:text-gray-400 text-sm">OR</span>
                  <div className="flex-grow border-t border-gray-300 dark:border-gray-700"></div>
                </div>
              </div>
              
              {/* Login Form */}
              {isLogin ? (
                <form onSubmit={handleLoginSubmit}>
                  <div className="space-y-6">
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address
                      </label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={loginData.email}
                          onChange={handleLoginChange}
                          placeholder="you@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                    </div>
                    
                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Password
                      </label>
                      <div className="relative">
                        <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          placeholder="••••••••"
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
                    </div>
                    
                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          checked={rememberMe}
                          onChange={(e) => setRememberMe(e.target.checked)}
                          className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                        />
                        <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                          Remember me
                        </span>
                      </label>
                      
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-sm text-green-600 dark:text-green-400 hover:underline"
                      >
                        Forgot password?
                      </button>
                    </div>
                    
                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Signing in...
                        </div>
                      ) : (
                        'Sign In'
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                /* Registration Form */
                <form onSubmit={handleRegisterSubmit}>
                  <div className="space-y-6">
                    {/* Name Fields */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={registerData.firstName}
                          onChange={handleRegisterChange}
                          placeholder="John"
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={registerData.lastName}
                          onChange={handleRegisterChange}
                          placeholder="Doe"
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                    </div>
                    
                    {/* Email */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={registerData.email}
                          onChange={handleRegisterChange}
                          placeholder="you@example.com"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                    </div>
                    
                    {/* Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Password *
                      </label>
                      <div className="relative">
                        <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          value={registerData.password}
                          onChange={handleRegisterChange}
                          placeholder="••••••••"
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
                      {registerData.password && (
                        <div className="mt-3">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm text-gray-600 dark:text-gray-400">Password strength:</span>
                            <span className={`text-sm font-medium ${getPasswordStrengthText().color}`}>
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
                          <div className="grid grid-cols-2 gap-2 mt-3">
                            <div className="flex items-center">
                              <FaCheckCircle className={`w-4 h-4 mr-2 ${passwordStrength.hasMinLength ? 'text-green-500' : 'text-gray-300'}`} />
                              <span className={`text-xs ${passwordStrength.hasMinLength ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                At least 8 characters
                              </span>
                            </div>
                            <div className="flex items-center">
                              <FaCheckCircle className={`w-4 h-4 mr-2 ${passwordStrength.hasUppercase ? 'text-green-500' : 'text-gray-300'}`} />
                              <span className={`text-xs ${passwordStrength.hasUppercase ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                Uppercase letter
                              </span>
                            </div>
                            <div className="flex items-center">
                              <FaCheckCircle className={`w-4 h-4 mr-2 ${passwordStrength.hasLowercase ? 'text-green-500' : 'text-gray-300'}`} />
                              <span className={`text-xs ${passwordStrength.hasLowercase ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                Lowercase letter
                              </span>
                            </div>
                            <div className="flex items-center">
                              <FaCheckCircle className={`w-4 h-4 mr-2 ${passwordStrength.hasNumber ? 'text-green-500' : 'text-gray-300'}`} />
                              <span className={`text-xs ${passwordStrength.hasNumber ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                Number
                              </span>
                            </div>
                            <div className="flex items-center col-span-2">
                              <FaCheckCircle className={`w-4 h-4 mr-2 ${passwordStrength.hasSpecialChar ? 'text-green-500' : 'text-gray-300'}`} />
                              <span className={`text-xs ${passwordStrength.hasSpecialChar ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                                Special character (!@#$%^&*)
                              </span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Confirm Password */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Confirm Password *
                      </label>
                      <div className="relative">
                        <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="password"
                          name="confirmPassword"
                          value={registerData.confirmPassword}
                          onChange={handleRegisterChange}
                          placeholder="••••••••"
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                      {registerData.password && registerData.confirmPassword && (
                        <div className="mt-2">
                          {registerData.password === registerData.confirmPassword ? (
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
                    
                    {/* Terms and Newsletter */}
                    <div className="space-y-4">
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="agreeToTerms"
                          checked={registerData.agreeToTerms}
                          onChange={handleRegisterChange}
                          className="w-4 h-4 mt-1 text-green-600 rounded focus:ring-green-500"
                          required
                        />
                        <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                          I agree to the{' '}
                          <Link to="/terms" className="text-green-600 dark:text-green-400 hover:underline">
                            Terms of Service
                          </Link>
                          {' '}and{' '}
                          <Link to="/privacy" className="text-green-600 dark:text-green-400 hover:underline">
                            Privacy Policy
                          </Link>
                        </span>
                      </label>
                      
                      <label className="flex items-start">
                        <input
                          type="checkbox"
                          name="newsletter"
                          checked={registerData.newsletter}
                          onChange={handleRegisterChange}
                          className="w-4 h-4 mt-1 text-green-600 rounded focus:ring-green-500"
                        />
                        <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                          Subscribe to our newsletter for exclusive tea offers and updates
                        </span>
                      </label>
                    </div>
                    
                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                          Creating Account...
                        </div>
                      ) : (
                        'Create Account'
                      )}
                    </button>
                  </div>
                </form>
              )}
              
              {/* Demo Account Note */}
              <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                <p className="text-sm text-blue-800 dark:text-blue-400 text-center">
                  <span className="font-semibold">Demo Note:</span> Use any email/password for testing. No real authentication is implemented.
                </p>
              </div>
            </div>
            
            {/* Right Side - Hero/Info */}
            <div className="hidden lg:block relative bg-gradient-to-br from-green-600 to-emerald-700 p-12">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10 text-white h-full flex flex-col justify-center">
                <div className="mb-8">
                  <FaLeaf className="w-16 h-16 mb-4 opacity-90" />
                  <h2 className="text-4xl font-bold mb-4">
                    Welcome to Kaisugu Tea
                  </h2>
                  <p className="text-lg opacity-90 mb-6">
                    Join our community of tea lovers and experience the finest Kericho tea, 
                    delivered straight from our family-owned estate.
                  </p>
                </div>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <span className="text-xl">🍃</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-1">Premium Quality</h3>
                      <p className="opacity-90">Hand-picked leaves from our Kericho estate</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <span className="text-xl">📦</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-1">Free Shipping</h3>
                      <p className="opacity-90">On all orders over $50</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center mr-4">
                      <span className="text-xl">🎁</span>
                    </div>
                    <div>
                      <h3 className="font-bold text-xl mb-1">Exclusive Offers</h3>
                      <p className="opacity-90">Members-only discounts and early access</p>
                    </div>
                  </div>
                </div>
                
                {/* Benefits for Registered Users */}
                <div className="mt-12 pt-8 border-t border-white/20">
                  <h3 className="font-bold text-xl mb-4">Account Benefits:</h3>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <FaCheckCircle className="w-5 h-5 mr-3 opacity-80" />
                      <span>Track your orders</span>
                    </li>
                    <li className="flex items-center">
                      <FaCheckCircle className="w-5 h-5 mr-3 opacity-80" />
                      <span>Save favorite teas</span>
                    </li>
                    <li className="flex items-center">
                      <FaCheckCircle className="w-5 h-5 mr-3 opacity-80" />
                      <span>Exclusive member pricing</span>
                    </li>
                    <li className="flex items-center">
                      <FaCheckCircle className="w-5 h-5 mr-3 opacity-80" />
                      <span>Fast checkout with saved details</span>
                    </li>
                  </ul>
                </div>
              </div>
              
              {/* Decorative Pattern */}
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-x-16 translate-y-16"></div>
              <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-8 -translate-y-8"></div>
            </div>
          </div>
        </div>
        
        {/* Mobile Benefits */}
        <div className="lg:hidden mt-6 p-6 bg-gradient-to-r from-green-600 to-emerald-700 rounded-2xl text-white">
          <h3 className="font-bold text-xl mb-4 text-center">Why Create an Account?</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">📦</span>
              </div>
              <p className="text-sm">Track Orders</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">💝</span>
              </div>
              <p className="text-sm">Wishlist</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">🎁</span>
              </div>
              <p className="text-sm">Exclusive Offers</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                <span className="text-xl">⚡</span>
              </div>
              <p className="text-sm">Fast Checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login