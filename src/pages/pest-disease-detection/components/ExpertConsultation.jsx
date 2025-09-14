import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ExpertConsultation = ({ currentLanguage, onClose, detectionData }) => {
  const [consultationForm, setConsultationForm] = useState({
    urgency: 'medium',
    description: '',
    contactMethod: 'phone',
    phoneNumber: '',
    preferredTime: ''
  });

  const labels = {
    en: {
      title: "Expert Consultation",
      subtitle: "Get professional advice from agricultural experts",
      urgency: "Urgency Level",
      urgentHigh: "High - Immediate attention needed",
      urgentMedium: "Medium - Within 24 hours",
      urgentLow: "Low - Within 3 days",
      description: "Additional Description",
      descriptionPlaceholder: "Describe your crop condition, symptoms observed, and any treatments already tried...",
      contactMethod: "Preferred Contact Method",
      contactPhone: "Phone Call",
      contactVideo: "Video Call",
      contactMessage: "Text Message",
      phoneNumber: "Phone Number",
      phonePlaceholder: "Enter your mobile number",
      preferredTime: "Preferred Time",
      timePlaceholder: "e.g., Morning 9-11 AM",
      expertFee: "Consultation Fee",
      freeConsult: "First consultation is FREE",
      submitBtn: "Request Consultation",
      cancelBtn: "Cancel",
      availableExperts: "Available Experts",
      experience: "years experience",
      rating: "Rating",
      specialization: "Specialization"
    },
    hi: {
      title: "विशेषज्ञ सलाह",
      subtitle: "कृषि विशेषज्ञों से पेशेवर सलाह लें",
      urgency: "तात्कालिकता स्तर",
      urgentHigh: "उच्च - तत्काल ध्यान चाहिए",
      urgentMedium: "मध्यम - 24 घंटे के भीतर",
      urgentLow: "कम - 3 दिनों के भीतर",
      description: "अतिरिक्त विवरण",
      descriptionPlaceholder: "अपनी फसल की स्थिति, देखे गए लक्षण और पहले से किए गए उपचार का वर्णन करें...",
      contactMethod: "पसंदीदा संपर्क विधि",
      contactPhone: "फोन कॉल",
      contactVideo: "वीडियो कॉल",
      contactMessage: "टेक्स्ट संदेश",
      phoneNumber: "फोन नंबर",
      phonePlaceholder: "अपना मोबाइल नंबर दर्ज करें",
      preferredTime: "पसंदीदा समय",
      timePlaceholder: "जैसे, सुबह 9-11 बजे",
      expertFee: "सलाह शुल्क",
      freeConsult: "पहली सलाह मुफ्त है",
      submitBtn: "सलाह का अनुरोध करें",
      cancelBtn: "रद्द करें",
      availableExperts: "उपलब्ध विशेषज्ञ",
      experience: "साल का अनुभव",
      rating: "रेटिंग",
      specialization: "विशेषज्ञता"
    },
    pa: {
      title: "ਮਾਹਰ ਸਲਾਹ",
      subtitle: "ਖੇਤੀਬਾੜੀ ਮਾਹਰਾਂ ਤੋਂ ਪੇਸ਼ੇਵਰ ਸਲਾਹ ਲਓ",
      urgency: "ਤਤਕਾਲਤਾ ਪੱਧਰ",
      urgentHigh: "ਉੱਚ - ਤੁਰੰਤ ਧਿਆਨ ਚਾਹੀਦਾ ਹੈ",
      urgentMedium: "ਮੱਧਮ - 24 ਘੰਟਿਆਂ ਵਿੱਚ",
      urgentLow: "ਘੱਟ - 3 ਦਿਨਾਂ ਵਿੱਚ",
      description: "ਵਾਧੂ ਵੇਰਵਾ",
      descriptionPlaceholder: "ਆਪਣੀ ਫਸਲ ਦੀ ਸਥਿਤੀ, ਵੇਖੇ ਗਏ ਲੱਛਣ ਅਤੇ ਪਹਿਲਾਂ ਕੀਤੇ ਗਏ ਇਲਾਜ ਦਾ ਵਰਣਨ ਕਰੋ...",
      contactMethod: "ਪਸੰਦੀਦਾ ਸੰਪਰਕ ਤਰੀਕਾ",
      contactPhone: "ਫੋਨ ਕਾਲ",
      contactVideo: "ਵੀਡੀਓ ਕਾਲ",
      contactMessage: "ਟੈਕਸਟ ਸੁਨੇਹਾ",
      phoneNumber: "ਫੋਨ ਨੰਬਰ",
      phonePlaceholder: "ਆਪਣਾ ਮੋਬਾਈਲ ਨੰਬਰ ਦਾਖਲ ਕਰੋ",
      preferredTime: "ਪਸੰਦੀਦਾ ਸਮਾਂ",
      timePlaceholder: "ਜਿਵੇਂ, ਸਵੇਰੇ 9-11 ਵਜੇ",
      expertFee: "ਸਲਾਹ ਫੀਸ",
      freeConsult: "ਪਹਿਲੀ ਸਲਾਹ ਮੁਫਤ ਹੈ",
      submitBtn: "ਸਲਾਹ ਦੀ ਬੇਨਤੀ ਕਰੋ",
      cancelBtn: "ਰੱਦ ਕਰੋ",
      availableExperts: "ਉਪਲਬਧ ਮਾਹਰ",
      experience: "ਸਾਲ ਦਾ ਤਜਰਬਾ",
      rating: "ਰੇਟਿੰਗ",
      specialization: "ਵਿਸ਼ੇਸ਼ਤਾ"
    },
    mr: {
      title: "तज्ञ सल्ला",
      subtitle: "कृषी तज्ञांकडून व्यावसायिक सल्ला घ्या",
      urgency: "तातडीची पातळी",
      urgentHigh: "उच्च - तात्काळ लक्ष हवे",
      urgentMedium: "मध्यम - 24 तासांत",
      urgentLow: "कमी - 3 दिवसांत",
      description: "अतिरिक्त वर्णन",
      descriptionPlaceholder: "आपल्या पिकाची स्थिती, दिसलेली लक्षणे आणि आधी केलेल्या उपचारांचे वर्णन करा...",
      contactMethod: "पसंतीची संपर्क पद्धत",
      contactPhone: "फोन कॉल",
      contactVideo: "व्हिडिओ कॉल",
      contactMessage: "मजकूर संदेश",
      phoneNumber: "फोन नंबर",
      phonePlaceholder: "आपला मोबाईल नंबर टाका",
      preferredTime: "पसंतीची वेळ",
      timePlaceholder: "उदा., सकाळी 9-11 वाजता",
      expertFee: "सल्ला फी",
      freeConsult: "पहिला सल्ला मोफत आहे",
      submitBtn: "सल्ल्याची विनंती करा",
      cancelBtn: "रद्द करा",
      availableExperts: "उपलब्ध तज्ञ",
      experience: "वर्षांचा अनुभव",
      rating: "रेटिंग",
      specialization: "विशेषीकरण"
    }
  };

  const currentLabels = labels?.[currentLanguage] || labels?.en;

  // Mock expert data
  const mockExperts = [
    {
      id: 1,
      name: "Dr. Rajesh Kumar",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      experience: 15,
      rating: 4.8,
      specialization: "Pest Management",
      languages: ["Hindi", "English"],
      available: true
    },
    {
      id: 2,
      name: "Dr. Priya Sharma",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      experience: 12,
      rating: 4.9,
      specialization: "Plant Pathology",
      languages: ["Hindi", "English", "Punjabi"],
      available: true
    },
    {
      id: 3,
      name: "Dr. Suresh Patel",
      image: "https://randomuser.me/api/portraits/men/56.jpg",
      experience: 20,
      rating: 4.7,
      specialization: "Crop Protection",
      languages: ["Hindi", "English", "Marathi"],
      available: false
    }
  ];

  const handleInputChange = (field, value) => {
    setConsultationForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    // Handle consultation request submission
    console.log('Consultation request:', consultationForm);
    onClose();
  };

  const urgencyOptions = [
    { value: 'high', label: currentLabels?.urgentHigh, color: 'text-error' },
    { value: 'medium', label: currentLabels?.urgentMedium, color: 'text-warning' },
    { value: 'low', label: currentLabels?.urgentLow, color: 'text-success' }
  ];

  const contactOptions = [
    { value: 'phone', label: currentLabels?.contactPhone, icon: 'Phone' },
    { value: 'video', label: currentLabels?.contactVideo, icon: 'Video' },
    { value: 'message', label: currentLabels?.contactMessage, icon: 'MessageSquare' }
  ];

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-card rounded-lg border border-border shadow-organic-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-heading font-semibold text-card-foreground mb-1">
                {currentLabels?.title}
              </h2>
              <p className="text-sm text-muted-foreground">
                {currentLabels?.subtitle}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              iconName="X"
              iconSize={20}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Consultation Form */}
            <div className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Urgency Level */}
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    {currentLabels?.urgency}
                  </label>
                  <div className="space-y-2">
                    {urgencyOptions?.map((option) => (
                      <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="urgency"
                          value={option?.value}
                          checked={consultationForm?.urgency === option?.value}
                          onChange={(e) => handleInputChange('urgency', e?.target?.value)}
                          className="text-primary focus:ring-primary"
                        />
                        <span className={`text-sm ${option?.color}`}>{option?.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    {currentLabels?.description}
                  </label>
                  <textarea
                    value={consultationForm?.description}
                    onChange={(e) => handleInputChange('description', e?.target?.value)}
                    placeholder={currentLabels?.descriptionPlaceholder}
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  />
                </div>

                {/* Contact Method */}
                <div>
                  <label className="block text-sm font-medium text-card-foreground mb-2">
                    {currentLabels?.contactMethod}
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {contactOptions?.map((option) => (
                      <label
                        key={option?.value}
                        className={`flex flex-col items-center p-3 border rounded-lg cursor-pointer transition-agricultural ${
                          consultationForm?.contactMethod === option?.value
                            ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                        }`}
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={option?.value}
                          checked={consultationForm?.contactMethod === option?.value}
                          onChange={(e) => handleInputChange('contactMethod', e?.target?.value)}
                          className="sr-only"
                        />
                        <Icon name={option?.icon} size={20} className="mb-1" />
                        <span className="text-xs text-center">{option?.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Phone Number */}
                <Input
                  label={currentLabels?.phoneNumber}
                  type="tel"
                  placeholder={currentLabels?.phonePlaceholder}
                  value={consultationForm?.phoneNumber}
                  onChange={(e) => handleInputChange('phoneNumber', e?.target?.value)}
                  required
                />

                {/* Preferred Time */}
                <Input
                  label={currentLabels?.preferredTime}
                  type="text"
                  placeholder={currentLabels?.timePlaceholder}
                  value={consultationForm?.preferredTime}
                  onChange={(e) => handleInputChange('preferredTime', e?.target?.value)}
                />

                {/* Fee Information */}
                <div className="p-3 bg-success/10 border border-success/20 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Icon name="Gift" size={16} className="text-success" />
                    <span className="text-sm font-medium text-success">
                      {currentLabels?.freeConsult}
                    </span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-3 pt-4">
                  <Button
                    type="submit"
                    variant="default"
                    iconName="Send"
                    iconPosition="left"
                    iconSize={16}
                    className="flex-1"
                  >
                    {currentLabels?.submitBtn}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                  >
                    {currentLabels?.cancelBtn}
                  </Button>
                </div>
              </form>
            </div>

            {/* Available Experts */}
            <div>
              <h3 className="text-lg font-medium text-card-foreground mb-4">
                {currentLabels?.availableExperts}
              </h3>
              <div className="space-y-4">
                {mockExperts?.map((expert) => (
                  <div
                    key={expert?.id}
                    className={`p-4 border rounded-lg transition-agricultural ${
                      expert?.available
                        ? 'border-border hover:border-primary/50' :'border-border opacity-60'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 rounded-full overflow-hidden bg-muted flex-shrink-0">
                        <Image
                          src={expert?.image}
                          alt={expert?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-medium text-card-foreground">{expert?.name}</h4>
                          {expert?.available ? (
                            <span className="w-2 h-2 bg-success rounded-full"></span>
                          ) : (
                            <span className="text-xs text-muted-foreground">Busy</span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {expert?.specialization}
                        </p>
                        <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                          <div className="flex items-center space-x-1">
                            <Icon name="Award" size={12} />
                            <span>{expert?.experience} {currentLabels?.experience}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Icon name="Star" size={12} className="text-warning fill-current" />
                            <span>{expert?.rating}</span>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {expert?.languages?.map((lang, index) => (
                            <span
                              key={index}
                              className="px-2 py-0.5 bg-muted text-xs rounded-full"
                            >
                              {lang}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertConsultation;