import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';

const QuickAccessGrid = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const navigate = useNavigate();

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const quickAccessItems = [
    {
      id: 'soil-health',
      path: '/soil-health-analysis',
      icon: 'Layers',
      color: 'bg-green-500',
      labels: {
        en: { title: 'Soil Health', subtitle: 'Check soil nutrients' },
        hi: { title: 'मिट्टी स्वास्थ्य', subtitle: 'मिट्टी के पोषक तत्व जांचें' },
        pa: { title: 'ਮਿੱਟੀ ਸਿਹਤ', subtitle: 'ਮਿੱਟੀ ਦੇ ਪੋਸ਼ਕ ਤੱਤ ਜਾਂਚੋ' },
        mr: { title: 'माती आरोग्य', subtitle: 'मातीतील पोषक द्रव्ये तपासा' }
      },
      stats: 'pH: 6.8 • Good'
    },
    {
      id: 'crop-advisory',
      path: '/ai-chat-assistant',
      icon: 'Sprout',
      color: 'bg-emerald-500',
      labels: {
        en: { title: 'Crop Advisory', subtitle: 'AI farming guidance' },
        hi: { title: 'फसल सलाह', subtitle: 'AI कृषि मार्गदर्शन' },
        pa: { title: 'ਫਸਲ ਸਲਾਹ', subtitle: 'AI ਖੇਤੀ ਮਾਰਗਦਰਸ਼ਨ' },
        mr: { title: 'पीक सल्ला', subtitle: 'AI शेती मार्गदर्शन' }
      },
      stats: '3 new tips'
    },
    {
      id: 'pest-detection',
      path: '/pest-disease-detection',
      icon: 'Bug',
      color: 'bg-orange-500',
      labels: {
        en: { title: 'Pest Detection', subtitle: 'Identify crop diseases' },
        hi: { title: 'कीट पहचान', subtitle: 'फसल रोग पहचानें' },
        pa: { title: 'ਕੀੜੇ ਪਛਾਣ', subtitle: 'ਫਸਲ ਰੋਗ ਪਛਾਣੋ' },
        mr: { title: 'कीड ओळख', subtitle: 'पीक रोग ओळखा' }
      },
      stats: 'No threats detected'
    },
    {
      id: 'market-prices',
      path: '/market-prices',
      icon: 'TrendingUp',
      color: 'bg-blue-500',
      labels: {
        en: { title: 'Market Prices', subtitle: 'Current crop rates' },
        hi: { title: 'बाजार भाव', subtitle: 'वर्तमान फसल दरें' },
        pa: { title: 'ਮਾਰਕੀਟ ਰੇਟ', subtitle: 'ਮੌਜੂਦਾ ਫਸਲ ਦਰਾਂ' },
        mr: { title: 'बाजार भाव', subtitle: 'सध्याचे पीक दर' }
      },
      stats: 'Wheat: ₹2,150/q'
    }
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {quickAccessItems?.map((item) => (
        <div
          key={item?.id}
          onClick={() => handleCardClick(item?.path)}
          className="bg-card rounded-xl p-6 border border-border shadow-organic hover:shadow-organic-lg transition-agricultural cursor-pointer group"
        >
          <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 ${item?.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-agricultural`}>
              <Icon name={item?.icon} size={24} className="text-white" />
            </div>
            <Icon name="ArrowUpRight" size={16} className="text-muted-foreground group-hover:text-accent transition-agricultural" />
          </div>

          <div className="space-y-2">
            <h3 className="font-heading font-semibold text-card-foreground group-hover:text-accent transition-agricultural">
              {item?.labels?.[currentLanguage]?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {item?.labels?.[currentLanguage]?.subtitle}
            </p>
            {item?.stats && (
              <div className="text-xs font-medium text-accent bg-accent/10 px-2 py-1 rounded-md inline-block">
                {item?.stats}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickAccessGrid;