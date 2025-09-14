import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DetectionHistory = ({ currentLanguage, onViewDetails }) => {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const labels = {
    en: {
      title: "Detection History",
      subtitle: "View your past pest and disease detections",
      filterAll: "All",
      filterPest: "Pests",
      filterDisease: "Diseases",
      filterRecent: "Recent",
      noHistory: "No detection history found",
      noHistoryDesc: "Start by uploading crop images for AI analysis",
      viewDetails: "View Details",
      reAnalyze: "Re-analyze",
      delete: "Delete",
      confidence: "Confidence",
      severity: "Severity",
      treated: "Treated",
      pending: "Pending",
      today: "Today",
      yesterday: "Yesterday",
      daysAgo: "days ago"
    },
    hi: {
      title: "पहचान इतिहास",
      subtitle: "अपने पिछले कीट और रोग की पहचान देखें",
      filterAll: "सभी",
      filterPest: "कीट",
      filterDisease: "रोग",
      filterRecent: "हाल ही में",
      noHistory: "कोई पहचान इतिहास नहीं मिला",
      noHistoryDesc: "AI विश्लेषण के लिए फसल की तस्वीरें अपलोड करके शुरुआत करें",
      viewDetails: "विवरण देखें",
      reAnalyze: "पुनः विश्लेषण करें",
      delete: "हटाएं",
      confidence: "विश्वास",
      severity: "गंभीरता",
      treated: "उपचारित",
      pending: "लंबित",
      today: "आज",
      yesterday: "कल",
      daysAgo: "दिन पहले"
    },
    pa: {
      title: "ਪਛਾਣ ਇਤਿਹਾਸ",
      subtitle: "ਆਪਣੇ ਪਿਛਲੇ ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ ਵੇਖੋ",
      filterAll: "ਸਭ",
      filterPest: "ਕੀੜੇ",
      filterDisease: "ਬਿਮਾਰੀਆਂ",
      filterRecent: "ਹਾਲ ਹੀ ਵਿੱਚ",
      noHistory: "ਕੋਈ ਪਛਾਣ ਇਤਿਹਾਸ ਨਹੀਂ ਮਿਲਿਆ",
      noHistoryDesc: "AI ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਫਸਲ ਦੀਆਂ ਤਸਵੀਰਾਂ ਅੱਪਲੋਡ ਕਰਕੇ ਸ਼ੁਰੂਆਤ ਕਰੋ",
      viewDetails: "ਵੇਰਵੇ ਵੇਖੋ",
      reAnalyze: "ਮੁੜ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰੋ",
      delete: "ਮਿਟਾਓ",
      confidence: "ਭਰੋਸਾ",
      severity: "ਗੰਭੀਰਤਾ",
      treated: "ਇਲਾਜ ਹੋਇਆ",
      pending: "ਬਕਾਇਆ",
      today: "ਅੱਜ",
      yesterday: "ਕੱਲ",
      daysAgo: "ਦਿਨ ਪਹਿਲਾਂ"
    },
    mr: {
      title: "ओळख इतिहास",
      subtitle: "आपले मागील कीड आणि रोगाची ओळख पहा",
      filterAll: "सर्व",
      filterPest: "कीड",
      filterDisease: "रोग",
      filterRecent: "अलीकडील",
      noHistory: "कोणताही ओळख इतिहास सापडला नाही",
      noHistoryDesc: "AI विश्लेषणासाठी पिकाच्या प्रतिमा अपलोड करून सुरुवात करा",
      viewDetails: "तपशील पहा",
      reAnalyze: "पुन्हा विश्लेषण करा",
      delete: "हटवा",
      confidence: "विश्वास",
      severity: "तीव्रता",
      treated: "उपचार केले",
      pending: "प्रलंबित",
      today: "आज",
      yesterday: "काल",
      daysAgo: "दिवसांपूर्वी"
    }
  };

  const currentLabels = labels?.[currentLanguage] || labels?.en;

  // Mock detection history data
  const mockHistory = [
    {
      id: 1,
      type: 'pest',
      name: 'Aphids',
      image: 'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg',
      confidence: 87,
      severity: 'moderate',
      status: 'treated',
      date: new Date(Date.now() - 86400000), // Yesterday
      cropType: 'Wheat'
    },
    {
      id: 2,
      type: 'disease',
      name: 'Leaf Blight',
      image: 'https://images.pexels.com/photos/4750271/pexels-photo-4750271.jpeg',
      confidence: 92,
      severity: 'severe',
      status: 'pending',
      date: new Date(Date.now() - 172800000), // 2 days ago
      cropType: 'Rice'
    },
    {
      id: 3,
      type: 'pest',
      name: 'Caterpillar',
      image: 'https://images.pexels.com/photos/4750272/pexels-photo-4750272.jpeg',
      confidence: 78,
      severity: 'mild',
      status: 'treated',
      date: new Date(Date.now() - 432000000), // 5 days ago
      cropType: 'Cotton'
    }
  ];

  const filterOptions = [
    { value: 'all', label: currentLabels?.filterAll },
    { value: 'pest', label: currentLabels?.filterPest },
    { value: 'disease', label: currentLabels?.filterDisease },
    { value: 'recent', label: currentLabels?.filterRecent }
  ];

  const filteredHistory = mockHistory?.filter(item => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'recent') {
      const daysDiff = (Date.now() - item?.date?.getTime()) / (1000 * 60 * 60 * 24);
      return daysDiff <= 7;
    }
    return item?.type === selectedFilter;
  });

  const formatDate = (date) => {
    const now = new Date();
    const diffTime = now - date;
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return currentLabels?.today;
    if (diffDays === 1) return currentLabels?.yesterday;
    return `${diffDays} ${currentLabels?.daysAgo}`;
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'severe':
        return 'text-error bg-error/10';
      case 'moderate':
        return 'text-warning bg-warning/10';
      default:
        return 'text-success bg-success/10';
    }
  };

  const getStatusColor = (status) => {
    return status === 'treated' ?'text-success bg-success/10' :'text-warning bg-warning/10';
  };

  if (filteredHistory?.length === 0) {
    return (
      <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
        <h2 className="text-xl font-heading font-semibold text-card-foreground mb-6">
          {currentLabels?.title}
        </h2>
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="History" size={32} className="text-muted-foreground" />
          </div>
          <h3 className="text-lg font-medium text-card-foreground mb-2">
            {currentLabels?.noHistory}
          </h3>
          <p className="text-sm text-muted-foreground">
            {currentLabels?.noHistoryDesc}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-semibold text-card-foreground mb-1">
            {currentLabels?.title}
          </h2>
          <p className="text-sm text-muted-foreground">
            {currentLabels?.subtitle}
          </p>
        </div>
      </div>
      {/* Filter Tabs */}
      <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
        {filterOptions?.map((option) => (
          <button
            key={option?.value}
            onClick={() => setSelectedFilter(option?.value)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-agricultural ${
              selectedFilter === option?.value
                ? 'bg-card text-card-foreground shadow-sm'
                : 'text-muted-foreground hover:text-card-foreground'
            }`}
          >
            {option?.label}
          </button>
        ))}
      </div>
      {/* History List */}
      <div className="space-y-4">
        {filteredHistory?.map((item) => (
          <div
            key={item?.id}
            className="flex items-start space-x-4 p-4 border border-border rounded-lg hover:border-primary/50 transition-agricultural"
          >
            <div className="w-16 h-16 rounded-lg overflow-hidden bg-muted flex-shrink-0">
              <Image
                src={item?.image}
                alt={item?.name}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h3 className="font-medium text-card-foreground mb-1">{item?.name}</h3>
                  <p className="text-sm text-muted-foreground">{item?.cropType}</p>
                </div>
                <span className="text-xs text-muted-foreground">
                  {formatDate(item?.date)}
                </span>
              </div>
              
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(item?.severity)}`}>
                  {item?.severity}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item?.status)}`}>
                  {item?.status === 'treated' ? currentLabels?.treated : currentLabels?.pending}
                </span>
                <span className="text-xs text-muted-foreground">
                  {currentLabels?.confidence}: {item?.confidence}%
                </span>
              </div>
              
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onViewDetails(item)}
                  iconName="Eye"
                  iconPosition="left"
                  iconSize={14}
                >
                  {currentLabels?.viewDetails}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="RotateCcw"
                  iconPosition="left"
                  iconSize={14}
                >
                  {currentLabels?.reAnalyze}
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="Trash2"
                  iconSize={14}
                  className="text-error hover:text-error"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DetectionHistory;