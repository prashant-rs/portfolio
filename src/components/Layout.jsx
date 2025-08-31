import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home as HomeIcon, PieChart, BarChart3, Users, Gift, User } from 'lucide-react'

const Layout = ({ children }) => {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CM</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">capitalmind</h1>
                <span className="text-xs text-green-600 font-medium">premium</span>
              </div>
            </Link>
            
            <nav className="hidden md:flex space-x-8">
              <Link 
                to="/"
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === '/' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <HomeIcon size={16} />
                <span>Home</span>
              </Link>
              <Link 
                to="/portfolio"
                className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  location.pathname === '/portfolio' ? 'bg-gray-100 text-gray-900' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <PieChart size={16} />
                <span>Portfolios</span>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Sidebar for mobile/desktop */}
      <div className="flex">
        <aside className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex flex-col w-64">
            <div className="flex flex-col flex-grow bg-white border-r border-gray-200 pt-5 overflow-y-auto">
              <div className="flex-grow flex flex-col">
                <nav className="flex-1 px-2 space-y-1">
                  <Link
                    to="/"
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      location.pathname === '/' 
                        ? 'bg-gray-100 text-gray-900' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <HomeIcon className="mr-3 h-5 w-5" />
                    Home
                  </Link>
                  <Link
                    to="/portfolio"
                    className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                      location.pathname === '/portfolio' 
                        ? 'bg-gray-100 text-gray-900' 
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    }`}
                  >
                    <PieChart className="mr-3 h-5 w-5" />
                    Portfolios
                  </Link>
                  <a
                    href="#"
                    className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <BarChart3 className="mr-3 h-5 w-5" />
                    Experimentals
                  </a>
                  <a
                    href="#"
                    className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <Users className="mr-3 h-5 w-5" />
                    Slack Archives
                  </a>
                  <a
                    href="#"
                    className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <Users className="mr-3 h-5 w-5" />
                    Refer a friend
                  </a>
                  <a
                    href="#"
                    className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <Gift className="mr-3 h-5 w-5" />
                    Gift a subscription
                  </a>
                  <a
                    href="#"
                    className="group flex items-center px-2 py-2 text-sm font-medium rounded-md text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                  >
                    <User className="mr-3 h-5 w-5" />
                    Account
                  </a>
                </nav>
              </div>
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex flex-col flex-1">
          {children}
        </div>
      </div>
    </div>
  )
}

export default Layout