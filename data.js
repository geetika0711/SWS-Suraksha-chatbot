/* =========================================================
   data.js  —  ALL the words the bot says live in this file.
   To add a new scam: copy one { ... } block in SCENARIOS,
   change the id, keywords and the 3 language texts.
   Sources: RBI "BE(A)WARE" booklet, cybercrime.gov.in,
   NPCI safety tips, Punjab Police cyber advisories.
   ========================================================= */

// Words used on the screen, in 3 languages
const TEXT = {
  en: {
    subtitle: "Your UPI safety coach",
    history: "🕘 History",
    clear: "🧹 Clear chat",
    historyTitle: "Your past chats",
    historyNote: "Saved only on this phone. Tap a chat to open it.",
    noHistory: "No saved chats yet. Your chats with the bot will be saved here.",
    confirmClear: "Delete all your chat history from this phone?",
    deleteAll: "🗑️ Delete all history",
    historyDeleted: "All history deleted.",
    questions: "questions",
    yesDelete: "Yes, delete",
    cancel: "Cancel",
    close: "Close",
    cleared: "Chat cleared. Your old chat is saved in History.",
    warning: "Never type your real PIN or OTP here.",
    placeholder: "Describe what happened…",
    chipsLabel: "Common situations",
    greet: "Namaste! I'm SWS Suraksha Bot. Tell me about a suspicious call, message or payment request, and I'll tell you if it looks like a scam. You can type, speak with the 🎤 button, or tap a situation below.",
    why: "Why?",
    todo: "What to do:",
    helpline: 'Call <a href="tel:1930">1930</a> or report at <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a>',
    scam: "SCAM",
    safe: "SAFE",
    help: "ACT NOW",
    listen: "🔊 Listen",
    notSure: "I'm not sure yet. Tell me a bit more: who contacted you, and did they ask for your PIN, OTP, a QR scan, an app download or money? Remember: your UPI PIN is only needed to SEND money, never to receive it.",
    pinAlert: "Stop! That looks like a PIN, OTP, phone or account number, so I hid it. Never share these numbers with anyone, not even with me.",
    // --- Picture check (same as the old Suraksha UPI bot) ---
    historyLbl: "History",
    clearLbl: "Clear chat",
    imgAttached: "Screenshot attached — tap anything it shows, then send",
    flagPin: "Asks to enter PIN",
    flagRefund: "Says refund / prize",
    flagUnknown: "Unknown sender / urgent",
    removeImg: "Remove picture",
    meter: "Suraksha meter",
    meterSAFE: "Looks safe",
    meterCAUTION: "Be careful",
    meterDANGER: "Danger — stop",
    expPin: "This asks you to enter your UPI PIN. A PIN is only ever needed to SEND money, never to receive it — entering it here would pay the scammer, not you.",
    expRefund: "Unexpected refunds, cashback, or prize messages are a very common scam hook, especially combined with a link or urgency.",
    expUnknown: "Artificial urgency ('act in 10 minutes', 'today only') is a pressure tactic scammers use so you don't stop to verify.",
    imgNoFlag: "I didn't find a strong scam pattern in this specific text or your selections, but that doesn't guarantee it's safe. If money or a PIN is involved anywhere in this, treat it with caution and verify through your bank's official app before acting.",
    attachImage: "I got your picture. I can't read pictures yet, so tap the situation below that matches it, or type what it says. Make sure the picture doesn't show your PIN, OTP or card number.",
    attachOther: "I can only open pictures or .txt files. Please type what the message says.",
    listening: "Listening… speak now",
    noMic: "Voice typing works in Google Chrome on Android or a computer. Please type instead.",
    micError: "I couldn't hear you. Check the microphone permission and try again.",
    noVoice: "This device has no voice for this language. Try Google Chrome, or add the voice in your phone's settings."
  },
  hi: {
    subtitle: "आपका UPI सुरक्षा साथी",
    history: "🕘 इतिहास",
    clear: "🧹 चैट साफ़ करें",
    historyTitle: "आपकी पिछली चैट",
    historyNote: "सिर्फ इसी फ़ोन में सेव है। चैट खोलने के लिए उस पर टैप करें।",
    noHistory: "अभी कोई चैट सेव नहीं है। बॉट के साथ आपकी चैट यहाँ सेव होंगी।",
    confirmClear: "क्या इस फ़ोन से पूरी चैट हिस्ट्री मिटा दें?",
    deleteAll: "🗑️ पूरा इतिहास मिटाएं",
    historyDeleted: "पूरा इतिहास मिटा दिया गया।",
    questions: "सवाल",
    yesDelete: "हाँ, मिटाएं",
    cancel: "रहने दें",
    close: "बंद करें",
    cleared: "चैट साफ़ हो गई। आपकी पुरानी चैट इतिहास में सेव है।",
    warning: "यहाँ कभी अपना असली PIN या OTP न लिखें।",
    placeholder: "बताइए क्या हुआ…",
    chipsLabel: "आम स्थितियाँ",
    greet: "नमस्ते! मैं SWS सुरक्षा बॉट हूँ। किसी शक वाली कॉल, मैसेज या पेमेंट रिक्वेस्ट के बारे में बताइए, मैं बताऊँगा कि यह ठगी है या नहीं। आप लिख सकते हैं, 🎤 बटन से बोल सकते हैं, या नीचे कोई स्थिति चुन सकते हैं।",
    why: "क्यों?",
    todo: "क्या करें:",
    helpline: '<a href="tel:1930">1930</a> पर फ़ोन करें या <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> पर शिकायत करें',
    scam: "ठगी",
    safe: "सुरक्षित",
    help: "तुरंत करें",
    listen: "🔊 सुनें",
    notSure: "मुझे अभी पक्का नहीं पता। थोड़ा और बताइए: किसने संपर्क किया, और क्या उन्होंने PIN, OTP, QR स्कैन, ऐप डाउनलोड या पैसे मांगे? याद रखें: UPI PIN सिर्फ पैसे भेजने के लिए होता है, पैसे लेने के लिए कभी नहीं।",
    pinAlert: "रुकिए! यह PIN, OTP, फ़ोन या खाता नंबर जैसा लगता है, इसलिए मैंने इसे छिपा दिया। ये नंबर किसी को न बताएं, मुझे भी नहीं।",
    // --- Picture check (same as the old Suraksha UPI bot) ---
    historyLbl: "इतिहास",
    clearLbl: "चैट साफ़ करें",
    imgAttached: "स्क्रीनशॉट जुड़ा है — जो भी लागू हो उसे चुनें, फिर भेजें",
    flagPin: "PIN डालने को कहा",
    flagRefund: "रिफंड / इनाम बताया",
    flagUnknown: "अनजान भेजने वाला / जल्दी करने को कहा",
    removeImg: "फोटो हटाएँ",
    meter: "सुरक्षा मीटर",
    meterSAFE: "सुरक्षित लगता है",
    meterCAUTION: "सावधान रहें",
    meterDANGER: "खतरा — रुक जाइए",
    expPin: "यह आपसे UPI PIN डालने को कह रहा है। PIN सिर्फ पैसे भेजने के लिए ज़रूरी होता है, पाने के लिए नहीं — यहां PIN डालने से पैसा आपसे निकल जाएगा।",
    expRefund: "अचानक रिफंड, कैशबैक या इनाम का संदेश एक बहुत आम धोखाधड़ी का तरीका है, खासकर जब उसके साथ लिंक या जल्दी करने को कहा जाए।",
    expUnknown: "जल्दी करने का दबाव ('10 मिनट में करो', 'आज ही') एक तरीका है ताकि आप रुककर जांच न करें।",
    imgNoFlag: "इस संदेश या आपकी चुनी गई बातों में कोई स्पष्ट धोखाधड़ी का संकेत नहीं मिला, लेकिन इसका मतलब यह नहीं कि यह पूरी तरह सुरक्षित है। अगर इसमें पैसे या PIN की बात है, तो सावधान रहें और बैंक के आधिकारिक ऐप से पुष्टि करें।",
    attachImage: "आपकी फोटो मिल गई। मैं अभी फोटो पढ़ नहीं सकता, इसलिए नीचे मिलती-जुलती स्थिति चुनें या लिखें कि उसमें क्या लिखा है। ध्यान रखें कि फोटो में आपका PIN, OTP या कार्ड नंबर न दिखे।",
    attachOther: "मैं सिर्फ फोटो या .txt फ़ाइल खोल सकता हूँ। कृपया मैसेज लिखकर बताइए।",
    listening: "सुन रहा हूँ… अब बोलिए",
    noMic: "बोलकर लिखना Android या कंप्यूटर पर Google Chrome में चलता है। कृपया लिखकर बताइए।",
    micError: "मैं आपकी आवाज़ नहीं सुन पाया। माइक की अनुमति देखें और फिर कोशिश करें।",
    noVoice: "इस फ़ोन में इस भाषा की आवाज़ नहीं है। Google Chrome आज़माएं या फ़ोन की सेटिंग में आवाज़ जोड़ें।"
  },
  pa: {
    subtitle: "ਤੁਹਾਡਾ UPI ਸੁਰੱਖਿਆ ਸਾਥੀ",
    history: "🕘 ਇਤਿਹਾਸ",
    clear: "🧹 ਚੈਟ ਸਾਫ਼ ਕਰੋ",
    historyTitle: "ਤੁਹਾਡੀਆਂ ਪਿਛਲੀਆਂ ਚੈਟਾਂ",
    historyNote: "ਸਿਰਫ਼ ਇਸੇ ਫ਼ੋਨ ਵਿੱਚ ਸੇਵ ਹੈ। ਚੈਟ ਖੋਲ੍ਹਣ ਲਈ ਉਸ ਉੱਤੇ ਟੈਪ ਕਰੋ।",
    noHistory: "ਹਾਲੇ ਕੋਈ ਚੈਟ ਸੇਵ ਨਹੀਂ ਹੈ। ਬੋਟ ਨਾਲ ਤੁਹਾਡੀਆਂ ਚੈਟਾਂ ਇੱਥੇ ਸੇਵ ਹੋਣਗੀਆਂ।",
    confirmClear: "ਕੀ ਇਸ ਫ਼ੋਨ ਤੋਂ ਸਾਰੀ ਚੈਟ ਹਿਸਟਰੀ ਮਿਟਾ ਦੇਈਏ?",
    deleteAll: "🗑️ ਸਾਰਾ ਇਤਿਹਾਸ ਮਿਟਾਓ",
    historyDeleted: "ਸਾਰਾ ਇਤਿਹਾਸ ਮਿਟਾ ਦਿੱਤਾ ਗਿਆ।",
    questions: "ਸਵਾਲ",
    yesDelete: "ਹਾਂ, ਮਿਟਾਓ",
    cancel: "ਰਹਿਣ ਦਿਓ",
    close: "ਬੰਦ ਕਰੋ",
    cleared: "ਚੈਟ ਸਾਫ਼ ਹੋ ਗਈ। ਤੁਹਾਡੀ ਪੁਰਾਣੀ ਚੈਟ ਇਤਿਹਾਸ ਵਿੱਚ ਸੇਵ ਹੈ।",
    warning: "ਇੱਥੇ ਕਦੇ ਵੀ ਆਪਣਾ ਅਸਲੀ PIN ਜਾਂ OTP ਨਾ ਲਿਖੋ।",
    placeholder: "ਦੱਸੋ ਕੀ ਹੋਇਆ…",
    chipsLabel: "ਆਮ ਹਾਲਾਤ",
    greet: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ SWS ਸੁਰੱਖਿਆ ਬੋਟ ਹਾਂ। ਕਿਸੇ ਸ਼ੱਕੀ ਕਾਲ, ਮੈਸੇਜ ਜਾਂ ਪੇਮੈਂਟ ਰਿਕੁਐਸਟ ਬਾਰੇ ਦੱਸੋ, ਮੈਂ ਦੱਸਾਂਗਾ ਕਿ ਇਹ ਠੱਗੀ ਹੈ ਜਾਂ ਨਹੀਂ। ਤੁਸੀਂ ਲਿਖ ਸਕਦੇ ਹੋ, 🎤 ਬਟਨ ਨਾਲ ਬੋਲ ਸਕਦੇ ਹੋ, ਜਾਂ ਹੇਠਾਂ ਕੋਈ ਹਾਲਤ ਚੁਣ ਸਕਦੇ ਹੋ।",
    why: "ਕਿਉਂ?",
    todo: "ਕੀ ਕਰੀਏ:",
    helpline: '<a href="tel:1930">1930</a> ਉੱਤੇ ਫ਼ੋਨ ਕਰੋ ਜਾਂ <a href="https://cybercrime.gov.in" target="_blank" rel="noopener">cybercrime.gov.in</a> ਉੱਤੇ ਸ਼ਿਕਾਇਤ ਕਰੋ',
    scam: "ਠੱਗੀ",
    safe: "ਸੁਰੱਖਿਅਤ",
    help: "ਤੁਰੰਤ ਕਰੋ",
    listen: "🔊 ਸੁਣੋ",
    notSure: "ਮੈਨੂੰ ਹਾਲੇ ਪੱਕਾ ਨਹੀਂ ਪਤਾ। ਥੋੜ੍ਹਾ ਹੋਰ ਦੱਸੋ: ਕਿਸ ਨੇ ਸੰਪਰਕ ਕੀਤਾ, ਅਤੇ ਕੀ ਉਨ੍ਹਾਂ ਨੇ PIN, OTP, QR ਸਕੈਨ, ਐਪ ਡਾਊਨਲੋਡ ਜਾਂ ਪੈਸੇ ਮੰਗੇ? ਯਾਦ ਰੱਖੋ: UPI PIN ਸਿਰਫ਼ ਪੈਸੇ ਭੇਜਣ ਲਈ ਹੁੰਦਾ ਹੈ, ਪੈਸੇ ਲੈਣ ਲਈ ਕਦੇ ਨਹੀਂ।",
    pinAlert: "ਰੁਕੋ! ਇਹ PIN, OTP, ਫ਼ੋਨ ਜਾਂ ਖਾਤਾ ਨੰਬਰ ਵਰਗਾ ਲੱਗਦਾ ਹੈ, ਇਸ ਲਈ ਮੈਂ ਇਸਨੂੰ ਲੁਕਾ ਦਿੱਤਾ। ਇਹ ਨੰਬਰ ਕਿਸੇ ਨੂੰ ਨਾ ਦੱਸੋ, ਮੈਨੂੰ ਵੀ ਨਹੀਂ।",
    // --- Picture check (same as the old Suraksha UPI bot) ---
    historyLbl: "ਇਤਿਹਾਸ",
    clearLbl: "ਚੈਟ ਸਾਫ਼ ਕਰੋ",
    imgAttached: "ਸਕ੍ਰੀਨਸ਼ਾਟ ਜੁੜਿਆ ਹੈ — ਜੋ ਵੀ ਲਾਗੂ ਹੋਵੇ ਚੁਣੋ, ਫਿਰ ਭੇਜੋ",
    flagPin: "PIN ਪਾਉਣ ਲਈ ਕਿਹਾ",
    flagRefund: "ਰਿਫੰਡ / ਇਨਾਮ ਦੱਸਿਆ",
    flagUnknown: "ਅਣਜਾਣ ਭੇਜਣ ਵਾਲਾ / ਜਲਦੀ ਕਰਨ ਲਈ ਕਿਹਾ",
    removeImg: "ਫ਼ੋਟੋ ਹਟਾਓ",
    meter: "ਸੁਰੱਖਿਆ ਮੀਟਰ",
    meterSAFE: "ਸੁਰੱਖਿਅਤ ਲੱਗਦਾ ਹੈ",
    meterCAUTION: "ਸਾਵਧਾਨ ਰਹੋ",
    meterDANGER: "ਖ਼ਤਰਾ — ਰੁਕ ਜਾਓ",
    expPin: "ਇਹ ਤੁਹਾਨੂੰ UPI PIN ਪਾਉਣ ਲਈ ਕਹਿ ਰਿਹਾ ਹੈ। PIN ਸਿਰਫ਼ ਪੈਸੇ ਭੇਜਣ ਲਈ ਲੋੜੀਂਦਾ ਹੁੰਦਾ ਹੈ, ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਨਹੀਂ — ਇੱਥੇ PIN ਪਾਉਣ ਨਾਲ ਪੈਸਾ ਤੁਹਾਡੇ ਤੋਂ ਧੋਖੇਬਾਜ਼ ਨੂੰ ਜਾਵੇਗਾ, ਤੁਹਾਨੂੰ ਨਹੀਂ ਮਿਲੇਗਾ।",
    expRefund: "ਅਚਾਨਕ ਰਿਫੰਡ, ਕੈਸ਼ਬੈਕ ਜਾਂ ਇਨਾਮ ਦਾ ਸੁਨੇਹਾ ਇੱਕ ਬਹੁਤ ਆਮ ਧੋਖੇ ਦਾ ਤਰੀਕਾ ਹੈ, ਖਾਸ ਕਰਕੇ ਜਦੋਂ ਇਸਦੇ ਨਾਲ ਲਿੰਕ ਜਾਂ ਜਲਦੀ ਕਰਨ ਦਾ ਦਬਾਅ ਹੋਵੇ।",
    expUnknown: "ਬਣਾਵਟੀ ਜਲਦਬਾਜ਼ੀ ('10 ਮਿੰਟਾਂ ਵਿੱਚ ਕਰੋ', 'ਸਿਰਫ਼ ਅੱਜ') ਇੱਕ ਦਬਾਅ ਦਾ ਤਰੀਕਾ ਹੈ ਤਾਂ ਜੋ ਤੁਸੀਂ ਰੁੱਕ ਕੇ ਜਾਂਚ ਨਾ ਕਰੋ।",
    imgNoFlag: "ਇਸ ਸੁਨੇਹੇ ਜਾਂ ਤੁਹਾਡੀਆਂ ਚੁਣੀਆਂ ਗਈਆਂ ਗੱਲਾਂ ਵਿੱਚ ਕੋਈ ਸਪੱਸ਼ਟ ਧੋਖਾਧੜੀ ਦਾ ਸੰਕੇਤ ਨਹੀਂ ਮਿਲਿਆ, ਪਰ ਇਸਦਾ ਮਤਲਬ ਇਹ ਨਹੀਂ ਕਿ ਇਹ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸੁਰੱਖਿਅਤ ਹੈ। ਜੇ ਇਸ ਵਿੱਚ ਪੈਸੇ ਜਾਂ PIN ਦੀ ਗੱਲ ਹੈ, ਤਾਂ ਸਾਵਧਾਨ ਰਹੋ ਅਤੇ ਬੈਂਕ ਦੇ ਅਧਿਕਾਰਤ ਐਪ ਤੋਂ ਪੁਸ਼ਟੀ ਕਰੋ।",
    attachImage: "ਤੁਹਾਡੀ ਫ਼ੋਟੋ ਮਿਲ ਗਈ। ਮੈਂ ਹਾਲੇ ਫ਼ੋਟੋ ਪੜ੍ਹ ਨਹੀਂ ਸਕਦਾ, ਇਸ ਲਈ ਹੇਠਾਂ ਮਿਲਦੀ-ਜੁਲਦੀ ਹਾਲਤ ਚੁਣੋ ਜਾਂ ਲਿਖੋ ਕਿ ਉਸ ਵਿੱਚ ਕੀ ਲਿਖਿਆ ਹੈ। ਧਿਆਨ ਰੱਖੋ ਕਿ ਫ਼ੋਟੋ ਵਿੱਚ ਤੁਹਾਡਾ PIN, OTP ਜਾਂ ਕਾਰਡ ਨੰਬਰ ਨਾ ਦਿਸੇ।",
    attachOther: "ਮੈਂ ਸਿਰਫ਼ ਫ਼ੋਟੋ ਜਾਂ .txt ਫ਼ਾਈਲ ਖੋਲ੍ਹ ਸਕਦਾ ਹਾਂ। ਕਿਰਪਾ ਕਰਕੇ ਮੈਸੇਜ ਲਿਖ ਕੇ ਦੱਸੋ।",
    listening: "ਸੁਣ ਰਿਹਾ ਹਾਂ… ਹੁਣ ਬੋਲੋ",
    noMic: "ਬੋਲ ਕੇ ਲਿਖਣਾ Android ਜਾਂ ਕੰਪਿਊਟਰ ਉੱਤੇ Google Chrome ਵਿੱਚ ਚੱਲਦਾ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਲਿਖ ਕੇ ਦੱਸੋ।",
    micError: "ਮੈਂ ਤੁਹਾਡੀ ਆਵਾਜ਼ ਨਹੀਂ ਸੁਣ ਸਕਿਆ। ਮਾਈਕ ਦੀ ਇਜਾਜ਼ਤ ਵੇਖੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    noVoice: "ਇਸ ਫ਼ੋਨ ਵਿੱਚ ਇਸ ਭਾਸ਼ਾ ਦੀ ਆਵਾਜ਼ ਨਹੀਂ ਹੈ। Google Chrome ਵਰਤ ਕੇ ਵੇਖੋ ਜਾਂ ਫ਼ੋਨ ਦੀ ਸੈਟਿੰਗ ਵਿੱਚ ਆਵਾਜ਼ ਜੋੜੋ।"
  }
};

/* The 15 scam scenarios + 2 extra helpers ("lost money" and "safe way").
   verdict can be: "scam", "safe" or "help".
   keywords: words in English, Hinglish, Hindi and Punjabi.
   The bot gives 1 point for every keyword it finds. Most points wins. */
const SCENARIOS = [
  {
    id: "refund", icon: "↩️", verdict: "scam",
    keywords: ["refund", "रिफंड", "ਰਿਫੰਡ", "return my money", "cancel order", "order cancel", "delivery"],
    title: { en: "Fake refund call", hi: "नकली रिफंड कॉल", pa: "ਨਕਲੀ ਰਿਫੰਡ ਕਾਲ" },
    reason: {
      en: "Real refunds come back on their own. No company asks you to scan a QR code or enter your PIN to get a refund.",
      hi: "असली रिफंड अपने आप आता है। कोई भी कंपनी रिफंड के लिए QR स्कैन करने या PIN डालने को नहीं कहती।",
      pa: "ਅਸਲੀ ਰਿਫੰਡ ਆਪਣੇ ਆਪ ਆਉਂਦਾ ਹੈ। ਕੋਈ ਵੀ ਕੰਪਨੀ ਰਿਫੰਡ ਲਈ QR ਸਕੈਨ ਕਰਨ ਜਾਂ PIN ਪਾਉਣ ਲਈ ਨਹੀਂ ਕਹਿੰਦੀ।"
    },
    todo: {
      en: "Cut the call. Check your refund only inside the official app. Never enter your PIN.",
      hi: "कॉल काट दें। रिफंड सिर्फ असली ऐप में चेक करें। कभी PIN न डालें।",
      pa: "ਕਾਲ ਕੱਟ ਦਿਓ। ਰਿਫੰਡ ਸਿਰਫ਼ ਅਸਲੀ ਐਪ ਵਿੱਚ ਚੈੱਕ ਕਰੋ। ਕਦੇ ਵੀ PIN ਨਾ ਪਾਓ।"
    }
  },
  {
    id: "qr", icon: "🔳", verdict: "scam",
    keywords: ["qr", "scan", "स्कैन", "ਸਕੈਨ", "क्यूआर", "ਕਿਊਆਰ", "receive money", "पैसे लेने", "ਪੈਸੇ ਲੈਣ"],
    title: { en: "QR code 'to receive money'", hi: "'पैसे लेने' वाला QR कोड", pa: "'ਪੈਸੇ ਲੈਣ' ਵਾਲਾ QR ਕੋਡ" },
    reason: {
      en: "Scanning a QR code and entering your PIN always SENDS money. You never need a QR or PIN to receive money.",
      hi: "QR कोड स्कैन करके PIN डालने से पैसे हमेशा जाते हैं, आते नहीं। पैसे लेने के लिए QR या PIN की ज़रूरत नहीं होती।",
      pa: "QR ਕੋਡ ਸਕੈਨ ਕਰਕੇ PIN ਪਾਉਣ ਨਾਲ ਪੈਸੇ ਹਮੇਸ਼ਾ ਜਾਂਦੇ ਹਨ, ਆਉਂਦੇ ਨਹੀਂ। ਪੈਸੇ ਲੈਣ ਲਈ QR ਜਾਂ PIN ਦੀ ਲੋੜ ਨਹੀਂ ਹੁੰਦੀ।"
    },
    todo: {
      en: "Don't scan it. To receive money, just share your UPI ID or mobile number.",
      hi: "स्कैन न करें। पैसे लेने के लिए सिर्फ अपनी UPI ID या मोबाइल नंबर दें।",
      pa: "ਸਕੈਨ ਨਾ ਕਰੋ। ਪੈਸੇ ਲੈਣ ਲਈ ਸਿਰਫ਼ ਆਪਣੀ UPI ID ਜਾਂ ਮੋਬਾਈਲ ਨੰਬਰ ਦਿਓ।"
    }
  },
  {
    id: "collect", icon: "📩", verdict: "scam",
    keywords: ["collect", "request", "रिक्वेस्ट", "ਰਿਕੁਐਸਟ", "approve", "मंज़ूर", "ਮਨਜ਼ੂਰ", "pay request"],
    title: { en: "Unknown payment request", hi: "अनजान पेमेंट रिक्वेस्ट", pa: "ਅਣਜਾਣ ਪੇਮੈਂਟ ਰਿਕੁਐਸਟ" },
    reason: {
      en: "A 'collect request' asks YOU to pay. Approving it with your PIN takes money out of your account.",
      hi: "'कलेक्ट रिक्वेस्ट' में आपसे पैसे मांगे जाते हैं। PIN डालकर मंज़ूर करने से आपके खाते से पैसे कटते हैं।",
      pa: "'ਕਲੈਕਟ ਰਿਕੁਐਸਟ' ਵਿੱਚ ਤੁਹਾਡੇ ਤੋਂ ਪੈਸੇ ਮੰਗੇ ਜਾਂਦੇ ਹਨ। PIN ਪਾ ਕੇ ਮਨਜ਼ੂਰ ਕਰਨ ਨਾਲ ਤੁਹਾਡੇ ਖਾਤੇ ਵਿੱਚੋਂ ਪੈਸੇ ਕੱਟੇ ਜਾਂਦੇ ਹਨ।"
    },
    todo: {
      en: "Decline requests from people you don't know. Read the screen carefully before typing your PIN.",
      hi: "अनजान लोगों की रिक्वेस्ट रद्द (Decline) करें। PIN डालने से पहले स्क्रीन ध्यान से पढ़ें।",
      pa: "ਅਣਜਾਣ ਲੋਕਾਂ ਦੀ ਰਿਕੁਐਸਟ ਰੱਦ (Decline) ਕਰੋ। PIN ਪਾਉਣ ਤੋਂ ਪਹਿਲਾਂ ਸਕਰੀਨ ਧਿਆਨ ਨਾਲ ਪੜ੍ਹੋ।"
    }
  },
  {
    id: "mistake", icon: "😟", verdict: "scam",
    keywords: ["mistake", "galti", "गलती", "ਗਲਤੀ", "accidental", "wrong number", "galat", "गलत", "ਗਲਤ", "send back", "वापस भेज", "ਵਾਪਸ ਭੇਜ"],
    title: { en: "'Sent you money by mistake'", hi: "'गलती से पैसे भेज दिए'", pa: "'ਗਲਤੀ ਨਾਲ ਪੈਸੇ ਭੇਜ ਦਿੱਤੇ'" },
    reason: {
      en: "Scammers send a fake SMS or a small amount, then beg you to 'return' it. Often no real money came at all.",
      hi: "ठग नकली SMS या थोड़े पैसे भेजकर 'वापस' मांगते हैं। अक्सर असली पैसे आए ही नहीं होते।",
      pa: "ਠੱਗ ਨਕਲੀ SMS ਜਾਂ ਥੋੜ੍ਹੇ ਪੈਸੇ ਭੇਜ ਕੇ 'ਵਾਪਸ' ਮੰਗਦੇ ਹਨ। ਅਕਸਰ ਅਸਲੀ ਪੈਸੇ ਆਏ ਹੀ ਨਹੀਂ ਹੁੰਦੇ।"
    },
    todo: {
      en: "Check your balance in the bank app, not the SMS. Don't send money back yourself. Tell them to contact their bank.",
      hi: "SMS नहीं, बैंक ऐप में बैलेंस देखें। खुद पैसे वापस न भेजें। उन्हें अपने बैंक से बात करने को कहें।",
      pa: "SMS ਨਹੀਂ, ਬੈਂਕ ਐਪ ਵਿੱਚ ਬੈਲੈਂਸ ਵੇਖੋ। ਆਪ ਪੈਸੇ ਵਾਪਸ ਨਾ ਭੇਜੋ। ਉਨ੍ਹਾਂ ਨੂੰ ਆਪਣੇ ਬੈਂਕ ਨਾਲ ਗੱਲ ਕਰਨ ਲਈ ਕਹੋ।"
    }
  },
  {
    id: "otp", icon: "🔐", verdict: "scam",
    keywords: ["otp", "kyc", "ओटीपी", "केवाईसी", "ਓਟੀਪੀ", "ਕੇਵਾਈਸੀ", "blocked", "account band", "खाता बंद", "ਖਾਤਾ ਬੰਦ", "verify", "pin batao", "pin bata"],
    title: { en: "OTP / KYC call", hi: "OTP / KYC कॉल", pa: "OTP / KYC ਕਾਲ" },
    reason: {
      en: "Banks, RBI and NPCI never ask for your OTP, PIN or KYC on a phone call or through an SMS link.",
      hi: "बैंक, RBI या NPCI कभी फ़ोन या SMS लिंक पर OTP, PIN या KYC नहीं मांगते।",
      pa: "ਬੈਂਕ, RBI ਜਾਂ NPCI ਕਦੇ ਵੀ ਫ਼ੋਨ ਜਾਂ SMS ਲਿੰਕ ਉੱਤੇ OTP, PIN ਜਾਂ KYC ਨਹੀਂ ਮੰਗਦੇ।"
    },
    todo: {
      en: "Never share OTP or PIN. Cut the call. Do KYC only at your bank branch or in the official app.",
      hi: "OTP या PIN कभी न बताएं। कॉल काटें। KYC सिर्फ बैंक शाखा या असली ऐप से करें।",
      pa: "OTP ਜਾਂ PIN ਕਦੇ ਨਾ ਦੱਸੋ। ਕਾਲ ਕੱਟੋ। KYC ਸਿਰਫ਼ ਬੈਂਕ ਸ਼ਾਖਾ ਜਾਂ ਅਸਲੀ ਐਪ ਤੋਂ ਕਰੋ।"
    }
  },
  {
    id: "screenshare", icon: "📱", verdict: "scam",
    keywords: ["anydesk", "any desk", "teamviewer", "team viewer", "quicksupport", "quick support", "screen share", "screen sharing", "स्क्रीन शेयर", "ਸਕਰੀਨ ਸ਼ੇਅਰ", "remote"],
    title: { en: "Screen-share app", hi: "स्क्रीन-शेयर ऐप", pa: "ਸਕਰੀਨ-ਸ਼ੇਅਰ ਐਪ" },
    reason: {
      en: "Screen-share apps let the scammer see everything on your screen, including your OTP and PIN.",
      hi: "स्क्रीन-शेयर ऐप से ठग आपकी स्क्रीन पर सब कुछ देख सकता है, OTP और PIN भी।",
      pa: "ਸਕਰੀਨ-ਸ਼ੇਅਰ ਐਪ ਨਾਲ ਠੱਗ ਤੁਹਾਡੀ ਸਕਰੀਨ ਉੱਤੇ ਸਭ ਕੁਝ ਵੇਖ ਸਕਦਾ ਹੈ, OTP ਅਤੇ PIN ਵੀ।"
    },
    todo: {
      en: "Don't install it. If you already did, uninstall it now, change your UPI PIN and call your bank.",
      hi: "ऐप इंस्टॉल न करें। अगर कर लिया है तो तुरंत हटाएं, UPI PIN बदलें और बैंक को फ़ोन करें।",
      pa: "ਐਪ ਇੰਸਟਾਲ ਨਾ ਕਰੋ। ਜੇ ਕਰ ਲਈ ਹੈ ਤਾਂ ਤੁਰੰਤ ਹਟਾਓ, UPI PIN ਬਦਲੋ ਅਤੇ ਬੈਂਕ ਨੂੰ ਫ਼ੋਨ ਕਰੋ।"
    }
  },
  {
    id: "customercare", icon: "☎️", verdict: "scam",
    keywords: ["customer care", "customer service", "helpline number", "support number", "google", "कस्टमर केयर", "ਕਸਟਮਰ ਕੇਅਰ", "complaint number"],
    title: { en: "Fake customer care number", hi: "नकली कस्टमर केयर नंबर", pa: "ਨਕਲੀ ਕਸਟਮਰ ਕੇਅਰ ਨੰਬਰ" },
    reason: {
      en: "Scammers put fake helpline numbers on Google and social media.",
      hi: "ठग Google और सोशल मीडिया पर नकली हेल्पलाइन नंबर डालते हैं।",
      pa: "ਠੱਗ Google ਅਤੇ ਸੋਸ਼ਲ ਮੀਡੀਆ ਉੱਤੇ ਨਕਲੀ ਹੈਲਪਲਾਈਨ ਨੰਬਰ ਪਾਉਂਦੇ ਹਨ।"
    },
    todo: {
      en: "Take customer care numbers only from the official app or website. Real support never asks for your PIN.",
      hi: "कस्टमर केयर नंबर सिर्फ असली ऐप या वेबसाइट से लें। असली सपोर्ट कभी PIN नहीं मांगता।",
      pa: "ਕਸਟਮਰ ਕੇਅਰ ਨੰਬਰ ਸਿਰਫ਼ ਅਸਲੀ ਐਪ ਜਾਂ ਵੈੱਬਸਾਈਟ ਤੋਂ ਲਓ। ਅਸਲੀ ਸਪੋਰਟ ਕਦੇ PIN ਨਹੀਂ ਮੰਗਦੀ।"
    }
  },
  {
    id: "lottery", icon: "🎁", verdict: "scam",
    keywords: ["lottery", "prize", "you won", "inaam", "इनाम", "लॉटरी", "ਇਨਾਮ", "ਲਾਟਰੀ", "kbc", "lucky draw", "cashback", "कैशबैक", "ਕੈਸ਼ਬੈਕ", "gift", "jeet"],
    title: { en: "Lottery / prize / cashback", hi: "लॉटरी / इनाम / कैशबैक", pa: "ਲਾਟਰੀ / ਇਨਾਮ / ਕੈਸ਼ਬੈਕ" },
    reason: {
      en: "If you must pay a 'fee' or 'tax' to get a prize, it is a scam. You can't win a contest you never entered.",
      hi: "अगर इनाम पाने के लिए 'फीस' या 'टैक्स' देना पड़े, तो यह ठगी है। जिस मुकाबले में आपने भाग नहीं लिया, उसमें आप जीत नहीं सकते।",
      pa: "ਜੇ ਇਨਾਮ ਲੈਣ ਲਈ 'ਫੀਸ' ਜਾਂ 'ਟੈਕਸ' ਦੇਣਾ ਪਵੇ, ਤਾਂ ਇਹ ਠੱਗੀ ਹੈ। ਜਿਸ ਮੁਕਾਬਲੇ ਵਿੱਚ ਤੁਸੀਂ ਹਿੱਸਾ ਨਹੀਂ ਲਿਆ, ਉਸ ਵਿੱਚ ਤੁਸੀਂ ਜਿੱਤ ਨਹੀਂ ਸਕਦੇ।"
    },
    todo: {
      en: "Ignore it. Don't pay anything and don't open the link. Block the number.",
      hi: "ध्यान न दें। कोई पैसे न भरें, लिंक न खोलें। नंबर ब्लॉक करें।",
      pa: "ਧਿਆਨ ਨਾ ਦਿਓ। ਕੋਈ ਪੈਸੇ ਨਾ ਭਰੋ, ਲਿੰਕ ਨਾ ਖੋਲ੍ਹੋ। ਨੰਬਰ ਬਲੌਕ ਕਰੋ।"
    }
  },
  {
    id: "job", icon: "💼", verdict: "scam",
    keywords: ["job", "naukri", "नौकरी", "ਨੌਕਰੀ", "task", "part time", "work from home", "like videos", "youtube", "telegram", "invest", "earn money", "कमाई", "ਕਮਾਈ"],
    title: { en: "Fake job / online task", hi: "नकली नौकरी / ऑनलाइन टास्क", pa: "ਨਕਲੀ ਨੌਕਰੀ / ਆਨਲਾਈਨ ਟਾਸਕ" },
    reason: {
      en: "Fake jobs pay a little at first, then ask you to 'invest' or pay a fee to earn more. Real jobs never ask you to pay.",
      hi: "नकली नौकरी वाले पहले थोड़े पैसे देते हैं, फिर 'निवेश' या फीस मांगते हैं। असली नौकरी में पैसे नहीं भरने पड़ते।",
      pa: "ਨਕਲੀ ਨੌਕਰੀ ਵਾਲੇ ਪਹਿਲਾਂ ਥੋੜ੍ਹੇ ਪੈਸੇ ਦਿੰਦੇ ਹਨ, ਫਿਰ 'ਨਿਵੇਸ਼' ਜਾਂ ਫੀਸ ਮੰਗਦੇ ਹਨ। ਅਸਲੀ ਨੌਕਰੀ ਵਿੱਚ ਪੈਸੇ ਨਹੀਂ ਭਰਨੇ ਪੈਂਦੇ।"
    },
    todo: {
      en: "Stop and don't pay anything. Leave the Telegram or WhatsApp group and report it.",
      hi: "रुक जाएं, कोई पैसा न दें। Telegram या WhatsApp ग्रुप छोड़ें और शिकायत करें।",
      pa: "ਰੁਕ ਜਾਓ, ਕੋਈ ਪੈਸਾ ਨਾ ਦਿਓ। Telegram ਜਾਂ WhatsApp ਗਰੁੱਪ ਛੱਡੋ ਅਤੇ ਸ਼ਿਕਾਇਤ ਕਰੋ।"
    }
  },
  {
    id: "bill", icon: "💡", verdict: "scam",
    keywords: ["electricity", "bijli", "बिजली", "ਬਿਜਲੀ", "bill", "बिल", "ਬਿੱਲ", "power cut", "disconnect", "connection", "कनेक्शन", "ਕੁਨੈਕਸ਼ਨ"],
    title: { en: "Electricity bill SMS", hi: "बिजली बिल SMS", pa: "ਬਿਜਲੀ ਬਿੱਲ SMS" },
    reason: {
      en: "Electricity boards don't send SMS from personal numbers saying 'your power will be cut tonight, call this officer'.",
      hi: "बिजली विभाग निजी नंबर से 'आज रात बिजली कटेगी, इस अफसर को फ़ोन करें' जैसे SMS नहीं भेजता।",
      pa: "ਬਿਜਲੀ ਵਿਭਾਗ ਨਿੱਜੀ ਨੰਬਰ ਤੋਂ 'ਅੱਜ ਰਾਤ ਬਿਜਲੀ ਕੱਟੀ ਜਾਵੇਗੀ, ਇਸ ਅਫ਼ਸਰ ਨੂੰ ਫ਼ੋਨ ਕਰੋ' ਵਰਗੇ SMS ਨਹੀਂ ਭੇਜਦਾ।"
    },
    todo: {
      en: "Don't call that number or open the link. Check your bill only on the official board website or app.",
      hi: "उस नंबर पर फ़ोन न करें, लिंक न खोलें। बिल सिर्फ बिजली विभाग की असली वेबसाइट या ऐप पर देखें।",
      pa: "ਉਸ ਨੰਬਰ ਉੱਤੇ ਫ਼ੋਨ ਨਾ ਕਰੋ, ਲਿੰਕ ਨਾ ਖੋਲ੍ਹੋ। ਬਿੱਲ ਸਿਰਫ਼ ਬਿਜਲੀ ਵਿਭਾਗ ਦੀ ਅਸਲੀ ਵੈੱਬਸਾਈਟ ਜਾਂ ਐਪ ਉੱਤੇ ਵੇਖੋ।"
    }
  },
  {
    id: "olx", icon: "🪖", verdict: "scam",
    keywords: ["olx", "buyer", "selling", "बेच", "ਵੇਚ", "army", "आर्मी", "ਆਰਮੀ", "fauji", "फौजी", "ਫੌਜੀ", "marketplace", "advance"],
    title: { en: "Fake buyer ('army officer')", hi: "नकली खरीदार ('फौजी')", pa: "ਨਕਲੀ ਖਰੀਦਦਾਰ ('ਫੌਜੀ')" },
    reason: {
      en: "Fake buyers, often saying they are army officers, send a QR or request and say 'enter PIN to receive payment'.",
      hi: "नकली खरीदार, जो अक्सर खुद को फौजी बताते हैं, QR या रिक्वेस्ट भेजकर कहते हैं 'पैसे लेने के लिए PIN डालो'।",
      pa: "ਨਕਲੀ ਖਰੀਦਦਾਰ, ਜੋ ਅਕਸਰ ਆਪਣੇ ਆਪ ਨੂੰ ਫੌਜੀ ਦੱਸਦੇ ਹਨ, QR ਜਾਂ ਰਿਕੁਐਸਟ ਭੇਜ ਕੇ ਕਹਿੰਦੇ ਹਨ 'ਪੈਸੇ ਲੈਣ ਲਈ PIN ਪਾਓ'।"
    },
    todo: {
      en: "Take payment only by sharing your UPI ID. Never scan their QR or enter a PIN to receive money.",
      hi: "पैसे सिर्फ अपनी UPI ID देकर लें। उनका QR स्कैन न करें, पैसे लेने के लिए PIN न डालें।",
      pa: "ਪੈਸੇ ਸਿਰਫ਼ ਆਪਣੀ UPI ID ਦੇ ਕੇ ਲਓ। ਉਨ੍ਹਾਂ ਦਾ QR ਸਕੈਨ ਨਾ ਕਰੋ, ਪੈਸੇ ਲੈਣ ਲਈ PIN ਨਾ ਪਾਓ।"
    }
  },
  {
    id: "screenshot", icon: "🧾", verdict: "scam",
    keywords: ["screenshot", "स्क्रीनशॉट", "ਸਕਰੀਨਸ਼ਾਟ", "payment done", "fake payment", "shop", "dukaan", "दुकान", "ਦੁਕਾਨ", "customer paid"],
    title: { en: "Fake payment screenshot", hi: "नकली पेमेंट स्क्रीनशॉट", pa: "ਨਕਲੀ ਪੇਮੈਂਟ ਸਕਰੀਨਸ਼ਾਟ" },
    reason: {
      en: "Payment screenshots and SMS can be faked easily with apps.",
      hi: "पेमेंट का स्क्रीनशॉट और SMS ऐप से आसानी से नकली बनाए जा सकते हैं।",
      pa: "ਪੇਮੈਂਟ ਦਾ ਸਕਰੀਨਸ਼ਾਟ ਅਤੇ SMS ਐਪ ਨਾਲ ਆਸਾਨੀ ਨਾਲ ਨਕਲੀ ਬਣਾਏ ਜਾ ਸਕਦੇ ਹਨ।"
    },
    todo: {
      en: "Before handing over goods, check that the money really arrived in your own bank/UPI app or sound box.",
      hi: "सामान देने से पहले अपने बैंक/UPI ऐप या साउंड बॉक्स में पक्का करें कि पैसे सच में आए हैं।",
      pa: "ਸਮਾਨ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਆਪਣੇ ਬੈਂਕ/UPI ਐਪ ਜਾਂ ਸਾਊਂਡ ਬਾਕਸ ਵਿੱਚ ਪੱਕਾ ਕਰੋ ਕਿ ਪੈਸੇ ਸੱਚਮੁੱਚ ਆਏ ਹਨ।"
    }
  },
  {
    id: "arrest", icon: "🚔", verdict: "scam",
    keywords: ["police", "पुलिस", "ਪੁਲਿਸ", "cbi", "digital arrest", "arrest", "गिरफ्तार", "ਗ੍ਰਿਫ਼ਤਾਰ", "customs", "parcel", "पार्सल", "ਪਾਰਸਲ", "video call", "court"],
    title: { en: "'Digital arrest' / police call", hi: "'डिजिटल अरेस्ट' / पुलिस कॉल", pa: "'ਡਿਜੀਟਲ ਅਰੈਸਟ' / ਪੁਲਿਸ ਕਾਲ" },
    reason: {
      en: "Police, CBI or courts never arrest anyone on a video call or ask for money to 'clear your name'. 'Digital arrest' is not real.",
      hi: "पुलिस, CBI या कोर्ट कभी वीडियो कॉल पर गिरफ्तार नहीं करते, न 'नाम साफ़ करने' के लिए पैसे मांगते हैं। 'डिजिटल अरेस्ट' जैसा कुछ नहीं होता।",
      pa: "ਪੁਲਿਸ, CBI ਜਾਂ ਅਦਾਲਤ ਕਦੇ ਵੀ ਵੀਡੀਓ ਕਾਲ ਉੱਤੇ ਗ੍ਰਿਫ਼ਤਾਰ ਨਹੀਂ ਕਰਦੇ, ਨਾ ਹੀ 'ਨਾਂ ਸਾਫ਼ ਕਰਨ' ਲਈ ਪੈਸੇ ਮੰਗਦੇ ਹਨ। 'ਡਿਜੀਟਲ ਅਰੈਸਟ' ਵਰਗਾ ਕੁਝ ਨਹੀਂ ਹੁੰਦਾ।"
    },
    todo: {
      en: "Cut the call and don't pay. Tell your family right away.",
      hi: "कॉल काटें और पैसे न दें। तुरंत अपने परिवार को बताएं।",
      pa: "ਕਾਲ ਕੱਟੋ ਅਤੇ ਪੈਸੇ ਨਾ ਦਿਓ। ਤੁਰੰਤ ਆਪਣੇ ਪਰਿਵਾਰ ਨੂੰ ਦੱਸੋ।"
    }
  },
  {
    id: "link", icon: "🔗", verdict: "scam",
    keywords: ["link", "लिंक", "ਲਿੰਕ", "apk", "click", "download", "reward points", "रिवॉर्ड", "ਰਿਵਾਰਡ", "wedding card", "शादी का कार्ड"],
    title: { en: "Unknown link or .apk file", hi: "अनजान लिंक या .apk फ़ाइल", pa: "ਅਣਜਾਣ ਲਿੰਕ ਜਾਂ .apk ਫ਼ਾਈਲ" },
    reason: {
      en: "Unknown links and .apk files can steal your SMS, OTP and bank details.",
      hi: "अनजान लिंक और .apk फ़ाइलें आपके SMS, OTP और बैंक की जानकारी चुरा सकती हैं।",
      pa: "ਅਣਜਾਣ ਲਿੰਕ ਅਤੇ .apk ਫ਼ਾਈਲਾਂ ਤੁਹਾਡੇ SMS, OTP ਅਤੇ ਬੈਂਕ ਦੀ ਜਾਣਕਾਰੀ ਚੋਰੀ ਕਰ ਸਕਦੀਆਂ ਹਨ।"
    },
    todo: {
      en: "Don't open it. Install apps only from Play Store or App Store. If you already opened it, tell your bank.",
      hi: "न खोलें। ऐप सिर्फ Play Store या App Store से डालें। अगर खोल लिया है तो बैंक को बताएं।",
      pa: "ਨਾ ਖੋਲ੍ਹੋ। ਐਪ ਸਿਰਫ਼ Play Store ਜਾਂ App Store ਤੋਂ ਪਾਓ। ਜੇ ਖੋਲ੍ਹ ਲਿਆ ਹੈ ਤਾਂ ਬੈਂਕ ਨੂੰ ਦੱਸੋ।"
    }
  },
  {
    id: "friend", icon: "👤", verdict: "scam",
    keywords: ["friend", "dost", "दोस्त", "ਦੋਸਤ", "relative", "रिश्तेदार", "ਰਿਸ਼ਤੇਦਾਰ", "uncle", "new number", "naya number", "नया नंबर", "ਨਵਾਂ ਨੰਬਰ", "urgent", "hospital", "emergency", "facebook"],
    title: { en: "'Friend' asking for urgent money", hi: "'दोस्त' जल्दी में पैसे मांगे", pa: "'ਦੋਸਤ' ਜਲਦੀ ਪੈਸੇ ਮੰਗੇ" },
    reason: {
      en: "Scammers copy a friend's photo or say 'this is my new number' and ask for money urgently.",
      hi: "ठग दोस्त की फोटो लगाकर या 'यह मेरा नया नंबर है' कहकर जल्दी में पैसे मांगते हैं।",
      pa: "ਠੱਗ ਦੋਸਤ ਦੀ ਫ਼ੋਟੋ ਲਾ ਕੇ ਜਾਂ 'ਇਹ ਮੇਰਾ ਨਵਾਂ ਨੰਬਰ ਹੈ' ਕਹਿ ਕੇ ਜਲਦੀ ਵਿੱਚ ਪੈਸੇ ਮੰਗਦੇ ਹਨ।"
    },
    todo: {
      en: "Call the person on their old number before you pay anything.",
      hi: "पैसे भेजने से पहले उस व्यक्ति को उसके पुराने नंबर पर फ़ोन करें।",
      pa: "ਪੈਸੇ ਭੇਜਣ ਤੋਂ ਪਹਿਲਾਂ ਉਸ ਵਿਅਕਤੀ ਨੂੰ ਉਸਦੇ ਪੁਰਾਣੇ ਨੰਬਰ ਉੱਤੇ ਫ਼ੋਨ ਕਰੋ।"
    }
  },

  /* ---------- 2 helpers (not scams) ---------- */
  {
    id: "lost", icon: "🆘", verdict: "help",
    keywords: ["lost money", "money gone", "paise gaye", "paise kat", "पैसे कट", "पैसे चले गए", "ठगी हो गई", "ਪੈਸੇ ਕੱਟ", "ਠੱਗੀ ਹੋ ਗਈ", "fraud ho gaya", "fraud hua", "i got scammed", "cheated"],
    title: { en: "I already lost money", hi: "मेरे पैसे चले गए", pa: "ਮੇਰੇ ਪੈਸੇ ਚਲੇ ਗਏ" },
    reason: {
      en: "Act fast. The first few hours matter most to stop the money.",
      hi: "जल्दी करें। पैसे रुकवाने के लिए पहले कुछ घंटे सबसे ज़रूरी हैं।",
      pa: "ਜਲਦੀ ਕਰੋ। ਪੈਸੇ ਰੁਕਵਾਉਣ ਲਈ ਪਹਿਲੇ ਕੁਝ ਘੰਟੇ ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ ਹਨ।"
    },
    todo: {
      en: "1) Call 1930 right now. 2) Report at cybercrime.gov.in. 3) Call your bank to block UPI. 4) Keep screenshots and the transaction ID.",
      hi: "1) अभी 1930 पर फ़ोन करें। 2) cybercrime.gov.in पर शिकायत करें। 3) बैंक को फ़ोन करके UPI बंद करवाएं। 4) स्क्रीनशॉट और ट्रांज़ैक्शन ID संभालकर रखें।",
      pa: "1) ਹੁਣੇ 1930 ਉੱਤੇ ਫ਼ੋਨ ਕਰੋ। 2) cybercrime.gov.in ਉੱਤੇ ਸ਼ਿਕਾਇਤ ਕਰੋ। 3) ਬੈਂਕ ਨੂੰ ਫ਼ੋਨ ਕਰਕੇ UPI ਬੰਦ ਕਰਵਾਓ। 4) ਸਕਰੀਨਸ਼ਾਟ ਅਤੇ ਟ੍ਰਾਂਜ਼ੈਕਸ਼ਨ ID ਸੰਭਾਲ ਕੇ ਰੱਖੋ।"
    }
  },
  {
    id: "safeway", icon: "✅", verdict: "safe",
    keywords: ["how to receive", "safe way", "is it safe", "paise kaise le", "पैसे कैसे लें", "ਪੈਸੇ ਕਿਵੇਂ ਲਈਏ", "safely"],
    title: { en: "Safe way to receive money", hi: "पैसे लेने का सही तरीका", pa: "ਪੈਸੇ ਲੈਣ ਦਾ ਸਹੀ ਤਰੀਕਾ" },
    reason: {
      en: "To receive money you only share your UPI ID, mobile number or your own QR. The PIN is only for SENDING money.",
      hi: "पैसे लेने के लिए सिर्फ अपनी UPI ID, मोबाइल नंबर या अपना QR दें। PIN सिर्फ पैसे भेजने के लिए होता है।",
      pa: "ਪੈਸੇ ਲੈਣ ਲਈ ਸਿਰਫ਼ ਆਪਣੀ UPI ID, ਮੋਬਾਈਲ ਨੰਬਰ ਜਾਂ ਆਪਣਾ QR ਦਿਓ। PIN ਸਿਰਫ਼ ਪੈਸੇ ਭੇਜਣ ਲਈ ਹੁੰਦਾ ਹੈ।"
    },
    todo: {
      en: "Check that the money arrived in your bank app. Never enter your PIN to receive.",
      hi: "बैंक ऐप में देखें कि पैसे आ गए। पैसे लेने के लिए कभी PIN न डालें।",
      pa: "ਬੈਂਕ ਐਪ ਵਿੱਚ ਵੇਖੋ ਕਿ ਪੈਸੇ ਆ ਗਏ। ਪੈਸੇ ਲੈਣ ਲਈ ਕਦੇ PIN ਨਾ ਪਾਓ।"
    }
  }
];
