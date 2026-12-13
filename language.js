/* SABKE LIYE SOCIAL — Hindi/English UI switch. User-authored content is excluded. */
(() => {
  const hiEn = {
    "सबके लिए":"For Everyone","हर किसी की आवाज़":"Everyone’s voice","खोजें":"Search","सूचनाएं":"Notifications",
    "नमस्ते 👋":"Hello 👋","आज क्या नया है?":"What’s new today?","कुछ अच्छा देखें, कुछ अच्छा साझा करें।":"Discover something good. Share something good.",
    "हमेशा मुफ्त":"Always free","आपके लिए":"For you","सभी":"All","सीखें":"Learn","मनोरंजन":"Entertainment","बिजनेस":"Business","प्रकृति":"Nature",
    "यहाँ से शुरुआत करें":"Start here","पहली पोस्ट साझा करें या लोगों को फॉलो करें।":"Share your first post or follow people.","पोस्ट बनाएं":"Create post",
    "नई चीजें खोजें":"Discover something new","ज्ञान, मनोरंजन और लोगों की प्रतिभा।":"Knowledge, entertainment and people’s talent.",
    "लोग या पोस्ट खोजें":"Search people or posts","अपनी बात साझा करें":"Share your thoughts","नई पोस्ट":"New post",
    "ऐसा कंटेंट साझा करें जिससे किसी को खुशी, जानकारी या प्रेरणा मिले।":"Share something that brings joy, knowledge or inspiration.",
    "आप क्या साझा करना चाहते हैं?":"What would you like to share?","यहाँ लिखें...":"Write here...","सम्मानजनक और सुरक्षित रहें ❤️":"Be respectful and stay safe ❤️",
    "विषय चुनें":"Choose a topic","दैनिक जीवन":"Daily life","फोटो जोड़ें (वैकल्पिक)":"Add photo (optional)",
    "इस डेमो में फोटो इसी डिवाइस पर रहेगी":"In this demo, the photo stays on this device","पोस्ट साझा करें":"Publish post",
    "अभी यह शुरुआती डेमो है। पोस्ट केवल इसी ब्राउज़र में सेव होती है, सार्वजनिक रूप से अपलोड नहीं होती।":"This is an early demo. Posts are saved only in this browser and are not uploaded publicly.",
    "आपका स्पेस":"Your space","प्रोफाइल":"Profile","नए सदस्य":"New member","सबके लिए समुदाय का हिस्सा":"Part of the For Everyone community",
    "पोस्ट":"Posts","पसंद":"Likes","फॉलोअर्स":"Followers","नाम बदलें":"Edit name","मेरी पोस्ट":"My posts",
    "आपकी सुरक्षा जरूरी है":"Your safety matters","अपनी निजी जानकारी, पता, फोन नंबर या वित्तीय जानकारी सार्वजनिक पोस्ट में साझा न करें।":"Do not share private information, address, phone number or financial details in public posts.",
    "होम":"Home","गतिविधि":"Activity","बंद करें":"Close","सूचना":"Notice","ठीक है":"OK",
    "टिप्पणियां":"Comments","अभी कोई टिप्पणी नहीं। पहली टिप्पणी आप करें।":"No comments yet. Be the first to comment.",
    "अपनी टिप्पणी लिखें":"Write your comment","सम्मानजनक भाषा का उपयोग करें...":"Please use respectful language...",
    "अधिकतम 300 अक्षर":"Maximum 300 characters","टिप्पणी भेजें":"Send comment","पहले टिप्पणी लिखें।":"Please write a comment first.",
    "टिप्पणी इसी डिवाइस पर सेव हुई।":"Comment saved on this device.","अभी गतिविधि और संदेश की सुविधा तैयार की जा रही है।":"Activity and messaging are being prepared.",
    "अभी कोई पोस्ट नहीं मिली।":"No posts found yet.","पोस्ट विकल्प":"Post options","पोस्ट की फोटो":"Post photo",
    "पोस्ट रिपोर्ट करें":"Report post","क्या इस पोस्ट में कोई समस्या है?":"Is there a problem with this post?",
    "भ्रामक जानकारी":"Misleading information","अपमानजनक सामग्री":"Abusive content","स्पैम या धोखाधड़ी":"Spam or fraud","अन्य":"Other",
    "रिपोर्ट भेजें":"Send report","डेमो रिपोर्ट दर्ज हुई।":"Demo report submitted.","पोस्ट का टेक्स्ट कॉपी किया गया।":"Post text copied.",
    "पहले कुछ लिखें या फोटो जोड़ें।":"Write something or add a photo first.","कृपया 2 MB से छोटी फोटो चुनें।":"Please choose a photo smaller than 2 MB.",
    "आपकी पोस्ट इस डिवाइस पर सेव हुई।":"Your post was saved on this device.","अपना नाम बदलें":"Change your name","नाम":"Name",
    "सेव करें":"Save","नाम अपडेट हुआ।":"Name updated.","अभी कोई नई सूचना नहीं है।":"There are no new notifications.",
    "हटाएं":"Remove","आपकी पोस्ट यहाँ दिखाई देंगी।":"Your posts will appear here.","सबके लिए होम":"For Everyone home"
  };
  const enHi = Object.fromEntries(Object.entries(hiEn).map(([hi,en]) => [en,hi]));
  const original = new WeakMap();
  const attrs = new WeakMap();
  const getLang = () => localStorage.getItem("sbl_language") === "en" ? "en" : "hi";
  const skip = node => !!node.parentElement?.closest("script,style,textarea,input,select,option,.post-text,.post-user,.comment-item,.avatar,.post-photo");
  function apply() {
    const lang = getLang(), map = lang === "en" ? hiEn : enHi;
    document.documentElement.lang = lang;
    const btn = document.getElementById("languageToggle");
    if (btn) {
      btn.textContent = lang === "hi" ? "EN" : "हिं";
      btn.setAttribute("aria-label", lang === "hi" ? "Switch to English" : "हिंदी में बदलें");
      btn.title = btn.getAttribute("aria-label");
    }
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (skip(n)) continue;
      if (!original.has(n)) original.set(n, n.nodeValue);
      const base = original.get(n), key = base.trim();
      if (map[key]) n.nodeValue = base.replace(key, map[key]);
    }
    document.querySelectorAll("[aria-label],[placeholder],[title]").forEach(el => {
      if (!attrs.has(el)) attrs.set(el, {});
      const saved = attrs.get(el);
      ["aria-label","placeholder","title"].forEach(a => {
        const val = el.getAttribute(a);
        if (val && !(a in saved)) saved[a] = val;
        if (saved[a] && map[saved[a]]) el.setAttribute(a, map[saved[a]]);
      });
    });
  }
  function init() {
    const host = document.querySelector(".top-actions");
    if (host && !document.getElementById("languageToggle")) {
      const b = document.createElement("button");
      b.id = "languageToggle"; b.type = "button"; b.className = "language-btn";
      b.addEventListener("click", () => {
        localStorage.setItem("sbl_language", getLang() === "hi" ? "en" : "hi");
        apply();
      });
      host.prepend(b);
    }
    apply();
    new MutationObserver(apply).observe(document.body, {childList:true,subtree:true,characterData:true});
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, {once:true});
  else init();
})();
