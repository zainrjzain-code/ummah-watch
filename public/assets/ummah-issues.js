/**
 * UMMAH WATCH — Dynamic "Core Issues of the Muslim Ummah" Intelligence Registry
 * Every metric dynamically computes from window.UMMAH_CRISES, window.UMMAH_COUNTRIES, and live UNHCR API data.
 * Whenever database or live API figures update, issue cards re-calculate and re-rank automatically.
 */

window.UMMAH_ISSUES = [
  {
    id: 'genocide-atrocities',
    severity: 'CRITICAL',
    image: './assets/crisis-urban.jpg',
    isos: ['PSE', 'SDN', 'MMR'],
    metricType: 'need',
    title: {
      en: 'Genocide, Mass Atrocities & War Crimes',
      'roman-urdu': 'Nasalkushi (Genocide) aur Jangi Jaraim',
      ur: 'نسل کشی اور جنگی جرائم',
      ar: 'الإبادة الجماعية وجرائم الحرب'
    },
    desc: {
      en: 'Active ICJ Genocide Convention proceedings, mass civilian killings, siege conditions, and documented atrocity warnings in Gaza, Darfur (Sudan), and Rakhine (Rohingya).',
      'roman-urdu': 'Gaza, Darfur (Sudan) aur Rohingya (Myanmar) mein ICJ genocide cases, shehri qatl-e-aam, mahasra aur jangi jaraim par UN aur alami adalati tahqeeqat.',
      ur: 'غزہ، دارفور (سوڈان) اور روہنگیا (میانمار) میں عالمی عدالتِ انصاف (ICJ) کے مقدمات، شہری ہلاکتیں اور محاصرہ۔',
      ar: 'قضايا محكمة العدل الدولية والانتهاكات الجسيمة بحق المدنيين والحصار في غزة ودارفور (السودان) والروهينغا.'
    },
    links: [
      { label: 'ICJ Genocide Convention Cases', url: 'https://www.icj-cij.org/cases' },
      { label: 'UN OHCHR Human Rights Reports', url: 'https://www.ohchr.org/en/hr-bodies' }
    ]
  },
  {
    id: 'famine-food',
    severity: 'CRITICAL',
    image: './assets/crisis-famine-arid.jpg',
    isos: ['SDN', 'AFG', 'YEM', 'SYR', 'PSE', 'SOM', 'TCD', 'MLI'],
    metricType: 'food',
    title: {
      en: 'Acute Famine, Hunger & Clean Water',
      'roman-urdu': 'Qahat, Bhook aur Saaf Pani Ka Bohran',
      ur: 'قحط، شدید بھوک اور صاف پانی کا بحران',
      ar: 'المجاعة والجوع الحاد وأزمة المياه'
    },
    desc: {
      en: 'IPC Phase 4–5 famine alerts and severe acute food insecurity driven by war blockades, currency collapse, and prolonged droughts across Sudan, Yemen, Afghanistan, Syria, Gaza, and the Sahel.',
      'roman-urdu': 'Jang, mahasray aur khushk-sali ki wajah se Sudan, Yemen, Afghanistan, Syria, Gaza aur Sahel mein croreon afraad qahat aur khane ki shadeed qillat ka shikar hain.',
      ur: 'جنگ، محاصرے اور خشک سالی کے باعث سوڈان، یمن، افغانستان، شام، غزہ اور ساحل میں کروڑوں افراد شدید غذائی قلت کا شکار ہیں۔',
      ar: 'تحذيرات مجاعة حادة وانعدام أمن غذائي نتيجة النزاعات والحصار والجفاف في السودان واليمن وأفغانستان وسوريا وغزة.'
    },
    links: [
      { label: 'WFP HungerMap LIVE', url: 'https://hungermap.wfp.org/' },
      { label: 'IPC Famine & Food Security Portal', url: 'https://www.ipcinfo.org/' }
    ]
  },
  {
    id: 'women-girls-rights',
    severity: 'CRITICAL',
    image: './assets/crisis-school-books.jpg',
    isos: ['AFG', 'SDN', 'PSE', 'YEM', 'SOM', 'TCD', 'MLI'],
    metricType: 'need',
    title: {
      en: 'Women’s & Girls’ Education, Health & Rights',
      'roman-urdu': 'Khawateen aur Larkiyon Ki Taleem, Sehat aur Huqooq',
      ur: 'خواتین اور لڑکیوں کی تعلیم، صحت اور حقوق',
      ar: 'تعليم المرأة والفتيات والصحة والحقوق'
    },
    desc: {
      en: 'Secondary and university schooling bans in Afghanistan (1.4M+ girls barred), collapsed maternal clinics in Gaza/Sudan/Yemen, and rural girls’ schooling gaps across the Sahel.',
      'roman-urdu': 'Afghanistan mein 14 lakh se zyada larkiyon par school/university pabandi, Gaza/Sudan/Yemen mein maternal hospitals ki tabahi, aur Sahel mein larkiyon ki taleem ka bohran.',
      ur: 'افغانستان میں ۱۴ لاکھ سے زائد لڑکیوں پر تعلیم کی پابندی، غزہ و سوڈان میں زچگی اسپتالوں کی تباہی اور دیہی علاقوں میں تعلیمی محرومی۔',
      ar: 'حظر التعليم الثانوي والجامعي للفتيات في أفغانستان وانهيار الرعاية الصحية للأمهات في مناطق النزاع بغزة والسودان واليمن.'
    },
    links: [
      { label: 'UNESCO Girls’ Education Monitor', url: 'https://www.unesco.org/en/gender-equality/education' },
      { label: 'UN Women Crisis Briefings', url: 'https://www.unwomen.org/en' }
    ]
  },
  {
    id: 'forced-displacement',
    severity: 'CRITICAL',
    image: './assets/crisis-camp-horizon.jpg',
    isos: ['SDN', 'SYR', 'AFG', 'PSE', 'SOM', 'LBN', 'TCD', 'MMR', 'BGD'],
    metricType: 'displaced',
    title: {
      en: 'Forced Displacement & Refugee Emergencies',
      'roman-urdu': 'Beghar Afraad aur Muhajirin Ka Bohran',
      ur: 'جبری نقل مکانی اور مہاجرین کا بحران',
      ar: 'النزوح القسري وأزمات اللاجئين'
    },
    desc: {
      en: 'Over 45M+ forcibly displaced people across tracked zones, led by Sudan (11.4M+), Syria (13M+), Afghanistan, Gaza (90% displaced), and 1M+ Rohingya refugees hosted in Bangladesh.',
      'roman-urdu': '4.5 crore se zyada log beghar: Sudan (1.14 crore+), Syria (1.3 crore+), Gaza (90% abadi beghar), Afghanistan aur Bangladesh camps mein 10 lakh Rohingya muhajirin.',
      ur: '۴.۵ کروڑ سے زائد جبری بے گھر افراد، جن میں سوڈان، شام، غزہ، افغانستان اور بنگلہ دیش میں مقیم روہنگیا مہاجرین سرفہرست ہیں۔',
      ar: 'أكثر من 45 مليون نازح ولاجئ في المناطق المرصودة، أبرزها السودان وسوريا وغزة وأفغانستان ومخيمات الروهينغا.'
    },
    links: [
      { label: 'UNHCR Operational Data Portal', url: 'https://data.unhcr.org/' },
      { label: 'UNHCR Refugee Data Finder', url: 'https://www.unhcr.org/refugee-statistics/' }
    ]
  },
  {
    id: 'minority-persecution',
    severity: 'SEVERE',
    image: './assets/card-crisis.jpg',
    isos: ['MMR', 'CHN', 'IND'],
    metricType: 'need',
    title: {
      en: 'Muslim Minority Persecution & Religious Freedom',
      'roman-urdu': 'Muslim Minorities Par Zulm aur Mazhabi Azadi',
      ur: 'مسلم اقلیتوں کے حقوق اور مذہبی آزادی',
      ar: 'اضطهاد الأقليات المسلمة والحرية الدينية'
    },
    desc: {
      en: 'Documented statelessness of Rohingya in Myanmar, UN OHCHR human rights concerns regarding Uyghurs in Xinjiang, and civic/property/Kashmir monitoring in India.',
      'roman-urdu': 'Myanmar mein Rohingya ki statelessness, Xinjiang (China) par UN OHCHR ki report, aur India/Kashmir mein Muslim minority huqooq aur mazhabi azadi ki nigrani.',
      ur: 'میانمار میں روہنگیا کی بے وطنی، سنکیانگ سے متعلق اقوام متحدہ کی رپورٹ، اور بھارت و کشمیر میں مسلم اقلیت کے شہری حقوق کی نگرانی۔',
      ar: 'انعدام جنسية الروهينغا في ميانمار وتقارير الأمم المتحدة حول شينجيانغ ومراقبة حقوق الأقلية المسلمة في الهند وكشمير.'
    },
    links: [
      { label: 'UN OHCHR Xinjiang Assessment', url: 'https://www.ohchr.org/en/documents/country-reports/ohchr-assessment-human-rights-concerns-xinjiang-uyghur-autonomous-region' },
      { label: 'UNHCR Rohingya Response', url: 'https://data.unhcr.org/en/situations/myanmar_refugees' }
    ]
  },
  {
    id: 'education-literacy',
    severity: 'SEVERE',
    image: './assets/crisis-school-books.jpg',
    isos: ['PAK', 'NGA', 'AFG', 'TCD', 'MLI', 'SOM', 'NER', 'BFA'],
    metricType: 'literacy',
    title: {
      en: 'Out-of-School Children & Literacy Deficit',
      'roman-urdu': 'School Se Bahar Bachay aur Taleem Ka Bohran',
      ur: 'اسکول سے باہر بچے اور شرح خواندگی کا خلا',
      ar: 'الأطفال خارج المدرسة وفجوة محو الأمية'
    },
    desc: {
      en: 'Roughly 60M children out of school across major nations, including 26M in Pakistan and acute literacy deficits below 45% in Chad, Mali, Afghanistan, Niger, and Somalia.',
      'roman-urdu': 'Taqreeban 6 crore bachay school se bahar hain: sirf Pakistan mein 2.6 crore, jabke Chad, Mali, Afghanistan, Niger aur Somalia mein literacy 45% se bhi kam hai.',
      ur: 'تقریباً ۶ کروڑ بچے اسکول سے باہر ہیں، جن میں پاکستان کے ۲.۶ کروڑ بچے اور چاڈ، مالی، افغانستان و صومالیہ میں کم شرح خواندگی شامل ہے۔',
      ar: 'نحو 60 مليون طفل خارج المدرسة بينهم 26 مليوناً في باكستان، وتدنّي محو الأمية دون 45% في تشاد ومالي وأفغانستان والصومال.'
    },
    links: [
      { label: 'UNESCO Institute for Statistics', url: 'https://uis.unesco.org/' },
      { label: 'UNICEF Education Data', url: 'https://data.unicef.org/topic/education/' }
    ]
  },
  {
    id: 'climate-water',
    severity: 'ELEVATED',
    image: './assets/crisis-flood-delta.jpg',
    isos: ['PAK', 'BGD', 'SOM', 'SDN', 'LBY', 'NER', 'IRQ'],
    metricType: 'need',
    title: {
      en: 'Climate Disasters, Floods & Water Scarcity',
      'roman-urdu': 'Sailab, Khushk-Sali aur Pani Ki Qillat',
      ur: 'موسمیاتی تباہی، سیلاب اور پانی کی قلت',
      ar: 'الكوارث المناخية والفيضانات وشح المياه'
    },
    desc: {
      en: 'Extreme monsoon mega-floods in Pakistan, rising delta waters in Bangladesh, severe drought-flood cycles in Somalia, and river depletion across Iraq and the Sahel.',
      'roman-urdu': 'Pakistan mein tabah-kun sailab, Bangladesh ke delta mein samundari pani ka khatra, Somalia mein qahat-o-sailab aur Iraq/Sahel mein daryaon ki khushk-sali.',
      ur: 'پاکستان میں تباہ کن سیلاب، بنگلہ دیش کے ڈیلٹا کو خطرات، صومالیہ میں خشک سالی اور عراق و ساحل میں پانی کی شدید قلت۔',
      ar: 'الفيضانات المدمرة في باكستان وارتفاع منسوب المياه في بنغلاديش وموجات الجفاف في الصومال وجفاف الأنهار في العراق.'
    },
    links: [
      { label: 'World Bank Climate Knowledge Portal', url: 'https://climateknowledgeportal.worldbank.org/' },
      { label: 'UN OCHA Humanitarian Action', url: 'https://humanitarianaction.info/' }
    ]
  },
  {
    id: 'jobs-economic-debt',
    severity: 'ELEVATED',
    image: './assets/crisis-relief.jpg',
    isos: ['NGA', 'PAK', 'BGD', 'EGY', 'LBN', 'SDN', 'IRQ', 'TUN'],
    metricType: 'jobs',
    title: {
      en: 'Youth Unemployment, Inflation & Debt Pressure',
      'roman-urdu': 'Naujawanon Ki Berozgari, Mehangai aur Qarzay',
      ur: 'نوجوانوں کی بے روزگاری، مہنگائی اور قرضوں کا دباؤ',
      ar: 'بطالة الشباب والتضخم وضغط الديون'
    },
    desc: {
      en: 'High youth unemployment, banking/currency shocks in Lebanon, Egypt, Pakistan, and Tunisia, and urgent need for 48M+ sustainable jobs across fast-growing Muslim-majority nations.',
      'roman-urdu': 'Lebanon, Egypt, Pakistan aur Tunisia mein mehangai aur currency dabao, aur tezi se barhti naujawan abadi ke liye 4.8 crore+ nayi jobs ki fauri zaroorat.',
      ur: 'لبنان، مصر، پاکستان اور تیونس میں مہنگائی اور کرنسی کا دباؤ، اور بڑھتی ہوئی نوجوان آبادی کے لیے ۴.۸ کروڑ سے زائد ملازمتوں کی ضرورت۔',
      ar: 'ارتفاع بطالة الشباب وأزمات العملة والتضخم في لبنان ومصر وباكستان وتونس والحاجة العاجلة لخلق أكثر من 48 مليون وظيفة.'
    },
    links: [
      { label: 'ILO World Employment Outlook', url: 'https://www.ilo.org/research-and-publications' },
      { label: 'World Bank Economic Indicators', url: 'https://data.worldbank.org/' }
    ]
  }
];
