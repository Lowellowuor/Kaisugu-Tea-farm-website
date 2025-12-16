// utils/mockData.js
export const mockProducts = [
  {
    id: 1,
    name: 'Premium Kericho Gold',
    price: 24.99,
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80',
    // ... more product data
  },
  // ... more products
]

export const mockOrders = [
  {
    id: 'KAISU-2023-0456',
    // ... order data
  },
  // ... more orders
]

// Simulate API calls
export const fetchProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = mockProducts.find(p => p.id === parseInt(id)) || mockProducts[0]
      resolve(product)
    }, 500)
  })
}

export const fetchOrders = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockOrders)
    }, 500)
  })
}