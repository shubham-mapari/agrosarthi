import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AlertsPanel = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Mock alerts data
    const mockAlerts = [
      {
        id: 1,
        type: 'weather',
        severity: 'high',
        icon: 'CloudRain',
        color: 'text-red-600',
        bgColor: 'bg-red-50',
        borderColor: 'border-red-200',
        labels: {
          en: { title: 'Heavy Rain Alert', message: 'Heavy rainfall expected in next 24 hours. Protect crops from waterlogging.' },
          hi: { title: 'भारी बारिश चेतावनी', message: 'अगले 24 घंटों में भारी बारिश की संभावना। फसलों को जलभराव से बचाएं।' },
          pa: { title: 'ਭਾਰੀ ਮੀਂਹ ਚੇਤਾਵਨੀ', message: 'ਅਗਲੇ 24 ਘੰਟਿਆਂ ਵਿੱਚ ਭਾਰੀ ਮੀਂਹ ਦੀ ਸੰਭਾਵਨਾ। ਫਸਲਾਂ ਨੂੰ ਪਾਣੀ ਭਰਨ ਤੋਂ ਬਚਾਓ।' },
          mr: { title: 'मुसळधार पाऊस इशारा', message: 'पुढील 24 तासांत मुसळधार पावसाची शक्यता. पिकांना पाणी साचण्यापासून वाचवा.' }
        },
        timestamp: new Date(Date.now() - 1800000) // 30 minutes ago
      },
      {
        id: 2,
        type: 'pest',
        severity: 'medium',
        icon: 'Bug',
        color: 'text-orange-600',
        bgColor: 'bg-orange-50',
        borderColor: 'border-orange-200',
        labels: {
          en: { title: 'Pest Risk Alert', message: 'High humidity conditions favorable for pest development. Monitor crops closely.' },
          hi: { title: 'कीट जोखिम चेतावनी', message: 'उच्च आर्द्रता कीट विकास के लिए अनुकूल। फसलों की बारीकी से निगरानी करें।' },
          pa: { title: 'ਕੀੜੇ ਜੋਖਮ ਚੇਤਾਵਨੀ', message: 'ਉੱਚ ਨਮੀ ਕੀੜਿਆਂ ਦੇ ਵਿਕਾਸ ਲਈ ਅਨੁਕੂਲ। ਫਸਲਾਂ ਦੀ ਨੇੜਿਓਂ ਨਿਗਰਾਨੀ ਕਰੋ।' },
          mr: { title: 'कीड धोका इशारा', message: 'उच्च आर्द्रता कीटकांच्या विकासासाठी अनुकूल. पिकांचे बारकाईने निरीक्षण करा.' }
        },
        timestamp: new Date(Date.now() - 3600000) // 1 hour ago
      },
      {
        id: 3,
        type: 'market',
        severity: 'low',
        icon: 'TrendingUp',
        color: 'text-green-600',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200',
        labels: {
          en: { title: 'Price Update', message: 'Wheat prices increased by 5% in nearby mandis. Good time to sell.' },
          hi: { title: 'मूल्य अपडेट', message: 'नजदीकी मंडियों में गेहूं की कीमतें 5% बढ़ीं। बेचने का अच्छा समय।' },
          pa: { title: 'ਕੀਮਤ ਅਪਡੇਟ', message: 'ਨੇੜਲੇ ਮੰਡੀਆਂ ਵਿੱਚ ਕਣਕ ਦੀਆਂ ਕੀਮਤਾਂ 5% ਵਧੀਆਂ। ਵੇਚਣ ਦਾ ਚੰਗਾ ਸਮਾਂ।' },
          mr: { title: 'किंमत अपडेट', message: 'जवळच्या मंडीत गव्हाच्या किमती 5% वाढल्या. विकण्याची चांगली वेळ.' }
        },
        timestamp: new Date(Date.now() - 7200000) // 2 hours ago
      }
    ];

    setAlerts(mockAlerts);
  }, []);

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now - timestamp) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `${diffInMinutes}m ago`;
    } else {
      const diffInHours = Math.floor(diffInMinutes / 60);
      return `${diffInHours}h ago`;
    }
  };

  const dismissAlert = (alertId) => {
    setAlerts(alerts?.filter(alert => alert?.id !== alertId));
  };

  const labels = {
    en: { title: 'Recent Alerts', noAlerts: 'No active alerts' },
    hi: { title: 'हाल की चेतावनियां', noAlerts: 'कोई सक्रिय चेतावनी नहीं' },
    pa: { title: 'ਹਾਲ ਦੀਆਂ ਚੇਤਾਵਨੀਆਂ', noAlerts: 'ਕੋਈ ਸਰਗਰਮ ਚੇਤਾਵਨੀ ਨਹੀਂ' },
    mr: { title: 'अलीकडील इशारे', noAlerts: 'कोणतेही सक्रिय इशारे नाहीत' }
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-organic">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-card-foreground">
          {labels?.[currentLanguage]?.title}
        </h3>
        <Icon name="Bell" size={20} className="text-accent" />
      </div>
      {alerts?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="CheckCircle" size={48} className="text-green-500 mx-auto mb-2" />
          <p className="text-muted-foreground">{labels?.[currentLanguage]?.noAlerts}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {alerts?.map((alert) => (
            <div
              key={alert?.id}
              className={`${alert?.bgColor} ${alert?.borderColor} border rounded-lg p-4 transition-agricultural`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon name={alert?.icon} size={20} className={alert?.color} />
                  <div className="flex-1 min-w-0">
                    <h4 className={`font-medium ${alert?.color} text-sm mb-1`}>
                      {alert?.labels?.[currentLanguage]?.title}
                    </h4>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {alert?.labels?.[currentLanguage]?.message}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500">
                        {formatTimeAgo(alert?.timestamp)}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dismissAlert(alert?.id)}
                  iconName="X"
                  iconSize={14}
                  className="text-gray-400 hover:text-gray-600 transition-agricultural ml-2"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AlertsPanel;