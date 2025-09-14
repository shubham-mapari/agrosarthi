import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const ImageUploadSection = ({ onImageUpload, isAnalyzing, currentLanguage }) => {
  const [dragActive, setDragActive] = useState(false);
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);
  const cameraInputRef = useRef(null);

  const labels = {
    en: {
      title: "Upload Crop Image",
      subtitle: "Take a photo or upload an image of affected crop for AI analysis",
      dragText: "Drag and drop your image here, or click to browse",
      cameraBtn: "Take Photo",
      galleryBtn: "Choose from Gallery",
      guidelines: "Image Guidelines:",
      tip1: "• Capture clear, well-lit images",
      tip2: "• Focus on affected leaves or plant parts",
      tip3: "• Avoid blurry or dark photos",
      tip4: "• Include multiple angles if possible",
      analyzing: "Analyzing image...",
      retake: "Upload New Image"
    },
    hi: {
      title: "फसल की तस्वीर अपलोड करें",
      subtitle: "AI विश्लेषण के लिए प्रभावित फसल की फोटो लें या अपलोड करें",
      dragText: "अपनी तस्वीर यहाँ खींचें और छोड़ें, या ब्राउज़ करने के लिए क्लिक करें",
      cameraBtn: "फोटो लें",
      galleryBtn: "गैलरी से चुनें",
      guidelines: "तस्वीर दिशानिर्देश:",
      tip1: "• स्पष्ट, अच्छी रोशनी वाली तस्वीरें लें",
      tip2: "• प्रभावित पत्तियों या पौधे के हिस्सों पर ध्यान दें",
      tip3: "• धुंधली या अंधेरी तस्वीरों से बचें",
      tip4: "• यदि संभव हो तो कई कोणों को शामिल करें",
      analyzing: "तस्वीर का विश्लेषण हो रहा है...",
      retake: "नई तस्वीर अपलोड करें"
    },
    pa: {
      title: "ਫਸਲ ਦੀ ਤਸਵੀਰ ਅੱਪਲੋਡ ਕਰੋ",
      subtitle: "AI ਵਿਸ਼ਲੇਸ਼ਣ ਲਈ ਪ੍ਰਭਾਵਿਤ ਫਸਲ ਦੀ ਫੋਟੋ ਲਓ ਜਾਂ ਅੱਪਲੋਡ ਕਰੋ",
      dragText: "ਆਪਣੀ ਤਸਵੀਰ ਇੱਥੇ ਖਿੱਚੋ ਅਤੇ ਛੱਡੋ, ਜਾਂ ਬ੍ਰਾਊਜ਼ ਕਰਨ ਲਈ ਕਲਿੱਕ ਕਰੋ",
      cameraBtn: "ਫੋਟੋ ਲਓ",
      galleryBtn: "ਗੈਲਰੀ ਤੋਂ ਚੁਣੋ",
      guidelines: "ਤਸਵੀਰ ਦਿਸ਼ਾ-ਨਿਰਦੇਸ਼:",
      tip1: "• ਸਪੱਸ਼ਟ, ਚੰਗੀ ਰੋਸ਼ਨੀ ਵਾਲੀਆਂ ਤਸਵੀਰਾਂ ਲਓ",
      tip2: "• ਪ੍ਰਭਾਵਿਤ ਪੱਤਿਆਂ ਜਾਂ ਪੌਧੇ ਦੇ ਹਿੱਸਿਆਂ \'ਤੇ ਧਿਆਨ ਦਿਓ",
      tip3: "• ਧੁੰਦਲੀਆਂ ਜਾਂ ਹਨੇਰੀਆਂ ਤਸਵੀਰਾਂ ਤੋਂ ਬਚੋ",
      tip4: "• ਜੇ ਸੰਭਵ ਹੋਵੇ ਤਾਂ ਕਈ ਕੋਣ ਸ਼ਾਮਲ ਕਰੋ",
      analyzing: "ਤਸਵੀਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਹੋ ਰਿਹਾ ਹੈ...",
      retake: "ਨਵੀਂ ਤਸਵੀਰ ਅੱਪਲੋਡ ਕਰੋ"
    },
    mr: {
      title: "पीक प्रतिमा अपलोड करा",
      subtitle: "AI विश्लेषणासाठी प्रभावित पिकाचा फोटो घ्या किंवा अपलोड करा",
      dragText: "तुमची प्रतिमा इथे ड्रॅग आणि ड्रॉप करा, किंवा ब्राउझ करण्यासाठी क्लिक करा",
      cameraBtn: "फोटो घ्या",
      galleryBtn: "गॅलरीतून निवडा",
      guidelines: "प्रतिमा मार्गदर्शक तत्त्वे:",
      tip1: "• स्पष्ट, चांगल्या प्रकाशातील प्रतिमा घ्या",
      tip2: "• प्रभावित पाने किंवा वनस्पतीच्या भागांवर लक्ष केंद्रित करा",
      tip3: "• अस्पष्ट किंवा गडद फोटो टाळा",
      tip4: "• शक्य असल्यास अनेक कोन समाविष्ट करा",
      analyzing: "प्रतिमेचे विश्लेषण करत आहे...",
      retake: "नवीन प्रतिमा अपलोड करा"
    }
  };

  const currentLabels = labels?.[currentLanguage] || labels?.en;

  const handleDrag = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    if (e?.type === "dragenter" || e?.type === "dragover") {
      setDragActive(true);
    } else if (e?.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragActive(false);
    
    if (e?.dataTransfer?.files && e?.dataTransfer?.files?.[0]) {
      handleFileSelect(e?.dataTransfer?.files?.[0]);
    }
  };

  const handleFileSelect = (file) => {
    if (file && file?.type?.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreviewImage(e?.target?.result);
        onImageUpload(file, e?.target?.result);
      };
      reader?.readAsDataURL(file);
    }
  };

  const handleFileInput = (e) => {
    if (e?.target?.files && e?.target?.files?.[0]) {
      handleFileSelect(e?.target?.files?.[0]);
    }
  };

  const handleCameraCapture = () => {
    cameraInputRef?.current?.click();
  };

  const handleGallerySelect = () => {
    fileInputRef?.current?.click();
  };

  const handleRetake = () => {
    setPreviewImage(null);
    onImageUpload(null, null);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6 shadow-organic">
      <div className="text-center mb-6">
        <h2 className="text-xl font-heading font-semibold text-card-foreground mb-2">
          {currentLabels?.title}
        </h2>
        <p className="text-sm text-muted-foreground">
          {currentLabels?.subtitle}
        </p>
      </div>
      {!previewImage ? (
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-agricultural ${
            dragActive 
              ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center space-y-4">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
              <Icon name="Camera" size={32} className="text-muted-foreground" />
            </div>
            
            <div>
              <p className="text-card-foreground font-medium mb-2">
                {currentLabels?.dragText}
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  variant="default"
                  onClick={handleCameraCapture}
                  iconName="Camera"
                  iconPosition="left"
                  iconSize={16}
                >
                  {currentLabels?.cameraBtn}
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleGallerySelect}
                  iconName="Image"
                  iconPosition="left"
                  iconSize={16}
                >
                  {currentLabels?.galleryBtn}
                </Button>
              </div>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
          
          <input
            ref={cameraInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative rounded-lg overflow-hidden bg-muted">
            <Image
              src={previewImage}
              alt="Uploaded crop image"
              className="w-full h-64 object-cover"
            />
            {isAnalyzing && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <div className="text-center text-white">
                  <Icon name="Loader2" size={32} className="animate-spin mx-auto mb-2" />
                  <p className="text-sm font-medium">{currentLabels?.analyzing}</p>
                </div>
              </div>
            )}
          </div>
          
          <div className="text-center">
            <Button
              variant="outline"
              onClick={handleRetake}
              iconName="RotateCcw"
              iconPosition="left"
              iconSize={16}
              disabled={isAnalyzing}
            >
              {currentLabels?.retake}
            </Button>
          </div>
        </div>
      )}
      {/* Guidelines */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg">
        <h3 className="text-sm font-medium text-card-foreground mb-2">
          {currentLabels?.guidelines}
        </h3>
        <div className="text-xs text-muted-foreground space-y-1">
          <p>{currentLabels?.tip1}</p>
          <p>{currentLabels?.tip2}</p>
          <p>{currentLabels?.tip3}</p>
          <p>{currentLabels?.tip4}</p>
        </div>
      </div>
    </div>
  );
};

export default ImageUploadSection;