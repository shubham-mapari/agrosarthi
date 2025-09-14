import React, { useState, useEffect, useRef } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const VoiceAssistant = () => {
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  
  const recognitionRef = useRef(null);
  const timeoutRef = useRef(null);

  useEffect(() => {
    // Check if Web Speech API is supported
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = getLanguageCode(currentLanguage);
      
      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
        setResponse('');
      };
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event?.resultIndex; i < event?.results?.length; i++) {
          const transcript = event?.results?.[i]?.[0]?.transcript;
          if (event?.results?.[i]?.isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        setTranscript(finalTranscript || interimTranscript);
        
        if (finalTranscript) {
          processVoiceCommand(finalTranscript);
        }
      };
      
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
        setIsProcessing(false);
        setResponse('Sorry, I couldn\'t understand. Please try again.');
        showFeedbackMessage();
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
    }

    // Get saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);

    return () => {
      if (timeoutRef?.current) {
        clearTimeout(timeoutRef?.current);
      }
    };
  }, []);

  useEffect(() => {
    // Update recognition language when current language changes
    if (recognitionRef?.current) {
      recognitionRef.current.lang = getLanguageCode(currentLanguage);
    }
  }, [currentLanguage]);

  const getLanguageCode = (lang) => {
    const languageCodes = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'pa': 'pa-IN',
      'mr': 'mr-IN'
    };
    return languageCodes?.[lang] || 'en-US';
  };

  const processVoiceCommand = async (command) => {
    setIsProcessing(true);
    
    try {
      // Simulate AI processing - in real app, this would call your AI service
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const response = generateResponse(command?.toLowerCase());
      setResponse(response);
      
      // Text-to-speech response
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(response);
        utterance.lang = getLanguageCode(currentLanguage);
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }
      
    } catch (error) {
      console.error('Error processing voice command:', error);
      setResponse('Sorry, I encountered an error. Please try again.');
    } finally {
      setIsProcessing(false);
      showFeedbackMessage();
    }
  };

  const generateResponse = (command) => {
    // Simple command matching - in real app, this would use AI/NLP
    const responses = {
      'weather': 'Checking weather forecast for your area. Today shows partly cloudy with 28°C temperature.',
      'soil': 'Your soil health report shows good nitrogen levels. Consider adding phosphorus for better crop yield.',
      'pest': 'No major pest threats detected currently. Continue regular monitoring of your crops.',
      'market': 'Current wheat prices are ₹2,150 per quintal in nearby mandis. Prices are stable.',
      'dashboard': 'Opening your farmer dashboard with today\'s insights and recommendations.',
      'help': 'I can help you with weather, soil health, pest control, market prices, and farming advice. What would you like to know?'
    };

    for (const [key, response] of Object.entries(responses)) {
      if (command?.includes(key)) {
        return response;
      }
    }

    return 'I understand you said: "' + command + '". How can I help you with your farming needs today?';
  };

  const showFeedbackMessage = () => {
    setShowFeedback(true);
    timeoutRef.current = setTimeout(() => {
      setShowFeedback(false);
      setTranscript('');
      setResponse('');
    }, 5000);
  };

  const startListening = () => {
    if (recognitionRef?.current && !isListening) {
      try {
        recognitionRef?.current?.start();
      } catch (error) {
        console.error('Error starting speech recognition:', error);
      }
    }
  };

  const stopListening = () => {
    if (recognitionRef?.current && isListening) {
      recognitionRef?.current?.stop();
    }
  };

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!isSupported) {
    return null; // Don't render if not supported
  }

  return (
    <>
      {/* Voice Assistant Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          {/* Feedback Card */}
          {showFeedback && (transcript || response) && (
            <div className="absolute bottom-16 right-0 w-80 max-w-[calc(100vw-3rem)] bg-card border border-border rounded-lg shadow-organic-lg p-4 mb-2">
              {transcript && (
                <div className="mb-2">
                  <p className="text-xs font-medium text-muted-foreground mb-1">You said:</p>
                  <p className="text-sm text-card-foreground">{transcript}</p>
                </div>
              )}
              {response && (
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">AgroSarthi:</p>
                  <p className="text-sm text-card-foreground">{response}</p>
                </div>
              )}
            </div>
          )}

          {/* Main Voice Button */}
          <Button
            variant={isListening ? "default" : "secondary"}
            size="lg"
            onClick={handleToggleListening}
            disabled={isProcessing}
            className={`w-14 h-14 rounded-full shadow-organic-lg transition-all duration-300 ${
              isListening ? 'animate-pulse scale-110' : 'hover:scale-105'
            }`}
            iconName={
              isProcessing ? "Loader2" : isListening ?"MicOff" : "Mic"
            }
            iconSize={24}
          />

          {/* Listening Indicator */}
          {isListening && (
            <div className="absolute -inset-2 rounded-full border-2 border-primary animate-ping opacity-75"></div>
          )}

          {/* Processing Indicator */}
          {isProcessing && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
              <Icon name="Loader2" size={14} className="animate-spin text-accent-foreground" />
            </div>
          )}
        </div>

        {/* Help Text */}
        {!showFeedback && !isListening && !isProcessing && (
          <div className="absolute bottom-16 right-0 bg-card border border-border rounded-lg shadow-organic px-3 py-2 whitespace-nowrap">
            <p className="text-xs text-muted-foreground">
              Tap to ask about farming
            </p>
          </div>
        )}
      </div>

      {/* Voice Commands Help Modal - could be triggered by long press */}
      {/* This would be implemented as a separate modal component */}
    </>
  );
};

export default VoiceAssistant;