import { ModiCharacter, ArchaicTerm, HistoricalSample } from '../types';

export const MODI_CHARACTERS: ModiCharacter[] = [
  // Vowels (स्वर)
  { modi: '𑘀', devanagari: 'अ', english: 'a', type: 'vowel' },
  { modi: '𑘁', devanagari: 'आ', english: 'aa', type: 'vowel' },
  { modi: '𑘂', devanagari: 'इ', english: 'i', type: 'vowel' },
  { modi: '𑘃', devanagari: 'ई', english: 'ee', type: 'vowel' },
  { modi: '𑘄', devanagari: 'उ', english: 'u', type: 'vowel' },
  { modi: '𑘅', devanagari: 'ऊ', english: 'oo', type: 'vowel' },
  { modi: '𑘆', devanagari: 'ऋ', english: 'ru', type: 'vowel' },
  { modi: '𑘊', devanagari: 'ए', english: 'e', type: 'vowel' },
  { modi: '𑘋', devanagari: 'ऐ', english: 'ai', type: 'vowel' },
  { modi: '𑘌', devanagari: 'ओ', english: 'o', type: 'vowel' },
  { modi: '𑘍', devanagari: 'औ', english: 'au', type: 'vowel' },

  // Consonants (व्यंजन)
  { modi: '𑘎', devanagari: 'क', english: 'ka', type: 'consonant' },
  { modi: '𑘏', devanagari: 'ख', english: 'kha', type: 'consonant' },
  { modi: '𑘐', devanagari: 'ग', english: 'ga', type: 'consonant' },
  { modi: '𑘑', devanagari: 'घ', english: 'gha', type: 'consonant' },
  { modi: '𑘒', devanagari: 'ङ', english: 'nga', type: 'consonant' },
  { modi: '𑘓', devanagari: 'च', english: 'cha', type: 'consonant' },
  { modi: '𑘔', devanagari: 'छ', english: 'chha', type: 'consonant' },
  { modi: '𑘕', devanagari: 'ज', english: 'ja', type: 'consonant' },
  { modi: '𑘖', devanagari: 'झ', english: 'jha', type: 'consonant' },
  { modi: '𑘗', devanagari: 'ञ', english: 'nya', type: 'consonant' },
  { modi: '𑘘', devanagari: 'ट', english: 'ta', type: 'consonant' },
  { modi: '𑘙', devanagari: 'ठ', english: 'tha', type: 'consonant' },
  { modi: '𑘚', devanagari: 'ड', english: 'da', type: 'consonant' },
  { modi: '𑘛', devanagari: 'ढ', english: 'dha', type: 'consonant' },
  { modi: '𑘜', devanagari: 'ण', english: 'na', type: 'consonant' },
  { modi: '𑘝', devanagari: 'त', english: 'ta', type: 'consonant' },
  { modi: '𑘞', devanagari: 'थ', english: 'tha', type: 'consonant' },
  { modi: '𑘟', devanagari: 'द', english: 'da', type: 'consonant' },
  { modi: '𑘠', devanagari: 'ध', english: 'dha', type: 'consonant' },
  { modi: '𑘡', devanagari: 'न', english: 'na', type: 'consonant' },
  { modi: '𑘢', devanagari: 'प', english: 'pa', type: 'consonant' },
  { modi: '𑘣', devanagari: 'फ', english: 'pha', type: 'consonant' },
  { modi: '𑘤', devanagari: 'ब', english: 'ba', type: 'consonant' },
  { modi: '𑘥', devanagari: 'भ', english: 'bha', type: 'consonant' },
  { modi: '𑘦', devanagari: 'म', english: 'ma', type: 'consonant' },
  { modi: '𑘧', devanagari: 'य', english: 'ya', type: 'consonant' },
  { modi: '𑘨', devanagari: 'र', english: 'ra', type: 'consonant' },
  { modi: '𑘩', devanagari: 'ल', english: 'la', type: 'consonant' },
  { modi: '𑘪', devanagari: 'व', english: 'va', type: 'consonant' },
  { modi: '𑘫', devanagari: 'श', english: 'sha', type: 'consonant' },
  { modi: '𑘬', devanagari: 'ष', english: 'sha', type: 'consonant' },
  { modi: '𑘭', devanagari: 'स', english: 'sa', type: 'consonant' },
  { modi: '𑘮', devanagari: 'ह', english: 'ha', type: 'consonant' },
  { modi: '𑘯', devanagari: 'ळ', english: 'la', type: 'consonant' },

  // Matras (मात्रा)
  { modi: '𑘰', devanagari: 'ा', english: 'aa mark', type: 'matra' },
  { modi: '𑘱', devanagari: 'ि', english: 'i mark', type: 'matra' },
  { modi: '𑘲', devanagari: 'ी', english: 'ee mark', type: 'matra' },
  { modi: '𑘳', devanagari: 'ु', english: 'u mark', type: 'matra' },
  { modi: '𑘴', devanagari: 'ू', english: 'oo mark', type: 'matra' },
  { modi: '𑘵', devanagari: 'ृ', english: 'ru mark', type: 'matra' },
  { modi: '𑘹', devanagari: 'े', english: 'e mark', type: 'matra' },
  { modi: '𑘺', devanagari: 'ै', english: 'ai mark', type: 'matra' },
  { modi: '𑘻', devanagari: 'ो', english: 'o mark', type: 'matra' },
  { modi: '𑘼', devanagari: 'ौ', english: 'au mark', type: 'matra' },
  { modi: '𑘽', devanagari: 'ं', english: 'anusvara', type: 'matra' },
  { modi: '𑘾', devanagari: 'ः', english: 'visarga', type: 'matra' },
  { modi: '𑘿', devanagari: '्', english: 'virama', type: 'matra' },

  // Numerals (अंक)
  { modi: '𑙐', devanagari: '०', english: '0', type: 'numeral' },
  { modi: '𑙑', devanagari: '१', english: '1', type: 'numeral' },
  { modi: '𑙒', devanagari: '२', english: '2', type: 'numeral' },
  { modi: '𑙓', devanagari: '३', english: '3', type: 'numeral' },
  { modi: '𑙔', devanagari: '४', english: '4', type: 'numeral' },
  { modi: '𑙕', devanagari: '५', english: '5', type: 'numeral' },
  { modi: '𑙖', devanagari: '६', english: '6', type: 'numeral' },
  { modi: '𑙗', devanagari: '७', english: '7', type: 'numeral' },
  { modi: '𑙘', devanagari: '८', english: '8', type: 'numeral' },
  { modi: '𑙙', devanagari: '९', english: '9', type: 'numeral' },
];

export const ARCHAIC_TERMS_DICTIONARY: ArchaicTerm[] = [
  {
    term: 'सनद',
    modernMarathi: 'अधिकृत अधिकारपत्र किंवा शासन आदेश',
    englishMeaning: 'Royal decree, official charter or deed of grant',
    category: 'administrative',
    contextExample: 'गावच्या वतनाची सनद पेशवे दरबारातून प्राप्त झाली.'
  },
  {
    term: 'रयत',
    modernMarathi: 'प्रजा, शेतकरी आणि सर्वसामान्य नागरिक',
    englishMeaning: 'Common citizens, farmers, peasantry',
    category: 'daily',
    contextExample: 'रयतेच्या भाजीच्या देठासही कोणी हात लावू नये.'
  },
  {
    term: 'मोर्तब',
    modernMarathi: 'अधिकृत राजमुद्रा किंवा मंजुरीचा शिक्का',
    englishMeaning: 'Official sovereign seal / ratification stamp',
    category: 'administrative',
    contextExample: 'पत्राच्या शेवटी मोर्तब सूद करण्यात आले.'
  },
  {
    term: 'रुजू',
    modernMarathi: 'सादर करणे किंवा पडताळणी करून मान्य करणे',
    englishMeaning: 'Presented / verified / approved',
    category: 'administrative',
    contextExample: 'खर्च हिशेब दफ्तरी रुजू केला.'
  },
  {
    term: 'सुहूर सन',
    modernMarathi: 'शिवकाळ व पेशवेकाळात वापरलेली सौर कालगणना (अरबी सन)',
    englishMeaning: 'Suhur san - historical Maratha fiscal solar calendar',
    category: 'administrative',
    contextExample: 'सुहूर सन सलास खमसैन मया व अलफ.'
  },
  {
    term: 'कारकून',
    modernMarathi: 'दप्तरदार, लेखक किंवा दस्तऐवज नोंदणी अधिकारी',
    englishMeaning: 'Scribe, administrative clerk, revenue registrar',
    category: 'administrative',
    contextExample: 'हुजुरातील कारकून यांनी पत्र नमूद केले.'
  },
  {
    term: 'चौथाई',
    modernMarathi: 'उत्पन्नाचा १/४ भाग (२५%) मराठा साम्राज्याला मिळणारा कर',
    englishMeaning: 'Chauth (one-fourth revenue tribute levied by Marathas)',
    category: 'revenue',
    contextExample: 'दख्खन प्रांतातून चौथाई व सरदेशमुखी वसुलीचा करार झाला.'
  },
  {
    term: 'सरदेशमुखी',
    modernMarathi: 'राज्याचा प्रमुख म्हणून मिळणारा १०% अतिरिक्त महसूल हक्क',
    englishMeaning: 'Sardeshmukhi (additional 10% sovereign levy)',
    category: 'revenue',
    contextExample: 'सरदेशमुखीचा हक्क छत्रपती घराण्याकडे संरक्षित राहिला.'
  },
  {
    term: 'बिदागी',
    modernMarathi: 'प्रवासाचा खर्च, भत्ता किंवा सन्मानपूर्वक दिलेली भेट',
    englishMeaning: 'Travel allowance, honorarium or departure gift',
    category: 'honorific',
    contextExample: 'वकिलांना बिदागी वस्त्रे व रोख रक्कम देऊन रवाना केले.'
  },
  {
    term: 'किल्लेदार',
    modernMarathi: 'किल्ल्याचा मुख्य लष्करी व प्रशासकीय अधिकारी',
    englishMeaning: 'Fort commander / castellan',
    category: 'military',
    contextExample: 'सिंहगडच्या किल्लेदारास तोफगोळ्यांची रसद पाठविली.'
  },
  {
    term: 'हवालदार',
    modernMarathi: 'किल्ल्यातील अंतर्गत बंदोबस्त अधिकारी',
    englishMeaning: 'Fort garrison in-charge / security supervisor',
    category: 'military',
    contextExample: 'हवालदारांनी रात्रीची गस्त चोख ठेवली.'
  },
  {
    term: 'वतन',
    modernMarathi: 'पिढ्यानपिढ्या चालत आलेली वंशपरंपरागत जमीन किंवा हक्क',
    englishMeaning: 'Hereditary estate, land tenure, or traditional entitlement',
    category: 'revenue',
    contextExample: 'पाटीलकीचे वतन त्यांच्या घराण्याकडे कायम केले.'
  },
  {
    term: 'इनाम',
    modernMarathi: 'उत्कृष्ट सेवेबद्दल मिळालेली करमुक्त जमीन किंवा बक्षीस',
    englishMeaning: 'Tax-exempt land grant / royal bounty for distinguished service',
    category: 'revenue',
    contextExample: 'वीरगती प्राप्त वीराच्या कुटुंबीयांस इनाम जमीन दिली.'
  },
  {
    term: 'मजकूर',
    modernMarathi: 'वर लिहिलेला विषय किंवा संपूर्ण मजकूर',
    englishMeaning: 'The stated subject matter / content of document',
    category: 'administrative',
    contextExample: 'मजकूर ध्यानी घेऊन त्वरित अंमलबजावणी करावी.'
  },
  {
    term: 'ताकीद',
    modernMarathi: 'कडक सूचना किंवा सक्त ताकीद',
    englishMeaning: 'Strict directive / peremptory instruction',
    category: 'administrative',
    contextExample: 'कोणत्याही प्रकारचा अपहार न करण्याची ताकीद दिली.'
  },
  {
    term: 'अज दिल इखलास',
    modernMarathi: 'अत्यंत शुद्ध अंतःकरणातून (पत्रातील पारंपारिक स्नेहपूर्वक संबोधन)',
    englishMeaning: 'From the sincere core of the heart (traditional diplomatic epistolary greeting)',
    category: 'honorific',
    contextExample: 'अज दिल इखलास राजमान्य राजेश्री...'
  },
  {
    term: 'खजीना',
    modernMarathi: 'सरकारी तिजोरी किंवा द्रव्य भांडार',
    englishMeaning: 'State treasury / royal exchequer',
    category: 'revenue',
    contextExample: 'युद्ध खर्चासाठी खजिन्यातून सुवर्ण होन काढण्यात आले.'
  },
  {
    term: 'होन',
    modernMarathi: 'शिवकालीन सुवर्ण नाणे',
    englishMeaning: 'Hon (historical gold coinage minted during Shivaji Maharaj era)',
    category: 'revenue',
    contextExample: 'शिवाजी महाराजांच्या राज्याभिषेकानिमित्त शिवराई व होन पाडले गेले.'
  },
  {
    term: 'चावर',
    modernMarathi: 'जमीन मोजण्याचे जुने परिमाण (सुमारे ५० ते १२० एकर जमीन)',
    englishMeaning: 'Chavar - historical Maratha land measurement unit (~50-120 acres)',
    category: 'revenue',
    contextExample: 'त्यांना दोन चावर जमीन शेतीसाठी इनाम दिली.'
  },
  {
    term: 'बिघा',
    modernMarathi: 'जमीन मोजण्याचे पारंपरिक परिमाण (सुमारे २० गुंठे ते १ एकर)',
    englishMeaning: 'Bigha - traditional agricultural area measurement',
    category: 'revenue',
    contextExample: 'पाच बिघे बागायत जमीन कालव्यालगत देण्यात आली.'
  },
  {
    term: 'महजर',
    modernMarathi: 'पंचांच्या उपस्थितीत झालेला सार्वजनिक निर्णय किंवा तंटानिवाडा',
    englishMeaning: 'Mahzar - formal attested judicial verdict / community consensus agreement',
    category: 'administrative',
    contextExample: 'गाव पंचायतीने पाण्याचा महजर तयार करून शिक्के मारले.'
  },
  {
    term: 'खरेदीखत',
    modernMarathi: 'जमीन किंवा स्थावर मालमत्ता विकल्याचा अधिकृत कायदेशीर दस्तऐवज',
    englishMeaning: 'Sale deed / conveyance deed of real estate or land',
    category: 'revenue',
    contextExample: 'सदर जमिनीचे खरेदीखत दस्तऐवज नोंदवून घेतले.'
  }
];

export const HISTORICAL_SAMPLES: HistoricalSample[] = [
  {
    id: 'sample-shivaji-farman',
    title: 'Chhatrapati Shivaji Maharaj Royal Farman (1674 CE)',
    titleMarathi: 'छत्रपती शिवाजी महाराजांचे रयतेच्या रक्षणाचे ऐतिहासिक फर्मान',
    era: 'Shivkaal (17th Century Maratha Empire)',
    dateStr: '८ एप्रिल १६७४ (सुहूर सन सलास सबैन)',
    location: 'रायगड राजधानी (Raigad Capital)',
    documentType: 'राजकीय आज्ञापत्र (Royal Ordinance / Farman)',
    description: 'Historical ordinance commanding commanders not to harm crops, cattle, or villagers during military encampments.',
    descriptionMarathi: 'सैन्याने रयतेची शेती, चारा व मालमत्तेचे रक्षण करावे व भाजीच्या देठासही हात लावू नये असा सक्त हुकूम.',
    modiText: '𑘫𑘿𑘨𑘲 𑘨𑘰𑘕𑘦𑘳𑘟𑘿𑘨𑘰 𑘤𑘲𑘨𑘰𑘕𑘝𑘹 | 𑘎𑘨𑘿𑘝𑘪𑘿𑘧 𑘢𑘨𑘦𑘻 𑘠𑘨𑘿𑘦𑘾 | 𑘨𑘧𑘝𑘹𑘭 𑘎𑘻𑘜𑘝𑘰𑘮𑘲 𑘄𑘢𑘟𑘿𑘨𑘪 𑘡 𑘮𑘻𑘪𑘰 | 𑘨𑘧𑘝𑘹𑘓𑘿𑘧𑘰 𑘥𑘰𑘕𑘲𑘓𑘿𑘧𑘰 𑘟𑘹𑘙𑘰𑘭𑘮𑘲 𑘮𑘰𑘝 𑘡 𑘩𑘰𑘪𑘰𑘪𑘰 | 𑘐𑘳𑘨𑘹 𑘛𑘻𑘨𑘹 𑘭𑘽𑘨𑘎𑘿𑘬𑘲𑘝 𑘨𑘰𑘏𑘰𑘪𑘲𑘝 | 𑘦𑘻𑘨𑘿𑘝𑘤 𑘭𑘳𑘟 |',
    devanagariText: 'श्री राजमुद्रा विराजते । कर्तव्य परमो धर्मः । रयतेस कोणताही उपद्रव न व्हावा । रयतेच्या भाजीच्या देठासही हात न लावावा । गुरे ढोरे संरक्षित राखावीत । मोर्तब सूद ।',
    modernMarathiText: 'श्री राजमुद्रा शोभून दिसत आहे. रयतेचे संरक्षण हेच सैन्याचे परम कर्तव्य आहे. आपल्या प्रजेला किंवा शेतकऱ्यांना कसलाही त्रास होता कामा नये. रयतेच्या शेतातील भाजीच्या देठालाही कोणी विनाकारण स्पर्श करू नये. पाळीव गुरे-ढोरे सुरक्षित ठेवावीत. ही राजाज्ञा मान्य करून शिक्कामोर्तब करण्यात येत आहे.',
    englishTranslation: 'The Royal Seal reigns supreme. Sovereign duty is our highest virtue. Let no disturbance or distress befall the peasantry (rayat). Not even a stalk of vegetable belonging to the subjects shall be taken without rightful payment. Livestock and cattle shall be zealously guarded. Ratified under the Royal Seal.',
    confidenceScore: 99.4,
    sampleImageUrl: '/samples/shivaji-farman.svg',
    archaicTermsFound: ['रयत', 'मोर्तब', 'सुहूर सन', 'सनद'],
    historicalContext: 'This letter reflects Shivaji Maharaj\'s legendary concern for agrarian welfare, prohibiting plundering by one\'s own army.',
    lines: [
      { lineNo: 1, modi: '𑘫𑘿𑘨𑘲 𑘨𑘰𑘕𑘦𑘳𑘟𑘿𑘨𑘰 𑘤𑘲𑘨𑘰𑘕𑘝𑘹 |', devanagari: 'श्री राजमुद्रा विराजते ।', modernMarathi: 'श्री राजमुद्रा शोभून दिसत आहे (राजाज्ञा जाहीर झाली).' },
      { lineNo: 2, modi: '𑘎𑘨𑘿𑘝𑘪𑘿𑘧 𑘢𑘨𑘦𑘻 𑘠𑘨𑘿𑘦𑘾 |', devanagari: 'कर्तव्य परमो धर्मः ।', modernMarathi: 'प्रजेचे रक्षण हेच सर्वोच्च कर्तव्य व धर्म आहे.' },
      { lineNo: 3, modi: '𑘨𑘧𑘝𑘹𑘭 𑘎𑘻𑘜𑘝𑘰𑘮𑘲 𑘄𑘢𑘟𑘿𑘨𑘪 𑘡 𑘮𑘻𑘪𑘰 |', devanagari: 'रयतेस कोणताही उपद्रव न व्हावा ।', modernMarathi: 'सामान्य शेतकरी व नागरिकांना कोणताही उपद्रव किंवा त्रास होऊ नये.' },
      { lineNo: 4, modi: '𑘨𑘧𑘝𑘹𑘓𑘿𑘧𑘰 𑘥𑘰𑘕𑘲𑘓𑘿𑘧𑘰 𑘟𑘹𑘙𑘰𑘭𑘮𑘲 𑘮𑘰𑘝 𑘡 𑘩𑘰𑘪𑘰𑘪𑘰 |', devanagari: 'रयतेच्या भाजीच्या देठासही हात न लावावा ।', modernMarathi: 'सैनिकांनी रयतेच्या भाजीच्या देठालाही विनामोबदला हात लावू नये.' },
      { lineNo: 5, modi: '𑘐𑘳𑘨𑘹 𑘛𑘻𑘨𑘹 𑘭𑘽𑘨𑘎𑘿𑘬𑘲𑘝 𑘨𑘰𑘏𑘰𑘪𑘲𑘝 |', devanagari: 'गुरे ढोरे संरक्षित राखावीत ।', modernMarathi: 'गावातील सर्व गायी-बैल व पशुधन पूर्णपणे सुरक्षित ठेवावेत.' },
      { lineNo: 6, modi: '𑘦𑘻𑘨𑘿𑘝𑘤 𑘭𑘳𑘟 |', devanagari: 'मोर्तब सूद ।', modernMarathi: 'अधिकृत राजमुद्रेचा शिक्का मारून अंतिम मंजुरी दिली.' }
    ],
    entities: {
      people: ['छत्रपती शिवाजी महाराज', 'निळकंठ मोरेश्वर (कारकून)'],
      places: ['रायगड राजधानी', 'राजगड हुजूर दफ्तर'],
      dates: ['सुहूर सन सलास सबैन (१६७४ ई.)'],
      amounts: ['भाजीपाला व शेतमाल संरक्षण आदेश'],
      seals: ['प्रतिपच्चंद्रलेखेव अष्टकोनी राजमुद्रा', 'मोर्तब सूद']
    }
  },
  {
    id: 'sample-peshwa-letter',
    title: 'Peshwa Bajirao I Military Dispatch (1736 CE)',
    titleMarathi: 'श्रीमंत बाजीराव पेशवे यांचे बुंदेलखंड मोहिमेवरील खलिता',
    era: 'Peshwai (18th Century)',
    dateStr: '१५ मार्च १७३६ (सुहूर सन सित सलासीन)',
    location: 'पुणे शनिवार वाडा / छावणी माळवा (Pune Shaniwar Wada)',
    documentType: 'युद्ध खलिता व रसद आज्ञा (Diplomatic War Dispatch)',
    description: 'Dispatch sent regarding cavalry logistics, treasury requisition, and coordination with Bundela allies.',
    descriptionMarathi: 'घोडदळ रसद पुरवठा, खजिन्यातून द्रव्य पाठविणे आणि किल्ल्याच्या बंदोबस्ताविषयी श्रीमंत बाजीरावांचे पत्र.',
    modiText: '𑘫𑘿𑘨𑘲𑘦𑘽𑘝 𑘢𑘹𑘫𑘪𑘹 𑘢𑘝𑘿𑘨 𑘨𑘪𑘰𑘡𑘰 | 𑘎𑘲𑘩𑘿𑘩𑘹𑘟𑘰𑘨𑘰𑘭 𑘝𑘰𑘎𑘲𑘟 𑘎𑘹𑘩𑘲 𑘕𑘰𑘝𑘹 𑘎𑘲 𑘨𑘭𑘟 𑘪 𑘝𑘻𑘣𑘏𑘰𑘡𑘰 𑘝𑘧𑘰𑘨 𑘙𑘹𑘪𑘰𑘪𑘰 | 𑘏𑘕𑘲𑘡𑘿𑘧𑘰𑘝𑘳𑘡 𑘟𑘻𑘡 𑘮𑘕𑘰𑘨 𑘮𑘻𑘡 𑘦𑘳𑘮𑘲𑘦𑘹𑘭 𑘤𑘲𑘟𑘰𑘐𑘲 𑘦𑘿𑘮𑘜𑘳𑘡 𑘟𑘿𑘧𑘰𑘪𑘹 | 𑘨𑘳𑘕𑘳 𑘎𑘰𑘨𑘎𑘳𑘡 |',
    devanagariText: 'श्रीमंत पेशवे पत्र रवाना । किल्लेदारास ताकीद केली जाते की रसद व तोफखाना तयार ठेवावा । खजिन्यातून दोन हजार होन मोहिमेस बिदागी म्हणून द्यावे । रुजू कारकून ।',
    modernMarathiText: 'श्रीमंत पेशव्यांतर्फे हे पत्र पाठवण्यात आले आहे. किल्लेदाराला सक्त ताकीद देण्यात येते की अन्नधान्य रसद आणि तोफखाना युद्धसज्ज ठेवावा. मोहिमेच्या खर्चासाठी शासकीय खजिन्यातून दोन हजार सुवर्ण होन भत्ता म्हणून तत्काळ वितरित करावेत. कारकून नोंदणीकृत पडताळणी.',
    englishTranslation: 'Dispatched from the Shrimant Peshwa. Strict instructions are issued to the castellan/fort commander to keep grain provisions and artillery ready. Two thousand gold hons shall be disbursed from the treasury towards expedition expenses and logistics. Verified by the registry scribe.',
    confidenceScore: 98.7,
    sampleImageUrl: '/samples/peshwa-letter.svg',
    archaicTermsFound: ['किल्लेदार', 'ताकीद', 'खजीना', 'होन', 'बिदागी', 'रुजू', 'कारकून'],
    historicalContext: 'Demonstrates the swift operational commands characteristic of Bajirao I\'s lightning cavalry maneuvers.',
    lines: [
      { lineNo: 1, modi: '𑘫𑘿𑘨𑘲𑘦𑘽𑘝 𑘢𑘹𑘫𑘪𑘹 𑘢𑘝𑘿𑘨 𑘨𑘪𑘰𑘡𑘰 |', devanagari: 'श्रीमंत पेशवे पत्र रवाना ।', modernMarathi: 'श्रीमंत पेशव्यांच्या आदेशानुसार हे पत्र पाठवले आहे.' },
      { lineNo: 2, modi: '𑘎𑘲𑘩𑘿𑘩𑘹𑘟𑘰𑘨𑘰𑘭 𑘝𑘰𑘎𑘲𑘟 𑘎𑘹𑘩𑘲 𑘕𑘰𑘝𑘹 |', devanagari: 'किल्लेदारास ताकीद केली जाते ।', modernMarathi: 'किल्ल्याच्या प्रमुखास (किल्लेदारास) सक्त सूचना देण्यात येते.' },
      { lineNo: 3, modi: '𑘨𑘭𑘟 𑘪 𑘝𑘻𑘣𑘏𑘰𑘡𑘰 𑘝𑘧𑘰𑘨 𑘙𑘹𑘪𑘰𑘪𑘰 |', devanagari: 'रसद व तोफखाना तयार ठेवावा ।', modernMarathi: 'सैन्यासाठी रसद पुरवठा आणि दारूगोळा-तोफखाना सदैव सज्ज ठेवावा.' },
      { lineNo: 4, modi: '𑘏𑘕𑘲𑘡𑘿𑘧𑘰𑘝𑘳𑘡 𑘟𑘻𑘡 𑘮𑘕𑘰𑘨 𑘮𑘻𑘡 𑘤𑘲𑘟𑘰𑘐𑘲 𑘟𑘿𑘧𑘰𑘪𑘹 |', devanagari: 'खजिन्यातून दोन हजार होन बिदागी द्यावे ।', modernMarathi: 'शासकीय तिजोरीतून दोन हजार सोन्याची नाणी (होन) मोहिमेच्या खर्चासाठी द्यावीत.' },
      { lineNo: 5, modi: '𑘨𑘳𑘕𑘳 𑘎𑘰𑘨𑘎𑘳𑘡 |', devanagari: 'रुजू कारकून ।', modernMarathi: 'दस्तऐवज लेखक कारकुनाने तपासणी करून मंजुरी दिली.' }
    ],
    entities: {
      people: ['श्रीमंत बाजीराव पेशवे', 'किल्लेदार', 'हुजूर कारकून'],
      places: ['शनिवार वाडा पुणे', 'माळवा छावणी'],
      dates: ['सुहूर सन सित सलासीन (१७३६ ई.)'],
      amounts: ['२,००० सुवर्ण होन (Gold Hons)'],
      seals: ['पेशवे शिकस्त राजमुद्रा', 'रुजू दफ्तरी शिक्का']
    }
  },
  {
    id: 'sample-land-sanad',
    title: 'Watan Sanad Land Charter (1812 CE)',
    titleMarathi: 'सातारा दरबारातील वतन व जमीन इनाम सनद',
    era: 'Late Maratha Period (19th Century)',
    dateStr: '२१ नोव्हेंबर १८१२',
    location: 'सातारा संस्थान (Satara Kingdom)',
    documentType: 'जमीन महसूल वतन सनद (Land Title & Revenue Grant)',
    description: 'Ancestral land deed conferring farming rights and tax exemption for community well maintenance.',
    descriptionMarathi: 'पाण्याच्या विहिरीची निगा राखल्याबद्दल आणि शेतजमिनीवर वतनदार कुटुंबाला मिळालेली करमुक्त इनाम सनद.',
    modiText: '𑘎𑘟𑘲𑘦 𑘪𑘝𑘡 𑘭𑘡𑘟 𑘢𑘝𑘿𑘨 | 𑘐𑘰𑘪 𑘫𑘲𑘪𑘰𑘨𑘰𑘝𑘲𑘩 𑘟𑘻𑘡 𑘓𑘰𑘪𑘨 𑘕𑘦𑘲𑘡 𑘂𑘡𑘰𑘦 𑘟𑘲𑘩𑘲 𑘀𑘭𑘳𑘡 𑘝𑘿𑘧𑘰𑘪𑘨 𑘎𑘻𑘜𑘝𑘰𑘮𑘲 𑘓𑘼𑘞𑘰𑘂 𑘎𑘨 𑘁𑘎𑘰𑘨𑘳 𑘡𑘧𑘹 | 𑘪𑘽𑘫𑘢𑘨𑘽𑘢𑘨𑘰 𑘥𑘻𑘐𑘪𑘚𑘰 𑘎𑘨𑘰𑘪𑘰 |',
    devanagariText: 'कदीम वतन सनद पत्र । गाव शिवारातील दोन चावर जमीन इनाम दिली असून त्यावर कोणताही चौथाई कर आकारू नये । वंशपरंपरा भोगवटा करावा ।',
    modernMarathiText: 'हे पुरातन वतन अधिकृत सनदपत्र आहे. गावाच्या हद्दीतील दोन चावर (सुमारे ५० ते १०० एकर) शेतजमीन कायमस्वरूपी बक्षीस (इनाम) म्हणून दिली गेली आहे. या जमिनीवर कोणताही सरकारी कर अथवा चौथाई आकारली जाणार नाही. वारसदारांनी पिढ्यानपिढ्या याचा उपभोग घ्यावा.',
    englishTranslation: 'Ancient hereditary title deed. Two chavars of fertile farmland within village limits have been gifted as tax-free Inam. No royal tribute or Chauth levy shall be assessed upon this land. The grantee and descendants shall peacefully enjoy perpetual ownership.',
    confidenceScore: 97.9,
    sampleImageUrl: '/samples/land-sanad.svg',
    archaicTermsFound: ['सनद', 'वतन', 'इनाम', 'चौथाई', 'चावर'],
    historicalContext: 'Crucial for genealogists and family researchers seeking ancestral village 7/12 land records dating before British rule.',
    lines: [
      { lineNo: 1, modi: '𑘎𑘟𑘲𑘦 𑘪𑘝𑘡 𑘭𑘡𑘟 𑘢𑘝𑘿𑘨 |', devanagari: 'कदीम वतन सनद पत्र ।', modernMarathi: 'हे पुरातन वंशपरंपरागत वतन अधिकारपत्र (सनद) आहे.' },
      { lineNo: 2, modi: '𑘐𑘰𑘪 𑘫𑘲𑘪𑘰𑘨𑘰𑘝𑘲𑘩 𑘟𑘻𑘡 𑘓𑘰𑘪𑘨 𑘕𑘦𑘲𑘡 𑘂𑘡𑘰𑘦 𑘟𑘲𑘩𑘲 |', devanagari: 'गाव शिवारातील दोन चावर जमीन इनाम दिली ।', modernMarathi: 'गावच्या शिवारातील दोन चावर (मोठे क्षेत्रफळ) जमीन इनाम (करमुक्त भेट) म्हणून बहाल करण्यात आली.' },
      { lineNo: 3, modi: '𑘝𑘿𑘧𑘰𑘪𑘨 𑘎𑘻𑘜𑘝𑘰𑘮𑘲 𑘓𑘼𑘞𑘰𑘂 𑘎𑘨 𑘁𑘎𑘰𑘨𑘳 𑘡𑘧𑘹 |', devanagari: 'त्यावर कोणताही चौथाई कर आकारू नये ।', modernMarathi: 'या जमिनीवर कोणताही शासकीय चौथाई कर किंवा शेतसारा आकारण्यात येऊ नये.' },
      { lineNo: 4, modi: '𑘪𑘽𑘫𑘢𑘨𑘽𑘢𑘨𑘰 𑘥𑘻𑘐𑘪𑘚𑘰 𑘎𑘨𑘰𑘪𑘰 |', devanagari: 'वंशपरंपरा भोगवटा करावा ।', modernMarathi: 'वतनदाराच्या कुटुंबाने आणि पुढील पिढ्यांनी याचा शांततेने उपभोग घ्यावा.' }
    ],
    entities: {
      people: ['गाव कामगार पाटील', 'वतनदार घराणे', 'कुलकर्णी'],
      places: ['सातारा शिवार', 'मारुती देवस्थान हद्द'],
      dates: ['२१ नोव्हेंबर १८१२ ई.'],
      amounts: ['२ चावर जमीन (सुमारे ६०-८० एकर)', 'करमुक्त इनाम'],
      seals: ['सातारा दरबार सनद मोर्तब']
    }
  },
  {
    id: 'sample-court-verdict',
    title: 'Nyayasabha Mahzar Court Verdict (1754 CE)',
    titleMarathi: 'पुणे न्यायालयात झालेला पाणी वाटप न्यायनिवाडा (महजर)',
    era: 'Peshwa Era Justice (Nyayadheesh)',
    dateStr: '४ ऑक्टोबर १७५४',
    location: 'पुणे धर्मसभा (Pune Judicial Court)',
    documentType: 'न्यायालयीन महजर (Judicial Decree / Mahzar)',
    description: 'Adjudication between two village factions concerning irrigation canal priority, signed by panchas.',
    descriptionMarathi: 'पाटबंधारे व विहिरीच्या पाण्याच्या हक्कावरून झालेल्या वादात पंचांनी दिलेला अंतिम निकालपत्र.',
    modiText: '𑘦𑘮𑘕𑘨 𑘡𑘲𑘨𑘿𑘜𑘧 𑘩𑘹𑘏 | 𑘟𑘻𑘡𑘿𑘮𑘲 𑘢𑘎𑘿𑘬𑘰𑘽𑘓𑘰 𑘦𑘕𑘎𑘳𑘨 𑘎𑘰𑘨𑘎𑘳𑘡𑘰𑘡𑘹 𑘊𑘎𑘳𑘡 𑘑𑘹𑘝𑘩𑘰 | 𑘢𑘰𑘘𑘰𑘓𑘹 𑘢𑘰𑘜𑘲 𑘢𑘿𑘨𑘞𑘦 𑘟𑘎𑘿𑘬𑘲𑘜 𑘥𑘰𑘐𑘰𑘭 𑘪 𑘡𑘽𑘝𑘨 𑘄𑘝𑘿𑘝𑘨 𑘥𑘰𑘐𑘰𑘭 𑘟𑘿𑘧𑘰𑘪𑘹 | 𑘭𑘨𑘿𑘪 𑘢𑘽𑘓 𑘭𑘰𑘎𑘿𑘬𑘲𑘟𑘰𑘨 |',
    devanagariText: 'महजर निर्णय लेख । दोन्ही पक्षांचा मजकूर कारकुनाने ऐकून घेतला । पाटाचे पाणी प्रथम दक्षिण भागास व नंतर उत्तर भागास द्यावे । सर्व पंच साक्षीदार ।',
    modernMarathiText: 'हे पंचांच्या उपस्थितीतील न्यायनिवाडा पत्र आहे. दोन्ही बाजूंच्या शेतकऱ्यांचे म्हणणे कारकुनाने नोंदवून घेतले. कालव्याचे पाणी आधी दक्षिण भागातील शेतांना व त्यानंतर उत्तर भागातील शेतांना पाळ्यानुसार सोडण्यात यावे. सर्व पंचांची स्वाक्षरी व साक्ष नमूद केली आहे.',
    englishTranslation: 'Judicial arbitration decree. The registry scribe has duly recorded arguments from both parties. Canal water turns shall be allocated first to southern sector fields and subsequently to northern fields in rotation. Attested by all community panchas.',
    confidenceScore: 98.2,
    sampleImageUrl: '/samples/court-verdict.svg',
    archaicTermsFound: ['मजकूर', 'कारकून', 'रुजू', 'महजर'],
    historicalContext: 'Shows the decentralized customary legal system (Panchayat Mahzar) practiced under the Maratha administrative law.',
    lines: [
      { lineNo: 1, modi: '𑘦𑘮𑘕𑘨 𑘡𑘲𑘨𑘿𑘜𑘧 𑘩𑘹𑘏 |', devanagari: 'महजर निर्णय लेख ।', modernMarathi: 'हे पंचांच्या संमतीने दिलेले अधिकृत न्यायनिवाडा पत्र (महजर) आहे.' },
      { lineNo: 2, modi: '𑘟𑘻𑘡𑘿𑘮𑘲 𑘢𑘎𑘿𑘬𑘰𑘽𑘓𑘰 𑘦𑘕𑘎𑘳𑘨 𑘎𑘰𑘨𑘎𑘳𑘡𑘰𑘡𑘹 𑘊𑘎𑘳𑘡 𑘑𑘹𑘝𑘩𑘰 |', devanagari: 'दोन्ही पक्षांचा मजकूर कारकुनाने ऐकून घेतला ।', modernMarathi: 'वादग्रस्त दोन्ही पक्षांचे म्हणणे व पुरावे कारकुनाने नोंदवून घेतले.' },
      { lineNo: 3, modi: '𑘢𑘰𑘘𑘰𑘓𑘹 𑘢𑘰𑘜𑘲 𑘢𑘿𑘨𑘞𑘦 𑘟𑘎𑘿𑘬𑘲𑘜 𑘥𑘰𑘐𑘰𑘭 𑘟𑘿𑘧𑘰𑘪𑘹 |', devanagari: 'पाटाचे पाणी प्रथम दक्षिण भागास द्यावे ।', modernMarathi: 'कालव्याचे पाणी प्रथम दक्षिण बाजूच्या शेतांना व नंतर उत्तर भागास पाळीनुसार द्यावे.' },
      { lineNo: 4, modi: '𑘭𑘨𑘿𑘪 𑘢𑘽𑘓 𑘭𑘰𑘎𑘿𑘬𑘲𑘟𑘰𑘨 |', devanagari: 'सर्व पंच साक्षीदार ।', modernMarathi: 'सर्व गावपंच व महाजन साक्षीदार म्हणून संमती देत आहेत.' }
    ],
    entities: {
      people: ['कान्होजी पाटील (मुकादम)', 'त्रिंबक कुलकर्णी (लेखापाल)', 'बापूजी विनायक चिटणीस'],
      places: ['पुणे धर्मसभा न्यायालय'],
      dates: ['४ ऑक्टोबर १७५४ ई.'],
      amounts: ['पाणी वाटप अधिकार व कालवा पाळी'],
      seals: ['पुणे धर्मसभा न्यायाधीश शिक्का']
    }
  }
];

// Helper maps for Modi unicode transliteration
export const MODI_TO_DEVA_MAP: Record<string, string> = {};
export const DEVA_TO_MODI_MAP: Record<string, string> = {};

MODI_CHARACTERS.forEach(item => {
  MODI_TO_DEVA_MAP[item.modi] = item.devanagari;
  DEVA_TO_MODI_MAP[item.devanagari] = item.modi;
});

// Convert Modi text to Devanagari text
export function transliterateModiToDevanagari(text: string): string {
  let result = '';
  const chars = Array.from(text);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (MODI_TO_DEVA_MAP[ch]) {
      result += MODI_TO_DEVA_MAP[ch];
    } else {
      result += ch;
    }
  }
  return result;
}

// Convert Devanagari text to Modi unicode
export function transliterateDevanagariToModi(text: string): string {
  let result = '';
  const chars = Array.from(text);
  for (let i = 0; i < chars.length; i++) {
    const ch = chars[i];
    if (DEVA_TO_MODI_MAP[ch]) {
      result += DEVA_TO_MODI_MAP[ch];
    } else {
      result += ch;
    }
  }
  return result;
}

// Detect and explain archaic terms in Marathi text
export function findArchaicTermsInText(text: string): ArchaicTerm[] {
  const found: ArchaicTerm[] = [];
  ARCHAIC_TERMS_DICTIONARY.forEach(termObj => {
    if (text.includes(termObj.term)) {
      found.push(termObj);
    }
  });
  return found;
}
