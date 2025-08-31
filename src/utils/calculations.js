// Portfolio calculation utilities

export const calculateMonthlyReturns = (navData) => {
  const sortedData = [...navData].sort((a, b) => new Date(a.date) - new Date(b.date));
  const monthlyReturns = [];
  const yearlyData = {};

  for (let i = 1; i < sortedData.length; i++) {
    const currentDate = new Date(sortedData[i].date);
    const prevDate = new Date(sortedData[i-1].date);
    
    // Check if we're in a new month
    if (currentDate.getMonth() !== prevDate.getMonth() || 
        currentDate.getFullYear() !== prevDate.getFullYear()) {
      
      const monthReturn = ((sortedData[i].nav - sortedData[i-1].nav) / sortedData[i-1].nav) * 100;
      const year = currentDate.getFullYear();
      const month = currentDate.toLocaleString('default', { month: 'short' });
      
      if (!yearlyData[year]) {
        yearlyData[year] = {};
      }
      yearlyData[year][month] = monthReturn;
      
      monthlyReturns.push({
        date: sortedData[i].date,
        year,
        month,
        return: monthReturn,
        nav: sortedData[i].nav
      });
    }
  }

  return { monthlyReturns, yearlyData };
};

export const calculateEquityCurve = (navData) => {
  const sortedData = [...navData].sort((a, b) => new Date(a.date) - new Date(b.date));
  const baseNav = sortedData[0].nav;
  
  return sortedData.map((item, index) => {
    const normalizedValue = (item.nav / baseNav) * 100;
    
    // Calculate running peak for drawdown
    let peak = baseNav;
    for (let j = 0; j <= index; j++) {
      if (sortedData[j].nav > peak) peak = sortedData[j].nav;
    }
    const drawdown = ((item.nav - peak) / peak) * 100;
    
    return {
      date: item.date,
      value: normalizedValue,
      drawdown: drawdown,
      nav: item.nav,
      formattedDate: new Date(item.date).toLocaleDateString()
    };
  });
};

export const calculatePortfolioStats = (navData) => {
  const sortedData = [...navData].sort((a, b) => new Date(a.date) - new Date(b.date));
  const { monthlyReturns, yearlyData } = calculateMonthlyReturns(navData);
  const equityCurve = calculateEquityCurve(navData);
  
  const latestNav = sortedData[sortedData.length - 1];
  const firstNav = sortedData[0];
  const totalReturn = ((latestNav.nav - firstNav.nav) / firstNav.nav) * 100;
  const maxDrawdown = Math.min(...equityCurve.map(d => d.drawdown));
  
  // Calculate annualized return
  const years = (new Date(latestNav.date) - new Date(firstNav.date)) / (365.25 * 24 * 60 * 60 * 1000);
  const annualizedReturn = (Math.pow(latestNav.nav / firstNav.nav, 1/years) - 1) * 100;
  
  return {
    monthlyReturns,
    yearlyData,
    equityCurve,
    totalReturn,
    annualizedReturn,
    latestNav: latestNav.nav,
    maxDrawdown,
    startDate: firstNav.date,
    endDate: latestNav.date,
    years: Math.round(years * 10) / 10
  };
};