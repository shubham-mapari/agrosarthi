import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import VoiceAssistant from '../../components/ui/VoiceAssistant';
import ChatHeader from './components/ChatHeader';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import QuickSuggestions from './components/QuickSuggestions';
import VoiceIndicator from './components/VoiceIndicator';
import EmptyState from './components/EmptyState';

const AIChatAssistant = () => {
  const [messages, setMessages] = useState([]);
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isVoiceSupported, setIsVoiceSupported] = useState(false);
  
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const navigate = useNavigate();

  // Mock farmer profile
  const farmerProfile = {
    name: "Farmer",
    crops: ["wheat", "rice", "sugarcane"],
    landSize: "5 acres",
    location: "Punjab, India"
  };

  useEffect(() => {
    // Get saved language preference
    const savedLanguage = localStorage.getItem('preferred-language') || 'en';
    setCurrentLanguage(savedLanguage);

    // Initialize speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsVoiceSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = getLanguageCode(savedLanguage);
      
      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
      };
      
      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event?.resultIndex; i < event?.results?.length; i++) {
          const transcript = event?.results?.[i]?.[0]?.transcript;
          if (event?.results?.[i]?.isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        setTranscript(finalTranscript || interimTranscript);
        
        if (finalTranscript) {
          handleSendMessage(finalTranscript, null, true);
        }
      };
      
      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
        setIsProcessing(false);
      };
      
      recognitionRef.current.onend = () => {
        setIsListening(false);
        setTranscript('');
      };
    }

    // Load saved messages
    const savedMessages = localStorage.getItem('chat-messages');
    if (savedMessages) {
      try {
        setMessages(JSON.parse(savedMessages));
      } catch (error) {
        console.error('Error loading saved messages:', error);
      }
    }

    return () => {
      if (recognitionRef?.current) {
        recognitionRef?.current?.stop();
      }
    };
  }, []);

  useEffect(() => {
    // Update recognition language when current language changes
    if (recognitionRef?.current) {
      recognitionRef.current.lang = getLanguageCode(currentLanguage);
    }
  }, [currentLanguage]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Save messages to localStorage
    if (messages?.length > 0) {
      localStorage.setItem('chat-messages', JSON.stringify(messages));
    }
  }, [messages]);

  const getLanguageCode = (lang) => {
    const languageCodes = {
      'en': 'en-US',
      'hi': 'hi-IN',
      'pa': 'pa-IN',
      'mr': 'mr-IN'
    };
    return languageCodes?.[lang] || 'en-US';
  };

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (text, image = null, isVoice = false) => {
    if (!text?.trim() && !image) return;

    const userMessage = {
      id: Date.now(),
      sender: 'user',
      content: text,
      image: image,
      isVoice: isVoice,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setIsProcessing(true);

    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const aiResponse = await generateAIResponse(text, image);
      
      const aiMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        content: aiResponse?.content,
        quickActions: aiResponse?.quickActions,
        source: aiResponse?.source,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);

      // Text-to-speech for AI response
      if (isVoice && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(
          typeof aiResponse.content === 'string' 
            ? aiResponse.content 
            : aiResponse.content[currentLanguage] || aiResponse.content.en
        );
        utterance.lang = getLanguageCode(currentLanguage);
        utterance.rate = 0.9;
        speechSynthesis.speak(utterance);
      }

    } catch (error) {
      console.error('Error generating AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        sender: 'ai',
        content: {
          en: 'Sorry, I encountered an error. Please try again.',
          hi: 'क्षमा करें, मुझे एक त्रुटि का सामना करना पड़ा। कृपया पुनः प्रयास करें।',
          pa: 'ਮਾਫ਼ ਕਰਨਾ, ਮੈਨੂੰ ਇੱਕ ਗਲਤੀ ਦਾ ਸਾਮਣਾ ਕਰਨਾ ਪਿਆ। ਕਿਰਪਾ ਕਰਕੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।',
          mr: 'क्षमस्व, मला एक त्रुटी आली. कृपया पुन्हा प्रयत्न करा.'
        },
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsProcessing(false);
    }
  };

  const generateAIResponse = async (query, image) => {
    const lowerQuery = query?.toLowerCase();
    
    // Image analysis response
    if (image) {
      return {
        content: {
          en: `I can see the image you've uploaded. Based on the visual analysis, this appears to be related to crop health. For accurate pest or disease identification, I recommend:\n\n1. Ensure good lighting in the photo\n2. Focus on affected areas\n3. Include surrounding healthy plants for comparison\n\nWould you like me to guide you through specific symptoms to look for?`,
          hi: `मैं आपकी अपलोड की गई तस्वीर देख सकता हूं। दृश्य विश्लेषण के आधार पर, यह फसल स्वास्थ्य से संबंधित प्रतीत होता है। सटीक कीट या रोग की पहचान के लिए, मैं सुझाता हूं:\n\n1. फोटो में अच्छी रोशनी सुनिश्चित करें\n2. प्रभावित क्षेत्रों पर ध्यान दें\n3. तुलना के लिए आसपास के स्वस्थ पौधों को शामिल करें\n\nक्या आप चाहते हैं कि मैं आपको देखने योग्य विशिष्ट लक्षणों के बारे में बताऊं?`,
          pa: `ਮੈਂ ਤੁਹਾਡੀ ਅਪਲੋਡ ਕੀਤੀ ਤਸਵੀਰ ਦੇਖ ਸਕਦਾ ਹਾਂ। ਦ੍ਰਿਸ਼ਟੀਗਤ ਵਿਸ਼ਲੇਸ਼ਣ ਦੇ ਆਧਾਰ 'ਤੇ, ਇਹ ਫਸਲ ਸਿਹਤ ਨਾਲ ਸਬੰਧਿਤ ਜਾਪਦਾ ਹੈ। ਸਹੀ ਕੀੜੇ ਜਾਂ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ ਲਈ, ਮੈਂ ਸਿਫਾਰਸ਼ ਕਰਦਾ ਹਾਂ:\n\n1. ਫੋਟੋ ਵਿੱਚ ਚੰਗੀ ਰੋਸ਼ਨੀ ਯਕੀਨੀ ਬਣਾਓ\n2. ਪ੍ਰਭਾਵਿਤ ਖੇਤਰਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ\n3. ਤੁਲਨਾ ਲਈ ਆਸਪਾਸ ਦੇ ਸਿਹਤਮੰਦ ਪੌਧਿਆਂ ਨੂੰ ਸ਼ਾਮਲ ਕਰੋ\n\nਕੀ ਤੁਸੀਂ ਚਾਹੁੰਦੇ ਹੋ ਕਿ ਮੈਂ ਤੁਹਾਨੂੰ ਦੇਖਣ ਵਾਲੇ ਖਾਸ ਲੱਛਣਾਂ ਬਾਰੇ ਗਾਈਡ ਕਰਾਂ?`,
          mr: `मी तुमची अपलोड केलेली प्रतिमा पाहू शकतो. दृश्य विश्लेषणाच्या आधारे, हे पीक आरोग्याशी संबंधित दिसते. अचूक कीटक किंवा रोग ओळखण्यासाठी, मी शिफारस करतो:\n\n1. फोटोमध्ये चांगला प्रकाश सुनिश्चित करा\n2. प्रभावित भागांवर लक्ष केंद्रित करा\n3. तुलनेसाठी आजूबाजूची निरोगी झाडे समाविष्ट करा\n\nतुम्हाला मी शोधण्यासाठी विशिष्ट लक्षणांमार्गे मार्गदर्शन करावे असे वाटते का?`
        },
        quickActions: [
          {
            label: {
              en: 'Pest Detection',
              hi: 'कीट पहचान',
              pa: 'ਕੀੜੇ ਪਛਾਣ',
              mr: 'कीटक ओळख'
            },
            action: () => navigate('/pest-disease-detection')
          }
        ]
      };
    }

    // Weather-related queries
    if (lowerQuery?.includes('weather') || lowerQuery?.includes('मौसम') || lowerQuery?.includes('ਮੌਸਮ') || lowerQuery?.includes('हवामान')) {
      return {
        content: {
          en: `Based on current weather data for your area:\n\n🌤️ Today: Partly cloudy, 28°C\n🌧️ Tomorrow: Light rain expected, 25°C\n📅 This Week: Mixed conditions with 60% chance of rain\n\n⚠️ Recommendation: Avoid spraying pesticides for the next 2 days due to expected rainfall. Consider covering sensitive crops.`,
          hi: `आपके क्षेत्र के वर्तमान मौसम डेटा के आधार पर:\n\n🌤️ आज: आंशिक रूप से बादल, 28°C\n🌧️ कल: हल्की बारिश की उम्मीद, 25°C\n📅 इस सप्ताह: बारिश की 60% संभावना के साथ मिश्रित स्थितियां\n\n⚠️ सिफारिश: अपेक्षित बारिश के कारण अगले 2 दिनों तक कीटनाशकों का छिड़काव न करें। संवेदनशील फसलों को ढकने पर विचार करें।`,
          pa: `ਤੁਹਾਡੇ ਖੇਤਰ ਦੇ ਮੌਜੂਦਾ ਮੌਸਮ ਡੇਟਾ ਦੇ ਆਧਾਰ 'ਤੇ:\n\n🌤️ ਅੱਜ: ਅੰਸ਼ਕ ਤੌਰ 'ਤੇ ਬੱਦਲ, 28°C\n🌧️ ਕੱਲ੍ਹ: ਹਲਕੀ ਬਾਰਿਸ਼ ਦੀ ਉਮੀਦ, 25°C\n📅 ਇਸ ਹਫ਼ਤੇ: ਬਾਰਿਸ਼ ਦੀ 60% ਸੰਭਾਵਨਾ ਦੇ ਨਾਲ ਮਿਸ਼ਰਿਤ ਸਥਿਤੀਆਂ\n\n⚠️ ਸਿਫਾਰਸ਼: ਉਮੀਦ ਕੀਤੀ ਬਾਰਿਸ਼ ਕਾਰਨ ਅਗਲੇ 2 ਦਿਨਾਂ ਤੱਕ ਕੀੜੇ-ਮਾਰ ਦਵਾਈਆਂ ਦਾ ਛਿੜਕਾਅ ਨਾ ਕਰੋ। ਸੰਵੇਦਨਸ਼ੀਲ ਫਸਲਾਂ ਨੂੰ ਢੱਕਣ ਬਾਰੇ ਸੋਚੋ।`,
          mr: `तुमच्या भागातील सध्याच्या हवामान डेटाच्या आधारे:\n\n🌤️ आज: अंशतः ढगाळ, 28°C\n🌧️ उद्या: हलका पाऊस अपेक्षित, 25°C\n📅 या आठवड्यात: पावसाची 60% शक्यता असलेली मिश्र परिस्थिती\n\n⚠️ शिफारस: अपेक्षित पावसामुळे पुढील 2 दिवस कीटकनाशकांची फवारणी टाळा. संवेदनशील पिकांना झाकण्याचा विचार करा.`
        },
        quickActions: [
          {
            label: {
              en: 'View Detailed Forecast',
              hi: 'विस्तृत पूर्वानुमान देखें',
              pa: 'ਵਿਸਤ੍ਰਿਤ ਪੂਰਵਾਨੁਮਾਨ ਦੇਖੋ',
              mr: 'तपशीलवार अंदाज पहा'
            },
            action: () => navigate('/weather-forecast')
          }
        ],
        source: 'Weather API'
      };
    }

    // Soil health queries
    if (lowerQuery?.includes('soil') || lowerQuery?.includes('मिट्टी') || lowerQuery?.includes('ਮਿੱਟੀ') || lowerQuery?.includes('माती')) {
      return {
        content: {
          en: `For optimal soil health in your ${farmerProfile?.landSize} farm:\n\n🧪 Current Status: Based on regional data, your soil likely needs:\n• Organic matter: 2-3% (Add compost)\n• pH level: 6.0-7.0 (Test recommended)\n• Nitrogen: Moderate levels\n\n💡 Recommendations:\n1. Apply 2-3 tons of farmyard manure per acre\n2. Consider green manuring with legumes\n3. Rotate crops to maintain soil fertility\n4. Test soil every 6 months`,
          hi: `आपकी ${farmerProfile?.landSize} खेत में इष्टतम मिट्टी स्वास्थ्य के लिए:\n\n🧪 वर्तमान स्थिति: क्षेत्रीय डेटा के आधार पर, आपकी मिट्टी को संभवतः चाहिए:\n• जैविक पदार्थ: 2-3% (कंपोस्ट जोड़ें)\n• pH स्तर: 6.0-7.0 (परीक्षण की सिफारिश)\n• नाइट्रोजन: मध्यम स्तर\n\n💡 सिफारिशें:\n1. प्रति एकड़ 2-3 टन गोबर की खाद डालें\n2. फलीदार पौधों के साथ हरी खाद पर विचार करें\n3. मिट्टी की उर्वरता बनाए रखने के लिए फसल चक्र करें\n4. हर 6 महीने में मिट्टी का परीक्षण करें`,
          pa: `ਤੁਹਾਡੇ ${farmerProfile?.landSize} ਖੇਤ ਵਿੱਚ ਸਰਵੋਤਮ ਮਿੱਟੀ ਸਿਹਤ ਲਈ:\n\n🧪 ਮੌਜੂਦਾ ਸਥਿਤੀ: ਖੇਤਰੀ ਡੇਟਾ ਦੇ ਆਧਾਰ 'ਤੇ, ਤੁਹਾਡੀ ਮਿੱਟੀ ਨੂੰ ਸੰਭਾਵਤ ਤੌਰ 'ਤੇ ਚਾਹੀਦਾ ਹੈ:\n• ਜੈਵਿਕ ਪਦਾਰਥ: 2-3% (ਕੰਪੋਸਟ ਜੋੜੋ)\n• pH ਪੱਧਰ: 6.0-7.0 (ਟੈਸਟ ਦੀ ਸਿਫਾਰਸ਼)\n• ਨਾਈਟ੍ਰੋਜਨ: ਮੱਧਮ ਪੱਧਰ\n\n💡 ਸਿਫਾਰਸ਼ਾਂ:\n1. ਪ੍ਰਤੀ ਏਕੜ 2-3 ਟਨ ਖੇਤ ਦੀ ਖਾਦ ਪਾਓ\n2. ਫਲੀਦਾਰ ਪੌਧਿਆਂ ਨਾਲ ਹਰੀ ਖਾਦ 'ਤੇ ਵਿਚਾਰ ਕਰੋ\n3. ਮਿੱਟੀ ਦੀ ਉਪਜਾਊ ਸ਼ਕਤੀ ਬਣਾਈ ਰੱਖਣ ਲਈ ਫਸਲ ਚੱਕਰ ਕਰੋ\n4. ਹਰ 6 ਮਹੀਨਿਆਂ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਜਾਂਚ ਕਰੋ`,
          mr: `तुमच्या ${farmerProfile?.landSize} शेतात इष्टतम माती आरोग्यासाठी:\n\n🧪 सध्याची स्थिती: प्रादेशिक डेटाच्या आधारे, तुमच्या मातीला कदाचित हवे आहे:\n• सेंद्रिय पदार्थ: 2-3% (कंपोस्ट जोडा)\n• pH पातळी: 6.0-7.0 (चाचणी शिफारसीय)\n• नायट्रोजन: मध्यम पातळी\n\n💡 शिफारसी:\n1. प्रति एकर 2-3 टन शेतमळ घाला\n2. शेंगा वर्गीय पिकांसह हिरवी खत विचारात घ्या\n3. माती सुपीकता राखण्यासाठी पीक फेरफार करा\n4. दर 6 महिन्यांनी माती चाचणी करा`
        },
        quickActions: [
          {
            label: {
              en: 'Soil Analysis',
              hi: 'मिट्टी विश्लेषण',
              pa: 'ਮਿੱਟੀ ਵਿਸ਼ਲੇਸ਼ਣ',
              mr: 'माती विश्लेषण'
            },
            action: () => navigate('/soil-health-analysis')
          }
        ],
        source: 'Agricultural Research Database'
      };
    }

    // Market price queries
    if (lowerQuery?.includes('market') || lowerQuery?.includes('price') || lowerQuery?.includes('बाजार') || lowerQuery?.includes('भाव') || lowerQuery?.includes('ਮਾਰਕੀਟ') || lowerQuery?.includes('ਰੇਟ') || lowerQuery?.includes('बाजार')) {
      return {
        content: {
          en: `Current market prices in your region:\n\n🌾 Wheat: ₹2,150/quintal (↑ 2.3%)\n🍚 Rice: ₹3,200/quintal (↓ 1.1%)\n🌽 Maize: ₹1,850/quintal (→ stable)\n🧅 Onion: ₹2,800/quintal (↑ 5.2%)\n\n📈 Market Trends:\n• Wheat prices rising due to export demand\n• Rice prices slightly down due to good harvest\n• Best selling time: Next 2-3 weeks for wheat\n\n💰 Recommendation: Consider selling wheat now as prices are trending upward.`,
          hi: `आपके क्षेत्र में वर्तमान बाजार भाव:\n\n🌾 गेहूं: ₹2,150/क्विंटल (↑ 2.3%)\n🍚 चावल: ₹3,200/क्विंटल (↓ 1.1%)\n🌽 मक्का: ₹1,850/क्विंटल (→ स्थिर)\n🧅 प्याज: ₹2,800/क्विंटल (↑ 5.2%)\n\n📈 बाजार रुझान:\n• निर्यात मांग के कारण गेहूं की कीमतें बढ़ रही हैं\n• अच्छी फसल के कारण चावल की कीमतें थोड़ी कम\n• बेचने का सबसे अच्छा समय: गेहूं के लिए अगले 2-3 सप्ताह\n\n💰 सिफारिश: गेहूं को अभी बेचने पर विचार करें क्योंकि कीमतें ऊपर की ओर हैं।`,
          pa: `ਤੁਹਾਡੇ ਖੇਤਰ ਵਿੱਚ ਮੌਜੂਦਾ ਮਾਰਕੀਟ ਰੇਟ:\n\n🌾 ਕਣਕ: ₹2,150/ਕੁਇੰਟਲ (↑ 2.3%)\n🍚 ਚਾਵਲ: ₹3,200/ਕੁਇੰਟਲ (↓ 1.1%)\n🌽 ਮੱਕੀ: ₹1,850/ਕੁਇੰਟਲ (→ ਸਥਿਰ)\n🧅 ਪਿਆਜ਼: ₹2,800/ਕੁਇੰਟਲ (↑ 5.2%)\n\n📈 ਮਾਰਕੀਟ ਰੁਝਾਨ:\n• ਨਿਰਯਾਤ ਮੰਗ ਕਾਰਨ ਕਣਕ ਦੇ ਭਾਅ ਵਧ ਰਹੇ ਹਨ\n• ਚੰਗੀ ਫਸਲ ਕਾਰਨ ਚਾਵਲ ਦੇ ਭਾਅ ਥੋੜੇ ਘੱਟ\n• ਵੇਚਣ ਦਾ ਸਭ ਤੋਂ ਚੰਗਾ ਸਮਾਂ: ਕਣਕ ਲਈ ਅਗਲੇ 2-3 ਹਫ਼ਤੇ\n\n💰 ਸਿਫਾਰਸ਼: ਕਣਕ ਨੂੰ ਹੁਣ ਵੇਚਣ ਬਾਰੇ ਸੋਚੋ ਕਿਉਂਕਿ ਭਾਅ ਵਧਣ ਦੇ ਰੁਝਾਨ ਵਿੱਚ ਹਨ।`,
          mr: `तुमच्या भागातील सध्याचे बाजार भाव:\n\n🌾 गहू: ₹2,150/क्विंटल (↑ 2.3%)\n🍚 तांदूळ: ₹3,200/क्विंटल (↓ 1.1%)\n🌽 मका: ₹1,850/क्विंटल (→ स्थिर)\n🧅 कांदा: ₹2,800/क्विंटल (↑ 5.2%)\n\n📈 बाजार ट्रेंड:\n• निर्यात मागणीमुळे गहूचे दर वाढत आहेत\n• चांगल्या कापणीमुळे तांदळाचे दर किंचित कमी\n• विक्रीचा सर्वोत्तम काळ: गहूसाठी पुढील 2-3 आठवडे\n\n💰 शिफारस: गहू आता विकण्याचा विचार करा कारण दर वाढत्या प्रवृत्तीत आहेत.`
        },
        quickActions: [
          {
            label: {
              en: 'View All Prices',
              hi: 'सभी भाव देखें',
              pa: 'ਸਾਰੇ ਰੇਟ ਦੇਖੋ',
              mr: 'सर्व भाव पहा'
            },
            action: () => navigate('/market-prices')
          }
        ],
        source: 'Market Intelligence Network'
      };
    }

    // Pest control queries
    if (lowerQuery?.includes('pest') || lowerQuery?.includes('disease') || lowerQuery?.includes('कीट') || lowerQuery?.includes('बीमारी') || lowerQuery?.includes('ਕੀੜੇ') || lowerQuery?.includes('ਬਿਮਾਰੀ') || lowerQuery?.includes('कीड') || lowerQuery?.includes('रोग')) {
      return {
        content: {
          en: `Common pest and disease management for your crops:\n\n🐛 Current Risk Level: MODERATE\n\n🌾 For Wheat:\n• Watch for aphids (green/black insects)\n• Apply neem oil spray if detected\n• Monitor for rust diseases (orange spots)\n\n🍚 For Rice:\n• Check for brown plant hopper\n• Maintain proper water levels\n• Use pheromone traps\n\n⚠️ Early Detection Tips:\n1. Inspect crops every 2-3 days\n2. Look for discolored leaves\n3. Check undersides of leaves\n4. Monitor plant growth patterns`,
          hi: `आपकी फसलों के लिए सामान्य कीट और रोग प्रबंधन:\n\n🐛 वर्तमान जोखिम स्तर: मध्यम\n\n🌾 गेहूं के लिए:\n• माहू (हरे/काले कीड़े) के लिए देखें\n• पाए जाने पर नीम तेल का छिड़काव करें\n• रस्ट रोगों के लिए निगरानी करें (नारंगी धब्बे)\n\n🍚 चावल के लिए:\n• भूरे पौधे फुदके की जांच करें\n• उचित पानी का स्तर बनाए रखें\n• फेरोमोन ट्रैप का उपयोग करें\n\n⚠️ शीघ्र पहचान के सुझाव:\n1. हर 2-3 दिन में फसल का निरीक्षण करें\n2. रंग बदले हुए पत्तों को देखें\n3. पत्तों के नीचे की जांच करें\n4. पौधे की वृद्धि पैटर्न पर नजर रखें`,
          pa: `ਤੁਹਾਡੀਆਂ ਫਸਲਾਂ ਲਈ ਆਮ ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀ ਪ੍ਰਬੰਧਨ:\n\n🐛 ਮੌਜੂਦਾ ਜੋਖਮ ਪੱਧਰ: ਮੱਧਮ\n\n🌾 ਕਣਕ ਲਈ:\n• ਮਾਹੂ (ਹਰੇ/ਕਾਲੇ ਕੀੜੇ) ਲਈ ਦੇਖੋ\n• ਮਿਲਣ 'ਤੇ ਨਿੰਮ ਤੇਲ ਦਾ ਛਿੜਕਾਅ ਕਰੋ\n• ਰਸਟ ਬਿਮਾਰੀਆਂ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ (ਸੰਤਰੀ ਧੱਬੇ)\n\n🍚 ਚਾਵਲ ਲਈ:\n• ਭੂਰੇ ਪੌਧੇ ਦੇ ਫੁਦਕੇ ਦੀ ਜਾਂਚ ਕਰੋ\n• ਸਹੀ ਪਾਣੀ ਦਾ ਪੱਧਰ ਬਣਾਈ ਰੱਖੋ\n• ਫੇਰੋਮੋਨ ਟ੍ਰੈਪ ਦੀ ਵਰਤੋਂ ਕਰੋ\n\n⚠️ ਜਲਦੀ ਪਛਾਣ ਦੇ ਸੁਝਾਅ:\n1. ਹਰ 2-3 ਦਿਨਾਂ ਵਿੱਚ ਫਸਲ ਦਾ ਨਿਰੀਖਣ ਕਰੋ\n2. ਰੰਗ ਬਦਲੇ ਹੋਏ ਪੱਤਿਆਂ ਨੂੰ ਦੇਖੋ\n3. ਪੱਤਿਆਂ ਦੇ ਹੇਠਾਂ ਦੀ ਜਾਂਚ ਕਰੋ\n4. ਪੌਧੇ ਦੇ ਵਿਕਾਸ ਪੈਟਰਨ ਦੀ ਨਿਗਰਾਨੀ ਕਰੋ`,
          mr: `तुमच्या पिकांसाठी सामान्य कीटक आणि रोग व्यवस्थापन:\n\n🐛 सध्याची जोखीम पातळी: मध्यम\n\n🌾 गहूसाठी:\n• मावा (हिरवे/काळे कीटक) पहा\n• आढळल्यास कडुनिंब तेलाची फवारणी करा\n• गंजा रोगांची निरीक्षणे करा (नारिंगी ठिपके)\n\n🍚 तांदळासाठी:\n• तपकिरी वनस्पती फुदक्या तपासा\n• योग्य पाण्याची पातळी राखा\n• फेरोमोन सापळे वापरा\n\n⚠️ लवकर ओळखण्याच्या टिप्स:\n1. दर 2-3 दिवसांनी पिकांची तपासणी करा\n2. रंग बदललेली पाने पहा\n3. पानांच्या खालच्या बाजूची तपासणी करा\n4. वनस्पती वाढीच्या पद्धतींचे निरीक्षण करा`
        },
        quickActions: [
          {
            label: {
              en: 'Pest Detection',
              hi: 'कीट पहचान',
              pa: 'ਕੀੜੇ ਪਛਾਣ',
              mr: 'कीटक ओळख'
            },
            action: () => navigate('/pest-disease-detection')
          }
        ],
        source: 'Integrated Pest Management Database'
      };
    }

    // Default response
    return {
      content: {
        en: `Thank you for your question: "${query}"\n\nI'm here to help you with:\n• Weather forecasts and alerts\n• Soil health analysis\n• Pest and disease identification\n• Market price information\n• Crop management advice\n• Fertilizer recommendations\n\nCould you please be more specific about what farming aspect you'd like help with?`,
        hi: `आपके प्रश्न के लिए धन्यवाद: "${query}"\n\nमैं आपकी इन चीजों में मदद करने के लिए यहां हूं:\n• मौसम पूर्वानुमान और अलर्ट\n• मिट्टी स्वास्थ्य विश्लेषण\n• कीट और रोग की पहचान\n• बाजार मूल्य जानकारी\n• फसल प्रबंधन सलाह\n• उर्वरक सिफारिशें\n\nकृपया बताएं कि आप खेती के किस पहलू में मदद चाहते हैं?`,
        pa: `ਤੁਹਾਡੇ ਸਵਾਲ ਲਈ ਧੰਨਵਾਦ: "${query}"\n\nਮੈਂ ਤੁਹਾਡੀ ਇਹਨਾਂ ਚੀਜ਼ਾਂ ਵਿੱਚ ਮਦਦ ਕਰਨ ਲਈ ਇੱਥੇ ਹਾਂ:\n• ਮੌਸਮ ਪੂਰਵਾਨੁਮਾਨ ਅਤੇ ਅਲਰਟ\n• ਮਿੱਟੀ ਸਿਹਤ ਵਿਸ਼ਲੇਸ਼ਣ\n• ਕੀੜੇ ਅਤੇ ਬਿਮਾਰੀ ਦੀ ਪਛਾਣ\n• ਮਾਰਕੀਟ ਕੀਮਤ ਜਾਣਕਾਰੀ\n• ਫਸਲ ਪ੍ਰਬੰਧਨ ਸਲਾਹ\n• ਖਾਦ ਸਿਫਾਰਸ਼ਾਂ\n\nਕਿਰਪਾ ਕਰਕੇ ਦੱਸੋ ਕਿ ਤੁਸੀਂ ਖੇਤੀ ਦੇ ਕਿਸ ਪਹਿਲੂ ਵਿੱਚ ਮਦਦ ਚਾਹੁੰਦੇ ਹੋ?`,
        mr: `तुमच्या प्रश्नासाठी धन्यवाद: "${query}"\n\nमी तुम्हाला या गोष्टींमध्ये मदत करण्यासाठी येथे आहे:\n• हवामान अंदाज आणि अलर्ट\n• माती आरोग्य विश्लेषण\n• कीटक आणि रोग ओळख\n• बाजार किंमत माहिती\n• पीक व्यवस्थापन सल्ला\n• खत शिफारसी\n\nकृपया सांगा की तुम्हाला शेतीच्या कोणत्या पैलूमध्ये मदत हवी आहे?`
      },
      quickActions: [
        {
          label: {
            en: 'Weather Info',
            hi: 'मौसम जानकारी',
            pa: 'ਮੌਸਮ ਜਾਣਕਾਰੀ',
            mr: 'हवामान माहिती'
          },
          action: () => navigate('/weather-forecast')
        },
        {
          label: {
            en: 'Soil Health',
            hi: 'मिट्टी स्वास्थ्य',
            pa: 'ਮਿੱਟੀ ਸਿਹਤ',
            mr: 'माती आरोग्य'
          },
          action: () => navigate('/soil-health-analysis')
        }
      ]
    };
  };

  const handleVoiceToggle = () => {
    if (isListening) {
      recognitionRef?.current?.stop();
    } else {
      recognitionRef?.current?.start();
    }
  };

  const handleQuickAction = (action) => {
    if (typeof action?.action === 'function') {
      action?.action();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion);
  };

  const handleStartConversation = (initialMessage) => {
    if (initialMessage) {
      handleSendMessage(initialMessage);
    }
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear the chat history?')) {
      setMessages([]);
      localStorage.removeItem('chat-messages');
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      <div className="flex flex-col h-[calc(100vh-4rem)]">
        <ChatHeader 
          currentLanguage={currentLanguage}
          onClearChat={handleClearChat}
          messageCount={messages?.length}
        />
        
        <VoiceIndicator 
          isListening={isListening}
          transcript={transcript}
          currentLanguage={currentLanguage}
        />

        <div className="flex-1 overflow-hidden flex flex-col">
          {messages?.length === 0 ? (
            <EmptyState 
              onStartConversation={handleStartConversation}
              currentLanguage={currentLanguage}
            />
          ) : (
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages?.map((message) => (
                <ChatMessage
                  key={message?.id}
                  message={message}
                  onQuickAction={handleQuickAction}
                  currentLanguage={currentLanguage}
                />
              ))}
              
              {isProcessing && (
                <div className="flex justify-start mb-4">
                  <div className="flex items-center space-x-2 bg-card border border-border rounded-2xl rounded-bl-md px-4 py-3 shadow-organic">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {currentLanguage === 'hi' && 'सोच रहा हूं...'}
                      {currentLanguage === 'pa' && 'ਸੋਚ ਰਿਹਾ ਹਾਂ...'}
                      {currentLanguage === 'mr' && 'विचार करत आहे...'}
                      {currentLanguage === 'en' && 'Thinking...'}
                    </span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>
          )}
          
          {messages?.length === 0 && (
            <QuickSuggestions 
              onSuggestionClick={handleSuggestionClick}
              currentLanguage={currentLanguage}
              farmerProfile={farmerProfile}
            />
          )}
          
          <ChatInput
            onSendMessage={handleSendMessage}
            onVoiceToggle={handleVoiceToggle}
            isListening={isListening}
            isProcessing={isProcessing}
            currentLanguage={currentLanguage}
            disabled={isProcessing}
          />
        </div>
      </div>
      <VoiceAssistant />
    </div>
  );
};

export default AIChatAssistant;