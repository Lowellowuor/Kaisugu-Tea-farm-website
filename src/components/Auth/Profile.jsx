import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  FaUser, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt,
  FaEdit,
  FaSave,
  FaTimes,
  FaLock,
  FaLeaf,
  FaHeart,
  FaShoppingBag,
  FaHistory,
  FaTrophy,
  FaCrown,
  FaStar,
  FaBoxOpen,
  FaTruck,
  FaCheckCircle,
  FaGift,
  FaShieldAlt,
  FaBell,
  FaCreditCard,
  FaSignOutAlt,
  FaTrash
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Profile = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  // User profile data
  const [userData, setUserData] = useState({
    id: 1,
    firstName: 'James',
    lastName: 'Kiptoo',
    email: 'james@kaisugu.com',
    phone: '+254 712 345 678',
    avatar: null,
    
    address: {
      street: '123 Tea Estate Road',
      city: 'Kericho',
      state: 'Kericho County',
      zipCode: '20200',
      country: 'Kenya',
      isDefault: true
    },
    
    preferences: {
      teaType: ['black', 'green', 'herbal'],
      brewingStrength: 'medium',
      receiveEmails: true,
      receiveSMS: false,
      newsletter: true
    },
    
    account: {
      memberSince: '2022-03-15',
      loyaltyPoints: 1250,
      tier: 'Gold',
      nextTier: 'Platinum',
      pointsToNextTier: 250
    }
  })

  // Edit form state
  const [editForm, setEditForm] = useState({ ...userData })

  // Mock data for orders, wishlist, etc.
  const [orders, setOrders] = useState([
    {
      id: 'KAISU-2023-0456',
      date: '2023-11-15',
      status: 'delivered',
      items: 3,
      total: 89.97,
      itemsDetails: [
        { name: 'Premium Kericho Gold', quantity: 2, price: 24.99 },
        { name: 'Kericho Green Tea', quantity: 1, price: 16.99 }
      ]
    },
    {
      id: 'KAISU-2023-0389',
      date: '2023-10-28',
      status: 'processing',
      items: 1,
      total: 42.99,
      itemsDetails: [
        { name: 'Purple Tea Blend', quantity: 1, price: 42.99 }
      ]
    },
    {
      id: 'KAISU-2023-0321',
      date: '2023-09-10',
      status: 'delivered',
      items: 2,
      total: 58.98,
      itemsDetails: [
        { name: 'Tea Sampler Pack', quantity: 1, price: 29.99 },
        { name: 'Ceramic Teapot', quantity: 1, price: 28.99 }
      ]
    }
  ])

  const [wishlist, setWishlist] = useState([
    { id: 5, name: 'Matcha Ceremonial Grade', price: 34.99, image: 'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
    { id: 6, name: 'Honey Stick Sampler', price: 18.99, image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
    { id: 7, name: 'Cast Iron Teapot', price: 49.99, image: 'https://images.unsplash.com/photo-1594736797933-d082e17b19a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' }
  ])

  const [loyaltyHistory, setLoyaltyHistory] = useState([
    { date: '2023-11-15', points: 125, action: 'Order #KAISU-2023-0456', type: 'earned' },
    { date: '2023-10-28', points: 50, action: 'Birthday Bonus', type: 'bonus' },
    { date: '2023-09-10', points: 100, action: 'Order #KAISU-2023-0321', type: 'earned' },
    { date: '2023-08-22', points: -200, action: 'Redeemed for Free Tea', type: 'redeemed' }
  ])

  // Load user data on component mount
  useEffect(() => {
    // In a real app, fetch user data from API
    const storedUser = localStorage.getItem('user')
    if (storedUser) {
      try {
        setUserData(JSON.parse(storedUser))
        setEditForm(JSON.parse(storedUser))
      } catch (error) {
        console.error('Error parsing user data:', error)
      }
    }
  }, [])

  // Handle edit form changes
  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (name.startsWith('address.')) {
      const field = name.split('.')[1]
      setEditForm(prev => ({
        ...prev,
        address: {
          ...prev.address,
          [field]: value
        }
      }))
    } else if (name.startsWith('preferences.')) {
      const field = name.split('.')[1]
      setEditForm(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [field]: type === 'checkbox' ? checked : value
        }
      }))
    } else if (name === 'teaType') {
      // Handle tea type selection
      const updatedTypes = editForm.preferences.teaType.includes(value)
        ? editForm.preferences.teaType.filter(type => type !== value)
        : [...editForm.preferences.teaType, value]
      
      setEditForm(prev => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          teaType: updatedTypes
        }
      }))
    } else {
      setEditForm(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  // Handle save profile
  const handleSaveProfile = () => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setUserData(editForm)
      setIsEditing(false)
      
      // Save to localStorage for demo
      localStorage.setItem('user', JSON.stringify(editForm))
      
      toast.success('Profile updated successfully!')
    }, 1000)
  }

  // Handle cancel edit
  const handleCancelEdit = () => {
    setEditForm(userData)
    setIsEditing(false)
  }

  // Handle remove from wishlist
  const handleRemoveFromWishlist = (id) => {
    setWishlist(prev => prev.filter(item => item.id !== id))
    toast.success('Removed from wishlist')
  }

  // Handle order tracking
  const handleTrackOrder = (orderId) => {
    toast.success(`Tracking order ${orderId}`)
    // In real app, navigate to order tracking page
  }

  // Handle reorder
  const handleReorder = (order) => {
    toast.success(`Adding ${order.items} items to cart`)
    // In real app, add items to cart
  }

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn')
    localStorage.removeItem('user')
    toast.success('Logged out successfully')
    navigate('/login')
  }

  // Handle delete account
  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      setIsLoading(true)
      
      setTimeout(() => {
        setIsLoading(false)
        localStorage.removeItem('isLoggedIn')
        localStorage.removeItem('user')
        toast.success('Account deleted successfully')
        navigate('/')
      }, 1500)
    }
  }

  // Tea type options
  const teaTypeOptions = [
    { id: 'black', name: 'Black Tea' },
    { id: 'green', name: 'Green Tea' },
    { id: 'oolong', name: 'Oolong Tea' },
    { id: 'white', name: 'White Tea' },
    { id: 'herbal', name: 'Herbal Tea' },
    { id: 'rooibos', name: 'Rooibos' },
    { id: 'matcha', name: 'Matcha' },
    { id: 'chai', name: 'Chai' }
  ]

  // Get status badge color
  const getStatusBadge = (status) => {
    switch(status) {
      case 'delivered': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
      case 'processing': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300'
      case 'shipped': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300'
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300'
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    }
  }

  // Calculate tier progress
  const tierProgress = (userData.account.pointsToNextTier / 1500) * 100

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-6 md:mb-0">
              <div className="relative">
                <div className="w-24 h-24 rounded-full bg-white/20 flex items-center justify-center text-3xl font-bold">
                  {userData.avatar ? (
                    <img src={userData.avatar} alt={userData.firstName} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span>{userData.firstName.charAt(0)}{userData.lastName.charAt(0)}</span>
                  )}
                </div>
                {isEditing && (
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-600 transition-colors">
                    <FaEdit className="w-5 h-5" />
                  </button>
                )}
              </div>
              <div className="ml-6">
                <h1 className="text-3xl font-bold">
                  {userData.firstName} {userData.lastName}
                </h1>
                <p className="text-green-100 opacity-90">Member since {new Date(userData.account.memberSince).getFullYear()}</p>
                <div className="flex items-center mt-2">
                  <FaCrown className="w-5 h-5 text-yellow-400 mr-2" />
                  <span className="font-bold">{userData.account.tier} Member</span>
                </div>
              </div>
            </div>
            
            {/* Loyalty Points */}
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
              <div className="text-4xl font-bold mb-2">{userData.account.loyaltyPoints}</div>
              <div className="text-green-100">Loyalty Points</div>
              <div className="text-sm mt-2 opacity-90">
                {userData.account.pointsToNextTier} points to {userData.account.nextTier} Tier
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Navigation */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-6">
              {/* Navigation Tabs */}
              <div className="p-1">
                {[
                  { id: 'overview', label: 'Overview', icon: FaUser },
                  { id: 'orders', label: 'My Orders', icon: FaShoppingBag },
                  { id: 'wishlist', label: 'Wishlist', icon: FaHeart },
                  { id: 'loyalty', label: 'Loyalty', icon: FaTrophy },
                  { id: 'preferences', label: 'Preferences', icon: FaLeaf },
                  { id: 'security', label: 'Security', icon: FaShieldAlt },
                  { id: 'notifications', label: 'Notifications', icon: FaBell },
                  { id: 'payment', label: 'Payment Methods', icon: FaCreditCard }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center px-4 py-3 text-left transition-colors ${
                      activeTab === tab.id
                        ? 'bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <tab.icon className="w-5 h-5 mr-3" />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                ))}
              </div>
              
              {/* Logout Button */}
              <div className="border-t border-gray-200 dark:border-gray-700 p-4">
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center justify-center px-4 py-3 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                >
                  <FaSignOutAlt className="w-5 h-5 mr-2" />
                  <span className="font-medium">Logout</span>
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Your Tea Journey</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Orders</span>
                  <span className="font-bold text-gray-900 dark:text-white">{orders.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Wishlist Items</span>
                  <span className="font-bold text-gray-900 dark:text-white">{wishlist.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Tea Types</span>
                  <span className="font-bold text-gray-900 dark:text-white">{userData.preferences.teaType.length}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Member Since</span>
                  <span className="font-bold text-gray-900 dark:text-white">{new Date(userData.account.memberSince).getFullYear()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Welcome Card */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                        Welcome back, {userData.firstName}! 👋
                      </h2>
                      <p className="text-gray-600 dark:text-gray-300">
                        Here's an overview of your tea journey with Kaisugu
                      </p>
                    </div>
                    <button
                      onClick={() => setIsEditing(true)}
                      className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaEdit className="w-4 h-4 mr-2" />
                      Edit Profile
                    </button>
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center justify-between">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center">
                        <FaHistory className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
                        Recent Orders
                      </h3>
                      <Link to="/orders" className="text-green-600 dark:text-green-400 hover:underline">
                        View All
                      </Link>
                    </div>
                  </div>
                  
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {orders.slice(0, 2).map(order => (
                      <div key={order.id} className="p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between">
                          <div>
                            <div className="flex items-center space-x-4">
                              <span className="font-bold text-gray-900 dark:text-white">{order.id}</span>
                              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(order.status)}`}>
                                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                              </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                              {new Date(order.date).toLocaleDateString()} • {order.items} item{order.items !== 1 ? 's' : ''}
                            </p>
                          </div>
                          
                          <div className="flex items-center space-x-4 mt-4 md:mt-0">
                            <div className="text-right">
                              <div className="font-bold text-gray-900 dark:text-white">${order.total.toFixed(2)}</div>
                              <button
                                onClick={() => handleTrackOrder(order.id)}
                                className="text-sm text-green-600 dark:text-green-400 hover:underline"
                              >
                                Track Order
                              </button>
                            </div>
                            <button
                              onClick={() => handleReorder(order)}
                              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                              Reorder
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Loyalty Progress */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FaTrophy className="w-5 h-5 mr-2 text-yellow-500" />
                    Loyalty Status
                  </h3>
                  
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-700 dark:text-gray-300">Progress to {userData.account.nextTier} Tier</span>
                        <span className="font-bold text-gray-900 dark:text-white">{tierProgress.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-yellow-400 to-yellow-600 h-3 rounded-full transition-all"
                          style={{ width: `${tierProgress}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mt-1">
                        <span>Gold</span>
                        <span>{userData.account.pointsToNextTier} points to go</span>
                        <span>Platinum</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-green-600 dark:text-green-400">{userData.account.loyaltyPoints}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Current Points</div>
                      </div>
                      <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{userData.account.tier}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Current Tier</div>
                      </div>
                      <div className="text-center p-4 bg-purple-50 dark:bg-purple-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">5%</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Member Discount</div>
                      </div>
                      <div className="text-center p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                        <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">Free</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">Shipping</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tea Preferences */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FaLeaf className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
                    Your Tea Preferences
                  </h3>
                  
                  <div className="flex flex-wrap gap-2">
                    {userData.preferences.teaType.map(typeId => {
                      const tea = teaTypeOptions.find(t => t.id === typeId)
                      return tea ? (
                        <span key={typeId} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm">
                          {tea.name}
                        </span>
                      ) : null
                    })}
                    {userData.preferences.teaType.length === 0 && (
                      <p className="text-gray-600 dark:text-gray-400">No preferences set yet</p>
                    )}
                  </div>
                  
                  <div className="mt-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Brewing Strength: <span className="font-medium text-gray-900 dark:text-white">{userData.preferences.brewingStrength}</span>
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaShoppingBag className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                    Order History
                  </h3>
                </div>
                
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {orders.map(order => (
                    <div key={order.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-4 mb-2">
                            <span className="font-bold text-gray-900 dark:text-white">{order.id}</span>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusBadge(order.status)}`}>
                              {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                            </span>
                          </div>
                          
                          <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                            Ordered on {new Date(order.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                          
                          <div className="space-y-2">
                            {order.itemsDetails.map((item, index) => (
                              <div key={index} className="flex items-center text-sm">
                                <span className="text-gray-900 dark:text-white">{item.quantity} × {item.name}</span>
                                <span className="mx-2">•</span>
                                <span className="text-gray-600 dark:text-gray-400">${item.price.toFixed(2)} each</span>
                              </div>
                            ))}
                          </div>
                        </div>
                        
                        <div className="mt-4 lg:mt-0 lg:ml-6">
                          <div className="text-right mb-4">
                            <div className="text-2xl font-bold text-gray-900 dark:text-white">${order.total.toFixed(2)}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {order.items} item{order.items !== 1 ? 's' : ''}
                            </div>
                          </div>
                          
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleTrackOrder(order.id)}
                              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                              Track Order
                            </button>
                            <button
                              onClick={() => handleReorder(order)}
                              className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                              Reorder
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                {orders.length === 0 && (
                  <div className="p-12 text-center">
                    <FaBoxOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No Orders Yet</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Start your tea journey with our premium collection</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaLeaf className="w-5 h-5 mr-2" />
                      Explore Tea Shop
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaHeart className="w-6 h-6 mr-3 text-red-500" />
                    My Wishlist
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    {wishlist.length} item{wishlist.length !== 1 ? 's' : ''} saved for later
                  </p>
                </div>
                
                {wishlist.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
                    {wishlist.map(item => (
                      <div key={item.id} className="group relative bg-gray-50 dark:bg-gray-900 rounded-xl overflow-hidden">
                        <button
                          onClick={() => handleRemoveFromWishlist(item.id)}
                          className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 dark:bg-gray-800/80 rounded-full flex items-center justify-center text-red-500 hover:bg-white dark:hover:bg-gray-800 transition-colors"
                        >
                          <FaTrash className="w-4 h-4" />
                        </button>
                        
                        <div className="relative h-48 overflow-hidden">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        
                        <div className="p-4">
                          <h4 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                            {item.name}
                          </h4>
                          <div className="flex items-center justify-between">
                            <span className="text-xl font-bold text-green-600 dark:text-green-400">
                              ${item.price.toFixed(2)}
                            </span>
                            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm">
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-12 text-center">
                    <FaHeart className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Your Wishlist is Empty</h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-6">Save your favorite teas here for easy access</p>
                    <Link
                      to="/shop"
                      className="inline-flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaLeaf className="w-5 h-5 mr-2" />
                      Browse Tea Collection
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Loyalty Tab */}
            {activeTab === 'loyalty' && (
              <div className="space-y-6">
                {/* Loyalty Card */}
                <div className="bg-gradient-to-r from-amber-500 to-yellow-600 rounded-2xl p-8 text-white">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <div className="flex items-center mb-2">
                        <FaCrown className="w-8 h-8 mr-3" />
                        <h3 className="text-2xl font-bold">{userData.account.tier} Member</h3>
                      </div>
                      <p className="text-amber-100">Since {new Date(userData.account.memberSince).getFullYear()}</p>
                    </div>
                    <div className="text-right">
                      <div className="text-5xl font-bold">{userData.account.loyaltyPoints}</div>
                      <div className="text-amber-100">Loyalty Points</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span>Progress to {userData.account.nextTier} Tier</span>
                      <span className="font-bold">{tierProgress.toFixed(1)}%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-3">
                      <div 
                        className="bg-white h-3 rounded-full"
                        style={{ width: `${tierProgress}%` }}
                      ></div>
                    </div>
                    <div className="flex justify-between text-sm text-amber-100 mt-1">
                      <span>Gold</span>
                      <span>{userData.account.pointsToNextTier} points needed</span>
                      <span>Platinum</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-3 bg-white/20 rounded-lg">
                      <div className="font-bold">Free</div>
                      <div className="text-sm">Shipping</div>
                    </div>
                    <div className="text-center p-3 bg-white/20 rounded-lg">
                      <div className="font-bold">5%</div>
                      <div className="text-sm">Discount</div>
                    </div>
                    <div className="text-center p-3 bg-white/20 rounded-lg">
                      <div className="font-bold">Early</div>
                      <div className="text-sm">Access</div>
                    </div>
                    <div className="text-center p-3 bg-white/20 rounded-lg">
                      <div className="font-bold">Birthday</div>
                      <div className="text-sm">Gift</div>
                    </div>
                  </div>
                </div>

                {/* Points History */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Points History</h3>
                  </div>
                  
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {loyaltyHistory.map((history, index) => (
                      <div key={index} className="p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-gray-900 dark:text-white">{history.action}</div>
                            <div className="text-sm text-gray-600 dark:text-gray-400">
                              {new Date(history.date).toLocaleDateString()}
                            </div>
                          </div>
                          <div className={`font-bold ${
                            history.type === 'earned' || history.type === 'bonus'
                              ? 'text-green-600 dark:text-green-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}>
                            {history.type === 'earned' || history.type === 'bonus' ? '+' : ''}{history.points} points
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Edit Profile Tab */}
            {(activeTab === 'preferences' || isEditing) && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                      <FaUser className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                      {isEditing ? 'Edit Profile' : 'Account Settings'}
                    </h3>
                    {!isEditing && (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        <FaEdit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="p-6">
                  {isEditing ? (
                    <div className="space-y-8">
                      {/* Personal Information */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Personal Information</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              First Name *
                            </label>
                            <input
                              type="text"
                              name="firstName"
                              value={editForm.firstName}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Last Name *
                            </label>
                            <input
                              type="text"
                              name="lastName"
                              value={editForm.lastName}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Email Address *
                            </label>
                            <div className="relative">
                              <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="email"
                                name="email"
                                value={editForm.email}
                                onChange={handleEditChange}
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Phone Number
                            </label>
                            <div className="relative">
                              <FaPhone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                              <input
                                type="tel"
                                name="phone"
                                value={editForm.phone}
                                onChange={handleEditChange}
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                      
                      {/* Address */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                          <FaMapMarkerAlt className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
                          Shipping Address
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Street Address
                            </label>
                            <input
                              type="text"
                              name="address.street"
                              value={editForm.address.street}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              City
                            </label>
                            <input
                              type="text"
                              name="address.city"
                              value={editForm.address.city}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              State/Province
                            </label>
                            <input
                              type="text"
                              name="address.state"
                              value={editForm.address.state}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              ZIP/Postal Code
                            </label>
                            <input
                              type="text"
                              name="address.zipCode"
                              value={editForm.address.zipCode}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                              Country
                            </label>
                            <select
                              name="address.country"
                              value={editForm.address.country}
                              onChange={handleEditChange}
                              className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            >
                              <option value="Kenya">Kenya</option>
                              <option value="United States">United States</option>
                              <option value="United Kingdom">United Kingdom</option>
                              <option value="Canada">Canada</option>
                            </select>
                          </div>
                        </div>
                      </div>
                      
                      {/* Tea Preferences */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Tea Preferences</h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
                          {teaTypeOptions.map(tea => (
                            <label
                              key={tea.id}
                              className={`flex flex-col items-center justify-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                                editForm.preferences.teaType.includes(tea.id)
                                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                                  : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                              }`}
                            >
                              <input
                                type="checkbox"
                                name="teaType"
                                value={tea.id}
                                checked={editForm.preferences.teaType.includes(tea.id)}
                                onChange={handleEditChange}
                                className="hidden"
                              />
                              <span className="text-sm text-center">{tea.name}</span>
                            </label>
                          ))}
                        </div>
                        
                        <div className="mb-4">
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Preferred Brewing Strength
                          </label>
                          <select
                            name="preferences.brewingStrength"
                            value={editForm.preferences.brewingStrength}
                            onChange={handleEditChange}
                            className="w-full px-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                          >
                            <option value="light">Light</option>
                            <option value="medium">Medium</option>
                            <option value="strong">Strong</option>
                            <option value="extra-strong">Extra Strong</option>
                          </select>
                        </div>
                      </div>
                      
                      {/* Action Buttons */}
                      <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={handleCancelEdit}
                          className="px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                          <FaTimes className="w-4 h-4 inline mr-2" />
                          Cancel
                        </button>
                        <button
                          onClick={handleSaveProfile}
                          disabled={isLoading}
                          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                        >
                          {isLoading ? (
                            <div className="flex items-center">
                              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                              Saving...
                            </div>
                          ) : (
                            <>
                              <FaSave className="w-4 h-4 inline mr-2" />
                              Save Changes
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-8">
                      {/* Display current preferences */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Tea Preferences</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                          {userData.preferences.teaType.map(typeId => {
                            const tea = teaTypeOptions.find(t => t.id === typeId)
                            return tea ? (
                              <span key={typeId} className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 rounded-full text-sm">
                                {tea.name}
                              </span>
                            ) : null
                          })}
                        </div>
                        <p className="text-gray-600 dark:text-gray-400">
                          Brewing Strength: <span className="font-medium text-gray-900 dark:text-white">{userData.preferences.brewingStrength}</span>
                        </p>
                      </div>
                      
                      {/* Communication Preferences */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Communication Preferences</h4>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <span className="text-gray-700 dark:text-gray-300">Email Newsletter</span>
                            <span className={`font-medium ${userData.preferences.newsletter ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                              {userData.preferences.newsletter ? 'Subscribed' : 'Not Subscribed'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <span className="text-gray-700 dark:text-gray-300">Special Offers</span>
                            <span className={`font-medium ${userData.preferences.receiveEmails ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                              {userData.preferences.receiveEmails ? 'Enabled' : 'Disabled'}
                            </span>
                          </div>
                          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                            <span className="text-gray-700 dark:text-gray-300">SMS Updates</span>
                            <span className={`font-medium ${userData.preferences.receiveSMS ? 'text-green-600 dark:text-green-400' : 'text-gray-500'}`}>
                              {userData.preferences.receiveSMS ? 'Enabled' : 'Disabled'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Security Tab */}
            {activeTab === 'security' && (
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                    <FaShieldAlt className="w-6 h-6 mr-3 text-green-600 dark:text-green-400" />
                    Account Security
                  </h3>
                </div>
                
                <div className="p-6 space-y-6">
                  {/* Password Change */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Change Password</h4>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Current Password
                        </label>
                        <div className="relative">
                          <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <input
                            type="password"
                            className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                            placeholder="Enter current password"
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            New Password
                          </label>
                          <div className="relative">
                            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="password"
                              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              placeholder="Enter new password"
                            />
                          </div>
                        </div>
                        
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Confirm New Password
                          </label>
                          <div className="relative">
                            <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                            <input
                              type="password"
                              className="w-full pl-12 pr-4 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                              placeholder="Confirm new password"
                            />
                          </div>
                        </div>
                      </div>
                      
                      <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                        Update Password
                      </button>
                    </div>
                  </div>
                  
                  {/* Two-Factor Authentication */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-900 rounded-xl">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h4 className="text-lg font-bold text-gray-900 dark:text-white">Two-Factor Authentication</h4>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <div className="w-12 h-6 bg-gray-300 dark:bg-gray-700 rounded-full relative">
                        <div className="w-6 h-6 bg-white rounded-full absolute left-0 top-0 shadow-md"></div>
                      </div>
                    </div>
                    <button className="px-4 py-2 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      Set Up 2FA
                    </button>
                  </div>
                  
                  {/* Account Deletion */}
                  <div className="p-6 bg-red-50 dark:bg-red-900/20 rounded-xl">
                    <h4 className="text-lg font-bold text-red-800 dark:text-red-300 mb-2">Danger Zone</h4>
                    <p className="text-red-700 dark:text-red-400 mb-4">
                      Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <button
                      onClick={handleDeleteAccount}
                      disabled={isLoading}
                      className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                    >
                      {isLoading ? 'Deleting...' : 'Delete Account'}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile