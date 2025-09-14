import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeCard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);

    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const greetings = {
    en: {
      morning: "Good Morning",
      afternoon: "Good Afternoon", 
      evening: "Good Evening",
      farmer: "Farmer",
      welcome: "Welcome back to your farming dashboard"
    },
    hi: {
      morning: "सुप्रभात",
      afternoon: "नमस्कार",
      evening: "शुभ संध्या",
      farmer: "किसान जी",
      welcome: "आपके कृषि डैशबोर्ड में वापस स्वागत है"
    },
    pa: {
      morning: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
      afternoon: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
      evening: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ",
      farmer: "ਕਿਸਾਨ ਜੀ",
      welcome: "ਤੁਹਾਡੇ ਖੇਤੀ ਡੈਸ਼ਬੋਰਡ ਵਿੱਚ ਵਾਪਸ ਜੀ ਆਇਆਂ ਨੂੰ"
    },
    mr: {
      morning: "सुप्रभात",
      afternoon: "नमस्कार",
      evening: "शुभ संध्या",
      farmer: "शेतकरी जी",
      welcome: "आपल्या शेती डॅशबोर्डमध्ये परत स्वागत आहे"
    }
  };

  const getTimeBasedGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return greetings?.[currentLanguage]?.morning;
    if (hour < 17) return greetings?.[currentLanguage]?.afternoon;
    return greetings?.[currentLanguage]?.evening;
  };

  const formatTime = () => {
    return currentTime?.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = () => {
    return currentTime?.toLocaleDateString('en-IN', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-gradient-to-r from-primary to-accent rounded-xl p-6 text-white shadow-organic-lg">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Icon name="User" size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-heading font-bold">
                {getTimeBasedGreeting()}, {greetings?.[currentLanguage]?.farmer}!
              </h1>
              <p className="text-white/80 text-sm">
                {greetings?.[currentLanguage]?.welcome}
              </p>
            </div>
          </div>
        </div>
        
        <div className="text-right">
          <div className="text-white/90 text-sm font-medium">
            {formatTime()}
          </div>
          <div className="text-white/70 text-xs">
            {formatDate()}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center space-x-4 text-sm">
        <div className="flex items-center space-x-1">
          <Icon name="MapPin" size={16} className="text-white/80" />
          <span className="text-white/90">Punjab, India</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon name="Sprout" size={16} className="text-white/80" />
          <span className="text-white/90">5 acres • Wheat, Rice</span>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;