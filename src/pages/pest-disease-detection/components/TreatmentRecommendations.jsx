import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TreatmentRecommendations = ({ treatments, currentLanguage, onSetReminder }) => {
  const [selectedTreatment, setSelectedTreatment] = useState(null);
  const [expandedTreatment, setExpandedTreatment] = useState(null);

  const labels = {
    en: {
      title: "Treatment Recommendations",
      subtitle: "Choose the best treatment option for your crop",
      organic: "Organic Solutions",
      chemical: "Chemical Solutions",
      application: "Application Method",
      dosage: "Dosage",
      frequency: "Frequency",
      safety: "Safety Precautions",
      cost: "Estimated Cost",
      effectiveness: "Effectiveness",
      timeToResult: "Time to See Results",
      setReminder: "Set Reminder",
      selectTreatment: "Select This Treatment",
      viewDetails: "View Details",
      hideDetails: "Hide Details",
      perAcre: "per acre",
      days: "days",
      high: "High",
      medium: "Medium",
      low: "Low"
    },
    hi: {
      title: "उपचार सुझाव",
      subtitle: "अपनी फसल के लिए सबसे अच्छा उपचार विकल्प चुनें",
      organic: "जैविक समाधान",
      chemical: "रासायनिक समाधान",
      application: "प्रयोग विधि",
      dosage: "मात्रा",
      frequency: "आवृत्ति",
      safety: "सुरक्षा सावधानियां",
      cost: "अनुमानित लागत",
      effectiveness: "प्रभावशीलता",
      timeToResult: "परिणाम दिखने का समय",
      setReminder: "रिमाइंडर सेट करें",
      selectTreatment: "यह उपचार चुनें",
      viewDetails: "विवरण देखें",
      hideDetails: "विवरण छुपाएं",
      perAcre: "प्रति एकड़",
      days: "दिन",
      high: "उच्च",
      medium: "मध्यम",
      low: "कम"
    },
    pa: {
      title: "ਇਲਾਜ ਸਿਫਾਰਸ਼ਾਂ",
      subtitle: "ਆਪਣੀ ਫਸਲ ਲਈ ਸਭ ਤੋਂ ਵਧੀਆ ਇਲਾਜ ਵਿਕਲਪ ਚੁਣੋ",
      organic: "ਜੈਵਿਕ ਹੱਲ",
      chemical: "ਰਸਾਇਣਕ ਹੱਲ",
      application: "ਵਰਤੋਂ ਦਾ ਤਰੀਕਾ",
      dosage: "ਮਾਤਰਾ",
      frequency: "ਬਾਰੰਬਾਰਤਾ",
      safety: "ਸੁਰੱਖਿਆ ਸਾਵਧਾਨੀਆਂ",
      cost: "ਅਨੁਮਾਨਿਤ ਲਾਗਤ",
      effectiveness: "ਪ੍ਰਭਾਵਸ਼ੀਲਤਾ",
      timeToResult: "ਨਤੀਜੇ ਦਿਖਣ ਦਾ ਸਮਾਂ",
      setReminder: "ਰਿਮਾਈਂਡਰ ਸੈੱਟ ਕਰੋ",
      selectTreatment: "ਇਹ ਇਲਾਜ ਚੁਣੋ",
      viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",
      hideDetails: "ਵੇਰਵੇ ਲੁਕਾਓ",
      perAcre: "ਪ੍ਰਤੀ ਏਕੜ",
      days: "ਦਿਨ",
      high: "ਉੱਚ",
      medium: "ਮੱਧਮ",
      low: "ਘੱਟ"
    },
    mr: {
      title: "उपचार शिफारसी",
      subtitle: "आपल्या पिकासाठी सर्वोत्तम उपचार पर्याय निवडा",
      organic: "सेंद्रिय उपाय",
      chemical: "रासायनिक उपाय",
      application: "वापराची पद्धत",
      dosage: "मात्रा",
      frequency: "वारंवारता",
      safety: "सुरक्षा खबरदारी",
      cost: "अंदाजित खर्च",
      effectiveness: "प्रभावीता",
      timeToResult: "परिणाम दिसण्याची वेळ",
      setReminder: "रिमाइंडर सेट करा",
      selectTreatment: "हा उपचार निवडा",
      viewDetails: "तपशील पहा",
      hideDetails: "तपशील लपवा",
      perAcre: "प्रति एकर",
      days: "दिवस",
      high: "उच्च",
      medium: "मध्यम",
      low: "कमी"
    }
  };

  const currentLabels = labels?.[currentLanguage] || labels?.en;

  if (!treatments || treatments?.length === 0) {
    return null;
  }

  const getEffectivenessColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'high': case'उच्च': case'ਉੱਚ':
        return 'text-success bg-success/10';
      case 'medium': case'मध्यम': case'ਮੱਧਮ':
        return 'text-warning bg-warning/10';
      default:
        return 'text-muted-foreground bg-muted/30';
    }
  };

  const getTreatmentIcon = (type) => {
    return type === 'organic' ? 'Leaf' : 'Beaker';
  };

  const handleTreatmentSelect = (treatment) => {
    setSelectedTreatment(treatment);
  };

  const toggleDetails = (treatmentId) => {
    setExpandedTreatment(expandedTreatment === treatmentId ? null : treatmentId);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
      <div className="mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground mb-2">
          {currentLabels?.title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {currentLabels?.subtitle}
        </p>
      </div>
      <div className="space-y-4">
        {treatments?.map((treatment) => (
          <div
            key={treatment?.id}
            className={`border rounded-lg p-4 transition-agricultural ${
              selectedTreatment?.id === treatment?.id
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  treatment?.type === 'organic' ? 'bg-success/10' : 'bg-primary/10'
                }`}>
                  <Icon 
                    name={getTreatmentIcon(treatment?.type)} 
                    size={20} 
                    className={treatment?.type === 'organic' ? 'text-success' : 'text-primary'} 
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <h3 className="font-medium text-card-foreground">{treatment?.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      treatment?.type === 'organic' ? 'bg-success/10 text-success' : 'bg-primary/10 text-primary'
                    }`}>
                      {treatment?.type === 'organic' ? currentLabels?.organic : currentLabels?.chemical}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{treatment?.description}</p>
                  
                  <div className="flex flex-wrap items-center gap-4 text-xs">
                    <div className="flex items-center space-x-1">
                      <Icon name="Target" size={12} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{currentLabels?.effectiveness}:</span>
                      <span className={`px-1.5 py-0.5 rounded text-xs font-medium ${getEffectivenessColor(treatment?.effectiveness)}`}>
                        {treatment?.effectiveness}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} className="text-muted-foreground" />
                      <span className="text-muted-foreground">{treatment?.timeToResult} {currentLabels?.days}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="IndianRupee" size={12} className="text-muted-foreground" />
                      <span className="text-muted-foreground">₹{treatment?.cost} {currentLabels?.perAcre}</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleDetails(treatment?.id)}
                  iconName={expandedTreatment === treatment?.id ? "ChevronUp" : "ChevronDown"}
                  iconPosition="right"
                  iconSize={16}
                >
                  {expandedTreatment === treatment?.id ? currentLabels?.hideDetails : currentLabels?.viewDetails}
                </Button>
              </div>
            </div>

            {/* Expanded Details */}
            {expandedTreatment === treatment?.id && (
              <div className="border-t border-border pt-4 mt-4 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {currentLabels?.application}
                    </h4>
                    <p className="text-sm text-muted-foreground">{treatment?.applicationMethod}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {currentLabels?.dosage}
                    </h4>
                    <p className="text-sm text-muted-foreground">{treatment?.dosage}</p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {currentLabels?.frequency}
                    </h4>
                    <p className="text-sm text-muted-foreground">{treatment?.frequency}</p>
                  </div>
                </div>

                {treatment?.safetyPrecautions && treatment?.safetyPrecautions?.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-card-foreground mb-2">
                      {currentLabels?.safety}
                    </h4>
                    <ul className="space-y-1">
                      {treatment?.safetyPrecautions?.map((precaution, index) => (
                        <li key={index} className="flex items-start space-x-2 text-sm">
                          <Icon name="AlertTriangle" size={12} className="text-warning mt-0.5 flex-shrink-0" />
                          <span className="text-muted-foreground">{precaution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    variant={selectedTreatment?.id === treatment?.id ? "default" : "outline"}
                    onClick={() => handleTreatmentSelect(treatment)}
                    iconName="Check"
                    iconPosition="left"
                    iconSize={16}
                    className="flex-1"
                  >
                    {currentLabels?.selectTreatment}
                  </Button>
                  
                  <Button
                    variant="outline"
                    onClick={() => onSetReminder(treatment)}
                    iconName="Bell"
                    iconPosition="left"
                    iconSize={16}
                  >
                    {currentLabels?.setReminder}
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {selectedTreatment && (
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={16} className="text-primary" />
            <span className="text-sm font-medium text-primary">Selected Treatment</span>
          </div>
          <p className="text-sm text-muted-foreground">
            You have selected <strong>{selectedTreatment?.name}</strong> for treatment. 
            Follow the application guidelines and safety precautions carefully.
          </p>
        </div>
      )}
    </div>
  );
};

export default TreatmentRecommendations;