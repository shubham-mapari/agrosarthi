import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const WeatherAlertBanner = () => {
  const [alerts, setAlerts] = useState([]);
  const [currentAlert, setCurrentAlert] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Mock weather alerts - in real app, this would come from weather API
  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      severity: 'high',
      title: 'Heavy Rainfall Alert',
      message: 'Heavy rainfall expected in next 24 hours. Protect crops and avoid field work.',
      icon: 'CloudRain',
      action: 'View Weather',
      timestamp: new Date(),
      location: 'Your Area'
    },
    {
      id: 2,
      type: 'pest',
      severity: 'medium',
      title: 'Pest Risk Alert',
      message: 'High humidity conditions favorable for pest development. Monitor crops closely.',
      icon: 'Bug',
      action: 'Pest Control',
      timestamp: new Date(),
      location: 'Your Area'
    }
  ];

  useEffect(() => {
    // Simulate fetching alerts
    const fetchAlerts = () => {
      // In real app, this would be an API call
      const activeAlerts = mockAlerts?.filter(alert => {
        const alertTime = new Date(alert.timestamp);
        const now = new Date();
        const hoursDiff = (now - alertTime) / (1000 * 60 * 60);
        return hoursDiff < 24; // Show alerts from last 24 hours
      });
      
      setAlerts(activeAlerts);
      setIsVisible(activeAlerts?.length > 0);
    };

    fetchAlerts();
    
    // Auto-refresh alerts every 30 minutes
    const interval = setInterval(fetchAlerts, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (alerts?.length > 1) {
      const timer = setInterval(() => {
        setCurrentAlert((prev) => (prev + 1) % alerts?.length);
      }, 5000); // Rotate alerts every 5 seconds
      
      return () => clearInterval(timer);
    }
  }, [alerts?.length]);

  const handleDismiss = () => {
    setIsVisible(false);
    localStorage.setItem('dismissed-alerts', JSON.stringify(alerts?.map(a => a?.id)));
  };

  const handleAlertAction = (alert) => {
    if (alert?.action === 'View Weather') {
      window.location.href = '/weather-forecast';
    } else if (alert?.action === 'Pest Control') {
      window.location.href = '/pest-disease-detection';
    }
  };

  const getAlertStyles = (type, severity) => {
    const baseStyles = 'border-l-4 transition-agricultural';
    
    if (type === 'warning') {
      return severity === 'high' 
        ? `${baseStyles} bg-error/10 border-error text-error-foreground`
        : `${baseStyles} bg-warning/10 border-warning text-warning-foreground`;
    } else if (type === 'pest') {
      return `${baseStyles} bg-secondary/10 border-secondary text-secondary-foreground`;
    }
    
    return `${baseStyles} bg-accent/10 border-accent text-accent-foreground`;
  };

  const getAlertIcon = (type, severity) => {
    if (type === 'warning' && severity === 'high') {
      return 'AlertTriangle';
    }
    return 'Info';
  };

  if (!isVisible || alerts?.length === 0) {
    return null;
  }

  const alert = alerts?.[currentAlert];

  return (
    <div className={`${getAlertStyles(alert?.type, alert?.severity)} px-4 py-3 mx-4 mt-2 rounded-lg shadow-organic`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3 flex-1 min-w-0">
          <div className="flex-shrink-0">
            <Icon 
              name={alert?.icon || getAlertIcon(alert?.type, alert?.severity)} 
              size={20} 
              className="text-current" 
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h4 className="text-sm font-medium text-current truncate">
                {alert?.title}
              </h4>
              {alerts?.length > 1 && (
                <span className="text-xs bg-current/20 px-2 py-0.5 rounded-full">
                  {currentAlert + 1}/{alerts?.length}
                </span>
              )}
            </div>
            <p className="text-sm text-current/80 mt-0.5 line-clamp-2">
              {alert?.message}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2 ml-4">
          {alert?.action && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleAlertAction(alert)}
              className="text-current hover:bg-current/10 transition-agricultural"
            >
              {alert?.action}
            </Button>
          )}
          
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDismiss}
            iconName="X"
            iconSize={16}
            className="text-current hover:bg-current/10 transition-agricultural"
          />
        </div>
      </div>
      {alerts?.length > 1 && (
        <div className="flex space-x-1 mt-2">
          {alerts?.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-agricultural ${
                index === currentAlert ? 'bg-current' : 'bg-current/30'
              }`}
              style={{ width: `${100 / alerts?.length}%` }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherAlertBanner;