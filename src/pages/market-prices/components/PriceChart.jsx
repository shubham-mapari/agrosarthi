import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';

import Select from '../../../components/ui/Select';

const PriceChart = ({ selectedCommodity, priceHistory }) => {
  const [chartType, setChartType] = useState('line');
  const [timeRange, setTimeRange] = useState('30');

  const chartTypeOptions = [
    { value: 'line', label: 'Line Chart' },
    { value: 'bar', label: 'Bar Chart' }
  ];

  const timeRangeOptions = [
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
    { value: '90', label: 'Last 3 months' },
    { value: '365', label: 'Last year' }
  ];

  const chartData = useMemo(() => {
    if (!priceHistory || !selectedCommodity) return [];
    
    const days = parseInt(timeRange);
    const endDate = new Date();
    const startDate = new Date(endDate.getTime() - (days * 24 * 60 * 60 * 1000));
    
    return priceHistory?.filter(item => {
        const itemDate = new Date(item.date);
        return itemDate >= startDate && itemDate <= endDate;
      })?.map(item => ({
        ...item,
        formattedDate: new Date(item.date)?.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'short'
        }),
        fullDate: new Date(item.date)?.toLocaleDateString('en-IN', {
          day: '2-digit',
          month: 'long',
          year: 'numeric'
        })
      }))?.sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [priceHistory, selectedCommodity, timeRange]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-organic-lg p-3">
          <p className="font-medium text-card-foreground mb-1">{data?.fullDate}</p>
          <div className="space-y-1">
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-muted-foreground">Price:</span>
              <span className="font-semibold text-primary">{formatPrice(data?.price)}</span>
            </div>
            <div className="flex items-center justify-between space-x-4">
              <span className="text-sm text-muted-foreground">Volume:</span>
              <span className="text-sm text-card-foreground">
                {new Intl.NumberFormat('en-IN')?.format(data?.volume)} qtl
              </span>
            </div>
            {data?.change !== undefined && (
              <div className="flex items-center justify-between space-x-4">
                <span className="text-sm text-muted-foreground">Change:</span>
                <span className={`text-sm font-medium ${
                  data?.change > 0 ? 'text-success' : 
                  data?.change < 0 ? 'text-error' : 'text-muted-foreground'
                }`}>
                  {data?.change > 0 ? '+' : ''}{data?.change?.toFixed(1)}%
                </span>
              </div>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const getMinMaxPrices = () => {
    if (chartData?.length === 0) return { min: 0, max: 0 };
    const prices = chartData?.map(item => item?.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  };

  const { min: minPrice, max: maxPrice } = getMinMaxPrices();
  const priceRange = maxPrice - minPrice;
  const avgPrice = chartData?.length > 0 ? 
    chartData?.reduce((sum, item) => sum + item?.price, 0) / chartData?.length : 0;

  if (!selectedCommodity) {
    return (
      <div className="bg-card rounded-lg border border-border shadow-organic p-8">
        <div className="text-center">
          <Icon name="TrendingUp" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-card-foreground mb-2">
            Select a Commodity
          </h3>
          <p className="text-muted-foreground">
            Choose a commodity from the price table to view its price trends
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Price Trends - {selectedCommodity?.name}
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              {selectedCommodity?.variety} • Historical price analysis
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={timeRangeOptions}
              value={timeRange}
              onChange={setTimeRange}
              className="w-40"
            />
            <Select
              options={chartTypeOptions}
              value={chartType}
              onChange={setChartType}
              className="w-32"
            />
          </div>
        </div>

        {/* Price Summary */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Current Price</p>
            <p className="font-semibold text-card-foreground">
              {formatPrice(selectedCommodity?.currentPrice)}
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Average Price</p>
            <p className="font-semibold text-card-foreground">
              {formatPrice(avgPrice)}
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Highest Price</p>
            <p className="font-semibold text-success">
              {formatPrice(maxPrice)}
            </p>
          </div>
          <div className="bg-muted/30 rounded-lg p-3">
            <p className="text-xs text-muted-foreground mb-1">Lowest Price</p>
            <p className="font-semibold text-error">
              {formatPrice(minPrice)}
            </p>
          </div>
        </div>
      </div>
      {/* Chart */}
      <div className="p-6">
        {chartData?.length > 0 ? (
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'line' ? (
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="formattedDate" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                    tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke="var(--color-primary)" 
                    strokeWidth={2}
                    dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 6, stroke: 'var(--color-primary)', strokeWidth: 2 }}
                  />
                </LineChart>
              ) : (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                  <XAxis 
                    dataKey="formattedDate" 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="var(--color-muted-foreground)"
                    fontSize={12}
                    tickFormatter={(value) => `₹${(value / 1000)?.toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar 
                    dataKey="price" 
                    fill="var(--color-primary)"
                    radius={[2, 2, 0, 0]}
                  />
                </BarChart>
              )}
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="h-80 flex items-center justify-center">
            <div className="text-center">
              <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No price data available for the selected period</p>
            </div>
          </div>
        )}
      </div>
      {/* Price Analysis */}
      {chartData?.length > 0 && (
        <div className="p-6 border-t border-border">
          <h3 className="font-semibold text-card-foreground mb-3">Price Analysis</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Price Volatility:</span>
                <span className="text-sm font-medium text-card-foreground">
                  {((priceRange / avgPrice) * 100)?.toFixed(1)}%
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Trend Direction:</span>
                <div className="flex items-center space-x-1">
                  {selectedCommodity?.change > 0 ? (
                    <>
                      <Icon name="TrendingUp" size={14} className="text-success" />
                      <span className="text-sm font-medium text-success">Upward</span>
                    </>
                  ) : selectedCommodity?.change < 0 ? (
                    <>
                      <Icon name="TrendingDown" size={14} className="text-error" />
                      <span className="text-sm font-medium text-error">Downward</span>
                    </>
                  ) : (
                    <>
                      <Icon name="Minus" size={14} className="text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">Stable</span>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Best Selling Time:</span>
                <span className="text-sm font-medium text-card-foreground">
                  {maxPrice === selectedCommodity?.currentPrice ? 'Now' : 'Historical High'}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted-foreground">Market Sentiment:</span>
                <span className={`text-sm font-medium ${
                  selectedCommodity?.change > 2 ? 'text-success' :
                  selectedCommodity?.change < -2 ? 'text-error' : 'text-warning'
                }`}>
                  {selectedCommodity?.change > 2 ? 'Bullish' :
                   selectedCommodity?.change < -2 ? 'Bearish' : 'Neutral'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PriceChart;