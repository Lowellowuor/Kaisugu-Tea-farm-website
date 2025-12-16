import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { 
  FaStar, 
  FaRegStar, 
  FaLeaf, 
  FaTruck, 
  FaShieldAlt, 
  FaRecycle,
  FaHeart,
  FaChevronLeft,
  FaShoppingCart,
  FaClock,
  FaFire,
  FaChevronDown,
  FaChevronUp,
  FaSpinner,
  FaExclamationTriangle
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  
  // State management
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [quantity, setQuantity] = useState(1)
  const [selectedSize, setSelectedSize] = useState('250g')
  const [selectedType, setSelectedType] = useState('loose-leaf')
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [activeTab, setActiveTab] = useState('description')
  const [showFullDescription, setShowFullDescription] = useState(false)

  // Mock product data - Instead of API call
  const mockProduct = {
    id: id || 1,
    name: 'Premium Kericho Gold',
    subtitle: 'Single Estate Black Tea',
    price: 24.99,
    originalPrice: 29.99,
    rating: 4.8,
    reviewCount: 342,
    inStock: true,
    stockCount: 15,
    isFeatured: true,
    isBestSeller: true,
    discount: 17,
    tags: ['Organic', 'Single Estate', 'Award Winning'],
    
    images: [
      'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1511377107391-116a9d5e5989?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1558160074-4d7d8bdf4256?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
    ],
    
    sizes: [
      { value: '50g', price: 9.99 },
      { value: '100g', price: 16.99 },
      { value: '250g', price: 24.99, popular: true },
      { value: '500g', price: 42.99 },
      { value: '1kg', price: 78.99, bestValue: true },
    ],
    
    types: [
      { value: 'tea-bags', label: 'Tea Bags (20 count)' },
      { value: 'loose-leaf', label: 'Loose Leaf', popular: true },
      { value: 'powder', label: 'Matcha Style Powder' },
    ],
    
    description: `
      Sourced exclusively from our family-owned estate in the highlands of Kericho, 
      this premium black tea offers a rich, full-bodied flavor with subtle notes of 
      malt and honey. Hand-plucked during the second flush season, each leaf is 
      carefully withered, rolled, oxidized, and dried to perfection.
      
      Grown at an altitude of 7,000 feet, the unique terroir imparts a distinctive 
      character that tea connoisseurs cherish. Our sustainable farming practices 
      ensure that every cup supports both environmental conservation and local 
      community development.
      
      Perfect for morning rituals or afternoon breaks, this tea pairs wonderfully 
      with milk and sugar or can be enjoyed plain to appreciate its complex flavor 
      profile. Each batch is hand-inspected for quality assurance.
    `,
    
    features: [
      'Single Origin - Kericho Estate',
      '100% Organic Certified',
      'Hand-Plucked Leaves',
      'Rainforest Alliance Certified',
      'Direct Trade & Fair Compensation',
      'Biodegradable Packaging',
    ],
    
    brewing: {
      temperature: '95-100°C',
      time: '3-5 minutes',
      servings: 'Approx. 40 cups per 100g',
      tips: 'Pre-warm your teapot for optimal flavor extraction'
    },
    
    reviews: [
      { id: 1, user: 'Sarah M.', rating: 5, date: '2 weeks ago', comment: 'Absolutely divine! The aroma alone is worth it.', verified: true },
      { id: 2, user: 'James K.', rating: 4, date: '1 month ago', comment: 'Excellent quality tea. Will definitely reorder.', verified: true },
      { id: 3, user: 'Emily R.', rating: 5, date: '3 months ago', comment: 'My daily morning ritual. Simply the best Kenyan tea.', verified: true },
    ],
    
    relatedProducts: [
      { id: 2, name: 'Kericho Green Tea', price: 22.99, image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
      { id: 3, name: 'Purple Tea Blend', price: 28.99, image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
      { id: 4, name: 'Chai Spice Mix', price: 19.99, image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80' },
    ]
  }

  // Simulate loading product data
  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true)
        setError(null)
        
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 500))
        
        // In a real app, you would fetch from API here:
        // const response = await fetch(`/api/products/${id}`)
        // if (!response.ok) throw new Error('Product not found')
        // const data = await response.json()
        
        // For now, use mock data
        // setProduct(data)
        
      } catch (err) {
        setError(err.message || 'Failed to load product')
        toast.error('Failed to load product details')
      } finally {
        setLoading(false)
      }
    }

    loadProduct()
  }, [id])

  // Calculate selected price
  const selectedSizeData = mockProduct.sizes.find(size => size.value === selectedSize)
  const price = selectedSizeData ? selectedSizeData.price : mockProduct.price

  // Handle add to cart
  const handleAddToCart = () => {
    const item = {
      id: mockProduct.id,
      name: mockProduct.name,
      price: price,
      quantity: quantity,
      size: selectedSize,
      type: selectedType,
      image: mockProduct.images[0]
    }
    
    // Get existing cart from localStorage or initialize empty array
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]')
    
    // Check if item already exists in cart
    const existingItemIndex = existingCart.findIndex(
      cartItem => cartItem.id === item.id && cartItem.size === item.size && cartItem.type === item.type
    )
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      existingCart[existingItemIndex].quantity += item.quantity
    } else {
      // Add new item
      existingCart.push(item)
    }
    
    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart))
    
    toast.success(`Added ${quantity} x ${mockProduct.name} to cart!`)
  }

  // Handle wishlist toggle
  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted)
    
    // Get existing wishlist from localStorage or initialize empty array
    const existingWishlist = JSON.parse(localStorage.getItem('wishlist') || '[]')
    
    if (!isWishlisted) {
      // Add to wishlist
      const wishlistItem = {
        id: mockProduct.id,
        name: mockProduct.name,
        price: price,
        image: mockProduct.images[0],
        size: selectedSize,
        type: selectedType
      }
      existingWishlist.push(wishlistItem)
      localStorage.setItem('wishlist', JSON.stringify(existingWishlist))
      toast.success('Added to wishlist!')
    } else {
      // Remove from wishlist
      const updatedWishlist = existingWishlist.filter(item => item.id !== mockProduct.id)
      localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
      toast.success('Removed from wishlist!')
    }
  }

  // Handle buy now
  const handleBuyNow = () => {
    handleAddToCart()
    navigate('/cart')
  }

  // Render stars
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      i < Math.floor(rating) ? 
        <FaStar key={i} className="w-4 h-4 text-yellow-400 fill-current" /> : 
        <FaRegStar key={i} className="w-4 h-4 text-yellow-400 fill-current" />
    ))
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <FaSpinner className="w-16 h-16 text-green-600 dark:text-green-400 animate-spin mx-auto" />
            <div className="absolute inset-0 flex items-center justify-center">
              <FaLeaf className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading product details...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <FaExclamationTriangle className="w-10 h-10 text-red-600 dark:text-red-400" />
          </div>
          
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
            Product Not Found
          </h1>
          
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            We couldn't find the product you're looking for. It might have been removed or the URL might be incorrect.
          </p>
          
          <div className="space-y-3">
            <Link
              to="/shop"
              className="block w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Browse Products
            </Link>
            
            <button
              onClick={() => window.location.reload()}
              className="block w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Home
            </Link>
            <span className="text-gray-400">/</span>
            <Link to="/shop" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Shop
            </Link>
            <span className="text-gray-400">/</span>
            <Link to="/shop/black-tea" className="text-gray-600 dark:text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
              Black Tea
            </Link>
            <span className="text-gray-400">/</span>
            <span className="text-green-600 dark:text-green-400 font-medium">{mockProduct.name}</span>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Images */}
          <div>
            {/* Main Image */}
            <div className="relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg mb-4">
              <img 
                src={mockProduct.images[0]} 
                alt={mockProduct.name}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src = 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80'
                }}
              />
              {/* Badges */}
              {mockProduct.discount && (
                <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 rounded-full font-bold text-sm">
                  -{mockProduct.discount}%
                </div>
              )}
              {mockProduct.isBestSeller && (
                <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full font-bold text-sm">
                  <FaFire className="inline w-3 h-3 mr-1" />
                  Best Seller
                </div>
              )}
            </div>
            
            {/* Thumbnail Images */}
            <div className="grid grid-cols-4 gap-2">
              {mockProduct.images.map((img, index) => (
                <button
                  key={index}
                  className={`bg-white dark:bg-gray-800 rounded-lg overflow-hidden border-2 ${
                    index === 0 ? 'border-green-500' : 'border-transparent'
                  } hover:border-green-400 transition-all`}
                >
                  <img 
                    src={img} 
                    alt={`${mockProduct.name} view ${index + 1}`} 
                    className="w-full h-20 object-cover"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  {mockProduct.tags.map(tag => (
                    <span key={tag} className="bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 text-xs px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  {mockProduct.name}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 text-lg mb-4">{mockProduct.subtitle}</p>
              </div>
              <button
                onClick={toggleWishlist}
                className={`p-3 rounded-full transition-all ${
                  isWishlisted 
                    ? 'bg-red-50 dark:bg-red-900/20 text-red-600' 
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-red-500'
                }`}
                aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              >
                <FaHeart className={`w-6 h-6 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="flex items-center">
                {renderStars(mockProduct.rating)}
                <span className="ml-2 text-gray-900 dark:text-white font-bold">{mockProduct.rating}</span>
              </div>
              <span className="text-gray-500">•</span>
              <span className="text-gray-600 dark:text-gray-400">{mockProduct.reviewCount} reviews</span>
              <span className="text-gray-500">•</span>
              <span className="text-green-600 dark:text-green-400 font-medium">
                {mockProduct.inStock ? 'In Stock' : 'Out of Stock'}
              </span>
            </div>

            {/* Price */}
            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-2">
                <span className="text-4xl font-bold text-gray-900 dark:text-white">
                  ${price.toFixed(2)}
                </span>
                {mockProduct.originalPrice && (
                  <>
                    <span className="text-2xl text-gray-400 line-through">
                      ${mockProduct.originalPrice.toFixed(2)}
                    </span>
                    <span className="bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-300 font-bold px-2 py-1 rounded">
                      Save ${(mockProduct.originalPrice - price).toFixed(2)}
                    </span>
                  </>
                )}
              </div>
              <p className="text-gray-600 dark:text-gray-400">
                Price includes all taxes • Free shipping on orders over $50
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                Select Size <span className="text-sm text-gray-500">(Weight)</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                {mockProduct.sizes.map(size => (
                  <button
                    key={size.value}
                    onClick={() => setSelectedSize(size.value)}
                    className={`relative p-4 rounded-xl border-2 transition-all ${
                      selectedSize === size.value
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                    }`}
                  >
                    <div className="text-center">
                      <div className="font-bold text-gray-900 dark:text-white">{size.value}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-400">
                        ${size.price.toFixed(2)}
                      </div>
                      {size.popular && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-green-500 text-white text-xs px-2 py-0.5 rounded">
                          Popular
                        </div>
                      )}
                      {size.bestValue && (
                        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs px-2 py-0.5 rounded">
                          Best Value
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Type Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Format</h3>
              <div className="grid grid-cols-3 gap-3">
                {mockProduct.types.map(type => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedType(type.value)}
                    className={`p-3 rounded-lg border-2 text-center transition-all ${
                      selectedType === type.value
                        ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                        : 'border-gray-300 dark:border-gray-700 hover:border-green-400'
                    }`}
                  >
                    <div className="font-medium text-gray-900 dark:text-white">{type.label}</div>
                    {type.popular && (
                      <div className="text-xs text-green-600 dark:text-green-400 mt-1">Most Popular</div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row gap-4">
                {/* Quantity Selector */}
                <div className="flex items-center bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg p-2">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-green-600"
                    disabled={quantity <= 1}
                  >
                    <span className="text-xl">-</span>
                  </button>
                  <input
                    type="number"
                    min="1"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center bg-transparent text-gray-900 dark:text-white text-lg font-bold"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-green-600"
                    disabled={quantity >= mockProduct.stockCount}
                  >
                    <span className="text-xl">+</span>
                  </button>
                </div>

                {/* Action Buttons */}
                <button
                  onClick={handleAddToCart}
                  disabled={!mockProduct.inStock}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-green-600 to-green-700 text-white px-8 py-4 rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <FaShoppingCart className="w-5 h-5" />
                  <span className="font-bold">
                    {mockProduct.inStock ? 'Add to Cart' : 'Out of Stock'}
                  </span>
                </button>

                <button
                  onClick={handleBuyNow}
                  disabled={!mockProduct.inStock}
                  className="flex-1 flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 text-white px-8 py-4 rounded-lg hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="font-bold">Buy Now</span>
                </button>
              </div>
              
              {/* Stock Info */}
              {mockProduct.stockCount && mockProduct.stockCount < 20 && mockProduct.inStock && (
                <div className="mt-4 flex items-center text-sm text-amber-600 dark:text-amber-400">
                  <FaClock className="w-4 h-4 mr-2" />
                  Only {mockProduct.stockCount} items left in stock!
                </div>
              )}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="flex items-center space-x-2 text-sm">
                <FaTruck className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span>Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <FaShieldAlt className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <FaRecycle className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span>Eco-Friendly</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <FaLeaf className="w-5 h-5 text-green-600 dark:text-green-400" />
                <span>Organic Certified</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <div className="mt-12 bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
          {/* Tab Headers */}
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex overflow-x-auto">
              {['description', 'features', 'brewing', 'reviews'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 min-w-max px-6 py-4 font-medium transition-colors ${
                    activeTab === tab
                      ? 'text-green-600 dark:text-green-400 border-b-2 border-green-500'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {activeTab === 'description' && (
              <div>
                <div className={`${!showFullDescription ? 'max-h-48 overflow-hidden' : ''}`}>
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                    {mockProduct.description}
                  </p>
                </div>
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="mt-4 flex items-center text-green-600 dark:text-green-400 font-medium"
                >
                  {showFullDescription ? 'Show Less' : 'Read More'}
                  {showFullDescription ? (
                    <FaChevronUp className="w-4 h-4 ml-1" />
                  ) : (
                    <FaChevronDown className="w-4 h-4 ml-1" />
                  )}
                </button>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockProduct.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'brewing' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">Brewing Guide</h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Water Temperature</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{mockProduct.brewing.temperature}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Steeping Time</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{mockProduct.brewing.time}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Servings</p>
                      <p className="text-lg font-bold text-gray-900 dark:text-white">{mockProduct.brewing.servings}</p>
                    </div>
                  </div>
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">Pro Tips</h4>
                  <p className="text-gray-700 dark:text-gray-300">
                    {mockProduct.brewing.tips} • Use filtered water for best results • 
                    Store in an airtight container away from light and moisture
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">Customer Reviews</h4>
                    <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                      Write a Review
                    </button>
                  </div>
                  
                  <div className="space-y-6">
                    {mockProduct.reviews.map(review => (
                      <div key={review.id} className="border-b border-gray-200 dark:border-gray-700 pb-6">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className="font-bold text-gray-900 dark:text-white">{review.user}</span>
                              {review.verified && (
                                <span className="bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 text-xs px-2 py-0.5 rounded">
                                  Verified Purchase
                                </span>
                              )}
                            </div>
                            <div className="flex items-center space-x-2 mt-1">
                              {renderStars(review.rating)}
                              <span className="text-gray-500 text-sm">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">You May Also Like</h2>
            <Link to="/shop" className="text-green-600 dark:text-green-400 hover:underline flex items-center">
              View All <FaChevronLeft className="w-4 h-4 ml-1 transform rotate-180" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockProduct.relatedProducts.map(related => (
              <Link 
                key={related.id} 
                to={`/product/${related.id}`}
                className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all"
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={related.image} 
                    alt={related.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.onerror = null
                      e.target.src = 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {related.name}
                  </h3>
                  <p className="text-green-600 dark:text-green-400 font-bold text-lg">
                    ${related.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail