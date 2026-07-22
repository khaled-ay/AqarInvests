import { InvestmentProject } from '../types';

export const INITIAL_PROJECTS: InvestmentProject[] = [
  {
    id: 'proj-101',
    title: {
      en: 'Marina Crown Luxury Serviced Apartments',
      ar: 'شقق مارينا كراون الفندقية الفاخرة'
    },
    shortDescription: {
      en: 'Prime waterfront luxury development with 8.2% guaranteed annual rental yield in Dubai Marina.',
      ar: 'مشروع فاخر على الواجهة البحرية بعائد إيجاري سنوي مضمون 8.2% في دبي مارينا.'
    },
    fullDescription: {
      en: 'Marina Crown offers an exceptional real estate investment opportunity in the heart of Dubai Marina. Featuring 42 floors of high-end fully furnished apartments, state-of-the-art wellness centers, and private yacht berth access. Ideal for yield-seeking international investors with turnkey property management provided by a premier hospitality brand.',
      ar: 'يقدم مارينا كراون فرصة استثمارية عقارية استثنائية في قلب دبي مارينا. يضم 42 طابقاً من الشقق الفاخرة المفروشة بالكامل، ومراكز صحية حديثة، ومراسي يخوت خاصة. مثالي للمستثمرين الدوليين الباحثين عن عوائد مجزية مع إدارة متكاملة للممتلكات.'
    },
    category: 'residential',
    price: 450000,
    minInvestment: 50000,
    expectedRoi: '8.2% - 10.5%',
    location: {
      city: 'Dubai',
      country: 'UAE',
      address: {
        en: 'Dubai Marina Waterfront, Walkway Street',
        ar: 'ممشى دبي مارينا، شارع الممشى'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '1,250 sq ft avg',
      unitsAvailable: 14,
      completionDate: 'Q4 2026',
      developerName: 'Emaar Signature Properties',
      guaranteedYield: '8.2% Net per annum for 3 years',
      paymentPlan: {
        en: '20% Down Payment, 50% during construction, 30% on completion',
        ar: '20% دفعة أولى، 50% أثناء الإنشاء، 30% عند التسليم'
      }
    },
    contact: {
      type: 'broker',
      name: 'Tareq Al-Mansoor',
      companyName: 'Gulf Apex Real Estate',
      phone: '+971501234567',
      whatsapp: '+971501234567',
      email: 'tareq@gulfapexrealestate.ae'
    },
    status: 'approved',
    featured: true,
    submittedAt: '2026-06-15T10:30:00Z',
    approvedAt: '2026-06-16T09:00:00Z'
  },
  {
    id: 'proj-102',
    title: {
      en: 'Riyadh Financial Plaza Commercial Tower',
      ar: 'برج الرياض المالي التجاري'
    },
    shortDescription: {
      en: 'Grade-A office tower in King Abdullah Financial District with long-term corporate leases.',
      ar: 'برج مكاتب من الفئة (أ) في مركز الملك عبد الله المالي مع عقود إيجار مركزية طويلة الأجل.'
    },
    fullDescription: {
      en: 'A flagship commercial office tower located in KAFD, Riyadh. Designed to LEED Gold standards, this 28-floor development features floor plates from 1,100 sqm, smart building automation, and pre-leased office spaces to blue-chip multinational corporations.',
      ar: 'برج مكاتب تجارية رائد يقع في مركز الملك عبد الله المالي بالرياض. مصمم وفق معايير LEED الذهبية، ويتميز بطوابق واسعة وأنظمة مباني ذكية ومساحات مكتبية مؤجرة مسبقاً لشركات عالمية كبرى.'
    },
    category: 'commercial',
    price: 1200000,
    minInvestment: 150000,
    expectedRoi: '9.5% - 11.8%',
    location: {
      city: 'Riyadh',
      country: 'Saudi Arabia',
      address: {
        en: 'King Abdullah Financial District (KAFD), Zone 4',
        ar: 'مركز الملك عبد الله المالي، المنطقة 4'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '35,000 sqm gross',
      unitsAvailable: 8,
      completionDate: 'Ready for Occupancy',
      developerName: 'Riyadh Development Holding',
      guaranteedYield: '9.5% Commercial Lease Yield',
      paymentPlan: {
        en: '40% Capital Injection, balance structured over 24 months',
        ar: '40% ضخ رأس مال، والباقي موزع على 24 شهراً'
      }
    },
    contact: {
      type: 'owner',
      name: 'Fahad Al-Otaibi',
      companyName: 'Najd Capital Investments',
      phone: '+966509876543',
      whatsapp: '+966509876543',
      email: 'fahad@najdcapital.sa'
    },
    status: 'approved',
    featured: true,
    submittedAt: '2026-06-20T14:15:00Z',
    approvedAt: '2026-06-21T11:20:00Z'
  },
  {
    id: 'proj-103',
    title: {
      en: 'Red Sea Eco-Luxury Resort Development',
      ar: 'منتجع البحر الأحمر البيئي الفاخر'
    },
    shortDescription: {
      en: 'Boutique eco-resort project with private beach access and projected 14% IRR.',
      ar: 'مشروع منتجع بيئي فاخر مع شاطئ خاص ومعدل عائد داخلي متوقع 14%.'
    },
    fullDescription: {
      en: 'An exclusive hospitality investment opportunity offering fractional and full ownership of 48 luxury beach villas and wellness facilities along the Red Sea coast. Capitalizing on high-growth regional eco-tourism demand.',
      ar: 'فرصة استثمارية حصرية في قطاع الضيافة توفر ملكية جزئية أو كاملة لـ 48 فيلا شاطئية فاخرة ومرافق استجمام على ساحل البحر الأحمر. يستفيد من النمو المرتفع في السياحة البيئية الإقليمية.'
    },
    category: 'hospitality',
    price: 850000,
    minInvestment: 100000,
    expectedRoi: '12.0% - 14.5%',
    location: {
      city: 'Jeddah',
      country: 'Saudi Arabia',
      address: {
        en: 'Obhur Al Shamaliyah Coastal Strip',
        ar: 'الشريط الساحلي بأبحر الشمالية'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '50,000 sqm beachfront plot',
      unitsAvailable: 12,
      completionDate: 'Q2 2027',
      developerName: 'Red Sea Horizons Group',
      guaranteedYield: '10.0% Minimum ROI Pool',
      paymentPlan: {
        en: '15% Down Payment, quarterly installments',
        ar: '15% دفعة أولى، أقساط ربع سنوية'
      }
    },
    contact: {
      type: 'broker',
      name: 'Sarah Habib',
      companyName: 'Prime Middle East Realty',
      phone: '+966551122334',
      whatsapp: '+966551122334',
      email: 'sarah@primeme.com'
    },
    status: 'approved',
    featured: false,
    submittedAt: '2026-07-01T08:00:00Z',
    approvedAt: '2026-07-02T10:00:00Z'
  },
  {
    id: 'proj-104',
    title: {
      en: 'New Cairo Commercial & Retail Strip',
      ar: 'مجمع تجاري وإداري في القاهرة الجديدة'
    },
    shortDescription: {
      en: 'High footfall strip mall in Fifth Settlement with hypermarket and international brands.',
      ar: 'مركز تجاري في التجمع الخامس يضم هايبرماركت وعلامات تجارية عالمية بتدفق زوار عالي.'
    },
    fullDescription: {
      en: 'Strategically located in New Cairo Fifth Settlement, this open-air commercial plaza features retail shops, medical clinics, and food & beverage outlets. Anchored by major retail brands with 10-year master lease contracts.',
      ar: 'يقع المجمع بموقع استراتيجي في التجمع الخامس بالقاهرة الجديدة، ويشمل محلات تجارية وعيادات طبية ومطاعم. مؤجر لعلامات تجارية برئيسية بعقود إيجار طويلة الأمد تصل إلى 10 سنوات.'
    },
    category: 'mixed_use',
    price: 320000,
    minInvestment: 35000,
    expectedRoi: '11.0% - 13.0%',
    location: {
      city: 'Cairo',
      country: 'Egypt',
      address: {
        en: '90th Street North, Fifth Settlement, New Cairo',
        ar: 'شارع التسعين الشمالي، التجمع الخامس، القاهرة الجديدة'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1555636222-cae831e670b3?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519643381401-22c77e60520e?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '18,500 sqm GLA',
      unitsAvailable: 22,
      completionDate: 'Q1 2026',
      developerName: 'Nile Urban Developments',
      guaranteedYield: '11% Net Annual Return',
      paymentPlan: {
        en: '10% Down Payment, balance over 6 years equal installments',
        ar: '10% مقدم، والباقي على 6 سنوات أقساط متساوية'
      }
    },
    contact: {
      type: 'broker',
      name: 'Amr El-Gazzar',
      companyName: 'Nile Capital Investments',
      phone: '+201001122334',
      whatsapp: '+201001122334',
      email: 'amr@nilecapital.eg'
    },
    status: 'approved',
    featured: true,
    submittedAt: '2026-07-05T12:00:00Z',
    approvedAt: '2026-07-06T15:30:00Z'
  },
  {
    id: 'proj-105',
    title: {
      en: 'Abu Dhabi Logistics & Industrial Hub',
      ar: 'مركز أبا ظبي المالي واللوجستي الصناعي'
    },
    shortDescription: {
      en: 'Prime industrial warehousing land with high yield long-term logistics tenant leases.',
      ar: 'أراضٍ وتسهيلات مستودعات صناعية ممتازة مع عقود إيجار طويلة الأجل لعوائد عالية.'
    },
    fullDescription: {
      en: 'Modern high-cube logistics park in Khalifa Industrial Zone Abu Dhabi (KIZAD). Features solar-powered cold storage, bonded warehouse specs, and seamless access to Khalifa Port and major highways.',
      ar: 'مجمع لوجستي حديث وعالي الكفاءة في منطقة خليفة الصناعية بأبوظبي (كيزاد). يتميز بمستودعات مبردة تعمل بالطاقة الشمسية مع سهولة الوصول إلى ميناء خليفة والطرق السريعة.'
    },
    category: 'industrial',
    price: 1500000,
    minInvestment: 200000,
    expectedRoi: '9.0% - 10.8%',
    location: {
      city: 'Abu Dhabi',
      country: 'UAE',
      address: {
        en: 'KIZAD Industrial Sector B, Abu Dhabi',
        ar: 'منطقة كيزاد الصناعية القطاع ب، أبوظبي'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '80,000 sqm plot area',
      unitsAvailable: 5,
      completionDate: 'Ready',
      developerName: 'Emirates Industrial Parks',
      guaranteedYield: '9.2% Fixed Rent Yield',
      paymentPlan: {
        en: '50% Initial Payment, 50% structured project financing',
        ar: '50% دفعة أولية، و50% تمويل مشروع مهيكل'
      }
    },
    contact: {
      type: 'owner',
      name: 'Sheikh Khalid Al-Nahyan',
      companyName: 'Capital Industrial Ventures',
      phone: '+971508899001',
      whatsapp: '+971508899001',
      email: 'khalid@capitalindustrial.ae'
    },
    status: 'approved',
    featured: false,
    submittedAt: '2026-07-10T16:20:00Z',
    approvedAt: '2026-07-11T09:10:00Z'
  },
  {
    id: 'proj-106',
    title: {
      en: 'Doha Lusail Residential Land Opportunity',
      ar: 'فرصة أرض سكنية واستثمارية في لوسيل الدوحة'
    },
    shortDescription: {
      en: 'Zoned residential plot for multi-family tower in Lusail Smart City near Al Maha Island.',
      ar: 'قطعة أرض سكنية مخصصة لبرج متعدد العائلات في مدينة لوسيل الذكية بالقرب من جزيرة المها.'
    },
    fullDescription: {
      en: 'Prime investment land plot zoned for G+18 high-rise luxury residential development in Fox Hills, Lusail. Fully serviced with infrastructure ready for immediate development approval.',
      ar: 'قطعة أرض استثمارية مخصصة لإنشاء برج سكني فاخر بارتفاع 18 طابقاً في فوكس هيلز، لوسيل. مجهزة بالكامل بالبنية التحتية الجاهزة للتطوير الفوري.'
    },
    category: 'land',
    price: 2100000,
    minInvestment: 300000,
    expectedRoi: '15.0% - 18.0% (Capital Appreciation)',
    location: {
      city: 'Doha',
      country: 'Qatar',
      address: {
        en: 'Fox Hills North, Lusail City, Doha',
        ar: 'فوكس هيلز الشمالية، مدينة لوسيل، الدوحة'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '4,200 sqm land plot',
      unitsAvailable: 1,
      completionDate: 'Immediate Title Deed Transfer',
      developerName: 'Qatari Diar Urban Land',
      guaranteedYield: '15%+ Projected Capital Gain',
      paymentPlan: {
        en: '100% Cash / Bank Transfer on title deed issuance',
        ar: '100% نقداً / تحويل بنكي عند إصدار الملكية'
      }
    },
    contact: {
      type: 'broker',
      name: 'Youssef Al-Kuwari',
      companyName: 'Pearl Qatar Real Estate',
      phone: '+97455001122',
      whatsapp: '+97455001122',
      email: 'youssef@pearlqatar.qa'
    },
    status: 'approved',
    featured: false,
    submittedAt: '2026-07-12T11:00:00Z',
    approvedAt: '2026-07-13T14:00:00Z'
  },
  {
    id: 'proj-107',
    title: {
      en: 'Jumeirah Golf Estates Luxury Villas Compound',
      ar: 'مجمع فيلات فاخرة في عقارات جميرا للجولف'
    },
    shortDescription: {
      en: 'Exclusive off-plan 5-bedroom golf course view villas with high rental yield projections.',
      ar: 'فيلات فاخرة مكونة من 5 غرف نوم مع إطلالات على ملعب الجولف وعوائد إيجارية متوقعة عالية.'
    },
    fullDescription: {
      en: 'A premier gated community surrounded by world-class championship golf courses. Each villa features private pool, smart home automation, high-ceiling reception halls, and Italian marble finishes.',
      ar: 'مجتمع مسور حصري محاط بملامح الجولف العالمية. تتميز كل فيلا بحمام سباحة خاص ونظام أتمتة منزلي ذكي وتشطيبات رخامية إيطالية.'
    },
    category: 'residential',
    price: 1850000,
    minInvestment: 250000,
    expectedRoi: '7.8% - 9.2%',
    location: {
      city: 'Dubai',
      country: 'UAE',
      address: {
        en: 'Jumeirah Golf Estates, Earth Course Side',
        ar: 'عقارات جميرا للجولف، جانب ملعب إيرث'
      }
    },
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    specs: {
      totalArea: '6,800 sq ft avg built-up area',
      unitsAvailable: 6,
      completionDate: 'Q1 2027',
      developerName: 'Luxury Sanctuary Developments',
      guaranteedYield: '8% Net Projection',
      paymentPlan: {
        en: '10% Deposit, 60% during construction, 30% Post-handover over 2 years',
        ar: '10% عربون، 60% أثناء البناء، 30% بعد التسليم على سنتين'
      }
    },
    contact: {
      type: 'owner',
      name: 'Rashed Al-Ghurair',
      companyName: 'Sanctuary Holdings',
      phone: '+971523344556',
      whatsapp: '+971523344556',
      email: 'rashed@sanctuaryholdings.ae'
    },
    status: 'pending',
    featured: false,
    submittedAt: '2026-07-20T14:00:00Z'
  }
];
