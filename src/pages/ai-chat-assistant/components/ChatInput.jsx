import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ChatInput = ({ 
  onSendMessage, 
  onVoiceToggle, 
  isListening, 
  isProcessing, 
  currentLanguage,
  disabled 
}) => {
  const [message, setMessage] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);

  const placeholderText = {
    en: 'Ask about farming, weather, crops...',
    hi: 'खेती, मौसम, फसल के बारे में पूछें...',
    pa: 'ਖੇਤੀ, ਮੌਸਮ, ਫਸਲ ਬਾਰੇ ਪੁੱਛੋ...',
    mr: 'शेती, हवामान, पिकांबद्दल विचारा...'
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (message?.trim() && !disabled) {
      onSendMessage(message?.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSubmit(e);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e?.target?.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file?.type?.startsWith('image/')) {
      alert('Please select an image file');
      return;
    }

    // Validate file size (max 5MB)
    if (file?.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB');
      return;
    }

    setIsUploading(true);
    
    try {
      // Create a preview URL for the image
      const imageUrl = URL.createObjectURL(file);
      
      // Send image message
      onSendMessage('', imageUrl);
      
      // Reset file input
      if (fileInputRef?.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      alert('Failed to upload image. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="border-t border-border bg-card p-4">
      <form onSubmit={handleSubmit} className="flex items-end space-x-2">
        {/* Image Upload Button */}
        <div className="flex-shrink-0">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => fileInputRef?.current?.click()}
            disabled={disabled || isUploading}
            iconName={isUploading ? "Loader2" : "ImagePlus"}
            iconSize={18}
            className="transition-agricultural"
          />
        </div>

        {/* Text Input */}
        <div className="flex-1">
          <Input
            type="text"
            value={message}
            onChange={(e) => setMessage(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder={placeholderText?.[currentLanguage] || placeholderText?.en}
            disabled={disabled}
            className="resize-none border-0 bg-muted/50 focus:bg-background transition-agricultural"
          />
        </div>

        {/* Voice Button */}
        <div className="flex-shrink-0">
          <Button
            type="button"
            variant={isListening ? "default" : "ghost"}
            size="sm"
            onClick={onVoiceToggle}
            disabled={disabled || isProcessing}
            iconName={
              isProcessing ? "Loader2" : isListening ?"MicOff" : "Mic"
            }
            iconSize={18}
            className={`transition-agricultural ${
              isListening ? 'animate-pulse' : ''
            }`}
          />
        </div>

        {/* Send Button */}
        <div className="flex-shrink-0">
          <Button
            type="submit"
            variant="default"
            size="sm"
            disabled={!message?.trim() || disabled}
            iconName="Send"
            iconSize={18}
            className="transition-agricultural"
          />
        </div>
      </form>
      {/* Voice Status Indicator */}
      {isListening && (
        <div className="flex items-center justify-center space-x-2 mt-2 text-sm text-accent">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span>
            {currentLanguage === 'hi' && 'सुन रहा हूं...'}
            {currentLanguage === 'pa' && 'ਸੁਣ ਰਿਹਾ ਹਾਂ...'}
            {currentLanguage === 'mr' && 'ऐकत आहे...'}
            {currentLanguage === 'en' && 'Listening...'}
          </span>
        </div>
      )}
      {/* Processing Status Indicator */}
      {isProcessing && (
        <div className="flex items-center justify-center space-x-2 mt-2 text-sm text-muted-foreground">
          <Icon name="Loader2" size={14} className="animate-spin" />
          <span>
            {currentLanguage === 'hi' && 'प्रोसेसिंग...'}
            {currentLanguage === 'pa' && 'ਪ੍ਰੋਸੈਸਿੰਗ...'}
            {currentLanguage === 'mr' && 'प्रक्रिया करत आहे...'}
            {currentLanguage === 'en' && 'Processing...'}
          </span>
        </div>
      )}
    </div>
  );
};

export default ChatInput;