import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import PriceTable from './components/PriceTable';
import MandiList from './components/MandiList';
import PriceChart from './components/PriceChart';
import PriceAlerts from './components/PriceAlerts';
import MarketNews from './components/MarketNews';
import MarketComparison from './components/MarketComparison';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const MarketPricesPage = () => {
  const [activeTab, setActiveTab] = useState('prices');
  const [selectedCommodity, setSelectedCommodity] = useState(null);
  const [selectedMandi, setSelectedMandi] = useState(null);
  const [priceAlerts, setPriceAlerts] = useState([]);
  const [currentLanguage, setCurrentLanguage] = useState('en');

  // Mock data for commodities
  const mockCommodities = [
    {
      id: 'wheat',
      name: 'Wheat',
      variety: 'HD-2967',
      category: 'cereals',
      currentPrice: 2150,
      previousPrice: 2050,
      change: 4.9,
      volume: 15420,
      unit: 'quintal'
    },
    {
      id: 'rice',
      name: 'Rice',
      variety: 'Basmati 1121',
      category: 'cereals',
      currentPrice: 4200,
      previousPrice: 4350,
      change: -3.4,
      volume: 8750,
      unit: 'quintal'
    },
    {
      id: 'maize',
      name: 'Maize',
      variety: 'Yellow Corn',
      category: 'cereals',
      currentPrice: 1850,
      previousPrice: 1820,
      change: 1.6,
      volume: 12300,
      unit: 'quintal'
    },
    {
      id: 'sugarcane',
      name: 'Sugarcane',
      variety: 'Co-238',
      category: 'cash-crops',
      currentPrice: 350,
      previousPrice: 340,
      change: 2.9,
      volume: 25600,
      unit: 'quintal'
    },
    {
      id: 'cotton',
      name: 'Cotton',
      variety: 'Bt Cotton',
      category: 'cash-crops',
      currentPrice: 5800,
      previousPrice: 5650,
      change: 2.7,
      volume: 4200,
      unit: 'quintal'
    },
    {
      id: 'soybean',
      name: 'Soybean',
      variety: 'JS-335',
      category: 'pulses',
      currentPrice: 4100,
      previousPrice: 4250,
      change: -3.5,
      volume: 6800,
      unit: 'quintal'
    },
    {
      id: 'tomato',
      name: 'Tomato',
      variety: 'Hybrid',
      category: 'vegetables',
      currentPrice: 2800,
      previousPrice: 2200,
      change: 27.3,
      volume: 3400,
      unit: 'quintal'
    },
    {
      id: 'onion',
      name: 'Onion',
      variety: 'Red Onion',
      category: 'vegetables',
      currentPrice: 1200,
      previousPrice: 1450,
      change: -17.2,
      volume: 8900,
      unit: 'quintal'
    }
  ];

  // Mock data for mandis
  const mockMandis = [
    {
      id: 1,
      name: 'Khanna Mandi',
      location: 'Khanna, Punjab',
      distance: 12,
      rating: 4.5,
      avgPrice: 2100,
      commodityCount: 25,
      hours: '6:00 AM - 2:00 PM',
      phone: '+91-98765-43210',
      status: 'open',
      coordinates: { lat: 30.7046, lng: 76.2219 },
      facilities: ['parking', 'weighing', 'storage'],
      specialties: ['Wheat', 'Rice', 'Cotton']
    },
    {
      id: 2,
      name: 'Ludhiana Grain Market',
      location: 'Ludhiana, Punjab',
      distance: 25,
      rating: 4.2,
      avgPrice: 2080,
      commodityCount: 30,
      hours: '5:30 AM - 1:30 PM',
      phone: '+91-98765-43211',
      status: 'open',
      coordinates: { lat: 30.9010, lng: 75.8573 },
      facilities: ['parking', 'weighing', 'storage', 'cold-storage'],
      specialties: ['Wheat', 'Maize', 'Sugarcane']
    },
    {
      id: 3,
      name: 'Jalandhar Agricultural Market',
      location: 'Jalandhar, Punjab',
      distance: 35,
      rating: 4.0,
      avgPrice: 2050,
      commodityCount: 22,
      hours: '6:00 AM - 2:00 PM',
      phone: '+91-98765-43212',
      status: 'closing_soon',
      coordinates: { lat: 31.3260, lng: 75.5762 },
      facilities: ['parking', 'weighing'],
      specialties: ['Rice', 'Cotton', 'Vegetables']
    },
    {
      id: 4,
      name: 'Amritsar Mandi',
      location: 'Amritsar, Punjab',
      distance: 45,
      rating: 4.3,
      avgPrice: 2120,
      commodityCount: 28,
      hours: '5:00 AM - 1:00 PM',
      phone: '+91-98765-43213',
      status: 'open',
      coordinates: { lat: 31.6340, lng: 74.8723 },
      facilities: ['parking', 'weighing', 'storage'],
      specialties: ['Wheat', 'Rice', 'Pulses']
    },
    {
      id: 5,
      name: 'Patiala Grain Market',
      location: 'Patiala, Punjab',
      distance: 18,
      rating: 3.8,
      avgPrice: 2070,
      commodityCount: 20,
      hours: '6:30 AM - 2:30 PM',
      phone: '+91-98765-43214',
      status: 'closed',
      coordinates: { lat: 30.3398, lng: 76.3869 },
      facilities: ['parking', 'weighing'],
      specialties: ['Wheat', 'Maize']
    }
  ];

  // Mock price history data
  const mockPriceHistory = [
    { date: '2024-09-01', price: 2000, volume: 12000, change: 0 },
    { date: '2024-09-02', price: 2020, volume: 13500, change: 1.0 },
    { date: '2024-09-03', price: 2010, volume: 11800, change: -0.5 },
    { date: '2024-09-04', price: 2040, volume: 14200, change: 1.5 },
    { date: '2024-09-05', price: 2060, volume: 15600, change: 1.0 },
    { date: '2024-09-06', price: 2050, volume: 14800, change: -0.5 },
    { date: '2024-09-07', price: 2080, volume: 16200, change: 1.5 },
    { date: '2024-09-08', price: 2100, volume: 15900, change: 1.0 },
    { date: '2024-09-09', price: 2090, volume: 14500, change: -0.5 },
    { date: '2024-09-10', price: 2120, volume: 16800, change: 1.4 },
    { date: '2024-09-11', price: 2130, volume: 17200, change: 0.5 },
    { date: '2024-09-12', price: 2140, volume: 16500, change: 0.5 },
    { date: '2024-09-13', price: 2150, volume: 15420, change: 0.5 }
  ];

  const tabs = [
    { id: 'prices', label: 'Price Table', icon: 'Table' },
    { id: 'mandis', label: 'Nearby Mandis', icon: 'MapPin' },
    { id: 'charts', label: 'Price Trends', icon: 'TrendingUp' },
    { id: 'alerts', label: 'Price Alerts', icon: 'Bell' },
    { id: 'news', label: 'Market News', icon: 'Newspaper' },
    { id: 'compare', label: 'Compare Markets', icon: 'BarChart3' }
  ];

  useEffect(() => {
    // Load saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Load saved price alerts
    const savedAlerts = localStorage.getItem('price-alerts');
    if (savedAlerts) {
      setPriceAlerts(JSON.parse(savedAlerts));
    }
  }, []);

  const handleCreateAlert = (alert) => {
    const newAlerts = [...priceAlerts, alert];
    setPriceAlerts(newAlerts);
    localStorage.setItem('price-alerts', JSON.stringify(newAlerts));
  };

  const handleDeleteAlert = (alertId) => {
    const newAlerts = priceAlerts?.filter(alert => alert?.id !== alertId);
    setPriceAlerts(newAlerts);
    localStorage.setItem('price-alerts', JSON.stringify(newAlerts));
  };

  const handleToggleAlert = (alertId) => {
    const newAlerts = priceAlerts?.map(alert =>
      alert?.id === alertId ? { ...alert, isActive: !alert?.isActive } : alert
    );
    setPriceAlerts(newAlerts);
    localStorage.setItem('price-alerts', JSON.stringify(newAlerts));
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'prices':
        return (
          <PriceTable
            commodities={mockCommodities}
            onCommoditySelect={setSelectedCommodity}
            selectedCommodity={selectedCommodity}
          />
        );
      case 'mandis':
        return (
          <MandiList
            mandis={mockMandis}
            selectedMandi={selectedMandi}
            onMandiSelect={setSelectedMandi}
          />
        );
      case 'charts':
        return (
          <PriceChart
            selectedCommodity={selectedCommodity}
            priceHistory={mockPriceHistory}
          />
        );
      case 'alerts':
        return (
          <PriceAlerts
            alerts={priceAlerts}
            onCreateAlert={handleCreateAlert}
            onDeleteAlert={handleDeleteAlert}
            onToggleAlert={handleToggleAlert}
          />
        );
      case 'news':
        return <MarketNews />;
      case 'compare':
        return (
          <MarketComparison
            mandis={mockMandis}
            commodities={mockCommodities}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      <main className="container mx-auto px-4 py-6">
        {/* Page Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={24} className="text-primary" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold text-foreground">
                Market Prices
              </h1>
              <p className="text-muted-foreground">
                Real-time commodity prices and market information
              </p>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} className="text-success" />
                <span className="text-sm text-muted-foreground">Markets Open</span>
              </div>
              <p className="text-xl font-bold text-card-foreground mt-1">
                {mockMandis?.filter(m => m?.status === 'open')?.length}
              </p>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Package" size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Commodities</span>
              </div>
              <p className="text-xl font-bold text-card-foreground mt-1">
                {mockCommodities?.length}
              </p>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Bell" size={16} className="text-warning" />
                <span className="text-sm text-muted-foreground">Active Alerts</span>
              </div>
              <p className="text-xl font-bold text-card-foreground mt-1">
                {priceAlerts?.filter(alert => alert?.isActive)?.length}
              </p>
            </div>
            
            <div className="bg-card rounded-lg border border-border p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} className="text-accent" />
                <span className="text-sm text-muted-foreground">Last Updated</span>
              </div>
              <p className="text-sm font-medium text-card-foreground mt-1">
                {new Date()?.toLocaleTimeString('en-IN', { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mb-6">
          <div className="border-b border-border">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-agricultural ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-muted-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-6">
          {renderTabContent()}
        </div>

        {/* Quick Actions */}
        <div className="fixed bottom-20 left-4 z-40">
          <div className="flex flex-col space-y-2">
            <Button
              variant="secondary"
              size="lg"
              iconName="RefreshCw"
              iconSize={20}
              className="w-12 h-12 rounded-full shadow-organic-lg"
              onClick={() => window.location?.reload()}
            />
            <Button
              variant="secondary"
              size="lg"
              iconName="Download"
              iconSize={20}
              className="w-12 h-12 rounded-full shadow-organic-lg"
              onClick={() => {
                // Mock download functionality
                alert('Price report download started');
              }}
            />
          </div>
        </div>
      </main>
      <VoiceAssistant />
    </div>
  );
};

export default MarketPricesPage;