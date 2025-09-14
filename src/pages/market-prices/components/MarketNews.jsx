import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const MarketNews = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('latest');

  const categoryOptions = [
    { value: 'all', label: 'All News' },
    { value: 'prices', label: 'Price Updates' },
    { value: 'policy', label: 'Policy Changes' },
    { value: 'weather', label: 'Weather Impact' },
    { value: 'trade', label: 'Trade & Export' },
    { value: 'technology', label: 'Technology' }
  ];

  const sortOptions = [
    { value: 'latest', label: 'Latest First' },
    { value: 'oldest', label: 'Oldest First' },
    { value: 'relevance', label: 'Most Relevant' }
  ];

  const mockNews = [
    {
      id: 1,
      title: "Wheat Prices Rise 5% Due to Export Demand",
      summary: `International demand for Indian wheat has increased significantly, pushing domestic prices up by 5% in major mandis across Punjab and Haryana. Farmers are advised to consider selling at current rates.`,
      category: 'prices',
      impact: 'positive',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      source: 'Agricultural Market Board',
      readTime: 3,
      tags: ['wheat', 'export', 'price-rise']
    },
    {
      id: 2,
      title: "New MSP Announced for Kharif Crops 2024",
      summary: `Government announces increased Minimum Support Prices for major kharif crops including rice, cotton, and sugarcane. The new rates will be effective from the upcoming harvest season.`,
      category: 'policy',
      impact: 'positive',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
      source: 'Ministry of Agriculture',
      readTime: 5,
      tags: ['msp', 'kharif', 'government']
    },
    {
      id: 3,
      title: "Monsoon Delay Affects Vegetable Prices",
      summary: `Delayed monsoon in key growing regions has led to supply shortages, causing vegetable prices to surge by 15-20% in major markets. Tomato and onion prices particularly affected.`,
      category: 'weather',
      impact: 'negative',
      timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
      source: 'Weather & Agriculture Dept',
      readTime: 4,
      tags: ['monsoon', 'vegetables', 'supply-shortage']
    },
    {
      id: 4,
      title: "Digital Mandi Platform Launches in 50 Districts",
      summary: `New digital platform connects farmers directly with buyers, eliminating middlemen and ensuring better prices. The platform is now operational in 50 districts across 5 states.`,
      category: 'technology',
      impact: 'positive',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      source: 'Digital India Initiative',
      readTime: 6,
      tags: ['digital-mandi', 'technology', 'direct-selling']
    },
    {
      id: 5,
      title: "Cotton Export Restrictions Lifted",
      summary: `Government removes export restrictions on cotton, allowing farmers to access international markets. This move is expected to boost cotton prices by 8-10% in the coming weeks.`,
      category: 'trade',
      impact: 'positive',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      source: 'Export-Import Ministry',
      readTime: 4,
      tags: ['cotton', 'export', 'trade-policy']
    },
    {
      id: 6,
      title: "Pest Attack Warning for Rice Crops",
      summary: `Agricultural experts warn of potential pest attacks on rice crops due to high humidity levels. Farmers advised to take preventive measures and monitor crops closely.`,
      category: 'weather',
      impact: 'negative',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      source: 'Plant Protection Division',
      readTime: 3,
      tags: ['rice', 'pest-control', 'warning']
    }
  ];

  const filteredNews = mockNews?.filter(news => selectedCategory === 'all' || news?.category === selectedCategory)?.sort((a, b) => {
      if (sortBy === 'latest') return b?.timestamp - a?.timestamp;
      if (sortBy === 'oldest') return a?.timestamp - b?.timestamp;
      return 0; // relevance sorting would need more complex logic
    });

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
    if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
    return 'Just now';
  };

  const getImpactColor = (impact) => {
    switch (impact) {
      case 'positive': return 'text-success';
      case 'negative': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const getImpactIcon = (impact) => {
    switch (impact) {
      case 'positive': return 'TrendingUp';
      case 'negative': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'prices': return 'DollarSign';
      case 'policy': return 'FileText';
      case 'weather': return 'Cloud';
      case 'trade': return 'Globe';
      case 'technology': return 'Smartphone';
      default: return 'Newspaper';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'prices': return 'bg-primary/10 text-primary';
      case 'policy': return 'bg-secondary/10 text-secondary';
      case 'weather': return 'bg-accent/10 text-accent';
      case 'trade': return 'bg-success/10 text-success';
      case 'technology': return 'bg-warning/10 text-warning';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="bg-card rounded-lg border border-border shadow-organic">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <h2 className="text-xl font-heading font-semibold text-card-foreground">
              Market News & Updates
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Stay informed about market trends and policy changes
            </p>
          </div>
          
          <div className="flex items-center space-x-2">
            <Select
              options={categoryOptions}
              value={selectedCategory}
              onChange={setSelectedCategory}
              className="w-40"
            />
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={setSortBy}
              className="w-36"
            />
          </div>
        </div>
      </div>
      {/* News List */}
      <div className="divide-y divide-border">
        {filteredNews?.map((news) => (
          <article key={news?.id} className="p-6 hover:bg-muted/30 transition-agricultural">
            <div className="flex items-start space-x-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getCategoryColor(news?.category)}`}>
                <Icon name={getCategoryIcon(news?.category)} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-card-foreground text-lg leading-tight">
                    {news?.title}
                  </h3>
                  <div className={`flex items-center space-x-1 ml-4 ${getImpactColor(news?.impact)}`}>
                    <Icon name={getImpactIcon(news?.impact)} size={16} />
                  </div>
                </div>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  {news?.summary}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{getTimeAgo(news?.timestamp)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Building" size={12} />
                      <span>{news?.source}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="BookOpen" size={12} />
                      <span>{news?.readTime} min read</span>
                    </div>
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="ExternalLink"
                    iconSize={14}
                    className="text-primary hover:text-primary"
                  >
                    Read More
                  </Button>
                </div>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {news?.tags?.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      {filteredNews?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Newspaper" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No news found for the selected category</p>
        </div>
      )}
      {/* Load More */}
      {filteredNews?.length > 0 && (
        <div className="p-6 border-t border-border text-center">
          <Button
            variant="outline"
            size="default"
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={16}
          >
            Load More News
          </Button>
        </div>
      )}
    </div>
  );
};

export default MarketNews;