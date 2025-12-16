import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  FaLock, 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaCreditCard,
  FaTruck,
  FaLeaf,
  FaShieldAlt,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay,
  FaChevronLeft,
  FaCheckCircle,
  FaRegCalendarAlt,
  FaRegCreditCard
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Checkout = () => {
  const navigate = useNavigate()
  
  // Form states
  const [step, setStep] = useState(1)
  const [isProcessing, setIsProcessing] = useState(false)
  
  // Customer Information
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Kenya'
  })

  // Shipping Method
  const [shippingMethod, setShippingMethod] = useState('standard')
  const shippingMethods = [
    { id: 'standard', name: 'Standard Shipping', cost: 4.99, time: '5-7 business days', freeOver: 50 },
    { id: 'express', name: 'Express Shipping', cost: 9.99, time: '2-3 business days' },
    { id: 'overnight', name: 'Overnight Shipping', cost: 19.99, time: '1 business day' }
  ]

  // Payment Information
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    saveCard: false
  })

  const [paymentMethod, setPaymentMethod] = useState('card')
  const [agreedToTerms, setAgreedToTerms] = useState(false)

  // Mock cart data - In a real app, this would come from cart context
  const cartItems = [
    {
      id: 1,
      name: 'Premium Kericho Gold',
      variant: '250g • Loose Leaf',
      price: 24.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w-500&q=80'
    },
    {
      id: 2,
      name: 'Kericho Green Tea',
      variant: '100g • Tea Bags',
      price: 16.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
    }
  ]

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const selectedShipping = shippingMethods.find(method => method.id === shippingMethod)
  const shippingCost = subtotal >= (selectedShipping?.freeOver || Infinity) ? 0 : selectedShipping?.cost || 0
  const tax = subtotal * 0.08 // 8% tax
  const total = subtotal + shippingCost + tax

  // Handle input changes
  const handleCustomerInfoChange = (e) => {
    setCustomerInfo({
      ...customerInfo,
      [e.target.name]: e.target.value
    })
  }

  const handlePaymentInfoChange = (e) => {
    setPaymentInfo({
      ...paymentInfo,
      [e.target.name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value
    })
  }

  // Format card number
  const formatCardNumber = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ''
    const parts = []
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    
    if (parts.length) {
      return parts.join(' ')
    } else {
      return value
    }
  }

  // Format expiry date
  const formatExpiryDate = (value) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '')
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4)
    }
    return v
  }

  // Validation functions
  const validateStep1 = () => {
    const required = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'zipCode']
    const missing = required.filter(field => !customerInfo[field].trim())
    
    if (missing.length > 0) {
      toast.error('Please fill in all required fields')
      return false
    }
    
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerInfo.email)) {
      toast.error('Please enter a valid email address')
      return false
    }
    
    return true
  }

  const validateStep3 = () => {
    if (!agreedToTerms) {
      toast.error('Please agree to the terms and conditions')
      return false
    }

    if (paymentMethod === 'card') {
      if (!paymentInfo.cardNumber || !paymentInfo.cardName || !paymentInfo.expiryDate || !paymentInfo.cvv) {
        toast.error('Please fill in all payment details')
        return false
      }
      
      if (paymentInfo.cardNumber.replace(/\s/g, '').length !== 16) {
        toast.error('Please enter a valid 16-digit card number')
        return false
      }
    }
    
    return true
  }

  // Step navigation
  const nextStep = () => {
    if (step === 1 && !validateStep1()) return
    if (step === 3 && !validateStep3()) return
    
    if (step < 4) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  // Process order
  const processOrder = () => {
    setIsProcessing(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false)
      setStep(4)
      toast.success('Order placed successfully!')
      
      // In a real app, you would:
      // 1. Send order to backend
      // 2. Clear cart
      // 3. Redirect to order confirmation page
    }, 2000)
  }

  // Step indicators
  const steps = [
    { number: 1, title: 'Information', icon: FaUser },
    { number: 2, title: 'Shipping', icon: FaTruck },
    { number: 3, title: 'Payment', icon: FaCreditCard },
    { number: 4, title: 'Confirmation', icon: FaCheckCircle }
  ]

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Progress Bar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex justify-between items-center">
            {/* Steps */}
            <div className="hidden md:flex items-center justify-between w-full max-w-3xl mx-auto">
              {steps.map((stepItem, index) => (
                <div key={stepItem.number} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-all ${
                    step >= stepItem.number
                      ? 'border-green-500 bg-green-500 text-white'
                      : 'border-gray-300 dark:border-gray-600 text-gray-400'
                  }`}>
                    {step > stepItem.number ? (
                      <FaCheckCircle className="w-5 h-5" />
                    ) : (
                      <stepItem.icon className="w-5 h-5" />
                    )}
                  </div>
                  <div className="ml-3">
                    <div className={`text-sm font-medium ${
                      step >= stepItem.number
                        ? 'text-green-600 dark:text-green-400'
                        : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      Step {stepItem.number}
                    </div>
                    <div className={`font-bold ${
                      step >= stepItem.number
                        ? 'text-gray-900 dark:text-white'
                        : 'text-gray-400 dark:text-gray-500'
                    }`}>
                      {stepItem.title}
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-16 h-0.5 mx-6 ${
                      step > stepItem.number
                        ? 'bg-green-500'
                        : 'bg-gray-300 dark:bg-gray-600'
                    }`}></div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Steps */}
            <div className="md:hidden w-full">
              <div className="flex justify-between items-center mb-2">
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Step {step} of 4
                </div>
                <div className="text-sm font-bold text-gray-900 dark:text-white">
                  {steps[step - 1].title}
                </div>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div 
                  className="bg-green-500 h-2 rounded-full transition-all"
                  style={{ width: `${(step / 4) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="lg:col-span-2">
            {/* Step 1: Customer Information */}
            {step === 1 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaUser className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                    Contact Information
                  </h2>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        First Name *
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={customerInfo.firstName}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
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
                        value={customerInfo.lastName}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email Address *
                      </label>
                      <div className="relative">
                        <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="email"
                          name="email"
                          value={customerInfo.email}
                          onChange={handleCustomerInfoChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Phone Number *
                      </label>
                      <div className="relative">
                        <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                          type="tel"
                          name="phone"
                          value={customerInfo.phone}
                          onChange={handleCustomerInfoChange}
                          className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="md:col-span-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                        <FaMapMarkerAlt className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
                        Shipping Address
                      </h3>
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Street Address *
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={customerInfo.address}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                        required
                      />
                    </div>
                    
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Apartment, Suite, etc. (Optional)
                      </label>
                      <input
                        type="text"
                        name="apartment"
                        value={customerInfo.apartment}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={customerInfo.city}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        ZIP/Postal Code *
                      </label>
                      <input
                        type="text"
                        name="zipCode"
                        value={customerInfo.zipCode}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                        required
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        State/Province
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={customerInfo.state}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Country
                      </label>
                      <select
                        name="country"
                        value={customerInfo.country}
                        onChange={handleCustomerInfoChange}
                        className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      >
                        <option value="Kenya">Kenya</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="Canada">Canada</option>
                        <option value="Germany">Germany</option>
                        <option value="France">France</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Shipping Method */}
            {step === 2 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaTruck className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                    Shipping Method
                  </h2>
                </div>
                
                <div className="p-6">
                  <div className="space-y-4">
                    {shippingMethods.map((method) => (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 border-2 rounded-xl cursor-pointer transition-all ${
                          shippingMethod === method.id
                            ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                            : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                        }`}
                      >
                        <div className="flex items-center">
                          <input
                            type="radio"
                            name="shippingMethod"
                            value={method.id}
                            checked={shippingMethod === method.id}
                            onChange={(e) => setShippingMethod(e.target.value)}
                            className="w-5 h-5 text-green-600 focus:ring-green-500"
                          />
                          <div className="ml-4">
                            <div className="font-bold text-gray-900 dark:text-white">
                              {method.name}
                            </div>
                            <div className="text-gray-600 dark:text-gray-400 text-sm">
                              {method.time}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900 dark:text-white">
                            {subtotal >= (method.freeOver || Infinity) ? 'FREE' : `$${method.cost.toFixed(2)}`}
                          </div>
                          {method.freeOver && (
                            <div className="text-green-600 dark:text-green-400 text-sm">
                              Free on orders over ${method.freeOver}
                            </div>
                          )}
                        </div>
                      </label>
                    ))}
                  </div>
                  
                  {/* Delivery Estimate */}
                  <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                    <div className="flex items-center">
                      <FaLeaf className="w-5 h-5 text-blue-600 dark:text-blue-400 mr-3" />
                      <div>
                        <p className="font-medium text-blue-900 dark:text-blue-300">
                          International Shipping Note
                        </p>
                        <p className="text-blue-800 dark:text-blue-400 text-sm mt-1">
                          Orders to Kenya typically arrive within 5-7 business days. 
                          International orders may take 10-14 business days. 
                          All shipments include tracking.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaCreditCard className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                    Payment Method
                  </h2>
                </div>
                
                <div className="p-6">
                  {/* Payment Method Selection */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <label className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="card"
                        checked={paymentMethod === 'card'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <FaRegCreditCard className="w-8 h-8 mb-2 text-gray-700 dark:text-gray-300" />
                      <span className="font-medium">Credit Card</span>
                    </label>
                    
                    <label className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === 'paypal'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="paypal"
                        checked={paymentMethod === 'paypal'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <FaCcPaypal className="w-8 h-8 mb-2 text-gray-700 dark:text-gray-300" />
                      <span className="font-medium">PayPal</span>
                    </label>
                    
                    <label className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                      paymentMethod === 'applepay'
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                    }`}>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="applepay"
                        checked={paymentMethod === 'applepay'}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="hidden"
                      />
                      <FaCcApplePay className="w-8 h-8 mb-2 text-gray-700 dark:text-gray-300" />
                      <span className="font-medium">Apple Pay</span>
                    </label>
                  </div>

                  {/* Card Details */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Card Number *
                        </label>
                        <div className="relative">
                          <FaCreditCard className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="text"
                            name="cardNumber"
                            value={paymentInfo.cardNumber}
                            onChange={(e) => {
                              const formatted = formatCardNumber(e.target.value)
                              handlePaymentInfoChange({
                                target: { name: 'cardNumber', value: formatted }
                              })
                            }}
                            placeholder="1234 5678 9012 3456"
                            maxLength="19"
                            className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Name on Card *
                        </label>
                        <input
                          type="text"
                          name="cardName"
                          value={paymentInfo.cardName}
                          onChange={handlePaymentInfoChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                        />
                      </div>
                      
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Expiry Date *
                          </label>
                          <div className="relative">
                            <FaRegCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="text"
                              name="expiryDate"
                              value={paymentInfo.expiryDate}
                              onChange={(e) => {
                                const formatted = formatExpiryDate(e.target.value)
                                handlePaymentInfoChange({
                                  target: { name: 'expiryDate', value: formatted }
                                })
                              }}
                              placeholder="MM/YY"
                              maxLength="5"
                              className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            CVV *
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            value={paymentInfo.cvv}
                            onChange={handlePaymentInfoChange}
                            placeholder="123"
                            maxLength="4"
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          />
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <input
                          type="checkbox"
                          name="saveCard"
                          checked={paymentInfo.saveCard}
                          onChange={handlePaymentInfoChange}
                          className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                        />
                        <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                          Save card for future purchases
                        </label>
                      </div>
                    </div>
                  )}
                  
                  {/* Terms and Conditions */}
                  <div className="mt-8 p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div className="flex items-start">
                      <input
                        type="checkbox"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="w-5 h-5 mt-1 text-green-600 rounded focus:ring-green-500"
                      />
                      <label className="ml-3 text-sm text-gray-700 dark:text-gray-300">
                        I agree to the{' '}
                        <Link to="/terms" className="text-green-600 dark:text-green-400 hover:underline">
                          Terms and Conditions
                        </Link>
                        {' '}and acknowledge that my personal data will be processed in accordance with the{' '}
                        <Link to="/privacy" className="text-green-600 dark:text-green-400 hover:underline">
                          Privacy Policy
                        </Link>. 
                        I understand that my order is subject to availability and confirmation of the order price.
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden text-center">
                <div className="p-8">
                  <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FaCheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
                  </div>
                  
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Order Confirmed!
                  </h2>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-lg mb-8 max-w-md mx-auto">
                    Thank you for your order. We've sent a confirmation email to{' '}
                    <span className="font-bold text-green-600 dark:text-green-400">
                      {customerInfo.email}
                    </span>. Your order number is <span className="font-bold">KAISU-{Date.now().toString().slice(-8)}</span>.
                  </p>
                  
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-6 max-w-md mx-auto mb-8">
                    <h3 className="font-bold text-gray-900 dark:text-white mb-4">What's Next?</h3>
                    <div className="space-y-3 text-left">
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center mr-3">
                          1
                        </div>
                        <span>Order confirmation email sent</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-green-500 text-white rounded-full flex items-center justify-center mr-3">
                          2
                        </div>
                        <span>Order processing (24-48 hours)</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">
                          3
                        </div>
                        <span>Shipping notification with tracking</span>
                      </div>
                      <div className="flex items-center">
                        <div className="w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">
                          4
                        </div>
                        <span>Delivery ({selectedShipping?.time})</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                      to="/orders"
                      className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
                    >
                      View Order Details
                    </Link>
                    
                    <Link
                      to="/shop"
                      className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
                    >
                      Continue Shopping
                    </Link>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            {step < 4 && (
              <div className="flex justify-between mt-8">
                <button
                  onClick={prevStep}
                  disabled={step === 1}
                  className={`inline-flex items-center px-6 py-3 rounded-lg transition-colors ${
                    step === 1
                      ? 'text-gray-400 cursor-not-allowed'
                      : 'text-gray-700 dark:text-gray-300 hover:text-green-600 dark:hover:text-green-400'
                  }`}
                >
                  <FaChevronLeft className="w-4 h-4 mr-2" />
                  Back
                </button>
                
                <button
                  onClick={step === 3 ? processOrder : nextStep}
                  disabled={isProcessing}
                  className="inline-flex items-center px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isProcessing ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      Processing...
                    </>
                  ) : step === 3 ? (
                    <>
                      <FaLock className="w-5 h-5 mr-2" />
                      Place Order • ${total.toFixed(2)}
                    </>
                  ) : (
                    'Continue'
                  )}
                </button>
              </div>
            )}
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Order Summary Card */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Order Summary
                  </h2>
                </div>
                
                {/* Cart Items */}
                <div className="p-6">
                  <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                    {cartItems.map((item) => (
                      <div key={item.id} className="flex items-center">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-16 h-16 rounded-lg object-cover"
                        />
                        <div className="ml-4 flex-grow">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {item.name}
                          </h3>
                          <p className="text-sm text-gray-500 dark:text-gray-400">
                            {item.variant}
                          </p>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">
                            {item.quantity} × ${item.price.toFixed(2)}
                          </p>
                        </div>
                        <div className="font-bold text-gray-900 dark:text-white">
                          ${(item.price * item.quantity).toFixed(2)}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Totals */}
                  <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                      <span className={`font-medium ${shippingCost === 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                        {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Tax</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${tax.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between text-lg font-bold border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                      <span>Total</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Badge */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-2xl p-6 text-center">
                <div className="flex items-center justify-center mb-4">
                  <FaShieldAlt className="w-8 h-8 text-green-600 dark:text-green-400 mr-3" />
                  <span className="font-bold text-green-800 dark:text-green-300">
                    100% Secure Checkout
                  </span>
                </div>
                <p className="text-sm text-green-700 dark:text-green-400 mb-4">
                  Your payment information is encrypted and secure. We never store your credit card details.
                </p>
                <div className="flex justify-center space-x-3">
                  <FaCcVisa className="w-8 h-8 text-gray-400" />
                  <FaCcMastercard className="w-8 h-8 text-gray-400" />
                  <FaCcPaypal className="w-8 h-8 text-gray-400" />
                  <FaCcApplePay className="w-8 h-8 text-gray-400" />
                </div>
              </div>

              {/* Need Help */}
              <div className="mt-6 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl">
                <h3 className="font-bold text-blue-900 dark:text-blue-300 mb-2">
                  Need Help?
                </h3>
                <p className="text-sm text-blue-800 dark:text-blue-400 mb-4">
                  Our tea experts are here to assist you with your order.
                </p>
                <div className="space-y-2">
                  <div className="flex items-center text-sm">
                    <FaPhone className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
                    <span>+254 712 345 678</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <FaEnvelope className="w-4 h-4 text-blue-600 dark:text-blue-400 mr-2" />
                    <span>support@kaisugu.com</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout