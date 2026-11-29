/**
 * UMMAH WATCH — Enriched 70-Country Intelligence Registry + Ummah Synergy & Gap Matcher
 * Adds per-country:
 *   - Natural & Strategic Resources
 *   - Government Structure & Institutional Leadership (2025–2026 Reference)
 *   - Relevant Documentary Editorial Imagery
 *   - Ummah Synergy Engine (Left: Countries Facing Need ↔ Right: Partner Countries With Capacity to Fulfill It)
 */

window.COUNTRY_PROFILES_META = {
  PAK: {
    capital: 'Islamabad',
    govType: 'Federal Parliamentary Republic',
    leader: 'PM Shehbaz Sharif · Pres. Asif Ali Zardari (Ref)',
    resources: 'Indus fertile plains (wheat, rice, cotton), Thar coal, Reko Diq copper & gold, Himalayan rock salt, hydropower, 240M+ young human capital & software talent',
    languages: 'Urdu, English, Punjabi, Pashto, Sindhi, Balochi',
    sectors: 'Agriculture, Textiles, IT & Software Exports, Pharmaceuticals, Remittances',
    universities: 'NUST, LUMS, Aga Khan University, Quaid-i-Azam University, COMSATS',
    image: './assets/crisis-flood-delta.jpg',
    mutualAsset: 'Massive English-fluent engineering/IT youth talent, world-class medical workforce, and strategic rice/textile production.',
    heritage: 'Historic centers of Islamic scholarship across Lahore, Multan, Thatta, and Peshawar; birthplace of Allama Muhammad Iqbal and rich South Asian literary and architectural traditions.',
    strengths: 'World’s 2nd largest Muslim population (~233M), fast-growing software/freelance engineering talent, world-renowned medical diaspora, and strategic Asian trade corridor.',
    challenges: 'Roughly 26M out-of-school children, severe monsoon climate flood exposure, inflation, and the need to create 6.8M+ sustainable youth jobs.',
    solutions: 'Girls’ primary schooling expansion, flood-resilient water storage, solar microgrids, and vocational STEM training.'
  },
  IDN: {
    capital: 'Jakarta',
    govType: 'Unitary Presidential Republic',
    leader: 'Pres. Prabowo Subianto (Ref)',
    resources: 'World’s #1 Nickel reserves, Tin, Coal, Natural Gas, Palm Oil, Geothermal energy, strategic Malacca maritime trade corridor',
    languages: 'Indonesian (Bahasa Indonesia)',
    sectors: 'Manufacturing, Digital Economy, Nickel & EV Minerals, Agriculture, Maritime Trade',
    universities: 'University of Indonesia (UI), Bandung Institute of Technology (ITB), Gadjah Mada University',
    image: './assets/hero-backdrop.jpg',
    mutualAsset: 'G20 industrial scale, EV/nickel supply chains, and Southeast Asia’s largest digital startup market.',
    heritage: 'World’s largest Muslim-majority nation (~242M); Islam spread peacefully via maritime trade and scholarly networks (Wali Songo), blending deep Pesantren education with Nusantara architecture.',
    strengths: 'G20 economy ($1.37T GDP), 96% adult literacy, Southeast Asia’s largest digital startup ecosystem, and democratic institutional stability.',
    challenges: 'Archipelago infrastructure gaps, coastal sea-level vulnerability, and scaling high-skill manufacturing jobs.',
    solutions: 'Green industrial processing, maritime connectivity, and university R&D partnerships across ASEAN.'
  },
  PSE: {
    capital: 'Jerusalem (Al-Quds) / Ramallah (Admin)',
    govType: 'Semi-Presidential Authority (Under Occupation / Conflict)',
    leader: 'Pres. Mahmoud Abbas · PM Mohammad Mustafa (PA Ref)',
    resources: 'Olive groves & Mediterranean agriculture, Gaza Marine offshore natural gas field, Jerusalem limestone, extraordinary 97.7% literate human capital',
    languages: 'Arabic',
    sectors: 'Services, Olive Agriculture, Technology & Remote Engineering, Crafts',
    universities: 'Birzeit University, An-Najah National University, Islamic University of Gaza (severely damaged)',
    image: './assets/crisis-urban.jpg',
    mutualAsset: 'One of the highest literacy rates globally (97.7%) and a deeply skilled medical, academic, and engineering workforce.',
    heritage: 'Home to Al-Masjid Al-Aqsa, the third holiest site in Islam and first Qiblah, alongside centuries of scholarship in Jerusalem, Hebron (Al-Khalil), Nablus, and Gaza.',
    strengths: 'Extraordinary 97.7% adult literacy, academic resilience, and a highly educated medical and engineering diaspora.',
    challenges: 'Severe active humanitarian emergency, mass displacement of ~90% of Gaza’s population, destruction of hospitals and universities, and acute siege conditions.',
    solutions: 'Immediate humanitarian corridors, medical/surgical reconstruction, emergency remote university continuity, and ICJ legal accountability.'
  },
  SDN: {
    capital: 'Khartoum (Port Sudan temporary admin)',
    govType: 'Transitional Military / Active Civil Conflict',
    leader: 'Gen. Abdel Fattah al-Burhan (SAF · Contested in Conflict)',
    resources: '80M hectares of fertile Nile arable land, world’s #1 Gum Arabic producer (~70% global supply), Gold, Livestock, Red Sea coastline',
    languages: 'Arabic, English',
    sectors: 'Agriculture, Livestock, Gum Arabic, Gold',
    universities: 'University of Khartoum, Sudan University of Science & Technology',
    image: './assets/crisis-famine-arid.jpg',
    mutualAsset: 'Africa’s potential breadbasket: vast fertile Nile farmland capable of feeding the Arab and African regions once peace returns.',
    heritage: 'Centuries-old Nile Valley and Darfur Islamic scholarship (Khalwa schools), historic Funj and Darfur sultanates, and deep Arabic-African intellectual bridges.',
    strengths: 'Vast arable Nile agricultural land, rich livestock resources, and a highly capable medical and engineering professional class.',
    challenges: 'World’s largest internal displacement crisis (11.4M+), acute famine warnings across Darfur and Kordofan, and shattered healthcare infrastructure.',
    solutions: 'Cross-border WFP food corridors, protection of civilian towns, emergency clinics, and displaced student schooling.'
  },
  SAU: {
    capital: 'Riyadh',
    govType: 'Unitary Monarchy (Council of Ministers)',
    leader: 'King Salman bin Abdulaziz · Crown Prince & PM Mohammed bin Salman (Ref)',
    resources: '17% of world’s proven oil reserves, Natural Gas, high-yield solar irradiance, $2.5T estimated critical minerals, sovereign capital & Hajj/Umrah stewardship',
    languages: 'Arabic',
    sectors: 'Energy, Petrochemicals, Logistics, Renewable Energy, AI & Cloud, Religious Tourism',
    universities: 'KAUST, King Saud University, KFUPM',
    image: './assets/hero-backdrop.jpg',
    mutualAsset: 'Major sovereign capital, world-class desalination & solar engineering, IsDB headquarters, and KSrelief humanitarian logistics.',
    heritage: 'Custodian of the Two Holy Mosques in Makkah Al-Mukarramah and Al-Madinah Al-Munawwarah, the spiritual heart of global Islam.',
    strengths: 'G20 economy ($1.07T GDP), 97.6% literacy, major R&D investments (KAUST), solar/hydrogen transition, and leading humanitarian donor via KSrelief.',
    challenges: 'Economic diversification beyond hydrocarbons, arid water desalination sustainability, and private-sector youth employment.',
    solutions: 'Clean-tech desalination, sovereign STEM scholarships, and cross-regional development financing via Islamic Development Bank.'
  },
  TUR: {
    capital: 'Ankara',
    govType: 'Unitary Presidential Republic',
    leader: 'Pres. Recep Tayyip Erdoğan (Ref)',
    resources: 'World’s #1 Boron reserves, industrial manufacturing base, fertile Anatolian agriculture, hydropower, Bosphorus maritime bridge between Asia & Europe',
    languages: 'Turkish',
    sectors: 'Automotive, Aerospace & Defense, Textiles, Electronics, Construction, Tourism',
    universities: 'METU, Istanbul Technical Univ., Boğaziçi Univ., Koç Univ.',
    image: './assets/hero-backdrop.jpg',
    mutualAsset: 'Advanced industrial engineering, construction, agricultural machinery, aerospace, and global humanitarian capacity (TİKA / AFAD).',
    heritage: 'Historic legacy of Seljuk and Ottoman science, architecture (Mimar Sinan), hospitals (Darüşşifa), and Istanbul’s centuries-old libraries.',
    strengths: '$1.11T industrial economy, 96.7% literacy, advanced aerospace/engineering exports, and hosting over 3M refugees.',
    challenges: 'Managing inflation stabilization, seismic resilience across Anatolia, and youth job creation.',
    solutions: 'High-tech industrial exports, earthquake-safe urban engineering, and renewable energy expansion.'
  },
  EGY: {
    capital: 'Cairo',
    govType: 'Unitary Semi-Presidential Republic',
    leader: 'Pres. Abdel Fattah el-Sisi · PM Mostafa Madbouly (Ref)',
    resources: 'Suez Canal global maritime corridor, Eastern Mediterranean natural gas (Zohr field), Nile Delta agriculture, solar belt (Benban), 110M+ workforce',
    languages: 'Arabic',
    sectors: 'Suez Canal Logistics, Manufacturing, Agriculture, Tourism, Renewable Energy, IT Outsourcing',
    universities: 'Al-Azhar University (970 CE), Cairo University, AUC, Zewail City of Science & Tech',
    image: './assets/card-knowledge.jpg',
    mutualAsset: 'Al-Azhar global scholarship network, Nile engineering talent, medical graduates, and Mediterranean–Red Sea logistics.',
    heritage: 'Home to Al-Azhar, one of the world’s oldest continuously operating Islamic universities, alongside Fatimid, Ayyubid, and Mamluk landmarks.',
    strengths: 'Strategic global maritime corridor, largest Arab population (~98M Muslims), major regional university and medical base.',
    challenges: 'Currency and inflation pressures, Red Sea transit shocks, Nile water security, and creating 3.9M+ youth jobs.',
    solutions: 'Export-oriented industry, solar energy, digital engineering hubs, and technical education.'
  },
  MYS: {
    capital: 'Kuala Lumpur (Admin: Putrajaya)',
    govType: 'Federal Constitutional Monarchy & Parliamentary Democracy',
    leader: 'King Sultan Ibrahim · PM Anwar Ibrahim (Ref)',
    resources: '13% of global semiconductor chip packaging, LNG & Petroleum, Palm Oil, Tin, Tropical timber, world #1 Islamic Finance ecosystem',
    languages: 'Malay (Bahasa Melayu), English, Chinese, Tamil',
    sectors: 'Semiconductors & Electronics, Islamic Finance, Palm Oil, Clean Tech',
    universities: 'Universiti Malaya (UM), UTM, IIUM (International Islamic University Malaysia)',
    image: './assets/card-science.jpg',
    mutualAsset: 'Semiconductor supply-chain leadership, world-standard Islamic banking/Sukuk expertise, and top international universities.',
    heritage: 'Historic Malacca Sultanate maritime scholarly hub bridging South Asia, Arabia, and the Malay Archipelago.',
    strengths: 'Global leader in Islamic finance and halal standards, major global semiconductor hub, 95.7% literacy, and institutional stability.',
    challenges: 'Moving up from chip assembly into advanced wafer design and climate flood resilience.',
    solutions: 'High-value semiconductor R&D, cross-border Islamic fintech, and regional scholarship programs.'
  },
  ARE: {
    capital: 'Abu Dhabi',
    govType: 'Federal Elective Constitutional Monarchy (7 Emirates)',
    leader: 'Pres. Sheikh Mohamed bin Zayed · PM Sheikh Mohammed bin Rashid (Ref)',
    resources: 'Petroleum & Natural Gas, world-leading aviation & maritime ports (Jebel Ali), sovereign wealth capital, solar & nuclear clean energy, AI compute hubs',
    languages: 'Arabic, English',
    sectors: 'Aviation & Maritime Logistics, Finance, AI & Space Science, Clean Energy, Trade',
    universities: 'MBZUAI (AI University), Khalifa University, NYU Abu Dhabi, UAE University',
    image: './assets/card-science.jpg',
    mutualAsset: 'Global humanitarian logistics hub (Dubai International Humanitarian City), AI university fellowships, and clean-tech capital.',
    heritage: 'Gulf maritime heritage transformed into a global crossroads of architecture, trade, and Arab space exploration (Hope Mars Probe).',
    strengths: '$504B diversified economy, 98.1% literacy, world’s first dedicated AI research university (MBZUAI), and global trade anchor.',
    challenges: 'Extreme summer heat adaptation, desalination energy footprint, and long-term talent retention.',
    solutions: 'Solar/nuclear clean energy, open-source AI research, and global humanitarian logistics.'
  },
  QAT: {
    capital: 'Doha',
    govType: 'Unitary Monarchy',
    leader: 'Emir Sheikh Tamim bin Hamad Al Thani · PM Sheikh Mohammed bin Abdulrahman (Ref)',
    resources: 'World’s 3rd largest Natural Gas reserves (North Field LNG), Sovereign Investment Authority, Education City global research hub',
    languages: 'Arabic, English',
    sectors: 'LNG Energy, Finance, Higher Education & Research, Aviation, Diplomacy',
    universities: 'Qatar University, Hamad Bin Khalifa University (Education City)',
    image: './assets/card-science.jpg',
    mutualAsset: 'High-impact conflict mediation diplomacy, Education Above All (millions of out-of-school children enrolled), and LNG energy security.',
    heritage: 'Gulf maritime pearl-diving heritage evolved into a leading center of modern Arab scholarship, museums, and international mediation.',
    strengths: 'High GDP per capita ($80K+), Education City research campuses, and global diplomatic mediation role.',
    challenges: 'Arid climate water security and long-term economic diversification beyond LNG.',
    solutions: 'Global out-of-school education financing (Education Above All) and regional conflict mediation.'
  },
  NGA: {
    capital: 'Abuja',
    govType: 'Federal Presidential Republic',
    leader: 'Pres. Bola Tinubu (Ref)',
    resources: 'Africa’s largest Oil & Natural Gas reserves, vast arable savanna, Limestone, Iron Ore, Africa’s largest fintech & youth market',
    languages: 'English, Hausa, Yoruba, Igbo',
    sectors: 'Energy, Agriculture, Fintech & Software, Telecoms, Manufacturing',
    universities: 'Ahmadu Bello University, University of Ibadan, University of Lagos, Bayero University Kano',
    image: './assets/crisis-relief.jpg',
    mutualAsset: 'Africa’s largest consumer market, booming fintech engineers, and vast agricultural growth potential.',
    heritage: 'Historic Sokoto Caliphate and Kanem-Bornu scholarly legacy (Usman dan Fodio, Nana Asma’u’s pioneering women’s education movement).',
    strengths: 'Africa’s largest Muslim population (~108M), booming Lagos/Abuja fintech ecosystem, and entrepreneurial youth energy.',
    challenges: 'North-East humanitarian emergency, 8.5M+ youth jobs demand, electricity grid deficits, and northern primary schooling gaps.',
    solutions: 'Decentralized solar mini-grids, northern girls’ literacy initiatives, and agro-processing value chains.'
  },
  BGD: {
    capital: 'Dhaka',
    govType: 'Unitary Parliamentary Republic (Interim Reform Gov.)',
    leader: 'Chief Adviser Prof. Muhammad Yunus (Interim Ref)',
    resources: 'World’s most fertile Ganges-Brahmaputra river delta, Natural Gas, skilled apparel & pharmaceutical manufacturing workforce, coastal fisheries',
    languages: 'Bengali',
    sectors: 'Apparel & Textiles, Pharmaceuticals, Remittances, IT Services, Agriculture',
    universities: 'University of Dhaka, BUET, North South University, BRAC University',
    image: './assets/crisis-flood-delta.jpg',
    mutualAsset: 'World-leading generic pharmaceutical manufacturing, apparel scale, and proven social microfinance models.',
    heritage: 'Centuries of Bengal Sultanate architecture (Sixty Dome Mosque in Bagerhat), literature, and vibrant Islamic educational traditions.',
    strengths: '$437B economy, rapid gains in female education and maternal health, global apparel and generic pharma exporter.',
    challenges: 'Acute river-delta cyclone/sea-level vulnerability, hosting ~1M Rohingya refugees in Cox’s Bazar, and youth employment.',
    solutions: 'Climate-adaptive embankments, industrial diversification, and international burden-sharing for Rohingya hosting.'
  },
  AFG: {
    capital: 'Kabul',
    govType: 'De Facto Emirate (Unrecognized Internationally)',
    leader: 'Hibatullah Akhundzada · Acting PM Hasan Akhund (De Facto Ref)',
    resources: 'Lithium, Copper (Mes Aynak), Rare Earths, Emeralds & Lapis Lazuli, Saffron & high-value orchards, Central–South Asia transit crossroads',
    languages: 'Pashto, Dari (Persian)',
    sectors: 'Agriculture, Saffron & Dry Fruits, Mining, Carpets & Crafts',
    universities: 'Kabul University, Herat University, Balkh University',
    image: './assets/crisis-school-books.jpg',
    mutualAsset: 'Strategic Central–South Asia land bridge, prized agricultural exports, and vast untapped critical minerals.',
    heritage: 'Historic heart of Khorasan scholarship: Herat, Balkh, and Ghazni produced towering figures including Imam Abu Hanifa’s lineage, Jalaluddin Rumi, and Al-Biruni.',
    strengths: 'Resilient communities, strategic crossroads, high-value agricultural exports, and vast mineral reserves.',
    challenges: 'Acute humanitarian poverty (23.7M in need), 37.3% adult literacy, and secondary/university restrictions affecting 1.4M+ girls.',
    solutions: 'Reopening girls’ secondary and medical education, rural irrigation & drought resilience, and direct community-level aid.'
  },
  YEM: {
    capital: 'Sanaa / Aden (Interim)',
    govType: 'Fragmented Republic (Active Protracted Conflict)',
    leader: 'Rashad al-Alimi (PLC) · Contested North/South Control (Ref)',
    resources: 'Strategic Bab el-Mandeb Red Sea maritime chokepoint, Fisheries, Coffee (historic Mocha highlands), Oil & Gas basins',
    languages: 'Arabic',
    sectors: 'Fisheries, Coffee, Maritime Ports, Agriculture',
    universities: 'Sanaa University, University of Aden',
    image: './assets/crisis-famine-arid.jpg',
    mutualAsset: 'Prime Red Sea maritime port geography, rich Indian Ocean fisheries, and globally prized highland coffee.',
    heritage: 'One of the earliest lands to embrace Islam; historic scholarly hubs of Tarim (Hadhramaut), Zabid, and Sanaa’s UNESCO-listed architecture.',
    strengths: 'Strategic Bab el-Mandeb Red Sea maritime location, rich agricultural terraces, and resilient diaspora networks.',
    challenges: 'Protracted conflict leaving 18.2M+ in urgent humanitarian need, damaged water/power grids, and malnutrition risks.',
    solutions: 'Sustained ceasefire, port/fuel normalization, solar water pumping, and community maternal healthcare.'
  },
  SYR: {
    capital: 'Damascus',
    govType: 'Transitional Government (Post-2024 Transition)',
    leader: 'Transitional Leadership · Pres. Ahmed al-Sharaa (Ref)',
    resources: 'Fertile Euphrates & Orontes farmland, Phosphates, Oil & Gas fields, Mediterranean ports, historic artisan & industrial manufacturing heritage',
    languages: 'Arabic',
    sectors: 'Agriculture, Textiles, Light Manufacturing, Reconstruction',
    universities: 'Damascus University, University of Aleppo',
    image: './assets/crisis-camp-horizon.jpg',
    mutualAsset: 'Historically high 86.4% literacy, skilled artisan/engineering diaspora, and prime Levantine trade geography.',
    heritage: 'Historic Umayyad Mosque of Damascus, Aleppo’s endowments, and over a millennium of Islamic jurisprudence, medicine (Bimaristan al-Nuri), and architecture.',
    strengths: 'Historically high literacy (86.4%), skilled diaspora, and prime Mediterranean-Levantine geography.',
    challenges: 'Over 13M displaced inside and outside Syria, destroyed housing and power grids, and 16.7M requiring humanitarian support.',
    solutions: 'Safe housing reconstruction, power grid rehabilitation, school rebuilding, and livelihood micro-grants.'
  },
  SOM: {
    capital: 'Mogadishu',
    govType: 'Federal Parliamentary Republic',
    leader: 'Pres. Hassan Sheikh Mohamud · PM Hamza Abdi Barre (Ref)',
    resources: 'Africa’s longest mainland coastline (3,333 km rich fisheries), Livestock exports, Frankincense/Myrrh, Strategic Horn of Africa ports, Solar & Wind potential',
    languages: 'Somali, Arabic',
    sectors: 'Livestock, Fisheries, Telecoms & Mobile Money, Remittances, Ports',
    universities: 'Somali National University, SIMAD University',
    image: './assets/crisis-famine-arid.jpg',
    mutualAsset: 'Africa’s longest coastline fisheries, pioneering mobile-money fintech, and strategic Indian Ocean–Red Sea ports.',
    heritage: 'Centuries-old Zeila and Mogadishu Islamic maritime scholarship and historic links across the Indian Ocean.',
    strengths: 'Resilient entrepreneurial diaspora, pioneering mobile-money networks, and vast maritime fisheries.',
    challenges: 'Severe drought-flood climate cycles, 6.9M food insecure, 41% literacy, and internal displacement.',
    solutions: 'Solar borehole water networks, coastal fishery cold-chains, and community primary schooling.'
  },
  TCD: {
    capital: 'N’Djamena',
    govType: 'Unitary Presidential Republic',
    leader: 'Pres. Mahamat Déby (Ref)',
    resources: 'Petroleum, Gold, Gum Arabic, Livestock, Lake Chad freshwater basin, Solar irradiance',
    languages: 'French, Arabic',
    sectors: 'Oil, Livestock, Cotton, Gum Arabic, Agriculture',
    universities: 'University of N’Djamena',
    image: './assets/crisis-famine-arid.jpg',
    mutualAsset: 'Central Sahel livestock corridor, oil/mineral potential, and immense solar energy capacity.',
    heritage: 'Historic Kanem-Bornu Empire scholarly legacy across the Lake Chad Basin.',
    strengths: 'Strategic Central African crossroads hosting over 1.2M refugees with extraordinary community hospitality.',
    challenges: '27.3% adult literacy, 6.0M acute food need, and severe underfunded Sudan refugee spillover.',
    solutions: 'Emergency Sahel school building, solar irrigation, and shared international refugee host financing.'
  },
  MAR: {
    capital: 'Rabat',
    govType: 'Unitary Constitutional Monarchy',
    leader: 'King Mohammed VI · PM Aziz Akhannouch (Ref)',
    resources: '70% of world’s Phosphate reserves (critical for global fertilizers), Noor Ouarzazate Solar Complex, Atlantic fisheries, Automotive & Aerospace industrial base',
    languages: 'Arabic, Amazigh (Berber), French',
    sectors: 'Solar Renewable Energy, Automotive Manufacturing, Aerospace Parts, Phosphates, Agriculture',
    universities: 'Al-Qarawiyyin (859 CE), Mohammed VI Polytechnic Univ.',
    image: './assets/card-science.jpg',
    mutualAsset: 'World #1 phosphate/fertilizer supply (critical for African food security), world-scale solar engineering, and auto manufacturing.',
    heritage: 'Home to Al-Qarawiyyin, recognized by UNESCO as the world’s oldest continually operating degree-granting university, alongside Maghrebi-Andalusian arts and sciences.',
    strengths: 'Leading African automotive exporter, world-scale Noor solar complex, and Atlantic–Mediterranean trade corridor.',
    challenges: 'Multi-year agricultural droughts, rural literacy gaps (75.9%), and youth job creation.',
    solutions: 'Renewable-powered seawater desalination, rural schooling, and industrial skills academies.'
  },
  KAZ: {
    capital: 'Astana',
    govType: 'Unitary Presidential Republic',
    leader: 'Pres. Kassym-Jomart Tokayev (Ref)',
    resources: 'World’s #1 Uranium producer (~43%), major Wheat & Grain exporter, Oil & Gas, Rare Earth metals, Middle Corridor Eurasian rail',
    languages: 'Kazakh, Russian',
    sectors: 'Energy, Critical Minerals, Grain Exports, Logistics, Fintech',
    universities: 'Nazarbayev University, Al-Farabi Kazakh National University',
    image: './assets/hero-backdrop.jpg',
    mutualAsset: 'Major surplus wheat & grain exporter (vital for food-deficit Muslim states), 99.8% literacy, and IOFS headquarters.',
    heritage: 'Historic Silk Road crossroads and homeland of the great philosopher and polymath Abu Nasr Al-Farabi.',
    strengths: '99.8% literacy, $261B economy, Central Asia’s leading fintech and logistics anchor, and IOFS food-security leadership.',
    challenges: 'Diversifying beyond extractive exports and adapting steppe agriculture to climate variability.',
    solutions: 'Trans-Caspian trade corridors, renewable wind/solar expansion, and regional grain reserves.'
  },
  UZB: {
    capital: 'Tashkent',
    govType: 'Unitary Presidential Republic',
    leader: 'Pres. Shavkat Mirziyoyev (Ref)',
    resources: 'World top-10 Gold & Uranium reserves, Cotton & Textiles, Natural Gas, fast-growing IT Park engineering workforce',
    languages: 'Uzbek',
    sectors: 'Textiles, Gold & Minerals, Automotive, IT Park Exports, Agriculture, Heritage Tourism',
    universities: 'National University of Uzbekistan, Tashkent Univ. of Information Tech, New Uzbekistan Univ.',
    image: './assets/card-knowledge.jpg',
    mutualAsset: '99.9% universal literacy, scalable textile/agro-processing expertise, and fast-growing STEM education.',
    heritage: 'Cradle of Islamic Golden Age science and Hadith scholarship: Bukhara (Imam al-Bukhari), Samarkand (Ulugh Beg Observatory), and Khwarazm (Al-Khwarizmi).',
    strengths: '99.9% literacy, fast-growing Central Asian IT & manufacturing sector, and rich cultural-scientific renaissance.',
    challenges: 'Aral Sea ecological legacy, agricultural water efficiency, and scaling private-sector jobs.',
    solutions: 'Drip-irrigation modernization, software export parks, and Central Asian rail corridors.'
  },
  MMR: {
    capital: 'Naypyidaw',
    govType: 'Military Junta (Active Civil War)',
    leader: 'Min Aung Hlaing (Military Regime Ref)',
    resources: 'Natural Gas, Jade & Rubies, Timber, Arable Irrawaddy & Rakhine valleys',
    languages: 'Burmese, Rohingya',
    sectors: 'Agriculture, Timber, Natural Gas',
    universities: 'University of Yangon',
    image: './assets/crisis-camp-horizon.jpg',
    mutualAsset: 'Rich Rakhine maritime & agricultural heritage awaiting restored Rohingya citizenship and peace.',
    heritage: 'Centuries-old Rohingya Muslim heritage in Arakan (Rakhine State) along the Bay of Bengal.',
    strengths: 'Extraordinary community resilience and international legal solidarity led by Gambia at the ICJ.',
    challenges: 'Statelessness under the 1982 Citizenship Law, ongoing Rakhine fighting, and ~1M refugees in Cox’s Bazar camps.',
    solutions: 'Full citizenship restoration, ICJ legal accountability, camp higher-education access, and sustainable host funding.'
  },
  IND: {
    capital: 'New Delhi',
    govType: 'Federal Parliamentary Republic',
    leader: 'PM Narendra Modi · Pres. Droupadi Murmu (Ref)',
    resources: 'IT & Software services, Generic Pharmaceuticals, Agriculture, Space Science, 205M+ Muslim community artisan & academic talent',
    languages: 'Hindi, English, Urdu & 22 Scheduled Languages',
    sectors: 'IT Services, Pharmaceuticals, Manufacturing, Agriculture, Space Science',
    universities: 'Aligarh Muslim University (AMU), Jamia Millia Islamia, IITs, IISc',
    image: './assets/card-knowledge.jpg',
    mutualAsset: 'Largest non-majority Muslim community globally with major contributions in medicine, crafts, IT, and universities.',
    heritage: 'Over a millennium of Indo-Islamic architecture, Urdu literature, medicine (Unani), and major institutions including AMU and Jamia Millia Islamia.',
    strengths: 'World’s largest non-majority Muslim community (~205M+) contributing across science, medicine, enterprise, and academia.',
    challenges: 'Socio-economic schooling and formal employment gaps, minority rights pressures, and Kashmir civic tensions.',
    solutions: 'Community scholarship endowments, higher-education access, legal literacy, and skill development.'
  },
  GBR: {
    capital: 'London',
    govType: 'Unitary Parliamentary Constitutional Monarchy',
    leader: 'King Charles III · PM Keir Starmer (Ref)',
    resources: 'Global Finance, NHS Healthcare, World top-10 Universities & AI Labs, Global Humanitarian NGO Headquarters',
    languages: 'English',
    sectors: 'Finance, Healthcare (NHS), Universities & AI Research, Legal Services',
    universities: 'Oxford, Cambridge, Imperial College London, UCL',
    image: './assets/card-science.jpg',
    mutualAsset: 'Highly organized Muslim medical, legal, academic, and charitable diaspora (Islamic Relief, MAP, Oxford/Imperial researchers).',
    heritage: 'Historic early mosques including Woking (1889) and Liverpool Mosque Institute; active academic, medical, and charitable Muslim community.',
    strengths: '~3.9M documented in 2021 ONS Census; major representation among NHS doctors, university researchers, and global charities.',
    challenges: 'Rising Islamophobia incidents, urban cost-of-living pressures, and media representation gaps.',
    solutions: 'Civic leadership fellowships, hate-crime legal reporting, and youth STEM mentorship.'
  },
  USA: {
    capital: 'Washington, D.C.',
    govType: 'Federal Presidential Constitutional Republic',
    leader: 'Pres. Donald Trump (Ref)',
    resources: 'Global AI & Semiconductor R&D, Biotechnology & Medicine, Top Research Universities, Venture Capital',
    languages: 'English',
    sectors: 'AI & Software, Biotechnology & Medicine, Higher Education, Finance, Clean Energy',
    universities: 'MIT, Stanford, Harvard, Zaytuna College',
    image: './assets/card-science.jpg',
    mutualAsset: 'High-impact Muslim diaspora across Silicon Valley AI, hospital networks, universities, and civil-rights law.',
    heritage: 'Centuries-old presence from early African Muslim scholars in the Americas to modern multicultural diaspora mosques, clinics, and colleges.',
    strengths: '~4.2M+ diverse community contributing disproportionately in medicine, AI research, engineering startups, and humanitarian relief.',
    challenges: 'Civil-rights protections, campus speech pressures, and accurate demographic data.',
    solutions: 'Endowed research chairs, community free health clinics, and civil-rights legal advocacy.'
  }
};

window.getCountryProfile = function(iso3) {
  const base = (window.UMMAH_COUNTRIES || []).find(c => c.iso3 === iso3);
  if (!base) return null;
  const meta = window.COUNTRY_PROFILES_META[iso3] || {};
  const crisis = (window.UMMAH_CRISES || []).find(c => c.iso3 === iso3) || null;

  // Separate National Identity Plate (civilization/landscape) vs. Active Crisis Reality Plate (ground intensity)
  const levantAfricaHeritage = new Set([
    'PSE','SYR','LBN','JOR','IRQ','YEM','SDN','EGY','MAR','DZA','TUN','LBY','SOM','TCD','MLI','NER','NGA','BFA','SEN','MRT','GMB','GIN','SLE','CIV','DJI','COM','TUR','AFG','IRN'
  ]);
  const defaultCountryImg = levantAfricaHeritage.has(iso3)
    ? './assets/country-heritage-levant.jpg'
    : './assets/country-landscape-modern.jpg';
  const countryImage = meta.countryImage || defaultCountryImg;
  const crisisImage = crisis
    ? crisis.image
    : (base.condition !== 'STABLE' ? (meta.image || './assets/crisis-famine-arid.jpg') : null);

  // Transparent Crisis Intensity Score (0-100) reflecting severity tier, displacement & acute human need
  const intensityByIso = {
    PSE: 98, SDN: 96, YEM: 91, AFG: 89, SYR: 88, MMR: 86,
    SOM: 78, LBN: 75, NGA: 73, TCD: 72, CHN: 70, MLI: 71, BFA: 70, NER: 68,
    PAK: 58, BGD: 54, IND: 52, IRQ: 50, LBY: 56, EGY: 46, TUN: 44, IRN: 55
  };
  const intensityScore = intensityByIso[iso3] != null
    ? intensityByIso[iso3]
    : (base.condition === 'CRITICAL' ? 90 : base.condition === 'SEVERE' ? 72 : base.condition === 'ELEVATED' ? 50 : 16);

  return {
    ...base,
    crisis,
    countryImage,
    crisisImage,
    intensityScore,
    image: crisisImage || countryImage,
    capital: meta.capital || `${base.name} (National Capital)`,
    govType: meta.govType || (base.condition === 'CRITICAL' ? 'Conflict-Affected / Transitional Governance' : 'Sovereign National Government'),
    leader: meta.leader || 'National Head of State / Government (Verify Live Ref)',
    resources: meta.resources || (base.gdpB > 150 ? 'Energy, Industrial Manufacturing, Maritime Trade, Minerals & Human Capital' : 'Agriculture, Livestock, Mineral Potential, Solar Irradiance & Youth Workforce'),
    mutualAsset: meta.mutualAsset || `${base.name} offers strategic regional connectivity within ${base.region} and growing youth workforce capacity.`,
    languages: meta.languages || 'National & Regional Languages',
    sectors: meta.sectors || (base.gdpB > 150 ? 'Industry, Trade, Energy & Services' : 'Agriculture, Services, Regional Trade & Emerging Sectors'),
    universities: meta.universities || `National Universities & Research Institutes of ${base.name}`,
    heritage: meta.heritage || `${base.name} carries a distinct chapter of Islamic civilization and community heritage within ${base.region}, contributing to regional scholarship, architecture, and civic life.`,
    strengths: meta.strengths || `${base.note}`,
    challenges: meta.challenges || (crisis ? crisis.shortDesc : `Sustaining inclusive economic growth, quality education (${base.literacy != null ? base.literacy + '% literacy' : 'national tracking'}), and youth employment resilience.`),
    solutions: meta.solutions || 'Targeted investment in STEM education, clean infrastructure, transparent institutional governance, and regional trade cooperation.'
  };
};

/**
 * UMMAH SYNERGY & COMPLEMENTARITY MATCHER (NEED ↔ CAPACITY)
 * Left column: Countries facing acute shortage / crisis in a domain.
 * Right column: Muslim-world nations with real, verified surplus resources/capacity who can fulfill that exact need!
 */
window.UMMAH_SYNERGY_DOMAINS = [
  {
    id: 'food',
    title: { en: 'Food, Grain & Fertilizers', 'roman-urdu': 'Khana, Gandum aur Khad', ur: 'خوراک، اناج اور کھاد', ar: 'الغذاء والحبوب والأسمدة' },
    needIsos: ['SDN', 'AFG', 'YEM', 'SYR', 'PSE', 'SOM', 'TCD', 'MLI', 'EGY'],
    providers: [
      { iso3: 'KAZ', role: 'Surplus Wheat & Grain Exporter', detail: 'Major global wheat/flour producer and HQ of Islamic Org. for Food Security (IOFS), able to anchor strategic Muslim grain reserves.' },
      { iso3: 'MAR', role: '70% of World Phosphate Reserves', detail: 'Controls the core fertilizer mineral needed to multiply crop yields across Africa, Sudan, Somalia, and the Sahel.' },
      { iso3: 'TUR', role: 'Agro-Machinery & Food Processing', detail: 'Top regional exporter of tractors, irrigation systems, flour mills, and emergency humanitarian food corridors.' },
      { iso3: 'PAK', role: 'Basmati Rice & Agricultural Agronomy', detail: 'Major global rice exporter and irrigation-engineering expertise for arid river basins.' },
      { iso3: 'IDN', role: 'Edible Oils & Tropical Agro-Scale', detail: 'World’s largest palm/edible-oil producer able to stabilize staple cooking-oil prices during crises.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: Kazakhstan grain + Moroccan phosphates + Turkish irrigation machinery + Gulf financing can rehabilitate Sudan’s 80M hectares of fertile Nile farmland, turning a famine zone into the Ummah’s breadbasket.',
      'roman-urdu': 'Baahmi Faida (Win-Win): Kazakhstan ki gandum + Morocco ki khad (phosphate) + Türkiye ki zari machinery + Gulf sarmaya mil kar Sudan ki 8 crore hectare zarkhez zameen aabad kar sakte hain, jo poori Ummat ki ghiza poori kar sakti hai.',
      ur: 'باہمی فائدہ: قازقستان کا اناج + مراکش کی کھاد + ترکیہ کی زرعی مشینری + خلیجی سرمایہ مل کر سوڈان کی ۸ کروڑ ہیکٹر زرخیز زمین آباد کر سکتے ہیں جو پوری امت کی غذائی ضرورت پوری کر سکے۔',
      ar: 'شراكة متبادلة: قمح كازاخستان + فوسفات المغرب + آلات تركيا الزراعية + التمويل الخليجي لإحياء 80 مليون هكتار خصبة في السودان كسلة غذاء للأمة.'
    }
  },
  {
    id: 'funding',
    title: { en: 'Emergency Capital & Debt Relief', 'roman-urdu': 'Fauri Capital aur Qarzay Se Nijat', ur: 'ہنگامی فنڈنگ اور قرض سے نجات', ar: 'التمويل العاجل وتخفيف الديون' },
    needIsos: ['SDN', 'PSE', 'SYR', 'AFG', 'YEM', 'LBN', 'PAK', 'SOM', 'TCD'],
    providers: [
      { iso3: 'SAU', role: '$1.07T GDP · IsDB HQ & KSrelief', detail: 'Leads global humanitarian funding via KSrelief and hosts the Islamic Development Bank (IsDB) for non-Riba infrastructure Sukuk.' },
      { iso3: 'ARE', role: '$504B GDP · Global Logistics Hub', detail: 'Operates Dubai International Humanitarian City (world’s largest aid warehouse) and sovereign clean-energy investment funds.' },
      { iso3: 'QAT', role: '$80K+ GDP/Cap · Rapid Relief & Education', detail: 'Major bilateral humanitarian financer and global leader in out-of-school crisis funding (Education Above All).' },
      { iso3: 'KWT', role: '$162B GDP · Kuwait Fund (KFAED)', detail: 'Decades-long institutional track record financing concessional hospitals, dams, and roads across developing nations.' },
      { iso3: 'MYS', role: 'World #1 Islamic Finance & Sukuk Architecture', detail: 'Designs transparent asset-backed Sukuk and audited Waqf funds to replace predatory interest-bearing debt traps.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: Shifting from short-term grants into Malaysia-structured asset-backed Sukuk and Gulf sovereign co-investment turns vulnerable states into stable, profitable trade partners.',
      'roman-urdu': 'Baahmi Faida: Sirf aarzi khairat ke bajaye Malaysia ke Islamic Sukuk aur Gulf sarmayakari ko productive infrastructure mein lagane se kamzor mulk mazboot tijarati partner ban sakte hain.',
      ur: 'باہمی فائدہ: محض عارضی امداد کے بجائے ملائیشیا کے اسلامی صکوک اور خلیجی سرمایہ کاری سے کمزور ممالک مضبوط تجارتی شراکت دار بن سکتے ہیں۔',
      ar: 'شراكة متبادلة: التحول من المنح المؤقتة إلى الصكوك الإنتاجية والاستثمار الخليجي يحوّل الدول الهشة إلى شركاء تجاريين مستقرين.'
    }
  },
  {
    id: 'jobs',
    title: { en: 'Jobs, Industry & Tech Transfer', 'roman-urdu': 'Jobs, Industry aur Technology', ur: 'روزگار، صنعت اور ٹیکنالوجی', ar: 'الوظائف والصناعة ونقل التقنية' },
    needIsos: ['NGA', 'PAK', 'BGD', 'EGY', 'SDN', 'IRQ', 'TUN', 'AFG'],
    providers: [
      { iso3: 'MYS', role: '13% Global Semiconductor Packaging', detail: 'Can partner with Pakistan, Egypt, and Nigeria on chip-design outsourcing, electronics training, and halal supply chains.' },
      { iso3: 'IDN', role: '$1.37T G20 Manufacturing & EV Hub', detail: 'Demonstrated downstream industrial policy (nickel-to-battery processing) replicable across mineral-rich Muslim nations.' },
      { iso3: 'TUR', role: 'Automotive, Aerospace & Industrial Parks', detail: 'Proven Organized Industrial Zone (OIZ) model creating millions of skilled manufacturing & export jobs.' },
      { iso3: 'ARE', role: 'AI Compute, Cloud & Global Trade', detail: 'MBZUAI & cloud corridors can absorb hundreds of thousands of remote engineers from Pakistan, Egypt, Nigeria, and Bangladesh.' },
      { iso3: 'MAR', role: 'Auto & Aerospace Export Corridors', detail: 'Proven African model integrating vocational academies directly with global automotive and aerospace plants.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: High-tech Muslim hubs (UAE, Saudi, Malaysia, Türkiye) gain millions of skilled software, medical, and manufacturing youth from Pakistan, Nigeria, Egypt, and Bangladesh while solving youth unemployment.',
      'roman-urdu': 'Baahmi Faida: UAE, Saudi, Malaysia aur Türkiye ko Pakistan, Nigeria, Egypt aur Bangladesh se lakhon hunarmand software aur engineering naujawan milte hain, dono taraf tarakki aur rozgar.',
      ur: 'باہمی فائدہ: یو اے ای، سعودی عرب، ملائیشیا اور ترکیہ کو پاکستان، نائجیریا، مصر اور بنگلہ دیش سے لاکھوں ہنرمند نوجوان ملتے ہیں اور بے روزگاری کا مسئلہ حل ہوتا ہے۔',
      ar: 'شراكة متبادلة: تحصل المراكز التقنية (الإمارات، السعودية، ماليزيا، تركيا) على ملايين المواهب الهندسية والبرمجية من باكستان ومصر ونيجيريا وبنغلاديش.'
    }
  },
  {
    id: 'education',
    title: { en: 'Literacy, Schools & Universities', 'roman-urdu': 'Taleem, Schools aur Universities', ur: 'خواندگی، اسکول اور جامعات', ar: 'محو الأمية والمدارس والجامعات' },
    needIsos: ['TCD', 'MLI', 'BFA', 'AFG', 'NER', 'SOM', 'PAK', 'NGA'],
    providers: [
      { iso3: 'UZB', role: '99.9% Universal Literacy Model', detail: 'Achieved near-100% male and female literacy with expanding IT/STEM public school curricula.' },
      { iso3: 'KAZ', role: '99.8% Literacy & STEM Universities', detail: 'Nazarbayev University & national STEM networks offering scalable teacher-training models.' },
      { iso3: 'QAT', role: 'Education City & Education Above All', detail: 'Global leader in funding enrollment for millions of out-of-school children in conflict and low-income nations.' },
      { iso3: 'MYS', role: 'IIUM & International University Scholarships', detail: 'Affordable, English-medium, globally accredited engineering, medicine, and Islamic scholarship campuses.' },
      { iso3: 'GBR', role: 'Diaspora Academics & Accredited Online Degrees', detail: 'Muslim professors across UK, US, and Canadian universities can co-teach accredited remote degrees for Afghan, Palestinian, and Sahel youth.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: Pairing 99.8%-literacy nations + Qatari/IsDB scholarships + UK/US diaspora professors unlocks accredited hybrid schooling for 60M out-of-school children at a fraction of traditional cost.',
      'roman-urdu': 'Baahmi Faida: 99.8% literacy walay mulk + Qatar/IsDB scholarships + UK/US diaspora professors mil kar 6 crore school se bahar bachon ko kam kharch mein behtareen taleem de sakte hain.',
      ur: 'باہمی فائدہ: ۹۹.۸ فیصد خواندگی والے ممالک + قطری و IsDB اسکالرشپس + برطانیہ و امریکہ کے مسلم پروفیسرز مل کر ۶ کروڑ بچوں کو معیاری تعلیم فراہم کر سکتے ہیں۔',
      ar: 'شراكة متبادلة: الجمع بين دول محو الأمية الكامل ومنح قطر والبنك الإسلامي وأساتذة المهجر يفتح التعليم المعتمد لـ60 مليون طفل بتكلفة منخفضة.'
    }
  },
  {
    id: 'water',
    title: { en: 'Clean Water, Solar & Climate', 'roman-urdu': 'Saaf Pani, Solar aur Climate', ur: 'صاف پانی، سولر اور موسمیات', ar: 'المياه النظيفة والطاقة الشمسية' },
    needIsos: ['YEM', 'SOM', 'PSE', 'SDN', 'PAK', 'BGD', 'IRQ', 'NER'],
    providers: [
      { iso3: 'SAU', role: 'World #1 Seawater Desalination Engineering', detail: 'Decades of industrial-scale desalination and solar-water technology deployable in Gaza, Yemen, Somalia, and Iraq.' },
      { iso3: 'MAR', role: 'Noor Solar & Renewable Desalination', detail: 'World-leading concentrated solar power + solar-powered desalination plants ideal for arid African & Arab zones.' },
      { iso3: 'ARE', role: 'Masdar Clean Energy & Solar Microgrids', detail: 'Utility-scale and off-grid solar financing across Africa, Pakistan, and Asia.' },
      { iso3: 'TUR', role: 'Dam, Flood-Control & Civil Water Engineering', detail: 'Top global civil contractors able to build flood embankments and reservoirs in Pakistan and Bangladesh.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: Deploying Saudi/Moroccan solar desalination and Turkish flood engineering builds permanent climate resilience across arid and river-delta Muslim states.',
      'roman-urdu': 'Baahmi Faida: Saudi/Moroccan solar desalination aur Turkish flood engineering se Yemen, Gaza, Somalia, Pakistan aur Bangladesh mein hamesha ke liye pani aur bijli ka masla hal ho sakta hai.',
      ur: 'باہمی فائدہ: سعودی اور مراکشی سولر ڈی سیلینیشن اور ترکیہ کی آبی انجینئرنگ سے یمن، غزہ، صومالیہ، پاکستان اور بنگلہ دیش میں پائیدار حل ممکن ہے۔',
      ar: 'شراكة متبادلة: نقل تقنيات التحلية الشمسية السعودية والمغربية والهندسة المائية التركية يحقق أمناً مائياً ومناخياً دائماً.'
    }
  },
  {
    id: 'defense',
    title: {
      en: 'Armed Forces, Defense & Peacekeeping',
      'roman-urdu': 'Armed Forces, Difa aur Peacekeeping',
      ur: 'مسلح افواج، دفاع اور امن مشنز',
      ar: 'القوات المسلحة والدفاع وحفظ السلام'
    },
    needIsos: ['PSE', 'SDN', 'LBN', 'SYR', 'SOM', 'YEM', 'MLI', 'TCD'],
    providers: [
      { iso3: 'TUR', role: 'NATO #2 Army & Indigenous Defense Industry', detail: '~355K+ active forces, indigenous UAVs, naval vessels, air-defense systems, and military training academies (already training allied African & regional forces).' },
      { iso3: 'PAK', role: '654K+ Active Forces · Top UN Peacekeeper & Deterrence', detail: 'Major conventional & aerospace defense producer (JF-17), counter-insurgency doctrine, military field hospitals, and one of the world’s largest UN peacekeeping forces.' },
      { iso3: 'EGY', role: '438K+ Active Forces · Arab & Red Sea Naval Anchor', detail: 'Largest conventional armed force in Africa and the Arab world with Red Sea/Suez maritime security fleets and ceasefire mediation experience.' },
      { iso3: 'IDN', role: '400K+ Active Forces · Top-10 UN Peacekeeping Nation', detail: 'Major UN peacekeeping contributor (UNIFIL Lebanon & Africa), maritime patrol fleets, and domestic defense manufacturing (PT Pindad / PT PAL).' },
      { iso3: 'SAU', role: 'Air/Missile Defense & 42-Nation IMCTC Hub', detail: 'Advanced integrated air-defense architecture, maritime coalition logistics, sovereign defense localization (SAMI), and IMCTC coordination headquarters.' },
      { iso3: 'BGD', role: 'Top-3 Global UN Peacekeeping & Engineering Force', detail: 'Globally respected disciplined UN peacekeeping divisions specializing in civilian protection, demining, engineering, and rapid field medical units.' }
    ],
    winWin: {
      en: 'Mutual Win-Win: Coordinating collective deterrence, UN-mandated peacekeeping, indigenous defense manufacturing (Türkiye, Pakistan, Indonesia), maritime security, and military field hospitals protects vulnerable civilians and ends costly dependency on external arms suppliers.',
      'roman-urdu': 'Baahmi Faida: Mushtarka difa, UN-mandated peacekeeping, apni defense industry (Türkiye, Pakistan, Indonesia), samundari tahaffuz aur military field hospitals ke zariye kamzor Muslim mulkon ke shehriyon ki hifazat ho sakti hai aur bairooni aslahay ki mohtaji khatam ho sakti hai.',
      ur: 'باہمی فائدہ: مشترکہ دفاعی تعاون، اقوامِ متحدہ کے امن مشنز، ترکیہ و پاکستان و انڈونیشیا کی دفاعی صنعت، بحری تحفظ اور ملٹری فیلڈ اسپتالوں کے ذریعے کمزور ممالک کے شہریوں کا تحفظ اور بیرونی اسلحے پر انحصار ختم کیا جا سکتا ہے۔',
      ar: 'شراكة متبادلة: تنسيق الدفاع المشترك وقوات حفظ السلام والصناعات الدفاعية الوطنية (تركيا وباكستان وإندونيسيا) والأمن البحري والمستشفيات الميدانية يحمي المدنيين وينهِي التبعية لموردي السلاح الخارجيين.'
    }
  }
];
