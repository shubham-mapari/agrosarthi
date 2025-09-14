import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyState = ({ onStartConversation, currentLanguage }) => {
  const emptyStateText = {
    en: {
      welcome: 'Welcome to AgroSarthi AI Assistant',
      description: 'I\'m here to help you with all your farming needs. Ask me about crops, weather, soil health, pest control, and market prices.',
      examples: 'Here are some things you can ask:',
      startChat: 'Start Chatting'
    },
    hi: {
      welcome: 'AgroSarthi AI सहायक में आपका स्वागत है',
      description: 'मैं आपकी सभी खेती की जरूरतों में मदद करने के लिए यहां हूं। मुझसे फसल, मौसम, मिट्टी स्वास्थ्य, कीट नियंत्रण और बाजार भाव के बारे में पूछें।',
      examples: 'यहां कुछ चीजें हैं जो आप पूछ सकते हैं:',
      startChat: 'चैट शुरू करें'
    },
    pa: {
      welcome: 'AgroSarthi AI ਸਹਾਇਕ ਵਿੱਚ ਤੁਹਾਡਾ ਸੁਆਗਤ ਹੈ',
      description: 'ਮੈਂ ਤੁਹਾਡੀਆਂ ਸਾਰੀਆਂ ਖੇਤੀ ਦੀਆਂ ਲੋੜਾਂ ਵਿੱਚ ਮਦਦ ਕਰਨ ਲਈ ਇੱਥੇ ਹਾਂ। ਮੈਨੂੰ ਫਸਲ, ਮੌਸਮ, ਮਿੱਟੀ ਸਿਹਤ, ਕੀੜੇ ਨਿਯੰਤਰਣ ਅਤੇ ਮਾਰਕੀਟ ਰੇਟ ਬਾਰੇ ਪੁੱਛੋ।',
      examples: 'ਇੱਥੇ ਕੁਝ ਚੀਜ਼ਾਂ ਹਨ ਜੋ ਤੁਸੀਂ ਪੁੱਛ ਸਕਦੇ ਹੋ:',
      startChat: 'ਚੈਟ ਸ਼ੁਰੂ ਕਰੋ'
    },
    mr: {
      welcome: 'AgroSarthi AI सहाय्यकामध्ये आपले स्वागत आहे',
      description: 'मी तुमच्या सर्व शेतीच्या गरजांमध्ये मदत करण्यासाठी येथे आहे। मला पिके, हवामान, माती आरोग्य, कीड नियंत्रण आणि बाजार भावांबद्दल विचारा.',
      examples: 'तुम्ही विचारू शकता अशा काही गोष्टी येथे आहेत:',
      startChat: 'चॅट सुरू करा'
    }
  };

  const exampleQuestions = [
    {
      icon: 'Cloud',
      question: {
        en: 'What\'s the weather forecast for this week?',
        hi: 'इस सप्ताह का मौसम पूर्वानुमान क्या है?',
        pa: 'ਇਸ ਹਫ਼ਤੇ ਦਾ ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ ਕੀ ਹੈ?',
        mr: 'या आठवड्याचा हवामान अंदाज काय आहे?'
      }
    },
    {
      icon: 'Layers',
      question: {
        en: 'How can I improve my soil health?',
        hi: 'मैं अपनी मिट्टी का स्वास्थ्य कैसे सुधार सकता हूं?',
        pa: 'ਮੈਂ ਆਪਣੀ ਮਿੱਟੀ ਦੀ ਸਿਹਤ ਕਿਵੇਂ ਸੁਧਾਰ ਸਕਦਾ ਹਾਂ?',
        mr: 'मी माझ्या मातीचे आरोग्य कसे सुधारू शकतो?'
      }
    },
    {
      icon: 'Bug',
      question: {
        en: 'Help me identify pests in my crops',
        hi: 'मेरी फसल में कीटों की पहचान करने में मदद करें',
        pa: 'ਮੇਰੀ ਫਸਲ ਵਿੱਚ ਕੀੜਿਆਂ ਦੀ ਪਛਾਣ ਕਰਨ ਵਿੱਚ ਮਦਦ ਕਰੋ',
        mr: 'माझ्या पिकांमधील कीडांची ओळख करण्यात मदत करा'
      }
    },
    {
      icon: 'TrendingUp',
      question: {
        en: 'What are current market prices?',
        hi: 'वर्तमान बाजार भाव क्या हैं?',
        pa: 'ਮੌਜੂਦਾ ਮਾਰਕੀਟ ਰੇਟ ਕੀ ਹਨ?',
        mr: 'सध्याचे बाजार भाव काय आहेत?'
      }
    }
  ];

  const currentText = emptyStateText?.[currentLanguage] || emptyStateText?.en;

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* AI Assistant Icon */}
        <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <Icon name="Bot" size={40} className="text-accent" />
        </div>

        {/* Welcome Message */}
        <h2 className="text-xl font-heading font-semibold text-card-foreground mb-3">
          {currentText?.welcome}
        </h2>
        
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {currentText?.description}
        </p>

        {/* Example Questions */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-card-foreground mb-4">
            {currentText?.examples}
          </h3>
          
          <div className="space-y-3">
            {exampleQuestions?.map((example, index) => (
              <button
                key={index}
                onClick={() => onStartConversation(example?.question?.[currentLanguage] || example?.question?.en)}
                className="w-full flex items-center space-x-3 p-3 bg-muted/50 hover:bg-muted rounded-lg transition-agricultural text-left"
              >
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Icon name={example?.icon} size={16} className="text-accent" />
                </div>
                <span className="text-sm text-card-foreground">
                  {example?.question?.[currentLanguage] || example?.question?.en}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Start Chat Button */}
        <Button
          variant="default"
          size="lg"
          onClick={() => onStartConversation('')}
          iconName="MessageCircle"
          iconPosition="left"
          iconSize={18}
          className="w-full transition-agricultural"
        >
          {currentText?.startChat}
        </Button>

        {/* Features */}
        <div className="grid grid-cols-2 gap-4 mt-8 text-center">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="Mic" size={18} className="text-success" />
            </div>
            <span className="text-xs text-muted-foreground">
              {currentLanguage === 'hi' && 'आवाज़ समर्थन'}
              {currentLanguage === 'pa' && 'ਆਵਾਜ਼ ਸਹਾਇਤਾ'}
              {currentLanguage === 'mr' && 'आवाज समर्थन'}
              {currentLanguage === 'en' && 'Voice Support'}
            </span>
          </div>
          
          <div className="flex flex-col items-center space-y-2">
            <div className="w-10 h-10 bg-warning/10 rounded-full flex items-center justify-center">
              <Icon name="Globe" size={18} className="text-warning" />
            </div>
            <span className="text-xs text-muted-foreground">
              {currentLanguage === 'hi' && 'बहुभाषी'}
              {currentLanguage === 'pa' && 'ਬਹੁਭਾਸ਼ੀ'}
              {currentLanguage === 'mr' && 'बहुभाषिक'}
              {currentLanguage === 'en' && 'Multilingual'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyState;