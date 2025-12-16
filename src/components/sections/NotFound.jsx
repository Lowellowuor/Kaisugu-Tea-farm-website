import { Link } from 'react-router-dom'
import { FaHome, FaShoppingBag, FaLeaf } from 'react-icons/fa'

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="flex justify-center mb-6">
          <div className="relative">
            <FaLeaf className="w-24 h-24 text-green-600 dark:text-green-400 opacity-20" />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-bold text-gray-300 dark:text-gray-700">404</span>
            </div>
          </div>
        </div>
        
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Page Not Found
        </h1>
        
        <p className="text-gray-600 dark:text-gray-300 text-lg mb-8">
          The tea you're looking for seems to have steeped away. 
          Let's find you a fresh cup.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl"
          >
            <FaHome className="w-5 h-5 mr-2" />
            Back to Home
          </Link>
          
          <Link
            to="/shop"
            className="inline-flex items-center justify-center px-6 py-3 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
          >
            <FaShoppingBag className="w-5 h-5 mr-2" />
            Browse Tea Shop
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            If you believe this is an error, please{' '}
            <Link to="/contact" className="text-green-600 dark:text-green-400 hover:underline">
              contact our support team
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default NotFound