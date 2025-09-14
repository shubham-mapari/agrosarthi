import React from 'react';
import Icon from '../../../components/AppIcon';

const VoiceIndicator = ({ isListening, transcript, currentLanguage }) => {
  if (!isListening && !transcript) return null;

  const statusText = {
    en: isListening ? 'Listening...' : 'Processing...',
    hi: isListening ? 'सुन रहा हूं...' : 'प्रोसेसिंग...',
    pa: isListening ? 'ਸੁਣ ਰਿਹਾ ਹਾਂ...' : 'ਪ੍ਰੋਸੈਸਿੰਗ...',
    mr: isListening ? 'ऐकत आहे...' : 'प्रक्रिया करत आहे...'
  };

  return (
    <div className="px-4 py-3 bg-accent/10 border-b border-border">
      <div className="flex items-center space-x-3">
        {/* Voice Animation */}
        <div className="flex items-center space-x-1">
          {isListening ? (
            <>
              <div className="w-2 h-4 bg-accent rounded-full animate-pulse"></div>
              <div className="w-2 h-6 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-2 h-3 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-2 h-5 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
            </>
          ) : (
            <Icon name="Loader2" size={16} className="animate-spin text-accent" />
          )}
        </div>

        {/* Status and Transcript */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <Icon name="Mic" size={14} className="text-accent" />
            <span className="text-sm font-medium text-accent">
              {statusText?.[currentLanguage] || statusText?.en}
            </span>
          </div>
          
          {transcript && (
            <div className="mt-1">
              <p className="text-sm text-card-foreground bg-background/50 rounded px-2 py-1 italic">
                "{transcript}"
              </p>
            </div>
          )}
        </div>

        {/* Cancel Button */}
        {isListening && (
          <button
            onClick={() => window.speechRecognition?.stop()}
            className="text-muted-foreground hover:text-card-foreground transition-agricultural"
          >
            <Icon name="X" size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default VoiceIndicator;