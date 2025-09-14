import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const AnalysisResults = ({ results, currentLanguage, onRequestExpert }) => {
  const labels = {
    en: {
      title: "Analysis Results",
      identified: "Identified Issue",
      confidence: "Confidence Level",
      severity: "Severity Level",
      description: "Description",
      symptoms: "Key Symptoms",
      causes: "Possible Causes",
      prevention: "Prevention Tips",
      expertBtn: "Consult Expert",
      shareBtn: "Share Results",
      saveBtn: "Save to History",
      high: "High",
      medium: "Medium",
      low: "Low",
      severe: "Severe",
      moderate: "Moderate",
      mild: "Mild"
    },
    hi: {
      title: "विश्लेषण परिणाम",
      identified: "पहचानी गई समस्या",
      confidence: "विश्वास स्तर",
      severity: "गंभीरता स्तर",
      description: "विवरण",
      symptoms: "मुख्य लक्षण",
      causes: "संभावित कारण",
      prevention: "रोकथाम के उपाय",
      expertBtn: "विशेषज्ञ से सलाह लें",
      shareBtn: "परिणाम साझा करें",
      saveBtn: "इतिहास में सहेजें",
      high: "उच्च",
      medium: "मध्यम",
      low: "कम",
      severe: "गंभीर",
      moderate: "मध्यम",
      mild: "हल्का"
    },
    pa: {
      title: "ਵਿਸ਼ਲੇਸ਼ਣ ਨਤੀਜੇ",
      identified: "ਪਛਾਣੀ ਗਈ ਸਮੱਸਿਆ",
      confidence: "ਭਰੋਸਾ ਪੱਧਰ",
      severity: "ਗੰਭੀਰਤਾ ਪੱਧਰ",
      description: "ਵੇਰਵਾ",
      symptoms: "ਮੁੱਖ ਲੱਛਣ",
      causes: "ਸੰਭਾਵਿਤ ਕਾਰਨ",
      prevention: "ਰੋਕਥਾਮ ਦੇ ਉਪਾਅ",
      expertBtn: "ਮਾਹਰ ਨਾਲ ਸਲਾਹ ਕਰੋ",
      shareBtn: "ਨਤੀਜੇ ਸਾਂਝੇ ਕਰੋ",
      saveBtn: "ਇਤਿਹਾਸ ਵਿੱਚ ਸੇਵ ਕਰੋ",
      high: "ਉੱਚ",
      medium: "ਮੱਧਮ",
      low: "ਘੱਟ",
      severe: "ਗੰਭੀਰ",
      moderate: "ਮੱਧਮ",
      mild: "ਹਲਕਾ"
    },
    mr: {
      title: "विश्लेषण परिणाम",
      identified: "ओळखली गेलेली समस्या",
      confidence: "विश्वास पातळी",
      severity: "तीव्रता पातळी",
      description: "वर्णन",
      symptoms: "मुख्य लक्षणे",
      causes: "संभाव्य कारणे",
      prevention: "प्रतिबंधक उपाय",
      expertBtn: "तज्ञाचा सल्ला घ्या",
      shareBtn: "परिणाम शेअर करा",
      saveBtn: "इतिहासात जतन करा",
      high: "उच्च",
      medium: "मध्यम",
      low: "कमी",
      severe: "गंभीर",
      moderate: "मध्यम",
      mild: "सौम्य"
    }
  };

  const currentLabels = labels?.[currentLanguage] || labels?.en;

  if (!results) {
    return null;
  }

  const getConfidenceColor = (level) => {
    if (level >= 80) return 'text-success';
    if (level >= 60) return 'text-warning';
    return 'text-error';
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'severe': case'गंभीर': case'ਗੰਭੀਰ':
        return 'text-error bg-error/10';
      case 'moderate': case'मध्यम': case'ਮੱਧਮ':
        return 'text-warning bg-warning/10';
      default:
        return 'text-success bg-success/10';
    }
  };

  const getConfidenceText = (level) => {
    if (level >= 80) return currentLabels?.high;
    if (level >= 60) return currentLabels?.medium;
    return currentLabels?.low;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground">
          {currentLabels?.title}
        </h2>
        <div className="flex items-center space-x-2">
          <Icon name="CheckCircle" size={20} className="text-success" />
          <span className="text-sm text-success font-medium">Analysis Complete</span>
        </div>
      </div>
      <div className="space-y-6">
        {/* Main Identification */}
        <div className="flex items-start space-x-4 p-4 bg-muted/30 rounded-lg">
          <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Icon name="Bug" size={24} className="text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-medium text-card-foreground mb-1">
              {currentLabels?.identified}
            </h3>
            <p className="text-lg font-semibold text-primary mb-2">
              {results?.name}
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <span className="text-muted-foreground">{currentLabels?.confidence}:</span>
                <span className={`font-medium ${getConfidenceColor(results?.confidence)}`}>
                  {results?.confidence}% ({getConfidenceText(results?.confidence)})
                </span>
              </div>
              <div className="flex items-center space-x-1">
                <span className="text-muted-foreground">{currentLabels?.severity}:</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(results?.severity)}`}>
                  {results?.severity}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Reference Images */}
        {results?.referenceImages && results?.referenceImages?.length > 0 && (
          <div>
            <h4 className="font-medium text-card-foreground mb-3">Reference Images</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {results?.referenceImages?.map((image, index) => (
                <div key={index} className="relative rounded-lg overflow-hidden bg-muted">
                  <Image
                    src={image?.url}
                    alt={`Reference ${index + 1}`}
                    className="w-full h-24 object-cover"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
                    <p className="text-xs text-white font-medium">{image?.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <div>
          <h4 className="font-medium text-card-foreground mb-2">{currentLabels?.description}</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {results?.description}
          </p>
        </div>

        {/* Key Symptoms */}
        {results?.symptoms && results?.symptoms?.length > 0 && (
          <div>
            <h4 className="font-medium text-card-foreground mb-2">{currentLabels?.symptoms}</h4>
            <ul className="space-y-1">
              {results?.symptoms?.map((symptom, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon name="Dot" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{symptom}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Possible Causes */}
        {results?.causes && results?.causes?.length > 0 && (
          <div>
            <h4 className="font-medium text-card-foreground mb-2">{currentLabels?.causes}</h4>
            <ul className="space-y-1">
              {results?.causes?.map((cause, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon name="Dot" size={16} className="text-warning mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{cause}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Prevention Tips */}
        {results?.preventionTips && results?.preventionTips?.length > 0 && (
          <div>
            <h4 className="font-medium text-card-foreground mb-2">{currentLabels?.prevention}</h4>
            <ul className="space-y-1">
              {results?.preventionTips?.map((tip, index) => (
                <li key={index} className="flex items-start space-x-2 text-sm">
                  <Icon name="Dot" size={16} className="text-success mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
          <Button
            variant="default"
            onClick={onRequestExpert}
            iconName="MessageCircle"
            iconPosition="left"
            iconSize={16}
            className="flex-1"
          >
            {currentLabels?.expertBtn}
          </Button>
          
          <Button
            variant="outline"
            iconName="Share"
            iconPosition="left"
            iconSize={16}
          >
            {currentLabels?.shareBtn}
          </Button>
          
          <Button
            variant="outline"
            iconName="Bookmark"
            iconPosition="left"
            iconSize={16}
          >
            {currentLabels?.saveBtn}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisResults;