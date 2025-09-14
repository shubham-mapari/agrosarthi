import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherForecastChart = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [activeChart, setActiveChart] = useState('temperature');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      forecast: "7-Day Forecast",
      temperature: "Temperature",
      rainfall: "Rainfall",
      humidity: "Humidity",
      high: "High",
      low: "Low",
      precipitation: "Precipitation",
      humidityLevel: "Humidity Level"
    },
    hi: {
      forecast: "7-दिन का पूर्वानुमान",
      temperature: "तापमान",
      rainfall: "वर्षा",
      humidity: "आर्द्रता",
      high: "अधिकतम",
      low: "न्यूनतम",
      precipitation: "वर्षा",
      humidityLevel: "आर्द्रता स्तर"
    },
    pa: {
      forecast: "7-ਦਿਨ ਦਾ ਪੂਰਵਾਨੁਮਾਨ",
      temperature: "ਤਾਪਮਾਨ",
      rainfall: "ਬਰਸਾਤ",
      humidity: "ਨਮੀ",
      high: "ਉੱਚ",
      low: "ਘੱਟ",
      precipitation: "ਬਰਸਾਤ",
      humidityLevel: "ਨਮੀ ਦਾ ਪੱਧਰ"
    },
    mr: {
      forecast: "7-दिवसांचा अंदाज",
      temperature: "तापमान",
      rainfall: "पाऊस",
      humidity: "आर्द्रता",
      high: "जास्त",
      low: "कमी",
      precipitation: "पर्जन्य",
      humidityLevel: "आर्द्रता पातळी"
    }
  };

  const forecastData = [
    {
      day: "Mon",
      date: "14/09",
      high: 32,
      low: 22,
      rainfall: 0,
      humidity: 65,
      condition: "Sunny",
      icon: "Sun"
    },
    {
      day: "Tue",
      date: "15/09",
      high: 30,
      low: 20,
      rainfall: 5,
      humidity: 70,
      condition: "Partly Cloudy",
      icon: "CloudSun"
    },
    {
      day: "Wed",
      date: "16/09",
      high: 28,
      low: 18,
      rainfall: 15,
      humidity: 80,
      condition: "Rainy",
      icon: "CloudRain"
    },
    {
      day: "Thu",
      date: "17/09",
      high: 26,
      low: 16,
      rainfall: 25,
      humidity: 85,
      condition: "Heavy Rain",
      icon: "CloudRain"
    },
    {
      day: "Fri",
      date: "18/09",
      high: 29,
      low: 19,
      rainfall: 8,
      humidity: 75,
      condition: "Cloudy",
      icon: "Cloud"
    },
    {
      day: "Sat",
      date: "19/09",
      high: 31,
      low: 21,
      rainfall: 2,
      humidity: 68,
      condition: "Partly Cloudy",
      icon: "CloudSun"
    },
    {
      day: "Sun",
      date: "20/09",
      high: 33,
      low: 23,
      rainfall: 0,
      humidity: 60,
      condition: "Sunny",
      icon: "Sun"
    }
  ];

  const chartTabs = [
    { id: 'temperature', label: labels?.[currentLanguage]?.temperature, icon: 'Thermometer' },
    { id: 'rainfall', label: labels?.[currentLanguage]?.rainfall, icon: 'CloudRain' },
    { id: 'humidity', label: labels?.[currentLanguage]?.humidity, icon: 'Droplets' }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-card border border-border rounded-lg shadow-organic-lg p-3">
          <p className="text-sm font-medium text-card-foreground mb-2">
            {data?.day}, {data?.date}
          </p>
          {activeChart === 'temperature' && (
            <>
              <p className="text-sm text-muted-foreground">
                {labels?.[currentLanguage]?.high}: <span className="text-error font-medium">{data?.high}°C</span>
              </p>
              <p className="text-sm text-muted-foreground">
                {labels?.[currentLanguage]?.low}: <span className="text-accent font-medium">{data?.low}°C</span>
              </p>
            </>
          )}
          {activeChart === 'rainfall' && (
            <p className="text-sm text-muted-foreground">
              {labels?.[currentLanguage]?.precipitation}: <span className="text-accent font-medium">{data?.rainfall} mm</span>
            </p>
          )}
          {activeChart === 'humidity' && (
            <p className="text-sm text-muted-foreground">
              {labels?.[currentLanguage]?.humidityLevel}: <span className="text-accent font-medium">{data?.humidity}%</span>
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    switch (activeChart) {
      case 'temperature':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="high" 
                stroke="var(--color-error)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-error)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
              <Line 
                type="monotone" 
                dataKey="low" 
                stroke="var(--color-accent)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-accent)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      case 'rainfall':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar 
                dataKey="rainfall" 
                fill="var(--color-accent)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'humidity':
        return (
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={forecastData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                dataKey="day" 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
              />
              <YAxis 
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                domain={[0, 100]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="humidity" 
                stroke="var(--color-secondary)" 
                strokeWidth={3}
                dot={{ fill: 'var(--color-secondary)', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-card-foreground">
          {labels?.[currentLanguage]?.forecast}
        </h2>
        
        {/* Chart Type Tabs */}
        <div className="flex bg-muted rounded-lg p-1">
          {chartTabs?.map((tab) => (
            <Button
              key={tab?.id}
              variant={activeChart === tab?.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setActiveChart(tab?.id)}
              iconName={tab?.icon}
              iconPosition="left"
              iconSize={16}
              className="transition-agricultural"
            >
              <span className="hidden sm:inline">{tab?.label}</span>
            </Button>
          ))}
        </div>
      </div>
      {/* Chart Container */}
      <div className="w-full h-80 mb-6">
        {renderChart()}
      </div>
      {/* Daily Forecast Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
        {forecastData?.map((day, index) => (
          <div 
            key={index}
            className="bg-muted/50 rounded-lg p-3 text-center hover:bg-muted/70 transition-agricultural cursor-pointer"
          >
            <div className="text-sm font-medium text-card-foreground mb-2">
              {day?.day}
            </div>
            <div className="text-xs text-muted-foreground mb-3">
              {day?.date}
            </div>
            <div className="flex justify-center mb-3">
              <Icon name={day?.icon} size={24} className="text-accent" />
            </div>
            <div className="text-sm font-bold text-card-foreground mb-1">
              {day?.high}°
            </div>
            <div className="text-xs text-muted-foreground">
              {day?.low}°
            </div>
            {day?.rainfall > 0 && (
              <div className="text-xs text-accent mt-1">
                {day?.rainfall}mm
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherForecastChart;