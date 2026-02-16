// ==================== TRANSLATIONS ====================
const translations = {
  en: {
    nav: { home: 'Home', explore: 'Explore Spaces', howItWorks: 'How It Works', listSpace: 'List Your Space', about: 'About', contact: 'Contact' },
    hero: {
      badge: '🇸🇦 #1 B2B Space Platform in Saudi Arabia',
      title: 'Find Your Perfect Business Space in Riyadh',
      subtitle: 'Discover premium meeting rooms, office floors, and co-working sections in top companies across Riyadh. Book instantly, pay securely.',
      search: 'Search spaces...',
      searchBtn: 'Search',
      stat1: '500+', stat1Label: 'Spaces Listed',
      stat2: '120+', stat2Label: 'Companies',
      stat3: '2,800+', stat3Label: 'Bookings Made',
    },
    searchBar: { location: 'Location', locPlaceholder: 'Riyadh district...', type: 'Space Type', typePlaceholder: 'Select type', date: 'Date', datePlaceholder: 'Select date', guests: 'Capacity', guestsPlaceholder: 'People' },
    categories: { all: 'All Spaces', meeting: 'Meeting Rooms', office: 'Private Offices', floor: 'Full Floors', coworking: 'Co-Working', event: 'Event Halls', training: 'Training Rooms', studio: 'Studios' },
    filters: {
      title: 'Filters', spaceType: 'Space Type', priceRange: 'Price Range (SAR/hr)', minPrice: 'Min', maxPrice: 'Max',
      amenities: 'Amenities', capacity: 'Capacity', district: 'District',
      room: 'Room', section: 'Section', floor: 'Floor', hall: 'Hall',
      wifi: 'High-Speed WiFi', av: 'AV Equipment', parking: 'Parking', coffee: 'Coffee & Tea',
      catering: 'Catering', whiteboard: 'Whiteboard', receptionist: 'Receptionist', prayer: 'Prayer Room',
      any: 'Any', small: '1-5', medium: '6-15', large: '16-50', xlarge: '50+',
      olaya: 'Olaya', kafd: 'KAFD', malqa: 'Al Malqa', mohammadiya: 'Al Mohammadiya',
      rabwa: 'Al Rabwa', sulaimaniya: 'Sulaimaniya', applyFilters: 'Apply Filters', clearAll: 'Clear All'
    },
    listing: { perHour: '/hour', perDay: '/day', perMonth: '/month', viewDetails: 'View Details', bookNow: 'Book Now', capacity: 'Capacity', reviews: 'reviews', showAll: 'Show all amenities', showMap: 'Show on Map' },
    detail: {
      overview: 'Overview', amenities: 'Amenities', location: 'Location', reviews: 'Reviews', host: 'Hosted by',
      selectDate: 'Select Date', selectTime: 'Select Time', duration: 'Duration', hours: 'hours',
      companyName: 'Company Name', companyEmail: 'Company Email', phone: 'Phone Number', notes: 'Additional Notes',
      subtotal: 'Subtotal', serviceFee: 'Service Fee', vat: 'VAT (15%)', total: 'Total',
      reserve: 'Reserve & Pay', instantBook: 'Instant booking available'
    },
    payment: {
      title: 'Complete Your Booking', companyInfo: 'Company Information', paymentMethod: 'Payment Method',
      cardNumber: 'Card Number', expiry: 'Expiry Date', cvv: 'CVV', cardName: 'Name on Card',
      crNumber: 'CR Number', companyName: 'Company Name', companyEmail: 'Company Email',
      billingAddress: 'Billing Address', confirm: 'Confirm & Pay', orderSummary: 'Order Summary',
      secure: 'Your payment is secured with 256-bit SSL encryption',
      mada: 'mada', visa: 'VISA', mastercard: 'MC', amex: 'AMEX'
    },
    howItWorks: {
      title: 'How Makani Works',
      subtitle: 'Book premium business spaces in three simple steps',
      step1Title: 'Search & Discover', step1Desc: 'Browse hundreds of verified business spaces across Riyadh. Filter by type, price, location, and amenities.',
      step2Title: 'Book & Pay', step2Desc: 'Select your preferred dates and times. Pay securely with your company credit card or mada.',
      step3Title: 'Show Up & Work', step3Desc: 'Arrive at your booked space ready to work. Everything is prepared for your team.'
    },
    cta: { title: 'Ready to Find Your Space?', subtitle: 'Join 120+ companies already using Makani to monetize their unused spaces or find the perfect workspace.', explore: 'Explore Spaces', listSpace: 'List Your Space' },
    trust: { verified: 'Verified Spaces', verifiedDesc: 'All spaces inspected', secure: 'Secure Payments', secureDesc: 'mada & credit cards', support: '24/7 Support', supportDesc: 'Always here for you', corporate: 'Corporate Ready', corporateDesc: 'Invoice & VAT' },
    listSpacePage: {
      title: 'Turn Your Empty Space Into Revenue',
      subtitle: 'List your unused meeting rooms, offices, or floors on Makani and start earning.',
      benefit1Title: 'Extra Revenue', benefit1Desc: 'Monetize your unused office spaces and meeting rooms with zero upfront costs.',
      benefit2Title: 'Full Control', benefit2Desc: 'Set your own prices, availability, and house rules. Accept or decline bookings.',
      benefit3Title: 'Verified Tenants', benefit3Desc: 'All companies are verified with CR numbers. Professional tenants only.',
      benefit4Title: 'Secure Payments', benefit4Desc: 'Get paid directly to your bank account. Automated invoicing with VAT.',
      benefit5Title: 'Analytics Dashboard', benefit5Desc: 'Track bookings, revenue, and occupancy rates in real-time.',
      benefit6Title: 'Support Team', benefit6Desc: 'Dedicated account manager to help you maximize your listings.',
      getStarted: 'Get Started - It\'s Free', learnMore: 'Learn More'
    },
    about: {
      title: 'Transforming How Businesses Find Space in Saudi Arabia',
      subtitle: 'Makani connects companies with unused space to businesses that need it. Born in Riyadh, built for the Kingdom\'s Vision 2030.',
      mission: 'Our Mission', missionText: 'We believe every square meter of office space should be productive. Makani creates a marketplace where companies can monetize unused spaces while others find flexible, professional environments without long-term commitments.',
      vision: 'Our Vision', visionText: 'To become the leading B2B space marketplace in the GCC, supporting Saudi Arabia\'s economic diversification and the growing startup ecosystem.',
    },
    contact: {
      title: 'Get in Touch', subtitle: 'Have questions? We\'d love to hear from you.',
      address: 'King Fahd Road, Olaya District, Riyadh 12211', phone: '+966 11 XXX XXXX', email: 'hello@makani.sa',
      formTitle: 'Send us a message', name: 'Your Name', emailField: 'Email Address', subject: 'Subject', message: 'Your Message', send: 'Send Message',
      officeHours: 'Office Hours', officeHoursText: 'Sun - Thu: 9:00 AM - 6:00 PM'
    },
    footer: {
      desc: 'The premier B2B space rental marketplace in Saudi Arabia. Find or list business spaces across Riyadh.',
      company: 'Company', platform: 'Platform', support: 'Support',
      aboutUs: 'About Us', careers: 'Careers', press: 'Press', blog: 'Blog',
      searchSpaces: 'Search Spaces', listYourSpace: 'List Your Space', pricing: 'Pricing', enterprise: 'Enterprise',
      helpCenter: 'Help Center', contactUs: 'Contact Us', terms: 'Terms', privacy: 'Privacy',
      copyright: '© 2025 Makani. All rights reserved. Made with ♥ in Riyadh'
    },
    success: { title: 'Booking Confirmed!', message: 'Your space has been booked successfully. A confirmation email has been sent to your company email.', bookingRef: 'Booking Reference', close: 'Back to Home' }
  },
  ar: {
    nav: { home: 'الرئيسية', explore: 'استكشف المساحات', howItWorks: 'كيف يعمل', listSpace: 'أدرج مساحتك', about: 'عن مكاني', contact: 'تواصل معنا' },
    hero: {
      badge: '🇸🇦 المنصة الأولى لتأجير المساحات في السعودية',
      title: 'اعثر على مساحة العمل المثالية في الرياض',
      subtitle: 'اكتشف قاعات الاجتماعات والمكاتب وأقسام العمل المشترك في أفضل الشركات. احجز فوراً وادفع بأمان.',
      search: 'ابحث عن مساحات...',
      searchBtn: 'بحث',
      stat1: '+٥٠٠', stat1Label: 'مساحة مُدرجة',
      stat2: '+١٢٠', stat2Label: 'شركة',
      stat3: '+٢,٨٠٠', stat3Label: 'حجز مكتمل',
    },
    searchBar: { location: 'الموقع', locPlaceholder: 'حي في الرياض...', type: 'نوع المساحة', typePlaceholder: 'اختر النوع', date: 'التاريخ', datePlaceholder: 'اختر التاريخ', guests: 'السعة', guestsPlaceholder: 'أشخاص' },
    categories: { all: 'جميع المساحات', meeting: 'قاعات اجتماعات', office: 'مكاتب خاصة', floor: 'طوابق كاملة', coworking: 'عمل مشترك', event: 'قاعات فعاليات', training: 'قاعات تدريب', studio: 'استوديوهات' },
    filters: {
      title: 'الفلاتر', spaceType: 'نوع المساحة', priceRange: 'نطاق السعر (ريال/ساعة)', minPrice: 'الأقل', maxPrice: 'الأعلى',
      amenities: 'المرافق', capacity: 'السعة', district: 'الحي',
      room: 'غرفة', section: 'قسم', floor: 'طابق', hall: 'قاعة',
      wifi: 'واي فاي سريع', av: 'معدات عرض', parking: 'مواقف', coffee: 'قهوة وشاي',
      catering: 'ضيافة', whiteboard: 'سبورة', receptionist: 'استقبال', prayer: 'مصلى',
      any: 'الكل', small: '١-٥', medium: '٦-١٥', large: '١٦-٥٠', xlarge: '+٥٠',
      olaya: 'العليا', kafd: 'كافد', malqa: 'الملقا', mohammadiya: 'المحمدية',
      rabwa: 'الربوة', sulaimaniya: 'السليمانية', applyFilters: 'تطبيق', clearAll: 'مسح الكل'
    },
    listing: { perHour: '/ساعة', perDay: '/يوم', perMonth: '/شهر', viewDetails: 'عرض التفاصيل', bookNow: 'احجز الآن', capacity: 'السعة', reviews: 'تقييم', showAll: 'عرض جميع المرافق', showMap: 'عرض على الخريطة' },
    detail: {
      overview: 'نظرة عامة', amenities: 'المرافق', location: 'الموقع', reviews: 'التقييمات', host: 'مقدم من',
      selectDate: 'اختر التاريخ', selectTime: 'اختر الوقت', duration: 'المدة', hours: 'ساعات',
      companyName: 'اسم الشركة', companyEmail: 'البريد الإلكتروني', phone: 'رقم الهاتف', notes: 'ملاحظات إضافية',
      subtotal: 'المجموع الفرعي', serviceFee: 'رسوم الخدمة', vat: 'ضريبة القيمة المضافة (١٥٪)', total: 'الإجمالي',
      reserve: 'احجز وادفع', instantBook: 'الحجز الفوري متاح'
    },
    payment: {
      title: 'أكمل حجزك', companyInfo: 'بيانات الشركة', paymentMethod: 'طريقة الدفع',
      cardNumber: 'رقم البطاقة', expiry: 'تاريخ الانتهاء', cvv: 'CVV', cardName: 'الاسم على البطاقة',
      crNumber: 'رقم السجل التجاري', companyName: 'اسم الشركة', companyEmail: 'البريد الإلكتروني',
      billingAddress: 'عنوان الفاتورة', confirm: 'تأكيد ودفع', orderSummary: 'ملخص الطلب',
      secure: 'دفعتك محمية بتشفير SSL ٢٥٦ بت',
      mada: 'مدى', visa: 'VISA', mastercard: 'MC', amex: 'AMEX'
    },
    howItWorks: {
      title: 'كيف يعمل مكاني',
      subtitle: 'احجز مساحات عمل متميزة في ثلاث خطوات بسيطة',
      step1Title: 'ابحث واكتشف', step1Desc: 'تصفح مئات المساحات المعتمدة في الرياض. فلتر حسب النوع والسعر والموقع والمرافق.',
      step2Title: 'احجز وادفع', step2Desc: 'اختر التواريخ والأوقات المفضلة. ادفع بأمان ببطاقة الشركة أو مدى.',
      step3Title: 'حضر واعمل', step3Desc: 'اذهب إلى مساحتك المحجوزة وابدأ العمل. كل شيء جاهز لفريقك.'
    },
    cta: { title: 'مستعد لإيجاد مساحتك؟', subtitle: 'انضم إلى أكثر من ١٢٠ شركة تستخدم مكاني بالفعل.', explore: 'استكشف المساحات', listSpace: 'أدرج مساحتك' },
    trust: { verified: 'مساحات موثقة', verifiedDesc: 'جميع المساحات مفحوصة', secure: 'دفع آمن', secureDesc: 'مدى وبطاقات ائتمان', support: 'دعم ٢٤/٧', supportDesc: 'دائماً هنا لمساعدتك', corporate: 'جاهز للشركات', corporateDesc: 'فواتير وضريبة' },
    listSpacePage: {
      title: 'حوّل مساحتك الفارغة إلى إيرادات',
      subtitle: 'أدرج قاعات الاجتماعات أو المكاتب غير المستخدمة في مكاني وابدأ بالربح.',
      benefit1Title: 'إيرادات إضافية', benefit1Desc: 'حقق دخلاً من مساحاتك غير المستخدمة بدون تكاليف مسبقة.',
      benefit2Title: 'تحكم كامل', benefit2Desc: 'حدد أسعارك ومواعيد التوفر وقواعدك. اقبل أو ارفض الحجوزات.',
      benefit3Title: 'مستأجرون موثقون', benefit3Desc: 'جميع الشركات موثقة بسجل تجاري. مستأجرون محترفون فقط.',
      benefit4Title: 'دفع آمن', benefit4Desc: 'استلم أموالك مباشرة في حسابك البنكي. فوترة آلية مع الضريبة.',
      benefit5Title: 'لوحة تحليلات', benefit5Desc: 'تتبع الحجوزات والإيرادات ومعدلات الإشغال.',
      benefit6Title: 'فريق دعم', benefit6Desc: 'مدير حساب مخصص لمساعدتك في تحقيق أقصى استفادة.',
      getStarted: 'ابدأ الآن - مجاناً', learnMore: 'اعرف المزيد'
    },
    about: {
      title: 'نُغيّر طريقة إيجاد المساحات التجارية في السعودية',
      subtitle: 'مكاني يربط الشركات التي لديها مساحات فارغة بمن يحتاجها. وُلد في الرياض، مبني لرؤية المملكة ٢٠٣٠.',
      mission: 'مهمتنا', missionText: 'نؤمن بأن كل متر مربع من المساحة المكتبية يجب أن يكون منتجاً. مكاني ينشئ سوقاً حيث تستثمر الشركات مساحاتها غير المستخدمة.',
      vision: 'رؤيتنا', visionText: 'أن نصبح السوق الرائد لمساحات الأعمال في دول الخليج، دعماً للتنويع الاقتصادي ونمو بيئة ريادة الأعمال.',
    },
    contact: {
      title: 'تواصل معنا', subtitle: 'لديك أسئلة؟ يسعدنا سماعها.',
      address: 'طريق الملك فهد، حي العليا، الرياض ١٢٢١١', phone: '+966 11 XXX XXXX', email: 'hello@makani.sa',
      formTitle: 'أرسل لنا رسالة', name: 'الاسم', emailField: 'البريد الإلكتروني', subject: 'الموضوع', message: 'رسالتك', send: 'إرسال',
      officeHours: 'ساعات العمل', officeHoursText: 'الأحد - الخميس: ٩:٠٠ ص - ٦:٠٠ م'
    },
    footer: {
      desc: 'السوق الأول لتأجير مساحات الأعمال في السعودية. ابحث أو أدرج مساحات في الرياض.',
      company: 'الشركة', platform: 'المنصة', support: 'الدعم',
      aboutUs: 'عن مكاني', careers: 'الوظائف', press: 'الصحافة', blog: 'المدونة',
      searchSpaces: 'ابحث عن مساحات', listYourSpace: 'أدرج مساحتك', pricing: 'الأسعار', enterprise: 'المؤسسات',
      helpCenter: 'مركز المساعدة', contactUs: 'تواصل معنا', terms: 'الشروط', privacy: 'الخصوصية',
      copyright: '© ٢٠٢٥ مكاني. جميع الحقوق محفوظة. صُنع بحب في الرياض ♥'
    },
    success: { title: 'تم تأكيد الحجز!', message: 'تم حجز مساحتك بنجاح. تم إرسال تأكيد إلى بريد شركتك.', bookingRef: 'رقم الحجز', close: 'العودة للرئيسية' }
  }
};

// ==================== LISTINGS DATA ====================
const listings = [
  {
    id: 1,
    type: 'meeting',
    title: { en: 'Executive Boardroom - KAFD Tower', ar: 'قاعة اجتماعات تنفيذية - برج كافد' },
    company: { en: 'Al Rajhi Capital', ar: 'الراجحي المالية' },
    district: { en: 'KAFD, Riyadh', ar: 'كافد، الرياض' },
    description: {
      en: 'Premium executive boardroom on the 35th floor of KAFD Tower with panoramic views of Riyadh skyline. Fully equipped with the latest AV technology, video conferencing system, and luxury furnishings. Perfect for board meetings, client presentations, and high-level negotiations.',
      ar: 'قاعة اجتماعات تنفيذية فاخرة في الطابق ٣٥ من برج كافد مع إطلالات بانورامية على أفق الرياض. مجهزة بالكامل بأحدث تقنيات العرض ونظام مؤتمرات فيديو وأثاث فاخر.'
    },
    price: 450,
    priceUnit: 'hour',
    capacity: 18,
    rating: 4.9,
    reviewCount: 47,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'whiteboard', 'receptionist', 'prayer'],
    icon: 'fa-building',
    featured: true
  },
  {
    id: 2,
    type: 'coworking',
    title: { en: 'Open Co-Working Hub - Olaya', ar: 'مساحة عمل مشتركة - العليا' },
    company: { en: 'STC Headquarters', ar: 'مقر الاتصالات السعودية' },
    district: { en: 'Olaya, Riyadh', ar: 'العليا، الرياض' },
    description: {
      en: 'Modern co-working space in the heart of Olaya business district. Bright, open-plan workspace with hot desks, dedicated areas, and breakout zones. Ideal for startups and freelancers looking for a professional environment.',
      ar: 'مساحة عمل مشتركة حديثة في قلب حي العليا التجاري. مساحة عمل مفتوحة ومشرقة مع مكاتب مشتركة ومناطق مخصصة.'
    },
    price: 75,
    priceUnit: 'hour',
    capacity: 30,
    rating: 4.7,
    reviewCount: 92,
    amenities: ['wifi', 'coffee', 'parking', 'prayer', 'receptionist'],
    icon: 'fa-laptop-house',
    featured: true
  },
  {
    id: 3,
    type: 'floor',
    title: { en: 'Full Office Floor - Business Gate', ar: 'طابق مكتبي كامل - بوابة الأعمال' },
    company: { en: 'ACWA Power', ar: 'أكوا باور' },
    district: { en: 'Al Mohammadiya, Riyadh', ar: 'المحمدية، الرياض' },
    description: {
      en: 'Complete office floor available for medium to long-term rental. 1,200 sqm of premium office space with existing furniture and infrastructure. Includes 8 private offices, open workspace for 40, and 2 meeting rooms.',
      ar: 'طابق مكتبي كامل متاح للإيجار المتوسط والطويل الأمد. ١,٢٠٠ متر مربع من المساحة المكتبية الفاخرة مع أثاث وبنية تحتية قائمة.'
    },
    price: 25000,
    priceUnit: 'month',
    capacity: 50,
    rating: 4.8,
    reviewCount: 15,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'catering', 'whiteboard', 'receptionist', 'prayer'],
    icon: 'fa-building-user',
    featured: true
  },
  {
    id: 4,
    type: 'meeting',
    title: { en: 'Smart Meeting Room - Digital City', ar: 'قاعة اجتماعات ذكية - المدينة الرقمية' },
    company: { en: 'Elm Company', ar: 'شركة علم' },
    district: { en: 'Al Malqa, Riyadh', ar: 'الملقا، الرياض' },
    description: {
      en: 'Technology-forward meeting room with smart glass, interactive displays, and seamless video conferencing. Located in Riyadh\'s Digital City tech hub.',
      ar: 'قاعة اجتماعات تقنية متقدمة مع زجاج ذكي وشاشات تفاعلية ومؤتمرات فيديو. في مدينة الرياض الرقمية.'
    },
    price: 350,
    priceUnit: 'hour',
    capacity: 12,
    rating: 4.9,
    reviewCount: 63,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'whiteboard'],
    icon: 'fa-tv',
    featured: false
  },
  {
    id: 5,
    type: 'event',
    title: { en: 'Grand Event Hall - Riyadh Front', ar: 'قاعة فعاليات كبرى - واجهة الرياض' },
    company: { en: 'Riyadh Front Complex', ar: 'مجمع واجهة الرياض' },
    district: { en: 'Al Rabwa, Riyadh', ar: 'الربوة، الرياض' },
    description: {
      en: 'Stunning 500-person event hall perfect for conferences, product launches, and corporate gatherings. Full stage setup with professional sound and lighting.',
      ar: 'قاعة فعاليات مذهلة تتسع لـ ٥٠٠ شخص مثالية للمؤتمرات وإطلاق المنتجات والتجمعات المؤسسية.'
    },
    price: 5000,
    priceUnit: 'day',
    capacity: 500,
    rating: 4.6,
    reviewCount: 28,
    amenities: ['wifi', 'av', 'parking', 'catering', 'receptionist', 'prayer'],
    icon: 'fa-users',
    featured: false
  },
  {
    id: 6,
    type: 'office',
    title: { en: 'Private Office Suite - Kingdom Tower', ar: 'جناح مكتبي خاص - برج المملكة' },
    company: { en: 'Kingdom Holding', ar: 'المملكة القابضة' },
    district: { en: 'Olaya, Riyadh', ar: 'العليا، الرياض' },
    description: {
      en: 'Prestigious private office suite in the iconic Kingdom Tower. Includes a private reception area, executive desk, meeting corner, and city views.',
      ar: 'جناح مكتبي فاخر في برج المملكة الشهير. يشمل منطقة استقبال خاصة ومكتب تنفيذي وركن اجتماعات وإطلالات على المدينة.'
    },
    price: 800,
    priceUnit: 'day',
    capacity: 6,
    rating: 4.9,
    reviewCount: 34,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'receptionist', 'prayer'],
    icon: 'fa-crown',
    featured: true
  },
  {
    id: 7,
    type: 'training',
    title: { en: 'Training Center - Sulaimaniya', ar: 'مركز تدريب - السليمانية' },
    company: { en: 'SABIC Academy', ar: 'أكاديمية سابك' },
    district: { en: 'Sulaimaniya, Riyadh', ar: 'السليمانية، الرياض' },
    description: {
      en: 'Professional training facility with classroom-style seating, individual workstations, and breakout rooms. Includes instructor podium and recording equipment.',
      ar: 'مرفق تدريب احترافي بمقاعد فصلية ومحطات عمل فردية وغرف استراحة. يشمل منصة المدرب ومعدات التسجيل.'
    },
    price: 200,
    priceUnit: 'hour',
    capacity: 40,
    rating: 4.7,
    reviewCount: 55,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'whiteboard', 'catering', 'prayer'],
    icon: 'fa-chalkboard-teacher',
    featured: false
  },
  {
    id: 8,
    type: 'coworking',
    title: { en: 'Startup Desk Space - Garage', ar: 'مساحة مكتبية للشركات الناشئة' },
    company: { en: 'The Garage Co-Working', ar: 'ذا جراج للعمل المشترك' },
    district: { en: 'KAFD, Riyadh', ar: 'كافد، الرياض' },
    description: {
      en: 'Vibrant co-working space designed for startups and entrepreneurs. Flexible hot desks, private phone booths, and networking events included.',
      ar: 'مساحة عمل مشتركة نابضة بالحياة مصممة للشركات الناشئة ورواد الأعمال. مكاتب مرنة وغرف هاتف خاصة وفعاليات تواصل.'
    },
    price: 50,
    priceUnit: 'hour',
    capacity: 20,
    rating: 4.8,
    reviewCount: 120,
    amenities: ['wifi', 'coffee', 'parking', 'prayer'],
    icon: 'fa-rocket',
    featured: false
  },
  {
    id: 9,
    type: 'meeting',
    title: { en: 'Glass Meeting Pod - Panorama Mall Tower', ar: 'غرفة اجتماعات زجاجية - برج بانوراما' },
    company: { en: 'Riyad Bank', ar: 'بنك الرياض' },
    district: { en: 'Al Rabwa, Riyadh', ar: 'الربوة، الرياض' },
    description: {
      en: 'Modern glass meeting pod with complete privacy and noise isolation. Ideal for quick client meetings and video calls. Beautiful views of King Fahd Road.',
      ar: 'غرفة اجتماعات زجاجية حديثة مع خصوصية كاملة وعزل صوتي. مثالية لاجتماعات العملاء السريعة ومكالمات الفيديو.'
    },
    price: 150,
    priceUnit: 'hour',
    capacity: 6,
    rating: 4.5,
    reviewCount: 38,
    amenities: ['wifi', 'av', 'coffee'],
    icon: 'fa-glass-martini-alt',
    featured: false
  },
  {
    id: 10,
    type: 'studio',
    title: { en: 'Content Studio - MBC Group', ar: 'استوديو محتوى - مجموعة MBC' },
    company: { en: 'MBC Group', ar: 'مجموعة إم بي سي' },
    district: { en: 'Al Malqa, Riyadh', ar: 'الملقا، الرياض' },
    description: {
      en: 'Professional podcast and content creation studio with soundproofing, professional lighting, and streaming equipment. Perfect for corporate media production.',
      ar: 'استوديو بودكاست وإنشاء محتوى احترافي مع عزل صوتي وإضاءة احترافية ومعدات بث. مثالي للإنتاج الإعلامي المؤسسي.'
    },
    price: 500,
    priceUnit: 'hour',
    capacity: 8,
    rating: 4.9,
    reviewCount: 22,
    amenities: ['wifi', 'av', 'parking', 'coffee'],
    icon: 'fa-microphone',
    featured: false
  },
  {
    id: 11,
    type: 'office',
    title: { en: 'Corner Office - Al Faisaliah Tower', ar: 'مكتب زاوية - برج الفيصلية' },
    company: { en: 'Al Faisaliah Group', ar: 'مجموعة الفيصلية' },
    district: { en: 'Olaya, Riyadh', ar: 'العليا، الرياض' },
    description: {
      en: 'Luxurious corner office with floor-to-ceiling windows in the iconic Al Faisaliah Tower. Fully furnished with premium amenities and stunning 180-degree views.',
      ar: 'مكتب زاوية فاخر مع نوافذ من الأرض إلى السقف في برج الفيصلية الشهير. مفروش بالكامل مع مرافق متميزة وإطلالات ١٨٠ درجة.'
    },
    price: 1200,
    priceUnit: 'day',
    capacity: 4,
    rating: 5.0,
    reviewCount: 19,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'receptionist', 'prayer'],
    icon: 'fa-gem',
    featured: true
  },
  {
    id: 12,
    type: 'floor',
    title: { en: 'Tech Floor - Digital City Complex', ar: 'طابق تقني - مجمع المدينة الرقمية' },
    company: { en: 'Saudi Telecom', ar: 'الاتصالات السعودية' },
    district: { en: 'Al Malqa, Riyadh', ar: 'الملقا، الرياض' },
    description: {
      en: 'Purpose-built tech floor with server room access, high-speed fiber, and pre-wired workstations. Designed for tech companies needing immediate infrastructure.',
      ar: 'طابق تقني مخصص مع وصول لغرفة الخوادم وألياف ضوئية عالية السرعة ومحطات عمل مُعدة مسبقاً. مصمم للشركات التقنية.'
    },
    price: 35000,
    priceUnit: 'month',
    capacity: 60,
    rating: 4.8,
    reviewCount: 8,
    amenities: ['wifi', 'av', 'parking', 'coffee', 'catering', 'whiteboard', 'receptionist', 'prayer'],
    icon: 'fa-server',
    featured: false
  }
];

// ==================== TESTIMONIALS ====================
const testimonials = [
  {
    name: { en: 'Ahmed Al-Saud', ar: 'أحمد آل سعود' },
    role: { en: 'CEO, TechVenture SA', ar: 'الرئيس التنفيذي، تك فنتشر' },
    text: {
      en: 'Makani saved us from signing a 2-year lease. We found a perfect floor in KAFD for our growing team of 30. The booking process was seamless.',
      ar: 'مكاني أنقذنا من توقيع عقد إيجار لمدة سنتين. وجدنا طابقاً مثالياً في كافد لفريقنا المتنامي. عملية الحجز كانت سلسة.'
    },
    initials: 'AS',
    rating: 5
  },
  {
    name: { en: 'Sara Al-Rashid', ar: 'سارة الراشد' },
    role: { en: 'COO, Nana Express', ar: 'مديرة العمليات، نعناع إكسبريس' },
    text: {
      en: 'We use Makani weekly for board meetings. The quality of spaces and the instant booking feature make it our go-to platform for professional meetings.',
      ar: 'نستخدم مكاني أسبوعياً لاجتماعات مجلس الإدارة. جودة المساحات وميزة الحجز الفوري تجعله منصتنا المفضلة.'
    },
    initials: 'SR',
    rating: 5
  },
  {
    name: { en: 'Khalid Al-Otaibi', ar: 'خالد العتيبي' },
    role: { en: 'Founder, CloudSoft', ar: 'مؤسس، كلاود سوفت' },
    text: {
      en: 'As a startup founder, Makani gives us the flexibility to scale our workspace as we grow. We started with 3 desks and now rent an entire section.',
      ar: 'كمؤسس شركة ناشئة، مكاني يمنحنا المرونة لتوسيع مساحة عملنا مع نمونا. بدأنا بـ ٣ مكاتب والآن نستأجر قسماً كاملاً.'
    },
    initials: 'KO',
    rating: 5
  }
];

// ==================== TEAM DATA ====================
const teamMembers = [
  { name: { en: 'Faisal Al-Harbi', ar: 'فيصل الحربي' }, role: { en: 'CEO & Co-Founder', ar: 'الرئيس التنفيذي والمؤسس المشارك' }, initials: 'FH' },
  { name: { en: 'Noura Al-Dosari', ar: 'نورة الدوسري' }, role: { en: 'CTO & Co-Founder', ar: 'المدير التقني والمؤسس المشارك' }, initials: 'ND' },
  { name: { en: 'Omar Al-Zahrani', ar: 'عمر الزهراني' }, role: { en: 'Head of Operations', ar: 'رئيس العمليات' }, initials: 'OZ' },
  { name: { en: 'Lama Al-Shehri', ar: 'لمى الشهري' }, role: { en: 'Head of Growth', ar: 'رئيسة النمو' }, initials: 'LS' }
];

// ==================== AMENITY ICONS ====================
const amenityIcons = {
  wifi: 'fa-wifi',
  av: 'fa-tv',
  parking: 'fa-car',
  coffee: 'fa-mug-hot',
  catering: 'fa-utensils',
  whiteboard: 'fa-chalkboard',
  receptionist: 'fa-concierge-bell',
  prayer: 'fa-mosque'
};
