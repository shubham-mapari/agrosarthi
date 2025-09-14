import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const SoilParametersForm = ({ formData, onFormChange, currentLanguage }) => {
  const phOptions = [
    { value: 'acidic', label: currentLanguage === 'en' ? 'Acidic (pH < 6.5)' : currentLanguage === 'hi' ? 'अम्लीय (pH < 6.5)' : currentLanguage === 'pa' ? 'ਤੇਜ਼ਾਬੀ (pH < 6.5)' : 'आम्लिक (pH < 6.5)' },
    { value: 'neutral', label: currentLanguage === 'en' ? 'Neutral (pH 6.5-7.5)' : currentLanguage === 'hi' ? 'तटस्थ (pH 6.5-7.5)' : currentLanguage === 'pa' ? 'ਨਿਰਪੱਖ (pH 6.5-7.5)' : 'तटस्थ (pH 6.5-7.5)' },
    { value: 'alkaline', label: currentLanguage === 'en' ? 'Alkaline (pH > 7.5)' : currentLanguage === 'hi' ? 'क्षारीय (pH > 7.5)' : currentLanguage === 'pa' ? 'ਖਾਰੀ (pH > 7.5)' : 'अल्कली (pH > 7.5)' }
  ];

  const moistureOptions = [
    { value: 'dry', label: currentLanguage === 'en' ? 'Dry (< 20%)' : currentLanguage === 'hi' ? 'सूखी (< 20%)' : currentLanguage === 'pa' ? 'ਸੁੱਕੀ (< 20%)' : 'कोरडी (< 20%)' },
    { value: 'moderate', label: currentLanguage === 'en' ? 'Moderate (20-40%)' : currentLanguage === 'hi' ? 'मध्यम (20-40%)' : currentLanguage === 'pa' ? 'ਮੱਧਮ (20-40%)' : 'मध्यम (20-40%)' },
    { value: 'moist', label: currentLanguage === 'en' ? 'Moist (> 40%)' : currentLanguage === 'hi' ? 'नम (> 40%)' : currentLanguage === 'pa' ? 'ਨਮ (> 40%)' : 'ओलसर (> 40%)' }
  ];

  const organicMatterOptions = [
    { value: 'low', label: currentLanguage === 'en' ? 'Low (< 2%)' : currentLanguage === 'hi' ? 'कम (< 2%)' : currentLanguage === 'pa' ? 'ਘੱਟ (< 2%)' : 'कमी (< 2%)' },
    { value: 'medium', label: currentLanguage === 'en' ? 'Medium (2-4%)' : currentLanguage === 'hi' ? 'मध्यम (2-4%)' : currentLanguage === 'pa' ? 'ਮੱਧਮ (2-4%)' : 'मध्यम (2-4%)' },
    { value: 'high', label: currentLanguage === 'en' ? 'High (> 4%)' : currentLanguage === 'hi' ? 'उच्च (> 4%)' : currentLanguage === 'pa' ? 'ਉੱਚ (> 4%)' : 'उच्च (> 4%)' }
  ];

  const previousCropOptions = [
    { value: 'rice', label: currentLanguage === 'en' ? 'Rice' : currentLanguage === 'hi' ? 'चावल' : currentLanguage === 'pa' ? 'ਚਾਵਲ' : 'तांदूळ' },
    { value: 'wheat', label: currentLanguage === 'en' ? 'Wheat' : currentLanguage === 'hi' ? 'गेहूं' : currentLanguage === 'pa' ? 'ਕਣਕ' : 'गहू' },
    { value: 'maize', label: currentLanguage === 'en' ? 'Maize' : currentLanguage === 'hi' ? 'मक्का' : currentLanguage === 'pa' ? 'ਮੱਕੀ' : 'मका' },
    { value: 'cotton', label: currentLanguage === 'en' ? 'Cotton' : currentLanguage === 'hi' ? 'कपास' : currentLanguage === 'pa' ? 'ਕਪਾਹ' : 'कापूस' },
    { value: 'sugarcane', label: currentLanguage === 'en' ? 'Sugarcane' : currentLanguage === 'hi' ? 'गन्ना' : currentLanguage === 'pa' ? 'ਗੰਨਾ' : 'ऊस' },
    { value: 'vegetables', label: currentLanguage === 'en' ? 'Vegetables' : currentLanguage === 'hi' ? 'सब्जियां' : currentLanguage === 'pa' ? 'ਸਬਜ਼ੀਆਂ' : 'भाज्या' },
    { value: 'pulses', label: currentLanguage === 'en' ? 'Pulses' : currentLanguage === 'hi' ? 'दालें' : currentLanguage === 'pa' ? 'ਦਾਲਾਂ' : 'डाळी' },
    { value: 'none', label: currentLanguage === 'en' ? 'No Previous Crop' : currentLanguage === 'hi' ? 'कोई पिछली फसल नहीं' : currentLanguage === 'pa' ? 'ਕੋਈ ਪਿਛਲੀ ਫਸਲ ਨਹੀਂ' : 'मागील पीक नाही' }
  ];

  const handleInputChange = (field, value) => {
    onFormChange({
      ...formData,
      [field]: value
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Settings" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-card-foreground">
          {currentLanguage === 'en' && 'Soil Parameters'}
          {currentLanguage === 'hi' && 'मिट्टी के पैरामीटर'}
          {currentLanguage === 'pa' && 'ਮਿੱਟੀ ਦੇ ਮਾਪਦੰਡ'}
          {currentLanguage === 'mr' && 'माती पॅरामीटर्स'}
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* pH Level */}
        <Select
          label={
            currentLanguage === 'en' ? 'pH Level' :
            currentLanguage === 'hi' ? 'pH स्तर' :
            currentLanguage === 'pa' ? 'pH ਪੱਧਰ' : 'pH पातळी'
          }
          description={
            currentLanguage === 'en' ? 'Soil acidity or alkalinity level' :
            currentLanguage === 'hi' ? 'मिट्टी की अम्लता या क्षारीयता का स्तर' :
            currentLanguage === 'pa' ? 'ਮਿੱਟੀ ਦੀ ਤੇਜ਼ਾਬੀ ਜਾਂ ਖਾਰੀ ਪੱਧਰ' : 'मातीची आम्लता किंवा अल्कली पातळी'
          }
          options={phOptions}
          value={formData?.phLevel}
          onChange={(value) => handleInputChange('phLevel', value)}
          placeholder={
            currentLanguage === 'en' ? 'Select pH level' :
            currentLanguage === 'hi' ? 'pH स्तर चुनें' :
            currentLanguage === 'pa' ? 'pH ਪੱਧਰ ਚੁਣੋ' : 'pH पातळी निवडा'
          }
        />

        {/* Moisture Content */}
        <Select
          label={
            currentLanguage === 'en' ? 'Moisture Content' :
            currentLanguage === 'hi' ? 'नमी की मात्रा' :
            currentLanguage === 'pa' ? 'ਨਮੀ ਦੀ ਮਾਤਰਾ' : 'आर्द्रता प्रमाण'
          }
          description={
            currentLanguage === 'en' ? 'Current soil moisture level' :
            currentLanguage === 'hi' ? 'वर्तमान मिट्टी की नमी का स्तर' :
            currentLanguage === 'pa' ? 'ਮੌਜੂਦਾ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਾ ਪੱਧਰ' : 'सध्याची माती आर्द्रता पातळी'
          }
          options={moistureOptions}
          value={formData?.moistureContent}
          onChange={(value) => handleInputChange('moistureContent', value)}
          placeholder={
            currentLanguage === 'en' ? 'Select moisture level' :
            currentLanguage === 'hi' ? 'नमी का स्तर चुनें' :
            currentLanguage === 'pa' ? 'ਨਮੀ ਦਾ ਪੱਧਰ ਚੁਣੋ' : 'आर्द्रता पातळी निवडा'
          }
        />

        {/* Organic Matter */}
        <Select
          label={
            currentLanguage === 'en' ? 'Organic Matter Content' :
            currentLanguage === 'hi' ? 'जैविक पदार्थ की मात्रा' :
            currentLanguage === 'pa' ? 'ਜੈਵਿਕ ਪਦਾਰਥ ਦੀ ਮਾਤਰਾ' : 'सेंद्रिय पदार्थ प्रमाण'
          }
          description={
            currentLanguage === 'en' ? 'Percentage of organic matter in soil' :
            currentLanguage === 'hi' ? 'मिट्टी में जैविक पदार्थ का प्रतिशत' :
            currentLanguage === 'pa' ? 'ਮਿੱਟੀ ਵਿੱਚ ਜੈਵਿਕ ਪਦਾਰਥ ਦਾ ਪ੍ਰਤੀਸ਼ਤ' : 'मातीमध्ये सेंद्रिय पदार्थाची टक्केवारी'
          }
          options={organicMatterOptions}
          value={formData?.organicMatter}
          onChange={(value) => handleInputChange('organicMatter', value)}
          placeholder={
            currentLanguage === 'en' ? 'Select organic matter level' :
            currentLanguage === 'hi' ? 'जैविक पदार्थ का स्तर चुनें' :
            currentLanguage === 'pa' ? 'ਜੈਵਿਕ ਪਦਾਰਥ ਦਾ ਪੱਧਰ ਚੁਣੋ' : 'सेंद्रिय पदार्थ पातळी निवडा'
          }
        />

        {/* Previous Crop */}
        <Select
          label={
            currentLanguage === 'en' ? 'Previous Crop' :
            currentLanguage === 'hi' ? 'पिछली फसल' :
            currentLanguage === 'pa' ? 'ਪਿਛਲੀ ਫਸਲ' : 'मागील पीक'
          }
          description={
            currentLanguage === 'en' ? 'Last crop grown on this land' :
            currentLanguage === 'hi' ? 'इस जमीन पर उगाई गई अंतिम फसल' :
            currentLanguage === 'pa' ? 'ਇਸ ਜ਼ਮੀਨ ਤੇ ਉਗਾਈ ਗਈ ਆਖਰੀ ਫਸਲ' : 'या जमिनीवर घेतलेले शेवटचे पीक'
          }
          options={previousCropOptions}
          value={formData?.previousCrop}
          onChange={(value) => handleInputChange('previousCrop', value)}
          placeholder={
            currentLanguage === 'en' ? 'Select previous crop' :
            currentLanguage === 'hi' ? 'पिछली फसल चुनें' :
            currentLanguage === 'pa' ? 'ਪਿਛਲੀ ਫਸਲ ਚੁਣੋ' : 'मागील पीक निवडा'
          }
        />

        {/* Land Area */}
        <Input
          type="number"
          label={
            currentLanguage === 'en' ? 'Land Area (Acres)' :
            currentLanguage === 'hi' ? 'भूमि क्षेत्र (एकड़)' :
            currentLanguage === 'pa' ? 'ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ (ਏਕੜ)' : 'जमिनीचे क्षेत्रफळ (एकर)'
          }
          description={
            currentLanguage === 'en' ? 'Total cultivable land area' :
            currentLanguage === 'hi' ? 'कुल खेती योग्य भूमि क्षेत्र' :
            currentLanguage === 'pa' ? 'ਕੁੱਲ ਖੇਤੀ ਯੋਗ ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ' : 'एकूण शेतीयोग्य जमिनीचे क्षेत्रफळ'
          }
          placeholder={
            currentLanguage === 'en' ? 'Enter land area' :
            currentLanguage === 'hi' ? 'भूमि क्षेत्र दर्ज करें' :
            currentLanguage === 'pa' ? 'ਜ਼ਮੀਨ ਦਾ ਖੇਤਰ ਦਾਖਲ ਕਰੋ' : 'जमिनीचे क्षेत्रफळ प्रविष्ट करा'
          }
          value={formData?.landArea}
          onChange={(e) => handleInputChange('landArea', e?.target?.value)}
          min="0.1"
          step="0.1"
        />

        {/* Irrigation Type */}
        <Select
          label={
            currentLanguage === 'en' ? 'Irrigation Method' :
            currentLanguage === 'hi' ? 'सिंचाई की विधि' :
            currentLanguage === 'pa' ? 'ਸਿੰਚਾਈ ਦੀ ਵਿਧੀ' : 'सिंचन पद्धती'
          }
          description={
            currentLanguage === 'en' ? 'Primary irrigation method used' :
            currentLanguage === 'hi' ? 'उपयोग की जाने वाली मुख्य सिंचाई विधि' :
            currentLanguage === 'pa' ? 'ਵਰਤੀ ਜਾਣ ਵਾਲੀ ਮੁੱਖ ਸਿੰਚਾਈ ਵਿਧੀ' : 'वापरली जाणारी मुख्य सिंचन पद्धती'
          }
          options={[
            { value: 'flood', label: currentLanguage === 'en' ? 'Flood Irrigation' : currentLanguage === 'hi' ? 'बाढ़ सिंचाई' : currentLanguage === 'pa' ? 'ਹੜ੍ਹ ਸਿੰਚਾਈ' : 'पूर सिंचन' },
            { value: 'drip', label: currentLanguage === 'en' ? 'Drip Irrigation' : currentLanguage === 'hi' ? 'ड्रिप सिंचाई' : currentLanguage === 'pa' ? 'ਡ੍ਰਿਪ ਸਿੰਚਾਈ' : 'ठिबक सिंचन' },
            { value: 'sprinkler', label: currentLanguage === 'en' ? 'Sprinkler Irrigation' : currentLanguage === 'hi' ? 'स्प्रिंकलर सिंचाई' : currentLanguage === 'pa' ? 'ਸਪ੍ਰਿੰਕਲਰ ਸਿੰਚਾਈ' : 'फवारणी सिंचन' },
            { value: 'rainfed', label: currentLanguage === 'en' ? 'Rain-fed' : currentLanguage === 'hi' ? 'वर्षा आधारित' : currentLanguage === 'pa' ? 'ਮੀਂਹ ਆਧਾਰਿਤ' : 'पावसावर अवलंबून' }
          ]}
          value={formData?.irrigationType}
          onChange={(value) => handleInputChange('irrigationType', value)}
          placeholder={
            currentLanguage === 'en' ? 'Select irrigation method' :
            currentLanguage === 'hi' ? 'सिंचाई विधि चुनें' :
            currentLanguage === 'pa' ? 'ਸਿੰਚਾਈ ਵਿਧੀ ਚੁਣੋ' : 'सिंचन पद्धती निवडा'
          }
        />
      </div>
    </div>
  );
};

export default SoilParametersForm;