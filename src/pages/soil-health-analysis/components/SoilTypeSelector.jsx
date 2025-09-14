import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SoilTypeSelector = ({ selectedSoilType, onSoilTypeChange, currentLanguage }) => {
  const soilTypes = [
    {
      id: 'clay',
      name: {
        en: 'Clay Soil',
        hi: 'चिकनी मिट्टी',
        pa: 'ਮਿੱਟੀ ਦੀ ਮਿੱਟੀ',
        mr: 'चिकणमाती'
      },
      description: {
        en: 'Heavy, water-retaining soil with fine particles',
        hi: 'भारी, पानी रोकने वाली बारीक कणों वाली मिट्टी',
        pa: 'ਭਾਰੀ, ਪਾਣੀ ਰੋਕਣ ਵਾਲੀ ਬਾਰੀਕ ਕਣਾਂ ਵਾਲੀ ਮਿੱਟੀ',
        mr: 'जड, पाणी धरून ठेवणारी बारीक कणांची माती'
      },
      characteristics: {
        en: 'Good for rice, wheat',
        hi: 'चावल, गेहूं के लिए अच्छी',
        pa: 'ਚਾਵਲ, ਕਣਕ ਲਈ ਚੰਗੀ',
        mr: 'तांदूळ, गहू साठी चांगली'
      },
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      color: 'bg-amber-100 border-amber-300'
    },
    {
      id: 'loam',
      name: {
        en: 'Loam Soil',
        hi: 'दोमट मिट्टी',
        pa: 'ਦੋਮਟ ਮਿੱਟੀ',
        mr: 'दोमट माती'
      },
      description: {
        en: 'Balanced mixture of sand, silt, and clay',
        hi: 'रेत, गाद और मिट्टी का संतुलित मिश्रण',
        pa: 'ਰੇਤ, ਗਾਦ ਅਤੇ ਮਿੱਟੀ ਦਾ ਸੰਤੁਲਿਤ ਮਿਸ਼ਰਣ',
        mr: 'वाळू, गाळ आणि चिकणमाती यांचे संतुलित मिश्रण'
      },
      characteristics: {
        en: 'Ideal for most crops',
        hi: 'अधिकांश फसलों के लिए आदर्श',
        pa: 'ਜ਼ਿਆਦਾਤਰ ਫਸਲਾਂ ਲਈ ਆਦਰਸ਼',
        mr: 'बहुतेक पिकांसाठी आदर्श'
      },
      image: 'https://images.pexels.com/photos/1108101/pexels-photo-1108101.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      color: 'bg-green-100 border-green-300'
    },
    {
      id: 'sandy',
      name: {
        en: 'Sandy Soil',
        hi: 'रेतीली मिट्टी',
        pa: 'ਰੇਤਲੀ ਮਿੱਟੀ',
        mr: 'वालुकामय माती'
      },
      description: {
        en: 'Light, well-draining soil with large particles',
        hi: 'हल्की, अच्छी जल निकासी वाली बड़े कणों वाली मिट्टी',
        pa: 'ਹਲਕੀ, ਚੰਗੀ ਪਾਣੀ ਨਿਕਾਸ ਵਾਲੀ ਵੱਡੇ ਕਣਾਂ ਵਾਲੀ ਮਿੱਟੀ',
        mr: 'हलकी, चांगली पाणी निचरा होणारी मोठ्या कणांची माती'
      },
      characteristics: {
        en: 'Good for vegetables, fruits',
        hi: 'सब्जियों, फलों के लिए अच्छी',
        pa: 'ਸਬਜ਼ੀਆਂ, ਫਲਾਂ ਲਈ ਚੰਗੀ',
        mr: 'भाज्या, फळांसाठी चांगली'
      },
      image: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=300&h=200&fit=crop',
      color: 'bg-yellow-100 border-yellow-300'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center space-x-2 mb-4">
        <Icon name="Layers" size={20} className="text-primary" />
        <h3 className="text-lg font-semibold text-card-foreground">
          {currentLanguage === 'en' && 'Select Your Soil Type'}
          {currentLanguage === 'hi' && 'अपनी मिट्टी का प्रकार चुनें'}
          {currentLanguage === 'pa' && 'ਆਪਣੀ ਮਿੱਟੀ ਦੀ ਕਿਸਮ ਚੁਣੋ'}
          {currentLanguage === 'mr' && 'आपल्या मातीचा प्रकार निवडा'}
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {soilTypes?.map((soilType) => (
          <div
            key={soilType?.id}
            onClick={() => onSoilTypeChange(soilType?.id)}
            className={`cursor-pointer rounded-lg border-2 p-4 transition-agricultural hover:shadow-organic ${
              selectedSoilType === soilType?.id
                ? `${soilType?.color} border-opacity-100`
                : 'bg-card border-border hover:border-primary/30'
            }`}
          >
            <div className="aspect-video rounded-lg overflow-hidden mb-3">
              <Image
                src={soilType?.image}
                alt={soilType?.name?.[currentLanguage]}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-2">
              <h4 className="font-medium text-card-foreground">
                {soilType?.name?.[currentLanguage]}
              </h4>
              <p className="text-sm text-muted-foreground">
                {soilType?.description?.[currentLanguage]}
              </p>
              <div className="flex items-center space-x-1">
                <Icon name="Sprout" size={14} className="text-primary" />
                <p className="text-xs text-primary font-medium">
                  {soilType?.characteristics?.[currentLanguage]}
                </p>
              </div>
            </div>

            {selectedSoilType === soilType?.id && (
              <div className="mt-3 flex items-center justify-center">
                <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="Check" size={14} className="text-primary-foreground" />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SoilTypeSelector;