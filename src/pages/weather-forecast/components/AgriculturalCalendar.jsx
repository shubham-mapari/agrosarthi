import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AgriculturalCalendar = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [selectedActivity, setSelectedActivity] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const labels = {
    en: {
      agriculturalCalendar: "Agricultural Calendar",
      recommendedActivities: "Recommended Activities",
      weatherBased: "Weather-Based Recommendations",
      optimal: "Optimal",
      caution: "Caution",
      avoid: "Avoid",
      viewDetails: "View Details",
      close: "Close",
      conditions: "Conditions",
      timing: "Best Timing",
      precautions: "Precautions"
    },
    hi: {
      agriculturalCalendar: "कृषि कैलेंडर",
      recommendedActivities: "अनुशंसित गतिविधियां",
      weatherBased: "मौसम आधारित सुझाव",
      optimal: "उत्तम",
      caution: "सावधानी",
      avoid: "बचें",
      viewDetails: "विवरण देखें",
      close: "बंद करें",
      conditions: "स्थितियां",
      timing: "सर्वोत्तम समय",
      precautions: "सावधानियां"
    },
    pa: {
      agriculturalCalendar: "ਖੇਤੀਬਾੜੀ ਕੈਲੰਡਰ",
      recommendedActivities: "ਸਿਫਾਰਸ਼ ਕੀਤੀਆਂ ਗਤੀਵਿਧੀਆਂ",
      weatherBased: "ਮੌਸਮ ਅਧਾਰਿਤ ਸਿਫਾਰਸ਼ਾਂ",
      optimal: "ਸਰਵੋਤਮ",
      caution: "ਸਾਵਧਾਨੀ",
      avoid: "ਬਚੋ",
      viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",
      close: "ਬੰਦ ਕਰੋ",
      conditions: "ਸਥਿਤੀਆਂ",
      timing: "ਸਭ ਤੋਂ ਵਧੀਆ ਸਮਾਂ",
      precautions: "ਸਾਵਧਾਨੀਆਂ"
    },
    mr: {
      agriculturalCalendar: "कृषी दिनदर्शिका",
      recommendedActivities: "शिफारस केलेल्या क्रिया",
      weatherBased: "हवामान आधारित शिफारसी",
      optimal: "उत्तम",
      caution: "सावधगिरी",
      avoid: "टाळा",
      viewDetails: "तपशील पहा",
      close: "बंद करा",
      conditions: "परिस्थिती",
      timing: "सर्वोत्तम वेळ",
      precautions: "खबरदारी"
    }
  };

  const agriculturalActivities = [
    {
      id: 1,
      activity: "Land Preparation",
      activityTranslations: {
        en: "Land Preparation",
        hi: "भूमि तैयारी",
        pa: "ਜ਼ਮੀਨ ਦੀ ਤਿਆਰੀ",
        mr: "जमीन तयारी"
      },
      status: "optimal",
      icon: "Tractor",
      weatherCondition: "Dry weather expected for next 3 days",
      timing: "Early morning (6-10 AM)",
      conditions: `Soil moisture: 15-20%\nTemperature: 20-30°C\nWind speed: &lt;15 km/h`,
      precautions: [
        "Avoid working on waterlogged fields",
        "Check soil moisture before plowing",
        "Maintain proper tractor speed"
      ],
      crops: ["Wheat", "Rice", "Cotton"]
    },
    {
      id: 2,
      activity: "Sowing/Planting",
      activityTranslations: {
        en: "Sowing/Planting",
        hi: "बुआई/रोपण",
        pa: "ਬੀਜਾਈ/ਰੋਪਣ",
        mr: "पेरणी/लागवड"
      },
      status: "caution",
      icon: "Sprout",
      weatherCondition: "Rain expected in 2 days - plan accordingly",
      timing: "Morning (7-11 AM) or Evening (4-6 PM)",
      conditions: `Soil temperature: 18-25°C\nSoil moisture: 60-70%\nNo rain for 24-48 hours after sowing`,
      precautions: [
        "Ensure proper seed depth",
        "Check weather forecast before sowing",
        "Prepare drainage if rain expected"
      ],
      crops: ["Wheat", "Mustard", "Peas"]
    },
    {
      id: 3,
      activity: "Fertilizer Application",
      activityTranslations: {
        en: "Fertilizer Application",
        hi: "उर्वरक प्रयोग",
        pa: "ਖਾਦ ਪਾਉਣਾ",
        mr: "खत वापरणे"
      },
      status: "optimal",
      icon: "Droplets",
      weatherCondition: "Ideal conditions for nutrient absorption",
      timing: "Early morning (6-9 AM)",
      conditions: `Humidity: 60-80%\nTemperature: 15-25°C\nNo strong winds`,
      precautions: [
        "Apply before irrigation or light rain",
        "Avoid application during hot hours",
        "Use protective equipment"
      ],
      crops: ["All crops"]
    },
    {
      id: 4,
      activity: "Pest Control Spraying",
      activityTranslations: {
        en: "Pest Control Spraying",
        hi: "कीट नियंत्रण छिड़काव",
        pa: "ਕੀੜੇ ਨਿਯੰਤਰਣ ਛਿੜਕਾਅ",
        mr: "कीड नियंत्रण फवारणी"
      },
      status: "avoid",
      icon: "Bug",
      weatherCondition: "High winds and rain expected - postpone spraying",
      timing: "Early morning (5-8 AM) or Late evening (6-8 PM)",
      conditions: `Wind speed: &lt;10 km/h\nTemperature: &lt;30°C\nNo rain for 4-6 hours after spraying`,
      precautions: [
        "Check wind direction before spraying",
        "Avoid spraying during flowering",
        "Use recommended dosage only"
      ],
      crops: ["Rice", "Cotton", "Vegetables"]
    },
    {
      id: 5,
      activity: "Irrigation",
      activityTranslations: {
        en: "Irrigation",
        hi: "सिंचाई",
        pa: "ਸਿੰਚਾਈ",
        mr: "पाणी पिणे"
      },
      status: "caution",
      icon: "Droplet",
      weatherCondition: "Rain expected - monitor soil moisture",
      timing: "Early morning (5-8 AM) or Evening (5-7 PM)",
      conditions: `Soil moisture: &lt;50%\nTemperature: &lt;35°C\nLow evaporation rate`,
      precautions: [
        "Check soil moisture before irrigation",
        "Avoid over-watering",
        "Ensure proper drainage"
      ],
      crops: ["All crops"]
    },
    {
      id: 6,
      activity: "Harvesting",
      activityTranslations: {
        en: "Harvesting",
        hi: "कटाई",
        pa: "ਵਾਢੀ",
        mr: "कापणी"
      },
      status: "avoid",
      icon: "Wheat",
      weatherCondition: "Heavy rain expected - delay harvesting",
      timing: "Morning (8-12 PM) when dew has dried",
      conditions: `Crop moisture: 12-14%\nDry weather for 2-3 days\nNo strong winds`,
      precautions: [
        "Ensure crops are properly dried",
        "Check weather forecast",
        "Prepare storage facilities"
      ],
      crops: ["Wheat", "Rice", "Corn"]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'optimal':
        return 'success';
      case 'caution':
        return 'warning';
      case 'avoid':
        return 'error';
      default:
        return 'accent';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'optimal':
        return labels?.[currentLanguage]?.optimal;
      case 'caution':
        return labels?.[currentLanguage]?.caution;
      case 'avoid':
        return labels?.[currentLanguage]?.avoid;
      default:
        return '';
    }
  };

  const handleActivityClick = (activity) => {
    setSelectedActivity(selectedActivity?.id === activity?.id ? null : activity);
  };

  return (
    <div className="bg-card rounded-xl border border-border shadow-organic p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-bold text-card-foreground">
          {labels?.[currentLanguage]?.agriculturalCalendar}
        </h2>
        <div className="text-sm text-muted-foreground">
          {labels?.[currentLanguage]?.weatherBased}
        </div>
      </div>
      <div className="space-y-4">
        {agriculturalActivities?.map((activity) => (
          <div key={activity?.id} className="border border-border rounded-lg overflow-hidden">
            <div 
              className="p-4 cursor-pointer hover:bg-muted/50 transition-agricultural"
              onClick={() => handleActivityClick(activity)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 bg-${getStatusColor(activity?.status)}/10 rounded-lg flex items-center justify-center`}>
                    <Icon 
                      name={activity?.icon} 
                      size={20} 
                      className={`text-${getStatusColor(activity?.status)}`} 
                    />
                  </div>
                  
                  <div>
                    <h3 className="text-lg font-medium text-card-foreground">
                      {activity?.activityTranslations?.[currentLanguage]}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {activity?.weatherCondition}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <span className={`px-3 py-1 text-sm font-medium bg-${getStatusColor(activity?.status)}/20 text-${getStatusColor(activity?.status)} rounded-full`}>
                    {getStatusLabel(activity?.status)}
                  </span>
                  
                  <Icon 
                    name={selectedActivity?.id === activity?.id ? "ChevronUp" : "ChevronDown"} 
                    size={20} 
                    className="text-muted-foreground" 
                  />
                </div>
              </div>
            </div>

            {selectedActivity?.id === activity?.id && (
              <div className="border-t border-border p-4 bg-muted/20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {labels?.[currentLanguage]?.timing}
                    </h4>
                    <p className="text-sm text-muted-foreground mb-4">
                      {activity?.timing}
                    </p>

                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {labels?.[currentLanguage]?.conditions}
                    </h4>
                    <div className="text-sm text-muted-foreground whitespace-pre-line">
                      {activity?.conditions}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {labels?.[currentLanguage]?.precautions}
                    </h4>
                    <ul className="space-y-2">
                      {activity?.precautions?.map((precaution, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm text-muted-foreground">
                          <Icon name="AlertCircle" size={14} className="mt-0.5 flex-shrink-0 text-warning" />
                          <span>{precaution}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-4">
                      <h4 className="text-sm font-medium text-card-foreground mb-2">
                        Suitable Crops
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {activity?.crops?.map((crop, index) => (
                          <span 
                            key={index}
                            className="px-2 py-1 text-xs bg-accent/20 text-accent rounded-full"
                          >
                            {crop}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-4 pt-4 border-t border-border">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelectedActivity(null)}
                    className="transition-agricultural"
                  >
                    {labels?.[currentLanguage]?.close}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AgriculturalCalendar;