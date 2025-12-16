import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  FaShoppingCart, 
  FaTrash, 
  FaPlus, 
  FaMinus, 
  FaArrowLeft,
  FaLeaf,
  FaTruck,
  FaShieldAlt,
  FaTag,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaCcApplePay
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Cart = () => {
  const navigate = useNavigate()
  
  // Mock cart data - In a real app, this would come from a cart context/state
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Premium Kericho Gold',
      variant: '250g • Loose Leaf',
      price: 24.99,
      quantity: 2,
      image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
      inStock: true,
      maxQuantity: 10
    },
    {
      id: 2,
      name: 'Kericho Green Tea',
      variant: '100g • Tea Bags',
      price: 16.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
      inStock: true,
      maxQuantity: 10
    },
    {
      id: 3,
      name: 'Purple Tea Blend',
      variant: '500g • Loose Leaf',
      price: 42.99,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
      inStock: true,
      maxQuantity: 10
    }
  ])

  // Promo codes
  const [promoCode, setPromoCode] = useState('')
  const [appliedPromo, setAppliedPromo] = useState(null)
  const availablePromoCodes = [
    { code: 'TEA15', discount: 15, type: 'percent', minPurchase: 50 },
    { code: 'WELCOME10', discount: 10, type: 'percent', minPurchase: 30 },
    { code: 'FREESHIP', discount: 4.99, type: 'fixed', minPurchase: 40 }
  ]

  // Calculate cart totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const shipping = subtotal >= 50 ? 0 : 4.99
  const tax = subtotal * 0.08 // 8% tax
  
  // Apply promo discount
  let discount = 0
  if (appliedPromo) {
    if (appliedPromo.type === 'percent') {
      discount = subtotal * (appliedPromo.discount / 100)
    } else {
      discount = appliedPromo.discount
    }
  }
  
  const total = subtotal + shipping + tax - discount

  // Handle quantity change
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) {
      removeItem(id)
      return
    }
    
    setCartItems(prevItems => 
      prevItems.map(item => 
        item.id === id 
          ? { ...item, quantity: Math.min(newQuantity, item.maxQuantity) }
          : item
      )
    )
    toast.success('Quantity updated!')
  }

  // Remove item from cart
  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id))
    toast.error('Item removed from cart')
  }

  // Apply promo code
  const applyPromoCode = () => {
    if (!promoCode.trim()) {
      toast.error('Please enter a promo code')
      return
    }

    const promo = availablePromoCodes.find(
      p => p.code.toLowerCase() === promoCode.trim().toLowerCase()
    )

    if (!promo) {
      toast.error('Invalid promo code')
      return
    }

    if (subtotal < promo.minPurchase) {
      toast.error(`Minimum purchase of $${promo.minPurchase} required`)
      return
    }

    setAppliedPromo(promo)
    setPromoCode('')
    toast.success(`Promo code applied! ${promo.discount}${promo.type === 'percent' ? '%' : '$'} off`)
  }

  // Remove promo code
  const removePromoCode = () => {
    setAppliedPromo(null)
    toast.success('Promo code removed')
  }

  // Handle checkout
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error('Your cart is empty')
      return
    }
    navigate('/checkout')
  }

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center">
            <div className="relative mb-8">
              <FaShoppingCart className="w-32 h-32 mx-auto text-gray-300 dark:text-gray-700" />
              <div className="absolute inset-0 flex items-center justify-center">
                <FaLeaf className="w-16 h-16 text-green-600 dark:text-green-400" />
              </div>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Your Cart is Empty
            </h1>
            
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Looks like you haven't added any tea to your cart yet. 
              Start exploring our premium collection!
            </p>
            
            <div className="space-y-4">
              <Link
                to="/shop"
                className="inline-flex items-center justify-center w-full px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
              >
                <FaShoppingCart className="w-5 h-5 mr-2" />
                Start Shopping
              </Link>
              
              <Link
                to="/"
                className="inline-flex items-center justify-center w-full px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
              >
                <FaArrowLeft className="w-5 h-5 mr-2" />
                Return to Home
              </Link>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                Popular Categories
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {['Black Tea', 'Green Tea', 'Herbal Tea', 'Gift Sets', 'Accessories'].map(category => (
                  <Link
                    key={category}
                    to={`/shop/${category.toLowerCase().replace(' ', '-')}`}
                    className="px-4 py-2 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-full hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                  >
                    {category}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Shopping Cart
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {cartItems.length} item{cartItems.length !== 1 ? 's' : ''} in your cart
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            {/* Cart Items List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-6">
              {cartItems.map((item) => (
                <div key={item.id} className="border-b border-gray-200 dark:border-gray-700 last:border-0">
                  <div className="p-6">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img 
                          src={item.image} 
                          alt={item.name}
                          className="w-24 h-24 rounded-lg object-cover"
                        />
                      </div>

                      {/* Product Info */}
                      <div className="flex-grow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-bold text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors">
                              <Link to={`/product/${item.id}`}>
                                {item.name}
                              </Link>
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                              {item.variant}
                            </p>
                            <div className="flex items-center mt-2">
                              {item.inStock ? (
                                <span className="inline-flex items-center text-sm text-green-600 dark:text-green-400">
                                  <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                  In Stock
                                </span>
                              ) : (
                                <span className="text-sm text-red-600 dark:text-red-400">
                                  Out of Stock
                                </span>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-xl font-bold text-gray-900 dark:text-white">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-gray-500 dark:text-gray-400 text-sm">
                              ${item.price.toFixed(2)} each
                            </p>
                          </div>
                        </div>

                        {/* Quantity Controls */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center bg-gray-100 dark:bg-gray-900 rounded-lg">
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                                disabled={item.quantity <= 1}
                              >
                                <FaMinus className="w-3 h-3" />
                              </button>
                              
                              <span className="w-12 text-center font-bold text-gray-900 dark:text-white">
                                {item.quantity}
                              </span>
                              
                              <button
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="w-10 h-10 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-green-600 transition-colors"
                                disabled={item.quantity >= item.maxQuantity}
                              >
                                <FaPlus className="w-3 h-3" />
                              </button>
                            </div>
                            
                            <button
                              onClick={() => removeItem(item.id)}
                              className="flex items-center text-red-600 hover:text-red-700 transition-colors"
                            >
                              <FaTrash className="w-4 h-4 mr-1" />
                              <span className="text-sm">Remove</span>
                            </button>
                          </div>

                          <div className="text-right">
                            {item.quantity > 1 && (
                              <p className="text-sm text-gray-500 dark:text-gray-400">
                                ${item.price.toFixed(2)} × {item.quantity}
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Continue Shopping */}
            <div className="flex items-center justify-between">
              <Link
                to="/shop"
                className="inline-flex items-center text-green-600 dark:text-green-400 hover:underline"
              >
                <FaArrowLeft className="w-4 h-4 mr-2" />
                Continue Shopping
              </Link>
              
              <button
                onClick={() => {
                  setCartItems([])
                  toast.success('Cart cleared!')
                }}
                className="px-4 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              {/* Summary Card */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden mb-6">
                <div className="p-6">
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
                    Order Summary
                  </h2>

                  {/* Pricing Breakdown */}
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${subtotal.toFixed(2)}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                      <span className={`font-medium ${shipping === 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                        {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Tax</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        ${tax.toFixed(2)}
                      </span>
                    </div>
                    
                    {appliedPromo && (
                      <div className="flex justify-between">
                        <span className="text-green-600 dark:text-green-400">
                          Discount ({appliedPromo.code})
                        </span>
                        <span className="font-medium text-green-600 dark:text-green-400">
                          -${discount.toFixed(2)}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Total */}
                  <div className="border-t border-gray-200 dark:border-gray-700 pt-6 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white">
                          ${total.toFixed(2)}
                        </div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          {shipping === 0 ? 'Free shipping applied' : `$${shipping.toFixed(2)} shipping`}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-gradient-to-r from-green-600 to-green-700 text-white font-bold rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl mb-4"
                  >
                    Proceed to Checkout
                  </button>

                  {/* Payment Methods */}
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
                      We accept:
                    </p>
                    <div className="flex justify-center space-x-3">
                      <FaCcVisa className="w-8 h-8 text-gray-400" />
                      <FaCcMastercard className="w-8 h-8 text-gray-400" />
                      <FaCcPaypal className="w-8 h-8 text-gray-400" />
                      <FaCcApplePay className="w-8 h-8 text-gray-400" />
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="border-t border-gray-200 dark:border-gray-700 p-6 bg-gray-50 dark:bg-gray-900/50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <FaTruck className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Free Shipping</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <FaShieldAlt className="w-5 h-5 text-green-600 dark:text-green-400" />
                      <span className="text-sm">Secure Checkout</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Promo Code */}
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                    <FaTag className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" />
                    Promo Code
                  </h3>
                  
                  {appliedPromo ? (
                    <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 mb-4">
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium text-green-800 dark:text-green-300">
                            {appliedPromo.code} Applied
                          </p>
                          <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                            {appliedPromo.discount}{appliedPromo.type === 'percent' ? '%' : '$'} discount
                          </p>
                        </div>
                        <button
                          onClick={removePromoCode}
                          className="text-red-600 hover:text-red-700 text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2 mb-4">
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Enter promo code"
                        className="flex-grow px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                      />
                      <button
                        onClick={applyPromoCode}
                        className="px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  )}

                  {/* Available Promo Codes */}
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      Available codes:
                    </p>
                    <div className="space-y-2">
                      {availablePromoCodes.map((promo) => (
                        <div 
                          key={promo.code}
                          className={`p-2 rounded-lg border ${
                            appliedPromo?.code === promo.code
                              ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                              : 'border-gray-200 dark:border-gray-700'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <div>
                              <span className="font-medium text-gray-900 dark:text-white">
                                {promo.code}
                              </span>
                              <span className="ml-2 text-sm text-green-600 dark:text-green-400">
                                {promo.discount}{promo.type === 'percent' ? '%' : '$'} off
                              </span>
                            </div>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              Min. ${promo.minPurchase}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Frequently Bought Together
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                id: 5,
                name: 'Tea Infuser',
                price: 12.99,
                image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
              },
              {
                id: 6,
                name: 'Ceramic Teapot',
                price: 34.99,
                image: 'https://images.unsplash.com/photo-1594736797933-d082e17b19a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
              },
              {
                id: 7,
                name: 'Honey Sticks',
                price: 8.99,
                image: 'https://images.unsplash.com/photo-1587049352851-8d4e89133924?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
              },
              {
                id: 8,
                name: 'Tea Sampler Pack',
                price: 29.99,
                image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
              }
            ].map((item) => (
              <div key={item.id} className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                <div className="relative overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                    {item.name}
                  </h3>
                  <p className="text-green-600 dark:text-green-400 font-bold text-lg mb-3">
                    ${item.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => {
                      const existingItem = cartItems.find(cartItem => cartItem.id === item.id)
                      if (existingItem) {
                        updateQuantity(item.id, existingItem.quantity + 1)
                      } else {
                        setCartItems(prev => [...prev, {
                          ...item,
                          variant: 'Standard',
                          quantity: 1,
                          inStock: true,
                          maxQuantity: 10
                        }])
                        toast.success(`${item.name} added to cart!`)
                      }
                    }}
                    className="w-full py-2 bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white rounded-lg hover:bg-green-600 hover:text-white transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart