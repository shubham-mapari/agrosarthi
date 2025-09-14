import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherCard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const weatherData = {
    current: {
      temperature: 28,
      condition: "Partly Cloudy",
      humidity: 65,
      windSpeed: 12,
      icon: "CloudSun"
    },
    forecast: [
      { day: "Today", high: 32, low: 22, icon: "CloudSun", condition: "Partly Cloudy" },
      { day: "Tomorrow", high: 30, low: 20, icon: "CloudRain", condition: "Light Rain" },
      { day: "Day 3", high: 29, low: 19, icon: "Sun", condition: "Sunny" }
    ]
  };

  const labels = {
    en: {
      title: "Weather Forecast",
      current: "Current Weather",
      humidity: "Humidity",
      wind: "Wind Speed",
      viewFull: "View Full Forecast",
      high: "High",
      low: "Low"
    },
    hi: {
      title: "मौसम पूर्वानुमान",
      current: "वर्तमान मौसम",
      humidity: "नमी",
      wind: "हवा की गति",
      viewFull: "पूरा पूर्वानुमान देखें",
      high: "अधिकतम",
      low: "न्यूनतम"
    },
    pa: {
      title: "ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ",
      current: "ਮੌਜੂਦਾ ਮੌਸਮ",
      humidity: "ਨਮੀ",
      wind: "ਹਵਾ ਦੀ ਗਤੀ",
      viewFull: "ਪੂਰਾ ਪੂਰਵਾਨੁਮਾਨ ਦੇਖੋ",
      high: "ਵੱਧ ਤੋਂ ਵੱਧ",
      low: "ਘੱਟ ਤੋਂ ਘੱਟ"
    },
    mr: {
      title: "हवामान अंदाज",
      current: "सध्याचे हवामान",
      humidity: "आर्द्रता",
      wind: "वाऱ्याचा वेग",
      viewFull: "संपूर्ण अंदाज पहा",
      high: "कमाल",
      low: "किमान"
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-organic">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-card-foreground">
          {labels?.[currentLanguage]?.title}
        </h3>
        <Icon name="Cloud" size={20} className="text-accent" />
      </div>
      {/* Current Weather */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <Icon name={weatherData?.current?.icon} size={32} className="text-accent" />
            <div>
              <div className="text-2xl font-bold text-card-foreground">
                {weatherData?.current?.temperature}°C
              </div>
              <div className="text-sm text-muted-foreground">
                {weatherData?.current?.condition}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Icon name="Droplets" size={16} className="text-blue-500" />
            <span className="text-muted-foreground">{labels?.[currentLanguage]?.humidity}:</span>
            <span className="font-medium text-card-foreground">{weatherData?.current?.humidity}%</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Wind" size={16} className="text-gray-500" />
            <span className="text-muted-foreground">{labels?.[currentLanguage]?.wind}:</span>
            <span className="font-medium text-card-foreground">{weatherData?.current?.windSpeed} km/h</span>
          </div>
        </div>
      </div>
      {/* 3-Day Forecast */}
      <div className="space-y-3 mb-4">
        {weatherData?.forecast?.map((day, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
            <div className="flex items-center space-x-3">
              <Icon name={day?.icon} size={20} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">{day?.day}</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <span className="font-medium text-card-foreground">{day?.high}°</span>
              <span className="text-muted-foreground">{day?.low}°</span>
            </div>
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        size="sm"
        fullWidth
        onClick={() => navigate('/weather-forecast')}
        iconName="ArrowRight"
        iconPosition="right"
        iconSize={16}
        className="transition-agricultural"
      >
        {labels?.[currentLanguage]?.viewFull}
      </Button>
    </div>
  );
};

export default WeatherCard;