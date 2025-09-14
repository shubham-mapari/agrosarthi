import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const StatsOverview = () => {
  const [currentLanguage, setCurrentLanguage] = useState('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);
  }, []);

  const stats = [
    {
      id: 'land',
      icon: 'MapPin',
      color: 'text-green-600',
      bgColor: 'bg-green-100',
      value: '5.2',
      unit: 'acres',
      labels: {
        en: { title: 'Total Land', subtitle: 'Under cultivation' },
        hi: { title: 'कुल भूमि', subtitle: 'खेती के तहत' },
        pa: { title: 'ਕੁੱਲ ਜ਼ਮੀਨ', subtitle: 'ਖੇਤੀ ਅਧੀਨ' },
        mr: { title: 'एकूण जमीन', subtitle: 'लागवडीखाली' }
      }
    },
    {
      id: 'crops',
      icon: 'Wheat',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-100',
      value: '3',
      unit: 'crops',
      labels: {
        en: { title: 'Active Crops', subtitle: 'Currently growing' },
        hi: { title: 'सक्रिय फसलें', subtitle: 'वर्तमान में बढ़ रही' },
        pa: { title: 'ਸਰਗਰਮ ਫਸਲਾਂ', subtitle: 'ਵਰਤਮान ਵਿੱਚ ਵਧ ਰਹੀਆਂ' },
        mr: { title: 'सक्रिय पिके', subtitle: 'सध्या वाढत आहेत' }
      }
    },
    {
      id: 'yield',
      icon: 'TrendingUp',
      color: 'text-blue-600',
      bgColor: 'bg-blue-100',
      value: '15%',
      unit: 'increase',
      labels: {
        en: { title: 'Yield Improvement', subtitle: 'From last season' },
        hi: { title: 'उत्पादन सुधार', subtitle: 'पिछले सीजन से' },
        pa: { title: 'ਪੈਦਾਵਾਰ ਸੁਧਾਰ', subtitle: 'ਪਿਛਲੇ ਸੀਜ਼ਨ ਤੋਂ' },
        mr: { title: 'उत्पादन सुधार', subtitle: 'गेल्या हंगामापासून' }
      }
    },
    {
      id: 'revenue',
      icon: 'IndianRupee',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-100',
      value: '₹2.8L',
      unit: 'estimated',
      labels: {
        en: { title: 'Expected Revenue', subtitle: 'This season' },
        hi: { title: 'अपेक्षित आय', subtitle: 'इस सीजन' },
        pa: { title: 'ਅਪੇਖਿਤ ਆਮਦਨ', subtitle: 'ਇਸ ਸੀਜ਼ਨ' },
        mr: { title: 'अपेक्षित उत्पन्न', subtitle: 'या हंगामात' }
      }
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats?.map((stat) => (
        <div key={stat?.id} className="bg-card rounded-xl p-4 border border-border shadow-organic">
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 ${stat?.bgColor} rounded-lg flex items-center justify-center`}>
              <Icon name={stat?.icon} size={20} className={stat?.color} />
            </div>
          </div>
          
          <div className="space-y-1">
            <div className="flex items-baseline space-x-1">
              <span className="text-2xl font-bold text-card-foreground">
                {stat?.value}
              </span>
              {stat?.unit && (
                <span className="text-xs text-muted-foreground">
                  {stat?.unit}
                </span>
              )}
            </div>
            <h4 className="font-medium text-card-foreground text-sm">
              {stat?.labels?.[currentLanguage]?.title}
            </h4>
            <p className="text-xs text-muted-foreground">
              {stat?.labels?.[currentLanguage]?.subtitle}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsOverview;