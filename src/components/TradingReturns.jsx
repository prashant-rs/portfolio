import React from 'react'
import { Download } from 'lucide-react'

const TradingReturns = ({ focusedReturns, benchmarkData }) => {
  const formatReturn = (value) => {
    if (value === null || value === undefined) return '-'
    return `${value > 0 ? '+' : ''}${value}%`
  }

  const getReturnColor = (value) => {
    if (value === null || value === undefined) return 'text-gray-500'
    return value >= 0 ? 'text-green-600' : 'text-red-600'
  }

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <div className="p-6 border-b border-gray-200 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900">Trailing Returns</h2>
          <p className="text-sm text-gray-500 mt-1">Performance comparison across different time periods</p>
        </div>
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          <Download size={16} />
          <span className="text-sm">Export</span>
        </button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">NAME</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">YTD</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">1D</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">1W</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">1M</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">3M</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">6M</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">1Y</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">3Y</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">5Y</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">DD</th>
              <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">MAXDD</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            <tr className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">Focused</td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center font-medium ${getReturnColor(focusedReturns.ytd)}`}>
                {formatReturn(focusedReturns.ytd)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.oneDay)}`}>
                {formatReturn(focusedReturns.oneDay)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.oneWeek)}`}>
                {formatReturn(focusedReturns.oneWeek)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.oneMonth)}`}>
                {formatReturn(focusedReturns.oneMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.threeMonth)}`}>
                {formatReturn(focusedReturns.threeMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.sixMonth)}`}>
                {formatReturn(focusedReturns.sixMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.oneYear)}`}>
                {formatReturn(focusedReturns.oneYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.threeYear)}`}>
                {formatReturn(focusedReturns.threeYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.fiveYear)}`}>
                {formatReturn(focusedReturns.fiveYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.drawdown)}`}>
                {formatReturn(focusedReturns.drawdown)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(focusedReturns.maxDrawdown)}`}>
                {formatReturn(focusedReturns.maxDrawdown)}
              </td>
            </tr>
            <tr className="bg-gray-50 hover:bg-gray-100">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">NIFTY50</td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.ytd)}`}>
                {formatReturn(benchmarkData.ytd)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.oneDay)}`}>
                {formatReturn(benchmarkData.oneDay)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.oneWeek)}`}>
                {formatReturn(benchmarkData.oneWeek)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.oneMonth)}`}>
                {formatReturn(benchmarkData.oneMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.threeMonth)}`}>
                {formatReturn(benchmarkData.threeMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.sixMonth)}`}>
                {formatReturn(benchmarkData.sixMonth)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.oneYear)}`}>
                {formatReturn(benchmarkData.oneYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.threeYear)}`}>
                {formatReturn(benchmarkData.threeYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.fiveYear)}`}>
                {formatReturn(benchmarkData.fiveYear)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.drawdown)}`}>
                {formatReturn(benchmarkData.drawdown)}
              </td>
              <td className={`px-6 py-4 whitespace-nowrap text-sm text-center ${getReturnColor(benchmarkData.maxDrawdown)}`}>
                {formatReturn(benchmarkData.maxDrawdown)}
              </td>
            </tr>
          </tbody>
        </table>
        <div className="px-6 py-3 bg-gray-50 text-xs text-gray-500 border-t border-gray-200">
          Note: Returns above 1 year are annualised
        </div>
      </div>
    </div>
  )
}

export default TradingReturns