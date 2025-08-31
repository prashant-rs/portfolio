import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'

const EquityChart = ({ chartData, startDate, endDate }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Equity curve</h2>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>From date: {startDate}</span>
            <span>To date: {endDate}</span>
          </div>
        </div>
        <div className="flex items-center justify-between mt-2">
          <div className="text-sm text-gray-500">
            Live since {startDate} • 
            <button className="text-blue-600 hover:text-blue-700 ml-1">Reset</button>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        {/* Main Equity Curve */}
        <div style={{ width: '100%', height: '400px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 12 }}
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.getFullYear()
                }}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                domain={[50, 'dataMax']}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip 
                formatter={(value, name) => [
                  `${value.toFixed(1)}`,
                  name === 'value' ? 'Portfolio Value' : 'Benchmark'
                ]}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="#22c55e" 
                strokeWidth={3}
                dot={false}
                name="Focused Portfolio"
              />
              {/* Simple benchmark line */}
              <Line 
                type="monotone" 
                dataKey={(entry) => {
                  const yearsDiff = (new Date(entry.date) - new Date(startDate)) / (365.25 * 24 * 60 * 60 * 1000)
                  return 100 * Math.pow(1.12, yearsDiff) // 12% annual benchmark
                }}
                stroke="#3b82f6" 
                strokeWidth={2}
                dot={false}
                name="NIFTY50"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        {/* Drawdown Chart */}
        <div style={{ width: '100%', height: '120px' }} className="mt-6">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <XAxis 
                dataKey="date" 
                tick={{ fontSize: 10 }}
                tickFormatter={(value) => new Date(value).getFullYear()}
              />
              <YAxis 
                tick={{ fontSize: 10 }}
                domain={['dataMin', 0]}
                tickFormatter={(value) => `${value}%`}
              />
              <Tooltip 
                formatter={(value) => [`${value.toFixed(1)}%`, 'Drawdown']}
                labelFormatter={(value) => new Date(value).toLocaleDateString()}
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }}
              />
              <Area 
                type="monotone" 
                dataKey="drawdown" 
                stroke="#ef4444" 
                fill="#fecaca"
                fillOpacity={0.6}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export default EquityChart