import React, { createContext, useContext, useState, useEffect } from 'react';
import { Language } from '../types';

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  dir: 'ltr' | 'rtl';
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Nav
    appName: 'AqarInvest',
    home: 'Home',
    browseProjects: 'Browse Projects',
    listProject: 'List Your Project',
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    adminPanel: 'Admin Panel',
    
    // Hero
    heroTitle: 'Direct Real Estate & Investment Projects Marketplace',
    heroSubtitle: 'Connect directly with project owners and brokers across the region. No subscriptions, no middleman fees, zero hassle.',
    browseAllProjects: 'Browse Projects',
    submitProjectFree: 'List Project for Free',
    
    // Stats
    statProjects: 'Active Projects',
    statVolume: 'Total Portfolio Volume',
    statYield: 'Average Yield Range',
    statVerified: 'Direct Contacts',

    // Filters
    searchPlaceholder: 'Search projects, cities, developers...',
    allCategories: 'All Categories',
    allCities: 'All Locations',
    residential: 'Residential',
    commercial: 'Commercial',
    land: 'Land / Plots',
    hospitality: 'Hospitality & Resorts',
    industrial: 'Industrial & Logistics',
    mixed_use: 'Mixed-Use / Retail',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    sortBy: 'Sort By',
    newest: 'Newest First',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    roiDesc: 'Highest Expected ROI',
    clearFilters: 'Clear Filters',
    resultsFound: 'projects found',
    noProjectsFound: 'No projects match your filter criteria.',

    // Card & Details
    minInvestmentLabel: 'Min. Investment',
    expectedYieldLabel: 'Expected ROI',
    priceLabel: 'Project Value',
    unitsAvailable: 'Units Available',
    completionDate: 'Completion Date',
    developer: 'Developer',
    address: 'Location',
    guaranteedYield: 'Yield Terms',
    paymentPlan: 'Payment Plan',
    contactBroker: 'Contact Broker',
    contactOwner: 'Contact Owner',
    whatsappContact: 'Chat on WhatsApp',
    callContact: 'Call Direct',
    sendEnquiry: 'Send Direct Inquiry',
    viewDetails: 'View Project Details',
    featuredBadge: 'Featured',

    // Form submission
    submitFormTitle: 'List Your Real Estate Project',
    submitFormSubtitle: 'Fill out this simple form to showcase your project to prospective investors across the region.',
    step1: '1. Project Info',
    step2: '2. Location & Specs',
    step3: '3. Gallery Images',
    step4: '4. Contact Details',
    
    titleEnLabel: 'Project Title (English)',
    titleArLabel: 'Project Title (Arabic - Optional)',
    shortDescEnLabel: 'Short Summary (English)',
    shortDescArLabel: 'Short Summary (Arabic - Optional)',
    fullDescEnLabel: 'Detailed Description (English)',
    fullDescArLabel: 'Detailed Description (Arabic - Optional)',
    
    categoryLabel: 'Project Category',
    priceUsdLabel: 'Total Project Valuation ($ USD)',
    minInvestmentUsdLabel: 'Minimum Investment Ticket ($ USD)',
    expectedRoiLabel: 'Expected Annual Yield / ROI (%)',
    
    cityLabel: 'City',
    countryLabel: 'Country',
    addressEnLabel: 'Detailed Address (English)',
    addressArLabel: 'Detailed Address (Arabic)',
    totalAreaLabel: 'Total Area / Size',
    developerNameLabel: 'Developer / Company Name',
    completionDateLabel: 'Completion / Handover Date',
    
    imageUrlsLabel: 'Image URLs (Paste links separated by commas or lines)',
    imageUploadNotice: 'Provide high quality image URLs to display on your project page.',
    
    contactTypeLabel: 'I am the:',
    ownerOption: 'Property Owner / Developer',
    brokerOption: 'Licensed Real Estate Broker',
    contactNameLabel: 'Full Name',
    companyNameLabel: 'Company Name (Optional)',
    phoneLabel: 'Phone Number (Include Country Code)',
    whatsappLabel: 'WhatsApp Number (For Direct Investor Chat)',
    emailLabel: 'Email Address',
    
    submitBtn: 'Submit Project for Review',
    submittingBtn: 'Submitting...',
    submissionSuccessTitle: 'Project Submitted Successfully!',
    submissionSuccessMsg: 'Your project has been received. Our admin team will review and approve it shortly. Once approved, it will automatically appear on the public website.',
    backToProjects: 'Back to Projects',

    // Admin
    adminTitle: 'Admin Review Dashboard',
    adminSubtitle: 'Review incoming project submissions, approve or reject listings, and toggle featured projects.',
    adminPasscodePrompt: 'Enter Admin Security PIN',
    adminPasscodePlaceholder: 'Enter PIN (Default: 1234)',
    adminLoginBtn: 'Access Admin Panel',
    pendingTab: 'Pending Approval',
    approvedTab: 'Approved Website Listings',
    rejectedTab: 'Rejected Submissions',
    approveBtn: 'Approve Project',
    rejectBtn: 'Reject Listing',
    deleteBtn: 'Delete',
    featureBtn: 'Feature',
    unfeatureBtn: 'Unfeature',
    statusPending: 'Pending Review',
    statusApproved: 'Live on Website',
    statusRejected: 'Rejected',
    submittedAt: 'Submitted',
    approvedAt: 'Approved Date',

    // FAQ Section
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Everything owners, brokers, and investors need to know about AqarInvest.',
    faqQ1: 'Is it free to list a real estate project?',
    faqA1: 'Yes! Submitting and showcasing your investment project on AqarInvest is 100% free with no hidden charges or commission deductions.',
    faqQ2: 'How do prospective investors contact me?',
    faqA2: 'Investors can contact you directly via one-click WhatsApp or Phone Call. There are no middleman call centers or delays.',
    faqQ3: 'How is the Expected ROI calculated?',
    faqA3: 'When listing a project, entering your total valuation and estimated annual rental income automatically computes your annual gross ROI %.',
    faqQ4: 'How long does project approval take?',
    faqA4: 'Listings are reviewed by our administration team within 12-24 hours to ensure quality and completeness before going live.',

    // ROI Calculator & Uploads
    roiCalcTitle: 'Investor Yield Simulator',
    roiCalcSubtitle: 'Calculate your projected annual cash returns based on your investment capital.',
    estAnnualIncome: 'Est. Annual Income ($)',
    autoCalculatedRoi: 'Calculated Gross ROI',
    uploadFromDevice: 'Upload Images from Device',
    dragOrClickImages: 'Click or Drag images from your computer or phone',
    maxImagesNotice: 'Selected images will be saved directly with your project.',
    addUrlOption: 'Or paste image URL',
    
    // About & Contact
    aboutTitle: 'About AqarInvest Portal',
    aboutP1: 'AqarInvest is a lightweight, transparent real estate investment portal engineered to connect real estate developers, owners, and licensed brokers directly with qualified investors.',
    aboutP2: 'We remove middleman complexities, expensive subscription barriers, and unneeded friction. Investors can quickly review project specs, financial ROI metrics, and immediately initiate direct contact via WhatsApp or phone.',
    
    contactTitle: 'Get in Touch',
    contactDesc: 'Have questions about listing a project or reviewing investment opportunities? Contact our support team directly.',
    yourName: 'Your Name',
    yourEmail: 'Your Email',
    yourMessage: 'Message',
    sendMessageBtn: 'Send Message',
    messageSentSuccess: 'Thank you! Your message has been sent to our team.'
  },
  ar: {
    // Nav
    appName: 'عقار إستثمار',
    home: 'الرئيسية',
    browseProjects: 'تصفح المشاريع',
    listProject: 'أضف مشروعك',
    aboutUs: 'من نحن',
    contactUs: 'اتصل بنا',
    adminPanel: 'لوحة الإدارة',
    
    // Hero
    heroTitle: 'منصة المشاريع العقارية والاستثمارية المباشرة',
    heroSubtitle: 'تواصل مباشرة مع ملاك المشاريع والوسطاء في كافة أنحاء المنطقة. بدون اشتراكات، بدون رسوم خفية، وببساطة مطلقة.',
    browseAllProjects: 'تصفح المشاريع المتاحة',
    submitProjectFree: 'أضف مشروعك مجاناً',
    
    // Stats
    statProjects: 'مشروع نشط',
    statVolume: 'إجمالي القيمة الاستثمارية',
    statYield: 'متوسط العائد الاستثماري',
    statVerified: 'تواصل مباشر',

    // Filters
    searchPlaceholder: 'ابحث عن مشروع، مدينة، أو مطور...',
    allCategories: 'جميع التصنيفات',
    allCities: 'جميع المدن',
    residential: 'سكني',
    commercial: 'تجاري وإداري',
    land: 'أراضي واستثمار',
    hospitality: 'ضيافة ومنتجعات',
    industrial: 'صناعي ولوجستي',
    mixed_use: 'متعدد الاستخدامات',
    minPrice: 'الحد الأدنى للسعر',
    maxPrice: 'الحد الأقصى للسعر',
    sortBy: 'ترتيب حسب',
    newest: 'الأحدث أولاً',
    priceAsc: 'السعر: من الأقل للأعلى',
    priceDesc: 'السعر: من الأعلى للأقل',
    roiDesc: 'أعلى عائد متوقع',
    clearFilters: 'إعادة ضبط',
    resultsFound: 'مشروع متاح',
    noProjectsFound: 'لا توجد مشاريع تطابق معايير البحث الخاصة بك.',

    // Card & Details
    minInvestmentLabel: 'الحد الأدنى للاستثمار',
    expectedYieldLabel: 'العائد المتوقع',
    priceLabel: 'قيمة المشروع',
    unitsAvailable: 'الوحدات المتاحة',
    completionDate: 'تاريخ التسليم',
    developer: 'المطور العقاري',
    address: 'الموقع',
    guaranteedYield: 'شروط العائد',
    paymentPlan: 'خطة الدفع',
    contactBroker: 'تواصل مع الوسيط',
    contactOwner: 'تواصل مع المالك',
    whatsappContact: 'تواصل عبر واتساب',
    callContact: 'اتصال مباشر',
    sendEnquiry: 'إرسال استفسار مباشر',
    viewDetails: 'عرض تفاصيل المشروع',
    featuredBadge: 'مميز',

    // Form submission
    submitFormTitle: 'أضف مشروعك العقاري',
    submitFormSubtitle: 'قم بتعبئة هذه الاستمارة البسيطة لعرض مشروعك أمام المستثمرين الباحثين عن فرص استثمارية.',
    step1: '1. معلومات المشروع',
    step2: '2. الموقع والمواصفات',
    step3: '3. صور معرض المشروع',
    step4: '4. بيانات التواصل',
    
    titleEnLabel: 'عنوان المشروع (باللغة الإنجليزية)',
    titleArLabel: 'عنوان المشروع (باللغة العربية)',
    shortDescEnLabel: 'ملخص قصير (باللغة الإنجليزية)',
    shortDescArLabel: 'ملخص قصير (باللغة العربية)',
    fullDescEnLabel: 'الوصف التفصيلي (باللغة الإنجليزية)',
    fullDescArLabel: 'الوصف التفصيلي (باللغة العربية)',
    
    categoryLabel: 'تصنيف المشروع',
    priceUsdLabel: 'التقييم الإجمالي للمشروع (بالدولار $)',
    minInvestmentUsdLabel: 'أقل حصة استثمارية (بالدولار $)',
    expectedRoiLabel: 'العائد السنوي المتوقع (%)',
    
    cityLabel: 'المدينة',
    countryLabel: 'الدولة',
    addressEnLabel: 'العنوان التفصيلي (بالإنجليزية)',
    addressArLabel: 'العنوان التفصيلي (بالعربية)',
    totalAreaLabel: 'المساحة الإجمالية',
    developerNameLabel: 'اسم المطور / الشركة',
    completionDateLabel: 'تاريخ التسليم المتوقع',
    
    imageUrlsLabel: 'روابط الصور (ضع رابط كل صورة بفاصلة)',
    imageUploadNotice: 'أضف روابط صور عالية الجودة لتقديم مشروعك بأفضل شكل.',
    
    contactTypeLabel: 'صفة مقدم الطلب:',
    ownerOption: 'مالك المشروع / المطور',
    brokerOption: 'وسيط عقاري مرخص',
    contactNameLabel: 'الاسم الكامل',
    companyNameLabel: 'اسم الشركة (اختياري)',
    phoneLabel: 'رقم الهاتف (مع رمز الدولة)',
    whatsappLabel: 'رقم الواتساب (للتواصل المباشر مع المستثمرين)',
    emailLabel: 'البريد الإلكتروني',
    
    submitBtn: 'إرسال المشروع للمراجعة',
    submittingBtn: 'جاري الإرسال...',
    submissionSuccessTitle: 'تم إرسال مشروعك بنجاح!',
    submissionSuccessMsg: 'تم استلام بيانات مشروعك. سيقوم فريق الإدارة بمراجعته والموافقة عليه قريباً. بمجرد الاعتماد، سيظهر مشروعك تلقائياً على الموقع العام.',
    backToProjects: 'العودة للمشاريع',

    // Admin
    adminTitle: 'لوحة مراجعة الإدارة',
    adminSubtitle: 'راجع طلبات المشاريع المقدمة، وافق أو ارفض المخططات، وقم بتمييز المشاريع الهامة.',
    adminPasscodePrompt: 'أدخل رمز الأمان للوحة الإدارة',
    adminPasscodePlaceholder: 'رمز PIN (الافتراضي: 1234)',
    adminLoginBtn: 'دخول لوحة التحكم',
    pendingTab: 'في انتظار المراجعة',
    approvedTab: 'المشاريع المنشورة',
    rejectedTab: 'المشاريع المرفوضة',
    approveBtn: 'اعتماد المشروع',
    rejectBtn: 'رفض المشروع',
    deleteBtn: 'حذف',
    featureBtn: 'تمييز',
    unfeatureBtn: 'إلغاء التمييز',
    statusPending: 'قيد المراجعة',
    statusApproved: 'منشور على الموقع',
    statusRejected: 'مرفوض',
    submittedAt: 'تاريخ التقديم',
    approvedAt: 'تاريخ الاعتماد',

    // FAQ Section
    faqTitle: 'الأسئلة الشائعة',
    faqSubtitle: 'كل ما يحتاجه الملاك والوسطاء والمستثمرون لمعرفته عن عقار إستثمار.',
    faqQ1: 'هل إضافة المشاريع العقارية مجانية؟',
    faqA1: 'نعم! عرض وتقديم مشروعك الاستثماري على المنصة مجاني 100% بدون أي رسوم خفية أو اقتطاع عمولات.',
    faqQ2: 'كيف يتواصل المستثمرون المهتمون معي؟',
    faqA2: 'يتواصل المستثمرون معك مباشرة بضغطة زر واحدة عبر الواتساب أو الاتصال الهاتفي المباشر بدون مراكز اتصالات وسيطة.',
    faqQ3: 'كيف يتم حساب العائد الاستثماري المتوقع (ROI)؟',
    faqA3: 'عند إضافة المشروع، إدخال التقييم الإجمالي والدخل الإيجاري السنوي المتوقع يحسب تلقائياً نسبة العائد الإجمالي السنوي.',
    faqQ4: 'كم تستغرق مراجعة واعتماد المشروع؟',
    faqA4: 'تتم مراجعة المشاريع من فريق الإدارة خلال 12-24 ساعة للتأكد من اكتمال وجودة البيانات قبل النشر للجمهور.',

    // ROI Calculator & Uploads
    roiCalcTitle: 'حاسبة العائد الاستثماري',
    roiCalcSubtitle: 'احسب العوائد النقدية السنوية المتوقعة بناءً على قيمة رأس المال الاستثماري.',
    estAnnualIncome: 'الدخل السنوي المتوقع ($)',
    autoCalculatedRoi: 'العائد الإجمالي المحسوب',
    uploadFromDevice: 'رفع الصور من جهازك',
    dragOrClickImages: 'اضغط أو اسحب الصور من جهاز الكمبيوتر أو الجوال',
    maxImagesNotice: 'ستحفظ الصور المختارة مباشرة مع بيانات المشروع.',
    addUrlOption: 'أو أضف رابط صورة مباشر',
    
    // About & Contact
    aboutTitle: 'عن بوابة عقار إستثمار',
    aboutP1: 'عقار إستثمار هي منصة عقارية خفيفة وشفافة صُممت لربط مطوري العقارات والملاك والوسطاء المرخصين مباشرة مع المستثمرين المستهدفين.',
    aboutP2: 'نحن نلغي تعقيدات الوساطة المكلفة واشتراكات الخدمات الباهظة. يمكن للمستثمرين الاطلاع على مواصفات المشروع والمؤشرات المالية والتواصل الفوري عبر الواتساب أو الهاتف.',
    
    contactTitle: 'تواصل معنا',
    contactDesc: 'هل لديك استفسار بشأن إضافة مشروعك أو استعراض الفرص المتاحة؟ تواصل مع فريق الدعم لدينا.',
    yourName: 'الاسم',
    yourEmail: 'البريد الإلكتروني',
    yourMessage: 'الرسالة',
    sendMessageBtn: 'إرسال الرسالة',
    messageSentSuccess: 'شكراً لك! تم إرسال رسالتك إلى فريقنا.'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>('en');

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem('aqar_lang', newLang);
  };

  useEffect(() => {
    const saved = localStorage.getItem('aqar_lang') as Language;
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLangState(saved);
    }
  }, []);

  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  }, [lang, dir]);

  const t = (key: string): string => {
    return translations[lang][key] || translations['en'][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, dir, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
