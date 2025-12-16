import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import About from './pages/About'
import Wholesale from './pages/Wholesale'
import Contact from './pages/Contact'
import ProductDetail from './components/sections/ProductDetail'
import Cart from './components/sections/Cart'
import Checkout from './components/sections/Checkout'
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import Profile from './components/Auth/Profile'
import Orders from './components/sections/Orders'
import SeasonalCollection from './components/shop/SeasonalCollection'
import TeaCategoryPage from './components/shop/TeaCategoryPage'
import BlackTeaPage from './components/shop/BlackTeaPage'
import GreenTeaPage from './components/shop/GreenTeaPage'
import HerbalTeaPage from './components/shop/HerbalTeaPage'
import TeaAccessoriesPage from './components/shop/TeaAccessoriesPage'
import GiftSetsPage from './components/shop/GiftSetsPage'
function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Header />
        
        <main className="flex-grow">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:category" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/wholesale" element={<Wholesale />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/seasonal-collection" element={<SeasonalCollection />} />
            <Route path="/tea-category/:category" element={<TeaCategoryPage />} />
            <Route path="/black-tea" element={<BlackTeaPage />} />
            <Route path="/green-tea" element={<GreenTeaPage />} />
            <Route path="/herbal-tea" element={<HerbalTeaPage />} />
            <Route path="/tea-accessories" element={<TeaAccessoriesPage />} />
            <Route path="/gift-sets" element={<GiftSetsPage />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* User Routes */}
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:id" element={<Orders />} />
            
            {/* 404 Page - Create this later */}
            <Route path="*" element={
              <div className="min-h-[60vh] flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">404</h1>
                  <p className="text-gray-600 dark:text-gray-400 mb-6">Page not found</p>
                  <a href="/" className="text-green-600 dark:text-green-400 hover:underline">
                    Return to Home
                  </a>
                </div>
              </div>
            } />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  )
}

export default App