import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FertilizerRecommendations = ({ recommendations, currentLanguage }) => {
  const npkData = [
    { name: 'N', value: recommendations?.npk?.nitrogen || 120, color: '#4CAF50' },
    { name: 'P', value: recommendations?.npk?.phosphorus || 60, color: '#FF9800' },
    { name: 'K', value: recommendations?.npk?.potassium || 40, color: '#2196F3' }
  ];

  const soilHealthScore = recommendations?.soilHealthScore || 75;
  const improvementProjection = [
    { month: currentLanguage === 'en' ? 'Current' : currentLanguage === 'hi' ? 'वर्तमान' : currentLanguage === 'pa' ? 'ਮੌਜੂਦਾ' : 'सध्या', score: soilHealthScore },
    { month: currentLanguage === 'en' ? '3 Months' : currentLanguage === 'hi' ? '3 महीने' : currentLanguage === 'pa' ? '3 ਮਹੀਨੇ' : '3 महिने', score: soilHealthScore + 8 },
    { month: currentLanguage === 'en' ? '6 Months' : currentLanguage === 'hi' ? '6 महीने' : currentLanguage === 'pa' ? '6 ਮਹੀਨੇ' : '6 महिने', score: soilHealthScore + 15 },
    { month: currentLanguage === 'en' ? '12 Months' : currentLanguage === 'hi' ? '12 महीने' : currentLanguage === 'pa' ? '12 ਮਹੀਨੇ' : '12 महिने', score: Math.min(soilHealthScore + 25, 95) }
  ];

  const fertilizerRecommendations = [
    {
      type: 'chemical',
      name: currentLanguage === 'en' ? 'NPK Complex (12:32:16)' : currentLanguage === 'hi' ? 'NPK कॉम्प्लेक्स (12:32:16)' : currentLanguage === 'pa' ? 'NPK ਕੰਪਲੈਕਸ (12:32:16)' : 'NPK कॉम्प्लेक्स (12:32:16)',
      quantity: '150 kg/acre',
      timing: currentLanguage === 'en' ? 'At sowing' : currentLanguage === 'hi' ? 'बुआई के समय' : currentLanguage === 'pa' ? 'ਬੀਜਣ ਦੇ ਸਮੇਂ' : 'पेरणीच्या वेळी',
      cost: '₹2,400',
      benefits: currentLanguage === 'en' ? 'Balanced nutrition for early growth' : currentLanguage === 'hi' ? 'प्रारंभिक वृद्धि के लिए संतुलित पोषण' : currentLanguage === 'pa' ? 'ਸ਼ੁਰੂਆਤੀ ਵਿਕਾਸ ਲਈ ਸੰਤੁਲਿਤ ਪੋਸ਼ਣ' : 'सुरुवातीच्या वाढीसाठी संतुलित पोषण'
    },
    {
      type: 'chemical',
      name: currentLanguage === 'en' ? 'Urea (46% N)' : currentLanguage === 'hi' ? 'यूरिया (46% N)' : currentLanguage === 'pa' ? 'ਯੂਰੀਆ (46% N)' : 'युरिया (46% N)',
      quantity: '100 kg/acre',
      timing: currentLanguage === 'en' ? '30 days after sowing' : currentLanguage === 'hi' ? 'बुआई के 30 दिन बाद' : currentLanguage === 'pa' ? 'ਬੀਜਣ ਤੋਂ 30 ਦਿਨ ਬਾਅਦ' : 'पेरणीनंतर 30 दिवसांनी',
      cost: '₹1,200',
      benefits: currentLanguage === 'en' ? 'Nitrogen boost for vegetative growth' : currentLanguage === 'hi' ? 'वनस्पति विकास के लिए नाइट्रोजन बूस्ट' : currentLanguage === 'pa' ? 'ਬਨਸਪਤੀ ਵਿਕਾਸ ਲਈ ਨਾਈਟ੍ਰੋਜਨ ਬੂਸਟ' : 'वनस्पती वाढीसाठी नायट्रोजन बूस्ट'
    },
    {
      type: 'organic',
      name: currentLanguage === 'en' ? 'Vermicompost' : currentLanguage === 'hi' ? 'वर्मीकम्पोस्ट' : currentLanguage === 'pa' ? 'ਵਰਮੀਕੰਪੋਸਟ' : 'व्हर्मीकम्पोस्ट',
      quantity: '500 kg/acre',
      timing: currentLanguage === 'en' ? 'Before land preparation' : currentLanguage === 'hi' ? 'भूमि तैयारी से पहले' : currentLanguage === 'pa' ? 'ਜ਼ਮੀਨ ਤਿਆਰੀ ਤੋਂ ਪਹਿਲਾਂ' : 'जमीन तयारीपूर्वी',
      cost: '₹1,500',
      benefits: currentLanguage === 'en' ? 'Improves soil structure and water retention' : currentLanguage === 'hi' ? 'मिट्टी की संरचना और जल धारण में सुधार' : currentLanguage === 'pa' ? 'ਮਿੱਟੀ ਦੀ ਬਣਤਰ ਅਤੇ ਪਾਣੀ ਧਾਰਣ ਵਿੱਚ ਸੁਧਾਰ' : 'मातीची रचना आणि पाणी धारणा सुधारते'
    },
    {
      type: 'organic',
      name: currentLanguage === 'en' ? 'Neem Cake' : currentLanguage === 'hi' ? 'नीम खली' : currentLanguage === 'pa' ? 'ਨਿੰਮ ਖਲੀ' : 'कडुनिंबाची खळी',
      quantity: '200 kg/acre',
      timing: currentLanguage === 'en' ? 'With vermicompost' : currentLanguage === 'hi' ? 'वर्मीकम्पोस्ट के साथ' : currentLanguage === 'pa' ? 'ਵਰਮੀਕੰਪੋਸਟ ਦੇ ਨਾਲ' : 'व्हर्मीकम्पोस्टसह',
      cost: '₹800',
      benefits: currentLanguage === 'en' ? 'Natural pest control and slow-release nitrogen' : currentLanguage === 'hi' ? 'प्राकृतिक कीट नियंत्रण और धीमी गति से नाइट्रोजन रिलीज' : currentLanguage === 'pa' ? 'ਕੁਦਰਤੀ ਕੀੜੇ ਨਿਯੰਤਰਣ ਅਤੇ ਹੌਲੀ ਗਤੀ ਨਾਲ ਨਾਈਟ੍ਰੋਜਨ ਰਿਲੀਜ਼' : 'नैसर्गिक कीड नियंत्रण आणि मंद गतीने नायट्रोजन सोडणे'
    }
  ];

  const totalCost = fertilizerRecommendations?.reduce((sum, item) => {
    return sum + parseInt(item?.cost?.replace('₹', '')?.replace(',', ''));
  }, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-2">
          <Icon name="Target" size={20} className="text-primary" />
          <h3 className="text-lg font-semibold text-card-foreground">
            {currentLanguage === 'en' && 'AI Fertilizer Recommendations'}
            {currentLanguage === 'hi' && 'AI उर्वरक सिफारिशें'}
            {currentLanguage === 'pa' && 'AI ਖਾਦ ਸਿਫਾਰਸ਼ਾਂ'}
            {currentLanguage === 'mr' && 'AI खत शिफारसी'}
          </h3>
        </div>
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${soilHealthScore >= 80 ? 'bg-success' : soilHealthScore >= 60 ? 'bg-warning' : 'bg-error'}`}></div>
          <span className="text-sm font-medium text-card-foreground">
            {currentLanguage === 'en' && `Soil Health: ${soilHealthScore}%`}
            {currentLanguage === 'hi' && `मिट्टी स्वास्थ्य: ${soilHealthScore}%`}
            {currentLanguage === 'pa' && `ਮਿੱਟੀ ਸਿਹਤ: ${soilHealthScore}%`}
            {currentLanguage === 'mr' && `माती आरोग्य: ${soilHealthScore}%`}
          </span>
        </div>
      </div>
      {/* NPK Requirements Chart */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-md font-medium text-card-foreground mb-4">
          {currentLanguage === 'en' && 'NPK Requirements (kg/acre)'}
          {currentLanguage === 'hi' && 'NPK आवश्यकताएं (किग्रा/एकड़)'}
          {currentLanguage === 'pa' && 'NPK ਲੋੜਾਂ (ਕਿਗ੍ਰਾ/ਏਕੜ)'}
          {currentLanguage === 'mr' && 'NPK गरजा (किग्रा/एकर)'}
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={npkData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip 
                formatter={(value, name) => [
                  `${value} kg/acre`,
                  name === 'N' ? 'Nitrogen' : name === 'P' ? 'Phosphorus' : 'Potassium'
                ]}
              />
              <Bar dataKey="value" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Fertilizer Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {fertilizerRecommendations?.map((fertilizer, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={fertilizer?.type === 'organic' ? 'Leaf' : 'Zap'} 
                  size={16} 
                  className={fertilizer?.type === 'organic' ? 'text-success' : 'text-warning'} 
                />
                <span className={`text-xs px-2 py-1 rounded-full ${
                  fertilizer?.type === 'organic' ?'bg-success/10 text-success' :'bg-warning/10 text-warning'
                }`}>
                  {fertilizer?.type === 'organic' 
                    ? (currentLanguage === 'en' ? 'Organic' : currentLanguage === 'hi' ? 'जैविक' : currentLanguage === 'pa' ? 'ਜੈਵਿਕ' : 'सेंद्रिय')
                    : (currentLanguage === 'en' ? 'Chemical' : currentLanguage === 'hi' ? 'रासायनिक' : currentLanguage === 'pa' ? 'ਰਸਾਇਣਕ' : 'रासायनिक')
                  }
                </span>
              </div>
              <span className="text-lg font-bold text-primary">{fertilizer?.cost}</span>
            </div>
            
            <h5 className="font-medium text-card-foreground mb-2">{fertilizer?.name}</h5>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-center space-x-2">
                <Icon name="Package" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">
                  {currentLanguage === 'en' ? 'Quantity:' : currentLanguage === 'hi' ? 'मात्रा:' : currentLanguage === 'pa' ? 'ਮਾਤਰਾ:' : 'प्रमाण:'}
                </span>
                <span className="font-medium text-card-foreground">{fertilizer?.quantity}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">
                  {currentLanguage === 'en' ? 'Timing:' : currentLanguage === 'hi' ? 'समय:' : currentLanguage === 'pa' ? 'ਸਮਾਂ:' : 'वेळ:'}
                </span>
                <span className="font-medium text-card-foreground">{fertilizer?.timing}</span>
              </div>
              
              <p className="text-muted-foreground mt-2">{fertilizer?.benefits}</p>
            </div>
          </div>
        ))}
      </div>
      {/* Cost Summary */}
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-md font-medium text-card-foreground">
            {currentLanguage === 'en' && 'Total Fertilizer Cost'}
            {currentLanguage === 'hi' && 'कुल उर्वरक लागत'}
            {currentLanguage === 'pa' && 'ਕੁੱਲ ਖਾਦ ਲਾਗਤ'}
            {currentLanguage === 'mr' && 'एकूण खत खर्च'}
          </h4>
          <span className="text-xl font-bold text-primary">₹{totalCost?.toLocaleString('en-IN')}</span>
        </div>
        <p className="text-sm text-muted-foreground">
          {currentLanguage === 'en' && 'Estimated cost per acre for complete fertilizer program'}
          {currentLanguage === 'hi' && 'पूर्ण उर्वरक कार्यक्रम के लिए प्रति एकड़ अनुमानित लागत'}
          {currentLanguage === 'pa' && 'ਪੂਰੇ ਖਾਦ ਪ੍ਰੋਗਰਾਮ ਲਈ ਪ੍ਰਤੀ ਏਕੜ ਅਨੁਮਾਨਿਤ ਲਾਗਤ'}
          {currentLanguage === 'mr' && 'संपूर्ण खत कार्यक्रमासाठी प्रति एकर अंदाजित खर्च'}
        </p>
      </div>
      {/* Soil Health Improvement Projection */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="text-md font-medium text-card-foreground mb-4">
          {currentLanguage === 'en' && 'Soil Health Improvement Projection'}
          {currentLanguage === 'hi' && 'मिट्टी स्वास्थ्य सुधार प्रक्षेपण'}
          {currentLanguage === 'pa' && 'ਮਿੱਟੀ ਸਿਹਤ ਸੁਧਾਰ ਪ੍ਰੋਜੈਕਸ਼ਨ'}
          {currentLanguage === 'mr' && 'माती आरोग्य सुधारणा प्रक्षेपण'}
        </h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={improvementProjection}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis domain={[0, 100]} />
              <Tooltip formatter={(value) => [`${value}%`, 'Health Score']} />
              <Bar dataKey="score" fill="#4CAF50" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button variant="default" iconName="Download" iconPosition="left" className="flex-1">
          {currentLanguage === 'en' && 'Download Report'}
          {currentLanguage === 'hi' && 'रिपोर्ट डाउनलोड करें'}
          {currentLanguage === 'pa' && 'ਰਿਪੋਰਟ ਡਾਊਨਲੋਡ ਕਰੋ'}
          {currentLanguage === 'mr' && 'अहवाल डाउनलोड करा'}
        </Button>
        <Button variant="outline" iconName="Bell" iconPosition="left" className="flex-1">
          {currentLanguage === 'en' && 'Set Reminders'}
          {currentLanguage === 'hi' && 'रिमाइंडर सेट करें'}
          {currentLanguage === 'pa' && 'ਰਿਮਾਈਂਡਰ ਸੈੱਟ ਕਰੋ'}
          {currentLanguage === 'mr' && 'स्मरणपत्रे सेट करा'}
        </Button>
        <Button variant="secondary" iconName="Share" iconPosition="left" className="flex-1">
          {currentLanguage === 'en' && 'Share with Expert'}
          {currentLanguage === 'hi' && 'विशेषज्ञ के साथ साझा करें'}
          {currentLanguage === 'pa' && 'ਮਾਹਰ ਨਾਲ ਸਾਂਝਾ ਕਰੋ'}
          {currentLanguage === 'mr' && 'तज्ञांसह सामायिक करा'}
        </Button>
      </div>
    </div>
  );
};

export default FertilizerRecommendations;