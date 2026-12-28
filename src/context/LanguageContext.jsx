import { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

export const LANGUAGES = [
  { code: "en", label: "EN", name: "English" },
  { code: "hi", label: "हिं", name: "हिंदी" },
  { code: "mr", label: "म", name: "मराठी" },
  { code: "kn", label: "ಕ", name: "ಕನ್ನಡ" },
];

export const TRANSLATIONS = {
  en: {
    // Navbar
    navHome: "Home",
    navCakes: "Cakes",
    navCafe: "Cafe",
    navAbout: "About Us",
    navGallery: "Gallery",
    navContact: "Contact",
    order: "Order",
    orderOnWa: "Order on WhatsApp",

    // Home Page
    heroBadge: "Nipani's Cake Boutique & Cafe",
    heroTagline: "Every Celebration Deserves Something Special.",
    heroSub:
      "Freshly baked happiness, delicious cakes and unforgettable cafe moments.",
    freshDaily: "Freshly Baked Daily",
    egglessOpt: "Eggless Options",
    exploreCakes: "Explore Cakes",
    discoverCafe: "Discover Our Cafe",
    cakesTitle: "Cakes loved",
    cakesItalic: "by many",
    seeAllCakes: "See All Cakes",
    bestseller: "Bestseller",
    addBtn: "Add",
    addToCart: "+ Add to Cart",
    sampleMenu: "Sample Menu",
    cafeSpecials: "Cafe",
    cafeSpecialsItalic: "Specials",
    fullMenu: "Full Menu",
    googleRating: "Google Rating",
    basedOn: "Based on",
    reviewsInNipani: "Google Reviews in Nipani",
    knownForTitle: "The cakes we're",
    knownForItalic: "known for.",
    knownForSub:
      "Our five most-requested creations, baked fresh daily in Nipani.",
    startingFrom: "Starting from",
    addItem: "ADD ITEM",

    // Cakes Page
    cakesBoutiqueBadge: "Freshly Baked Daily in Nipani",
    cakesBoutiqueTitle: "Cake",
    cakesBoutiqueItalic: "Boutique",
    cakesBoutiqueSub:
      "Handcrafted celebration cakes with custom messages, flavours & 100% eggless options.",
    searchCakesPlaceholder:
      "Search cakes (e.g. Rasmalai, Truffle, Pineapple)...",
    egglessOnly: "Eggless Only",
    showing: "Showing",
    cakesWord: "cakes",
    resetFilters: "Reset Filters",
    noCakesFound: "No cakes found",
    tryDifferentFilter: "Try a different category or search term.",

    // Cafe Page
    cafeTitle: "Cafe",
    cafeItalic: "Experience",
    cafeSub:
      "Pizzas, snacks, cold frappés & cafe specials — shares the exact same shopping cart with cakes.",
    searchCafePlaceholder: "Search pizza, fries, frappé, pasta...",
    popularOnly: "Popular Only",
    popularBadge: "Popular",
    itemsWord: "items",
    noItemsFound: "No items found",

    // About Page
    ourStory: "Our Story",
    aboutHeading: "Crafting Sweet",
    aboutItalic: "Memories.",
    aboutDesc:
      "every cake is freshly baked with quality ingredients, passion, and a touch of happiness. From celebratory cakes to cozy cafe moments, we make every visit special.",
    highlight1Title: "Fresh Ingredients",
    highlight1Desc: "Baked daily with quality ingredients",
    highlight2Title: "Trusted Quality",
    highlight3Title: "Custom Designs",
    highlight3Desc: "Made for your special celebrations",
    highlight4Title: "Cafe Experience",
    highlight4Desc: "Warm ambiance & delicious bites",
    foundersSub: "The People Behind The Sweetness",
    meetFounders: "Meet the",
    foundersItalic: "Founders",

    // Gallery Page
    galleryBadge: "Our Sweet Moments",
    galleryTitle: "Sweet",
    galleryItalic: "Gallery",
    gallerySub:
      "A glimpse of our freshly baked cakes, custom designs & cafe specials in Nipani.",
    followInsta: "Follow @happy_cakes_nipani",

    // Contact Page
    contactBadge: "We're Just A Message Away",
    contactTitle: "Contact",
    contactItalic: "Us",
    contactSub:
      "Have a custom cake idea or want to visit our cafe in Nipani? Reach out to us anytime.",
    visitStore: "Visit Our Store",
    openInMaps: "Open in Maps",
    callDirectly: "Call Us Directly",
    tapToCall: "Tap to Call",
    openingHours: "Opening Hours",
    chatOnWa: "Chat on WhatsApp",
    findUsMaps: "Find us easily on Google Maps",
    directionsSub: "Directions straight to our Nipani bakery & cafe",
    getDirections: "Get Directions",

    // Footer
    quickLinks: "Quick Links",
    visitUs: "Visit Us",
    rightsReserved: "All rights reserved.",
    demoSite: "Client Presentation Demo Website",
  },

  hi: {
    navHome: "होम",
    navCakes: "केक",
    navCafe: "कैफे",
    navAbout: "हमारे बारे में",
    navGallery: "गैलरी",
    navContact: "संपर्क",
    order: "ऑर्डर",
    orderOnWa: "WhatsApp पर ऑर्डर करें",

    heroBadge: "निपानी का केक बुटीक और कैफे",
    heroTagline: "हर जश्न कुछ खास का हकदार है।",
    heroSub: "ताज़े बेक किए हुए केक, लज़ीज़ स्वाद और यादगार कैफे पल।",
    freshDaily: "रोज़ ताज़ा बेक किया गया",
    egglessOpt: "एगलेस विकल्प उपलब्ध",
    exploreCakes: "केक देखें",
    discoverCafe: "हमारा कैफे देखें",
    cakesTitle: "सबसे पसंदीदा",
    cakesItalic: "केक",
    seeAllCakes: "सभी केक देखें",
    bestseller: "बेस्टसेलर",
    addBtn: "जोड़ें",
    addToCart: "+ कार्ट में जोड़ें",
    sampleMenu: "सैंपल मेनू",
    cafeSpecials: "कैफे",
    cafeSpecialsItalic: "स्पेशल",
    fullMenu: "पूरा मेनू",
    googleRating: "गूगल रेटिंग",
    basedOn: "आधारित",
    reviewsInNipani: "निपानी में गूगल रिव्यू",
    knownForTitle: "हमारे सबसे खास",
    knownForItalic: "केक।",
    knownForSub:
      "निपानी में रोज़ ताज़ा बनाए जाने वाले हमारे पाँच सबसे पसंदीदा केक।",
    startingFrom: "शुरुआती कीमत",
    addItem: "जोड़ें",

    cakesBoutiqueBadge: "निपानी में रोज़ ताज़ा बेक किया गया",
    cakesBoutiqueTitle: "केक",
    cakesBoutiqueItalic: "बुटीक",
    cakesBoutiqueSub:
      "कस्टम मैसेज, बेहतरीन फ्लेवर और 100% एगलेस विकल्पों के साथ सेलिब्रेशन केक।",
    searchCakesPlaceholder: "केक खोजें (जैसे रसमलाई, ट्रफल, पाइनएप्पल)...",
    egglessOnly: "केवल एगलेस",
    showing: "दिखाए जा रहे हैं",
    cakesWord: "केक",
    resetFilters: "फ़िल्टर रीसेट करें",
    noCakesFound: "कोई केक नहीं मिला",
    tryDifferentFilter: "दूसरी कैटेगरी या नाम से खोजें।",

    cafeTitle: "कैफे",
    cafeItalic: "अनुभव",
    cafeSub:
      "पिज़्ज़ा, स्नैक्स, कोल्ड फ्रैप्पे और कैफे स्पेशल — केक के साथ एक ही कार्ट में।",
    searchCafePlaceholder: "पिज़्ज़ा, फ्राइज़, फ्रैप्पे, पास्ता खोजें...",
    popularOnly: "लोकप्रिय",
    popularBadge: "पॉपुलर",
    itemsWord: "आइटम",
    noItemsFound: "कोई आइटम नहीं मिला",

    ourStory: "हमारी कहानी",
    aboutHeading: "मीठी यादों की",
    aboutItalic: "शुरुआत।",
    aboutDesc:
      "हर केक ताज़ी सामग्री, प्यार और खुशियों के साथ रोज़ बेक किया जाता है। सेलिब्रेशन केक से लेकर कैफे के खास पलों तक, हम हर मुलाकात को यादगार बनाते हैं।",
    highlight1Title: "ताज़ी सामग्री",
    highlight1Desc: "बेहतरीन सामग्री से रोज़ बेक किया गया",
    highlight2Title: "भरोसेमंद क्वालिटी",
    highlight3Title: "कस्टम डिज़ाइन",
    highlight3Desc: "आपके खास जश्न के लिए खास डिज़ाइन",
    highlight4Title: "कैफे अनुभव",
    highlight4Desc: "शानदार माहौल और स्वादिष्ट स्नैक्स",
    foundersSub: "मिठास के पीछे के चेहरे",
    meetFounders: "हमारे",
    foundersItalic: "संस्थापक",

    galleryBadge: "हमारे मीठे पल",
    galleryTitle: "स्वीट",
    galleryItalic: "गैलरी",
    gallerySub:
      "निपानी में हमारे ताज़े केक, कस्टम डिज़ाइन और कैफे स्पेशल की एक झलक।",
    followInsta: "फ़ॉलो करें @happy_cakes_nipani",

    contactBadge: "हम बस एक मैसेज दूर हैं",
    contactTitle: "संपर्क",
    contactItalic: "करें",
    contactSub:
      "कस्टम केक बनवाना हो या निपानी कैफे में आना हो — कभी भी संपर्क करें।",
    visitStore: "हमारे स्टोर पर आएं",
    openInMaps: "मैप में देखें",
    callDirectly: "सीधे कॉल करें",
    tapToCall: "कॉल करने के लिए टैप करें",
    openingHours: "खुलने का समय",
    chatOnWa: "WhatsApp पर चैट करें",
    findUsMaps: "Google Maps पर हमें आसानी से खोजें",
    directionsSub: "निपानी बेकरी और कैफे का सीधा रास्ता",
    getDirections: "रास्ता देखें",

    quickLinks: "क्विक लिंक्स",
    visitUs: "हमसे मिलें",
    rightsReserved: "सर्वाधिकार सुरक्षित।",
    demoSite: "क्लाइंट प्रेजेंटेशन डेमो वेबसाइट",
  },

  mr: {
    navHome: "होम",
    navCakes: "केक",
    navCafe: "कॅफे",
    navAbout: "आमच्याबद्दल",
    navGallery: "गॅलरी",
    navContact: "संपर्क",
    order: "ऑर्डर",
    orderOnWa: "WhatsApp वर ऑर्डर करा",

    heroBadge: "निपाणीचे केक बुटीक आणि कॅफे",
    heroTagline: "प्रत्येक सणाला काहीतरी खास असायलाच हवे.",
    heroSub: "ताजे बेक केलेले केक, चविष्ट फ्लेवर्स आणि अविस्मरणीय कॅफे क्षण.",
    freshDaily: "दररोज ताजे बेक केलेले",
    egglessOpt: "एगलेस पर्याय उपलब्ध",
    exploreCakes: "केक पहा",
    discoverCafe: "आमचा कॅफे पहा",
    cakesTitle: "सर्वांना आवडणारे",
    cakesItalic: "केक",
    seeAllCakes: "सर्व केक पहा",
    bestseller: "बेस्टसेलर",
    addBtn: "जोडा",
    addToCart: "+ कार्टमध्ये जोडा",
    sampleMenu: "सॅम्पल मेनू",
    cafeSpecials: "कॅफे",
    cafeSpecialsItalic: "स्पेशल",
    fullMenu: "पूर्ण मेनू",
    googleRating: "गुगल रेटिंग",
    basedOn: "आधारित",
    reviewsInNipani: "निपाणीमधील गुगल रिव्ह्यू",
    knownForTitle: "आमचे सर्वात खास",
    knownForItalic: "केक.",
    knownForSub:
      "निपाणीमध्ये दररोज ताजे तयार होणारे आमचे पाच सर्वाधिक पसंतीचे केक.",
    startingFrom: "सुरुवातीची किंमत",
    addItem: "जोडा",

    cakesBoutiqueBadge: "निपाणीमध्ये दररोज ताजे बेक केलेले",
    cakesBoutiqueTitle: "केक",
    cakesBoutiqueItalic: "बुटीक",
    cakesBoutiqueSub:
      "कस्टम मेसेज, उत्कृष्ट फ्लेवर्स आणि १००% एगलेस पर्यायांसह सेलिब्रेशन केक.",
    searchCakesPlaceholder: "केक शोधा (उदा. रसमलाई, ट्रफल, अननस)...",
    egglessOnly: "फक्त एगलेस",
    showing: "दाखवत आहोत",
    cakesWord: "केक",
    resetFilters: "फिल्टर रीसेट करा",
    noCakesFound: "कोणताही केक सापडला नाही",
    tryDifferentFilter: "वेगळी कॅटेगरी किंवा नाव वापरून शोधा.",

    cafeTitle: "कॅफे",
    cafeItalic: "अनुभव",
    cafeSub:
      "पिझ्झा, स्नॅक्स, कोल्ड फ्रॅप्पे आणि कॅफे स्पेशल — केकसोबत एकाच कार्टमध्ये.",
    searchCafePlaceholder: "पिझ्झा, फ्राईज, फ्रॅप्पे, पास्ता शोधा...",
    popularOnly: "लोकप्रिय",
    popularBadge: "पॉप्युलर",
    itemsWord: "आयटम",
    noItemsFound: "कोणताही आयटम सापडला नाही",

    ourStory: "आमची कहाणी",
    aboutHeading: "गोड आठवणींची",
    aboutItalic: "सुरुवात.",
    aboutDesc:
      "प्रत्येक केक ताज्या साहित्याने, प्रेमाने आणि आनंदाने दररोज बेक केला जातो. सेलिब्रेशन केकपासून कॅफेच्या खास क्षणांपर्यंत आम्ही प्रत्येक भेट खास बनवतो.",
    highlight1Title: "ताजे साहित्य",
    highlight1Desc: "दर्जेदार साहित्यासह दररोज बेक केलेले",
    highlight2Title: "विश्वासार्ह गुणवत्ता",
    highlight3Title: "कस्टम डिझाइन्स",
    highlight3Desc: "तुमच्या खास सेलिब्रेशनसाठी खास डिझाइन",
    highlight4Title: "कॅफे अनुभव",
    highlight4Desc: "छान वातावरण आणि चविष्ट स्नॅक्स",
    foundersSub: "गोडव्यामागील चेहेरे",
    meetFounders: "आमचे",
    foundersItalic: "संस्थापक",

    galleryBadge: "आमचे गोड क्षण",
    galleryTitle: "स्वीट",
    galleryItalic: "गॅलरी",
    gallerySub: "निपाणीमधील आमचे ताजे केक, कस्टम डिझाइन आणि कॅफे स्पेशलची झलक.",
    followInsta: "फॉलो करा @happy_cakes_nipani",

    contactBadge: "आम्ही फक्त एक मेसेज दूर आहोत",
    contactTitle: "संपर्क",
    contactItalic: "साधा",
    contactSub:
      "कस्टम केक बनवायचा असो किंवा निपाणी कॅफेला भेट द्यायची असो — कधीही संपर्क साधा.",
    visitStore: "आमच्या स्टोअरला भेट द्या",
    openInMaps: "मॅपमध्ये उघडा",
    callDirectly: "थेट कॉल करा",
    tapToCall: "कॉल करण्यासाठी टॅप करा",
    openingHours: "उघडण्याची वेळ",
    chatOnWa: "WhatsApp वर चॅट करा",
    findUsMaps: "Google Maps वर आम्हाला सहज शोधा",
    directionsSub: "निपाणी बेकरी आणि कॅफेचा थेट मार्ग",
    getDirections: "मार्ग पहा",

    quickLinks: "क्विक लिंक्स",
    visitUs: "भेट द्या",
    rightsReserved: "सर्व हक्क राखीव.",
    demoSite: "क्लायंट प्रेझेंटेशन डेमो वेबसाइट",
  },

  kn: {
    navHome: "ಮುಖಪುಟ",
    navCakes: "ಕೇಕ್‌ಗಳು",
    navCafe: "ಕೆಫೆ",
    navAbout: "ನಮ್ಮ ಬಗ್ಗೆ",
    navGallery: "ಗ್ಯಾಲರಿ",
    navContact: "ಸಂಪರ್ಕಿಸಿ",
    order: "ಆರ್ಡರ್",
    orderOnWa: "WhatsApp ನಲ್ಲಿ ಆರ್ಡರ್ ಮಾಡಿ",

    heroBadge: "ನಿಪ್ಪಾಣಿಯ ಕೇಕ್ ಬೊಟಿಕ್ ಮತ್ತು ಕೆಫೆ",
    heroTagline: "ಪ್ರತಿ ಆಚರಣೆಯೂ ವಿಶೇಷವಾಗಿರಬೇಕು.",
    heroSub:
      "ತಾಜಾ ಬೇಕ್ ಮಾಡಿದ ಕೇಕ್‌ಗಳು, ರುಚಿಕರ ಫ್ಲೇವರ್‌ಗಳು ಮತ್ತು ಅವಿಸ್ಮರಣೀಯ ಕೆಫೆ ಕ್ಷಣಗಳು.",
    freshDaily: "ಪ್ರತಿದಿನ ತಾಜಾ ಬೇಕ್ ಮಾಡಲಾಗುತ್ತದೆ",
    egglessOpt: "ಎಗ್‌ಲೆಸ್ ಆಯ್ಕೆಗಳು ಲಭ್ಯ",
    exploreCakes: "ಕೇಕ್‌ಗಳನ್ನು ನೋಡಿ",
    discoverCafe: "ನಮ್ಮ ಕೆಫೆ ನೋಡಿ",
    cakesTitle: "ಎಲ್ಲರಿಗೂ ಇಷ್ಟವಾದ",
    cakesItalic: "ಕೇಕ್‌ಗಳು",
    seeAllCakes: "ಎಲ್ಲಾ ಕೇಕ್‌ಗಳನ್ನು ನೋಡಿ",
    bestseller: "ಬೆಸ್ಟ್‌ಸೆಲ್ಲರ್",
    addBtn: "ಸೇರಿಸಿ",
    addToCart: "+ ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
    sampleMenu: "ಸ್ಯಾಂಪಲ್ ಮೆನು",
    cafeSpecials: "ಕೆಫೆ",
    cafeSpecialsItalic: "ಸ್ಪೆಷಲ್ಸ್",
    fullMenu: "ಪೂರ್ಣ ಮೆನು",
    googleRating: "ಗೂಗಲ್ ರೇಟಿಂಗ್",
    basedOn: "ಆಧರಿಸಿದೆ",
    reviewsInNipani: "ನಿಪ್ಪಾಣಿಯ ಗೂಗಲ್ ವಿಮರ್ಶೆಗಳು",
    knownForTitle: "ನಮ್ಮ ಅತ್ಯಂತ ಪ್ರಸಿದ್ಧ",
    knownForItalic: "ಕೇಕ್‌ಗಳು.",
    knownForSub:
      "ನಿಪ್ಪಾಣಿಯಲ್ಲಿ ಪ್ರತಿದಿನ ತಾಜಾವಾಗಿ ತಯಾರಿಸಲಾಗುವ ನಮ್ಮ ಐದು ಅತ್ಯುತ್ತಮ ಕೇಕ್‌ಗಳು.",
    startingFrom: "ಆರಂಭಿಕ ಬೆಲೆ",
    addItem: "ಸೇರಿಸಿ",

    cakesBoutiqueBadge: "ನಿಪ್ಪಾಣಿಯಲ್ಲಿ ಪ್ರತಿದಿನ ತಾಜಾ ಬೇಕ್",
    cakesBoutiqueTitle: "ಕೇಕ್",
    cakesBoutiqueItalic: "ಬೊಟಿಕ್",
    cakesBoutiqueSub:
      "ಕಸ್ಟಮ್ ಸಂದೇಶಗಳು, ರುಚಿಕರ ಫ್ಲೇವರ್‌ಗಳು ಮತ್ತು 100% ಎಗ್‌ಲೆಸ್ ಆಯ್ಕೆಗಳು.",
    searchCakesPlaceholder: "ಕೇಕ್ ಹುಡುಕಿ (ಉದಾ: ರಸಮಲೈ, ಟ್ರಫಲ್)...",
    egglessOnly: "ಎಗ್‌ಲೆಸ್ ಮಾತ್ರ",
    showing: "ತೋರಿಸಲಾಗುತ್ತಿದೆ",
    cakesWord: "ಕೇಕ್‌ಗಳು",
    resetFilters: "ಫಿಲ್ಟರ್ ಮರುಹೊಂದಿಸಿ",
    noCakesFound: "ಯಾವುದೇ ಕೇಕ್ ಕಂಡುಬಂದಿಲ್ಲ",
    tryDifferentFilter: "ಬೇರೆ ವರ್ಗ ಅಥವಾ ಹೆಸರನ್ನು ಪ್ರಯತ್ನಿಸಿ.",

    cafeTitle: "ಕೆಫೆ",
    cafeItalic: "ಅನುಭವ",
    cafeSub:
      "ಪಿಜ್ಜಾ, ಸ್ನ್ಯಾಕ್ಸ್, ಕೋಲ್ಡ್ ಫ್ರ್ಯಾಪ್ಪೆ ಮತ್ತು ಕೆಫೆ ಸ್ಪೆಷಲ್ಸ್ — ಒಂದೇ ಕಾರ್ಟ್‌ನಲ್ಲಿ.",
    searchCafePlaceholder: "ಪಿಜ್ಜಾ, ಫ್ರೈಸ್, ಫ್ರ್ಯಾಪ್ಪೆ ಹುಡುಕಿ...",
    popularOnly: "ಜನಪ್ರಿಯ ಮಾತ್ರ",
    popularBadge: "ಜನಪ್ರಿಯ",
    itemsWord: "ವಸ್ತುಗಳು",
    noItemsFound: "ಯಾವುದೇ ವಸ್ತು ಕಂಡುಬಂದಿಲ್ಲ",

    ourStory: "ನಮ್ಮ ಕಥೆ",
    aboutHeading: "ಸಿಹಿ ನೆನಪುಗಳ",
    aboutItalic: "ಸೃಷ್ಟಿ.",
    aboutDesc:
      "ಪ್ರತಿಯೊಂದು ಕೇಕ್ ಅನ್ನು ತಾಜಾ ಪದಾರ್ಥಗಳು, ಪ್ರೀತಿ ಮತ್ತು ಸಂತೋಷದಿಂದ ಪ್ರತಿದಿನ ಬೇಕ್ ಮಾಡಲಾಗುತ್ತದೆ.",
    highlight1Title: "ತಾಜಾ ಪದಾರ್ಥಗಳು",
    highlight1Desc: "ಉತ್ತಮ ಗುಣಮಟ್ಟದ ಪದಾರ್ಥಗಳಿಂದ ತಯಾರಿಸಲಾಗಿದೆ",
    highlight2Title: "ನಂಬಿಕೆಯ ಗುಣಮಟ್ಟ",
    highlight3Title: "ಕಸ್ಟಮ್ ವಿನ್ಯಾಸ",
    highlight3Desc: "ನಿಮ್ಮ ವಿಶೇಷ ಆಚರಣೆಗಳಿಗಾಗಿ ವಿಶೇಷ ವಿನ್ಯಾಸ",
    highlight4Title: "ಕೆಫೆ ಅನುಭವ",
    highlight4Desc: "ಉತ್ತಮ ವಾತಾವರಣ ಮತ್ತು ರುಚಿಕರ ತಿಂಡಿಗಳು",
    foundersSub: "ಸಿಹಿಯ ಹಿಂದಿನ ಶಕ್ತಿ",
    meetFounders: "ನಮ್ಮ",
    foundersItalic: "ಸಂಸ್ಥಾಪಕರು",

    galleryBadge: "ನಮ್ಮ ಸಿಹಿ ಕ್ಷಣಗಳು",
    galleryTitle: "ಸ್ವೀಟ್",
    galleryItalic: "ಗ್ಯಾಲರಿ",
    gallerySub:
      "ನಿಪ್ಪಾಣಿಯಲ್ಲಿನ ನಮ್ಮ ತಾಜಾ ಕೇಕ್‌ಗಳು ಮತ್ತು ಕೆಫೆ ಸ್ಪೆಷಲ್‌ಗಳ ಒಂದು ನೋಟ.",
    followInsta: "ಫಾಲೋ ಮಾಡಿ @happy_cakes_nipani",

    contactBadge: "ನಾವು ಕೇವಲ ಒಂದು ಸಂದೇಶದ ದೂರದಲ್ಲಿದ್ದೇವೆ",
    contactTitle: "ಸಂಪರ್ಕಿಸಿ",
    contactItalic: "",
    contactSub:
      "ಕಸ್ಟಮ್ ಕೇಕ್ ಅಥವಾ ಕೆಫೆ ಭೇಟಿಗಾಗಿ ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    visitStore: "ನಮ್ಮ ಅಂಗಡಿಗೆ ಭೇಟಿ ನೀಡಿ",
    openInMaps: "ನಕ್ಷೆಯಲ್ಲಿ ತೆರೆಯಿರಿ",
    callDirectly: "ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ",
    tapToCall: "ಕರೆ ಮಾಡಲು ಟ್ಯಾಪ್ ಮಾಡಿ",
    openingHours: "ತೆರೆಯುವ ಸಮಯ",
    chatOnWa: "WhatsApp ನಲ್ಲಿ ಚಾಟ್ ಮಾಡಿ",
    findUsMaps: "Google Maps ನಲ್ಲಿ ನಮ್ಮನ್ನು ಸುಲಭವಾಗಿ ಹುಡುಕಿ",
    directionsSub: "ನಿಪ್ಪಾಣಿ ಬೇಕರಿ ಮತ್ತು ಕೆಫೆಗೆ ನೇರ ಮಾರ್ಗ",
    getDirections: "ಮಾರ್ಗ ನೋಡಿ",

    quickLinks: "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು",
    visitUs: "ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ",
    rightsReserved: "ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
    demoSite: "ಕ್ಲೈಂಟ್ ಪ್ರೆಸೆಂಟೇಷನ್ ಡೆಮೊ ವೆಬ್‌ಸೈಟ್",
  },
};

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    return localStorage.getItem("happy_cakes_lang") || "en";
  });

  useEffect(() => {
    localStorage.setItem("happy_cakes_lang", lang);
  }, [lang]);

  const t = (key) => TRANSLATIONS[lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, LANGUAGES }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
