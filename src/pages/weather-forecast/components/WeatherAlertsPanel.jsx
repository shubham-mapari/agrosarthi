import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherAlertsPanel = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [expandedAlert, setExpandedAlert] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      weatherAlerts: "Weather Alerts",
      activeAlerts: "Active Alerts",
      recommendations: "Recommendations",
      viewDetails: "View Details",
      dismiss: "Dismiss",
      high: "High Priority",
      medium: "Medium Priority",
      low: "Low Priority",
      noAlerts: "No active weather alerts",
      allClear: "Weather conditions are favorable for farming activities"
    },
    hi: {
      weatherAlerts: "मौसम चेतावनी",
      activeAlerts: "सक्रिय चेतावनी",
      recommendations: "सुझाव",
      viewDetails: "विवरण देखें",
      dismiss: "खारिज करें",
      high: "उच्च प्राथमिकता",
      medium: "मध्यम प्राथमिकता",
      low: "कम प्राथमिकता",
      noAlerts: "कोई सक्रिय मौसम चेतावनी नहीं",
      allClear: "मौसम की स्थिति खेती की गतिविधियों के लिए अनुकूल है"
    },
    pa: {
      weatherAlerts: "ਮੌਸਮ ਚੇਤਾਵਨੀ",
      activeAlerts: "ਸਰਗਰਮ ਚੇਤਾਵਨੀ",
      recommendations: "ਸਿਫਾਰਸ਼ਾਂ",
      viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",
      dismiss: "ਰੱਦ ਕਰੋ",
      high: "ਉੱਚ ਤਰਜੀਹ",
      medium: "ਮੱਧਮ ਤਰਜੀਹ",
      low: "ਘੱਟ ਤਰਜੀਹ",
      noAlerts: "ਕੋਈ ਸਰਗਰਮ ਮੌਸਮ ਚੇਤਾਵਨੀ ਨਹੀਂ",
      allClear: "ਮੌਸਮ ਦੀ ਸਥਿਤੀ ਖੇਤੀ ਦੀਆਂ ਗਤੀਵਿਧੀਆਂ ਲਈ ਅਨੁਕੂਲ ਹੈ"
    },
    mr: {
      weatherAlerts: "हवामान इशारे",
      activeAlerts: "सक्रिय इशारे",
      recommendations: "शिफारसी",
      viewDetails: "तपशील पहा",
      dismiss: "नाकारा",
      high: "उच्च प्राधान्य",
      medium: "मध्यम प्राधान्य",
      low: "कमी प्राधान्य",
      noAlerts: "कोणतेही सक्रिय हवामान इशारे नाहीत",
      allClear: "हवामान परिस्थिती शेतीच्या कामांसाठी अनुकूल आहे"
    }
  };

  const weatherAlerts = [
    {
      id: 1,
      type: "heavy_rain",
      severity: "high",
      title: "Heavy Rainfall Warning",
      titleTranslations: {
        en: "Heavy Rainfall Warning",
        hi: "भारी वर्षा चेतावनी",
        pa: "ਭਾਰੀ ਬਰਸਾਤ ਚੇਤਾਵਨੀ",
        mr: "मुसळधार पावसाचा इशारा"
      },
      message: `Heavy rainfall expected from 16th-17th September. Rainfall intensity: 50-75mm in 24 hours.\n\nImmediate Actions Required:\n• Ensure proper drainage in fields\n• Protect stored crops from moisture\n• Avoid field operations during rain\n• Check irrigation channels for blockages`,
      icon: "CloudRain",
      color: "error",
      timestamp: "2 hours ago",
      validUntil: "17th Sep, 11:59 PM",
      affectedCrops: ["Rice", "Wheat", "Cotton"],
      recommendations: [
        "Postpone harvesting activities",
        "Apply fungicide spray after rain stops",
        "Ensure proper field drainage"
      ]
    },
    {
      id: 2,
      type: "pest_risk",
      severity: "medium",
      title: "Pest Development Risk",
      titleTranslations: {
        en: "Pest Development Risk",
        hi: "कीट विकास जोखिम",
        pa: "ਕੀੜੇ ਵਿਕਾਸ ਜੋਖਮ",
        mr: "कीड विकास धोका"
      },
      message: `High humidity (80%+) and warm temperatures create favorable conditions for pest development.\n\nMonitor for:\n• Brown plant hopper in rice fields\n• Aphids in wheat crops\n• Bollworm in cotton\n\nPreventive measures recommended within 48 hours.`,
      icon: "Bug",
      color: "warning",
      timestamp: "4 hours ago",
      validUntil: "20th Sep, 6:00 AM",
      affectedCrops: ["Rice", "Wheat", "Cotton"],
      recommendations: [
        "Increase field monitoring frequency",
        "Prepare pest control measures",
        "Check crop health daily"
      ]
    },
    {
      id: 3,
      type: "wind_alert",
      severity: "low",
      title: "Strong Wind Advisory",
      titleTranslations: {
        en: "Strong Wind Advisory",
        hi: "तेज हवा सलाह",
        pa: "ਤੇਜ਼ ਹਵਾ ਸਲਾਹ",
        mr: "जोरदार वाऱ्याचा सल्ला"
      },
      message: `Wind speeds of 25-35 km/h expected tomorrow morning.\n\nPrecautions:\n• Secure loose farming equipment\n• Support tall crops if needed\n• Avoid spraying operations during windy conditions`,
      icon: "Wind",
      color: "secondary",
      timestamp: "6 hours ago",
      validUntil: "15th Sep, 2:00 PM",
      affectedCrops: ["All crops"],
      recommendations: [
        "Secure equipment and materials",
        "Postpone spraying activities",
        "Check crop support structures"
      ]
    }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'error';
      case 'medium':
        return 'warning';
      case 'low':
        return 'secondary';
      default:
        return 'accent';
    }
  };

  const getSeverityLabel = (severity) => {
    switch (severity) {
      case 'high':
        return labels?.[currentLanguage]?.high;
      case 'medium':
        return labels?.[currentLanguage]?.medium;
      case 'low':
        return labels?.[currentLanguage]?.low;
      default:
        return '';
    }
  };

  const handleToggleExpand = (alertId) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  const handleDismissAlert = (alertId) => {
    // In real app, this would update the alerts state
    console.log('Dismissing alert:', alertId);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-card-foreground">
          {labels?.[currentLanguage]?.weatherAlerts}
        </h2>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-error rounded-full animate-pulse"></div>
          <span className="text-sm text-muted-foreground">
            {labels?.[currentLanguage]?.activeAlerts}: {weatherAlerts?.length}
          </span>
        </div>
      </div>
      {weatherAlerts?.length === 0 ? (
        <div className="text-center py-8">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-2">
            {labels?.[currentLanguage]?.noAlerts}
          </h3>
          <p className="text-muted-foreground">
            {labels?.[currentLanguage]?.allClear}
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {weatherAlerts?.map((alert) => (
            <div 
              key={alert?.id}
              className={`border-l-4 border-${getSeverityColor(alert?.severity)} bg-${getSeverityColor(alert?.severity)}/5 rounded-lg p-4 transition-agricultural`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <div className={`flex-shrink-0 w-10 h-10 bg-${getSeverityColor(alert?.severity)}/10 rounded-lg flex items-center justify-center`}>
                    <Icon 
                      name={alert?.icon} 
                      size={20} 
                      className={`text-${getSeverityColor(alert?.severity)}`} 
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-medium text-card-foreground">
                        {alert?.titleTranslations?.[currentLanguage]}
                      </h3>
                      <span className={`px-2 py-1 text-xs font-medium bg-${getSeverityColor(alert?.severity)}/20 text-${getSeverityColor(alert?.severity)} rounded-full`}>
                        {getSeverityLabel(alert?.severity)}
                      </span>
                    </div>
                    
                    <div className="text-sm text-muted-foreground mb-3">
                      {expandedAlert === alert?.id ? (
                        <div className="whitespace-pre-line">
                          {alert?.message}
                        </div>
                      ) : (
                        <div className="line-clamp-2">
                          {alert?.message?.split('\n')?.[0]}
                        </div>
                      )}
                    </div>

                    {expandedAlert === alert?.id && (
                      <div className="space-y-3 mt-4">
                        <div>
                          <h4 className="text-sm font-medium text-card-foreground mb-2">
                            {labels?.[currentLanguage]?.recommendations}:
                          </h4>
                          <ul className="space-y-1">
                            {alert?.recommendations?.map((rec, index) => (
                              <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                                <Icon name="ArrowRight" size={14} className="mt-0.5 flex-shrink-0" />
                                <span>{rec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
                          <span>Valid until: {alert?.validUntil}</span>
                          <span>Updated: {alert?.timestamp}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center space-x-2 ml-4">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleToggleExpand(alert?.id)}
                    className="transition-agricultural"
                  >
                    {expandedAlert === alert?.id ? labels?.[currentLanguage]?.dismiss : labels?.[currentLanguage]?.viewDetails}
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDismissAlert(alert?.id)}
                    iconName="X"
                    iconSize={16}
                    className="transition-agricultural"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WeatherAlertsPanel;