import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'EN' | 'HI' | 'TA';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

const translations = {
  EN: {
    // Header
    'header.home': 'Home',
    'header.browse': 'Browse Materials',
    'header.dashboard': 'Dashboard',
    'header.orders': 'Orders',
    'header.chat': 'Chat',
    'header.search': 'Search products or suppliers...',
    'header.profile': 'Profile',
    'header.settings': 'Settings',
    'header.logout': 'Logout',
    
    // Home page
    'home.hero.title': 'Connect with',
    'home.hero.trusted': 'Trusted Suppliers',
    'home.hero.subtitle': 'Empowering street food vendors with reliable, affordable raw material sourcing from verified local suppliers',
    'home.hero.browse': 'Browse Materials',
    'home.hero.join': 'Join as Supplier',
    
    'home.stats.vendors': 'Active Vendors',
    'home.stats.suppliers': 'Suppliers',
    'home.stats.orders': 'Orders/Month',
    'home.stats.verified': 'Verified',
    
    'home.features.title': 'Why Choose StreetServe?',
    'home.features.subtitle': 'Built specifically for street food vendors, with features that understand your business needs',
    'home.features.verified.title': 'Verified Suppliers',
    'home.features.verified.desc': 'All suppliers are verified with proper licenses and quality checks',
    'home.features.delivery.title': 'Same Day Delivery',
    'home.features.delivery.desc': 'Get your raw materials delivered the same day from nearby suppliers',
    'home.features.local.title': 'Local Network',
    'home.features.local.desc': 'Connect with suppliers in your area for faster delivery and lower costs',
    
    'home.products.title': 'Featured Products',
    'home.products.subtitle': 'Fresh ingredients from trusted suppliers',
    'home.suppliers.title': 'Top Rated Suppliers',
    'home.suppliers.subtitle': 'Connect with our most trusted partners',
    'home.cta.title': 'Ready to Start?',
    'home.cta.subtitle': 'Join thousands of street food vendors who trust StreetServe for their daily raw material needs',
    'home.cta.vendor': 'Get Started as Vendor',
    'home.cta.supplier': 'Become a Supplier',
    
    'common.viewAll': 'View All',
    'common.viewAllSuppliers': 'View All Suppliers',
    
    // Product card
    'product.inStock': 'In Stock',
    'product.outOfStock': 'Out of Stock',
    'product.addToCart': 'Add to Cart',
    
    // Supplier card
    'supplier.verified': 'Verified',
    'supplier.viewProfile': 'View Profile',
  },
  
  HI: {
    // Header
    'header.home': 'होम',
    'header.browse': 'सामग्री ब्राउज़ करें',
    'header.dashboard': 'डैशबोर्ड',
    'header.orders': 'ऑर्डर',
    'header.chat': 'चैट',
    'header.search': 'उत्पाद या आपूर्तिकर्ता खोजें...',
    'header.profile': 'प्रोफ़ाइल',
    'header.settings': 'सेटिंग्स',
    'header.logout': 'लॉगआउट',
    
    // Home page
    'home.hero.title': 'जुड़ें',
    'home.hero.trusted': 'विश्वसनीय आपूर्तिकर्ताओं',
    'home.hero.subtitle': 'सत्यापित स्थानीय आपूर्तिकर्ताओं से विश्वसनीय, किफायती कच्चे माल की सोर्सिंग के साथ स्ट्रीट फूड विक्रेताओं को सशक्त बनाना',
    'home.hero.browse': 'सामग्री ब्राउज़ करें',
    'home.hero.join': 'आपूर्तिकर्ता के रूप में जुड़ें',
    
    'home.stats.vendors': 'सक्रिय विक्रेता',
    'home.stats.suppliers': 'आपूर्तिकर्ता',
    'home.stats.orders': 'ऑर्डर/महीना',
    'home.stats.verified': 'सत्यापित',
    
    'home.features.title': 'स्ट्रीटसर्व क्यों चुनें?',
    'home.features.subtitle': 'विशेष रूप से स्ट्रीट फूड विक्रेताओं के लिए बनाया गया, जो आपकी व्यावसायिक आवश्यकताओं को समझता है',
    'home.features.verified.title': 'सत्यापित आपूर्तिकर्ता',
    'home.features.verified.desc': 'सभी आपूर्तिकर्ता उचित लाइसेंस और गुणवत्ता जांच के साथ सत्यापित हैं',
    'home.features.delivery.title': 'उसी दिन डिलीवरी',
    'home.features.delivery.desc': 'आसपास के आपूर्तिकर्ताओं से उसी दिन अपनी कच्ची सामग्री की डिलीवरी प्राप्त करें',
    'home.features.local.title': 'स्थानीय नेटवर्क',
    'home.features.local.desc': 'तेज़ डिलीवरी और कम लागत के लिए अपने क्षेत्र के आपूर्तिकर्ताओं से जुड़ें',
    
    'home.products.title': 'विशेष उत्पाद',
    'home.products.subtitle': 'विश्वसनीय आपूर्तिकर्ताओं से ताज़ी सामग्री',
    'home.suppliers.title': 'शीर्ष रेटेड आपूर्तिकर्ता',
    'home.suppliers.subtitle': 'हमारे सबसे विश्वसनीय भागीदारों से जुड़ें',
    'home.cta.title': 'शुरू करने के लिए तैयार?',
    'home.cta.subtitle': 'हजारों स्ट्रीट फूड विक्रेताओं के साथ जुड़ें जो अपनी दैनिक कच्ची सामग्री की जरूरतों के लिए स्ट्रीटसर्व पर भरोसा करते हैं',
    'home.cta.vendor': 'विक्रेता के रूप में शुरू करें',
    'home.cta.supplier': 'आपूर्तिकर्ता बनें',
    
    'common.viewAll': 'सभी देखें',
    'common.viewAllSuppliers': 'सभी आपूर्तिकर्ता देखें',
    
    // Product card
    'product.inStock': 'स्टॉक में',
    'product.outOfStock': 'स्टॉक खत्म',
    'product.addToCart': 'कार्ट में जोड़ें',
    
    // Supplier card
    'supplier.verified': 'सत्यापित',
    'supplier.viewProfile': 'प्रोफ़ाइल देखें',
  },
  
  TA: {
    // Header
    'header.home': 'முகப்பு',
    'header.browse': 'பொருட்களை உலாவு',
    'header.dashboard': 'டாஷ்போர்டு',
    'header.orders': 'ஆர்டர்கள்',
    'header.chat': 'அரட்டை',
    'header.search': 'தயாரிப்புகள் அல்லது சப்ளையர்களைத் தேடு...',
    'header.profile': 'சுயவிவரம்',
    'header.settings': 'அமைப்புகள்',
    'header.logout': 'வெளியேறு',
    
    // Home page
    'home.hero.title': 'இணைவு',
    'home.hero.trusted': 'நம்பகமான சப்ளையர்கள்',
    'home.hero.subtitle': 'சான்றளிக்கப்பட்ட உள்ளூர் சப்ளையர்களிடமிருந்து நம்பகமான, மலிவான மூலப்பொருள் சோர்சிங் மூலம் தெரு உணவு விற்பனையாளர்களை வலுப்படுத்துதல்',
    'home.hero.browse': 'பொருட்களை உலாவு',
    'home.hero.join': 'சப்ளையராக சேரவும்',
    
    'home.stats.vendors': 'செயலில் உள்ள விற்பனையாளர்கள்',
    'home.stats.suppliers': 'சப்ளையர்கள்',
    'home.stats.orders': 'ஆர்டர்கள்/மாதம்',
    'home.stats.verified': 'சான்றளிக்கப்பட்ட',
    
    'home.features.title': 'ஸ்ட்ரீட்சர்வ் ஏன் தேர்வு செய்வது?',
    'home.features.subtitle': 'உங்கள் வணிகத் தேவைகளைப் புரிந்துகொள்ளும் அம்சங்களுடன் குறிப்பாக தெரு உணவு விற்பனையாளர்களுக்காக உருவாக்கப்பட்டது',
    'home.features.verified.title': 'சான்றளிக்கப்பட்ட சப்ளையர்கள்',
    'home.features.verified.desc': 'அனைத்து சப்ளையர்களும் சரியான உரிமங்கள் மற்றும் தரச் சோதனைகளுடன் சான்றளிக்கப்பட்டுள்ளனர்',
    'home.features.delivery.title': 'அதே நாள் டெலிவரி',
    'home.features.delivery.desc': 'அருகிலுள்ள சப்ளையர்களிடமிருந்து அதே நாளில் உங்கள் மூலப்பொருட்களை டெலிவரி செய்யுங்கள்',
    'home.features.local.title': 'உள்ளூர் நெட்வொர்க்',
    'home.features.local.desc': 'வேகமான டெலிவரி மற்றும் குறைந்த செலவுக்காக உங்கள் பகுதியில் உள்ள சப்ளையர்களுடன் இணைக்கவும்',
    
    'home.products.title': 'சிறப்பு தயாரிப்புகள்',
    'home.products.subtitle': 'நம்பகமான சப்ளையர்களிடமிருந்து புதிய பொருட்கள்',
    'home.suppliers.title': 'முதல் தர சப்ளையர்கள்',
    'home.suppliers.subtitle': 'எங்கள் மிகவும் நம்பகமான கூட்டாளர்களுடன் இணைக்கவும்',
    'home.cta.title': 'தொடங்க தயாரா?',
    'home.cta.subtitle': 'தங்கள் தினசரி மூலப்பொருள் தேவைகளுக்காக ஸ்ட்ரீட்சர்வ்வை நம்பும் ஆயிரக்கணக்கான தெரு உணவு விற்பனையாளர்களுடன் சேரவும்',
    'home.cta.vendor': 'விற்பனையாளராக தொடங்கவும்',
    'home.cta.supplier': 'சப்ளையராக மாறவும்',
    
    'common.viewAll': 'அனைத்தையும் பார்க்கவும்',
    'common.viewAllSuppliers': 'அனைத்து சப்ளையர்களையும் பார்க்கவும்',
    
    // Product card
    'product.inStock': 'கையிருப்பில்',
    'product.outOfStock': 'கையிருப்பு இல்லை',
    'product.addToCart': 'கார்ட்டில் சேர்க்கவும்',
    
    // Supplier card
    'supplier.verified': 'சான்றளிக்கப்பட்ட',
    'supplier.viewProfile': 'சுயவிவரம் பார்க்கவும்',
  },
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('EN');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[Language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};