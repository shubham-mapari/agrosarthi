import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const MarketComparison = ({ mandis, commodities }) => {
  const [selectedMandis, setSelectedMandis] = useState([]);
  const [selectedCommodity, setSelectedCommodity] = useState('wheat');
  const [sortBy, setSortBy] = useState('price');
  const [sortOrder, setSortOrder] = useState('asc');

  const commodityOptions = commodities?.map(commodity => ({
    value: commodity?.id,
    label: `${commodity?.name} (${commodity?.variety})`
  }));

  const sortOptions = [
    { value: 'price', label: 'Price' },
    { value: 'distance', label: 'Distance' },
    { value: 'rating', label: 'Rating' },
    { value: 'name', label: 'Market Name' }
  ];

  const handleMandiToggle = (mandiId) => {
    setSelectedMandis(prev => 
      prev?.includes(mandiId) 
        ? prev?.filter(id => id !== mandiId)
        : [...prev, mandiId]
    );
  };

  const comparisonData = useMemo(() => {
    if (selectedMandis?.length === 0) return [];

    const selectedMandiData = mandis?.filter(mandi => selectedMandis?.includes(mandi?.id));
    const selectedCommodityData = commodities?.find(c => c?.id === selectedCommodity);

    return selectedMandiData?.map(mandi => {
      // Mock price data for each mandi - in real app, this would come from API
      const basePrice = selectedCommodityData?.currentPrice || 2000;
      const priceVariation = (Math.random() - 0.5) * 400; // ±200 variation
      const mandiPrice = Math.max(basePrice + priceVariation, 1000);
      
      return {
        ...mandi,
        commodityPrice: mandiPrice,
        priceChange: ((mandiPrice - basePrice) / basePrice) * 100,
        lastUpdated: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000),
        volume: Math.floor(Math.random() * 5000) + 1000,
        qualityGrade: ['A', 'B', 'C']?.[Math.floor(Math.random() * 3)]
      };
    })?.sort((a, b) => {
      let aValue = a?.[sortBy === 'price' ? 'commodityPrice' : sortBy];
      let bValue = b?.[sortBy === 'price' ? 'commodityPrice' : sortBy];

      if (typeof aValue === 'string') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  }, [selectedMandis, mandis, selectedCommodity, commodities, sortBy, sortOrder]);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const formatVolume = (volume) => {
    return new Intl.NumberFormat('en-IN')?.format(volume);
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const getPriceChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getBestPrice = () => {
    if (comparisonData?.length === 0) return null;
    return comparisonData?.reduce((best, current) => 
      current?.commodityPrice > best?.commodityPrice ? current : best
    );
  };

  const getWorstPrice = () => {
    if (comparisonData?.length === 0) return null;
    return comparisonData?.reduce((worst, current) => 
      current?.commodityPrice < worst?.commodityPrice ? current : worst
    );
  };

  const bestPrice = getBestPrice();
  const worstPrice = getWorstPrice();

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Market Comparison
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Compare prices across different mandis
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={commodityOptions}
              value={selectedCommodity}
              onChange={setSelectedCommodity}
              placeholder="Select commodity"
              className="w-48"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="w-32"
            />
            <Button
              variant="outline"
              size="default"
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              iconName={sortOrder === 'asc' ? 'ArrowUp' : 'ArrowDown'}
              iconSize={16}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row">
        {/* Mandi Selection Sidebar */}
        <div className="lg:w-80 border-b lg:border-b-0 lg:border-r border-border">
          <div className="p-6">
            <h3 className="font-semibold text-card-foreground mb-4">
              Select Markets ({selectedMandis?.length})
            </h3>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {mandis?.map((mandi) => (
                <div key={mandi?.id} className="flex items-start space-x-3">
                  <Checkbox
                    checked={selectedMandis?.includes(mandi?.id)}
                    onChange={() => handleMandiToggle(mandi?.id)}
                    className="mt-1"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-card-foreground text-sm">
                      {mandi?.name}
                    </p>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={10} />
                        <span>{mandi?.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Navigation" size={10} />
                        <span>{mandi?.distance} km</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-border">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedMandis(mandis?.map(m => m?.id))}
                disabled={selectedMandis?.length === mandis?.length}
              >
                Select All
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedMandis([])}
                disabled={selectedMandis?.length === 0}
              >
                Clear All
              </Button>
            </div>
          </div>
        </div>

        {/* Comparison Results */}
        <div className="flex-1">
          {comparisonData?.length > 0 ? (
            <>
              {/* Summary Cards */}
              <div className="p-6 border-b border-border">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-success/10 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="TrendingUp" size={16} className="text-success" />
                      <span className="text-sm font-medium text-success">Best Price</span>
                    </div>
                    {bestPrice && (
                      <>
                        <p className="text-lg font-bold text-card-foreground">
                          {formatPrice(bestPrice?.commodityPrice)}
                        </p>
                        <p className="text-sm text-muted-foreground">{bestPrice?.name}</p>
                      </>
                    )}
                  </div>
                  
                  <div className="bg-error/10 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="TrendingDown" size={16} className="text-error" />
                      <span className="text-sm font-medium text-error">Lowest Price</span>
                    </div>
                    {worstPrice && (
                      <>
                        <p className="text-lg font-bold text-card-foreground">
                          {formatPrice(worstPrice?.commodityPrice)}
                        </p>
                        <p className="text-sm text-muted-foreground">{worstPrice?.name}</p>
                      </>
                    )}
                  </div>
                  
                  <div className="bg-accent/10 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="BarChart3" size={16} className="text-accent" />
                      <span className="text-sm font-medium text-accent">Price Difference</span>
                    </div>
                    {bestPrice && worstPrice && (
                      <>
                        <p className="text-lg font-bold text-card-foreground">
                          {formatPrice(bestPrice?.commodityPrice - worstPrice?.commodityPrice)}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {(((bestPrice?.commodityPrice - worstPrice?.commodityPrice) / worstPrice?.commodityPrice) * 100)?.toFixed(1)}% difference
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Comparison Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="text-left p-4 font-medium text-muted-foreground">Market</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">Price</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">Change</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">Volume</th>
                      <th className="text-center p-4 font-medium text-muted-foreground">Grade</th>
                      <th className="text-center p-4 font-medium text-muted-foreground">Updated</th>
                      <th className="text-center p-4 font-medium text-muted-foreground">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {comparisonData?.map((mandi) => (
                      <tr key={mandi?.id} className="border-b border-border hover:bg-muted/30 transition-agricultural">
                        <td className="p-4">
                          <div>
                            <p className="font-medium text-card-foreground">{mandi?.name}</p>
                            <div className="flex items-center space-x-2 text-sm text-muted-foreground mt-1">
                              <div className="flex items-center space-x-1">
                                <Icon name="MapPin" size={12} />
                                <span>{mandi?.location}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Icon name="Navigation" size={12} />
                                <span>{mandi?.distance} km</span>
                              </div>
                            </div>
                          </div>
                        </td>
                        <td className="p-4 text-right">
                          <span className="font-semibold text-card-foreground">
                            {formatPrice(mandi?.commodityPrice)}
                          </span>
                          <p className="text-xs text-muted-foreground">per quintal</p>
                        </td>
                        <td className="p-4 text-right">
                          <span className={`font-medium ${getPriceChangeColor(mandi?.priceChange)}`}>
                            {mandi?.priceChange > 0 ? '+' : ''}{mandi?.priceChange?.toFixed(1)}%
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <span className="text-card-foreground">
                            {formatVolume(mandi?.volume)} qtl
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            mandi?.qualityGrade === 'A' ? 'bg-success/10 text-success' :
                            mandi?.qualityGrade === 'B'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                          }`}>
                            Grade {mandi?.qualityGrade}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <span className="text-sm text-muted-foreground">
                            {getTimeAgo(mandi?.lastUpdated)}
                          </span>
                        </td>
                        <td className="p-4 text-center">
                          <div className="flex items-center justify-center space-x-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              iconName="Phone"
                              iconSize={14}
                              onClick={() => window.open(`tel:${mandi?.phone}`)}
                            />
                            <Button
                              variant="ghost"
                              size="sm"
                              iconName="Navigation"
                              iconSize={14}
                              onClick={() => window.open(`https://maps.google.com/?q=${mandi?.coordinates?.lat},${mandi?.coordinates?.lng}`)}
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          ) : (
            <div className="p-8 text-center">
              <Icon name="BarChart3" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="font-semibold text-card-foreground mb-2">
                Select Markets to Compare
              </h3>
              <p className="text-muted-foreground">
                Choose at least one market from the sidebar to start comparing prices
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MarketComparison;