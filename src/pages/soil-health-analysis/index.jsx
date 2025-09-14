import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';
import SoilTypeSelector from './components/SoilTypeSelector';
import SoilParametersForm from './components/SoilParametersForm';
import CropSelectionForm from './components/CropSelectionForm';
import FertilizerRecommendations from './components/FertilizerRecommendations';
import AnalysisProgress from './components/AnalysisProgress';

const SoilHealthAnalysis = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [currentStep, setCurrentStep] = useState(1);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [formData, setFormData] = useState({
    soilType: '',
    phLevel: '',
    moistureContent: '',
    organicMatter: '',
    previousCrop: '',
    landArea: '',
    irrigationType: '',
    primaryCrop: '',
    selectedCrops: [],
    growingSeason: '',
    farmingExperience: ''
  });

  const [recommendations, setRecommendations] = useState(null);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const totalSteps = 4;

  const isStepComplete = (step) => {
    switch (step) {
      case 1:
        return formData.soilType !== '';
      case 2:
        return formData.phLevel !== '' && formData.moistureContent !== '' && formData.landArea !== '';
      case 3:
        return formData.primaryCrop !== '' && formData.growingSeason !== '';
      default:
        return false;
    }
  };

  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      handleAnalyze();
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setCurrentStep(4);

    // Simulate AI analysis
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate mock recommendations based on form data
    const mockRecommendations = {
      soilHealthScore: Math.floor(Math.random() * 30) + 65, // 65-95
      npk: {
        nitrogen: formData.soilType === 'sandy' ? 140 : formData.soilType === 'clay' ? 100 : 120,
        phosphorus: formData.soilType === 'sandy' ? 70 : formData.soilType === 'clay' ? 50 : 60,
        potassium: formData.soilType === 'sandy' ? 50 : formData.soilType === 'clay' ? 30 : 40
      },
      primaryDeficiencies: ['nitrogen', 'phosphorus'],
      recommendedActions: [
        'Apply organic matter to improve soil structure',
        'Use balanced NPK fertilizer for optimal growth',
        'Consider soil pH adjustment if needed'
      ]
    };

    setRecommendations(mockRecommendations);
    setIsAnalyzing(false);
    setShowResults(true);
  };

  const handleFormChange = (newData) => {
    setFormData(newData);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setShowResults(false);
    setRecommendations(null);
    setFormData({
      soilType: '',
      phLevel: '',
      moistureContent: '',
      organicMatter: '',
      previousCrop: '',
      landArea: '',
      irrigationType: '',
      primaryCrop: '',
      selectedCrops: [],
      growingSeason: '',
      farmingExperience: ''
    });
  };

  const renderStepContent = () => {
    if (showResults) {
      return (
        <FertilizerRecommendations 
          recommendations={recommendations}
          currentLanguage={currentLanguage}
        />
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <SoilTypeSelector
            selectedSoilType={formData.soilType}
            onSoilTypeChange={(soilType) => handleFormChange({ ...formData, soilType })}
            currentLanguage={currentLanguage}
          />
        );
      case 2:
        return (
          <SoilParametersForm
            formData={formData}
            onFormChange={handleFormChange}
            currentLanguage={currentLanguage}
          />
        );
      case 3:
        return (
          <CropSelectionForm
            formData={formData}
            onFormChange={handleFormChange}
            currentLanguage={currentLanguage}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/farmer-dashboard')}
              iconName="ArrowLeft"
              iconSize={16}
            />
            <div>
              <h1 className="text-2xl font-bold text-card-foreground">
                {currentLanguage === 'en' && 'Soil Health Analysis'}
                {currentLanguage === 'hi' && 'मिट्टी स्वास्थ्य विश्लेषण'}
                {currentLanguage === 'pa' && 'ਮਿੱਟੀ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ'}
                {currentLanguage === 'mr' && 'माती आरोग्य विश्लेषण'}
              </h1>
              <p className="text-muted-foreground">
                {currentLanguage === 'en' && 'Get AI-powered fertilizer recommendations for your crops'}
                {currentLanguage === 'hi' && 'अपनी फसलों के लिए AI-संचालित उर्वरक सिफारिशें प्राप्त करें'}
                {currentLanguage === 'pa' && 'ਆਪਣੀਆਂ ਫਸਲਾਂ ਲਈ AI-ਸੰਚਾਲਿਤ ਖਾਦ ਸਿਫਾਰਸ਼ਾਂ ਪ੍ਰਾਪਤ ਕਰੋ'}
                {currentLanguage === 'mr' && 'तुमच्या पिकांसाठी AI-चालित खत शिफारसी मिळवा'}
              </p>
            </div>
          </div>
          
          {showResults && (
            <Button
              variant="outline"
              onClick={handleReset}
              iconName="RotateCcw"
              iconPosition="left"
            >
              {currentLanguage === 'en' && 'New Analysis'}
              {currentLanguage === 'hi' && 'नया विश्लेषण'}
              {currentLanguage === 'pa' && 'ਨਵਾਂ ਵਿਸ਼ਲੇਸ਼ਣ'}
              {currentLanguage === 'mr' && 'नवीन विश्लेषण'}
            </Button>
          )}
        </div>

        {/* Progress Indicator */}
        <AnalysisProgress
          currentStep={currentStep}
          totalSteps={totalSteps}
          isAnalyzing={isAnalyzing}
          currentLanguage={currentLanguage}
        />

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border rounded-lg p-6 shadow-organic">
              {renderStepContent()}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Tips */}
            <div className="bg-card border border-border rounded-lg p-4 shadow-organic">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Lightbulb" size={18} className="text-warning" />
                <h3 className="font-medium text-card-foreground">
                  {currentLanguage === 'en' && 'Quick Tips'}
                  {currentLanguage === 'hi' && 'त्वरित सुझाव'}
                  {currentLanguage === 'pa' && 'ਤੁਰੰਤ ਸੁਝਾਅ'}
                  {currentLanguage === 'mr' && 'त्वरित टिप्स'}
                </h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <p>
                  {currentLanguage === 'en' && '• Test soil pH using simple home kits'}
                  {currentLanguage === 'hi' && '• सरल घरेलू किट का उपयोग करके मिट्टी का pH परीक्षण करें'}
                  {currentLanguage === 'pa' && '• ਸਧਾਰਨ ਘਰੇਲੂ ਕਿੱਟ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਮਿੱਟੀ ਦਾ pH ਟੈਸਟ ਕਰੋ'}
                  {currentLanguage === 'mr' && '• साध्या घरगुती किटचा वापर करून मातीची pH तपासा'}
                </p>
                <p>
                  {currentLanguage === 'en' && '• Check soil moisture by squeezing a handful'}
                  {currentLanguage === 'hi' && '• मुट्ठी भर मिट्टी दबाकर नमी की जांच करें'}
                  {currentLanguage === 'pa' && '• ਮੁੱਠੀ ਭਰ ਮਿੱਟੀ ਦਬਾ ਕੇ ਨਮੀ ਦੀ ਜਾਂਚ ਕਰੋ'}
                  {currentLanguage === 'mr' && '• मूठभर माती दाबून आर्द्रता तपासा'}
                </p>
                <p>
                  {currentLanguage === 'en' && '• Consider previous crop for nutrient planning'}
                  {currentLanguage === 'hi' && '• पोषक तत्व योजना के लिए पिछली फसल पर विचार करें'}
                  {currentLanguage === 'pa' && '• ਪੋਸ਼ਕ ਤੱਤ ਯੋਜਨਾ ਲਈ ਪਿਛਲੀ ਫਸਲ \'ਤੇ ਵਿਚਾਰ ਕਰੋ'}
                  {currentLanguage === 'mr' && '• पोषक तत्व नियोजनासाठी मागील पिकाचा विचार करा'}
                </p>
              </div>
            </div>

            {/* Contact Expert */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-3">
                <Icon name="Users" size={18} className="text-primary" />
                <h3 className="font-medium text-primary">
                  {currentLanguage === 'en' && 'Need Expert Help?'}
                  {currentLanguage === 'hi' && 'विशेषज्ञ सहायता चाहिए?'}
                  {currentLanguage === 'pa' && 'ਮਾਹਰ ਸਹਾਇਤਾ ਚਾਹੀਦੀ ਹੈ?'}
                  {currentLanguage === 'mr' && 'तज्ञ मदत हवी आहे?'}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                {currentLanguage === 'en' && 'Connect with agricultural experts for personalized advice'}
                {currentLanguage === 'hi' && 'व्यक्तिगत सलाह के लिए कृषि विशेषज्ञों से जुड़ें'}
                {currentLanguage === 'pa' && 'ਵਿਅਕਤੀਗਤ ਸਲਾਹ ਲਈ ਖੇਤੀ ਮਾਹਰਾਂ ਨਾਲ ਜੁੜੋ'}
                {currentLanguage === 'mr' && 'वैयक्तिक सल्ल्यासाठी कृषी तज्ञांशी संपर्क साधा'}
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/ai-chat-assistant')}
                iconName="MessageCircle"
                iconPosition="left"
                className="w-full"
              >
                {currentLanguage === 'en' && 'Chat with Expert'}
                {currentLanguage === 'hi' && 'विशेषज्ञ से चैट करें'}
                {currentLanguage === 'pa' && 'ਮਾਹਰ ਨਾਲ ਚੈਟ ਕਰੋ'}
                {currentLanguage === 'mr' && 'तज्ञांशी चॅट करा'}
              </Button>
            </div>

            {/* Related Services */}
            <div className="bg-card border border-border rounded-lg p-4 shadow-organic">
              <h3 className="font-medium text-card-foreground mb-3">
                {currentLanguage === 'en' && 'Related Services'}
                {currentLanguage === 'hi' && 'ਸੰਬੰਧਿਤ ਸੇਵਾਵਾਂ'}
                {currentLanguage === 'pa' && 'ਸੰਬੰਧਿਤ ਸੇਵਾਵਾਂ'}
                {currentLanguage === 'mr' && 'ਸंਬंधित सेवा'}
              </h3>
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/weather-forecast')}
                  iconName="Cloud"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  {currentLanguage === 'en' && 'Weather Forecast'}
                  {currentLanguage === 'hi' && 'ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ'}
                  {currentLanguage === 'pa' && 'ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ'}
                  {currentLanguage === 'mr' && 'हवामान अंदाज'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/pest-disease-detection')}
                  iconName="Bug"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  {currentLanguage === 'en' && 'Pest Detection'}
                  {currentLanguage === 'hi' && 'कीट पहचान'}
                  {currentLanguage === 'pa' && 'ਕੀੜੇ ਦੀ ਪਛਾਣ'}
                  {currentLanguage === 'mr' && 'कीड ओळख'}
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/market-prices')}
                  iconName="TrendingUp"
                  iconPosition="left"
                  className="w-full justify-start"
                >
                  {currentLanguage === 'en' && 'Market Prices'}
                  {currentLanguage === 'hi' && 'ਬਾਜ਼ਾਰ ਭਾਵ'}
                  {currentLanguage === 'pa' && 'ਮਾਰਕੀਟ ਰੇਟ'}
                  {currentLanguage === 'mr' && 'बाजार भाव'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        {!showResults && (
          <div className="flex justify-between items-center mt-6">
            <Button
              variant="outline"
              onClick={handlePrevStep}
              disabled={currentStep === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              {currentLanguage === 'en' && 'Previous'}
              {currentLanguage === 'hi' && 'ਪਿਛਲਾ'}
              {currentLanguage === 'pa' && 'ਪਿਛਲਾ'}
              {currentLanguage === 'mr' && 'मागील'}
            </Button>

            <div className="flex space-x-2">
              {Array.from({ length: totalSteps }, (_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index + 1 <= currentStep ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              ))}
            </div>

            <Button
              variant="default"
              onClick={handleNextStep}
              disabled={!isStepComplete(currentStep) || isAnalyzing}
              loading={isAnalyzing}
              iconName={currentStep === totalSteps ? "Target" : "ChevronRight"}
              iconPosition="right"
            >
              {currentStep === totalSteps ? (
                currentLanguage === 'en' ? 'Analyze Soil' :
                currentLanguage === 'hi' ? 'ਮਿੱਟੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ' :
                currentLanguage === 'pa' ? 'ਮਿੱਟੀ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ' : 'मातीचे विश्लेषण करा'
              ) : (
                currentLanguage === 'en' ? 'Next' :
                currentLanguage === 'hi' ? 'अगला' :
                currentLanguage === 'pa' ? 'ਅਗਲਾ' : 'पुढील'
              )}
            </Button>
          </div>
        )}
      </div>

      <VoiceAssistant />
    </div>
  );
};

export default SoilHealthAnalysis;