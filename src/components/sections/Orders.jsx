import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  FaShoppingBag, 
  FaSearch, 
  FaFilter,
  FaCalendarAlt,
  FaTruck,
  FaCheckCircle,
  FaClock,
  FaTimesCircle,
  FaBoxOpen,
  FaBox,
  FaLeaf,
  FaArrowLeft,
  FaEye,
  FaRedo,
  FaDownload,
  FaPrint,
  FaStar,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaCreditCard,
  FaTag
} from 'react-icons/fa'
import toast from 'react-hot-toast'

const Orders = () => {
  const navigate = useNavigate()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedFilter, setSelectedFilter] = useState('all')
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  // Mock orders data
  const [orders, setOrders] = useState([
    {
      id: 'KAISU-2023-0456',
      date: '2023-11-15',
      status: 'delivered',
      items: 3,
      total: 89.97,
      shippingMethod: 'Express Shipping',
      trackingNumber: 'TRK7890123456',
      estimatedDelivery: '2023-11-18',
      deliveredDate: '2023-11-17',
      
      customer: {
        name: 'James Kiptoo',
        email: 'james@kaisugu.com',
        phone: '+254 712 345 678'
      },
      
      shippingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      billingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      paymentMethod: {
        type: 'credit-card',
        lastFour: '4242',
        brand: 'Visa'
      },
      
      itemsDetails: [
        { 
          id: 1, 
          name: 'Premium Kericho Gold', 
          quantity: 2, 
          price: 24.99,
          image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '250g • Loose Leaf'
        },
        { 
          id: 2, 
          name: 'Kericho Green Tea', 
          quantity: 1, 
          price: 16.99,
          image: 'https://images.unsplash.com/photo-1597318181409-cf64d0b5d8a8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '100g • Tea Bags'
        },
        { 
          id: 3, 
          name: 'Tea Infuser', 
          quantity: 1, 
          price: 12.99,
          image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: 'Stainless Steel'
        }
      ],
      
      shippingCost: 9.99,
      tax: 6.32,
      subtotal: 79.98,
      
      timeline: [
        { status: 'ordered', date: '2023-11-15 10:30 AM', description: 'Order placed' },
        { status: 'processed', date: '2023-11-15 2:45 PM', description: 'Order processed' },
        { status: 'shipped', date: '2023-11-16 9:15 AM', description: 'Shipped via DHL' },
        { status: 'delivered', date: '2023-11-17 3:20 PM', description: 'Delivered to customer' }
      ]
    },
    {
      id: 'KAISU-2023-0389',
      date: '2023-10-28',
      status: 'processing',
      items: 1,
      total: 42.99,
      shippingMethod: 'Standard Shipping',
      trackingNumber: 'TRK7890123457',
      estimatedDelivery: '2023-11-05',
      
      customer: {
        name: 'James Kiptoo',
        email: 'james@kaisugu.com',
        phone: '+254 712 345 678'
      },
      
      shippingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      billingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      paymentMethod: {
        type: 'paypal',
        email: 'james@kaisugu.com'
      },
      
      itemsDetails: [
        { 
          id: 4, 
          name: 'Purple Tea Blend', 
          quantity: 1, 
          price: 42.99,
          image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '500g • Loose Leaf'
        }
      ],
      
      shippingCost: 0.00,
      tax: 3.44,
      subtotal: 42.99,
      
      timeline: [
        { status: 'ordered', date: '2023-10-28 3:15 PM', description: 'Order placed' },
        { status: 'processed', date: '2023-10-29 11:30 AM', description: 'Order processed' },
        { status: 'shipped', date: '2023-10-30 2:00 PM', description: 'Shipped via Standard' }
      ]
    },
    {
      id: 'KAISU-2023-0321',
      date: '2023-09-10',
      status: 'delivered',
      items: 2,
      total: 58.98,
      shippingMethod: 'Free Shipping',
      trackingNumber: 'TRK7890123458',
      estimatedDelivery: '2023-09-15',
      deliveredDate: '2023-09-14',
      
      customer: {
        name: 'James Kiptoo',
        email: 'james@kaisugu.com',
        phone: '+254 712 345 678'
      },
      
      shippingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      billingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      paymentMethod: {
        type: 'credit-card',
        lastFour: '4242',
        brand: 'Visa'
      },
      
      itemsDetails: [
        { 
          id: 5, 
          name: 'Tea Sampler Pack', 
          quantity: 1, 
          price: 29.99,
          image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '5 Varieties • 50g each'
        },
        { 
          id: 6, 
          name: 'Ceramic Teapot', 
          quantity: 1, 
          price: 28.99,
          image: 'https://images.unsplash.com/photo-1594736797933-d082e17b19a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '1.2L • White'
        }
      ],
      
      shippingCost: 0.00,
      tax: 4.72,
      subtotal: 58.98,
      
      timeline: [
        { status: 'ordered', date: '2023-09-10 9:45 AM', description: 'Order placed' },
        { status: 'processed', date: '2023-09-10 3:20 PM', description: 'Order processed' },
        { status: 'shipped', date: '2023-09-11 10:15 AM', description: 'Shipped via DHL' },
        { status: 'delivered', date: '2023-09-14 11:30 AM', description: 'Delivered to customer' }
      ]
    },
    {
      id: 'KAISU-2023-0287',
      date: '2023-08-22',
      status: 'cancelled',
      items: 1,
      total: 34.99,
      shippingMethod: 'Standard Shipping',
      trackingNumber: null,
      estimatedDelivery: '2023-08-29',
      
      customer: {
        name: 'James Kiptoo',
        email: 'james@kaisugu.com',
        phone: '+254 712 345 678'
      },
      
      shippingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      billingAddress: {
        street: '123 Tea Estate Road',
        city: 'Kericho',
        state: 'Kericho County',
        zipCode: '20200',
        country: 'Kenya'
      },
      
      paymentMethod: {
        type: 'credit-card',
        lastFour: '4242',
        brand: 'Visa'
      },
      
      itemsDetails: [
        { 
          id: 7, 
          name: 'Cast Iron Teapot', 
          quantity: 1, 
          price: 34.99,
          image: 'https://images.unsplash.com/photo-1594736797933-d082e17b19a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
          variant: '0.8L • Black'
        }
      ],
      
      shippingCost: 4.99,
      tax: 2.80,
      subtotal: 34.99,
      
      timeline: [
        { status: 'ordered', date: '2023-08-22 2:30 PM', description: 'Order placed' },
        { status: 'cancelled', date: '2023-08-23 10:15 AM', description: 'Order cancelled by customer' }
      ]
    }
  ])

  // Filter options
  const filterOptions = [
    { value: 'all', label: 'All Orders', count: orders.length },
    { value: 'processing', label: 'Processing', count: orders.filter(o => o.status === 'processing').length },
    { value: 'delivered', label: 'Delivered', count: orders.filter(o => o.status === 'delivered').length },
    { value: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status === 'cancelled').length },
    { value: 'last-30-days', label: 'Last 30 Days', count: orders.filter(o => {
      const orderDate = new Date(o.date)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      return orderDate >= thirtyDaysAgo
    }).length }
  ]

  // Filtered orders
  const filteredOrders = orders.filter(order => {
    // Search filter
    const searchMatch = searchTerm === '' || 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.itemsDetails.some(item => 
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    
    // Status filter
    let statusMatch = true
    if (selectedFilter === 'processing') statusMatch = order.status === 'processing'
    else if (selectedFilter === 'delivered') statusMatch = order.status === 'delivered'
    else if (selectedFilter === 'cancelled') statusMatch = order.status === 'cancelled'
    else if (selectedFilter === 'last-30-days') {
      const orderDate = new Date(order.date)
      const thirtyDaysAgo = new Date()
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
      statusMatch = orderDate >= thirtyDaysAgo
    }
    
    return searchMatch && statusMatch
  })

  // Get status badge
  const getStatusBadge = (status) => {
    switch(status) {
      case 'delivered':
        return {
          bg: 'bg-green-100 dark:bg-green-900/30',
          text: 'text-green-800 dark:text-green-300',
          icon: FaCheckCircle,
          label: 'Delivered'
        }
      case 'processing':
        return {
          bg: 'bg-blue-100 dark:bg-blue-900/30',
          text: 'text-blue-800 dark:text-blue-300',
          icon: FaClock,
          label: 'Processing'
        }
      case 'shipped':
        return {
          bg: 'bg-purple-100 dark:bg-purple-900/30',
          text: 'text-purple-800 dark:text-purple-300',
          icon: FaTruck,
          label: 'Shipped'
        }
      case 'cancelled':
        return {
          bg: 'bg-red-100 dark:bg-red-900/30',
          text: 'text-red-800 dark:text-red-300',
          icon: FaTimesCircle,
          label: 'Cancelled'
        }
      default:
        return {
          bg: 'bg-gray-100 dark:bg-gray-900/30',
          text: 'text-gray-800 dark:text-gray-300',
          icon: FaBox,
          label: 'Pending'
        }
    }
  }

  // Handle view order details
  const handleViewOrder = (order) => {
    setSelectedOrder(order)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // Handle reorder
  const handleReorder = (order) => {
    setIsLoading(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      toast.success(`Added ${order.items} items to cart from order ${order.id}`)
      // In real app, navigate to cart or add items to cart context
    }, 1000)
  }

  // Handle track order
  const handleTrackOrder = (order) => {
    toast.success(`Tracking order ${order.id}`)
    // In real app, navigate to tracking page or open modal
  }

  // Handle download invoice
  const handleDownloadInvoice = (orderId) => {
    setIsLoading(true)
    
    setTimeout(() => {
      setIsLoading(false)
      toast.success(`Invoice for ${orderId} downloaded`)
    }, 800)
  }

  // Handle print order
  const handlePrintOrder = (orderId) => {
    toast.success(`Printing order ${orderId}`)
    // In real app, open print dialog
  }

  // Handle return item
  const handleReturnItem = (orderId, itemName) => {
    if (window.confirm(`Initiate return for "${itemName}" from order ${orderId}?`)) {
      toast.success(`Return initiated for ${itemName}. We'll contact you with instructions.`)
    }
  }

  // Handle rate order
  const handleRateOrder = (orderId) => {
    toast.success(`Opening rating form for order ${orderId}`)
    // In real app, open rating modal
  }

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('en-US', options)
  }

  // Close order details
  const closeOrderDetails = () => {
    setSelectedOrder(null)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
                <FaShoppingBag className="w-8 h-8 mr-3 text-green-600 dark:text-green-400" />
                My Orders
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Track, manage, and review your tea orders
              </p>
            </div>
            
            <Link
              to="/shop"
              className="inline-flex items-center px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <FaLeaf className="w-4 h-4 mr-2" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {selectedOrder ? (
          /* Order Details View */
          <div className="space-y-8">
            {/* Back Button */}
            <div>
              <button
                onClick={closeOrderDetails}
                className="inline-flex items-center text-green-600 dark:text-green-400 hover:underline"
              >
                <FaArrowLeft className="w-4 h-4 mr-2" />
                Back to Orders
              </button>
            </div>

            {/* Order Header */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-2">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Order #{selectedOrder.id}
                    </h2>
                    <span className={`px-3 py-1 rounded-full text-sm font-bold ${getStatusBadge(selectedOrder.status).bg} ${getStatusBadge(selectedOrder.status).text}`}>
                      {getStatusBadge(selectedOrder.status).label}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400">
                    Placed on {formatDate(selectedOrder.date)}
                  </p>
                </div>
                
                <div className="flex space-x-3 mt-4 lg:mt-0">
                  <button
                    onClick={() => handlePrintOrder(selectedOrder.id)}
                    className="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <FaPrint className="w-4 h-4 mr-2" />
                    Print
                  </button>
                  <button
                    onClick={() => handleDownloadInvoice(selectedOrder.id)}
                    disabled={isLoading}
                    className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                  >
                    <FaDownload className="w-4 h-4 mr-2" />
                    Invoice
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left Column - Order Items & Summary */}
              <div className="lg:col-span-2 space-y-6">
                {/* Order Items */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Order Items ({selectedOrder.items})
                    </h3>
                  </div>
                  
                  <div className="divide-y divide-gray-200 dark:divide-gray-700">
                    {selectedOrder.itemsDetails.map((item, index) => (
                      <div key={index} className="p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-20 h-20 rounded-lg object-cover"
                          />
                          
                          <div className="flex-grow">
                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between">
                              <div>
                                <h4 className="font-bold text-gray-900 dark:text-white hover:text-green-600 dark:hover:text-green-400 transition-colors">
                                  <Link to={`/product/${item.id}`}>
                                    {item.name}
                                  </Link>
                                </h4>
                                <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                                  {item.variant}
                                </p>
                              </div>
                              
                              <div className="mt-2 sm:mt-0 text-right">
                                <div className="font-bold text-gray-900 dark:text-white">
                                  ${(item.price * item.quantity).toFixed(2)}
                                </div>
                                <p className="text-gray-500 dark:text-gray-400 text-sm">
                                  ${item.price.toFixed(2)} × {item.quantity}
                                </p>
                              </div>
                            </div>
                            
                            {/* Item Actions */}
                            <div className="flex flex-wrap gap-2 mt-4">
                              {selectedOrder.status === 'delivered' && (
                                <>
                                  <button
                                    onClick={() => handleRateOrder(selectedOrder.id)}
                                    className="flex items-center px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                                  >
                                    <FaStar className="w-3 h-3 mr-1" />
                                    Rate Product
                                  </button>
                                  <button
                                    onClick={() => handleReturnItem(selectedOrder.id, item.name)}
                                    className="flex items-center px-3 py-1.5 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
                                  >
                                    Return Item
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => {
                                  toast.success(`Added ${item.name} to cart`)
                                }}
                                className="flex items-center px-3 py-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/30 transition-colors"
                              >
                                Buy Again
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Timeline */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Order Timeline
                    </h3>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-6">
                      {selectedOrder.timeline.map((event, index) => (
                        <div key={index} className="flex">
                          <div className="flex flex-col items-center mr-4">
                            <div className={`w-3 h-3 rounded-full ${
                              event.status === 'delivered' ? 'bg-green-500' :
                              event.status === 'shipped' ? 'bg-purple-500' :
                              event.status === 'processing' ? 'bg-blue-500' :
                              event.status === 'ordered' ? 'bg-green-500' :
                              'bg-red-500'
                            }`}></div>
                            {index < selectedOrder.timeline.length - 1 && (
                              <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-700 mt-1"></div>
                            )}
                          </div>
                          
                          <div className="flex-grow">
                            <div className="font-medium text-gray-900 dark:text-white">
                              {event.description}
                            </div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                              {event.date}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {selectedOrder.trackingNumber && (
                      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="font-medium text-blue-900 dark:text-blue-300">
                              Tracking Number
                            </div>
                            <div className="text-blue-800 dark:text-blue-400 font-mono">
                              {selectedOrder.trackingNumber}
                            </div>
                            <div className="text-sm text-blue-700 dark:text-blue-500 mt-1">
                              Carrier: {selectedOrder.shippingMethod}
                            </div>
                          </div>
                          <button
                            onClick={() => handleTrackOrder(selectedOrder)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                          >
                            Track Package
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column - Order Summary & Details */}
              <div className="space-y-6">
                {/* Order Summary */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Order Summary
                    </h3>
                  </div>
                  
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          ${selectedOrder.subtotal.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Shipping</span>
                        <span className={`font-medium ${selectedOrder.shippingCost === 0 ? 'text-green-600 dark:text-green-400' : 'text-gray-900 dark:text-white'}`}>
                          {selectedOrder.shippingCost === 0 ? 'FREE' : `$${selectedOrder.shippingCost.toFixed(2)}`}
                        </span>
                      </div>
                      
                      <div className="flex justify-between">
                        <span className="text-gray-600 dark:text-gray-400">Tax</span>
                        <span className="font-medium text-gray-900 dark:text-white">
                          ${selectedOrder.tax.toFixed(2)}
                        </span>
                      </div>
                      
                      <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total</span>
                          <span>${selectedOrder.total.toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                    
                    {/* Payment Method */}
                    <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                      <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                        <FaCreditCard className="w-4 h-4 mr-2" />
                        Payment Method
                      </h4>
                      <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                        <div>
                          <div className="font-medium text-gray-900 dark:text-white">
                            {selectedOrder.paymentMethod.type === 'credit-card' 
                              ? `${selectedOrder.paymentMethod.brand} •••• ${selectedOrder.paymentMethod.lastFour}`
                              : 'PayPal'
                            }
                          </div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {selectedOrder.paymentMethod.type === 'paypal' 
                              ? selectedOrder.paymentMethod.email
                              : 'Credit Card'
                            }
                          </div>
                        </div>
                        <div className="text-green-600 dark:text-green-400">
                          Paid
                        </div>
                      </div>
                    </div>
                    
                    {/* Actions */}
                    <div className="mt-8 space-y-3">
                      <button
                        onClick={() => handleReorder(selectedOrder)}
                        disabled={isLoading}
                        className="w-full flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
                      >
                        <FaRedo className="w-4 h-4 mr-2" />
                        Reorder All Items
                      </button>
                      
                      {selectedOrder.status === 'delivered' && (
                        <button
                          onClick={() => handleRateOrder(selectedOrder.id)}
                          className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                          <FaStar className="w-4 h-4 mr-2" />
                          Rate Your Order
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Shipping & Billing */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
                  <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                      Shipping & Billing
                    </h3>
                  </div>
                  
                  <div className="p-6 space-y-6">
                    {/* Shipping Address */}
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                        <FaTruck className="w-4 h-4 mr-2" />
                        Shipping Address
                      </h4>
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                        <p className="text-gray-900 dark:text-white">{selectedOrder.shippingAddress.street}</p>
                        <p className="text-gray-900 dark:text-white">
                          {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.zipCode}
                        </p>
                        <p className="text-gray-900 dark:text-white">{selectedOrder.shippingAddress.country}</p>
                      </div>
                    </div>
                    
                    {/* Billing Address */}
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                        <FaTag className="w-4 h-4 mr-2" />
                        Billing Address
                      </h4>
                      <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg">
                        <p className="text-gray-900 dark:text-white">{selectedOrder.billingAddress.street}</p>
                        <p className="text-gray-900 dark:text-white">
                          {selectedOrder.billingAddress.city}, {selectedOrder.billingAddress.state} {selectedOrder.billingAddress.zipCode}
                        </p>
                        <p className="text-gray-900 dark:text-white">{selectedOrder.billingAddress.country}</p>
                      </div>
                    </div>
                    
                    {/* Contact Information */}
                    <div>
                      <h4 className="font-bold text-gray-900 dark:text-white mb-2">
                        Contact Information
                      </h4>
                      <div className="space-y-2">
                        <div className="flex items-center text-gray-700 dark:text-gray-300">
                          <FaEnvelope className="w-4 h-4 mr-2 text-gray-400" />
                          {selectedOrder.customer.email}
                        </div>
                        <div className="flex items-center text-gray-700 dark:text-gray-300">
                          <FaPhone className="w-4 h-4 mr-2 text-gray-400" />
                          {selectedOrder.customer.phone}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Orders List View */
          <div className="space-y-6">
            {/* Filters & Search */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* Search */}
                <div className="relative flex-grow max-w-md">
                  <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search orders or products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 dark:focus:ring-green-400"
                  />
                </div>
                
                {/* Filter Tabs */}
                <div className="flex overflow-x-auto space-x-2">
                  {filterOptions.map(filter => (
                    <button
                      key={filter.value}
                      onClick={() => setSelectedFilter(filter.value)}
                      className={`flex items-center px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                        selectedFilter === filter.value
                          ? 'bg-green-600 text-white'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                      }`}
                    >
                      <span>{filter.label}</span>
                      <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                        selectedFilter === filter.value
                          ? 'bg-white/30'
                          : 'bg-gray-300 dark:bg-gray-600'
                      }`}>
                        {filter.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
                <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4">
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">{orders.length}</div>
                  <div className="text-sm text-green-700 dark:text-green-300">Total Orders</div>
                </div>
                <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                  <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    ${orders.reduce((sum, order) => sum + order.total, 0).toFixed(2)}
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300">Total Spent</div>
                </div>
                <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                    {orders.filter(o => o.status === 'delivered').length}
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-300">Delivered</div>
                </div>
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4">
                  <div className="text-2xl font-bold text-amber-600 dark:text-amber-400">
                    {orders.reduce((sum, order) => sum + order.items, 0)}
                  </div>
                  <div className="text-sm text-amber-700 dark:text-amber-300">Items Ordered</div>
                </div>
              </div>
            </div>

            {/* Orders List */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  Recent Orders ({filteredOrders.length})
                </h3>
              </div>
              
              {filteredOrders.length > 0 ? (
                <div className="divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredOrders.map(order => {
                    const StatusIcon = getStatusBadge(order.status).icon
                    const statusClass = getStatusBadge(order.status)
                    
                    return (
                      <div key={order.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between">
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4">
                              <span className="font-bold text-gray-900 dark:text-white text-lg">{order.id}</span>
                              <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold mt-2 sm:mt-0 ${statusClass.bg} ${statusClass.text}`}>
                                <StatusIcon className="w-3 h-3 mr-1" />
                                {statusClass.label}
                              </span>
                            </div>
                            
                            <div className="mt-2 grid grid-cols-1 md:grid-cols-3 gap-4">
                              <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Order Date</p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {formatDate(order.date)}
                                </p>
                              </div>
                              
                              <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Items</p>
                                <p className="font-medium text-gray-900 dark:text-white">
                                  {order.items} item{order.items !== 1 ? 's' : ''}
                                </p>
                              </div>
                              
                              <div>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Total Amount</p>
                                <p className="font-bold text-gray-900 dark:text-white">
                                  ${order.total.toFixed(2)}
                                </p>
                              </div>
                            </div>
                            
                            {/* Order Items Preview */}
                            <div className="mt-4">
                              <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Items:</p>
                              <div className="flex flex-wrap gap-2">
                                {order.itemsDetails.slice(0, 2).map((item, index) => (
                                  <span key={index} className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                                    {item.quantity} × {item.name}
                                  </span>
                                ))}
                                {order.itemsDetails.length > 2 && (
                                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm">
                                    +{order.itemsDetails.length - 2} more
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-4 lg:mt-0 lg:ml-6">
                            <div className="flex flex-col space-y-3">
                              <button
                                onClick={() => handleViewOrder(order)}
                                className="flex items-center justify-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                              >
                                <FaEye className="w-4 h-4 mr-2" />
                                View Details
                              </button>
                              
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleReorder(order)}
                                  className="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                                >
                                  Reorder
                                </button>
                                {order.trackingNumber && (
                                  <button
                                    onClick={() => handleTrackOrder(order)}
                                    className="flex-1 px-3 py-2 bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/30 transition-colors text-sm"
                                  >
                                    Track
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              ) : (
                /* Empty State */
                <div className="p-12 text-center">
                  <div className="relative mb-6">
                    <FaBoxOpen className="w-24 h-24 text-gray-300 dark:text-gray-700 mx-auto" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <FaLeaf className="w-12 h-12 text-green-600 dark:text-green-400" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    No Orders Found
                  </h3>
                  
                  <p className="text-gray-600 dark:text-gray-400 max-w-md mx-auto mb-8">
                    {searchTerm || selectedFilter !== 'all'
                      ? 'No orders match your search criteria. Try different filters or search terms.'
                      : "You haven't placed any orders yet. Start your tea journey with our premium collection."}
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    {(searchTerm || selectedFilter !== 'all') && (
                      <button
                        onClick={() => {
                          setSearchTerm('')
                          setSelectedFilter('all')
                        }}
                        className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                      >
                        Clear Filters
                      </button>
                    )}
                    
                    <Link
                      to="/shop"
                      className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <FaLeaf className="inline w-5 h-5 mr-2" />
                      Browse Tea Collection
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* Help Section */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaPhone className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Need Help?</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Contact our customer support team for assistance with your orders.
                  </p>
                  <button className="mt-3 text-green-600 dark:text-green-400 font-medium hover:underline">
                    Contact Support
                  </button>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaRedo className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Easy Returns</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Not satisfied? We offer easy returns within 30 days of delivery.
                  </p>
                  <button className="mt-3 text-green-600 dark:text-green-400 font-medium hover:underline">
                    Start Return
                  </button>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <FaStar className="w-6 h-6 text-green-600 dark:text-green-400" />
                  </div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-2">Review Orders</h4>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    Help other tea lovers by reviewing products you've purchased.
                  </p>
                  <button className="mt-3 text-green-600 dark:text-green-400 font-medium hover:underline">
                    Write Review
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Orders