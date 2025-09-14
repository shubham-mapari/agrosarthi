import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ChatMessage = ({ message, onQuickAction, currentLanguage }) => {
  const isUser = message?.sender === 'user';
  
  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - messageTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return messageTime?.toLocaleDateString('en-IN');
  };

  const getMessageText = () => {
    if (typeof message?.content === 'string') return message?.content;
    return message?.content?.[currentLanguage] || message?.content?.en || message?.content;
  };

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start space-x-2`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 ${isUser ? 'ml-2' : 'mr-2'}`}>
          {isUser ? (
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <Icon name="User" size={16} className="text-primary-foreground" />
            </div>
          ) : (
            <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Bot" size={16} className="text-accent-foreground" />
            </div>
          )}
        </div>

        {/* Message Content */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div
            className={`px-4 py-3 rounded-2xl shadow-organic transition-agricultural ${
              isUser
                ? 'bg-primary text-primary-foreground rounded-br-md'
                : 'bg-card border border-border text-card-foreground rounded-bl-md'
            }`}
          >
            {/* Voice Message Indicator */}
            {message?.isVoice && (
              <div className="flex items-center space-x-2 mb-2 opacity-80">
                <Icon name="Mic" size={14} />
                <span className="text-xs">Voice message</span>
              </div>
            )}

            {/* Text Content */}
            <div className="text-sm leading-relaxed whitespace-pre-wrap">
              {getMessageText()}
            </div>

            {/* Image Content */}
            {message?.image && (
              <div className="mt-3">
                <Image
                  src={message?.image}
                  alt="Uploaded image"
                  className="rounded-lg max-w-full h-auto"
                />
              </div>
            )}

            {/* Quick Actions */}
            {message?.quickActions && message?.quickActions?.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {message?.quickActions?.map((action, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="xs"
                    onClick={() => onQuickAction(action)}
                    className="text-xs"
                  >
                    {action?.label?.[currentLanguage] || action?.label?.en || action?.label}
                  </Button>
                ))}
              </div>
            )}

            {/* Source Citation */}
            {message?.source && (
              <div className="mt-2 pt-2 border-t border-current/20">
                <div className="flex items-center space-x-1 text-xs opacity-70">
                  <Icon name="ExternalLink" size={12} />
                  <span>Source: {message?.source}</span>
                </div>
              </div>
            )}
          </div>

          {/* Timestamp */}
          <div className="text-xs text-muted-foreground mt-1 px-1">
            {formatTimestamp(message?.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;