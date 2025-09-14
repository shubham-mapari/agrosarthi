import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import ImageUploadSection from './components/ImageUploadSection';
import AnalysisResults from './components/AnalysisResults';
import TreatmentRecommendations from './components/TreatmentRecommendations';
import DetectionHistory from './components/DetectionHistory';
import ExpertConsultation from './components/ExpertConsultation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const PestDiseaseDetection = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResults, setAnalysisResults] = useState(null);
  const [treatmentData, setTreatmentData] = useState(null);
  const [showExpertConsultation, setShowExpertConsultation] = useState(false);
  const [activeTab, setActiveTab] = useState('detection');

  const pageLabels = {
    en: {
      title: "Pest & Disease Detection",
      description: "AI-powered crop health analysis and treatment recommendations",
      tabDetection: "Detection",
      tabHistory: "History",
      quickTips: "Quick Tips",
      tip1: "Take clear, well-lit photos for better analysis",
      tip2: "Focus on affected leaves or plant parts",
      tip3: "Upload multiple angles if possible",
      tip4: "Ensure good lighting and avoid shadows",
      helpTitle: "Need Help?",
      helpDesc: "Our AI can identify pests and diseases from crop images",
      contactExpert: "Contact Expert",
      viewGuide: "View Guide"
    },
    hi: {
      title: "कीट और रोग पहचान",
      description: "AI-संचालित फसल स्वास्थ्य विश्लेषण और उपचार सुझाव",
      tabDetection: "पहचान",
      tabHistory: "इतिहास",
      quickTips: "त्वरित सुझाव",
      tip1: "बेहतर विश्लेषण के लिए स्पष्ट, अच्छी रोशनी वाली तस्वीरें लें",
      tip2: "प्रभावित पत्तियों या पौधे के हिस्सों पर ध्यान दें",
      tip3: "यदि संभव हो तो कई कोणों से अपलोड करें",
      tip4: "अच्छी रोशनी सुनिश्चित करें और छाया से बचें",
      helpTitle: "सहायता चाहिए?",
      helpDesc: "हमारा AI फसल की तस्वीरों से कीट और रोगों की पहचान कर सकता है",
      contactExpert: "विशेषज्ञ से संपर्क करें",
      viewGuide: "गाइड देखें"
    },
    pa: {
      title: "ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀ ਪਛਾਣ",
      description: "AI-ਸੰਚਾਲਿਤ ਫਸਲ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ ਅਤੇ ਇਲਾਜ ਸਿਫਾਰਸ਼ਾਂ",
      tabDetection: "ਪਛਾਣ",
      tabHistory: "ਇਤਿਹਾਸ",
      quickTips: "ਤੁਰੰਤ ਸੁਝਾਅ",
      tip1: "ਬਿਹਤਰ ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਸਪੱਸ਼ਟ, ਚੰਗੀ ਰੋਸ਼ਨੀ ਵਾਲੀਆਂ ਤਸਵੀਰਾਂ ਲਓ",
      tip2: "ਪ੍ਰਭਾਵਿਤ ਪੱਤਿਆਂ ਜਾਂ ਪੌਧੇ ਦੇ ਹਿੱਸਿਆਂ \'ਤੇ ਧਿਆਨ ਦਿਓ",
      tip3: "ਜੇ ਸੰਭਵ ਹੋਵੇ ਤਾਂ ਕਈ ਕੋਣਾਂ ਤੋਂ ਅੱਪਲੋਡ ਕਰੋ",
      tip4: "ਚੰਗੀ ਰੋਸ਼ਨੀ ਯਕੀਨੀ ਬਣਾਓ ਅਤੇ ਪਰਛਾਵੇਂ ਤੋਂ ਬਚੋ",
      helpTitle: "ਮਦਦ ਚਾਹੀਦੀ ਹੈ?",
      helpDesc: "ਸਾਡਾ AI ਫਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਤੋਂ ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀਆਂ ਦੀ ਪਛਾਣ ਕਰ ਸਕਦਾ ਹੈ",
      contactExpert: "ਮਾਹਰ ਨਾਲ ਸੰਪਰਕ ਕਰੋ",
      viewGuide: "ਗਾਈਡ ਵੇਖੋ"
    },
    mr: {
      title: "कीड आणि रोग ओळख",
      description: "AI-चालित पीक आरोग्य विश्लेषण आणि उपचार शिफारसी",
      tabDetection: "ओळख",
      tabHistory: "इतिहास",
      quickTips: "त्वरित टिप्स",
      tip1: "चांगल्या विश्लेषणासाठी स्पष्ट, चांगल्या प्रकाशातील फोटो घ्या",
      tip2: "प्रभावित पाने किंवा वनस्पतीच्या भागांवर लक्ष केंद्रित करा",
      tip3: "शक्य असल्यास अनेक कोनांतून अपलोड करा",
      tip4: "चांगला प्रकाश सुनिश्चित करा आणि सावली टाळा",
      helpTitle: "मदत हवी?",
      helpDesc: "आमचे AI पिकाच्या प्रतिमांवरून कीड आणि रोगांची ओळख करू शकते",
      contactExpert: "तज्ञाशी संपर्क साधा",
      viewGuide: "मार्गदर्शक पहा"
    }
  };

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const currentLabels = pageLabels?.[currentLanguage] || pageLabels?.en;

  // Mock analysis function
  const performAnalysis = async (file, imageUrl) => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis delay
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Mock analysis results
    const mockResults = {
      name: "Aphids (Green Peach Aphid)",
      confidence: 87,
      severity: "moderate",
      description: `Green peach aphids are small, soft-bodied insects that feed on plant sap. They can cause significant damage to crops by weakening plants and transmitting viral diseases. Early detection and treatment are crucial for preventing widespread infestation.`,
      symptoms: [
        "Small green insects clustered on leaves and stems",
        "Yellowing and curling of leaves",
        "Sticky honeydew secretions on plant surfaces",
        "Stunted plant growth",
        "Presence of sooty mold on honeydew"
      ],
      causes: [
        "High nitrogen levels in soil",
        "Warm, humid weather conditions",
        "Overcrowded planting",
        "Lack of natural predators",
        "Stressed or weakened plants"
      ],
      preventionTips: [
        "Regular monitoring and early detection",
        "Maintain proper plant spacing",
        "Encourage beneficial insects",
        "Avoid excessive nitrogen fertilization",
        "Remove infected plant debris"
      ],
      referenceImages: [
        {
          url: "https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg",
          label: "Aphids on leaf"
        },
        {
          url: "https://images.pexels.com/photos/4750271/pexels-photo-4750271.jpeg",
          label: "Damage symptoms"
        }
      ]
    };

    // Mock treatment recommendations
    const mockTreatments = [
      {
        id: 1,
        type: 'organic',
        name: 'Neem Oil Spray',
        description: 'Natural organic solution effective against aphids with minimal environmental impact',
        effectiveness: 'high',
        cost: 250,
        timeToResult: 3,
        applicationMethod: 'Spray on affected areas during early morning or evening',
        dosage: '2-3 ml per liter of water',
        frequency: 'Every 7-10 days until infestation is controlled',
        safetyPrecautions: [
          'Wear protective clothing during application',
          'Avoid spraying during flowering period',
          'Do not apply in direct sunlight',
          'Keep away from beneficial insects'
        ]
      },
      {
        id: 2,
        type: 'chemical',
        name: 'Imidacloprid 17.8% SL',
        description: 'Systemic insecticide providing long-lasting protection against aphids',
        effectiveness: 'high',
        cost: 180,
        timeToResult: 1,
        applicationMethod: 'Foliar spray or soil application',
        dosage: '0.5-1 ml per liter of water',
        frequency: 'Single application, repeat if necessary after 15 days',
        safetyPrecautions: [
          'Use protective equipment during application',
          'Maintain pre-harvest interval of 21 days',
          'Avoid contamination of water bodies',
          'Store in cool, dry place away from children'
        ]
      },
      {
        id: 3,
        type: 'organic',
        name: 'Soap Water Solution',
        description: 'Simple and cost-effective home remedy for mild aphid infestations',
        effectiveness: 'medium',
        cost: 50,
        timeToResult: 2,
        applicationMethod: 'Spray directly on aphids and affected plant parts',
        dosage: '5-10 ml liquid soap per liter of water',
        frequency: 'Daily application for 5-7 days',
        safetyPrecautions: [
          'Use mild, chemical-free soap',
          'Test on small area first',
          'Rinse plants after 2-3 hours',
          'Avoid application during hot weather'
        ]
      }
    ];

    setAnalysisResults(mockResults);
    setTreatmentData(mockTreatments);
    setIsAnalyzing(false);
  };

  const handleImageUpload = (file, imageUrl) => {
    setImageFile(file);
    setUploadedImage(imageUrl);
    
    if (file && imageUrl) {
      performAnalysis(file, imageUrl);
    } else {
      setAnalysisResults(null);
      setTreatmentData(null);
    }
  };

  const handleExpertConsultation = () => {
    setShowExpertConsultation(true);
  };

  const handleSetReminder = (treatment) => {
    // Handle setting treatment reminder
    console.log('Setting reminder for treatment:', treatment);
  };

  const handleViewHistoryDetails = (item) => {
    // Handle viewing history item details
    console.log('Viewing history details:', item);
  };

  const tabs = [
    { id: 'detection', label: currentLabels?.tabDetection, icon: 'Camera' },
    { id: 'history', label: currentLabels?.tabHistory, icon: 'History' }
  ];

  return (
    <>
      <Helmet>
        <title>{currentLabels?.title} - AgroSarthi</title>
        <meta name="description" content={currentLabels?.description} />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <WeatherAlertBanner />
        
        <main className="container mx-auto px-4 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="Bug" size={24} className="text-primary" />
              </div>
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  {currentLabels?.title}
                </h1>
                <p className="text-muted-foreground">
                  {currentLabels?.description}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg w-fit">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 text-sm font-medium rounded-md transition-agricultural ${
                  activeTab === tab?.id
                    ? 'bg-card text-card-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-card-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
            {/* Main Content */}
            <div className="xl:col-span-3 space-y-6">
              {activeTab === 'detection' ? (
                <>
                  {/* Image Upload Section */}
                  <ImageUploadSection
                    onImageUpload={handleImageUpload}
                    isAnalyzing={isAnalyzing}
                    currentLanguage={currentLanguage}
                  />

                  {/* Analysis Results */}
                  {analysisResults && (
                    <AnalysisResults
                      results={analysisResults}
                      currentLanguage={currentLanguage}
                      onRequestExpert={handleExpertConsultation}
                    />
                  )}

                  {/* Treatment Recommendations */}
                  {treatmentData && (
                    <TreatmentRecommendations
                      treatments={treatmentData}
                      currentLanguage={currentLanguage}
                      onSetReminder={handleSetReminder}
                    />
                  )}
                </>
              ) : (
                /* Detection History */
                (<DetectionHistory
                  currentLanguage={currentLanguage}
                  onViewDetails={handleViewHistoryDetails}
                />)
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Tips */}
              <div className="bg-card rounded-lg border border-border p-4 shadow-organic">
                <h3 className="font-medium text-card-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Lightbulb" size={16} className="text-warning" />
                  <span>{currentLabels?.quickTips}</span>
                </h3>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start space-x-2">
                    <Icon name="Dot" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{currentLabels?.tip1}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Dot" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{currentLabels?.tip2}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Dot" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{currentLabels?.tip3}</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Icon name="Dot" size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    <span>{currentLabels?.tip4}</span>
                  </li>
                </ul>
              </div>

              {/* Help Section */}
              <div className="bg-card rounded-lg border border-border p-4 shadow-organic">
                <h3 className="font-medium text-card-foreground mb-2">
                  {currentLabels?.helpTitle}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {currentLabels?.helpDesc}
                </p>
                <div className="space-y-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleExpertConsultation}
                    iconName="MessageCircle"
                    iconPosition="left"
                    iconSize={14}
                    fullWidth
                  >
                    {currentLabels?.contactExpert}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="BookOpen"
                    iconPosition="left"
                    iconSize={14}
                    fullWidth
                  >
                    {currentLabels?.viewGuide}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Expert Consultation Modal */}
        {showExpertConsultation && (
          <ExpertConsultation
            currentLanguage={currentLanguage}
            onClose={() => setShowExpertConsultation(false)}
            detectionData={analysisResults}
          />
        )}

        <VoiceAssistant />
      </div>
    </>
  );
};

export default PestDiseaseDetection;