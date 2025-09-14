import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const CurrentWeatherCard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      currentWeather: "Current Weather",
      feelsLike: "Feels like",
      humidity: "Humidity",
      windSpeed: "Wind Speed",
      rainfall: "Rainfall",
      pressure: "Pressure",
      visibility: "Visibility",
      uvIndex: "UV Index",
      lastUpdated: "Last updated",
      location: "Your Location"
    },
    hi: {
      currentWeather: "वर्तमान मौसम",
      feelsLike: "महसूस होता है",
      humidity: "आर्द्रता",
      windSpeed: "हवा की गति",
      rainfall: "वर्षा",
      pressure: "दबाव",
      visibility: "दृश्यता",
      uvIndex: "यूवी इंडेक्स",
      lastUpdated: "अंतिम अपडेट",
      location: "आपका स्थान"
    },
    pa: {
      currentWeather: "ਮੌਜੂਦਾ ਮੌਸਮ",
      feelsLike: "ਮਹਿਸੂਸ ਹੁੰਦਾ ਹੈ",
      humidity: "ਨਮੀ",
      windSpeed: "ਹਵਾ ਦੀ ਗਤੀ",
      rainfall: "ਬਰਸਾਤ",
      pressure: "ਦਬਾਅ",
      visibility: "ਦਿੱਖ",
      uvIndex: "ਯੂਵੀ ਇੰਡੈਕਸ",
      lastUpdated: "ਆਖਰੀ ਅਪਡੇਟ",
      location: "ਤੁਹਾਡਾ ਸਥਾਨ"
    },
    mr: {
      currentWeather: "सध्याचे हवामान",
      feelsLike: "वाटते",
      humidity: "आर्द्रता",
      windSpeed: "वाऱ्याचा वेग",
      rainfall: "पाऊस",
      pressure: "दाब",
      visibility: "दृश्यता",
      uvIndex: "यूव्ही इंडेक्स",
      lastUpdated: "शेवटचे अपडेट",
      location: "तुमचे स्थान"
    }
  };

  const currentWeatherData = {
    location: "Ludhiana, Punjab",
    temperature: 28,
    feelsLike: 32,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    rainfall: 0,
    pressure: 1013,
    visibility: 10,
    uvIndex: 6,
    lastUpdated: "2 minutes ago",
    icon: "CloudSun"
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-card-foreground">
          {labels?.[currentLanguage]?.currentWeather}
        </h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="MapPin" size={16} />
          <span>{labels?.[currentLanguage]?.location}</span>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Main Weather Display */}
        <div className="flex items-center space-x-4">
          <div className="flex-shrink-0">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name={currentWeatherData?.icon} size={40} className="text-accent" />
            </div>
          </div>
          <div>
            <div className="text-4xl font-bold text-card-foreground mb-1">
              {currentWeatherData?.temperature}°C
            </div>
            <div className="text-lg text-muted-foreground mb-1">
              {currentWeatherData?.condition}
            </div>
            <div className="text-sm text-muted-foreground">
              {labels?.[currentLanguage]?.feelsLike} {currentWeatherData?.feelsLike}°C
            </div>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Droplets" size={16} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.humidity}
              </span>
            </div>
            <div className="text-lg font-bold text-card-foreground">
              {currentWeatherData?.humidity}%
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Wind" size={16} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.windSpeed}
              </span>
            </div>
            <div className="text-lg font-bold text-card-foreground">
              {currentWeatherData?.windSpeed} km/h
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="CloudRain" size={16} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.rainfall}
              </span>
            </div>
            <div className="text-lg font-bold text-card-foreground">
              {currentWeatherData?.rainfall} mm
            </div>
          </div>

          <div className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Gauge" size={16} className="text-accent" />
              <span className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.pressure}
              </span>
            </div>
            <div className="text-lg font-bold text-card-foreground">
              {currentWeatherData?.pressure} hPa
            </div>
          </div>
        </div>
      </div>
      {/* Additional Details */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={14} />
            <span>{labels?.[currentLanguage]?.visibility}: {currentWeatherData?.visibility} km</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Sun" size={14} />
            <span>{labels?.[currentLanguage]?.uvIndex}: {currentWeatherData?.uvIndex}</span>
          </div>
        </div>
        <div className="flex items-center space-x-1 text-sm text-muted-foreground">
          <Icon name="Clock" size={14} />
          <span>{labels?.[currentLanguage]?.lastUpdated} {currentWeatherData?.lastUpdated}</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;