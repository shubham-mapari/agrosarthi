import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import WeatherForecastChart from './components/WeatherForecastChart';
import WeatherAlertsPanel from './components/WeatherAlertsPanel';
import AgriculturalCalendar from './components/AgriculturalCalendar';
import WeatherInsightsCard from './components/WeatherInsightsCard';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const WeatherForecast = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      pageTitle: "Weather Forecast - AgroSarthi",
      weatherForecast: "Weather Forecast",
      refreshData: "Refresh Data",
      lastUpdated: "Last updated",
      location: "Ludhiana, Punjab",
      comprehensive: "Comprehensive weather insights for smart farming decisions"
    },
    hi: {
      pageTitle: "मौसम पूर्वानुमान - एग्रोसार्थी",
      weatherForecast: "मौसम पूर्वानुमान",
      refreshData: "डेटा रीफ्रेश करें",
      lastUpdated: "अंतिम अपडेट",
      location: "लुधियाना, पंजाब",
      comprehensive: "स्मार्ट खेती के फैसलों के लिए व्यापक मौसम जानकारी"
    },
    pa: {
      pageTitle: "ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ - ਐਗਰੋਸਾਰਥੀ",
      weatherForecast: "ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ",
      refreshData: "ਡੇਟਾ ਰਿਫ੍ਰੈਸ਼ ਕਰੋ",
      lastUpdated: "ਆਖਰੀ ਅਪਡੇਟ",
      location: "ਲੁਧਿਆਣਾ, ਪੰਜਾਬ",
      comprehensive: "ਸਮਾਰਟ ਖੇਤੀ ਦੇ ਫੈਸਲਿਆਂ ਲਈ ਵਿਆਪਕ ਮੌਸਮ ਜਾਣਕਾਰੀ"
    },
    mr: {
      pageTitle: "हवामान अंदाज - एग्रोसार्थी",
      weatherForecast: "हवामान अंदाज",
      refreshData: "डेटा रिफ्रेश करा",
      lastUpdated: "शेवटचे अपडेट",
      location: "लुधियाना, पंजाब",
      comprehensive: "स्मार्ट शेतीच्या निर्णयांसाठी सर्वसमावेशक हवामान माहिती"
    }
  };

  const handleRefreshData = async () => {
    setIsRefreshing(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsRefreshing(false);
  };

  return (
    <>
      <Helmet>
        <title>{labels?.[currentLanguage]?.pageTitle}</title>
        <meta name="description" content={labels?.[currentLanguage]?.comprehensive} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <WeatherAlertBanner />
        
        <main className="container mx-auto px-4 py-6 space-y-6">
          {/* Page Header */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                {labels?.[currentLanguage]?.weatherForecast}
              </h1>
              <p className="text-muted-foreground">
                {labels?.[currentLanguage]?.comprehensive}
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Icon name="MapPin" size={14} />
                  <span>{labels?.[currentLanguage]?.location}</span>
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {labels?.[currentLanguage]?.lastUpdated}: 2 min ago
                </div>
              </div>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefreshData}
                loading={isRefreshing}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={16}
                className="transition-agricultural"
              >
                {labels?.[currentLanguage]?.refreshData}
              </Button>
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Left Column - Main Weather Data */}
            <div className="xl:col-span-2 space-y-6">
              {/* Current Weather */}
              <CurrentWeatherCard />
              
              {/* Weather Forecast Chart */}
              <WeatherForecastChart />
              
              {/* Weather Insights */}
              <WeatherInsightsCard />
            </div>

            {/* Right Column - Alerts and Calendar */}
            <div className="space-y-6">
              {/* Weather Alerts */}
              <WeatherAlertsPanel />
              
              {/* Agricultural Calendar */}
              <AgriculturalCalendar />
            </div>
          </div>

          {/* Mobile Optimization - Stack on smaller screens */}
          <div className="xl:hidden space-y-6">
            {/* Additional mobile-specific content if needed */}
          </div>
        </main>

        <VoiceAssistant />
      </div>
    </>
  );
};

export default WeatherForecast;