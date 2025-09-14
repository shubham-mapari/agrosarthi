import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ChatHeader = ({ currentLanguage, onClearChat, messageCount }) => {
  const navigate = useNavigate();

  const headerText = {
    en: {
      title: 'AI Chat Assistant',
      subtitle: 'Ask me anything about farming',
      clear: 'Clear Chat'
    },
    hi: {
      title: 'AI चैट सहायक',
      subtitle: 'खेती के बारे में कुछ भी पूछें',
      clear: 'चैट साफ़ करें'
    },
    pa: {
      title: 'AI ਚੈਟ ਸਹਾਇਕ',
      subtitle: 'ਖੇਤੀ ਬਾਰੇ ਕੁਝ ਵੀ ਪੁੱਛੋ',
      clear: 'ਚੈਟ ਸਾਫ਼ ਕਰੋ'
    },
    mr: {
      title: 'AI चॅट सहाय्यक',
      subtitle: 'शेतीबद्दल काहीही विचारा',
      clear: 'चॅट साफ करा'
    }
  };

  const currentText = headerText?.[currentLanguage] || headerText?.en;

  return (
    <div className="bg-card border-b border-border px-4 py-3 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        {/* Left Side - Back Button and Title */}
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/farmer-dashboard')}
            iconName="ArrowLeft"
            iconSize={18}
            className="transition-agricultural"
          />
          
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Bot" size={20} className="text-accent-foreground" />
            </div>
            
            <div>
              <h1 className="text-lg font-heading font-semibold text-card-foreground">
                {currentText?.title}
              </h1>
              <p className="text-sm text-muted-foreground">
                {currentText?.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Actions */}
        <div className="flex items-center space-x-2">
          {/* Message Count */}
          {messageCount > 0 && (
            <div className="hidden sm:flex items-center space-x-1 text-sm text-muted-foreground">
              <Icon name="MessageCircle" size={14} />
              <span>{messageCount}</span>
            </div>
          )}

          {/* Clear Chat Button */}
          {messageCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearChat}
              iconName="Trash2"
              iconSize={16}
              className="text-muted-foreground hover:text-destructive transition-agricultural"
            >
              <span className="hidden sm:inline ml-1">
                {currentText?.clear}
              </span>
            </Button>
          )}

          {/* More Options */}
          <Button
            variant="ghost"
            size="sm"
            iconName="MoreVertical"
            iconSize={16}
            className="transition-agricultural"
          />
        </div>
      </div>
      {/* Online Status */}
      <div className="flex items-center space-x-2 mt-2">
        <div className="w-2 h-2 bg-success rounded-full"></div>
        <span className="text-xs text-muted-foreground">
          {currentLanguage === 'hi' && 'ऑनलाइन और सहायता के लिए तैयार'}
          {currentLanguage === 'pa' && 'ਔਨਲਾਈਨ ਅਤੇ ਮਦਦ ਲਈ ਤਿਆਰ'}
          {currentLanguage === 'mr' && 'ऑनलाइन आणि मदतीसाठी तयार'}
          {currentLanguage === 'en' && 'Online and ready to help'}
        </span>
      </div>
    </div>
  );
};

export default ChatHeader;