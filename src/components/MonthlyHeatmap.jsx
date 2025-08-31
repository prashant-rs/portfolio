import React from 'react'

const MonthlyHeatmap = ({ yearlyData }) => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  const getBackgroundColor = (value) => {
    if (!value) return '#f9fafb'
    
    const intensity = Math.min(Math.abs(value) / 15, 1)
    
    if (value > 0) {
      return `rgba(34, 197, 94, ${intensity})`
    } else {
      return `rgba(239, 68, 68, ${intensity})`
    }
  }
  
  const getTextColor = (value) => {
    if (!value) return 'inherit'
    const intensity = Math.min(Math.abs(value) / 15, 1)
    return intensity > 0.5 ? 'white' : 'inherit'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-2xl font-semibold text-gray-900">Monthly Returns</h2>
        <p className="text-sm text-gray-500 mt-1">Historical monthly performance breakdown</p>
      </div>
      
      <div className="p-6">
        <div className="grid grid-cols-13 gap-1 text-xs">
          <div className="font-semibold text-gray-600 p-2">Year</div>
          {months.map(month => (
            <div key={month} className="font-semibold text-gray-600 p-2 text-center">{month}</div>
          ))}
          
          {Object.entries(yearlyData)
            .slice(-6) // Show last 6 years
            .map(([year, monthsData]) => (
              <React.Fragment key={year}>
                <div className="font-semibold text-gray-700 p-2">{year}</div>
                {months.map(month => {
                  const value = monthsData[month]
                  
                  return (
                    <div 
                      key={`${year}-${month}`}
                      className="p-2 text-center rounded text-xs font-medium border border-gray-100 hover:border-gray-300 transition-all cursor-pointer hover:scale-105"
                      style={{ 
                        backgroundColor: getBackgroundColor(value),
                        color: getTextColor(value)
                      }}
                      title={value ? `${month} ${year}: ${value.toFixed(1)}%` : 'No data'}
                    >
                      {value ? `${value.toFixed(1)}%` : '-'}
                    </div>
                  )
                })}
              </React.Fragment>
            ))}
        </div>
        
        {/* Legend */}
        <div className="flex items-center justify-center space-x-4 mt-6 text-xs text-gray-600">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-400 rounded"></div>
            <span>Negative</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-gray-100 rounded"></div>
            <span>No data</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-400 rounded"></div>
            <span>Positive</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MonthlyHeatmap