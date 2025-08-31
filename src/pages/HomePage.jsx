import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { TrendingUp, DollarSign, Users, Award, Target, ArrowRight, BarChart3 } from 'lucide-react'
import { blogPosts } from '../data/blogData'
import { navData } from '../data/navData'
import { calculatePortfolioStats } from '../utils/calculations'

const HomePage = () => {
  const portfolioStats = calculatePortfolioStats(navData)
    const [animate, setAnimate] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimate(true), 200); // Delay for effect
  }, []);
  return (
    <div className="flex-1">
     
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
           <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span
                className={`inline-block transition-all duration-1000 ease-out
                  ${animate ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}
                `}
              >
                Smart Investing,
              </span>
              <span className="bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent"> Simplified</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Professional portfolio management with data-driven insights and proven strategies
            </p>
            <div className="flex flex-col md:flex-row gap-4 justify-center">
              <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors">
                Get Started
              </button>
              <Link 
                to="/portfolio"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors text-center"
              >
                View Portfolio
              </Link>
            </div>
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
  <div className="text-center p-6 rounded-lg bg-gradient-to-r from-blue-50 to-blue-100 transition-transform duration-300 hover:shadow-xl hover:scale-105">
    <TrendingUp className="w-8 h-8 text-blue-600 mx-auto mb-4" />
    <div className="text-3xl font-bold text-blue-600 mb-2">
      {portfolioStats.annualizedReturn.toFixed(1)}%
    </div>
    <div className="text-gray-600">Annualized Returns</div>
  </div>
  <div className="text-center p-6 rounded-lg bg-gradient-to-r from-green-50 to-green-100 transition-transform duration-300 hover:shadow-xl hover:scale-105">
    <DollarSign className="w-8 h-8 text-green-600 mx-auto mb-4" />
    <div className="text-3xl font-bold text-green-600 mb-2">
      ₹{portfolioStats.latestNav.toFixed(0)}
    </div>
    <div className="text-gray-600">Current NAV</div>
  </div>
  <div className="text-center p-6 rounded-lg bg-gradient-to-r from-purple-50 to-purple-100 transition-transform duration-300 hover:shadow-xl hover:scale-105">
    <Users className="w-8 h-8 text-purple-600 mx-auto mb-4" />
    <div className="text-3xl font-bold text-purple-600 mb-2">10K+</div>
    <div className="text-gray-600">Active Investors</div>
  </div>
  <div className="text-center p-6 rounded-lg bg-gradient-to-r from-orange-50 to-orange-100 transition-transform duration-300 hover:shadow-xl hover:scale-105">
    <Award className="w-8 h-8 text-orange-600 mx-auto mb-4" />
    <div className="text-3xl font-bold text-orange-600 mb-2">{portfolioStats.years}</div>
    <div className="text-gray-600">Years Experience</div>
         </div>
         </div>
        </div>
      </section>

     
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Target className="w-12 h-12 text-blue-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Get started</h3>
              <p className="text-gray-600 mb-6">
                Read our getting started guide to get the most out of your Capitalmind subscription.
              </p>
              <button className="text-blue-600 hover:text-blue-700 font-medium flex items-center space-x-2">
                <span>Read full post</span>
                <ArrowRight size={16} />
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <Users className="w-12 h-12 text-green-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Community</h3>
              <p className="text-gray-600 mb-6">
                Join the conversation on our exclusive community on Slack for Capitalmind Premium subscribers.
              </p>
              <button className="text-green-600 hover:text-green-700 font-medium flex items-center space-x-2">
                <span>Read full post</span>
                <ArrowRight size={16} />
              </button>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <BarChart3 className="w-12 h-12 text-purple-600 mb-6" />
              <h3 className="text-xl font-semibold mb-4">Visit website</h3>
              <p className="text-gray-600 mb-6">
                Keep up with our latest content on our website.
              </p>
              <button className="text-purple-600 hover:text-purple-700 font-medium flex items-center space-x-2">
                <span>Read full post</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>

     
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Latest Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article key={post.id} className="bg-white border border-gray-200 rounded-lg hover:shadow-lg transition-shadow cursor-pointer">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-sm text-gray-500">{post.date}</div>
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                      {post.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.readTime}</span>
                    <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                      Read full post
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage