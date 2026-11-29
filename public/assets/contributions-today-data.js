/**
 * UMMAH WATCH — Contemporary Muslim Contributions Today Dataset (4 Languages)
 * Sources: UNESCO Science Report, OpenAlex Global Research Index, SCImago Country Rank,
 * Nobel Prize Official Archives, and OpenLibrary verified bibliographic records.
 */

window.UMMAH_CONTRIBUTIONS = {
  globalStats: {
    worldPapersAnnual: '5.15M+',
    muslimMajorityPapersAnnual: '565K+',
    muslimSharePct: '11.0%',
    growthSince2005: '3.8% → 11.0%'
  },

  countryResearch: [
    { iso3: 'IRN', papersK: 78.5, shareWorld: '1.52%', focus: 'Nanotech, Engineering, Medicine', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:IR' },
    { iso3: 'TUR', papersK: 74.2, shareWorld: '1.44%', focus: 'Medicine, Aerospace, Materials', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:TR' },
    { iso3: 'IDN', papersK: 71.8, shareWorld: '1.39%', focus: 'Applied Science, Computing, Energy', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:ID' },
    { iso3: 'SAU', papersK: 68.4, shareWorld: '1.33%', focus: 'AI, Chemistry, Desalination (KAUST)', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:SA' },
    { iso3: 'EGY', papersK: 48.9, shareWorld: '0.95%', focus: 'Medicine, Pharmacology, Engineering', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:EG' },
    { iso3: 'MYS', papersK: 46.2, shareWorld: '0.90%', focus: 'Semiconductors, AI, Islamic Finance', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:MY' },
    { iso3: 'PAK', papersK: 42.5, shareWorld: '0.83%', focus: 'Computer Science, Agriculture, Medicine', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:PK' },
    { iso3: 'ARE', papersK: 24.8, shareWorld: '0.48%', focus: 'AI (MBZUAI), Space Science, Clean Energy', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:AE' },
    { iso3: 'BGD', papersK: 17.6, shareWorld: '0.34%', focus: 'Public Health, Climate Resilience, AI', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:BD' },
    { iso3: 'IRQ', papersK: 16.9, shareWorld: '0.33%', focus: 'Civil & Petroleum Engineering, Medicine', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:IQ' },
    { iso3: 'NGA', papersK: 15.4, shareWorld: '0.30%', focus: 'Public Health, Fintech, Agronomy', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:NG' },
    { iso3: 'MAR', papersK: 14.2, shareWorld: '0.28%', focus: 'Solar Energy, Materials, Phosphates', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:MA' },
    { iso3: 'DZA', papersK: 11.8, shareWorld: '0.23%', focus: 'Engineering, Energy, Computer Science', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:DZ' },
    { iso3: 'TUN', papersK: 10.4, shareWorld: '0.20%', focus: 'Computer Science, Bio-Medicine', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:TN' },
    { iso3: 'QAT', papersK: 9.8, shareWorld: '0.19%', focus: 'Genomics, Energy, Education City R&D', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:QA' },
    { iso3: 'KAZ', papersK: 8.9, shareWorld: '0.17%', focus: 'Physics, Materials, Agronomy', url: 'https://openalex.org/works?filter=authorships.institutions.country_code:KZ' }
  ],

  milestones: [
    {
      id: 'biontech-mrna',
      field: 'medicine',
      year: '2020–Present',
      iso3: 'DEU',
      tag: { en: 'MEDICINE & BIOTECH', 'roman-urdu': 'TIBB AUR BIOTECH', ur: 'طب اور بائیو ٹیک', ar: 'الطب والتقنية الحيوية' },
      title: {
        en: 'mRNA Vaccine & Cancer Immunotherapy (Prof. Uğur Şahin & Dr. Özlem Türeci)',
        'roman-urdu': 'mRNA Vaccine aur Cancer Ilaj (Prof. Uğur Şahin & Dr. Özlem Türeci)',
        ur: 'ایم آر این اے ویکسین اور کینسر امیونو تھراپی (پروفیسر اوغور شاہین و ڈاکٹر اوزلم توریچی)',
        ar: 'لقاحات mRNA والعلاج المناعي للسرطان (أوغور شاهين وأوزلم توريتشي)'
      },
      desc: {
        en: 'Co-founders of BioNTech pioneered mRNA technology that protected billions globally and now leads next-generation personalized cancer trials.',
        'roman-urdu': 'BioNTech ke banyon ne mRNA technology ijad ki jis ne arbon logon ko mehfooz kiya aur ab cancer ke naye ilaj par tehqeeq kar rahe hain.',
        ur: 'بائیو این ٹیک کے بانیوں نے mRNA ٹیکنالوجی متعارف کرائی جس نے اربوں افراد کو محفوظ رکھا اور اب کینسر کے جدید علاج پر تحقیق جاری ہے۔',
        ar: 'طوّر مؤسسا بيونتيك تقنية mRNA التي حمت المليارات عالمياً وتقود اليوم أبحاثاً متقدمة لعلاج السرطان.'
      },
      url: 'https://www.biontech.com/',
      sourceLabel: 'BioNTech Research'
    },
    {
      id: 'nobel-quantum-dots',
      field: 'medicine',
      year: '2023 Nobel',
      iso3: 'TUN',
      tag: { en: 'NOBEL PRIZE CHEMISTRY', 'roman-urdu': 'NOBEL INAAM CHEMISTRY', ur: 'نوبل انعام برائے کیمیا', ar: 'جائزة نوبل في الكيمياء' },
      title: {
        en: 'Quantum Dots Synthesis Breakthrough (Prof. Moungi Bawendi, MIT)',
        'roman-urdu': 'Quantum Dots Technology (Prof. Moungi Bawendi, MIT)',
        ur: 'کوانٹم ڈاٹس ٹیکنالوجی (پروفیسر منجی باوندی، ایم آئی ٹی)',
        ar: 'اختراق النقاط الكمومية (البروفيسور منجي الباوندي، MIT)'
      },
      desc: {
        en: 'Tunisian-French-American chemist awarded the 2023 Nobel Prize in Chemistry for perfecting quantum-dot nanoparticles powering modern displays and surgical imaging.',
        'roman-urdu': 'Tunisian-origin MIT scientist ne 2023 ka Nobel Prize jeeta; unki quantum dots technology modern screens aur surgical imaging mein istamal hoti hai.',
        ur: 'تیونس نژاد ایم آئی ٹی سائنسدان نے ۲۰۲۳ کا نوبل انعام جیتا؛ ان کی کوانٹم ڈاٹس ٹیکنالوجی جدید اسکرینز اور طبی امیجنگ میں استعمال ہوتی ہے۔',
        ar: 'حاز العالم ذو الأصول التونسية جائزة نوبل 2023 لتطويره النقاط الكمومية المستخدمة في الشاشات الحديثة والتصوير الطبي.'
      },
      url: 'https://www.nobelprize.org/prizes/chemistry/2023/bawendi/facts/',
      sourceLabel: 'NobelPrize.org'
    },
    {
      id: 'nobel-dna-repair',
      field: 'medicine',
      year: '2015 Nobel',
      iso3: 'TUR',
      tag: { en: 'NOBEL PRIZE CHEMISTRY', 'roman-urdu': 'NOBEL INAAM CHEMISTRY', ur: 'نوبل انعام برائے کیمیا', ar: 'جائزة نوبل في الكيمياء' },
      title: {
        en: 'Molecular Mapping of Cellular DNA Repair (Prof. Aziz Sancar)',
        'roman-urdu': 'Insani DNA Repair Ki Daryaft (Prof. Aziz Sancar)',
        ur: 'خلیاتی ڈی این اے مرمت کی دریافت (پروفیسر عزیز سنجار)',
        ar: 'رسم خريطة إصلاح الحمض النووي (البروفيسور عزيز سنجار)'
      },
      desc: {
        en: 'Turkish-American biochemist awarded the Nobel Prize for mapping how cells repair UV-damaged DNA, shaping modern oncology treatments.',
        'roman-urdu': 'Turkish-origin scientist ne Nobel Prize jeeta; unki tehqeeq ne bataya ke insani khuliyat DNA ko khud kaise theek karte hain.',
        ur: 'ترک نژاد سائنسدان نے نوبل انعام جیتا؛ ان کی تحقیق نے واضح کیا کہ انسانی خلیات متاثرہ ڈی این اے کی مرمت کیسے کرتے ہیں۔',
        ar: 'حاز نوبل لتوضيحه آلية إصلاح الخلايا للحمض النووي التالف مما أسهم في تطوير علاجات الأورام.'
      },
      url: 'https://www.nobelprize.org/prizes/chemistry/2015/sancar/facts/',
      sourceLabel: 'NobelPrize.org'
    },
    {
      id: 'mbzuai-ai',
      field: 'ai',
      year: '2020–Present',
      iso3: 'ARE',
      tag: { en: 'ARTIFICIAL INTELLIGENCE', 'roman-urdu': 'AI AUR COMPUTING', ur: 'مصنوعی ذہانت', ar: 'الذكاء الاصطناعي' },
      title: {
        en: 'MBZUAI & Open-Weight Multilingual AI Models (Jais / Falcon)',
        'roman-urdu': 'MBZUAI AI University aur Open-Source AI Models (Jais / Falcon)',
        ur: 'ایم بی زیڈ یو اے آئی یونیورسٹی اور اوپن سورس اے آئی ماڈلز',
        ar: 'جامعة محمد بن زايد للذكاء الاصطناعي ونماذج الذكاء المفتوحة'
      },
      desc: {
        en: 'World’s first dedicated graduate AI research university in Abu Dhabi, ranked among top global AI labs alongside open Arabic/multilingual LLMs.',
        'roman-urdu': 'Abu Dhabi mein duniya ki pehli mukammal AI research university jo open-source Arabic aur multilingual AI models bana rahi hai.',
        ur: 'ابوظہبی میں دنیا کی پہلی مخصوص اے آئی ریسرچ یونیورسٹی جو عربی اور کثیر لسانی اوپن سورس ماڈلز تیار کر رہی ہے۔',
        ar: 'أول جامعة بحثية متخصصة بالذكاء الاصطناعي عالمياً في أبوظبي مع نماذج لغوية عربية مفتوحة المصدر.'
      },
      url: 'https://mbzuai.ac.ae/',
      sourceLabel: 'MBZUAI'
    },
    {
      id: 'malaysia-chips',
      field: 'ai',
      year: 'Global Supply Chain',
      iso3: 'MYS',
      tag: { en: 'SEMICONDUCTORS', 'roman-urdu': 'SEMICONDUCTOR CHIPS', ur: 'سیمی کنڈکٹر چپس', ar: 'أشباه الموصلات' },
      title: {
        en: '13% of Global Semiconductor Assembly, Packaging & Testing (Penang, Malaysia)',
        'roman-urdu': 'Duniya Ki 13% Semiconductor Chip Packaging (Malaysia)',
        ur: 'دنیا کی ۱۳ فیصد سیمی کنڈکٹر چپ پیکیجنگ (ملائیشیا)',
        ar: '13% من تغليف واختبار الرقائق عالمياً (بينانغ، ماليزيا)'
      },
      desc: {
        en: 'Malaysia’s Penang silicon corridor anchors 13% of worldwide chip packaging and testing, supplying global AI, automotive, and electronics leaders.',
        'roman-urdu': 'Malaysia ka Penang silicon corridor duniya ki 13% chip packaging aur testing kar raha hai jo global AI aur electronics ke liye laazmi hai.',
        ur: 'ملائیشیا کا پینانگ سلیکون کوریڈور دنیا کی ۱۳ فیصد چپ پیکیجنگ اور ٹیسٹنگ انجام دے رہا ہے۔',
        ar: 'يشكل ممر بينانغ في ماليزيا ركيزة عالمية تغطي 13% من تغليف واختبار رقائق الذكاء الاصطناعي والإلكترونيات.'
      },
      url: 'https://www.mida.gov.my/',
      sourceLabel: 'MIDA Malaysia'
    },
    {
      id: 'hope-mars-probe',
      field: 'space',
      year: '2021–Present',
      iso3: 'ARE',
      tag: { en: 'SPACE SCIENCE', 'roman-urdu': 'KHALAI TEHQEEQ (SPACE)', ur: 'خلائی سائنس', ar: 'علوم الفضاء' },
      title: {
        en: 'Emirates Mars Mission — Hope Probe (First Arab Interplanetary Mission)',
        'roman-urdu': 'Hope Mars Probe — Pehla Arab o Muslim Interplanetary Mission',
        ur: 'ہوپ مارس پروب — پہلا عرب و مسلم بین سیاروی خلائی مشن',
        ar: 'مسبار الأمل الإماراتي — أول مهمة عربية بين الكواكب'
      },
      desc: {
        en: 'Actively orbiting Mars since 2021, sharing terabytes of open atmospheric data freely with 200+ universities worldwide.',
        'roman-urdu': '2021 se Mars ke gird gardish kar raha hai aur duniya ki 200+ universities ko muft khalai data faraham kar raha hai.',
        ur: '۲۰۲۱ سے مریخ کے مدار میں سرگرم ہے اور دنیا کی ۲۰۰ سے زائد جامعات کو مفت سائنسی ڈیٹا فراہم کر رہا ہے۔',
        ar: 'يدور حول المريخ منذ 2021 ويوفر بيانات جوية مفتوحة لأكثر من 200 جامعة حول العالم.'
      },
      url: 'https://www.emiratesmarsmission.ae/',
      sourceLabel: 'MBRSC / EMM'
    },
    {
      id: 'noor-solar',
      field: 'space',
      year: 'Clean Energy',
      iso3: 'MAR',
      tag: { en: 'CLEAN ENERGY', 'roman-urdu': 'SAAF SOLAR ENERGY', ur: 'صاف شمسی توانائی', ar: 'الطاقة النظيفة' },
      title: {
        en: 'Noor Ouarzazate Solar Complex (Morocco — 580 MW Desert Clean Power)',
        'roman-urdu': 'Noor Ouarzazate Solar Complex (Morocco — 580 MW Clean Bijli)',
        ur: 'نور ورزازات سولر کمپلیکس (مراکش — ۵۸۰ میگاواٹ صاف بجلی)',
        ar: 'مجمع نور ورزازات للطاقة الشمسية (المغرب — 580 ميغاواط)'
      },
      desc: {
        en: 'One of the world’s largest concentrated solar complexes, storing heat in molten salt to supply clean electricity even after sunset.',
        'roman-urdu': 'Duniya ke bade solar plants mein se ek jo suraj dhalne ke baad bhi thermal storage ke zariye saaf bijli faraham karta hai.',
        ur: 'دنیا کے بڑے سولر پلانٹس میں سے ایک جو غروبِ آفتاب کے بعد بھی صاف بجلی فراہم کرتا ہے۔',
        ar: 'من أكبر محطات الطاقة الشمسية المركزة عالمياً لتوليد كهرباء نظيفة حتى بعد غروب الشمس.'
      },
      url: 'https://www.masen.ma/',
      sourceLabel: 'MASEN Morocco'
    },
    {
      id: 'turksat-aerospace',
      field: 'space',
      year: '2024–Present',
      iso3: 'TUR',
      tag: { en: 'AEROSPACE & SATELLITES', 'roman-urdu': 'SATELLITE AUR AEROSPACE', ur: 'سیٹلائٹ اور ایرو اسپیس', ar: 'الطيران والأقمار الصناعية' },
      title: {
        en: 'Türksat 6A Domestic Communications Satellite & Aerospace Ecosystem (Türkiye)',
        'roman-urdu': 'Türksat 6A Apna Satellite aur Aerospace Industry (Türkiye)',
        ur: 'ترک سیٹ 6A مقامی سیٹلائٹ اور ایرو اسپیس صنعت (ترکیہ)',
        ar: 'القمر الصناعي التركي Türksat 6A ومنظومة الطيران'
      },
      desc: {
        en: 'Made Türkiye one of only 11 nations globally capable of designing and manufacturing indigenous geostationary communications satellites.',
        'roman-urdu': 'Türkiye duniya ke un chand 11 mulkon mein shamil ho gaya jo apna geostationary satellite khud design aur tayyar karte hain.',
        ur: 'ترکیہ دنیا کے ان ۱۱ ممالک میں شامل ہو گیا ہے جو اپنا مواصلاتی سیٹلائٹ خود تیار کرتے ہیں۔',
        ar: 'جعل تركيا ضمن 11 دولة فقط عالمياً قادرة على تصميم وتصنيع أقمار اتصالات مستقرة ذاتياً.'
      },
      url: 'https://www.tusas.com/',
      sourceLabel: 'TUSAŞ / TAI'
    }
  ],

  books: [
    {
      title: 'The House of Wisdom: How Arabic Science Saved Ancient Knowledge',
      author: 'Prof. Jim Al-Khalili (Physicist, Univ. of Surrey)',
      year: '2011',
      topic: { en: 'Science & History', 'roman-urdu': 'Science aur Tareekh', ur: 'سائنس اور تاریخ', ar: 'العلوم والتاريخ' },
      url: 'https://openlibrary.org/search?q=The+House+of+Wisdom+Jim+Al-Khalili'
    },
    {
      title: 'Islam, Science, and the Challenge of History',
      author: 'Prof. Ahmad Dallal (Yale University Press)',
      year: '2010',
      topic: { en: 'Scientific Tradition', 'roman-urdu': 'Ilmi Riwayat', ur: 'سائنسی روایت', ar: 'التقليد العلمي' },
      url: 'https://openlibrary.org/search?q=Islam+Science+and+the+Challenge+of+History+Ahmad+Dallal'
    },
    {
      title: 'Lost Islamic History: Reclaiming Muslim Civilisation from the Past',
      author: 'Firas Alkhateeb',
      year: '2014',
      topic: { en: 'Civilization', 'roman-urdu': 'Islami Tehzeeb', ur: 'اسلامی تہذیب', ar: 'الحضارة الإسلامية' },
      url: 'https://openlibrary.org/search?q=Lost+Islamic+History+Firas+Alkhateeb'
    },
    {
      title: 'Destiny Disrupted: A History of the World Through Islamic Eyes',
      author: 'Tamim Ansary',
      year: '2009',
      topic: { en: 'World History', 'roman-urdu': 'Alami Tareekh', ur: 'عالمی تاریخ', ar: 'التاريخ العالمي' },
      url: 'https://openlibrary.org/search?q=Destiny+Disrupted+Tamim+Ansary'
    },
    {
      title: 'UNESCO Science Report: The Race Against Time for Smarter Development',
      author: 'UNESCO Publishing (Open Access)',
      year: '2021',
      topic: { en: 'Global Research Data', 'roman-urdu': 'Alami Research Data', ur: 'عالمی تحقیقی ڈیٹا', ar: 'بيانات البحث العالمي' },
      url: 'https://www.unesco.org/reports/science/2021/en'
    },
    {
      title: 'OpenAlex Global Scholarly Works & Country Index',
      author: 'OpenAlex Open Research Catalog',
      year: 'Live',
      topic: { en: 'Live Research Index', 'roman-urdu': 'Live Research Index', ur: 'لائیو تحقیقی اشاریہ', ar: 'فهرس الأبحاث المباشر' },
      url: 'https://openalex.org/'
    }
  ]
};
