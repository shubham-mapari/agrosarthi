import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherInsightsCard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedInsight, setSelectedInsight] = useState(0);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      weatherInsights: "Weather Insights",
      aiPowered: "AI-Powered Analysis",
      cropImpact: "Crop Impact",
      recommendation: "Recommendation",
      confidence: "Confidence",
      viewAll: "View All Insights",
      previous: "Previous",
      next: "Next"
    },
    hi: {
      weatherInsights: "मौसम अंतर्दृष्टि",
      aiPowered: "एआई संचालित विश्लेषण",
      cropImpact: "फसल प्रभाव",
      recommendation: "सुझाव",
      confidence: "विश्वास",
      viewAll: "सभी अंतर्दृष्टि देखें",
      previous: "पिछला",
      next: "अगला"
    },
    pa: {
      weatherInsights: "ਮੌਸਮ ਸੂਝ",
      aiPowered: "ਏਆਈ ਸੰਚਾਲਿਤ ਵਿਸ਼ਲੇਸ਼ਣ",
      cropImpact: "ਫਸਲ ਪ੍ਰਭਾਵ",
      recommendation: "ਸਿਫਾਰਸ਼",
      confidence: "ਭਰੋਸਾ",
      viewAll: "ਸਾਰੀਆਂ ਸੂਝਾਂ ਵੇਖੋ",
      previous: "ਪਿਛਲਾ",
      next: "ਅਗਲਾ"
    },
    mr: {
      weatherInsights: "हवामान अंतर्दृष्टी",
      aiPowered: "एआय चालित विश्लेषण",
      cropImpact: "पीक प्रभाव",
      recommendation: "शिफारस",
      confidence: "आत्मविश्वास",
      viewAll: "सर्व अंतर्दृष्टी पहा",
      previous: "मागील",
      next: "पुढील"
    }
  };

  const weatherInsights = [
    {
      id: 1,
      title: "Optimal Growing Conditions",
      titleTranslations: {
        en: "Optimal Growing Conditions",
        hi: "इष्टतम बढ़ने की स्थिति",
        pa: "ਸਰਵੋਤਮ ਵਧਣ ਦੀਆਂ ਸਥਿਤੀਆਂ",
        mr: "इष्टतम वाढीची परिस्थिती"
      },
      insight: `Current weather pattern shows ideal conditions for crop growth with moderate temperatures (25-30°C) and adequate humidity (60-70%).\n\nThis combination promotes:\n• Enhanced photosynthesis\n• Optimal nutrient uptake\n• Reduced plant stress`,
      cropImpact: "Positive impact on wheat, rice, and cotton crops",
      recommendation: "Continue regular irrigation schedule and monitor for pest activity",
      confidence: 92,
      icon: "TrendingUp",
      color: "success",
      priority: "high"
    },
    {
      id: 2,
      title: "Rainfall Pattern Analysis",
      titleTranslations: {
        en: "Rainfall Pattern Analysis",
        hi: "वर्षा पैटर्न विश्लेषण",
        pa: "ਬਰਸਾਤ ਪੈਟਰਨ ਵਿਸ਼ਲੇਸ਼ਣ",
        mr: "पर्जन्य पद्धती विश्लेषण"
      },
      insight: `Upcoming rainfall (50-75mm) over next 48 hours will provide sufficient soil moisture for current crop stage.\n\nExpected benefits:\n• Reduced irrigation needs\n• Improved soil nutrient availability\n• Enhanced root development`,
      cropImpact: "Beneficial for all crops, especially newly planted ones",
      recommendation: "Postpone irrigation and prepare drainage systems",
      confidence: 87,
      icon: "CloudRain",
      color: "accent",
      priority: "medium"
    },
    {
      id: 3,
      title: "Temperature Stress Alert",
      titleTranslations: {
        en: "Temperature Stress Alert",
        hi: "तापमान तनाव चेतावनी",
        pa: "ਤਾਪਮਾਨ ਤਣਾਅ ਚੇਤਾਵਨੀ",
        mr: "तापमान ताण इशारा"
      },
      insight: `Temperature spike expected next week (35-38°C) may cause heat stress in sensitive crops.\n\nPotential impacts:\n• Reduced flowering in tomatoes\n• Increased water demand\n• Possible yield reduction if prolonged`,
      cropImpact: "High risk for vegetables and flowering crops",
      recommendation: "Increase irrigation frequency and provide shade protection",
      confidence: 78,
      icon: "Thermometer",
      color: "warning",
      priority: "high"
    },
    {
      id: 4,
      title: "Pest Development Risk",
      titleTranslations: {
        en: "Pest Development Risk",
        hi: "कीट विकास जोखिम",
        pa: "ਕੀੜੇ ਵਿਕਾਸ ਜੋਖਮ",
        mr: "कीड विकास धोका"
      },
      insight: `High humidity (80%+) combined with warm temperatures creates favorable conditions for pest multiplication.\n\nRisk factors:\n• Brown plant hopper in rice\n• Aphid population increase\n• Fungal disease development`,
      cropImpact: "Moderate to high risk for rice and wheat crops",
      recommendation: "Implement preventive pest control measures within 24-48 hours",
      confidence: 85,
      icon: "Bug",
      color: "error",
      priority: "high"
    }
  ];

  const handlePreviousInsight = () => {
    setSelectedInsight((prev) => 
      prev === 0 ? weatherInsights?.length - 1 : prev - 1
    );
  };

  const handleNextInsight = () => {
    setSelectedInsight((prev) => 
      prev === weatherInsights?.length - 1 ? 0 : prev + 1
    );
  };

  const currentInsight = weatherInsights?.[selectedInsight];

  const getColorClass = (color) => {
    switch (color) {
      case 'success':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'error':
        return 'text-error';
      case 'accent':
        return 'text-accent';
      default:
        return 'text-accent';
    }
  };

  const getBgColorClass = (color) => {
    switch (color) {
      case 'success':
        return 'bg-success/10';
      case 'warning':
        return 'bg-warning/10';
      case 'error':
        return 'bg-error/10';
      case 'accent':
        return 'bg-accent/10';
      default:
        return 'bg-accent/10';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-bold text-card-foreground">
            {labels?.[currentLanguage]?.weatherInsights}
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            {labels?.[currentLanguage]?.aiPowered}
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handlePreviousInsight}
            iconName="ChevronLeft"
            iconSize={16}
            className="transition-agricultural"
          />
          <span className="text-sm text-muted-foreground px-2">
            {selectedInsight + 1} / {weatherInsights?.length}
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleNextInsight}
            iconName="ChevronRight"
            iconSize={16}
            className="transition-agricultural"
          />
        </div>
      </div>
      <div className="space-y-6">
        {/* Main Insight Card */}
        <div className={`${getBgColorClass(currentInsight?.color)} rounded-lg p-4 border border-border`}>
          <div className="flex items-start space-x-4">
            <div className={`w-12 h-12 ${getBgColorClass(currentInsight?.color)} rounded-lg flex items-center justify-center border border-border`}>
              <Icon 
                name={currentInsight?.icon} 
                size={24} 
                className={getColorClass(currentInsight?.color)} 
              />
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-medium text-card-foreground">
                  {currentInsight?.titleTranslations?.[currentLanguage]}
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="text-xs text-muted-foreground">
                    {labels?.[currentLanguage]?.confidence}:
                  </span>
                  <span className={`text-sm font-medium ${getColorClass(currentInsight?.color)}`}>
                    {currentInsight?.confidence}%
                  </span>
                </div>
              </div>
              
              <div className="text-sm text-card-foreground whitespace-pre-line mb-4">
                {currentInsight?.insight}
              </div>
            </div>
          </div>
        </div>

        {/* Impact and Recommendation */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Target" size={16} className="text-accent" />
              <h4 className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.cropImpact}
              </h4>
            </div>
            <p className="text-sm text-muted-foreground">
              {currentInsight?.cropImpact}
            </p>
          </div>

          <div className="bg-muted/50 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Lightbulb" size={16} className="text-secondary" />
              <h4 className="text-sm font-medium text-card-foreground">
                {labels?.[currentLanguage]?.recommendation}
              </h4>
            </div>
            <p className="text-sm text-muted-foreground">
              {currentInsight?.recommendation}
            </p>
          </div>
        </div>

        {/* Insight Navigation Dots */}
        <div className="flex items-center justify-center space-x-2">
          {weatherInsights?.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedInsight(index)}
              className={`w-2 h-2 rounded-full transition-agricultural ${
                index === selectedInsight 
                  ? getColorClass(currentInsight?.color)?.replace('text-', 'bg-')
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherInsightsCard;