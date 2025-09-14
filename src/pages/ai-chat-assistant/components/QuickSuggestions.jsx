import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickSuggestions = ({ onSuggestionClick, currentLanguage, farmerProfile }) => {
  const suggestions = [
    {
      id: 'weather',
      icon: 'Cloud',
      labels: {
        en: 'Weather forecast',
        hi: 'मौसम पूर्वानुमान',
        pa: 'ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ',
        mr: 'हवामान अंदाज'
      },
      query: {
        en: 'What is the weather forecast for this week?',
        hi: 'इस सप्ताह का मौसम पूर्वानुमान क्या है?',
        pa: 'ਇਸ ਹਫ਼ਤੇ ਦਾ ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ ਕੀ ਹੈ?',
        mr: 'या आठवड्याचा हवामान अंदाज काय आहे?'
      }
    },
    {
      id: 'soil',
      icon: 'Layers',
      labels: {
        en: 'Soil health',
        hi: 'मिट्टी स्वास्थ्य',
        pa: 'ਮਿੱਟੀ ਸਿਹਤ',
        mr: 'माती आरोग्य'
      },
      query: {
        en: 'How can I improve my soil health?',
        hi: 'मैं अपनी मिट्टी का स्वास्थ्य कैसे सुधार सकता हूं?',
        pa: 'ਮੈਂ ਆਪਣੀ ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਕਿਵੇਂ ਸੁਧਾਰ ਸਕਦਾ ਹਾਂ?',
        mr: 'मी माझ्या मातीचे आरोग्य कसे सुधारू शकतो?'
      }
    },
    {
      id: 'pest',
      icon: 'Bug',
      labels: {
        en: 'Pest control',
        hi: 'कीट नियंत्रण',
        pa: 'ਕੀੜੇ ਨਿਯੰਤਰਣ',
        mr: 'कीड नियंत्रण'
      },
      query: {
        en: 'How to identify and control pests in my crops?',
        hi: 'मेरी फसल में कीटों की पहचान और नियंत्रण कैसे करें?',
        pa: 'ਮੇਰੀ ਫਸਲ ਵਿੱਚ ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਅਤੇ ਨਿਯੰਤਰਣ ਕਿਵੇਂ ਕਰੀਏ?',
        mr: 'माझ्या पिकांमधील कीडांची ओळख आणि नियंत्रण कसे करावे?'
      }
    },
    {
      id: 'market',
      icon: 'TrendingUp',
      labels: {
        en: 'Market prices',
        hi: 'बाजार भाव',
        pa: 'ਮਾਰਕੀਟ ਰੇਟ',
        mr: 'बाजार भाव'
      },
      query: {
        en: 'What are the current market prices for my crops?',
        hi: 'मेरी फसलों के वर्तमान बाजार भाव क्या हैं?',
        pa: 'ਮੇਰੀ ਫਸਲ ਦੇ ਮੌਜੂਦਾ ਮਾਰਕੀਟ ਰੇਟ ਕੀ ਹਨ?',
        mr: 'माझ्या पिकांचे सध्याचे बाजार भाव काय आहेत?'
      }
    },
    {
      id: 'fertilizer',
      icon: 'Droplets',
      labels: {
        en: 'Fertilizer advice',
        hi: 'उर्वरक सलाह',
        pa: 'ਖਾਦ ਸਲਾਹ',
        mr: 'खत सल्ला'
      },
      query: {
        en: 'What fertilizers should I use for better crop yield?',
        hi: 'बेहतर फसल उत्पादन के लिए मुझे कौन से उर्वरक का उपयोग करना चाहिए?',
        pa: 'ਬਿਹਤਰ ਫਸਲ ਪੈਦਾਵਾਰ ਲਈ ਮੈਨੂੰ ਕਿਹੜੇ ਖਾਦ ਦੀ ਵਰਤੋਂ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ?',
        mr: 'चांगल्या पीक उत्पादनासाठी मी कोणती खते वापरावीत?'
      }
    },
    {
      id: 'irrigation',
      icon: 'Waves',
      labels: {
        en: 'Irrigation tips',
        hi: 'सिंचाई सुझाव',
        pa: 'ਸਿੰਚਾਈ ਸੁਝਾਅ',
        mr: 'सिंचन टिप्स'
      },
      query: {
        en: 'How often should I water my crops?',
        hi: 'मुझे अपनी फसल को कितनी बार पानी देना चाहिए?',
        pa: 'ਮੈਨੂੰ ਆਪਣੀ ਫਸਲ ਨੂੰ ਕਿੰਨੀ ਵਾਰ ਪਾਣੀ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ?',
        mr: 'मी माझ्या पिकांना किती वेळा पाणी द्यावे?'
      }
    }
  ];

  // Filter suggestions based on farmer profile or season
  const getRelevantSuggestions = () => {
    const currentMonth = new Date()?.getMonth();
    const isKharifSeason = currentMonth >= 5 && currentMonth <= 9; // June to October
    const isRabiSeason = currentMonth >= 10 || currentMonth <= 2; // November to March

    let relevantSuggestions = [...suggestions];

    // Prioritize weather during monsoon
    if (isKharifSeason) {
      relevantSuggestions = relevantSuggestions?.sort((a, b) => 
        a?.id === 'weather' ? -1 : b?.id === 'weather' ? 1 : 0
      );
    }

    // Prioritize market prices during harvest
    if (isRabiSeason) {
      relevantSuggestions = relevantSuggestions?.sort((a, b) => 
        a?.id === 'market' ? -1 : b?.id === 'market' ? 1 : 0
      );
    }

    return relevantSuggestions?.slice(0, 4); // Show only 4 suggestions
  };

  const handleSuggestionClick = (suggestion) => {
    const query = suggestion?.query?.[currentLanguage] || suggestion?.query?.en;
    onSuggestionClick(query);
  };

  return (
    <div className="px-4 py-3 border-t border-border bg-muted/30">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="Lightbulb" size={16} className="text-accent" />
        <span className="text-sm font-medium text-muted-foreground">
          {currentLanguage === 'hi' && 'सुझाव'}
          {currentLanguage === 'pa' && 'ਸੁਝਾਅ'}
          {currentLanguage === 'mr' && 'सूचना'}
          {currentLanguage === 'en' && 'Quick suggestions'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        {getRelevantSuggestions()?.map((suggestion) => (
          <Button
            key={suggestion?.id}
            variant="outline"
            size="sm"
            onClick={() => handleSuggestionClick(suggestion)}
            iconName={suggestion?.icon}
            iconPosition="left"
            iconSize={14}
            className="justify-start text-left h-auto py-2 px-3 transition-agricultural hover:bg-accent/10"
          >
            <span className="text-xs">
              {suggestion?.labels?.[currentLanguage] || suggestion?.labels?.en}
            </span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickSuggestions;