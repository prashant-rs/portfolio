import React from 'react'
import { TrendingUp, Calendar, DollarSign, BarChart3 } from 'lucide-react'

const KeyMetrics = ({ portfolioStats }) => {
  const metrics = [
    {
      title: 'Total Return',
      value: `${portfolioStats.totalReturn.toFixed(1)}%`,
      subtitle: 'Since Inception',
      icon: TrendingUp,
      color: 'green',
      borderColor: 'border-green-500'
    },
    {
      title: 'Current NAV',
      value: `₹${portfolioStats.latestNav.toFixed(2)}`,
      subtitle: `As of ${new Date(portfolioStats.endDate).toLocaleDateString()}`,
      icon: DollarSign,
      color: 'blue',
      borderColor: 'border-blue-500'
    },
    {
      title: 'Max Drawdown',
      value: `${portfolioStats.maxDrawdown.toFixed(1)}%`,
      subtitle: 'Worst decline from peak',
      icon: BarChart3,
      color: 'purple',
      borderColor: 'border-purple-500'
    },
    {
      title: 'Annualized Return',
      value: `${portfolioStats.annualizedReturn.toFixed(1)}%`,
      subtitle: `CAGR over ${portfolioStats.years} years`,
      icon: Calendar,
      color: 'orange',
      borderColor: 'border-orange-500'
    }
  ]

  const getIconColor = (color) => {
    const colors = {
      green: 'text-green-600',
      blue: 'text-blue-600',
      purple: 'text-purple-600',
      orange: 'text-orange-600'
    }
    return colors[color] || 'text-gray-600'
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => {
        const IconComponent = metric.icon
        return (
          <div key={index} className={`bg-white p-6 rounded-lg shadow-sm border-l-4 ${metric.borderColor} hover:shadow-md transition-shadow`}>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {metric.value}
                </div>
                <div className="text-sm font-medium text-gray-600 mb-1">
                  {metric.title}
                </div>
                <div className="text-xs text-gray-500">
                  {metric.subtitle}
                </div>
              </div>
              <IconComponent className={`w-8 h-8 ${getIconColor(metric.color)}`} />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default KeyMetrics