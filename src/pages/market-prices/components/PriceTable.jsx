import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const PriceTable = ({ commodities, onCommoditySelect, selectedCommodity }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [sortOrder, setSortOrder] = useState('asc');
  const [filterCategory, setFilterCategory] = useState('all');

  const categoryOptions = [
    { value: 'all', label: 'All Categories' },
    { value: 'cereals', label: 'Cereals' },
    { value: 'pulses', label: 'Pulses' },
    { value: 'vegetables', label: 'Vegetables' },
    { value: 'fruits', label: 'Fruits' },
    { value: 'spices', label: 'Spices' }
  ];

  const sortOptions = [
    { value: 'name', label: 'Name' },
    { value: 'currentPrice', label: 'Current Price' },
    { value: 'change', label: 'Price Change' },
    { value: 'volume', label: 'Volume' }
  ];

  const filteredAndSortedCommodities = useMemo(() => {
    let filtered = commodities?.filter(commodity => {
      const matchesSearch = commodity?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           commodity?.variety?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesCategory = filterCategory === 'all' || commodity?.category === filterCategory;
      return matchesSearch && matchesCategory;
    });

    filtered?.sort((a, b) => {
      let aValue = a?.[sortBy];
      let bValue = b?.[sortBy];

      if (sortBy === 'name' || sortBy === 'variety') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      if (sortOrder === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    return filtered;
  }, [commodities, searchTerm, sortBy, sortOrder, filterCategory]);

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortOrder('asc');
    }
  };

  const getPriceChangeColor = (change) => {
    if (change > 0) return 'text-success';
    if (change < 0) return 'text-error';
    return 'text-muted-foreground';
  };

  const getPriceChangeIcon = (change) => {
    if (change > 0) return 'TrendingUp';
    if (change < 0) return 'TrendingDown';
    return 'Minus';
  };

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

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Commodity Prices
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Real-time market prices updated every 30 minutes
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Last updated: {new Date()?.toLocaleTimeString('en-IN', { 
                hour: '2-digit', 
                minute: '2-digit' 
              })}
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search commodities..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full"
            />
          </div>
          
          <div className="flex gap-2">
            <Select
              options={categoryOptions}
              value={filterCategory}
              onChange={setFilterCategory}
              placeholder="Category"
              className="w-40"
            />
            
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              placeholder="Sort by"
              className="w-36"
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
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 hover:text-card-foreground transition-agricultural"
                >
                  <span>Commodity</span>
                  {sortBy === 'name' && (
                    <Icon 
                      name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14} 
                    />
                  )}
                </button>
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('currentPrice')}
                  className="flex items-center space-x-1 hover:text-card-foreground transition-agricultural ml-auto"
                >
                  <span>Current Price</span>
                  {sortBy === 'currentPrice' && (
                    <Icon 
                      name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14} 
                    />
                  )}
                </button>
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                Previous Price
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('change')}
                  className="flex items-center space-x-1 hover:text-card-foreground transition-agricultural ml-auto"
                >
                  <span>Change</span>
                  {sortBy === 'change' && (
                    <Icon 
                      name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14} 
                    />
                  )}
                </button>
              </th>
              <th className="text-right p-4 font-medium text-muted-foreground">
                <button
                  onClick={() => handleSort('volume')}
                  className="flex items-center space-x-1 hover:text-card-foreground transition-agricultural ml-auto"
                >
                  <span>Volume (Qtl)</span>
                  {sortBy === 'volume' && (
                    <Icon 
                      name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                      size={14} 
                    />
                  )}
                </button>
              </th>
              <th className="text-center p-4 font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedCommodities?.map((commodity) => (
              <tr
                key={commodity?.id}
                className={`border-b border-border hover:bg-muted/30 transition-agricultural cursor-pointer ${
                  selectedCommodity?.id === commodity?.id ? 'bg-accent/10' : ''
                }`}
                onClick={() => onCommoditySelect(commodity)}
              >
                <td className="p-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Icon name="Wheat" size={20} className="text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-card-foreground">{commodity?.name}</p>
                      <p className="text-sm text-muted-foreground">{commodity?.variety}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4 text-right">
                  <span className="font-semibold text-card-foreground">
                    {formatPrice(commodity?.currentPrice)}
                  </span>
                  <p className="text-xs text-muted-foreground">per quintal</p>
                </td>
                <td className="p-4 text-right">
                  <span className="text-muted-foreground">
                    {formatPrice(commodity?.previousPrice)}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <div className={`flex items-center justify-end space-x-1 ${getPriceChangeColor(commodity?.change)}`}>
                    <Icon name={getPriceChangeIcon(commodity?.change)} size={14} />
                    <span className="font-medium">
                      {commodity?.change > 0 ? '+' : ''}{commodity?.change?.toFixed(1)}%
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formatPrice(Math.abs(commodity?.currentPrice - commodity?.previousPrice))}
                  </p>
                </td>
                <td className="p-4 text-right">
                  <span className="text-card-foreground">
                    {formatVolume(commodity?.volume)}
                  </span>
                </td>
                <td className="p-4 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="TrendingUp"
                      iconSize={14}
                      onClick={(e) => {
                        e?.stopPropagation();
                        onCommoditySelect(commodity);
                      }}
                    />
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Bell"
                      iconSize={14}
                      onClick={(e) => {
                        e?.stopPropagation();
                        // Handle price alert
                      }}
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAndSortedCommodities?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No commodities found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default PriceTable;