import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('en');
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const profileRef = useRef(null);
  const languageRef = useRef(null);

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'hi', name: 'हिंदी', flag: '🇮🇳' },
    { code: 'pa', name: 'ਪੰਜਾਬੀ', flag: '🇮🇳' },
    { code: 'mr', name: 'मराठी', flag: '🇮🇳' }
  ];

  const navigationItems = [
    {
      path: '/farmer-dashboard',
      label: 'Dashboard',
      icon: 'LayoutDashboard',
      labels: {
        en: 'Dashboard',
        hi: 'डैशबोर्ड',
        pa: 'ਡੈਸ਼ਬੋਰਡ',
        mr: 'डॅशबोर्ड'
      }
    },
    {
      path: '/soil-health-analysis',
      label: 'Soil Health',
      icon: 'Layers',
      labels: {
        en: 'Soil Health',
        hi: 'मिट्टी स्वास्थ्य',
        pa: 'ਮਿੱਟੀ ਸਿਹਤ',
        mr: 'माती आरोग्य'
      }
    },
    {
      path: '/weather-forecast',
      label: 'Weather',
      icon: 'Cloud',
      labels: {
        en: 'Weather',
        hi: 'मौसम',
        pa: 'ਮੌਸਮ',
        mr: 'हवामान'
      }
    },
    {
      path: '/pest-disease-detection',
      label: 'Pest Control',
      icon: 'Bug',
      labels: {
        en: 'Pest Control',
        hi: 'कीट नियंत्रण',
        pa: 'ਕੀੜੇ ਨਿਯੰਤਰਣ',
        mr: 'कीड नियंत्रण'
      }
    },
    {
      path: '/market-prices',
      label: 'Market Prices',
      icon: 'TrendingUp',
      labels: {
        en: 'Market Prices',
        hi: 'बाजार भाव',
        pa: 'ਮਾਰਕੀਟ ਰੇਟ',
        mr: 'बाजार भाव'
      }
    }
  ];

  const moreItems = [
    {
      path: '/ai-chat-assistant',
      label: 'Chat Assistant',
      icon: 'MessageCircle',
      labels: {
        en: 'Chat Assistant',
        hi: 'चैट सहायक',
        pa: 'ਚੈਟ ਸਹਾਇਕ',
        mr: 'चॅट सहाय्यक'
      }
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef?.current && !profileRef?.current?.contains(event?.target)) {
        setIsProfileOpen(false);
      }
      if (languageRef?.current && !languageRef?.current?.contains(event?.target)) {
        setIsLanguageOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const handleLanguageChange = (langCode) => {
    setCurrentLanguage(langCode);
    setIsLanguageOpen(false);
    localStorage.setItem('preferred-language', langCode);
  };

  const isActivePath = (path) => location?.pathname === path;

  const currentLang = languages?.find(lang => lang?.code === currentLanguage);

  return (
    <header className="sticky top-0 z-50 w-full bg-card border-b border-border shadow-organic">
      <div className="flex h-16 items-center px-4 lg:px-6">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center justify-center w-8 h-8 bg-primary rounded-lg">
            <Icon name="Sprout" size={20} color="white" />
          </div>
          <span className="font-heading font-bold text-xl text-primary">AgroSarthi</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 ml-8">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={isActivePath(item?.path) ? "default" : "ghost"}
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="transition-agricultural"
            >
              {item?.labels?.[currentLanguage]}
            </Button>
          ))}
          
          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              iconName="MoreHorizontal"
              iconPosition="left"
              iconSize={16}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="transition-agricultural"
            >
              More
            </Button>
            
            {isMenuOpen && (
              <div className="absolute top-full left-0 mt-1 w-48 bg-popover border border-border rounded-lg shadow-organic-lg z-50">
                <div className="py-1">
                  {moreItems?.map((item) => (
                    <button
                      key={item?.path}
                      onClick={() => handleNavigation(item?.path)}
                      className={`w-full flex items-center px-3 py-2 text-sm transition-agricultural hover:bg-muted ${
                        isActivePath(item?.path) ? 'bg-accent text-accent-foreground' : 'text-popover-foreground'
                      }`}
                    >
                      <Icon name={item?.icon} size={16} className="mr-2" />
                      {item?.labels?.[currentLanguage]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>

        {/* Right Side Actions */}
        <div className="ml-auto flex items-center space-x-2">
          {/* Language Switcher */}
          <div className="relative" ref={languageRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLanguageOpen(!isLanguageOpen)}
              className="transition-agricultural"
            >
              <span className="mr-1">{currentLang?.flag}</span>
              <span className="hidden sm:inline">{currentLang?.name}</span>
              <Icon name="ChevronDown" size={14} className="ml-1" />
            </Button>
            
            {isLanguageOpen && (
              <div className="absolute top-full right-0 mt-1 w-40 bg-popover border border-border rounded-lg shadow-organic-lg z-50">
                <div className="py-1">
                  {languages?.map((lang) => (
                    <button
                      key={lang?.code}
                      onClick={() => handleLanguageChange(lang?.code)}
                      className={`w-full flex items-center px-3 py-2 text-sm transition-agricultural hover:bg-muted ${
                        currentLanguage === lang?.code ? 'bg-accent text-accent-foreground' : 'text-popover-foreground'
                      }`}
                    >
                      <span className="mr-2">{lang?.flag}</span>
                      {lang?.name}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Profile Quick Access */}
          <div className="relative" ref={profileRef}>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="transition-agricultural"
            >
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs font-medium">
                F
              </div>
              <Icon name="ChevronDown" size={14} className="ml-1" />
            </Button>
            
            {isProfileOpen && (
              <div className="absolute top-full right-0 mt-1 w-56 bg-popover border border-border rounded-lg shadow-organic-lg z-50">
                <div className="p-3 border-b border-border">
                  <div className="flex items-center space-x-2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-sm font-medium">
                      F
                    </div>
                    <div>
                      <p className="text-sm font-medium text-popover-foreground">Farmer Profile</p>
                      <p className="text-xs text-muted-foreground">5 acres • Wheat, Rice</p>
                    </div>
                  </div>
                </div>
                <div className="py-1">
                  <button className="w-full flex items-center px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-agricultural">
                    <Icon name="User" size={16} className="mr-2" />
                    Profile Settings
                  </button>
                  <button className="w-full flex items-center px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-agricultural">
                    <Icon name="Bookmark" size={16} className="mr-2" />
                    Saved Items
                  </button>
                  <button className="w-full flex items-center px-3 py-2 text-sm text-popover-foreground hover:bg-muted transition-agricultural">
                    <Icon name="Settings" size={16} className="mr-2" />
                    Settings
                  </button>
                  <div className="border-t border-border my-1"></div>
                  <button className="w-full flex items-center px-3 py-2 text-sm text-error hover:bg-muted transition-agricultural">
                    <Icon name="LogOut" size={16} className="mr-2" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden transition-agricultural"
            iconName={isMenuOpen ? "X" : "Menu"}
            iconSize={20}
          />
        </div>
      </div>
      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="px-4 py-2 space-y-1">
            {[...navigationItems, ...moreItems]?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`w-full flex items-center px-3 py-3 text-sm rounded-lg transition-agricultural ${
                  isActivePath(item?.path) 
                    ? 'bg-accent text-accent-foreground' 
                    : 'text-card-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={18} className="mr-3" />
                {item?.labels?.[currentLanguage]}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;