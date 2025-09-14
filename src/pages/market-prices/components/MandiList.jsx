import React, { useState, useMemo } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const MandiList = ({ mandis, selectedMandi, onMandiSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('distance');
  const [maxDistance, setMaxDistance] = useState('all');

  const distanceOptions = [
    { value: 'all', label: 'All Distances' },
    { value: '10', label: 'Within 10 km' },
    { value: '25', label: 'Within 25 km' },
    { value: '50', label: 'Within 50 km' },
    { value: '100', label: 'Within 100 km' }
  ];

  const sortOptions = [
    { value: 'distance', label: 'Distance' },
    { value: 'name', label: 'Name' },
    { value: 'rating', label: 'Rating' },
    { value: 'avgPrice', label: 'Average Price' }
  ];

  const filteredAndSortedMandis = useMemo(() => {
    let filtered = mandis?.filter(mandi => {
      const matchesSearch = mandi?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           mandi?.location?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      const matchesDistance = maxDistance === 'all' || mandi?.distance <= parseInt(maxDistance);
      return matchesSearch && matchesDistance;
    });

    filtered?.sort((a, b) => {
      let aValue = a?.[sortBy];
      let bValue = b?.[sortBy];

      if (sortBy === 'name' || sortBy === 'location') {
        aValue = aValue?.toLowerCase();
        bValue = bValue?.toLowerCase();
      }

      return aValue > bValue ? 1 : -1;
    });

    return filtered;
  }, [mandis, searchTerm, sortBy, maxDistance]);

  const formatDistance = (distance) => {
    return `${distance} km`;
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price);
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-success';
    if (rating >= 4.0) return 'text-warning';
    if (rating >= 3.5) return 'text-secondary';
    return 'text-muted-foreground';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'text-success';
      case 'closing_soon': return 'text-warning';
      case 'closed': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'open': return 'Open';
      case 'closing_soon': return 'Closing Soon';
      case 'closed': return 'Closed';
      default: return 'Unknown';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Nearby Mandis
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Find the best markets near you
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Icon name="MapPin" size={16} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">
              Based on your location
            </span>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search mandis..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-full"
            />
          </div>
          
          <div className="flex gap-2">
            <Select
              options={distanceOptions}
              value={maxDistance}
              onChange={setMaxDistance}
              placeholder="Distance"
              className="w-40"
            />
            
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              placeholder="Sort by"
              className="w-36"
            />
          </div>
        </div>
      </div>
      {/* Mandi List */}
      <div className="divide-y divide-border">
        {filteredAndSortedMandis?.map((mandi) => (
          <div
            key={mandi?.id}
            className={`p-6 hover:bg-muted/30 transition-agricultural cursor-pointer ${
              selectedMandi?.id === mandi?.id ? 'bg-accent/10' : ''
            }`}
            onClick={() => onMandiSelect(mandi)}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-card-foreground">{mandi?.name}</h3>
                  <div className={`flex items-center space-x-1 ${getStatusColor(mandi?.status)}`}>
                    <div className={`w-2 h-2 rounded-full ${
                      mandi?.status === 'open' ? 'bg-success' :
                      mandi?.status === 'closing_soon' ? 'bg-warning' : 'bg-error'
                    }`} />
                    <span className="text-sm font-medium">{getStatusText(mandi?.status)}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} />
                    <span>{mandi?.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Navigation" size={14} />
                    <span>{formatDistance(mandi?.distance)}</span>
                  </div>
                  <div className={`flex items-center space-x-1 ${getRatingColor(mandi?.rating)}`}>
                    <Icon name="Star" size={14} />
                    <span>{mandi?.rating?.toFixed(1)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-3">
                  <div>
                    <p className="text-xs text-muted-foreground">Avg Price</p>
                    <p className="font-medium text-card-foreground">{formatPrice(mandi?.avgPrice)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Commodities</p>
                    <p className="font-medium text-card-foreground">{mandi?.commodityCount}+</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Market Hours</p>
                    <p className="font-medium text-card-foreground">{mandi?.hours}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Contact</p>
                    <p className="font-medium text-card-foreground">{mandi?.phone}</p>
                  </div>
                </div>

                {mandi?.specialties && mandi?.specialties?.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {mandi?.specialties?.map((specialty, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    {mandi?.facilities?.includes('parking') && (
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Icon name="Car" size={14} />
                        <span>Parking</span>
                      </div>
                    )}
                    {mandi?.facilities?.includes('weighing') && (
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Icon name="Scale" size={14} />
                        <span>Weighing</span>
                      </div>
                    )}
                    {mandi?.facilities?.includes('storage') && (
                      <div className="flex items-center space-x-1 text-muted-foreground">
                        <Icon name="Warehouse" size={14} />
                        <span>Storage</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Phone"
                      iconSize={14}
                      onClick={(e) => {
                        e?.stopPropagation();
                        window.open(`tel:${mandi?.phone}`);
                      }}
                    >
                      Call
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      iconName="Navigation"
                      iconSize={14}
                      onClick={(e) => {
                        e?.stopPropagation();
                        window.open(`https://maps.google.com/?q=${mandi?.coordinates?.lat},${mandi?.coordinates?.lng}`);
                      }}
                    >
                      Directions
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {filteredAndSortedMandis?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No mandis found matching your criteria</p>
        </div>
      )}
    </div>
  );
};

export default MandiList;