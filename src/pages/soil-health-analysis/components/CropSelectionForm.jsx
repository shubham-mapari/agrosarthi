import React from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const CropSelectionForm = ({ formData, onFormChange, currentLanguage }) => {
  const cropOptions = [
    { value: 'rice', label: currentLanguage === 'en' ? 'Rice' : currentLanguage === 'hi' ? 'चावल' : currentLanguage === 'pa' ? 'ਚਾਵਲ' : 'तांदूळ' },
    { value: 'wheat', label: currentLanguage === 'en' ? 'Wheat' : currentLanguage === 'hi' ? 'गेहूं' : currentLanguage === 'pa' ? 'ਕਣਕ' : 'गहू' },
    { value: 'maize', label: currentLanguage === 'en' ? 'Maize' : currentLanguage === 'hi' ? 'मक्का' : currentLanguage === 'pa' ? 'ਮੱਕੀ' : 'मका' },
    { value: 'cotton', label: currentLanguage === 'en' ? 'Cotton' : currentLanguage === 'hi' ? 'कपास' : currentLanguage === 'pa' ? 'ਕਪਾਹ' : 'कापूस' },
    { value: 'sugarcane', label: currentLanguage === 'en' ? 'Sugarcane' : currentLanguage === 'hi' ? 'गन्ना' : currentLanguage === 'pa' ? 'ਗੰਨਾ' : 'ऊस' },
    { value: 'tomato', label: currentLanguage === 'en' ? 'Tomato' : currentLanguage === 'hi' ? 'टमाटर' : currentLanguage === 'pa' ? 'ਟਮਾਟਰ' : 'टोमॅटो' },
    { value: 'potato', label: currentLanguage === 'en' ? 'Potato' : currentLanguage === 'hi' ? 'आलू' : currentLanguage === 'pa' ? 'ਆਲੂ' : 'बटाटा' },
    { value: 'onion', label: currentLanguage === 'en' ? 'Onion' : currentLanguage === 'hi' ? 'प्याज' : currentLanguage === 'pa' ? 'ਪਿਆਜ਼' : 'कांदा' },
    { value: 'soybean', label: currentLanguage === 'en' ? 'Soybean' : currentLanguage === 'hi' ? 'सोयाबीन' : currentLanguage === 'pa' ? 'ਸੋਇਆਬੀਨ' : 'सोयाबीन' },
    { value: 'groundnut', label: currentLanguage === 'en' ? 'Groundnut' : currentLanguage === 'hi' ? 'मूंगफली' : currentLanguage === 'pa' ? 'ਮੂੰਗਫਲੀ' : 'भुईमूग' }
  ];

  const seasonOptions = [
    { value: 'kharif', label: currentLanguage === 'en' ? 'Kharif (Monsoon)' : currentLanguage === 'hi' ? 'खरीफ (मानसून)' : currentLanguage === 'pa' ? 'ਖਰੀਫ (ਮਾਨਸੂਨ)' : 'खरीप (पावसाळा)' },
    { value: 'rabi', label: currentLanguage === 'en' ? 'Rabi (Winter)' : currentLanguage === 'hi' ? 'रबी (सर्दी)' : currentLanguage === 'pa' ? 'ਰਬੀ (ਸਰਦੀ)' : 'रब्बी (हिवाळा)' },
    { value: 'zaid', label: currentLanguage === 'en' ? 'Zaid (Summer)' : currentLanguage === 'hi' ? 'जायद (गर्मी)' : currentLanguage === 'pa' ? 'ਜ਼ਾਇਦ (ਗਰਮੀ)' : 'झायद (उन्हाळा)' }
  ];

  const handleInputChange = (field, value) => {
    onFormChange({
      ...formData,
      [field]: value
    });
  };

  const handleCropToggle = (cropValue) => {
    const currentCrops = formData?.selectedCrops || [];
    const updatedCrops = currentCrops?.includes(cropValue)
      ? currentCrops?.filter(crop => crop !== cropValue)
      : [...currentCrops, cropValue];
    
    handleInputChange('selectedCrops', updatedCrops);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Sprout" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-card-foreground">
          {currentLanguage === 'en' && 'Crop Planning'}
          {currentLanguage === 'hi' && 'फसल योजना'}
          {currentLanguage === 'pa' && 'ਫਸਲ ਯੋਜਨਾ'}
          {currentLanguage === 'mr' && 'पीक नियोजन'}
        </h3>
      </div>
      {/* Primary Crop Selection */}
      <Select
        label={
          currentLanguage === 'en' ? 'Primary Crop' :
          currentLanguage === 'hi' ? 'मुख्य फसल' :
          currentLanguage === 'pa' ? 'ਮੁੱਖ ਫਸਲ' : 'मुख्य पीक'
        }
        description={
          currentLanguage === 'en' ? 'Main crop you plan to grow' :
          currentLanguage === 'hi' ? 'मुख्य फसल जो आप उगाना चाहते हैं' :
          currentLanguage === 'pa' ? 'ਮੁੱਖ ਫਸਲ ਜੋ ਤੁਸੀਂ ਉਗਾਉਣਾ ਚਾਹੁੰਦੇ ਹੋ' : 'मुख्य पीक जे तुम्ही घेऊ इच्छिता'
        }
        options={cropOptions}
        value={formData?.primaryCrop}
        onChange={(value) => handleInputChange('primaryCrop', value)}
        placeholder={
          currentLanguage === 'en' ? 'Select primary crop' :
          currentLanguage === 'hi' ? 'मुख्य फसल चुनें' :
          currentLanguage === 'pa' ? 'ਮੁੱਖ ਫਸਲ ਚੁਣੋ' : 'मुख्य पीक निवडा'
        }
        searchable
      />
      {/* Season Selection */}
      <Select
        label={
          currentLanguage === 'en' ? 'Growing Season' :
          currentLanguage === 'hi' ? 'बुआई का मौसम' :
          currentLanguage === 'pa' ? 'ਬੀਜਣ ਦਾ ਮੌਸਮ' : 'पेरणीचा हंगाम'
        }
        description={
          currentLanguage === 'en' ? 'Season when you plan to grow the crop' :
          currentLanguage === 'hi' ? 'मौसम जब आप फसल उगाने की योजना बना रहे हैं' :
          currentLanguage === 'pa' ? 'ਮੌਸਮ ਜਦੋਂ ਤੁਸੀਂ ਫਸਲ ਉਗਾਉਣ ਦੀ ਯੋਜਨਾ ਬਣਾ ਰਹੇ ਹੋ' : 'हंगाम जेव्हा तुम्ही पीक घेण्याची योजना करत आहात'
        }
        options={seasonOptions}
        value={formData?.growingSeason}
        onChange={(value) => handleInputChange('growingSeason', value)}
        placeholder={
          currentLanguage === 'en' ? 'Select growing season' :
          currentLanguage === 'hi' ? 'बुआई का मौसम चुनें' :
          currentLanguage === 'pa' ? 'ਬੀਜਣ ਦਾ ਮੌਸਮ ਚੁਣੋ' : 'पेरणीचा हंगाम निवडा'
        }
      />
      {/* Multiple Crop Selection */}
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-medium text-card-foreground mb-2">
            {currentLanguage === 'en' && 'Additional Crops (Optional)'}
            {currentLanguage === 'hi' && 'अतिरिक्त फसलें (वैकल्पिक)'}
            {currentLanguage === 'pa' && 'ਵਾਧੂ ਫਸਲਾਂ (ਵਿਕਲਪਿਕ)'}
            {currentLanguage === 'mr' && 'अतिरिक्त पिके (पर्यायी)'}
          </h4>
          <p className="text-xs text-muted-foreground mb-3">
            {currentLanguage === 'en' && 'Select other crops you might grow for intercropping or rotation'}
            {currentLanguage === 'hi' && 'अन्य फसलें चुनें जो आप मिश्रित खेती या फसल चक्र के लिए उगा सकते हैं'}
            {currentLanguage === 'pa' && 'ਹੋਰ ਫਸਲਾਂ ਚੁਣੋ ਜੋ ਤੁਸੀਂ ਮਿਸ਼ਰਿਤ ਖੇਤੀ ਜਾਂ ਫਸਲ ਚੱਕਰ ਲਈ ਉਗਾ ਸਕਦੇ ਹੋ'}
            {currentLanguage === 'mr' && 'इतर पिके निवडा जी तुम्ही मिश्र लागवड किंवा पीक फेरफारासाठी घेऊ शकता'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {cropOptions?.map((crop) => (
            <Checkbox
              key={crop?.value}
              label={crop?.label}
              checked={(formData?.selectedCrops || [])?.includes(crop?.value)}
              onChange={() => handleCropToggle(crop?.value)}
              disabled={formData?.primaryCrop === crop?.value}
              className="text-sm"
            />
          ))}
        </div>
      </div>
      {/* Farming Experience */}
      <Select
        label={
          currentLanguage === 'en' ? 'Farming Experience' :
          currentLanguage === 'hi' ? 'खेती का अनुभव' :
          currentLanguage === 'pa' ? 'ਖੇਤੀ ਦਾ ਤਜਰਬਾ' : 'शेतीचा अनुभव'
        }
        description={
          currentLanguage === 'en' ? 'Your experience in farming' :
          currentLanguage === 'hi' ? 'खेती में आपका अनुभव' :
          currentLanguage === 'pa' ? 'ਖੇਤੀ ਵਿੱਚ ਤੁਹਾਡਾ ਤਜਰਬਾ' : 'शेतीमधील तुमचा अनुभव'
        }
        options={[
          { value: 'beginner', label: currentLanguage === 'en' ? 'Beginner (0-2 years)' : currentLanguage === 'hi' ? 'शुरुआती (0-2 साल)' : currentLanguage === 'pa' ? 'ਸ਼ੁਰੂਆਤੀ (0-2 ਸਾਲ)' : 'नवशिक्या (0-2 वर्षे)' },
          { value: 'intermediate', label: currentLanguage === 'en' ? 'Intermediate (3-10 years)' : currentLanguage === 'hi' ? 'मध्यम (3-10 साल)' : currentLanguage === 'pa' ? 'ਮੱਧਮ (3-10 ਸਾਲ)' : 'मध्यम (3-10 वर्षे)' },
          { value: 'experienced', label: currentLanguage === 'en' ? 'Experienced (10+ years)' : currentLanguage === 'hi' ? 'अनुभवी (10+ साल)' : currentLanguage === 'pa' ? 'ਤਜਰਬੇਕਾਰ (10+ ਸਾਲ)' : 'अनुभवी (10+ वर्षे)' }
        ]}
        value={formData?.farmingExperience}
        onChange={(value) => handleInputChange('farmingExperience', value)}
        placeholder={
          currentLanguage === 'en' ? 'Select experience level' :
          currentLanguage === 'hi' ? 'अनुभव स्तर चुनें' :
          currentLanguage === 'pa' ? 'ਤਜਰਬੇ ਦਾ ਪੱਧਰ ਚੁਣੋ' : 'अनुभव पातळी निवडा'
        }
      />
    </div>
  );
};

export default CropSelectionForm;