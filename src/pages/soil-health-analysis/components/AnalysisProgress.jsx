import React from 'react';
import Icon from '../../../components/AppIcon';

const AnalysisProgress = ({ currentStep, totalSteps, isAnalyzing, currentLanguage }) => {
  const steps = [
    {
      id: 1,
      name: {
        en: 'Soil Type',
        hi: 'मिट्टी का प्रकार',
        pa: 'ਮਿੱਟੀ ਦੀ ਕਿਸਮ',
        mr: 'मातीचा प्रकार'
      },
      icon: 'Layers'
    },
    {
      id: 2,
      name: {
        en: 'Parameters',
        hi: 'पैरामीटर',
        pa: 'ਮਾਪਦੰਡ',
        mr: 'पॅरामीटर्स'
      },
      icon: 'Settings'
    },
    {
      id: 3,
      name: {
        en: 'Crop Planning',
        hi: 'फसल योजना',
        pa: 'ਫਸਲ ਯੋਜਨਾ',
        mr: 'पीक नियोजन'
      },
      icon: 'Sprout'
    },
    {
      id: 4,
      name: {
        en: 'Analysis',
        hi: 'विश्लेषण',
        pa: 'ਵਿਸ਼ਲੇਸ਼ਣ',
        mr: 'विश्लेषण'
      },
      icon: 'Target'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">
          {currentLanguage === 'en' && 'Analysis Progress'}
          {currentLanguage === 'hi' && 'विश्लेषण प्रगति'}
          {currentLanguage === 'pa' && 'ਵਿਸ਼ਲੇਸ਼ਣ ਪ੍ਰਗਤੀ'}
          {currentLanguage === 'mr' && 'विश्लेषण प्रगती'}
        </h3>
        <span className="text-sm text-muted-foreground">
          {currentStep}/{totalSteps}
        </span>
      </div>
      {/* Progress Bar */}
      <div className="w-full bg-muted rounded-full h-2 mb-6">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${(currentStep / totalSteps) * 100}%` }}
        ></div>
      </div>
      {/* Steps */}
      <div className="flex justify-between items-center">
        {steps?.map((step, index) => {
          const isCompleted = step?.id < currentStep;
          const isCurrent = step?.id === currentStep;
          const isUpcoming = step?.id > currentStep;

          return (
            <div key={step?.id} className="flex flex-col items-center space-y-2">
              <div className={`
                w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300
                ${isCompleted ? 'bg-primary text-primary-foreground' : 
                  isCurrent ? 'bg-primary/20 text-primary border-2 border-primary': 'bg-muted text-muted-foreground'}
                ${isCurrent && isAnalyzing ? 'animate-pulse' : ''}
              `}>
                {isCompleted ? (
                  <Icon name="Check" size={16} />
                ) : (
                  <Icon 
                    name={isCurrent && isAnalyzing ? 'Loader2' : step?.icon} 
                    size={16} 
                    className={isCurrent && isAnalyzing ? 'animate-spin' : ''}
                  />
                )}
              </div>
              <span className={`
                text-xs text-center font-medium transition-colors duration-300
                ${isCompleted ? 'text-primary' : isCurrent ?'text-primary': 'text-muted-foreground'}
              `}>
                {step?.name?.[currentLanguage]}
              </span>
              {/* Connection Line */}
              {index < steps?.length - 1 && (
                <div className={`
                  absolute top-5 w-16 h-0.5 transition-colors duration-300
                  ${isCompleted ? 'bg-primary' : 'bg-muted'}
                `} 
                style={{ 
                  left: `${((index + 1) * 100) / steps?.length}%`,
                  transform: 'translateX(-50%)'
                }}></div>
              )}
            </div>
          );
        })}
      </div>
      {/* Current Step Description */}
      {isAnalyzing && (
        <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <div className="flex items-center space-x-2">
            <Icon name="Loader2" size={16} className="text-primary animate-spin" />
            <span className="text-sm font-medium text-primary">
              {currentLanguage === 'en' && 'Analyzing your soil data...'}
              {currentLanguage === 'hi' && 'आपकी मिट्टी के डेटा का विश्लेषण कर रहे हैं...'}
              {currentLanguage === 'pa' && 'ਤੁਹਾਡੇ ਮਿੱਟੀ ਦੇ ਡੇਟਾ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰ ਰਹੇ ਹਾਂ...'}
              {currentLanguage === 'mr' && 'तुमच्या मातीच्या डेटाचे विश्लेषण करत आहे...'}
            </span>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {currentLanguage === 'en' && 'This may take a few moments. Please wait...'}
            {currentLanguage === 'hi' && 'इसमें कुछ समय लग सकता है। कृपया प्रतीक्षा करें...'}
            {currentLanguage === 'pa' && 'ਇਸ ਵਿੱਚ ਕੁਝ ਸਮਾਂ ਲੱਗ ਸਕਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਇੰਤਜ਼ਾਰ ਕਰੋ...'}
            {currentLanguage === 'mr' && 'यास काही वेळ लागू शकतो. कृपया प्रतीक्षा करा...'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AnalysisProgress;