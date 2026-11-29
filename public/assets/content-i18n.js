/**
 * UMMAH WATCH — Complete 4-Language Content Translation Engine (EN, Roman Urdu, Urdu, Arabic)
 * Translates ALL 70 country names, regions, categories, 14 crises, 29 synergy providers,
 * country profile fields, and Support & Contribute form options so 100% of every page converts cleanly.
 */

(function () {
  const COUNTRY_NAMES = {
    PSE: { 'roman-urdu': 'Falasteen (Palestine)', ur: 'فلسطین', ar: 'فلسطين' },
    SDN: { 'roman-urdu': 'Sudan', ur: 'سوڈان', ar: 'السودان' },
    YEM: { 'roman-urdu': 'Yemen', ur: 'یمن', ar: 'اليمن' },
    AFG: { 'roman-urdu': 'Afghanistan', ur: 'افغانستان', ar: 'أفغانستان' },
    SYR: { 'roman-urdu': 'Shaam (Syria)', ur: 'شام', ar: 'سوريا' },
    MMR: { 'roman-urdu': 'Myanmar (Rohingya)', ur: 'میانمار (روہنگیا)', ar: 'ميانمار (الروهينغا)' },
    SOM: { 'roman-urdu': 'Somalia', ur: 'صومالیہ', ar: 'الصومال' },
    LBN: { 'roman-urdu': 'Lubnan (Lebanon)', ur: 'لبنان', ar: 'لبنان' },
    NGA: { 'roman-urdu': 'Nigeria', ur: 'نائجیریا', ar: 'نيجيريا' },
    TCD: { 'roman-urdu': 'Chad', ur: 'چاڈ', ar: 'تشاد' },
    MLI: { 'roman-urdu': 'Mali', ur: 'مالی', ar: 'مالي' },
    CHN: { 'roman-urdu': 'Cheen (Xinjiang)', ur: 'چین (سنکیانگ)', ar: 'الصين (شينجيانغ)' },
    PAK: { 'roman-urdu': 'Pakistan', ur: 'پاکستان', ar: 'باكستان' },
    BGD: { 'roman-urdu': 'Bangladesh', ur: 'بنگلہ دیش', ar: 'بنغلاديش' },
    IND: { 'roman-urdu': 'Bharat / India', ur: 'بھارت / کشمیر', ar: 'الهند / كشمير' },
    IRQ: { 'roman-urdu': 'Iraq', ur: 'عراق', ar: 'العراق' },
    LBY: { 'roman-urdu': 'Libya', ur: 'لیبیا', ar: 'ليبيا' },
    BFA: { 'roman-urdu': 'Burkina Faso', ur: 'برکینا فاسو', ar: 'بوركينا فاسو' },
    NER: { 'roman-urdu': 'Niger', ur: 'نائجر', ar: 'النيجر' },
    EGY: { 'roman-urdu': 'Misr (Egypt)', ur: 'مصر', ar: 'مصر' },
    IRN: { 'roman-urdu': 'Iran', ur: 'ایران', ar: 'إيران' },
    MOZ: { 'roman-urdu': 'Mozambique', ur: 'موزمبیق', ar: 'موزمبيق' },
    CMR: { 'roman-urdu': 'Cameroon', ur: 'کیمرون', ar: 'الكاميرون' },
    TUN: { 'roman-urdu': 'Tunisia', ur: 'تیونس', ar: 'تونس' },
    ETH: { 'roman-urdu': 'Ethiopia (Habsha)', ur: 'ایتھوپیا', ar: 'إثيوبيا' },
    IDN: { 'roman-urdu': 'Indonesia', ur: 'انڈونیشیا', ar: 'إندونيسيا' },
    TUR: { 'roman-urdu': 'Türkiye', ur: 'ترکیہ', ar: 'تركيا' },
    SAU: { 'roman-urdu': 'Saudi Arab', ur: 'سعودی عرب', ar: 'السعودية' },
    ARE: { 'roman-urdu': 'UAE (Emirates)', ur: 'متحدہ عرب امارات', ar: 'الإمارات العربية المتحدة' },
    MYS: { 'roman-urdu': 'Malaysia', ur: 'ملائیشیا', ar: 'ماليزيا' },
    QAT: { 'roman-urdu': 'Qatar', ur: 'قطر', ar: 'قطر' },
    KAZ: { 'roman-urdu': 'Kazakhstan', ur: 'قازقستان', ar: 'كازاخستان' },
    DZA: { 'roman-urdu': 'Algeria (Jazair)', ur: 'الجزائر', ar: 'الجزائر' },
    MAR: { 'roman-urdu': 'Morocco (Marakash)', ur: 'مراکش', ar: 'المغرب' },
    KWT: { 'roman-urdu': 'Kuwait', ur: 'کویت', ar: 'الكويت' },
    OMN: { 'roman-urdu': 'Oman', ur: 'عمان', ar: 'عُمان' },
    UZB: { 'roman-urdu': 'Uzbekistan', ur: 'ازبکستان', ar: 'أوزبكستان' },
    AZE: { 'roman-urdu': 'Azerbaijan', ur: 'آذربائیجان', ar: 'أذربيجان' },
    JOR: { 'roman-urdu': 'Jordan (Urdun)', ur: 'اردن', ar: 'الأردن' },
    BHR: { 'roman-urdu': 'Bahrain', ur: 'بحرین', ar: 'البحرين' },
    TKM: { 'roman-urdu': 'Turkmenistan', ur: 'ترکمانستان', ar: 'تركمانستان' },
    SEN: { 'roman-urdu': 'Senegal', ur: 'سینیگال', ar: 'السنغال' },
    ALB: { 'roman-urdu': 'Albania', ur: 'البانیہ', ar: 'ألبانيا' },
    KGZ: { 'roman-urdu': 'Kyrgyzstan', ur: 'کرغزستان', ar: 'قيرغيزستان' },
    TJK: { 'roman-urdu': 'Tajikistan', ur: 'تاجکستان', ar: 'طاجيكستان' },
    BRN: { 'roman-urdu': 'Brunei', ur: 'برونائی', ar: 'بروناي' },
    MRT: { 'roman-urdu': 'Mauritania', ur: 'موریطانیہ', ar: 'موريتانيا' },
    GIN: { 'roman-urdu': 'Guinea', ur: 'گنی', ar: 'غينيا' },
    CIV: { 'roman-urdu': 'Ivory Coast', ur: 'آئیوری کوسٹ', ar: 'ساحل العاج' },
    UGA: { 'roman-urdu': 'Uganda', ur: 'یوگنڈا', ar: 'أوغندا' },
    GAB: { 'roman-urdu': 'Gabon', ur: 'گیبون', ar: 'الغابون' },
    BEN: { 'roman-urdu': 'Benin', ur: 'بینن', ar: 'بنين' },
    SLE: { 'roman-urdu': 'Sierra Leone', ur: 'سیرالیون', ar: 'سيراليون' },
    TGO: { 'roman-urdu': 'Togo', ur: 'ٹوگو', ar: 'توغو' },
    GMB: { 'roman-urdu': 'Gambia', ur: 'گیمبیا', ar: 'غامبيا' },
    GNB: { 'roman-urdu': 'Guinea-Bissau', ur: 'گنی بساؤ', ar: 'غينيا بيساو' },
    DJI: { 'roman-urdu': 'Djibouti', ur: 'جبوتی', ar: 'جيبوتي' },
    GUY: { 'roman-urdu': 'Guyana', ur: 'گیانا', ar: 'غيانا' },
    SUR: { 'roman-urdu': 'Suriname', ur: 'سورینام', ar: 'سورينام' },
    MDV: { 'roman-urdu': 'Maldives', ur: 'مالدیپ', ar: 'المالديف' },
    COM: { 'roman-urdu': 'Comoros', ur: 'کوموروس', ar: 'جزر القمر' },
    RUS: { 'roman-urdu': 'Roos (Russia)', ur: 'روس', ar: 'روسيا' },
    TZA: { 'roman-urdu': 'Tanzania', ur: 'تنزانیہ', ar: 'تنزانيا' },
    FRA: { 'roman-urdu': 'France', ur: 'فرانس', ar: 'فرنسا' },
    DEU: { 'roman-urdu': 'Germany', ur: 'جرمنی', ar: 'ألمانيا' },
    GBR: { 'roman-urdu': 'Bartaniya (UK)', ur: 'برطانیہ', ar: 'المملكة المتحدة' },
    USA: { 'roman-urdu': 'Amreeka (USA)', ur: 'امریکہ', ar: 'الولايات المتحدة' },
    CAN: { 'roman-urdu': 'Canada', ur: 'کینیڈا', ar: 'كندا' },
    AUS: { 'roman-urdu': 'Australia', ur: 'آسٹریلیا', ar: 'أستراليا' },
    BIH: { 'roman-urdu': 'Bosnia', ur: 'بوسنیا', ar: 'البوسنة والهرسك' }
  };

  const REGIONS = {
    'Middle East': { 'roman-urdu': 'Mashriq-e-Wusta', ur: 'مشرقِ وسطیٰ', ar: 'الشرق الأوسط' },
    'North & East Africa': { 'roman-urdu': 'Shumali o Mashriqi Africa', ur: 'شمالی و مشرقی افریقہ', ar: 'شمال وشرق أفريقيا' },
    'South / Central Asia': { 'roman-urdu': 'Junoobi / Wasti Asia', ur: 'جنوبی و وسطی ایشیا', ar: 'جنوب ووسط آسيا' },
    'Southeast Asia': { 'roman-urdu': 'Junoob Mashriqi Asia', ur: 'جنوب مشرقی ایشیا', ar: 'جنوب شرق آسيا' },
    'East Africa': { 'roman-urdu': 'Mashriqi Africa', ur: 'مشرقی افریقہ', ar: 'شرق أفريقيا' },
    'West Africa': { 'roman-urdu': 'Maghribi Africa', ur: 'مغربی افریقہ', ar: 'غرب أفريقيا' },
    'Central Africa': { 'roman-urdu': 'Wasti Africa', ur: 'وسطی افریقہ', ar: 'وسط أفريقيا' },
    'West & Central Africa': { 'roman-urdu': 'Maghribi o Wasti Africa', ur: 'مغربی و وسطی افریقہ', ar: 'غرب ووسط أفريقيا' },
    'East Asia': { 'roman-urdu': 'Mashriqi Asia', ur: 'مشرقی ایشیا', ar: 'شرق آسيا' },
    'South Asia': { 'roman-urdu': 'Junoobi Asia', ur: 'جنوبی ایشیا', ar: 'جنوب آسيا' },
    'North Africa': { 'roman-urdu': 'Shumali Africa', ur: 'شمالی افریقہ', ar: 'شمال أفريقيا' },
    'Western Asia / Europe': { 'roman-urdu': 'Maghribi Asia / Europe', ur: 'مغربی ایشیا / یورپ', ar: 'غرب آسيا / أوروبا' },
    'Central Asia': { 'roman-urdu': 'Wasti Asia', ur: 'وسطی ایشیا', ar: 'آسيا الوسطى' },
    'Caucasus': { 'roman-urdu': 'Caucasus', ur: 'قفقاز', ar: 'القوقاز' },
    'Europe': { 'roman-urdu': 'Europe', ur: 'یورپ', ar: 'أوروبا' },
    'Western Europe': { 'roman-urdu': 'Maghribi Europe', ur: 'مغربی یورپ', ar: 'أوروبا الغربية' },
    'Northern Europe': { 'roman-urdu': 'Shumali Europe', ur: 'شمالی یورپ', ar: 'أوروبا الشمالية' },
    'North America': { 'roman-urdu': 'Shumali Amreeka', ur: 'شمالی امریکہ', ar: 'أمريكا الشمالية' },
    'South America': { 'roman-urdu': 'Junoobi Amreeka', ur: 'جنوبی امریکہ', ar: 'أمريكا الجنوبية' },
    'Eurasia': { 'roman-urdu': 'Eurasia', ur: 'یوریشیا', ar: 'أوراسيا' },
    'Oceania': { 'roman-urdu': 'Oceania', ur: 'اوشیانا', ar: 'أوقيانوسيا' }
  };

  const CATEGORIES = {
    'Armed Conflict': { 'roman-urdu': 'Jang / Conflict', ur: 'مسلح تصادم', ar: 'نزاع مسلح' },
    'Displacement': { 'roman-urdu': 'Beghar / Hijrat', ur: 'نقل مکانی', ar: 'نزوح ولجوء' },
    'Humanitarian': { 'roman-urdu': 'Insani Imdad', ur: 'انسانی امداد', ar: 'إنساني' },
    'Minority Rights': { 'roman-urdu': 'Minority Huqooq', ur: 'اقلیتی حقوق', ar: 'حقوق الأقليات' },
    'Food & Climate': { 'roman-urdu': 'Khana aur Mausam', ur: 'خوراک و موسمیات', ar: 'غذاء ومناخ' },
    'Geopolitics': { 'roman-urdu': 'Alami Siyasat', ur: 'عالمی سیاست', ar: 'جيوسياسة' },
    'Economy & Trade': { 'roman-urdu': 'Maeeshat aur Tijarat', ur: 'معیشت و تجارت', ar: 'اقتصاد وتجارة' },
    'Science & Tech': { 'roman-urdu': 'Science aur Tech', ur: 'سائنس و ٹیکنالوجی', ar: 'علوم وتقنية' },
    'Climate & Energy': { 'roman-urdu': 'Mausam aur Energy', ur: 'موسمیات و توانائی', ar: 'مناخ وطاقة' }
  };

  const CRISES_I18N = {
    PSE: {
      'roman-urdu': {
        title: 'Gaza Mein Shadeed Insani Bohran aur Aabadi Ki Beghari',
        shortDesc: 'Shehri imarton aur hospitals ki wasee tabahi, ghizai qillat, saaf pani ki kami aur Gaza ke 90% afraad ki beghari, saath West Bank mein sakht pabandiyan.',
        deepBrief: 'UN OCHA aur WHO ke mutabiq Gaza mein saaf pani, surgical dawaiyon aur panah ki shadeed qillat hai, jabke ICJ aur ICC mein qanooni karwai jari hai.',
        confirmedFacts: '19 lakh se zyada afraad baar baar beghar huay; aksar hospitals mukammal ya juzwi band hain (UN OCHA / WHO).',
        disputedOrUncertain: 'Jang aur rasai ki rukawaton ki wajah se mukammal jaani nuqsan aur bahali ke aadaad ki tasdeeq jari hai.'
      },
      ur: {
        title: 'غزہ میں شدید انسانی بحران اور آبادی کی جبری بے دخلی',
        shortDesc: 'شہری ڈھانچے اور اسپتالوں کی وسیع تباہی، شدید غذائی قلت، صاف پانی کی کمی اور غزہ کی ۹۰ فیصد آبادی کی نقل مکانی، ساتھ مغربی کنارے میں سخت پابندیاں۔',
        deepBrief: 'اقوامِ متحدہ اور ڈبلیو ایچ او کے مطابق غزہ میں پانی، ادویات اور پناہ گاہوں کی شدید کمی ہے جبکہ عالمی عدالتوں (ICJ/ICC) میں مقدمات جاری ہیں۔',
        confirmedFacts: '۱۹ لاکھ سے زائد افراد متعدد بار بے گھر ہوئے؛ بیشتر اسپتال غیر فعال یا شدید متاثر ہیں (UN OCHA / WHO)۔',
        disputedOrUncertain: 'جنگ اور رسائی کی پابندیوں کے باعث مکمل جانی و مالی نقصانات کی آزادانہ تصدیق جاری ہے۔'
      },
      ar: {
        title: 'أزمة إنسانية حادة ونزوح جماعي في غزة والضفة الغربية',
        shortDesc: 'دمار واسع للبنية التحتية المدنية والمستشفيات، وانعدام حاد للأمن الغذائي، ونزوح نحو 90% من سكان غزة مع قيود مشددة في الضفة.',
        deepBrief: 'تؤكد تقارير الأمم المتحدة ومنظمة الصحة العالمية نقصاً حاداً في المياه النظيفة والإمدادات الجراحية والمأوى مع تواصل الإجراءات في محكمتي العدل والجنائية الدوليتين.',
        confirmedFacts: 'أكثر من 1.9 مليون نازح داخلياً وتعطل معظم المرافق الصحية كلياً أو جزئياً (UN OCHA / WHO).',
        disputedOrUncertain: 'تبقى الحصيلة الدقيقة للضحايا وتكاليف الإعمار خاضعة لقيود الوصول الميداني.'
      }
    },
    SDN: {
      'roman-urdu': {
        title: 'Duniya Ka Sab Se Bara Beghari Bohran aur Qahat Ka Khatra',
        shortDesc: 'Jari jang ne 1.14 crore se zyada logon ko beghar kar diya hai aur Darfur o Kordofan mein qahat aur hospitals ki tabahi ka khatra hai.',
        deepBrief: 'UNHCR aur WFP Sudan ko duniya ke sab se bade insani bohran mein shumar karte hain jahan ziraat, schools aur hospitals mutasir hain.',
        confirmedFacts: '2.48 crore afraad ko insani imdad ki zaroorat aur 1.14 crore se zyada beghar (UNHCR / UN OCHA).',
        disputedOrUncertain: 'Communications band hone ki wajah se door-daraz Darfur ilaqon ke mukammal aadaad samne nahi aa sake.'
      },
      ur: {
        title: 'دنیا کا سب سے بڑا داخلی نقل مکانی کا بحران اور قحط کا خطرہ',
        shortDesc: 'جاری مسلح تصادم نے ۱.۱۴ کروڑ سے زائد افراد کو بے گھر کر دیا ہے جبکہ دارفور اور کردفان میں شدید قحط اور اسپتالوں کی بندش کا سامنا ہے۔',
        deepBrief: 'یو این ایچ سی آر اور ڈبلیو ایف پی سوڈان کو دنیا کے بڑے انسانی بحرانوں میں شمار کرتے ہیں جہاں زراعت، تعلیم اور صحت کا نظام درہم برہم ہے۔',
        confirmedFacts: '۲.۴۸ کروڑ افراد انسانی امداد کے محتاج اور ۱.۱۴ کروڑ سے زائد بے گھر (UNHCR / UN OCHA)۔',
        disputedOrUncertain: 'مواصلاتی نظام معطل ہونے کے باعث دور دراز علاقوں میں مکمل نقصانات کی تصدیق دشوار ہے۔'
      },
      ar: {
        title: 'أكبر أزمة نزوح داخلي في العالم وخطر المجاعة الحادة',
        shortDesc: 'أدى النزاع المسلح إلى نزوح أكثر من 11.4 مليون شخص داخل السودان وعبر الحدود، مع تحذيرات مجاعة حادة في دارفور وكردفان.',
        deepBrief: 'تصنف الأمم المتحدة السودان ضمن أكبر الطوارئ الإنسانية عالمياً مع تعطل الزراعة والمدارس والمستشفيات.',
        confirmedFacts: 'نحو 24.8 مليون شخص بحاجة لمساعدات إنسانية وأكثر من 11.4 مليون نازح (UNHCR / UN OCHA).',
        disputedOrUncertain: 'انقطاع الاتصالات في دارفور والجزيرة يحد من التوثيق الكامل للخسائر.'
      }
    },
    YEM: {
      'roman-urdu': {
        title: 'Taweel Qahat, Maeeshat Ki Tabahi aur Imdad Ki Kami',
        shortDesc: '10 saal ki jang aur maeeshi bohran ne aadhe se zyada mulk ko khane aur saaf pani ki imdad ka mohtaj bana diya hai.',
        deepBrief: 'Bachon mein ghizai qillat, haiyza aur global aid ki kami Yemen ko ab bhi critical emergency mein rakhe huay hai.',
        confirmedFacts: 'Taqreeban 1.82 crore afraad ko imdad zaroori aur 45 lakh androoni beghar hain (UN OCHA).',
        disputedOrUncertain: 'Behr-e-Ahmar (Red Sea) kashidagi bandargahon aur khane ki qeemton par tezi se asar dalti hai.'
      },
      ur: {
        title: 'طویل غذائی بحران، معاشی زوال اور امدادی فنڈنگ کی کمی',
        shortDesc: 'دس سالہ جنگ اور کرنسی کے بحران نے نصف سے زائد آبادی کو خوراک اور صاف پانی کی انسانی امداد کا محتاج بنا دیا ہے۔',
        deepBrief: 'بچوں میں شدید غذائی قلت، وبائی امراض اور امدادی فنڈنگ میں کمی کے باعث یمن بدستور ہنگامی حالت میں ہے۔',
        confirmedFacts: 'تقریباً ۱.۸۲ کروڑ افراد انسانی امداد کے محتاج اور ۴۵ لاکھ اندرونی بے گھر ہیں (UN OCHA)۔',
        disputedOrUncertain: 'بحیرہ احمر کی کشیدگی درآمدات اور خوراک کی قیمتوں پر مسلسل اثر انداز ہو رہی ہے۔'
      },
      ar: {
        title: 'انعدام أمن غذائي ممتد وانهيار اقتصادي ونقص التمويل',
        shortDesc: 'ترك عقد من النزاع والتدهور الاقتصادي أكثر من نصف السكان معتمدين على الإغاثة الغذائية والمياه النظيفة.',
        deepBrief: 'يبقي سوء تغذية الأطفال وتفشي الأوبئة ونقص التمويل اليمن في حالة طوارئ حرجة.',
        confirmedFacts: 'نحو 18.2 مليون محتاج للمساعدة و4.5 مليون نازح داخلياً (UN OCHA).',
        disputedOrUncertain: 'تؤثر التوترات البحرية في البحر الأحمر بشكل متسارع على الواردات والأسعار.'
      }
    },
    AFG: {
      'roman-urdu': {
        title: 'Shadeed Ghurbat, Larkiyon Ki Taleem Par Pabandi aur Mausami Aafaat',
        shortDesc: 'Maeeshi tanhai, khushk-sali, sailab aur larkiyon ke secondary/university schools par pabandi croreon afraad ko mutasir kar rahi hai.',
        deepBrief: 'UN OCHA aur UNESCO ke mutabiq ghizai qillat, zacha-bacha sehat aur taleemi nuqsan mulk ke mustaqbil ke liye bara khatra hain.',
        confirmedFacts: 'Taqreeban 2.37 crore afraad ko insani imdad darkaar aur lakhon bachiyan taleem se mehroom hain (UN OCHA / UNESCO).',
        disputedOrUncertain: 'Tamam subon mein ghurbat aur ghair-rasmi rozgar ka yaksan survey dushwar hai.'
      },
      ur: {
        title: 'شدید غربت، لڑکیوں کی تعلیم پر پابندی اور موسمیاتی آفات',
        shortDesc: 'معاشی تنہائی، خشک سالی، سیلاب، مہاجرین کی واپسی اور لڑکیوں کی ثانوی و جامعاتی تعلیم پر پابندیاں کروڑوں افراد کو متاثر کر رہی ہیں۔',
        deepBrief: 'اقوامِ متحدہ اور یونیسکو کے مطابق غذائی قلت اور طویل تعلیمی پابندیاں انسانی سرمائے کو شدید نقصان پہنچا رہی ہیں۔',
        confirmedFacts: 'تقریباً ۲.۳۷ کروڑ افراد انسانی امداد کے محتاج اور لاکھوں بچیاں اسکول و یونیورسٹی سے محروم ہیں (UN OCHA / UNESCO)۔',
        disputedOrUncertain: 'تمام صوبوں میں غربت اور روزگار کے یکساں اعداد و شمار کا حصول مشکل ہے۔'
      },
      ar: {
        title: 'فقر حاد وحظر تعليم الفتيات وصدمات مناخية متكررة',
        shortDesc: 'تؤثر العزلة الاقتصادية والجفاف والفيضانات وحظر التعليم الثانوي والجامعي للفتيات في عشرات الملايين.',
        deepBrief: 'تحذر الأمم المتحدة واليونسكو من انعدام الأمن الغذائي وتراجع الرعاية الصحية للأمهات وخسارة رأس المال البشري.',
        confirmedFacts: 'نحو 23.7 مليون بحاجة للمساعدة وملايين الأطفال خارج التعليم النظامي (UN OCHA / UNESCO).',
        disputedOrUncertain: 'تواجه المسوحات الاقتصادية على مستوى الأقاليم قيوداً ميدانية.'
      }
    },
    SYR: {
      'roman-urdu': {
        title: 'Croreon Beghar Afraad, Shehron Ki Bahali aur Shadeed Ghurbat',
        shortDesc: 'Taweel jang aur zalzale ne ghar, bijli aur hospitals tabah kar diye; 72 lakh androoni beghar aur 50 lakh+ padosi mulkon mein muhajir hain.',
        deepBrief: 'Siyasi tabdeeli ke bawajood tabah-shuda shehron ki bahali aur mehangai insani zaroorat ko buland rakhe huay hai.',
        confirmedFacts: 'Shaam ke andar 1.67 crore afraad ko imdad darkaar, 72 lakh IDPs aur 50 lakh+ muhajirin (UNHCR / UN OCHA).',
        disputedOrUncertain: 'Muhajirin ki mehfooz wapsi aur international sanctions mein narmi ki raftar tezi se badal rahi hai.'
      },
      ur: {
        title: 'کروڑوں بے گھر افراد، تعمیرِ نو اور شدید غربت',
        shortDesc: 'طویل جنگ اور زلزلے سے مکانات، بجلی اور اسپتال تباہ ہو چکے ہیں؛ ۷۲ لاکھ اندرونی بے گھر اور ۵۰ لاکھ سے زائد پڑوسی ممالک میں مقیم ہیں۔',
        deepBrief: 'سیاسی تبدیلی کے باوجود تباہ شدہ شہروں کی تعمیرِ نو اور معاشی بدحالی کے باعث انسانی ضروریات انتہائی زیادہ ہیں۔',
        confirmedFacts: 'شام کے اندر ۱.۶۷ کروڑ افراد امداد کے محتاج، ۷۲ لاکھ بے گھر اور ۵۰ لاکھ سے زائد مہاجرین (UNHCR / UN OCHA)۔',
        disputedOrUncertain: 'مہاجرین کی محفوظ واپسی اور پابندیوں میں نرمی کا عمل تاحال غیر یقینی ہے۔'
      },
      ar: {
        title: 'نزوح الملايين وتحديات إعادة الإعمار والفقر الحاد',
        shortDesc: 'دمرت الحرب والزلزال المساكن والكهرباء والمستشفيات، مع بقاء الملايين نازحين داخلياً ولاجئين في دول الجوار.',
        deepBrief: 'رغم التحول السياسي لا تزال الحاجة ملحة لإعادة الإعمار وتوفير الخدمات الأساسية.',
        confirmedFacts: 'نحو 16.7 مليون محتاج داخل سوريا و7.2 مليون نازح وأكثر من 5 ملايين لاجئ (UNHCR / UN OCHA).',
        disputedOrUncertain: 'وتيرة العودة الآمنة للاجئين ورفع العقوبات لا تزال قيد التطور.'
      }
    },
    MMR: {
      'roman-urdu': {
        title: 'Rohingya Ki Be-Watani, Rakhine Jang aur Cox’s Bazar Camps',
        shortDesc: 'Rakhine mein taza ladaai baaqi Rohingya shehriyon ke liye khatra hai jabke taqreeban 10 lakh muhajir Bangladesh camps mein hain.',
        deepBrief: '1982 ke qanoon mein shehriyat se mehroomi aur camps mein funding kami ne Rohingya community ko dohare bohran mein daal rakha hai.',
        confirmedFacts: 'Bangladesh mein 9.7 lakh se zyada registered Rohingya muhajirin aur ICJ mein genocide case jari (UNHCR / ICJ).',
        disputedOrUncertain: 'Shumali Rakhine mein azaad insani nigrani par sakht pabandiyan hain.'
      },
      ur: {
        title: 'روہنگیا کی بے وطنی، راکھائن میں لڑائی اور کاکس بازار کیمپ',
        shortDesc: 'راکھائن میں تازہ لڑائی باقی ماندہ روہنگیا شہریوں کے لیے خطرہ ہے جبکہ تقریباً ۱۰ لاکھ مہاجرین بنگلہ دیش کے کیمپوں میں مقیم ہیں۔',
        deepBrief: 'شہریت سے محرومی اور کیمپوں میں فنڈنگ کی کمی نے روہنگیا برادری کو دوہرے انسانی بحران سے دوچار کر رکھا ہے۔',
        confirmedFacts: 'بنگلہ دیش میں ۹.۷ لاکھ سے زائد رجسٹرڈ روہنگیا مہاجرین اور عالمی عدالت میں مقدمہ جاری (UNHCR / ICJ)۔',
        disputedOrUncertain: 'شمالی راکھائن میں آزادانہ انسانی نگرانی پر سخت پابندیاں عائد ہیں۔'
      },
      ar: {
        title: 'انعدام جنسية الروهينغا وقتال راخين وأزمة مخيمات كوكس بازار',
        shortDesc: 'يهدد القتال المتجدد في راخين المدنيين الروهينغا بينما يعيش نحو مليون لاجئ في مخيمات مكتظة ببنغلاديش.',
        deepBrief: 'حرمانهم من الجنسية ونقص التمويل الدولي يفاقمان هشاشة المجتمع الروهينغي.',
        confirmedFacts: 'أكثر من 970 ألف لاجئ روهينغي مسجل في بنغلاديش وقضية جارية أمام محكمة العدل الدولية (UNHCR / ICJ).',
        disputedOrUncertain: 'تفرض قيود صارمة على الوصول الإنساني المستقل داخل شمال راخين.'
      }
    },
    SOM: {
      'roman-urdu': {
        title: 'Bar-Bar Qahat o Sailab, Ghizai Qillat aur Beghari',
        shortDesc: 'Khushk-sali ke baad shadeed sailab aur security masail ne lakhon dihati khandanon ko beghar kar diya hai.',
        deepBrief: 'Alami idaray aarzi imdad ke saath pani aur ziraat ke mustahkam infrastructure par zor de rahe hain.',
        confirmedFacts: 'Taqreeban 69 lakh afraad ko imdad darkaar aur 38 lakh androoni beghar hain (UN OCHA / UNHCR).',
        disputedOrUncertain: 'Door-daraz dihati ilaqon mein security rukawaton ki wajah se nutrition survey mushkil hai.'
      },
      ur: {
        title: 'بار بار خشک سالی و سیلاب، غذائی قلت اور نقل مکانی',
        shortDesc: 'مسلسل خشک سالی کے بعد شدید سیلاب اور بدامنی نے لاکھوں دیہی خاندانوں کو بے گھر کر دیا ہے۔',
        deepBrief: 'عالمی ادارے ہنگامی خوراک کے ساتھ پائیدار آبی اور زرعی ڈھانچے کی تعمیر پر زور دے رہے ہیں۔',
        confirmedFacts: 'تقریباً ۶۹ لاکھ افراد انسانی امداد کے محتاج اور ۳۸ لاکھ اندرونی بے گھر ہیں (UN OCHA / UNHCR)۔',
        disputedOrUncertain: 'دور دراز دیہی علاقوں میں سیکیورٹی رکاوٹوں کے باعث مکمل سروے محدود ہیں۔'
      },
      ar: {
        title: 'تقلبات مناخية حادة وانعدام أمن غذائي ونزوح داخلي',
        shortDesc: 'تسبب الجفاف المتكرر والفيضانات وانعدام الأمن في نزوح الملايين وتضرر سبل العيش الريفية.',
        deepBrief: 'تؤكد الوكالات الدولية ضرورة الانتقال من الإغاثة الطارئة إلى بنية مائية وزراعية مستدامة.',
        confirmedFacts: 'نحو 6.9 مليون محتاج و3.8 مليون نازح داخلياً (UN OCHA / UNHCR).',
        disputedOrUncertain: 'تحد الأوضاع الأمنية الريفية من الوصول الميداني الكامل.'
      }
    },
    LBN: {
      'roman-urdu': {
        title: 'Jangi Nuqsan, Banking Bohran aur Bahali Ka Dabao',
        shortDesc: 'Junoobi ilaqon aur Beirut mein jangi tabahi ne pehle se jari maali bohran aur muhajirin ki mezbani ka bojh barha diya hai.',
        deepBrief: 'World Bank aur UN OCHA ke mutabiq ghar, bijli aur ziraat ki bahali ke liye mustaqil madad darkaar hai.',
        confirmedFacts: '12 lakh se zyada afraad beghari ki lehron se mutasir huay (UN OCHA / World Bank).',
        disputedOrUncertain: 'Sarhadi shehron ki bahali ki mukammal laagat ka takhmeena jari hai.'
      },
      ur: {
        title: 'جنگی نقصانات، بینکنگ بحران اور بحالی کا دباؤ',
        shortDesc: 'جنوبی علاقوں اور بیروت کے مضافات میں جنگی تباہی نے معاشی بحران اور مہاجرین کی میزبانی کا دباؤ مزید بڑھا دیا ہے۔',
        deepBrief: 'ورلڈ بینک اور اقوامِ متحدہ کے مطابق مکانات، بجلی اور زراعت کی بحالی کے لیے طویل مدتی مدد درکار ہے۔',
        confirmedFacts: '۱۲ لاکھ سے زائد افراد نقل مکانی سے متاثر ہوئے (UN OCHA / World Bank)۔',
        disputedOrUncertain: 'سرحدی علاقوں کی تعمیرِ نو کی حتمی لاگت کا تخمینہ جاری ہے۔'
      },
      ar: {
        title: 'نزوح النزاع والانهيار المصرفي وضغوط التعافي',
        shortDesc: 'فاقمت أضرار النزاع في الجنوب وضواحي بيروت الأزمة المالية المستمرة وأعباء استضافة اللاجئين.',
        deepBrief: 'يوثق البنك الدولي والأمم المتحدة خسائر كبيرة في الإسكان والكهرباء والزراعة.',
        confirmedFacts: 'تأثر أكثر من 1.2 مليون شخص بموجات النزوح مع انكماش اقتصادي ممتد (UN OCHA / World Bank).',
        disputedOrUncertain: 'تتواصل تقييمات كلفة إعادة الإعمار في البلدات الحدودية.'
      }
    },
    NGA: {
      'roman-urdu': {
        title: 'Shumal-Mashriqi Nigeria Mein Bohran aur Ghizai Mehangai',
        shortDesc: 'Lake Chad Basin (Borno, Adamawa, Yobe) mein bad-amni, sailab aur mehangai se bachon ki ghizai qillat barh rahi hai.',
        deepBrief: 'Shehri ilaqon mein mazboot tech growth ke bawajood shumal-mashriqi subon mein shadeed insani imdad ki zaroorat hai.',
        confirmedFacts: 'BAY subon mein taqreeban 79 lakh afraad ko imdad zaroori aur 23 lakh+ beghar hain (UN OCHA).',
        disputedOrUncertain: 'Dihati bad-amni ki wajah se faslon ke mukammal nuqsan ki tasdeeq mehdood hai.'
      },
      ur: {
        title: 'شمال مشرقی نائجیریا میں انسانی بحران اور غذائی مہنگائی',
        shortDesc: 'لیک چاڈ بیسن میں بدامنی، سیلاب اور شدید غذائی مہنگائی سے بچوں کی غذائی قلت اور تعلیمی تعطل بڑھ رہا ہے۔',
        deepBrief: 'شہری علاقوں میں ٹیک ترقی کے باوجود شمال مشرقی ریاستوں میں فوری انسانی امداد درکار ہے۔',
        confirmedFacts: 'تقریباً ۷۹ لاکھ افراد کو امداد درکار اور ۲۳ لاکھ سے زائد بے گھر ہیں (UN OCHA)۔',
        disputedOrUncertain: 'دیہی علاقوں میں رسائی محدود ہونے سے زرعی نقصانات کی مکمل تصدیق دشوار ہے۔'
      },
      ar: {
        title: 'أزمة إنسانية في الشمال الشرقي ونزوح وتضخم غذائي',
        shortDesc: 'يدفع التمرد في حوض بحيرة تشاد والتضخم الغذائي والفيضانات إلى ارتفاع سوء تغذية الأطفال.',
        deepBrief: 'رغم النمو التقني الحضري تبقى الاحتياجات الإنسانية حادة في الولايات الشمالية الشرقية.',
        confirmedFacts: 'نحو 7.9 مليون بحاجة للمساعدة وأكثر من 2.3 مليون نازح داخلياً (UN OCHA).',
        disputedOrUncertain: 'تحد الظروف الأمنية الريفية من التحقق الشامل للخسائر الزراعية.'
      }
    },
    CHN: {
      'roman-urdu': {
        title: 'Xinjiang Mein Uyghur Insani Huqooq aur Mazhabi Azadi Ke Khadshat',
        shortDesc: '2022 ki UN OHCHR report mein nigrani, qaid aur mazhabi o saqafati azadi par pabandiyon ke sanjeeda khadshat darj kiye gaye.',
        deepBrief: 'UN idaray aur researchers qanooni aur mazhabi pabandiyon ko document karte hain jabke Cheeni hukkam inki tardeed karte hain.',
        confirmedFacts: 'UN OHCHR 2022 report ne qaumi security policies ke tehat sanjeeda insani huqooq ki khilaf-warziyan darj kein.',
        disputedOrUncertain: 'Azaad field rasai par sakht pabandiyan hain aur mukhtalif andazon mein farq hai.'
      },
      ur: {
        title: 'سنکیانگ میں ایغور انسانی حقوق اور مذہبی آزادی سے متعلق خدشات',
        shortDesc: '۲۰۲۲ کی اقوامِ متحدہ (UN OHCHR) رپورٹ میں حراستوں، نگرانی اور مذہبی و ثقافتی پابندیوں پر شدید خدشات ظاہر کیے گئے۔',
        deepBrief: 'عالمی ادارے اور محققین مذہبی پابندیوں کی دستاویز بندی کر رہے ہیں جبکہ چینی حکام ان کی تردید کرتے ہیں۔',
        confirmedFacts: 'اقوامِ متحدہ کی ۲۰۲۲ رپورٹ نے قومی سلامتی پالیسیوں کے تحت سنگین انسانی حقوق کی خلاف ورزیاں درج کیں۔',
        disputedOrUncertain: 'آزادانہ فیلڈ رسائی پر سخت پابندیوں کے باعث حتمی اعداد و شمار متنازع ہیں۔'
      },
      ar: {
        title: 'مخاوف موثقة حول حقوق الإنسان والحرية الدينية في شينجيانغ',
        shortDesc: 'وثق تقرير مفوضية الأمم المتحدة لحقوق الإنسان لعام 2022 مخاوف جدية بشأن القيود الدينية والثقافية والاحتجاز.',
        deepBrief: 'تواصل الهيئات الأممية والباحثون توثيق القيود القانونية والدينية بينما ترفض السلطات الصينية هذه النتائج.',
        confirmedFacts: 'خلص تقرير UN OHCHR لعام 2022 إلى وقوع انتهاكات جسيمة لحقوق الإنسان.',
        disputedOrUncertain: 'تخضع الزيارات الميدانية المستقلة لقيود صارمة.'
      }
    },
    IND: {
      'roman-urdu': {
        title: 'Minority Huqooq, Qanooni Muqadmat aur Kashmir Ki Soorat-e-Haal',
        shortDesc: '20 crore se zyada Musalmanon wale Bharat mein shehriyat qawaneen, imlak girane, hate speech aur Kashmir ke shehri masail par alami nigrani jari hai.',
        deepBrief: 'Adalati faislon aur taleemi/maeeshi farq ko siyasat se alag kar ke document karta hai, saath hi Hindustani Musalmanon ki ilmi khidmat ka zikr.',
        confirmedFacts: 'Supreme Court ke faislay aur UN Special Rapporteurs ne mazhabi azadi aur jaidad huqooq ke masail darj kiye hain.',
        disputedOrUncertain: '2011 ke baad qaumi mardum-shumari multawi hai aur riyasati aadaad mein farq paya jata hai.'
      },
      ur: {
        title: 'اقلیتی حقوق، قانونی مقدمات اور کشمیر کی شہری صورتحال',
        shortDesc: '۲۰ کروڑ سے زائد مسلمانوں کے ملک بھارت میں شہریت قوانین، املاک کی مسماری، نفرت انگیز تقاریر اور کشمیر کی صورتحال پر عالمی نگرانی جاری ہے۔',
        deepBrief: 'عدالتی ریکارڈ اور سماجی و تعلیمی فرق کو مستند حوالوں سے الگ الگ پیش کیا گیا ہے۔',
        confirmedFacts: 'سپریم کورٹ کے فیصلوں اور اقوامِ متحدہ کے نمائندوں نے مذہبی آزادی و املاک کے مسائل درج کیے ہیں۔',
        disputedOrUncertain: '۲۰۱۱ کے بعد قومی مردم شماری تاخیر کا شکار ہے اور ریاستی اعداد و شمار میں فرق ہے۔'
      },
      ar: {
        title: 'مراقبة حقوق الأقلية المسلمة والنزاعات القانونية وسياق كشمير',
        shortDesc: 'تتابع الجهات الحقوقية الدولية قضايا قوانين الجنسية وهدم الممتلكات والقيود المدنية في كشمير.',
        deepBrief: 'يفصل بين الأحكام القضائية الموثقة والفجوات الاجتماعية مع إبراز إسهامات مسلمي الهند.',
        confirmedFacts: 'توثق أحكام المحكمة العليا ومراسلات مقرري الأمم المتحدة تحديات قانونية وحقوقية.',
        disputedOrUncertain: 'تأجل التعداد الوطني منذ 2011 وتتفاوت بيانات الولايات.'
      }
    },
    TCD: {
      'roman-urdu': {
        title: 'Sahel Beghari aur Sudan Se Aane Walay Muhajirin Ka Dabao',
        shortDesc: 'Chad 12 lakh se zyada Sudanese muhajirin ki mezbani kar raha hai jabke khud khushk-sali aur kam funding ka shikar hai.',
        deepBrief: 'Alami media mein sab se kam cover hone wala insani bohran jahan muqami log pani aur hospitals muhajirin ke saath share kar rahe hain.',
        confirmedFacts: 'Chad mein 60 lakh se zyada afraad ko imdad darkaar hai (UNHCR / UN OCHA).',
        disputedOrUncertain: 'Sarhadi aur mausami naqal-o-harkat tezi se tabdeel hoti rehti hai.'
      },
      ur: {
        title: 'ساحل میں نقل مکانی اور سوڈانی مہاجرین کا دباؤ',
        shortDesc: 'چاڈ ۱۲ لاکھ سے زائد سوڈانی مہاجرین کی میزبانی کر رہا ہے جبکہ خود موسمیاتی دباؤ اور امدادی کمی کا شکار ہے۔',
        deepBrief: 'عالمی میڈیا میں کم رپورٹ ہونے والا انسانی بحران جہاں میزبان آبادیاں محدود وسائل بانٹ رہی ہیں۔',
        confirmedFacts: 'چاڈ میں ۶۰ لاکھ سے زائد افراد انسانی امداد کے محتاج ہیں (UNHCR / UN OCHA)۔',
        disputedOrUncertain: 'سرحدی نقل مکانی کے اعداد و شمار تیزی سے بدلتے رہتے ہیں۔'
      },
      ar: {
        title: 'نزوح منطقة الساحل وتدفق اللاجئين من السودان',
        shortDesc: 'تستضيف تشاد أكثر من 1.2 مليون لاجئ معظمهم من السودان وسط ضغوط مناخية ونقص تمويل حاد.',
        deepBrief: 'من أكثر الأزمات الإنسانية إهمالاً إعلامياً مقارنة بحجم الاحتياجات الفعلية.',
        confirmedFacts: 'أكثر من 6 ملايين شخص في تشاد بحاجة للمساعدة الإنسانية (UNHCR / UN OCHA).',
        disputedOrUncertain: 'تتغير حركة النزوح عبر الحدود بشكل مستمر.'
      }
    },
    PAK: {
      'roman-urdu': {
        title: 'Mausami Sailab, School Se Bahar Bachay aur Maeeshi Dabao',
        shortDesc: 'Tabah-kun monsoon sailabon ke saath 2.6 crore bachay school se bahar hain aur mehangai aam shehriyon par bojh daal rahi hai.',
        deepBrief: 'Taleem aur climate challenges ke saath Pakistan ki IT, medical aur engineering workforce duniya bhar mein barh rahi hai.',
        confirmedFacts: '2.6 crore se zyada bachay school se bahar (UNICEF / PIE) aur croreon afraad sailab o garmi ke khatray mein hain.',
        disputedOrUncertain: '2022 ke bade sailab ke baad zila-war bahali ke aadaad mukhtalif subon mein alag hain.'
      },
      ur: {
        title: 'موسمیاتی خطرات، اسکول سے باہر بچے اور معاشی دباؤ',
        shortDesc: 'تباہ کن مون سون سیلابوں کے ساتھ ۲.۶ کروڑ بچے اسکول سے باہر ہیں اور مہنگائی عوامی زندگی پر دباؤ ڈال رہی ہے۔',
        deepBrief: 'تعلیمی و موسمیاتی چیلنجز کے ساتھ پاکستان کی آئی ٹی، میڈیکل اور انجینئرنگ افرادی قوت عالمی سطح پر بڑھ رہی ہے۔',
        confirmedFacts: '۲.۶ کروڑ سے زائد بچے اسکول سے باہر (UNICEF / PIE) اور کروڑوں افراد موسمیاتی خطرات کی زد میں ہیں۔',
        disputedOrUncertain: '۲۰۲۲ کے سیلاب کے بعد ضلع وار بحالی کے اعداد مختلف صوبوں میں مختلف ہیں۔'
      },
      ar: {
        title: 'مخاطر المناخ والأطفال خارج المدرسة والضغط الاقتصادي',
        shortDesc: 'تواجه باكستان فيضانات موسمية مدمرة إلى جانب 26 مليون طفل خارج المدرسة وتضخم اقتصادي مستمر.',
        deepBrief: 'بالتوازي مع التحديات المناخية والتعليمية تمتلك باكستان كفاءات تقنية وطبية متنامية عالمياً.',
        confirmedFacts: 'أكثر من 26 مليون طفل خارج المدرسة (UNICEF) وعشرات الملايين عرضة لمخاطر الفيضانات.',
        disputedOrUncertain: 'تتفاوت تقييمات التعافي من فيضانات 2022 بين الأقاليم.'
      }
    },
    BGD: {
      'roman-urdu': {
        title: 'Samundari Sailab aur 10 Lakh Rohingya Muhajirin Ki Mezbani',
        shortDesc: 'Daryai delta ko samundari toofanon aur pani ke barhne ka khatra hai jabke Cox’s Bazar 10 lakh Rohingya muhajirin ki mezbani kar raha hai.',
        deepBrief: 'Khawateen ki taleem aur sehat mein tarakki ke saath maholiyati aur refugee mezbani ka dabao jari hai.',
        confirmedFacts: 'Taqreeban 9.7 lakh Rohingya muhajirin ki mezbani (UNHCR) aur har saal lakhon afraad sailab se mutasir.',
        disputedOrUncertain: 'Taweel-muddat climate migration ke takhmeenay mukhtalif models mein alag hain.'
      },
      ur: {
        title: 'ڈیلٹا کے موسمیاتی خطرات اور روہنگیا مہاجرین کی میزبانی',
        shortDesc: 'نشیبی دریائی ڈیلٹا کو طوفانوں اور سمندری پانی کے خطرات لاحق ہیں جبکہ کاکس بازار تقریباً ۱۰ لاکھ روہنگیا مہاجرین کی میزبانی کر رہا ہے۔',
        deepBrief: 'لڑکیوں کی تعلیم اور صحت میں پیش رفت کے ساتھ ماحولیاتی اور مہاجرین کے دباؤ کا سامنا ہے۔',
        confirmedFacts: 'تقریباً ۹.۷ لاکھ روہنگیا مہاجرین کی میزبانی (UNHCR) اور سالانہ مون سون سیلابوں کے اثرات۔',
        disputedOrUncertain: 'طویل المدتی موسمیاتی نقل مکانی کے تخمینے مختلف ہیں۔'
      },
      ar: {
        title: 'مخاطر دلتا الأنهار المناخية وأعباء استضافة الروهينغا',
        shortDesc: 'تواجه الدلتا المنخفضة أعاصير وارتفاع منسوب المياه بينما تستضيف كوكس بازار نحو مليون لاجئ روهينغي.',
        deepBrief: 'حققت بنغلاديش تقدماً قوياً في تعليم الفتيات مع استمرار الضغوط البيئية واستضافة اللاجئين.',
        confirmedFacts: 'تستضيف نحو 970 ألف لاجئ روهينغي (UNHCR) وتتعرض سنوياً للفيضانات الموسمية.',
        disputedOrUncertain: 'تختلف تقديرات الهجرة المناخية الداخلية طويلة الأمد.'
      }
    }
  };

  const SYNERGY_PROVIDERS_I18N = {
    food_KAZ: { 'roman-urdu': ['Izafi Gandum aur Anaaj Exporter', 'Bara alami gandum producer aur IOFS ka headquarter, jo Ummat ke liye strategic grain reserve bana sakta hai.'], ur: ['وافر گندم اور اناج برآمد کنندہ', 'عالمی گندم پیداوار اور IOFS کا مرکز جو امت کے لیے اسٹریٹجک اناج ذخائر قائم کر سکتا ہے۔'], ar: ['مُصدّر فائض القمح والحبوب', 'منتج عالمي رئيسي للقمح ومقر المنظمة الإسلامية للأمن الغذائي لبناء احتياطي حبوب استراتيجي.'] },
    food_MAR: { 'roman-urdu': ['Duniya Ke 70% Phosphate Zakhair', 'Zari khad ka buniyadi madan jo Sudan, Somalia aur Sahel mein faslon ki paidawar kai guna barha sakta hai.'], ur: ['دنیا کے ۷۰ فیصد فاسفیٹ ذخائر', 'کھاد کا بنیادی معدن جو سوڈان، صومالیہ اور ساحل میں فصلوں کی پیداوار کئی گنا بڑھا سکتا ہے۔'], ar: ['70% من احتياطي الفوسفات العالمي', 'المعدن الأساسي للأسمدة القادر على مضاعفة المحاصيل في السودان والصومال والساحل.'] },
    food_TUR: { 'roman-urdu': ['Zari Machinery aur Food Processing', 'Tractors, aabpashi nizam, flour mills aur emergency food corridors ka bara ilakai exporter.'], ur: ['زرعی مشینری اور فوڈ پروسیسنگ', 'ٹریکٹرز، آبپاشی نظام، آٹا ملز اور ہنگامی غذائی کوریڈورز کا بڑا برآمد کنندہ۔'], ar: ['الآلات الزراعية وتصنيع الغذاء', 'مصدر إقليمي رائد للجرارات وأنظمة الري ومطاحن الدقيق وممرات الإغاثة الغذائية.'] },
    food_PAK: { 'roman-urdu': ['Basmati Chawal aur Zari Engineering', 'Alami chawal exporter aur khushk ilaqon ke liye nahri aabpashi engineering ka tajurba.'], ur: ['باسمتی چاول اور زرعی انجینئرنگ', 'بڑا عالمی چاول برآمد کنندہ اور خشک خطوں کے لیے نہری آبپاشی انجینئرنگ کا تجربہ۔'], ar: ['أرز البسمتي والهندسة الزراعية', 'مصدر عالمي رئيسي للأرز وخبرة واسعة في هندسة الري للأحواض الجافة.'] },
    food_IDN: { 'roman-urdu': ['Khane Ka Tel aur Zari Paimana', 'Duniya ka sab se bara palm oil producer jo bohran mein buniyadi cooking oil ki qeemtein sambhal sakta hai.'], ur: ['خوردنی تیل اور زرعی پیمانہ', 'دنیا کا سب سے بڑا پام آئل پیداوار ملک جو بحران میں بنیادی تیل کی قیمتیں مستحکم رکھ سکتا ہے۔'], ar: ['الزيوت الغذائية والإنتاج الاستوائي', 'أكبر منتج عالمي لزيت النخيل القادر على استقرار أسعار الزيوت الأساسية وقت الأزمات.'] },

    funding_SAU: { 'roman-urdu': ['$1.07T GDP · IsDB HQ aur KSrelief', 'KSrelief ke zariye insani imdad aur Islamic Development Bank ke ghair-soodi infrastructure Sukuk ka markaz.'], ur: ['۱.۰۷ ٹریلین ڈالر معیشت · IsDB اور KSrelief', 'KSrelief کے ذریعے انسانی امداد اور اسلامی ترقیاتی بینک (IsDB) کے غیر سودی صکوک کا مرکز۔'], ar: ['ناتج 1.07 تريليون دولار · البنك الإسلامي ومركز الملك سلمان', 'رائدة الإغاثة العالمية ومقر البنك الإسلامي للتنمية لتمويل البنية التحتية بالصكوك.'] },
    funding_ARE: { 'roman-urdu': ['$504B GDP · Alami Logistics Hub', 'Dubai International Humanitarian City (duniya ka sab se bara relief warehouse) aur clean energy funds.'], ur: ['۵۰۴ ارب ڈالر معیشت · عالمی لاجسٹکس حب', 'دبئی انٹرنیشنل ہیومینیٹیرین سٹی (دنیا کا سب سے بڑا امدادی گودام) اور کلین انرجی فنڈز۔'], ar: ['ناتج 504 مليار دولار · مركز لوجستي عالمي', 'تدير المدينة العالمية للخدمات الإنسانية في دبي وصناديق الاستثمار في الطاقة النظيفة.'] },
    funding_QAT: { 'roman-urdu': ['$80K+ Fi-Kas Aamdani · Fauri Imdad o Taleem', 'Bara insani financer aur school se bahar bachon ke liye Education Above All ka alami leader.'], ur: ['۸۰ ہزار ڈالر فی کس آمدنی · فوری امداد و تعلیم', 'بڑا انسانی معاون اور اسکول سے باہر بچوں کی تعلیم (Education Above All) کا عالمی قائد۔'], ar: ['دخل مرتفع · إغاثة عاجلة وتعليم', 'ممولة إنسانية كبرى ورائدة عالمياً في تمويل تعليم الأطفال خارج المدرسة.'] },
    funding_KWT: { 'roman-urdu': ['$162B GDP · Kuwait Fund (KFAED)', 'Taraqqiyati mulkon mein hospitals, dams aur sarakon ke liye narm sharaait par financing ka taweel record.'], ur: ['۱۶۲ ارب ڈالر معیشت · کویت فنڈ (KFAED)', 'ترقی پذیر ممالک میں اسپتالوں، ڈیموں اور سڑکوں کی رعایتی فنانسنگ کا طویل ریکارڈ۔'], ar: ['ناتج 162 مليار دولار · الصندوق الكويتي للتنمية', 'سجل مؤسسي طويل في تمويل المستشفيات والسدود والطرق بشروط ميسرة.'] },
    funding_MYS: { 'roman-urdu': ['Duniya Ka #1 Islamic Finance aur Sukuk Nizam', 'Soodi qarzay ke bajaye shaffaf asset-backed Sukuk aur audited Waqf funds ka modern architecture.'], ur: ['دنیا کا نمبر ۱ اسلامی فنانس اور صکوک نظام', 'سودی قرضوں کے بجائے شفاف اسلامی صکوک اور آڈٹ شدہ وقف فنڈز کا جدید ماڈل۔'], ar: ['الرائدة عالمياً في التمويل الإسلامي والصكوك', 'تصمم صكوكاً شفافة مدعومة بالأصول وصناديق وقف مدققة كبديل للديون الربوية.'] },

    jobs_MYS: { 'roman-urdu': ['Alami Semiconductor Packaging Ka 13% Hissa', 'Pakistan, Misr aur Nigeria ke saath chip-design outsourcing aur electronics training partnership.'], ur: ['عالمی سیمی کنڈکٹر پیکیجنگ کا ۱۳ فیصد حصہ', 'پاکستان، مصر اور نائجیریا کے ساتھ چپ ڈیزائن آؤٹ سورسنگ اور الیکٹرانکس تربیت کی شراکت۔'], ar: ['13% من تغليف الرقائق عالمياً', 'شراكة مع باكستان ومصر ونيجيريا في تصميم الرقائق والتدريب الإلكتروني.'] },
    jobs_IDN: { 'roman-urdu': ['$1.37T G20 Manufacturing aur EV Hub', 'Kham madaniyat ko mulk ke andar battery/industry mein badalne ka kamyab model.'], ur: ['۱.۳۷ ٹریلین ڈالر G20 مینوفیکچرنگ و EV حب', 'خام معدنیات کو ملک کے اندر بیٹری اور صنعت میں بدلنے کا کامیاب صنعتی ماڈل۔'], ar: ['مركز صناعي لمجموعة العشرين بقيمة 1.37 تريليون دولار', 'نموذج ناجح في التصنيع التحويلي للنيكل والبطاريات قابل للتطبيق في الدول المسلمة.'] },
    jobs_TUR: { 'roman-urdu': ['Auto, Aerospace aur Industrial Zones', 'Organized Industrial Zones (OIZ) ka kamyab model jis ne lakhon hunarmand export jobs paida kein.'], ur: ['آٹو، ایرو اسپیس اور انڈسٹریل پارکس', 'منظم صنعتی زونز (OIZ) کا کامیاب ماڈل جس نے لاکھوں ہنرمند برآمدی ملازمتیں پیدا کیں۔'], ar: ['السيارات والطيران والمناطق الصناعية', 'نموذج المناطق الصناعية المنظمة (OIZ) الذي أوجد ملايين الوظائف التصديرية.'] },
    jobs_ARE: { 'roman-urdu': ['AI Compute, Cloud aur Alami Tijarat', 'MBZUAI aur cloud corridors Pakistan, Misr, Nigeria aur Bangladesh ke lakhon remote engineers ko rozgar de sakte hain.'], ur: ['اے آئی کمپیوٹ، کلاؤڈ اور عالمی تجارت', 'MBZUAI اور کلاؤڈ کوریڈورز پاکستان، مصر، نائجیریا اور بنگلہ دیش کے لاکھوں انجینئرز کو مواقع دے سکتے ہیں۔'], ar: ['حوسبة الذكاء الاصطناعي والسحابة والتجارة', 'قدرة على استيعاب مئات الآلاف من المهندسين عن بُعد من باكستان ومصر ونيجيريا وبنغلاديش.'] },
    jobs_MAR: { 'roman-urdu': ['Auto aur Aerospace Export Corridors', 'Vocational academies ko seedha global automotive aur aerospace factories se jorne ka African model.'], ur: ['آٹو اور ایرو اسپیس برآمدی کوریڈورز', 'ووکیشنل اکیڈمیوں کو براہِ راست عالمی آٹو و ایرو اسپیس فیکٹریوں سے جوڑنے کا کامیاب ماڈل۔'], ar: ['ممرات تصدير السيارات والطيران', 'نموذج أفريقي ناجح يربط المعاهد المهنية مباشرة بمصانع السيارات والطيران العالمية.'] },

    education_UZB: { 'roman-urdu': ['99.9% Mukammal Literacy Model', 'Mardon aur khawateen mein taqreeban 100% khwandagi aur barhta hua STEM/IT school nizam.'], ur: ['۹۹.۹ فیصد مکمل خواندگی ماڈل', 'مرد و خواتین میں تقریباً صد فیصد خواندگی اور جدید آئی ٹی و سائنسی اسکول نصاب۔'], ar: ['نموذج محو أمية شامل 99.9%', 'تحقيق نحو 100% محو أمية للذكور والإناث مع مناهج علوم وتقنية متوسعة.'] },
    education_KAZ: { 'roman-urdu': ['99.8% Literacy aur STEM Universities', 'Nazarbayev University aur teacher-training networks jo kam literacy walay mulkon ko madad de sakte hain.'], ur: ['۹۹.۸ فیصد خواندگی اور STEM جامعات', 'نذر بائیف یونیورسٹی اور اساتذہ کی تربیت کے قابلِ توسیع ماڈلز۔'], ar: ['99.8% محو أمية وجامعات علمية', 'جامعة نزارباييف وشبكات تدريب المعلمين القابلة للتوسع في الدول المحتاجة.'] },
    education_QAT: { 'roman-urdu': ['Education City aur Education Above All', 'Jang-zada aur ghareeb mulkon mein croreon school se bahar bachon ke dakhle ki financing ka alami leader.'], ur: ['ایجوکیشن سٹی اور Education Above All', 'جنگ زدہ اور کم آمدنی والے ممالک میں لاکھوں بچوں کے تعلیمی اخراجات کا عالمی قائد۔'], ar: ['المدينة التعليمية ومؤسسة التعليم فوق الجميع', 'رائدة عالمياً في تمويل إلحاق ملايين الأطفال خارج المدرسة في مناطق النزاع.'] },
    education_MYS: { 'roman-urdu': ['IIUM aur International Scholarships', 'Kam kharch, English-medium, globally accredited engineering, medicine aur Islami uloom ki universities.'], ur: ['IIUM اور بین الاقوامی اسکالرشپس', 'کم لاگت، انگریزی میڈیم اور عالمی معیار کی انجینئرنگ، میڈیکل و اسلامی جامعات۔'], ar: ['الجامعة الإسلامية العالمية ومنح دولية', 'جامعات معتمدة عالمياً ومعقولة التكلفة في الهندسة والطب والدراسات الإسلامية.'] },
    education_GBR: { 'roman-urdu': ['Diaspora Professors aur Online Degrees', 'UK, US aur Canada ke Muslim professors Afghan, Falasteeni aur Sahel students ko accredited online degrees parha sakte hain.'], ur: ['تارکینِ وطن پروفیسرز اور آن لائن ڈگریاں', 'برطانیہ، امریکہ اور کینیڈا کے مسلم پروفیسرز افغان، فلسطینی اور ساحل طلبہ کو مستند آن لائن تعلیم دے سکتے ہیں۔'], ar: ['أساتذة المهجر والشهادات المعتمدة عن بُعد', 'يمكن للأساتذة المسلمين في جامعات الغرب تدريس درجات معتمدة عن بُعد لطلاب أفغانستان وفلسطين والساحل.'] },

    water_SAU: { 'roman-urdu': ['Duniya Ki #1 Seawater Desalination Tech', 'Samundari pani ko meetha karne aur solar-water engineering jo Gaza, Yemen, Somalia aur Iraq mein lag sakti hai.'], ur: ['دنیا کی نمبر ۱ ڈی سیلینیشن انجینئرنگ', 'سمندری پانی کو پینے کے قابل بنانے اور سولر واٹر ٹیکنالوجی جو غزہ، یمن، صومالیہ اور عراق میں لگ سکتی ہے۔'], ar: ['الرائدة عالمياً في تحلية مياه البحر', 'خبرة صناعية في التحلية والطاقة الشمسية قابلة للتطبيق في غزة واليمن والصومال والعراق.'] },
    water_MAR: { 'roman-urdu': ['Noor Solar aur Renewable Desalination', 'Duniya ke bade solar plants aur solar desalination jo khushk African o Arab ilaqon ke liye behtareen hain.'], ur: ['نور سولر اور قابلِ تجدید ڈی سیلینیشن', 'عالمی معیار کے سولر پلانٹس جو خشک افریقی و عرب خطوں کے لیے مثالی ہیں۔'], ar: ['مشروع نور للطاقة الشمسية والتحلية', 'محطات طاقة شمسية مركزة وتحلية مياه مثالية للمناطق الجافة في أفريقيا والعالم العربي.'] },
    water_ARE: { 'roman-urdu': ['Masdar Clean Energy aur Solar Microgrids', 'Africa, Pakistan aur Asia mein bare aur off-grid solar mansoobon ki financing.'], ur: ['مصدر کلین انرجی اور سولر مائیکرو گرڈز', 'افریقہ، پاکستان اور ایشیا میں بڑے اور آف گرڈ سولر منصوبوں کی سرمایہ کاری۔'], ar: ['مصدر للطاقة النظيفة والشبكات الشمسية', 'تمويل مشاريع الطاقة الشمسية الكبرى والمستقلة في أفريقيا وباكستان وآسيا.'] },
    water_TUR: { 'roman-urdu': ['Dams, Sailab Se Bachao aur Water Engineering', 'Alami civil contractors jo Pakistan aur Bangladesh mein flood embankments aur reservoirs bana sakte hain.'], ur: ['ڈیمز، سیلاب بچاؤ اور آبی انجینئرنگ', 'عالمی سول کنٹریکٹرز جو پاکستان اور بنگلہ دیش میں سیلاب بچاؤ بند اور ذخائر تعمیر کر سکتے ہیں۔'], ar: ['السدود ومكافحة الفيضانات والهندسة المائية', 'شركات هندسة مدنية كبرى لبناء سدود وحواجز فيضانات في باكستان وبنغلاديش.'] },

    defense_TUR: { 'roman-urdu': ['NATO Ki #2 Fauj aur Apni Defense Industry', '~3.55 lakh active fauj, apne UAVs/drones, behri jahaz, air-defense aur military training academies.'], ur: ['نیٹو کی دوسری بڑی فوج اور مقامی دفاعی صنعت', 'تقریباً ۳.۵۵ لاکھ فعال فوج، مقامی ڈرونز، بحری جہاز، فضائی دفاع اور عسکری تربیتی اکیڈمیاں۔'], ar: ['ثاني أكبر جيش في الناتو وصناعة دفاعية وطنية', 'نحو 355 ألف جندي نشط ومسيرات وسفن حربية ودفاع جوي وأكاديميات تدريب عسكري.'] },
    defense_PAK: { 'roman-urdu': ['6.54 Lakh Active Fauj · Top UN Peacekeeper aur Deterrence', 'JF-17 defense production, counter-insurgency tajurba, military field hospitals aur duniya ki sab se bari UN peacekeeping force.'], ur: ['۶.۵۴ لاکھ فعال فوج · سرفہرست UN امن مشن اور دفاعی صلاحیت', 'جے ایف-۱۷ دفاعی پیداوار، انسدادِ دہشت گردی تجربہ، ملٹری فیلڈ اسپتال اور اقوامِ متحدہ کا بڑا امن مشن۔'], ar: ['654 ألف جندي نشط · رائدة حفظ السلام والردع', 'إنتاج جوي ودفاعي (JF-17) ومستشفيات عسكرية ميدانية وإحدى أكبر قوات حفظ السلام الأممية.'] },
    defense_EGY: { 'roman-urdu': ['4.38 Lakh Active Fauj · Arab aur Red Sea Naval Taqat', 'Africa aur Arab duniya ki sab se bari riwayati fauj, Red Sea/Suez behri tahaffuz aur ceasefire mediation tajurba.'], ur: ['۴.۳۸ لاکھ فعال فوج · عرب و بحیرہ احمر کی بحری قوت', 'افریقہ اور عرب دنیا کی سب سے بڑی روایتی فوج، بحیرہ احمر و سوئز سیکیورٹی اور جنگ بندی ثالثی۔'], ar: ['438 ألف جندي نشط · ركيزة بحرية في البحر الأحمر', 'أكبر جيش تقليدي في أفريقيا والعالم العربي مع أسطول بحري وخبرة في مراقبة الهدن.'] },
    defense_IDN: { 'roman-urdu': ['4 Lakh Active Fauj · Top-10 UN Peacekeeping Mulk', 'UNIFIL Lubnan aur Africa mein UN peacekeeping units, behri gasht aur apni defense manufacturing.'], ur: ['۴ لاکھ فعال فوج · سرفہرست ۱۰ UN امن مشن ملک', 'لبنان (UNIFIL) اور افریقہ میں امن مشنز، بحری گشت اور مقامی دفاعی پیداوار۔'], ar: ['400 ألف جندي نشط · ضمن أكبر 10 دول لحفظ السلام', 'مشاركة كبرى في قوات اليونيفيل وأفريقيا وأسطول دوريات بحرية وصناعة دفاعية محلية.'] },
    defense_SAU: { 'roman-urdu': ['Air/Missile Defense aur 42-Mulki IMCTC Markaz', 'Jadeed air-defense nizam, Red Sea/Gulf naval alliance, SAMI defense localization aur IMCTC headquarter.'], ur: ['فضائی و میزائل دفاع اور ۴۲ ملکی IMCTC مرکز', 'جدید فضائی دفاعی نظام، بحری اتحاد، مقامی دفاعی صنعت (SAMI) اور IMCTC ہیڈکوارٹر۔'], ar: ['دفاع جوي وصاروخي ومقر التحالف الإسلامي (42 دولة)', 'منظومة دفاع جوي متقدمة وتوطين دفاعي (SAMI) ومقر التحالف الإسلامي العسكري لمحاربة الإرهاب.'] },
    defense_BGD: { 'roman-urdu': ['Top-3 Global UN Peacekeeping aur Engineering Force', 'Shehri tahaffuz, demining, engineering aur fauri military field hospitals ke liye alami taur par mohtaram force.'], ur: ['دنیا کی سرفہرست ۳ UN امن اور انجینئرنگ فورس', 'شہری تحفظ، بارودی سرنگوں کی صفائی، انجینئرنگ اور فوری فیلڈ اسپتالوں میں عالمی شہرت۔'], ar: ['ضمن أكبر 3 قوى أممية لحفظ السلام والهندسة', 'قوات حفظ سلام منضبطة متخصصة في حماية المدنيين وإزالة الألغام والهندسة والمستشفيات الميدانية.'] }
  };

  const FLAGSHIP_PROFILES_I18N = {
    PSE: {
      'roman-urdu': {
        govType: 'Neem-Sadaarti Authority (Qabzay aur Jang Ke Zair-e-Asar)',
        resources: 'Zaitoon ke baghat aur ziraat, Gaza Marine natural gas field, Al-Quds limestone, aur 97.7% aala taleem-yafta aabadi',
        mutualAsset: 'Duniya ke sab se buland literacy rates (97.7%) mein se ek aur intehai qabil medical, ilmi aur engineering workforce.',
        heritage: 'Masjid-e-Aqsa (Qibla-e-Awwal aur Islam ka teesra muqaddas maqam) ka ghar, aur Al-Quds, Al-Khalil, Nablus o Gaza ki sadiyon purani ilmi tareekh.',
        strengths: '97.7% literacy rate, be-misal ilmi himmat aur duniya bhar mein qabil doctors aur engineers.',
        challenges: 'Shadeed jangi bohran, Gaza ki 90% aabadi ki beghari, hospitals aur universities ki tabahi aur mahasra.',
        solutions: 'Fauri insani corridors, hospitals ki bahali, online university taleem aur ICJ qanooni ehtisab.'
      },
      ur: {
        govType: 'نیم صدارتی اتھارٹی (قبضے اور جنگ کے زیرِ اثر)',
        resources: 'زیتون کے باغات اور زراعت، غزہ میرین قدرتی گیس فیلڈ، بیت المقدس کا پتھر، اور ۹۷.۷ فیصد اعلیٰ تعلیم یافتہ آبادی',
        mutualAsset: 'دنیا کی بلند ترین شرح خواندگی (۹۷.۷٪) اور انتہائی قابل طبی، علمی و انجینئرنگ افرادی قوت۔',
        heritage: 'مسجد اقصیٰ (قبلہ اول اور اسلام کا تیسرا مقدس مقام) کا مرکز، اور القدس، الخلیل، نابلس و غزہ کی صدیوں پرانی علمی تاریخ۔',
        strengths: '۹۷.۷ فیصد خواندگی، بے مثال علمی استقامت اور عالمی سطح پر ماہر ڈاکٹرز و انجینئرز۔',
        challenges: 'شدید جنگی بحران، غزہ کی ۹۰ فیصد آبادی کی بے دخلی، اسپتالوں و جامعات کی تباہی اور محاصرہ۔',
        solutions: 'فوری انسانی راہداریاں، طبی مراکز کی بحالی، آن لائن جامعاتی تعلیم اور عالمی قانونی احتساب۔'
      },
      ar: {
        govType: 'سلطة شبه رئاسية (تحت الاحتلال والنزاع)',
        resources: 'بساتين الزيتون والزراعة المتوسطية، حقل غاز غزة البحري، الحجر القدسي، ورأس مال بشري بمعدل تعليم 97.7%',
        mutualAsset: 'أحد أعلى معدلات محو الأمية عالمياً (97.7%) وكفاءات طبية وأكاديمية وهندسية استثنائية.',
        heritage: 'موطن المسجد الأقصى المبارك أولى القبلتين وثالث الحرمين، وإرث علمي ممتد في القدس والخليل ونابلس وغزة.',
        strengths: 'معدل تعليم 97.7%، صمود أكاديمي استثنائي، وكفاءات طبية وهندسية عالمية.',
        challenges: 'طوارئ إنسانية حادة، نزوح 90% من سكان غزة، تدمير المستشفيات والجامعات والحصار.',
        solutions: 'ممرات إغاثة فورية، إعادة إعمار المستشفيات، استمرارية التعليم الجامعي عن بُعد، والمساءلة القانونية الدولية.'
      }
    },
    SDN: {
      'roman-urdu': {
        govType: 'Aboori Askari Nizam (Jari Androoni Jang)',
        resources: '8 crore hectare zarkhez Neel ki zameen, duniya ka #1 Gum Arabic (70% supply), Sona, Maweshi aur Red Sea sahil',
        mutualAsset: 'Africa aur Arab duniya ka potential breadbasket — aman ke baad poori Ummat ki ghiza poori kar sakta hai.',
        heritage: 'Sadiyon purani Neel aur Darfur ki Islami tareekh (Khalwa madaris), Funj o Darfur saltanatein aur Arab-African ilmi pul.',
        strengths: 'Wasee zarkhez zameen, maweshi aur qabil medical o engineering tabqa.',
        challenges: 'Duniya ka sab se bara internal displacement bohran (1.14 crore+), qahat ke alerts aur hospitals ki tabahi.',
        solutions: 'WFP cross-border food corridors, shehron ka tahaffuz, emergency clinics aur beghar bachon ki taleem.'
      },
      ur: {
        govType: 'عبوری عسکری نظام (جاری داخلی تصادم)',
        resources: '۸ کروڑ ہیکٹر زرخیز نیل کی زمین، دنیا کا نمبر ۱ گم عربی (۷۰٪)، سونا، مویشی اور بحیرہ احمر کا ساحل',
        mutualAsset: 'افریقہ اور عرب دنیا کا ممکنہ غذائی مرکز — امن کے بعد پوری امت کی خوراک پوری کر سکتا ہے۔',
        heritage: 'صدیوں پرانی وادی نیل اور دارفور کی اسلامی تاریخ (خلوہ مدارس) اور عرب افریقی علمی روابط۔',
        strengths: 'وسیع زرخیز زرعی زمین، مویشی اور قابل طبی و انجینئرنگ پیشہ ور افراد۔',
        challenges: 'دنیا کا سب سے بڑا نقل مکانی بحران (۱.۱۴ کروڑ+)، قحط کے خطرات اور اسپتالوں کی تباہی۔',
        solutions: 'سرحد پار غذائی راہداریاں، شہری تحفظ، ہنگامی کلینکس اور بے گھر بچوں کی تعلیم۔'
      },
      ar: {
        govType: 'حكم عسكري انتقالي (نزاع داخلي نشط)',
        resources: '80 مليون هكتار من أراضي النيل الخصبة، الأول عالمياً في الصمغ العربي (70%)، الذهب، الثروة الحيوانية وساحل البحر الأحمر',
        mutualAsset: 'سلة غذاء محتملة للعالم العربي وأفريقيا فور عودة الاستقرار.',
        heritage: 'إرث علمي عريق في وادي النيل ودارفور (الخلاوي) وجسور فكرية بين العالم العربي وأفريقيا.',
        strengths: 'أراضٍ زراعية خصبة شاسعة وثروة حيوانية وكفاءات طبية وهندسية عالية.',
        challenges: 'أكبر أزمة نزوح داخلي في العالم (11.4+ مليون)، تحذيرات مجاعة، وانهيار المرافق الصحية.',
        solutions: 'ممرات غذائية عابرة للحدود، حماية المدنيين، عيادات طوارئ وتعليم للطلاب النازحين.'
      }
    },
    PAK: {
      'roman-urdu': {
        govType: 'Wifaqi Parliani Jamhooriya',
        resources: 'Indus ki zarkhez zameen (gandum, chawal, kapas), Thar coal, Reko Diq tanba o sona, hydel bijli aur 24 crore+ naujawan IT/engineering taqat',
        mutualAsset: 'Angrezi bolne wali bari IT/engineering youth workforce, medical experts aur chawal/textile paidawar.',
        heritage: 'Lahore, Multan, Thatta aur Peshawar ke tareekhi ilmi marakiz; Allama Iqbal ka watan aur Islami fan-e-tameer.',
        strengths: 'Duniya ki doosri bari Muslim aabadi (~23.3 crore), tezi se barhta IT sector aur global medical diaspora.',
        challenges: '2.6 crore school se bahar bachay, monsoon sailab, mehangai aur 68 lakh+ nayi jobs ki zaroorat.',
        solutions: 'Larkiyon ke schools ki tosee, flood dams, solar microgrids aur STEM/vocational training.'
      },
      ur: {
        govType: 'وفاقی پارلیمانی جمہوریہ',
        resources: 'دریائے سندھ کے زرخیز میدان (گندم، چاول، کپاس)، تھر کوئلہ، ریکو ڈک تانبہ و سونا، پن بجلی اور ۲۴ کروڑ نوجوان افرادی قوت',
        mutualAsset: 'بڑی آئی ٹی و انجینئرنگ نوجوان افرادی قوت، عالمی میڈیکل ماہرین اور چاول و ٹیکسٹائل برآمدات۔',
        heritage: 'لاہور، ملتان، ٹھٹھہ اور پشاور کے تاریخی علمی مراکز، علامہ اقبال کا وطن اور شاندار اسلامی فنِ تعمیر۔',
        strengths: 'دنیا کی دوسری بڑی مسلم آبادی (~۲۳.۳ کروڑ)، بڑھتا ہوا آئی ٹی شعبہ اور عالمی میڈیکل ڈائسپورا۔',
        challenges: '۲.۶ کروڑ اسکول سے باہر بچے، مون سون سیلاب، مہنگائی اور ۶۸ لاکھ سے زائد روزگار کی ضرورت۔',
        solutions: 'لڑکیوں کی تعلیم کا فروغ، سیلاب بچاؤ ذخائر، سولر مائیکرو گرڈز اور فنی و سائنسی تربیت۔'
      },
      ar: {
        govType: 'جمهورية برلمانية اتحادية',
        resources: 'سهول السند الخصبة (قمح، أرز، قطن)، فحم ثار، نحاس وذهب ريكو ديك، طاقة كهرومائية وأكثر من 240 مليون نسمة وكفاءات برمجية',
        mutualAsset: 'قوة شبابية ضخمة في الهندسة وتقنية المعلومات وكوادر طبية عالمية وتصدير الأرز والمنسوجات.',
        heritage: 'مراكز علمية تاريخية في لاهور وملتان وبيشاور وموطن العلامة محمد إقبال وإرث معماري إسلامي عريق.',
        strengths: 'ثاني أكبر تعداد سكاني مسلم عالمياً (~233 مليون) وقطاع تقني متنامٍ وجالية طبية بارزة.',
        challenges: '26 مليون طفل خارج المدرسة، مخاطر الفيضانات الموسمية، التضخم والحاجة لخلق 6.8 مليون وظيفة.',
        solutions: 'توسيع تعليم الفتيات، سدود مقاومة للفيضانات، شبكات شمسية والتدريب المهني والتقني.'
      }
    },
    ARE: {
      'roman-urdu': {
        govType: 'Wifaqi Dastoori Shahi Nizam (7 Riyasatein)',
        resources: 'Oil & Gas, alami bandargahein (Jebel Ali), sovereign capital, solar aur nuclear clean energy, AI compute hubs',
        mutualAsset: 'Dubai International Humanitarian City (alami relief hub), MBZUAI AI fellowships aur clean-tech capital.',
        heritage: 'Khaleej ki samundari tareekh se modern architecture, tijarat aur Arab khalai tehqeeq (Hope Mars Probe) ka safar.',
        strengths: '$504B diversified economy, 98.1% literacy, duniya ki pehli AI university (MBZUAI) aur global trade hub.',
        challenges: 'Shadeed garmi se bachao, desalination energy laagat aur talent retention.',
        solutions: 'Solar/nuclear clean energy, open-source AI research aur global humanitarian logistics.'
      },
      ur: {
        govType: 'وفاقی آئینی امارات (۷ ریاستیں)',
        resources: 'تیل و گیس، عالمی بندرگاہیں (جبل علی)، خودمختار سرمایہ، سولر و ایٹمی صاف توانائی اور اے آئی مراکز',
        mutualAsset: 'دبئی عالمی انسانی امدادی مرکز، اے آئی یونیورسٹی فیلوشپس اور کلین ٹیک سرمایہ کاری۔',
        heritage: 'خلیجی بحری ورثے سے جدید فنِ تعمیر، عالمی تجارت اور عرب خلائی تحقیق (ہوپ مارس پروب) تک کا سفر۔',
        strengths: '۵۰۴ ارب ڈالر متنوع معیشت، ۹۸.۱ فیصد خواندگی اور دنیا کی پہلی اے آئی یونیورسٹی (MBZUAI)۔',
        challenges: 'شدید گرمی سے مطابقت، ڈی سیلینیشن توانائی لاگت اور طویل مدتی ٹیلنٹ کا تحفظ۔',
        solutions: 'سولر و ایٹمی صاف توانائی، اوپن سورس اے آئی تحقیق اور عالمی امدادی لاجسٹکس۔'
      },
      ar: {
        govType: 'اتحاد دستوري (7 إمارات)',
        resources: 'النفط والغاز، موانئ ومطارات عالمية (جبل علي)، صناديق سيادية، طاقة شمسية ونووية سلمية ومراكز ذكاء اصطناعي',
        mutualAsset: 'المدينة العالمية للخدمات الإنسانية في دبي، منح جامعة محمد بن زايد للذكاء الاصطناعي وتمويل الطاقة النظيفة.',
        heritage: 'إرث بحري خليجي تحول إلى ملتقى عالمي للعمارة والتجارة واستكشاف الفضاء العربي (مسبار الأمل).',
        strengths: 'اقتصاد متنوع بقيمة 504 مليارات دولار ومعدل تعليم 98.1% وأول جامعة مخصصة للذكاء الاصطناعي.',
        challenges: 'التكيف مع الحرارة القصوى، استهلاك الطاقة في التحلية واستبقاء الكفاءات.',
        solutions: 'الطاقة النظيفة، أبحاث الذكاء الاصطناعي المفتوحة والخدمات اللوجستية الإنسانية العالمية.'
      }
    },
    SAU: {
      'roman-urdu': {
        govType: 'Shahi Nizam (Majlis-e-Wuzara)',
        resources: 'Duniya ke 17% oil zakhair, natural gas, solar energy, $2.5T madaniyat aur Haramain Sharifain ki khidmat',
        mutualAsset: 'Sovereign capital, desalination o solar engineering, IsDB headquarter aur KSrelief logistics.',
        heritage: 'Makkah Al-Mukarramah aur Al-Madinah Al-Munawwarah — poori Islami duniya ka roohani markaz.',
        strengths: 'G20 economy ($1.07T), 97.6% literacy, KAUST tehqeeq aur KSrelief insani imdad.',
        challenges: 'Tel se hat kar maeeshi tanawwo, pani desalination aur private sector jobs.',
        solutions: 'Clean-tech desalination, STEM scholarships aur Islamic Development Bank financing.'
      },
      ur: {
        govType: 'شاہی نظام (مجلسِ وزراء)',
        resources: 'دنیا کے ۱۷ فیصد تیل ذخائر، قدرتی گیس، سولر توانائی، ۲.۵ ٹریلین ڈالر معدنیات اور حرمین شریفین کی خدمت',
        mutualAsset: 'خودمختار سرمایہ، ڈی سیلینیشن و سولر انجینئرنگ، IsDB ہیڈکوارٹر اور KSrelief امدادی لاجسٹکس۔',
        heritage: 'مکہ مکرمہ اور مدینہ منورہ — عالمِ اسلام کا روحانی مرکز اور تاریخِ اسلام کا گہوارہ۔',
        strengths: 'G20 معیشت (۱.۰۷ ٹریلین ڈالر)، ۹۷.۶ فیصد خواندگی، KAUST تحقیق اور KSrelief انسانی امداد۔',
        challenges: 'تیل کے علاوہ معاشی تنوع، آبی پائیداری اور نجی شعبے میں نوجوانوں کا روزگار۔',
        solutions: 'کلین ٹیک ڈی سیلینیشن، سائنسی وظائف اور اسلامی ترقیاتی بینک کے ذریعے علاقائی ترقی۔'
      },
      ar: {
        govType: 'نظام ملكي (مجلس الوزراء)',
        resources: '17% من احتياطي النفط العالمي، الغاز الطبيعي، الطاقة الشمسية، 2.5 تريليون دولار معادن وخدمة الحرمين الشريفين',
        mutualAsset: 'رأس المال السيادي، هندسة التحلية والطاقة الشمسية، مقر البنك الإسلامي ومركز الملك سلمان للإغاثة.',
        heritage: 'موطن الحرمين الشريفين في مكة المكرمة والمدينة المنورة، القلب الروحي للعالم الإسلامي.',
        strengths: 'اقتصاد مجموعة العشرين (1.07 تريليون دولار)، تعليم 97.6%، أبحاث كاوست والإغاثة العالمية.',
        challenges: 'تنويع الاقتصاد بعيداً عن النفط، استدامة التحلية وتوظيف الشباب في القطاع الخاص.',
        solutions: 'التحلية النظيفة، المنح العلمية والتمويل التنموي عبر البنك الإسلامي للتنمية.'
      }
    }
  };

  window.localizeCountryName = function (name, iso3, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (l === 'en') return name;
    if (iso3 && COUNTRY_NAMES[iso3] && COUNTRY_NAMES[iso3][l]) return COUNTRY_NAMES[iso3][l];
    return name;
  };

  window.localizeRegion = function (reg, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (l === 'en') return reg;
    return (REGIONS[reg] && REGIONS[reg][l]) || reg;
  };

  window.localizeCategory = function (cat, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (l === 'en') return cat;
    return (CATEGORIES[cat] && CATEGORIES[cat][l]) || cat;
  };

  window.localizeCrisis = function (c, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (!c || l === 'en') return c;
    const ov = CRISES_I18N[c.iso3] && CRISES_I18N[c.iso3][l];
    return {
      ...c,
      country: window.localizeCountryName(c.country.split(' (')[0], c.iso3, l),
      region: window.localizeRegion(c.region, l),
      category: window.localizeCategory(c.category, l),
      title: ov ? ov.title : c.title,
      shortDesc: ov ? ov.shortDesc : c.shortDesc,
      deepBrief: ov ? ov.deepBrief : c.deepBrief,
      confirmedFacts: ov ? ov.confirmedFacts : c.confirmedFacts,
      disputedOrUncertain: ov ? ov.disputedOrUncertain : c.disputedOrUncertain
    };
  };

  window.localizeSynergyProvider = function (domId, pr, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (l === 'en') return pr;
    const key = `${domId}_${pr.iso3}`;
    const entry = SYNERGY_PROVIDERS_I18N[key] && SYNERGY_PROVIDERS_I18N[key][l];
    if (!entry) return pr;
    return { ...pr, role: entry[0], detail: entry[1] };
  };

  window.localizeProfile = function (p, loc) {
    const l = loc || window.CURRENT_LOCALE || 'en';
    if (!p) return p;
    if (l === 'en') return p;
    const cname = window.localizeCountryName(p.name, p.iso3, l);
    const regName = window.localizeRegion(p.region, l);
    const criLoc = p.crisis ? window.localizeCrisis(p.crisis, l) : null;
    const ov = FLAGSHIP_PROFILES_I18N[p.iso3] && FLAGSHIP_PROFILES_I18N[p.iso3][l];

    if (ov) {
      return {
        ...p,
        name: cname,
        region: regName,
        crisis: criLoc,
        govType: ov.govType || p.govType,
        resources: ov.resources || p.resources,
        mutualAsset: ov.mutualAsset || p.mutualAsset,
        heritage: ov.heritage || p.heritage,
        strengths: ov.strengths || p.strengths,
        challenges: ov.challenges || p.challenges,
        solutions: ov.solutions || p.solutions,
        note: criLoc ? criLoc.shortDesc : (ov.strengths || p.note)
      };
    }

    // Smart natural localized fallback for all remaining countries out of 70!
    if (l === 'roman-urdu') {
      return {
        ...p,
        name: cname,
        region: regName,
        crisis: criLoc,
        govType: p.condition === 'CRITICAL' ? 'Bohran-Zada / Aboori Hukoomati Nizam' : 'Khudmukhtar Qaumi Hukoomat',
        resources: p.gdpB > 150 ? 'Energy, Industrial Manufacturing, Samundari Tijarat, Madaniyat aur Naujawan Taqat' : 'Ziraat, Maweshi, Madaniyat, Solar Energy aur Naujawan Workforce',
        mutualAsset: `${cname} ${regName} mein aham tijarati rabta aur barhti hui naujawan abadi ki taqat rakhta hai.`,
        heritage: `${cname} ${regName} mein Islami tareekh, ilmi riwayat aur saqafati virsay ka ek aham baab hai.`,
        strengths: p.condition === 'STABLE' ? `${cname} khatre se bahar hai: mustahkam maeeshat, ${p.literacy != null ? p.literacy + '% literacy' : 'barhti taleem'} aur ilakai tarakki.` : (criLoc ? criLoc.shortDesc : p.note),
        challenges: criLoc ? criLoc.shortDesc : `Mustahkam maeeshi tarakki, mayari taleem (${p.literacy != null ? p.literacy + '% literacy' : 'nigrani'}) aur naujawanon ke rozgar ke mawaqe.`,
        solutions: 'STEM taleem mein sarmayakari, saaf infrastructure, shaffaf nizam-e-hukoomat aur ilakai tijarati taawun.',
        note: criLoc ? criLoc.shortDesc : `${cname} (${regName}): ${p.condition === 'STABLE' ? 'Mustahkam halaat aur tarakki.' : 'Nigrani aur insani zaroorat.'}`
      };
    }
    if (l === 'ur') {
      return {
        ...p,
        name: cname,
        region: regName,
        crisis: criLoc,
        govType: p.condition === 'CRITICAL' ? 'بحران زدہ / عبوری طرزِ حکومت' : 'خودمختار قومی حکومت',
        resources: p.gdpB > 150 ? 'توانائی، صنعتی پیداوار، بحری تجارت، معدنیات اور ہنرمند افرادی قوت' : 'زراعت، مویشی، معدنی وسائل، شمسی توانائی اور نوجوان افرادی قوت',
        mutualAsset: `${cname} ${regName} میں اہم علاقائی رابطہ اور بڑھتی ہوئی نوجوان افرادی قوت فراہم کرتا ہے۔`,
        heritage: `${cname} ${regName} میں اسلامی تہذیب، علمی روایت اور ثقافتی ورثے کا ایک نمایاں باب ہے۔`,
        strengths: p.condition === 'STABLE' ? `${cname} خطرے سے باہر ہے: مستحکم معیشت، ${p.literacy != null ? p.literacy + '٪ خواندگی' : 'تعلیمی ترقی'} اور علاقائی استحکام۔` : (criLoc ? criLoc.shortDesc : p.note),
        challenges: criLoc ? criLoc.shortDesc : `پائیدار معاشی ترقی، معیاری تعلیم (${p.literacy != null ? p.literacy + '٪ خواندگی' : 'زیرِ نگرانی'}) اور نوجوانوں کے لیے روزگار کے مواقع۔`,
        solutions: 'سائنسی تعلیم میں سرمایہ کاری، صاف بنیادی ڈھانچہ، شفاف گورننس اور علاقائی تجارتی تعاون۔',
        note: criLoc ? criLoc.shortDesc : `${cname} (${regName}): ${p.condition === 'STABLE' ? 'مستحکم حالات اور ترقی۔' : 'انسانی و ترقیاتی ضروریات۔'}`
      };
    }
    // Arabic (ar)
    return {
      ...p,
      name: cname,
      region: regName,
      crisis: criLoc,
      govType: p.condition === 'CRITICAL' ? 'حكم انتقالي / متأثر بالنزاع' : 'حكومة وطنية ذات سيادة',
      resources: p.gdpB > 150 ? 'الطاقة، التصنيع الصناعي، التجارة البحرية، المعادن ورأس المال البشري' : 'الزراعة، الثروة الحيوانية، الموارد المعدنية، الطاقة الشمسية والقوى العاملة الشابة',
      mutualAsset: `تمثل ${cname} حلقة وصل إقليمية في ${regName} مع قوة شبابية متنامية.`,
      heritage: `تمتلك ${cname} إرثاً إسلامياً وعلمياً ومعمارياً عريقاً ضمن ${regName}.`,
      strengths: p.condition === 'STABLE' ? `تتمتع ${cname} بالاستقرار خارج منطقة الخطر مع ${p.literacy != null ? 'معدل تعليم ' + p.literacy + '%' : 'نمو تعليمي'} وتنمية مستدامة.` : (criLoc ? criLoc.shortDesc : p.note),
      challenges: criLoc ? criLoc.shortDesc : `تعزيز النمو الاقتصادي الشامل وجودة التعليم (${p.literacy != null ? p.literacy + '%' : 'مرصود'}) وفرص عمل الشباب.`,
      solutions: 'الاستثمار في التعليم العلمي، البنية التحتية النظيفة، الحوكمة الشفافة والتعاون التجاري الإقليمي.',
      note: criLoc ? criLoc.shortDesc : `${cname} (${regName}): ${p.condition === 'STABLE' ? 'وضع مستقر ونمو متواصل.' : 'تحديات إنسانية وتنموية.'}`
    };
  };

  window.SUPPORT_OPTIONS_I18N = {
    en: {
      reqEntities: [['registered_ngo', 'Registered Charity / NGO'], ['school_clinic', 'School / Clinic / Institution'], ['local_relief_team', 'Verified Local Relief Team']],
      conEntities: [['individual', 'Individual Donor / Volunteer'], ['foundation_ngo', 'Registered Foundation / NGO'], ['corporate', 'Corporate / Institutional Sponsor']],
      reqCats: ['Emergency Food & Clean Water', 'Medical Supplies & Clinics', 'Shelter & Displacement Relief', 'Education & Girls Schooling', 'Livelihoods & Youth Jobs', 'Clean Water & Solar Infrastructure'],
      conCats: ['Financial Grant / Relief Pledge', 'Education & Scholarship Sponsorship', 'Medical / Humanitarian Supplies', 'Skilled Volunteering (Medical/Tech/Legal)', 'Logistics, Solar & Rebuilding'],
      urgencies: [['CRITICAL_72H', 'Critical Emergency (< 72 Hours)'], ['URGENT_30D', 'Urgent Need (30 Days)'], ['REBUILDING', 'Medium-Term Rebuilding']],
      contacts: [['email', 'Official Email'], ['whatsapp', 'WhatsApp'], ['phone', 'Direct Phone Call']],
      phName: 'e.g. Dr. Tariq Mahmood', phOrgReq: 'Registered organization legal name', phOrgOpt: 'Optional for individuals',
      phCity: 'City / Region', phAmountReq: 'e.g. $25,000 USD', phAmountCon: 'e.g. $500/mo or 10 hrs/wk', phBenef: 'e.g. 1,200 families',
      phDescReq: 'Describe ground need & verification contacts...', phDescCon: 'Share how you want to contribute...',
      recBadge: 'VERIFIED INTAKE RECORDED', recAnother: 'Submit Another Entry', recInbox: 'View in Received Inbox →'
    },
    'roman-urdu': {
      reqEntities: [['registered_ngo', 'Registered Charity / NGO'], ['school_clinic', 'School / Clinic / Idara'], ['local_relief_team', 'Tasdeeq-Shuda Muqami Relief Team']],
      conEntities: [['individual', 'Infiradi Donor / Volunteer'], ['foundation_ngo', 'Registered Foundation / NGO'], ['corporate', 'Corporate / Idara Sponsor']],
      reqCats: ['Fauri Khana aur Saaf Pani', 'Dawaiyan aur Clinics', 'Panah aur Beghar Imdad', 'Taleem aur Larkiyon Ke Schools', 'Rozgar aur Hunar', 'Saaf Pani aur Solar Infrastructure'],
      conCats: ['Maali Grant / Relief Pledge', 'Taleem aur Scholarship Sponsorship', 'Medical / Imdadi Saman', 'Hunar / Volunteering (Medical/Tech/Legal)', 'Logistics, Solar aur Bahali'],
      urgencies: [['CRITICAL_72H', 'Fauri Emergency (< 72 Ghante)'], ['URGENT_30D', 'Zaroori (30 Din)'], ['REBUILDING', 'Bahali aur Tameer-e-Nau']],
      contacts: [['email', 'Official Email'], ['whatsapp', 'WhatsApp'], ['phone', 'Seedhi Phone Call']],
      phName: 'Maslan: Dr. Tariq Mahmood', phOrgReq: 'Registered tanzeem ka qanooni naam', phOrgOpt: 'Fard ke liye optional',
      phCity: 'Shehar / Ilaka', phAmountReq: 'Maslan: $25,000 USD', phAmountCon: 'Maslan: $500 mahana ya 10 ghante/hafta', phBenef: 'Maslan: 1,200 khandan',
      phDescReq: 'Zameeni zaroorat aur tasdeeq ke hawalay likhein...', phDescCon: 'Batayein aap kis tarah madad karna chahte hain...',
      recBadge: 'DARKHWAST MEHFOOZ HO GAYI', recAnother: 'Ek Aur Entry Jama Karein', recInbox: 'Mausool Inbox Dekhein →'
    },
    ur: {
      reqEntities: [['registered_ngo', 'رجسٹرڈ چیریٹی / این جی او'], ['school_clinic', 'اسکول / کلینک / ادارہ'], ['local_relief_team', 'تصدیق شدہ مقامی ریلیف ٹیم']],
      conEntities: [['individual', 'انفرادی معاون / رضاکار'], ['foundation_ngo', 'رجسٹرڈ فاؤنڈیشن / این جی او'], ['corporate', 'کارپوریٹ / ادارہ جاتی اسپانسر']],
      reqCats: ['ہنگامی خوراک اور صاف پانی', 'طبی سامان اور کلینکس', 'پناہ گاہ اور بے گھر افراد کی امداد', 'تعلیم اور لڑکیوں کے اسکول', 'روزگار اور ہنر', 'صاف پانی اور سولر انفراسٹرکچر'],
      conCats: ['مالی امداد / ریلیف وعدہ', 'تعلیم اور اسکالرشپ اسپانسرشپ', 'طبی و امدادی سامان', 'پیشہ ورانہ رضاکارانہ خدمات (طب/ٹیک/قانون)', 'لاجسٹکس، سولر اور بحالی'],
      urgencies: [['CRITICAL_72H', 'انتہائی ہنگامی (۷۲ گھنٹے سے کم)'], ['URGENT_30D', 'فوری ضرورت (۳۰ دن)'], ['REBUILDING', 'بحالی و تعمیرِ نو']],
      contacts: [['email', 'آفیشل ای میل'], ['whatsapp', 'واٹس ایپ'], ['phone', 'براہِ راست فون کال']],
      phName: 'مثلاً: ڈاکٹر طارق محمود', phOrgReq: 'رجسٹرڈ ادارے کا قانونی نام', phOrgOpt: 'فرد کے لیے اختیاری',
      phCity: 'شہر / علاقہ', phAmountReq: 'مثلاً: 25,000 ڈالر', phAmountCon: 'مثلاً: 500 ڈالر ماہانہ یا رضاکارانہ وقت', phBenef: 'مثلاً: 1,200 خاندان',
      phDescReq: 'زمینی ضرورت اور تصدیقی حوالے درج کریں...', phDescCon: 'وضاحت کریں کہ آپ کس طرح تعاون کرنا چاہتے ہیں...',
      recBadge: 'درخواست محفوظ ہو گئی', recAnother: 'ایک اور درخواست جمع کرائیں', recInbox: 'موصولہ ان باکس دیکھیں ←'
    },
    ar: {
      reqEntities: [['registered_ngo', 'جمعية خيرية / منظمة مسجلة'], ['school_clinic', 'مدرسة / عيادة / مؤسسة'], ['local_relief_team', 'فريق إغاثة محلي موثق']],
      conEntities: [['individual', 'مانح فردي / متطوع'], ['foundation_ngo', 'مؤسسة / منظمة مسجلة'], ['corporate', 'راعي شركات / مؤسسي']],
      reqCats: ['غذاء ومياه نظيفة عاجلة', 'إمدادات طبية وعيادات', 'مأوى وإغاثة النازحين', 'التعليم ومدارس الفتيات', 'سبل العيش ووظائف الشباب', 'بنية المياه والطاقة الشمسية'],
      conCats: ['منحة مالية / تعهد إغاثي', 'كفالة تعليم ومنح دراسية', 'إمدادات طبية وإنسانية', 'تطوع تخصصي (طب/تقنية/قانون)', 'لوجستيات وطاقة شمسية وإعمار'],
      urgencies: [['CRITICAL_72H', 'طوارئ قصوى (أقل من 72 ساعة)'], ['URGENT_30D', 'حاجة عاجلة (30 يوماً)'], ['REBUILDING', 'إعادة إعمار متوسطة المدى']],
      contacts: [['email', 'البريد الرسمي'], ['whatsapp', 'واتساب'], ['phone', 'اتصال هاتفي مباشر']],
      phName: 'مثال: د. طارق محمود', phOrgReq: 'الاسم القانوني للمنظمة المسجلة', phOrgOpt: 'اختياري للأفراد',
      phCity: 'المدينة / المنطقة', phAmountReq: 'مثال: 25,000 دولار', phAmountCon: 'مثال: 500 دولار شهرياً أو 10 ساعات أسبوعياً', phBenef: 'مثال: 1,200 أسرة',
      phDescReq: 'صف الاحتياج الميداني ومراجع التحقق...', phDescCon: 'وضح كيف ترغب في المساهمة...',
      recBadge: 'تم تسجيل الطلب بنجاح', recAnother: 'تقديم طلب آخر', recInbox: 'عرض في صندوق الوارد ←'
    }
  };
})();
