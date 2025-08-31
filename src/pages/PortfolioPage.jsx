import React, { useMemo } from 'react'
import { navData } from '../data/navData'
import { calculatePortfolioStats } from '../utils/calculations'
import TradingReturns from '../components/TradingReturns'
import EquityChart from '../components/EquityChart'
import MonthlyHeatmap from '../components/MonthlyHeatmap'
import KeyMetrics from '../components/KeyMetrics'

const PortfolioPage = () => {
  const portfolioStats = useMemo(() => calculatePortfolioStats(navData), [])

 
  const chartData = useMemo(() => {
    const data = portfolioStats.equityCurve
    
    const sampledData = data.length > 200 ? data.filter((_, index) => index % 5 === 0) : data
    return sampledData
  }, [portfolioStats.equityCurve])

  // Sample returns data
  const focusedReturns = {
    ytd: -1.7,
    oneDay: 0.1,
    oneWeek: 2.9,
    oneMonth: 7.6,
    threeMonth: 2.2,
    sixMonth: 10.1,
    oneYear: 43.6,
    threeYear: 23.9,
    fiveYear: 22.5,
    drawdown: -2.8,
    maxDrawdown: -40.3
  }

  
  const benchmarkData = {
    ytd: 3.1,
    oneDay: 0.1,
    oneWeek: 1.1,
    oneMonth: 1.4,
    threeMonth: 4.4,
    sixMonth: 16.2,
    oneYear: 26.2,
    threeYear: 16.0,
    fiveYear: 14.5,
    drawdown: -1.5,
    maxDrawdown: -38.6
  }

  return (
    <div className="flex-1 p-8 space-y-8">
    
      <TradingReturns 
        focusedReturns={focusedReturns}
        benchmarkData={benchmarkData}
      />

      
      <EquityChart 
        chartData={chartData}
        startDate={portfolioStats.startDate}
        endDate={portfolioStats.endDate}
      />

     
      <MonthlyHeatmap yearlyData={portfolioStats.yearlyData} />

     
      <KeyMetrics portfolioStats={portfolioStats} />
    </div>
  )
}

export default PortfolioPage