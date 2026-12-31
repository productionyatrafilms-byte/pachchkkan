/* Site text. Every key has three versions: key = English, keyhi = Hindi, keygj = Gujarati. A new line inside a text is a line break. */
const SITE_DATA = {
  title: "Pachchakkhan",
  titlehi: "पच्चक्खाण",
  titlegj: "પચ્ચક્ખાણ",

  click: "Click",
  clickhi: "क्लिक करें",
  clickgj: "ક્લિક કરો",

  "num-1": "1",
  "num-1hi": "१",
  "num-1gj": "૧",

  "num-2": "2",
  "num-2hi": "२",
  "num-2gj": "૨",

  "num-3": "3",
  "num-3hi": "३",
  "num-3gj": "૩",

  "num-4": "4",
  "num-4hi": "४",
  "num-4gj": "૪",

  home: "Home",
  homehi: "होम",
  homegj: "હોમ",

  pranam: "Pranam",
  pranamhi: "प्रणाम",
  pranamgj: "પ્રણામ",

  /* interior.html: in-<topic>-<slide>, -name = heading, -lead = line above the heading */
  "in-title-1": "4 types of Aahar(food)",
  "in-title-1hi": "आहार के 4 प्रकार",
  "in-title-1gj": "આહારના 4 પ્રકાર",

  "in-title-2": "Types of fast",
  "in-title-2hi": "तप के प्रकार:",
  "in-title-2gj": "તપના પ્રકાર",

  "in-title-3": "How to take Pachchakkhan?",
  "in-title-3hi": "पच्चक्खाण कैसे लें?",
  "in-title-3gj": "પચ્ચક્ખાણ કેવી રીતે લેવા?",

  "in-title-4": "How to Conclude the Pachchakkhan?",
  "in-title-4hi": ":पच्चक्खाण कैसे पारें?",
  "in-title-4gj": "પચ્ચક્ખાણ કેવી રીતે પાળવું?",

  "in-1-1-lead":
    "In Jainism, the food and drinks that we usually consume are divided into four categories :",
  "in-1-1-leadhi":
    "जैन धर्म में, हम आमतौर पर जिस आहार का सेवन करते हैं, उसे चार श्रेणियों में बाँटा गया है :",
  "in-1-1-leadgj":
    "જૈન ધર્મમાં, આપણે સામાન્ય રીતે જે આહાર લઈએ છીએ તેને ચાર વર્ગોમાં વહેંચવામાં આવ્યો છે :",

  "in-1-1-name": "Asanam",
  "in-1-1-namehi": "असणं",
  "in-1-1-namegj": "અસણં",

  "in-1-1":
    "refers to food that satisfies hunger, such as wheat, rice, vegetables etc.",
  "in-1-1hi":
    "उस आहार को कहते हैं, जिससे भूख मिटती है, जैसे गेहूँ, चावल, सब्ज़ियाँ आदि।",
  "in-1-1gj":
    "એટલે એવો ખોરાક, જે ભૂખ સંતોષે છે, જેમ કે ઘઉં, ચોખા, શાકભાજી વગેરે.",

  "in-1-2-name": "Paanam",
  "in-1-2-namehi": "पाणं",
  "in-1-2-namegj": "પાણં",

  "in-1-2": "refers to drinks, especially water.",
  "in-1-2hi": "का अर्थ है पेय पदार्थ, विशेष रूप से पानी।",
  "in-1-2gj": "એટલે પીવાના પદાર્થો, ખાસ કરીને પાણી.",

  "in-1-3-name": "Khaaimam",
  "in-1-3-namehi": "खाइमं",
  "in-1-3-namegj": "ખાઈમં",

  "in-1-3": "refers to light eatables, such as fruits, dry fruits etc.",
  "in-1-3hi": "का अर्थ है हल्के खाद्य पदार्थ, जैसे फल, सूखे मेवे आदि।",
  "in-1-3gj": "એટલે હળવા ખાદ્ય પદાર્થો, જેમ કે ફળો, સૂકા મેવા આદિ.",

  "in-1-4-name": "Saaimam",
  "in-1-4-namehi": "साइमं",
  "in-1-4-namegj": "સાઇમં",

  "in-1-4":
    "refers to paan, betel nut, cardamom, cloves and other mouth fresheners taken after meals.",
  "in-1-4hi":
    "का अर्थ है भोजन के बाद लिए जाने वाले पान, सुपारी, इलायची, लौंग और अन्य मुखवास।",
  "in-1-4gj":
    "એટલે જમ્યા પછી લેવામાં આવતા પાન, સોપારી, એલચી, લવિંગ અને અન્ય મુખવાસ.",

  "in-1-5":
    "Together, these four categories are referred to as Chauvihar. When water is excluded from the restriction, the remaining three categories are referred to as Tivihar. Depending on the type of fast we observe, the terms Chauvihar or Tivihar are used in the Pachchakkhan.",
  "in-1-5hi":
    "इन चारों श्रेणियों को मिलाकर चउविहार कहा जाता है। जब पानी को त्याग से अलग रखा जाता है, तो बाकी तीन श्रेणियों का त्याग तिविहार कहलाता है। हम जिस प्रकार का उपवास करते हैं, उसके अनुसार पच्चक्खाण के शब्दों में चउविहार या तिविहार शब्द का प्रयोग किया जाता है।",
  "in-1-5gj":
    "આ ચારેય વર્ગોને ચઉવિહાર કહેવાય છે. જ્યારે પાણીના ત્યાગને બાકાત રાખવામાં આવે છે, ત્યારે બાકીના ત્રણ વર્ગોના ત્યાગને તિવિહાર કહેવાય છે. આપણે જે પ્રકારનો ઉપવાસ કરીએ છીએ તેના આધારે પચ્ચક્ખાણના શબ્દોમાં ચઉવિહાર અથવા તિવિહાર શબ્દનો ઉપયોગ થાય છે.",

  "in-1-6":
    "For any type of Tapa or fast, it is important that we are clear in our minds about exactly what we are giving up and for how long. Pachchakkhan can be taken accordingly.",
  "in-1-6hi":
    "किसी भी प्रकार के तप या उपवास में यह महत्वपूर्ण है कि हमें अपने मन में स्पष्ट हो कि हम वास्तव में क्या छोड़ रहे हैं और कितने समय के लिए। उसी के अनुसार पच्चक्खाण लिया जा सकता है।",
  "in-1-6gj":
    "કોઈપણ પ્રકારના તપ કે ઉપવાસમાં મહત્ત્વની વાત એ છે કે આપણા મનમાં સ્પષ્ટ હોવું જોઈએ કે આપણે ખરેખર શું છોડી રહ્યા છીએ અને કેટલા સમય માટે. તે પ્રમાણે પચ્ચક્ખાણ લઈ શકાય.",

  "in-1-7-name": "Prahar",
  "in-1-7":
    "Take the total duration of the day. For example, if sunrise is at 7 a.m. and sunset is at 7 p.m., the daytime duration is 12 hours. Divide this duration by four to calculate the time of one Prahar.<br>Example: If the daytime duration is 12 hours, then 1 Prahar = 12 ÷ 4 = 3 hours.",
  "in-1-7-namehi": "प्रहर",
  "in-1-7hi":
    "पूरे दिन के समय की गणना करें। उदाहरण के लिए, यदि सूर्योदय सुबह 7 बजे होता है और सूर्यास्त शाम 7 बजे होता है, तो दिन की अवधि 12 घंटे होती है। इस अवधि को चार से विभाजित करने पर एक प्रहर का समय मिलता है।<br>उदाहरण: यदि दिन की अवधि 12 घंटे है, तो 1 प्रहर = 12 ÷ 4 = 3 घंटे।",
  "in-1-7-namegj": "પ્રહર",
  "in-1-7gj":
    "દિવસના કુલ સમયની ગણતરી કરો. ઉદાહરણ તરીકે, જો સૂર્યોદય સવારે 7 વાગ્યે થાય અને સૂર્યાસ્ત સાંજે 7 વાગ્યે થાય, તો દિવસનો સમયગાળો 12 કલાકનો થાય છે. આ સમયગાળાને ચારથી ભાગતાં એક પ્રહરનો સમય મળે છે.<br>ઉદાહરણ: જો દિવસનો સમયગાળો 12 કલાક હોય, તો 1 પ્રહર = 12 ÷ 4 = 3 કલાક.",

  "in-2-1-name": "Navkarshi:",
  "in-2-1-namehi": "नवकारसी :",
  "in-2-1-namegj": "નવકારશી:",

  "in-2-1": "Consuming food or water only after 48 minutes of sunrise.",
  "in-2-1hi": "सूर्योदय के ४८ मिनट बाद ही भोजन या पानी लेना ",
  "in-2-1gj": "સૂર્યોદય પછી માત્ર 48 મિનિટ પછી ખોરાક અથવા પાણી લેવું",

  "in-2-2-name": "Porisi :",
  "in-2-2-namehi": "पोरिसी :",
  "in-2-2-namegj": "પોરિસી :",

  "in-2-2":
    "Consuming food or water only after one Prahar, or approximately 3 hours after sunrise.",
  "in-2-2hi": "सूर्योदय के १ प्रहर या लगभग ३ घंटे बाद ही भोजन या पानी लेना",
  "in-2-2gj": "સૂર્યોદયના ૧ પ્રહર અથવા લગભગ ૩ કલાક પછી જ ભોજન કે પાણી લેવું. ",

  "in-2-3-name": "Sadh-Porisi :",
  "in-2-3-namehi": "साढ़-पोरिसी :",
  "in-2-3-namegj": "સાઢ-પોરિસી:",

  "in-2-3":
    "Consuming food or water only after 1.5 Prahars, or approximately 4.5 hours after sunrise. ",
  "in-2-3hi":
    "सर्योदय के १.५  प्रहर या लगभग ४.५ घंटे बाद ही भोजन या पानी लेना ",
  "in-2-3gj":
    "સૂર્યોદયના ૧.૫ પ્રહર અથવા લગભગ ૪.૫ કલાક પછી જ ભોજન કે પાણી લેવું. ",

  "in-2-4-name": "Purimuddh:",
  "in-2-4-namehi": "पुरीमुड्ढ :",
  "in-2-4-namegj": "પુરીમડ્ઢ",

  "in-2-4":
    "Consuming food or water only after 2 Prahars, or approximately 6 hours after sunrise.",
  "in-2-4hi": "सूर्योदय के २ प्रहर या लगभग ६ घंटे बाद ही भोजन या पानी लेना ",
  "in-2-4gj": "સૂર્યોદયના ૨ પ્રહર અથવા લગભગ ૬ કલાક પછી જ ભોજન કે પાણી લેવું.",

  "in-2-5-name": "Avadh:",
  "in-2-5-namehi": "अवड्ढ:",
  "in-2-5-namegj": "અવડ્ઢ:",

  "in-2-5":
    "Consuming food or water only after 3 Prahars, or approximately 9 hours after sunrise.",
  "in-2-5hi": "सूर्योदय के ३ प्रहर या लगभग ९ घंटे बाद ही भोजन या पानी लेना",
  "in-2-5gj": "સૂર્યોદયના ૩ પ્રહર અથવા લગભગ ૯ કલાક પછી જ ભોજન કે પાણી લેવું.",

  "in-2-6-name": "Ekasna:",
  "in-2-6-namehi": "एकासना:",
  "in-2-6-namegj": "એકાસણું:",

  "in-2-6":
    "Consuming food only once a day, while sitting in one place, at any time between Porisi and sunset.",
  "in-2-6hi":
    "पोरिसी से सूर्यास्त के बीच किसी भी समय, एक ही जगह पर बैठकर केवल एक बार भोजन करना।",
  "in-2-6gj":
    "પોરિસીથી સૂર્યાસ્તની વચ્ચે ગમે તે સમયે, એક જ જગ્યાએ બેસીને માત્ર એક જ વાર ભોજન કરવું.",

  "in-2-7-name": "Biyasna:",
  "in-2-7-namehi": "बियासना:",
  "in-2-7-namegj": "બિયાસણા:",

  "in-2-7": "Consuming food only twice a day, while sitting in one place. ",
  "in-2-7hi": "एक दिन में केवल दो बार ही एक जगह पर बैठकर भोजन करना",
  "in-2-7gj": "દિવસમાં માત્ર બે વાર એક જ જગ્યાએ બેસીને ભોજન લેવું",

  "in-2-8-name": "Ayambil:",
  "in-2-8-namehi": "आयंबिल:",
  "in-2-8-namegj": "આયંબિલ:",

  "in-2-8": "Consuming food only once a day, in one sitting",
  "in-2-8hi": "दिन में केवल एक ही बार बैठकर भोजन करना ",
  "in-2-8gj": "દિવસમાં માત્ર એક જ વાર બેસીને ભોજન કરવું. ",

  "in-2-9":
    "The food should not contain any vegetables, fruits or spices and should be boiled or cooked.",
  "in-2-9hi":
    "भोजन में कोई सब्ज़ी, फल या मसाला नहीं होना चाहिए और भोजन उबालकर या पकाकर बनाया जाना चाहिए।",
  "in-2-9gj":
    "ભોજનમાં કોઈ શાકભાજી, ફળ કે મસાલા ન હોવા જોઈએ અને ભોજન બાફીને અથવા રાંધીને બનાવેલું હોવું જોઈએ.",

  "in-2-10":
    "The six Vigai (milk, curd, ghee, oil, jaggery and fried food items) are also not allowed.",
  "in-2-10hi":
    "छह विगई (दूध, दही, घी, तेल, गुड़ और तेल या घी में तली हुई वस्तुएँ) की भी अनुमति नहीं है।",
  "in-2-10gj":
    "વિગઈ (દૂધ, દહીં, ઘી, તેલ, ગોળ અને તેલ અથવા ઘીમાં તળેલી વસ્તુઓ) પણ વર્જ્ય છે.",

  "in-2-11":
    "The food consists of cooked grains and pulses seasoned with salt and pepper.",
  "in-2-11hi":
    "भोजन में नमक और काली मिर्च के साथ पकाए गए अनाज और दालें होती हैं।",
  "in-2-11gj":
    " ભોજનમાં મીઠું અને મરી સાથે રાંધેલા અનાજ અને કઠોળનો સમાવેશ થાય છે.",

  "in-2-12-name": "Chouvihar Upvas:",
  "in-2-12-namehi": "चउविहार उपवास:",
  "in-2-12-namegj": "ચઉવિહાર ઉપવાસ:",

  "in-2-12":
    "Complete abstinence from food and water for the entire day (24 hours).",
  "in-2-12hi": "पूरे दिन (२४ घंटे) भोजन और पानी का त्याग करना।",
  "in-2-12gj": "આખો દિવસ (૨૪ કલાક) ભોજન અને પાણીનો ત્યાગ કરવો.",

  "in-2-13-name": "Tivihar Upvas:",
  "in-2-13-namehi": "तिविहार उपवास:",
  "in-2-13-namegj": "તિવિહાર ઉપવાસ:",

  "in-2-13":
    "Abstaining from food for 24 hours, from sunrise to sunrise the next day. Only boiled water is allowed until sunset on the day of fasting.",
  "in-2-13hi":
    "सूर्योदय से अगले दिन सूर्योदय तक (२४ घंटे) भोजन का त्याग करना। उपवास के दिन सूर्यास्त तक केवल उबला हुआ पानी पीने की अनुमति होती है।",
  "in-2-13gj":
    "સૂર્યોદયથી બીજા દિવસે સૂર્યોદય સુધી (૨૪ કલાક) ભોજનનો ત્યાગ કરવો. ઉપવાસના દિવસે સૂર્યાસ્ત સુધી માત્ર ઉકાળેલું પાણી પીવાની છૂટ હોય છે. ",

  "in-2-14-name": "Chhatth:",
  "in-2-14-namehi": "छट्ठ:",
  "in-2-14-namegj": "છઠ:",

  "in-2-14": "Observing Tivihar or Chouvihar Upvas for 2 consecutive days.",
  "in-2-14hi": "लगातार २ दिनों तक तिविहार या चउविहार उपवास करना।",
  "in-2-14gj": "સતત ૨ દિવસ સુધી તિવિહાર અથવા ચઉવિહાર ઉપવાસ કરવો.",

  "in-2-15-name": "Attham:",
  "in-2-15-namehi": "अट्ठम:",
  "in-2-15-namegj": "અઠ્ઠમ:",

  "in-2-15": "Observing Tivihar or Chouvihar Upvas for 3 consecutive days.",
  "in-2-15hi": "लगातार ३ दिनों तक तिविहार या चउविहार उपवास करना।",
  "in-2-15gj": "સતત ૩ દિવસ સુધી તિવિહાર અથવા ચઉવિહાર ઉપવાસ કરવો.",

  "in-2-16-name": "Atthai:",
  "in-2-16-namehi": "अट्ठाई:",
  "in-2-16-namegj": "અઠ્ઠાઈ:",

  "in-2-16": "Observing Tivihar or Chouvihar Upvas for 8 consecutive days.",
  "in-2-16hi": "लगातार ८ दिनों तक तिविहार या चउविहार उपवास करना।",
  "in-2-16gj": "સતત ૮ દિવસ સુધી તિવિહાર અથવા ચઉવિહાર ઉપવાસ કરવો.",

  "in-2-17-name": "Masakshaman:",
  "in-2-17-namehi": "मासक्षमण:",
  "in-2-17-namegj": "માસક્ષમણઃ",

  "in-2-17": "Observing Tivihar or Chouvihar Upvas for 30 consecutive days.",
  "in-2-17hi": "लगातार ३० दिनों तक तिविहार या चउविहार उपवास करना।",
  "in-2-17gj": "સતત ૩૦ દિવસ સુધી તિવિહાર અથવા ચઉવિહાર ઉપવાસ કરવો.",

  "in-2-18-name": "Chauvihar:",
  "in-2-18-namehi": "चउविहार:",
  "in-2-18-namegj": "ચઉવિહાર:",

  "in-2-18":
    "Abstaining from food and water after sunset until sunrise the next day.",
  "in-2-18hi": "सूर्यास्त से अगले दिन सूर्योदय तक भोजन और पानी का त्याग करना।",
  "in-2-18gj":
    "સૂર્યાસ્તથી બીજા દિવસે સૂર્યોદય સુધી ખોરાક અને પાણીનો ત્યાગ કરવો. ",

  "in-2-19-name": "Tivihar:",
  "in-2-19-namehi": "तिविहार:",
  "in-2-19-namegj": "તિવિહાર:",

  "in-2-19":
    "Abstaining from food after sunset until sunrise the next day. Only water is allowed.",
  "in-2-19hi":
    "सूर्यास्त से अगले दिन सूर्योदय तक भोजन का त्याग। सिर्फ पानी पी सकते हैं।  ",
  "in-2-19gj":
    "સૂર્યાસ્તથી બીજા દિવસે સૂર્યોદય સુધી ભોજનનો ત્યાગ. માત્ર પાણી પી શકાય છે.",

  "in-2-20-name": "Duvihar:",
  "in-2-20-namehi": "दुविहार:",
  "in-2-20-namegj": "દુવિહારઃ",

  "in-2-20":
    "Abstaining from food after sunset until sunrise the next day. Only water and medicine are allowed.",
  "in-2-20hi":
    "सूर्यास्त से अगले दिन सर्योदय तक भोजन का त्याग करना। सिर्फ पानी और दवाई ले सकते हैं। ",
  "in-2-20gj":
    "સૂર્યાસ્તથી બીજા દિવસે સૂર્યોદય સુધી ભોજનનો ત્યાગ કરવો. માત્ર પાણી અને દવા લઈ શકાય.",

  "in-3-1":
    " Pachchakkhan should be taken in front of Bhagwan or Guru Bhagwant.",
  "in-3-1hi": "पच्चक्खाण भगवान या गुरु भगवंत के समक्ष लेना चाहिए।",
  "in-3-1gj": "પચ્ચક્ખાણ ભગવાન અથવા ગુરુ ભગવંત સમક્ષ લેવું જોઈએ.",

  "in-3-2":
    "While taking Pachchakkhan, we should say “Pachchakkhami” and “Vosirami” at the appropriate places.",
  "in-3-2hi":
    "पच्चक्खाण लेते समय उचित स्थान पर “पच्चक्खामि” और “वोसिरामि” बोलना चाहिए।",
  "in-3-2gj":
    "પચ્ચક્ખાણ લેતી વખતે યોગ્ય સ્થાને “પચ્ચક્ખામિ” અને “વોસિરામિ” બોલવું જોઈએ.",

  "in-4-1":
    "Before eating food or drinking water, we should fold our hands into a fist, place them on the ground and recite 3 Navkars.",
  "in-4-1hi":
    "भोजन करने या पानी पीने से पहले अपनी मुट्ठी ज़मीन पर रखकर ३ नवकार गिनने चाहिए।",
  "in-4-1gj":
    "ભોજન લેતા પહેલાં કે પાણી પીતા પહેલાં બંને હાથની મુઠ્ઠી વાળીને જમીન પર રાખવી અને ૩ નવકાર ગણવા જોઈએ.",

  "in-4-2":
    "While eating, we must sit in one place and maintain the same posture.",
  "in-4-2hi":
    "भोजन करते समय हमें एक ही स्थान पर और एक ही स्थिति में बैठना चाहिए।",
  "in-4-2gj": "જમતી વખતે આપણે એક જગ્યાએ અને એક જ સ્થિતિમાં બેસવું જોઈએ.",

  "in-4-3": "We must drink only boiled water",
  "in-4-3hi": "हमें केवल उबला हुआ पानी ही पीना चाहिए ",
  "in-4-3gj": "આપણે માત્ર ઉકાળેલું પાણી જ પીવું જોઈએ",

  /* index.html: the four subpoints and the two circle slides */
  "home-intro-1":
    "Pachchakkhan is a religious practice that helps us follow strict discipline in eating.",
  "home-intro-1hi":
    "पच्चक्खाण एक धार्मिक विधि है, जो हमें आहार में कड़े अनुशासन का पालन करने में मदद करती है।",
  "home-intro-1gj":
    "પચ્ચક્ખાણ એક ધાર્મિક વિધિ છે, જે આપણને આહારમાં કડક શિસ્તનું પાલન કરવામાં મદદ કરે છે.",

  "home-intro-2": "Pachchakkhan means a vow or pledge",
  "home-intro-2hi": "पच्चक्खाण का अर्थ है व्रत या प्रतिज्ञा",
  "home-intro-2gj": "પચ્ચક્ખાણ એટલે વ્રત અથવા પ્રતિજ્ઞા.",

  "home-point-1": "4 types of Aahar (food)",
  "home-point-1hi": "आहार के 4 प्रकार",
  "home-point-1gj": "આહારના 4 પ્રકાર",

  "home-point-2": "Types of fast",
  "home-point-2hi": "तप के प्रकार:",
  "home-point-2gj": "તપના પ્રકાર",

  "home-point-3": "How to take Pachchakkhan?",
  "home-point-3hi": "पच्चक्खाण कैसे लें?",
  "home-point-3gj": "પચ્ચક્ખાણ કેવી રીતે લેવા?",

  "home-point-4": "How to Conclude the Pachchakkhan?",
  "home-point-4hi": ":पच्चक्खाण कैसे पारें?",
  "home-point-4gj": "પચ્ચક્ખાણ કેવી રીતે પાળવું?",
};
