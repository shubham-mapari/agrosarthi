import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecommendationsCard = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const recommendations = [
    {
      id: 1,
      type: 'fertilizer',
      priority: 'high',
      icon: 'Beaker',
      color: 'text-green-600',
      labels: {
        en: {
          title: 'Apply Nitrogen Fertilizer',
          description: 'Based on soil analysis, apply 50kg/acre nitrogen fertilizer for wheat crop.',
          action: 'View Details'
        },
        hi: {
          title: 'नाइट्रोजन उर्वरक डालें',
          description: 'मिट्टी विश्लेषण के आधार पर, गेहूं की फसल के लिए 50 किग्रा/एकड़ नाइट्रोजन उर्वरक डालें।',
          action: 'विवरण देखें'
        },
        pa: {
          title: 'ਨਾਈਟ੍ਰੋਜਨ ਖਾਦ ਪਾਓ',
          description: 'ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ ਦੇ ਆਧਾਰ ਤੇ, ਕਣਕ ਦੀ ਫਸਲ ਲਈ 50 ਕਿਲੋ/ਏਕੜ ਨਾਈਟ੍ਰੋਜਨ ਖਾਦ ਪਾਓ।',
          action: 'ਵੇਰਵੇ ਵੇਖੋ'
        },
        mr: {
          title: 'नायट्रोजन खत टाका',
          description: 'मातीच्या विश्लेषणावर आधारित, गव्हाच्या पिकासाठी 50 किलो/एकर नायट्रोजन खत टाका.',
          action: 'तपशील पहा'
        }
      }
    },
    {
      id: 2,
      type: 'irrigation',
      priority: 'medium',
      icon: 'Droplets',
      color: 'text-blue-600',
      labels: {
        en: {
          title: 'Irrigation Schedule',
          description: 'Next irrigation recommended in 3 days. Monitor soil moisture levels.',
          action: 'Set Reminder'
        },
        hi: {
          title: 'सिंचाई कार्यक्रम',
          description: '3 दिन में अगली सिंचाई की सिफारिश। मिट्टी की नमी के स्तर की निगरानी करें।',
          action: 'रिमाइंडर सेट करें'
        },
        pa: {
          title: 'ਸਿੰਚਾਈ ਸਮਾਂ-ਸਾਰਣੀ',
          description: '3 ਦਿਨਾਂ ਵਿੱਚ ਅਗਲੀ ਸਿੰਚਾਈ ਦੀ ਸਿਫਾਰਸ਼। ਮਿੱਟੀ ਦੀ ਨਮੀ ਦੇ ਪੱਧਰ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ।',
          action: 'ਰਿਮਾਈਂਡਰ ਸੈੱਟ ਕਰੋ'
        },
        mr: {
          title: 'पाणी पुरवठा वेळापत्रक',
          description: '3 दिवसांत पुढील पाणी पुरवठ्याची शिफारस. मातीतील आर्द्रतेच्या पातळीचे निरीक्षण करा.',
          action: 'स्मरणपत्र सेट करा'
        }
      }
    },
    {
      id: 3,
      type: 'pest',
      priority: 'low',
      icon: 'Shield',
      color: 'text-orange-600',
      labels: {
        en: {
          title: 'Preventive Spray',
          description: 'Apply preventive fungicide spray before monsoon season starts.',
          action: 'Learn More'
        },
        hi: {
          title: 'निवारक छिड़काव',
          description: 'मानसून का मौसम शुरू होने से पहले निवारक कवकनाशी का छिड़काव करें।',
          action: 'और जानें'
        },
        pa: {
          title: 'ਰੋਕਥਾਮ ਸਪਰੇਅ',
          description: 'ਮਾਨਸੂਨ ਦਾ ਮੌਸਮ ਸ਼ੁਰੂ ਹੋਣ ਤੋਂ ਪਹਿਲਾਂ ਰੋਕਥਾਮ ਫੰਗੀਸਾਈਡ ਸਪਰੇਅ ਕਰੋ।',
          action: 'ਹੋਰ ਜਾਣੋ'
        },
        mr: {
          title: 'प्रतिबंधक फवारणी',
          description: 'पावसाळी हंगाम सुरू होण्यापूर्वी प्रतिबंधक बुरशीनाशक फवारणी करा.',
          action: 'अधिक जाणून घ्या'
        }
      }
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const labels = {
    en: { title: 'AI Recommendations', viewAll: 'View All Recommendations' },
    hi: { title: 'AI सिफारिशें', viewAll: 'सभी सिफारिशें देखें' },
    pa: { title: 'AI ਸਿਫਾਰਸ਼ਾਂ', viewAll: 'ਸਾਰੀਆਂ ਸਿਫਾਰਸ਼ਾਂ ਵੇਖੋ' },
    mr: { title: 'AI शिफारसी', viewAll: 'सर्व शिफारसी पहा' }
  };

  return (
    <div className="bg-card rounded-xl p-6 border border-border shadow-organic">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-heading font-semibold text-card-foreground">
          {labels?.[currentLanguage]?.title}
        </h3>
        <Icon name="Brain" size={20} className="text-accent" />
      </div>
      <div className="space-y-4 mb-4">
        {recommendations?.map((rec) => (
          <div key={rec?.id} className="border border-border rounded-lg p-4 hover:bg-muted/50 transition-agricultural">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <Icon name={rec?.icon} size={20} className={rec?.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="font-medium text-card-foreground text-sm">
                    {rec?.labels?.[currentLanguage]?.title}
                  </h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(rec?.priority)}`}>
                    {rec?.priority}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {rec?.labels?.[currentLanguage]?.description}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-accent hover:text-accent-foreground hover:bg-accent/10 transition-agricultural p-0 h-auto"
                >
                  {rec?.labels?.[currentLanguage]?.action}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Button
        variant="outline"
        size="sm"
        fullWidth
        onClick={() => navigate('/ai-chat-assistant')}
        iconName="ArrowRight"
        iconPosition="right"
        iconSize={16}
        className="transition-agricultural"
      >
        {labels?.[currentLanguage]?.viewAll}
      </Button>
    </div>
  );
};

export default RecommendationsCard;