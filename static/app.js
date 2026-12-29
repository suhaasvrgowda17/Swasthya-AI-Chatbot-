// ==================== CUSTOM VECTOR ICONS & AVATARS ====================
const BOT_AVATAR_SVG = `
<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="hsBotBody" cx="35%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="68%" stop-color="#e9efff"/>
      <stop offset="100%" stop-color="#b8c9f0"/>
    </radialGradient>
    <linearGradient id="hsBotEar" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#87a6ff"/>
      <stop offset="100%" stop-color="#4e62c8"/>
    </linearGradient>
    <linearGradient id="hsBotVisor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#192a54"/>
      <stop offset="100%" stop-color="#0b1533"/>
    </linearGradient>
    <filter id="hsEyeGlow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="1.4" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>
  <!-- Shoulders -->
  <path d="M19 77C19 63 28 57 40 57C52 57 61 63 61 77" fill="url(#hsBotBody)" stroke="#a9bce6" stroke-width="1.2"/>
  <path d="M31 61C34 65 46 65 49 61" stroke="#6d84dc" stroke-width="2" stroke-linecap="round" opacity="0.65"/>
  <!-- Neck -->
  <rect x="33" y="51" width="14" height="8" rx="4" fill="#9fb2e2"/>
  <!-- Headphone ears -->
  <rect x="9" y="29" width="10" height="19" rx="5" fill="url(#hsBotEar)"/>
  <rect x="61" y="29" width="10" height="19" rx="5" fill="url(#hsBotEar)"/>
  <rect x="11" y="33" width="4" height="11" rx="2" fill="#cfe4ff" opacity="0.7"/>
  <rect x="65" y="33" width="4" height="11" rx="2" fill="#cfe4ff" opacity="0.7"/>
  <!-- Antenna hint / top curve -->
  <path d="M22 25C22 15 30 11 40 11C50 11 58 15 58 25" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" opacity="0.8"/>
  <!-- Head shell -->
  <rect x="15" y="16" width="50" height="39" rx="19" fill="url(#hsBotBody)" stroke="#c7d5f4" stroke-width="1.4"/>
  <!-- Gloss highlight -->
  <ellipse cx="33" cy="21" rx="11" ry="3.2" fill="#ffffff" opacity="0.85"/>
  <!-- Face visor -->
  <rect x="21" y="24" width="38" height="24" rx="11.5" fill="url(#hsBotVisor)"/>
  <!-- Glowing eyes -->
  <g filter="url(#hsEyeGlow)">
    <rect x="28" y="31.5" width="7.5" height="8.5" rx="3.7" fill="#d9f6ff"/>
    <rect x="44.5" y="31.5" width="7.5" height="8.5" rx="3.7" fill="#d9f6ff"/>
    <path d="M35.5 43.2C38 45.2 42 45.2 44.5 43.2" stroke="#8be4ff" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>`;

let _svgIdSeq = 0;
function getTopicIcon(id) {
  const raw = TOPIC_ICONS[id] || TOPIC_ICONS.none;
  const uid = ++_svgIdSeq;
  return raw
    .replace(/id="(ic[A-Za-z0-9]+)"/g, (_, g) => `id="${g}_${uid}"`)
    .replace(/url\(#(ic[A-Za-z0-9]+)\)/g, (_, g) => `url(#${g}_${uid})`);
}

const USER_AVATAR_SVG = `
<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <circle cx="12" cy="8.5" r="4"/>
  <path d="M4.5 19.5c0-3.7 3.3-6 7.5-6s7.5 2.3 7.5 6" />
</svg>`;

const TOPIC_ICONS = {
  menstrual: `<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="icMen" x1="12" y1="6" x2="28" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#ff6da4"/><stop offset="1" stop-color="#d81b68"/></linearGradient></defs><path d="M20 5C20 5 9 18.2 9 25.5C9 31.6 13.9 36 20 36C26.1 36 31 31.6 31 25.5C31 18.2 20 5 20 5Z" fill="url(#icMen)"/><path d="M15.2 25.5C15.2 28.4 17 30.6 19.5 31.2" stroke="#ffd6e7" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  mental: `<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="icBrn" x1="6" y1="10" x2="34" y2="32" gradientUnits="userSpaceOnUse"><stop stop-color="#f79dc7"/><stop offset="1" stop-color="#db6fa2"/></linearGradient></defs><path d="M19.2 10.5C16.2 8.5 11.8 9.8 11 13.5C7.8 14 6 17 7 20C5.5 22.8 7 26.8 10.5 27.5C11.4 31 16 32.5 19.2 30.5V10.5Z" fill="url(#icBrn)"/><path d="M20.8 10.5C23.8 8.5 28.2 9.8 29 13.5C32.2 14 34 17 33 20C34.5 22.8 33 26.8 29.5 27.5C28.6 31 24 32.5 20.8 30.5V10.5Z" fill="url(#icBrn)"/><path d="M13 18C14.8 18 15.8 19.5 15.8 21M27 18C25.2 18 24.2 19.5 24.2 21M14 25C15.8 24.2 17 24.8 17.5 26M26 25C24.2 24.2 23 24.8 22.5 26" stroke="#a63c6e" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  nutrition: `<svg viewBox="0 0 40 40" fill="none"><defs><linearGradient id="icApp" x1="10" y1="12" x2="30" y2="34" gradientUnits="userSpaceOnUse"><stop stop-color="#ff6b6b"/><stop offset="1" stop-color="#d62828"/></linearGradient></defs><path d="M20 12C20 8.5 21.5 6.5 23.5 5.5" stroke="#6c4527" stroke-width="2.4" stroke-linecap="round"/><path d="M20.5 10.5C23.5 7 28 7.2 29.5 9.5C27.2 12.2 23.2 12.8 20.5 10.5Z" fill="#46b859"/><path d="M20 14C15.2 11 8.5 14.5 9 22.8C9.4 29.8 14 35 18 35C19.2 35 19.7 34.4 20 34.4C20.3 34.4 20.8 35 22 35C26 35 30.6 29.8 31 22.8C31.5 14.5 24.8 11 20 14Z" fill="url(#icApp)"/><ellipse cx="14.5" cy="20.5" rx="2.2" ry="4.2" transform="rotate(-18 14.5 20.5)" fill="#ffb5b5" opacity="0.55"/></svg>`,
  skin: `<svg viewBox="0 0 40 40" fill="none"><path d="M7 29.5C12.5 25.5 27.5 25.5 33 29.5V34H7V29.5Z" fill="#f3bfa4"/><path d="M19.8 27C19.2 20 20.5 12 24.8 6.5" stroke="#6b3d2e" stroke-width="3.2" stroke-linecap="round"/><path d="M13 24.5C10.5 21 10.8 16.2 14.2 14C14.8 18.2 15.8 21.8 13 24.5Z" fill="#47b897"/><path d="M27 25C29.5 22 30.2 17.8 27.4 15.5C26.2 19 25.5 22.2 27 25Z" fill="#2d9e7e"/><circle cx="15" cy="28" r="1.4" fill="#d99474"/><circle cx="25" cy="28.5" r="1.4" fill="#d99474"/></svg>`,
  general: `<svg viewBox="0 0 40 40" fill="none"><path d="M11 8V16C11 21 15 24.5 19.5 24.5C24 24.5 28 21 28 16V8" stroke="#3168a8" stroke-width="3" stroke-linecap="round"/><circle cx="11" cy="7.5" r="2.2" fill="#1e4475"/><circle cx="28" cy="7.5" r="2.2" fill="#1e4475"/><path d="M19.5 24.5V28.5C19.5 32 22.3 34.5 25.8 34.5C29.3 34.5 31.8 32 31.8 28.5V25" stroke="#3168a8" stroke-width="3" stroke-linecap="round"/><circle cx="31.8" cy="23" r="4" fill="#7ec4eb" stroke="#24538d" stroke-width="2.2"/></svg>`,
  reproductive: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 34S7.5 25.8 7.5 16.4C7.5 11.4 11.2 8 15.5 8C18 8 19.4 9.2 20 10.7C20.6 9.2 22 8 24.5 8C28.8 8 32.5 11.4 32.5 16.4C32.5 25.8 20 34 20 34Z" fill="#ef86ab"/><path d="M20 14V25M15 19.5H25" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg>`,
  sleep: `<svg viewBox="0 0 40 40" fill="none"><path d="M27.8 24.8A11.5 11.5 0 0 1 15.2 9.4A12 12 0 1 0 30.6 24.8Z" fill="#6b77e5"/><circle cx="27" cy="11" r="1.8" fill="#ffd25a"/><circle cx="32" cy="15.5" r="1.3" fill="#ffd25a"/></svg>`,
  fitness: `<svg viewBox="0 0 40 40" fill="none"><rect x="6" y="14" width="4.5" height="12" rx="2" fill="#0d9aa7"/><rect x="11" y="11" width="4.5" height="18" rx="2" fill="#18b7b2"/><rect x="15.5" y="18" width="9" height="4" rx="1.5" fill="#2c537a"/><rect x="24.5" y="11" width="4.5" height="18" rx="2" fill="#18b7b2"/><rect x="29.5" y="14" width="4.5" height="12" rx="2" fill="#0d9aa7"/></svg>`,
  emergency: `<svg viewBox="0 0 40 40" fill="none"><path d="M20 5L36 33H4L20 5Z" fill="#dc2626" stroke="#b91c1c" stroke-width="1.5" stroke-linejoin="round"/><path d="M20 15V23" stroke="#fff" stroke-width="3.2" stroke-linecap="round"/><circle cx="20" cy="28" r="2" fill="#fff"/></svg>`,
  none: `<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="14" fill="#dff4f4"/><path d="M12 20H16L18 14L21 26L23.5 18L25 20H28" stroke="#0d8ea1" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

// ==================== TRANSLATIONS (EN, KN, HI) ====================
const I18N = {
  en: {
    langName: "English",
    tagline: "Health Help, Always 💙",
    chatAssistant: "Chat Assistant",
    healthTopics: "Health Topics",
    wellnessTips: "Wellness Tips",
    about: "About",
    sidebarMotto: "Healthy You,<br>Happier You 💚",
    careToday: "Care Today...<br>Health Tomorrow 💙",
    topbarTitle: "Your Personal Health Assistant",
    newChat: "New Chat",
    thinking: "HealthSaathi is thinking...",
    messagePlaceholder: "Type your message...",
    disclaimer: "HealthSaathi shares general health education — not a diagnosis, prescription, or substitute for a doctor.",
    menstrualHealth: "Menstrual<br>Health",
    mentalHealth: "Mental<br>Health",
    nutrition: "Nutrition<br>&amp; Diet",
    skinHair: "Skin &amp; Hair<br>Care",
    generalHealth: "General<br>Health",
    moreTopics: "More Topics →",
    healthTips: "Health Tips 💡",
    tipWater: "Drink plenty of water",
    tipSleep: "Get good sleep",
    tipFood: "Eat nutritious food",
    tipExercise: "Exercise regularly",
    emergency: "Emergency?",
    emergencyCopy: "If you have severe chest pain, difficulty breathing, or any life-threatening symptoms.",
    emergencyAction: "Call Emergency Services",
    checkingGemini: "Checking Gemini...",
    geminiReady: "Gemini connected",
    geminiMissing: "API key not set",
    welcomeDialogTitle: "Welcome to HealthSaathi!",
    welcomeDialogSub: "Please enter your name, age, and gender so HealthSaathi asks only relevant questions.",
    welcomeNameLabel: "Your Name",
    welcomeNamePlaceholder: "Enter your name",
    welcomeAgeLabel: "Your Age",
    welcomeAgePlaceholder: "Enter your age",
    welcomeGenderLabel: "Gender",
    genderFemale: "Female",
    genderMale: "Male",
    genderOther: "Other",
    welcomeContinueBtn: "Start Chatting",
    welcomePrivacyNote: "Used only to personalize this session. Never shared.",
    welcomeErrName: "Please enter your name to continue.",
    welcomeErrAge: "Please enter a valid age between 1 and 120.",
    welcomeErrGender: "Please select your gender to continue.",
    welcomeGreetingFn: (name) => `**Welcome, ${name}! 😊**\nI'm **HealthSaathi**, your personal health assistant.\nHow can I help you with your health today?`,
    welcomeChipsByGender: {
      female: ["Irregular periods", "Headache or fever", "Stress & sleep", "Diet & nutrition"],
      male: ["Headache or fever", "Stress & sleep", "Fitness & energy", "Diet & nutrition"],
      other: ["Headache or fever", "Stress & sleep", "Skin & hair care", "Diet & nutrition"],
    },
    fitnessShort: "Fitness &<br>Activity",
    voiceListening: "Listening… speak naturally. Tap mic to stop.",
    voiceTranscribing: "Transcribing your voice in English...",
    voiceNoSpeech: "No speech detected. Tap the microphone to try again.",
    voicePermDenied: "Microphone access was blocked. Allow microphone permission and retry.",
    voiceFallbackInfo: "Using Gemini audio transcription fallback...",
    voiceReadyBadge: "Voice input ready (auto fallback enabled)",
    voiceModalTitle: "HealthSaathi AI – Voice Assistant",
    voiceModalSub: "Choose a language to speak naturally — mixed English medical terms are understood too!",
    speakPrompt: "Tap to speak in English",
    enableSpoken: "Enable spoken AI responses (Text-to-Speech)",
    pipeSpeak: "1. Speak",
    pipeStt: "2. Speech-to-Text",
    pipeGemini: "3. Gemini AI",
    pipeTts: "4. Read Aloud",
    ttsOn: "Spoken replies On",
    ttsOff: "Spoken replies Off",
    emergencyDialogTitle: "Emergency Medical Services",
    emergencyDialogSub: "If you or someone nearby has a life-threatening emergency, call immediately or go to the nearest hospital.",
    hlAmbulance: "Ambulance & Medical Emergency",
    hlNational: "National Emergency Number",
    hlMaternal: "Maternal & Child Ambulance",
    hlMental: "Tele-MANAS Mental Health (24/7)",
    emergencyDisclaimer: "HealthSaathi provides general health education and cannot dispatch emergency services.",
    exploreTopicsHeading: "Explore Health Topics",
    exploreTopicsSub: "Click any topic below to view a clear, point-by-point health guide — or start a personalized chat about it.",
    viewGuideLabel: "View guide →",
    wellnessHeading: "Daily Wellness & Self-Care",
    wellnessSub: "Simple, practical habits to support your everyday energy, mood, and health. Check off what you've done today!",
    aboutHeading: "About HealthSaathi",
    aboutLead: "An AI-powered, multilingual universal health information assistant built with Google Gemini and Flask.",
    safetyTitle: "Important Safety Commitments",
    askLabel: "Ask HealthSaathi →",
    userAgeSuffix: "yrs",
    topicCards: [
      { id: "menstrual", title: "Menstrual Health", desc: "Period irregularities, cramps, cycle tracking, and menstrual hygiene.", prompt: "I've been having irregular periods." },
      { id: "mental", title: "Mental Health", desc: "Stress, anxiety, emotional well-being, burnout, and mindfulness.", prompt: "I've been feeling really stressed and anxious lately." },
      { id: "nutrition", title: "Nutrition & Diet", desc: "Balanced meals, hydration, vitamins, energy, and deficiency guidance.", prompt: "I need advice on healthy eating and nutrition." },
      { id: "skin", title: "Skin & Hair Care", desc: "Acne, irritation, dandruff, hair fall, and everyday care routines.", prompt: "I have a concern about acne and hair fall." },
      { id: "general", title: "General Health", desc: "Fever, headaches, cold, cough, fatigue, stomach pain, and common symptoms.", prompt: "I've been experiencing frequent headaches." },
      { id: "reproductive", title: "Reproductive Health", desc: "General reproductive health education, puberty, and related concerns.", prompt: "I have a question about reproductive health." },
      { id: "sleep", title: "Sleep & Fatigue", desc: "Trouble falling asleep, low energy, rest quality, and sleep habits.", prompt: "I've been having trouble sleeping well at night." },
      { id: "fitness", title: "Fitness & Activity", desc: "Safe daily movement, posture, stretching, and staying active.", prompt: "How can I build a simple daily exercise routine?" },
    ],
    wellnessItems: [
      { id: "w1", title: "Hydrate Well", desc: "Aim for steady water intake throughout the day — carry a refillable bottle." },
      { id: "w2", title: "Quality Sleep", desc: "Keep a consistent bedtime and dim bright screens 30–45 minutes before sleep." },
      { id: "w3", title: "Balanced Plate", desc: "Include colorful fruits, vegetables, protein, whole grains, and healthy fats." },
      { id: "w4", title: "Daily Movement", desc: "A brisk 20–30 minute walk, stretching, or light workout boosts mood and circulation." },
      { id: "w5", title: "Mindful Breathing", desc: "Take 5 slow deep breaths when stressed to calm your nervous system." },
      { id: "w6", title: "Preventive Checkups", desc: "Keep track of recurring symptoms and discuss them early with a doctor." },
    ],
    features: [
      ["Personalized Conversations", "Remembers your name and age to give age-appropriate guidance."],
      ["Dynamic Follow-up Questions", "Asks tailored symptom questions in interactive cards before advising."],
      ["Context Awareness", "Maintains ongoing session memory so you never repeat yourself."],
      ["Natural Language & Code-Mixing", "Understands everyday words, typos, Kanglish, and Hinglish seamlessly."],
      ["Multidomain Support", "Covers menstrual, mental, general, nutrition, skin/hair, reproductive, and more."],
      ["Severity & Emergency Alerts", "Detects warning signs instantly and surfaces 108/112 emergency help."],
      ["Simple Explanations", "Explains health terms clearly in calm, everyday language."],
      ["3-Language Support", "Full English, ಕನ್ನಡ (Kannada), and हिन्दी (Hindi) UI & AI chat."],
      ["Multilingual Voice I/O", "Speak and listen in all 3 languages with automatic audio fallback."],
    ],
    safetyItems: [
      "HealthSaathi does not claim to be a doctor or provide definitive medical diagnoses.",
      "It never prescribes medicines or tells you to start, stop, or alter prescribed dosages.",
      "For severe chest pain, breathing trouble, heavy bleeding, stroke signs, or suicidal thoughts, call 108 / 112 immediately.",
      "It clearly distinguishes general health education from professional medical advice.",
      "Conversations stay private to your session and avoid collecting unnecessary sensitive info.",
    ],
  },
  kn: {
    langName: "ಕನ್ನಡ",
    tagline: "ಆರೋಗ್ಯ ಸಹಾಯ, ಯಾವಾಗಲೂ 💙",
    chatAssistant: "ಚಾಟ್ ಸಹಾಯಕ",
    healthTopics: "ಆರೋಗ್ಯ ವಿಷಯಗಳು",
    wellnessTips: "ಆರೋಗ್ಯ ಸಲಹೆಗಳು",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    sidebarMotto: "ಆರೋಗ್ಯವಾಗಿರಿ,<br>ಸಂತೋಷವಾಗಿರಿ 💚",
    careToday: "ಇಂದು ಆರೈಕೆ...<br>ನಾಳೆ ಆರೋಗ್ಯ 💙",
    topbarTitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಸಹಾಯಕ",
    newChat: "ಹೊಸ ಚಾಟ್",
    thinking: "HealthSaathi ಯೋಚಿಸುತ್ತಿದೆ...",
    messagePlaceholder: "ನಿಮ್ಮ ಸಂದೇಶವನ್ನು ಬರೆಯಿರಿ...",
    disclaimer: "HealthSaathi ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ — ರೋಗನಿರ್ಣಯ ಅಥವಾ ವೈದ್ಯರ ಚಿಕಿತ್ಸೆಯಲ್ಲ.",
    menstrualHealth: "ಮಾಸಿಕ<br>ಆರೋಗ್ಯ",
    mentalHealth: "ಮಾನಸಿಕ<br>ಆರೋಗ್ಯ",
    nutrition: "ಪೋಷಣೆ<br>ಮತ್ತು ಆಹಾರ",
    skinHair: "ಚರ್ಮ &amp;<br>ಕೂದಲ ಆರೈಕೆ",
    generalHealth: "ಸಾಮಾನ್ಯ<br>ಆರೋಗ್ಯ",
    moreTopics: "ಇನ್ನಷ್ಟು ವಿಷಯಗಳು →",
    healthTips: "ಆರೋಗ್ಯ ಸಲಹೆಗಳು 💡",
    tipWater: "ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ",
    tipSleep: "ಚೆನ್ನಾಗಿ ನಿದ್ರೆ ಮಾಡಿ",
    tipFood: "ಪೌಷ್ಟಿಕ ಆಹಾರ ಸೇವಿಸಿ",
    tipExercise: "ನಿಯಮಿತ ವ್ಯಾಯಾಮ ಮಾಡಿ",
    emergency: "ತುರ್ತು ಪರಿಸ್ಥಿತಿ?",
    emergencyCopy: "ತೀವ್ರ ಎದೆ ನೋವು, ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ಜೀವಕ್ಕೆ ಅಪಾಯಕಾರಿ ಲಕ್ಷಣಗಳಿದ್ದರೆ.",
    emergencyAction: "ತುರ್ತು ಸೇವೆಗಳಿಗೆ ಕರೆ ಮಾಡಿ",
    checkingGemini: "Gemini ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ...",
    geminiReady: "Gemini ಸಂಪರ್ಕಗೊಂಡಿದೆ",
    geminiMissing: "API ಕೀ ಹೊಂದಿಸಲಾಗಿಲ್ಲ",
    welcomeDialogTitle: "HealthSaathi ಗೆ ಸುಸ್ವಾಗತ!",
    welcomeDialogSub: "ಸೂಕ್ತ ಪ್ರಶ್ನೆಗಳನ್ನು ಮಾತ್ರ ಕೇಳಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು, ವಯಸ್ಸು ಮತ್ತು ಲಿಂಗವನ್ನು ನಮೂದಿಸಿ.",
    welcomeNameLabel: "ನಿಮ್ಮ ಹೆಸರು",
    welcomeNamePlaceholder: "ನಿಮ್ಮ ಹೆಸರನ್ನು ಬರೆಯಿರಿ",
    welcomeAgeLabel: "ನಿಮ್ಮ ವಯಸ್ಸು",
    welcomeAgePlaceholder: "ನಿಮ್ಮ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ",
    welcomeGenderLabel: "ಲಿಂಗ",
    genderFemale: "ಮಹಿಳೆ",
    genderMale: "ಪುರುಷ",
    genderOther: "ಇತರೆ",
    welcomeContinueBtn: "ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ",
    welcomePrivacyNote: "ಈ ಸೆಷನ್ ಅನ್ನು ವೈಯಕ್ತಿಕಗೊಳಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ.",
    welcomeErrName: "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
    welcomeErrAge: "ದಯವಿಟ್ಟು 1 ರಿಂದ 120 ರ ನಡುವಿನ ಸರಿಯಾದ ವಯಸ್ಸನ್ನು ನಮೂದಿಸಿ.",
    welcomeErrGender: "ಮುಂದುವರಿಯಲು ದಯವಿಟ್ಟು ನಿಮ್ಮ ಲಿಂಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ.",
    welcomeGreetingFn: (name) => `**ಸ್ವಾಗತ, ${name}! 😊**\nನಾನು **HealthSaathi**, ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಆರೋಗ್ಯ ಸಹಾಯಕ.\nಇಂದು ನಿಮ್ಮ ಆರೋಗ್ಯಕ್ಕೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?`,
    welcomeChipsByGender: {
      female: ["ಅನಿಯಮಿತ ಋತುಚಕ್ರ", "ತಲೆನೋವು ಅಥವಾ ಜ್ವರ", "ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ", "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ"],
      male: ["ತಲೆನೋವು ಅಥವಾ ಜ್ವರ", "ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ", "ಫಿಟ್ನೆಸ್ ಮತ್ತು ಶಕ್ತಿ", "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ"],
      other: ["ತಲೆನೋವು ಅಥವಾ ಜ್ವರ", "ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ", "ಚರ್ಮ & ಕೂದಲ ಆರೈಕೆ", "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ"],
    },
    fitnessShort: "ಫಿಟ್ನೆಸ್ &<br>ವ್ಯಾಯಾಮ",
    voiceListening: "ಕೇಳುತ್ತಿದ್ದೇನೆ… ಸಹಜವಾಗಿ ಮಾತನಾಡಿ. ನಿಲ್ಲಿಸಲು ಮೈಕ್ ಒತ್ತಿ.",
    voiceTranscribing: "ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಬರೆಯಲಾಗುತ್ತಿದೆ...",
    voiceNoSpeech: "ಯಾವುದೇ ಮಾತು ಕೇಳಿಸಲಿಲ್ಲ. ಮೈಕ್ರೊಫೋನ್ ಒತ್ತಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    voicePermDenied: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ ಅನುಮತಿ ನೀಡಿ.",
    voiceFallbackInfo: "Gemini ಆಡಿಯೋ ಟ್ರಾನ್ಸ್‌ಕ್ರಿಪ್ಷನ್ ಬಳಸಲಾಗುತ್ತಿದೆ...",
    voiceReadyBadge: "ಧ್ವನಿ ಇನ್‌ಪುಟ್ ಸಿದ್ಧವಾಗಿದೆ (ಆಟೋ ಫಾಲ್‌ಬ್ಯಾಕ್ ಇದೆ)",
    voiceModalTitle: "HealthSaathi AI – ಧ್ವನಿ ಸಹಾಯಕ",
    voiceModalSub: "ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ ಮಾತನಾಡಿ — ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್ ಮಿಶ್ರಿತ ವೈದ್ಯಕೀಯ ಪದಗಳೂ ಅರ್ಥವಾಗುತ್ತವೆ!",
    speakPrompt: "ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಲು ಒತ್ತಿ",
    enableSpoken: "AI ಉತ್ತರಗಳನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ (Text-to-Speech)",
    pipeSpeak: "1. ಮಾತನಾಡಿ",
    pipeStt: "2. ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತನೆ",
    pipeGemini: "3. Gemini AI",
    pipeTts: "4. ಧ್ವನಿಯಲ್ಲಿ ಉತ್ತರ",
    ttsOn: "ಧ್ವನಿ ಉತ್ತರಗಳು ಆನ್",
    ttsOff: "ಧ್ವನಿ ಉತ್ತರಗಳು ಆಫ್",
    emergencyDialogTitle: "ತುರ್ತು ವೈದ್ಯಕೀಯ ಸೇವೆಗಳು",
    emergencyDialogSub: "ಜೀವಕ್ಕೆ ಅಪಾಯಕಾರಿ ತುರ್ತು ಪರಿಸ್ಥಿತಿಯಿದ್ದರೆ ತಕ್ಷಣ ಕರೆ ಮಾಡಿ ಅಥವಾ ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಗೆ ಹೋಗಿ.",
    hlAmbulance: "ಆಂಬ್ಯುಲೆನ್ಸ್ ಮತ್ತು ವೈದ್ಯಕೀಯ ತುರ್ತು",
    hlNational: "ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸಂಖ್ಯೆ",
    hlMaternal: "ತಾಯಿ ಮತ್ತು ಮಕ್ಕಳ ಆಂಬ್ಯುಲೆನ್ಸ್",
    hlMental: "Tele-MANAS ಮಾನಸಿಕ ಆರೋಗ್ಯ (24/7)",
    emergencyDisclaimer: "HealthSaathi ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ, ತುರ್ತು ಚಿಕಿತ್ಸೆ ನೀಡುವುದಿಲ್ಲ.",
    exploreTopicsHeading: "ಆರೋಗ್ಯ ವಿಷಯಗಳನ್ನು ಅನ್ವೇಷಿಸಿ",
    exploreTopicsSub: "ವಿವರವಾದ ಮಾರ್ಗದರ್ಶಿ ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ವಿಷಯವನ್ನು ಒತ್ತಿ — ಅಥವಾ ನೇರವಾಗಿ ಚಾಟ್ ಪ್ರಾರಂಭಿಸಿ.",
    viewGuideLabel: "ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ →",
    wellnessHeading: "ದೈನಂದಿನ ಆರೋಗ್ಯ ಮತ್ತು ಸ್ವಯಂ ಆರೈಕೆ",
    wellnessSub: "ನಿಮ್ಮ ಶಕ್ತಿ, ಮನಸ್ಥಿತಿ ಮತ್ತು ಆರೋಗ್ಯಕ್ಕಾಗಿ ಸರಳ ಅಭ್ಯಾಸಗಳು. ಇಂದು ಮಾಡಿದವುಗಳನ್ನು ಗುರುತಿಸಿ!",
    aboutHeading: "HealthSaathi ಬಗ್ಗೆ",
    aboutLead: "Google Gemini ಮತ್ತು Flask ನಿಂದ ನಿರ್ಮಿಸಲಾದ ಬಹುಭಾಷಾ AI ಆರೋಗ್ಯ ಮಾಹಿತಿ ಸಹಾಯಕ.",
    safetyTitle: "ಪ್ರಮುಖ ಸುರಕ್ಷತಾ ನಿಯಮಗಳು",
    askLabel: "HealthSaathi ಗೆ ಕೇಳಿ →",
    userAgeSuffix: "ವರ್ಷ",
    topicCards: [
      { id: "menstrual", title: "ಮಾಸಿಕ ಆರೋಗ್ಯ", desc: "ಅನಿಯಮಿತ ಋತುಚಕ್ರ, ನೋವು ಮತ್ತು ಮಾಸಿಕ ಸ್ವಚ್ಛತೆಯ ಮಾಹಿತಿ.", prompt: "ನನಗೆ ಅನಿಯಮಿತ ಋತುಚಕ್ರದ ಸಮಸ್ಯೆ ಇದೆ." },
      { id: "mental", title: "ಮಾನಸಿಕ ಆರೋಗ್ಯ", desc: "ಒತ್ತಡ, ಆತಂಕ, ಭಾವನಾತ್ಮಕ ಕ್ಷೇಮ ಮತ್ತು ಮನಃಶಾಂತಿ.", prompt: "ನನಗೆ ಇತ್ತೀಚೆಗೆ ತುಂಬಾ ಒತ್ತಡ ಮತ್ತು ಆತಂಕವಾಗುತ್ತಿದೆ." },
      { id: "nutrition", title: "ಪೋಷಣೆ ಮತ್ತು ಆಹಾರ", desc: "ಸಮತೋಲಿತ ಆಹಾರ, ನೀರು, ವಿಟಮಿನ್ ಮತ್ತು ಪೋಷಕಾಂಶಗಳು.", prompt: "ಆರೋಗ್ಯಕರ ಆಹಾರ ಮತ್ತು ಪೋಷಣೆಯ ಬಗ್ಗೆ ಸಲಹೆ ಬೇಕು." },
      { id: "skin", title: "ಚರ್ಮ & ಕೂದಲ ಆರೈಕೆ", desc: "ಮೊಡವೆ, ತುರಿಕೆ, ತಲೆಹೊಟ್ಟು ಮತ್ತು ಕೂದಲು ಉದುರುವಿಕೆ.", prompt: "ನನಗೆ ಮೊಡವೆ ಮತ್ತು ಕೂದಲು ಉದುರುವ ಸಮಸ್ಯೆ ಇದೆ." },
      { id: "general", title: "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ", desc: "ಜ್ವರ, ತಲೆನೋವು, ಶೀತ, ಕೆಮ್ಮು, ಆಯಾಸ ಮತ್ತು ಸಾಮಾನ್ಯ ಲಕ್ಷಣಗಳು.", prompt: "ನನಗೆ ಪದೇ ಪದೇ ತಲೆನೋವು ಬರುತ್ತಿದೆ." },
      { id: "reproductive", title: "ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯ", desc: "ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯದ ಸಾಮಾನ್ಯ ಶಿಕ್ಷಣ ಮತ್ತು ಪ್ರಶ್ನೆಗಳು.", prompt: "ಸಂತಾನೋತ್ಪತ್ತಿ ಆರೋಗ್ಯದ ಬಗ್ಗೆ ನನಗೆ ಪ್ರಶ್ನೆ ಇದೆ." },
      { id: "sleep", title: "ನಿದ್ರೆ ಮತ್ತು ಆಯಾಸ", desc: "ನಿದ್ರಾಹೀನತೆ, ಕಡಿಮೆ ಶಕ್ತಿ ಮತ್ತು ಉತ್ತಮ ವಿಶ್ರಾಂತಿಯ ಅಭ್ಯಾಸಗಳು.", prompt: "ನನಗೆ ರಾತ್ರಿ ಸರಿಯಾಗಿ ನಿದ್ರೆ ಬರುತ್ತಿಲ್ಲ." },
      { id: "fitness", title: "ಫಿಟ್ನೆಸ್ ಮತ್ತು ವ್ಯಾಯಾಮ", desc: "ಸುರಕ್ಷಿತ ದೈನಂದಿನ ಚಟುವಟಿಕೆ, ಸ್ಟ್ರೆಚಿಂಗ್ ಮತ್ತು ಆರೋಗ್ಯಕರ ಜೀವನಶೈಲಿ.", prompt: "ಸರಳ ದೈನಂದಿನ ವ್ಯಾಯಾಮ ಕ್ರಮವನ್ನು ಹೇಗೆ ಪ್ರಾರಂಭಿಸಲಿ?" },
    ],
    wellnessItems: [
      { id: "w1", title: "ಸಾಕಷ್ಟು ನೀರು ಕುಡಿಯಿರಿ", desc: "ದಿನವಿಡೀ ನಿರಂತರವಾಗಿ ನೀರು ಕುಡಿಯುವ ಅಭ್ಯಾಸ ಬೆಳೆಸಿಕೊಳ್ಳಿ." },
      { id: "w2", title: "ಉತ್ತಮ ನಿದ್ರೆ", desc: "ಪ್ರತಿದಿನ ಒಂದೇ ಸಮಯಕ್ಕೆ ಮಲಗಿ, ಮಲಗುವ ಮುನ್ನ ಸ್ಕ್ರೀನ್ ಬಳಕೆ ಕಡಿಮೆ ಮಾಡಿ." },
      { id: "w3", title: "ಸಮತೋಲಿತ ಆಹಾರ", desc: "ಹಣ್ಣುಗಳು, ತರಕಾರಿಗಳು, ಪ್ರೋಟೀನ್ ಮತ್ತು ಧಾನ್ಯಗಳನ್ನು ಸೇರಿಸಿ." },
      { id: "w4", title: "ದೈನಂದಿನ ನಡಿಗೆ", desc: "ದಿನಕ್ಕೆ 20–30 ನಿಮಿಷ ನಡಿಗೆ ಅಥವಾ ಸ್ಟ್ರೆಚಿಂಗ್ ಮನಸ್ಸು ಮತ್ತು ದೇಹಕ್ಕೆ ಉತ್ತಮ." },
      { id: "w5", title: "ಶಾಂತ ಉಸಿರಾಟ", desc: "ಒತ್ತಡದ ಸಮಯದಲ್ಲಿ 5 ಬಾರಿ ನಿಧಾನವಾಗಿ ಆಳವಾದ ಉಸಿರು ತೆಗೆದುಕೊಳ್ಳಿ." },
      { id: "w6", title: "ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ", desc: "ಪದೇ ಪದೇ ಕಾಣಿಸುವ ಲಕ್ಷಣಗಳನ್ನು ಗಮನಿಸಿ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ." },
    ],
    features: [
      ["ವೈಯಕ್ತಿಕ ಸಂಭಾಷಣೆ", "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ವಯಸ್ಸನ್ನು ನೆನಪಿಟ್ಟು ಸೂಕ್ತ ಮಾಹಿತಿ ನೀಡುತ್ತದೆ."],
      ["ಚುರುಕಾದ ಪ್ರಶ್ನೆ ಕಾರ್ಡ್‌ಗಳು", "ಸಲಹೆ ನೀಡುವ ಮುನ್ನ ನಿಮ್ಮ ಲಕ್ಷಣಗಳ ಬಗ್ಗೆ ಸೂಕ್ತ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳುತ್ತದೆ."],
      ["ಸಂದರ್ಭ ನೆನಪು", "ಒಮ್ಮೆ ಹೇಳಿದ ಮಾಹಿತಿಯನ್ನು ಪುನಃ ಹೇಳುವ ಅಗತ್ಯವಿಲ್ಲ."],
      ["ಮಿಶ್ರ ಭಾಷಾ ತಿಳುವಳಿಕೆ", "ಕನ್ನಡ + ಇಂಗ್ಲಿಷ್ ವೈದ್ಯಕೀಯ ಪದಗಳನ್ನೂ ಸುಲಭವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳುತ್ತದೆ."],
      ["ಬಹು ಆರೋಗ್ಯ ವಿಷಯಗಳು", "ಮಾಸಿಕ, ಮಾನಸಿಕ, ಸಾಮಾನ್ಯ, ಪೋಷಣೆ, ಚರ್ಮ ಮತ್ತು ಕೂದಲ ಆರೈಕೆ."],
      ["ತುರ್ತು ಎಚ್ಚರಿಕೆ", "ಗಂಭೀರ ಲಕ್ಷಣಗಳನ್ನು ಗುರುತಿಸಿ ತಕ್ಷಣ 108 / 112 ಸಹಾಯ ಸೂಚಿಸುತ್ತದೆ."],
      ["ಸರಳ ಭಾಷೆ", "ವೈದ್ಯಕೀಯ ಪದಗಳನ್ನು ಸುಲಭವಾಗಿ ಅರ್ಥವಾಗುವಂತೆ ವಿವರಿಸುತ್ತದೆ."],
      ["3 ಭಾಷಾ ಬೆಂಬಲ", "ಸಂಪೂರ್ಣ English, ಕನ್ನಡ ಮತ್ತು हिन्दी ಬೆಂಬಲ."],
      ["ಧ್ವನಿ ಇನ್‌ಪುಟ್ & ಔಟ್‌ಪುಟ್", "ಮೂರು ಭಾಷೆಗಳಲ್ಲಿ ಮಾತನಾಡಿ ಮತ್ತು ಉತ್ತರವನ್ನು ಕೇಳಿ."],
    ],
    safetyItems: [
      "HealthSaathi ವೈದ್ಯರಲ್ಲ ಮತ್ತು ಅಂತಿಮ ರೋಗನಿರ್ಣಯ ನೀಡುವುದಿಲ್ಲ.",
      "ಇದು ಔಷಧಿಗಳನ್ನು ಶಿಫಾರಸು ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಪ್ರಮಾಣ ಬದಲಾಯಿಸಲು ಹೇಳುವುದಿಲ್ಲ.",
      "ತೀವ್ರ ಎದೆ ನೋವು, ಉಸಿರಾಟದ ತೊಂದರೆ ಅಥವಾ ತುರ್ತು ಲಕ್ಷಣಗಳಿದ್ದರೆ ತಕ್ಷಣ 108 / 112 ಗೆ ಕರೆ ಮಾಡಿ.",
      "ಸಾಮಾನ್ಯ ಆರೋಗ್ಯ ಶಿಕ್ಷಣ ಮತ್ತು ವೈದ್ಯಕೀಯ ಸಲಹೆಯ ನಡುವೆ ಸ್ಪಷ್ಟ ವ್ಯತ್ಯಾಸ ತೋರಿಸುತ್ತದೆ.",
      "ನಿಮ್ಮ ಸಂಭಾಷಣೆ ಖಾಸಗಿಯಾಗಿರುತ್ತದೆ ಮತ್ತು ಅನಗತ್ಯ ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ.",
    ],
  },
  hi: {
    langName: "हिन्दी",
    tagline: "स्वास्थ्य सहायता, हमेशा 💙",
    chatAssistant: "चैट सहायक",
    healthTopics: "स्वास्थ्य विषय",
    wellnessTips: "सेहत के सुझाव",
    about: "हमारे बारे में",
    sidebarMotto: "स्वस्थ रहें,<br>खुश रहें 💚",
    careToday: "आज देखभाल...<br>कल सेहत 💙",
    topbarTitle: "आपका व्यक्तिगत स्वास्थ्य सहायक",
    newChat: "नई चैट",
    thinking: "HealthSaathi सोच रहा है...",
    messagePlaceholder: "अपना संदेश लिखें...",
    disclaimer: "HealthSaathi सामान्य स्वास्थ्य जानकारी देता है — निदान, दवा या डॉक्टर का विकल्प नहीं।",
    menstrualHealth: "मासिक धर्म<br>स्वास्थ्य",
    mentalHealth: "मानसिक<br>स्वास्थ्य",
    nutrition: "पोषण<br>और आहार",
    skinHair: "त्वचा और<br>बालों की देखभाल",
    generalHealth: "सामान्य<br>स्वास्थ्य",
    moreTopics: "और विषय →",
    healthTips: "सेहत के सुझाव 💡",
    tipWater: "पर्याप्त पानी पिएँ",
    tipSleep: "अच्छी नींद लें",
    tipFood: "पौष्टिक भोजन करें",
    tipExercise: "नियमित व्यायाम करें",
    emergency: "आपातकाल?",
    emergencyCopy: "यदि आपको तेज़ सीने में दर्द, साँस लेने में कठिनाई या कोई जानलेवा लक्षण हों।",
    emergencyAction: "आपातकालीन सेवाओं को कॉल करें",
    checkingGemini: "Gemini जाँचा जा रहा है...",
    geminiReady: "Gemini जुड़ा है",
    geminiMissing: "API कुंजी सेट नहीं है",
    welcomeDialogTitle: "HealthSaathi में आपका स्वागत है!",
    welcomeDialogSub: "कृपया अपना नाम, उम्र और लिंग दर्ज करें ताकि HealthSaathi केवल आपके लिए उपयोगी सवाल पूछे।",
    welcomeNameLabel: "आपका नाम",
    welcomeNamePlaceholder: "अपना नाम लिखें",
    welcomeAgeLabel: "आपकी उम्र",
    welcomeAgePlaceholder: "अपनी उम्र लिखें",
    welcomeGenderLabel: "लिंग",
    genderFemale: "महिला",
    genderMale: "पुरुष",
    genderOther: "अन्य",
    welcomeContinueBtn: "चैट शुरू करें",
    welcomePrivacyNote: "केवल इस सत्र को व्यक्तिगत बनाने के लिए उपयोग किया जाता है।",
    welcomeErrName: "आगे बढ़ने के लिए कृपया अपना नाम दर्ज करें।",
    welcomeErrAge: "कृपया 1 से 120 के बीच सही उम्र दर्ज करें।",
    welcomeErrGender: "आगे बढ़ने के लिए कृपया अपना लिंग चुनें।",
    welcomeGreetingFn: (name) => `**स्वागत है, ${name}! 😊**\nमैं **HealthSaathi**, आपका व्यक्तिगत स्वास्थ्य सहायक हूँ।\nआज मैं आपके स्वास्थ्य के लिए कैसे मदद कर सकता हूँ?`,
    welcomeChipsByGender: {
      female: ["अनियमित पीरियड्स", "सिरदर्द या बुखार", "तनाव और नींद", "पोषण और आहार"],
      male: ["सिरदर्द या बुखार", "तनाव और नींद", "फ़िटनेस और ऊर्जा", "पोषण और आहार"],
      other: ["सिरदर्द या बुखार", "तनाव और नींद", "त्वचा और बाल देखभाल", "पोषण और आहार"],
    },
    fitnessShort: "फ़िटनेस और<br>व्यायाम",
    voiceListening: "सुन रहा हूँ… स्वाभाविक रूप से बोलें। रोकने के लिए माइक दबाएँ।",
    voiceTranscribing: "आपकी आवाज़ हिन्दी में लिखी जा रही है...",
    voiceNoSpeech: "कोई आवाज़ सुनाई नहीं दी। फिर से माइक दबाकर बोलें।",
    voicePermDenied: "माइक्रोफ़ोन की अनुमति नहीं मिली। ब्राउज़र सेटिंग में अनुमति दें।",
    voiceFallbackInfo: "Gemini ऑडियो ट्रांसक्रिप्शन उपयोग किया जा रहा है...",
    voiceReadyBadge: "आवाज़ इनपुट तैयार है (ऑटो फ़ॉलबैक चालू)",
    voiceModalTitle: "HealthSaathi AI – वॉयस असिस्टेंट",
    voiceModalSub: "भाषा चुनें और बोलें — हिन्दी + अंग्रेज़ी मिले-जुले शब्द भी समझ आते हैं!",
    speakPrompt: "हिन्दी में बोलने के लिए दबाएँ",
    enableSpoken: "AI उत्तर बोलकर सुनाएँ (Text-to-Speech)",
    pipeSpeak: "1. बोलें",
    pipeStt: "2. टेक्स्ट में बदलें",
    pipeGemini: "3. Gemini AI",
    pipeTts: "4. बोलकर सुनाएँ",
    ttsOn: "बोलकर उत्तर चालू",
    ttsOff: "बोलकर उत्तर बंद",
    emergencyDialogTitle: "आपातकालीन चिकित्सा सेवाएँ",
    emergencyDialogSub: "किसी गंभीर आपातस्थिति में तुरंत कॉल करें या नज़दीकी अस्पताल जाएँ।",
    hlAmbulance: "एम्बुलेंस और चिकित्सा आपातकाल",
    hlNational: "राष्ट्रीय आपातकालीन नंबर",
    hlMaternal: "मातृ एवं शिशु एम्बुलेंस",
    hlMental: "Tele-MANAS मानसिक स्वास्थ्य (24/7)",
    emergencyDisclaimer: "HealthSaathi सामान्य स्वास्थ्य जानकारी देता है, आपातकालीन सेवा नहीं भेज सकता।",
    exploreTopicsHeading: "स्वास्थ्य विषय देखें",
    exploreTopicsSub: "विस्तृत पॉइंट-बाय-पॉइंट गाइड देखने के लिए कोई भी विषय चुनें — या सीधे चैट शुरू करें।",
    viewGuideLabel: "गाइड देखें →",
    wellnessHeading: "दैनिक सेहत और देखभाल",
    wellnessSub: "अपनी ऊर्जा और सेहत के लिए आसान रोज़मर्रा की आदतें। आज पूरी की गई आदतों पर टिक लगाएँ!",
    aboutHeading: "HealthSaathi के बारे में",
    aboutLead: "Google Gemini और Flask से बना बहुभाषी AI स्वास्थ्य सूचना सहायक।",
    safetyTitle: "महत्वपूर्ण सुरक्षा प्रतिबद्धताएँ",
    askLabel: "HealthSaathi से पूछें →",
    userAgeSuffix: "वर्ष",
    topicCards: [
      { id: "menstrual", title: "मासिक धर्म स्वास्थ्य", desc: "अनियमित पीरियड्स, ऐंठन, चक्र और स्वच्छता की जानकारी।", prompt: "मुझे अनियमित पीरियड्स की समस्या हो रही है।" },
      { id: "mental", title: "मानसिक स्वास्थ्य", desc: "तनाव, चिंता, भावनात्मक संतुलन और मन की शांति।", prompt: "मुझे हाल ही में काफी तनाव और चिंता महसूस हो रही है।" },
      { id: "nutrition", title: "पोषण और आहार", desc: "संतुलित भोजन, पानी, विटामिन और पोषण संबंधी जानकारी।", prompt: "मुझे स्वस्थ भोजन और पोषण के बारे में सलाह चाहिए।" },
      { id: "skin", title: "त्वचा और बालों की देखभाल", desc: "मुंहासे, जलन, रूसी, बाल झड़ना और रोज़ की देखभाल।", prompt: "मुझे मुंहासों और बाल झड़ने की समस्या है।" },
      { id: "general", title: "सामान्य स्वास्थ्य", desc: "बुखार, सिरदर्द, सर्दी, खाँसी, थकान और आम लक्षण।", prompt: "मुझे बार-बार सिरदर्द हो रहा है।" },
      { id: "reproductive", title: "प्रजनन स्वास्थ्य", desc: "प्रजनन स्वास्थ्य की सामान्य शिक्षा और संबंधित सवाल।", prompt: "मुझे प्रजनन स्वास्थ्य के बारे में एक सवाल है।" },
      { id: "sleep", title: "नींद और थकान", desc: "नींद न आना, कम ऊर्जा और अच्छी नींद की आदतें।", prompt: "मुझे रात को ठीक से नींद नहीं आ रही है।" },
      { id: "fitness", title: "फ़िटनेस और व्यायाम", desc: "सुरक्षित दैनिक व्यायाम, स्ट्रेचिंग और सक्रिय जीवनशैली।", prompt: "मैं आसान दैनिक व्यायाम कैसे शुरू करूँ?" },
    ],
    wellnessItems: [
      { id: "w1", title: "पर्याप्त पानी पिएँ", desc: "दिन भर थोड़ा-थोड़ा पानी पीते रहें और बोतल साथ रखें।" },
      { id: "w2", title: "अच्छी नींद", desc: "नियमित समय पर सोएँ और सोने से पहले स्क्रीन कम देखें।" },
      { id: "w3", title: "संतुलित भोजन", desc: "फल, सब्ज़ियाँ, प्रोटीन और साबुत अनाज भोजन में शामिल करें।" },
      { id: "w4", title: "रोज़ की गतिविधि", desc: "20–30 मिनट टहलना या हल्का व्यायाम मूड और सेहत बेहतर करता है।" },
      { id: "w5", title: "गहरी साँस लें", desc: "तनाव के समय 5 बार धीरे-धीरे गहरी साँस लें।" },
      { id: "w6", title: "नियमित जाँच", desc: "लक्षण बार-बार आएँ तो समय पर डॉक्टर से सलाह लें।" },
    ],
    features: [
      ["व्यक्तिगत बातचीत", "आपका नाम और उम्र याद रखकर उचित मार्गदर्शन देता है।"],
      ["स्मार्ट सवाल कार्ड", "सलाह से पहले लक्षणों के अनुसार ज़रूरी प्रश्न पूछता है।"],
      ["संदर्भ की समझ", "बातचीत याद रखता है ताकि जानकारी दोहरानी न पड़े।"],
      ["मिक्स भाषा समझ", "हिंग्लिश और अंग्रेज़ी चिकित्सा शब्दों को आसानी से समझता है।"],
      ["कई स्वास्थ्य क्षेत्र", "मासिक धर्म, मानसिक, सामान्य, पोषण, त्वचा/बाल और प्रजनन स्वास्थ्य।"],
      ["आपातकालीन चेतावनी", "खतरनाक लक्षण तुरंत पहचानकर 108 / 112 दिखाता है।"],
      ["सरल भाषा", "मेडिकल शब्दों को आसान रोज़मर्रा की भाषा में समझाता है।"],
      ["3 भाषा समर्थन", "पूरी तरह English, ಕನ್ನಡ और हिन्दी में काम करता है।"],
      ["वॉयस इनपुट व आउटपुट", "तीनों भाषाओं में बोलें और जवाब सुनें।"],
    ],
    safetyItems: [
      "HealthSaathi डॉक्टर नहीं है और न ही पक्का निदान करता है।",
      "यह दवाएँ नहीं लिखता और न ही दवा की खुराक बदलने को कहता है।",
      "तेज़ सीने में दर्द, साँस लेने में दिक्कत या गंभीर लक्षणों पर तुरंत 108 / 112 पर कॉल करें।",
      "यह सामान्य स्वास्थ्य शिक्षा और पेशेवर चिकित्सा सलाह में साफ़ अंतर रखता है।",
      "आपकी बातचीत आपके सत्र तक सीमित रहती है और अनावश्यक निजी जानकारी नहीं ली जाती।",
    ],
  },
};

const CHIP_TINTS = ["tint-blue", "tint-pink", "tint-amber", "tint-slate"];
const SPEECH_LOCALES = { en: "en-IN", kn: "kn-IN", hi: "hi-IN" };
const SpeechRecognitionAPI = window.SpeechRecognition || window.webkitSpeechRecognition;

// ==================== STATE ====================
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

const messagesEl = $("#messages");
const chatScroll = $("#chatScroll");
const quickRepliesBar = $("#quickRepliesBar");
const typingIndicator = $("#typingIndicator");
const chatForm = $("#chatForm");
const messageInput = $("#messageInput");
const sendButton = $("#sendButton");
const voiceButton = $("#voiceButton");
const voiceStatus = $("#voiceStatus");
const ttsToggle = $("#ttsToggle");
const voiceDialog = $("#voiceDialog");
const emergencyDialog = $("#emergencyDialog");
const welcomeDialog = $("#welcomeDialog");
const welcomeForm = $("#welcomeForm");
const welcomeNameInput = $("#welcomeNameInput");
const welcomeAgeInput = $("#welcomeAgeInput");
const welcomeError = $("#welcomeError");

let language = localStorage.getItem("healthsaathi-language") || "en";
if (!I18N[language]) language = "en";
let profile = { name: "", age: null, gender: "" };
let selectedWelcomeGender = "";
let history = [];
let busy = false;
let spokenEnabled = localStorage.getItem("healthsaathi-tts") === "true";
let checkedWellness = JSON.parse(localStorage.getItem("healthsaathi-wellness") || "[]");
let pendingAttachment = null;

// Voice state
let recognition = null;
let mediaRecorder = null;
let audioChunks = [];
let isListening = false;
let isFallbackRecording = false;
let voiceBaseText = "";
let activeSpeakBtn = null;

function t(key) {
  return (I18N[language] && I18N[language][key] !== undefined) ? I18N[language][key] : I18N.en[key];
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[ch]);
}

function renderMarkdown(text) {
  const escaped = escapeHtml(String(text || "").trim());
  const withBold = escaped.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const withItalic = withBold.replace(/(?<!\*)\*([^*]+)\*(?!\*)/g, "<em>$1</em>");
  const lines = withItalic.split("\n");
  let html = "";
  let inList = false;
  for (const line of lines) {
    const trimmed = line.trim();
    if (/^[•\-*]\s+/.test(trimmed)) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${trimmed.replace(/^[•\-*]\s+/, "")}</li>`;
    } else {
      if (inList) { html += "</ul>"; inList = false; }
      if (trimmed) html += `<p>${trimmed}</p>`;
    }
  }
  if (inList) html += "</ul>";
  return html || withItalic;
}

function formatTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat(SPEECH_LOCALES[language] || "en-IN", {
      hour: "numeric",
      minute: "2-digit",
    }).format(date);
  } catch {
    return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
}

// ==================== UI RENDERING ====================
function applyLanguage() {
  document.documentElement.lang = language;
  $$("[data-i18n]").forEach((el) => {
    const val = t(el.dataset.i18n);
    if (typeof val === "string") {
      if (val.includes("<br>") || val.includes("&amp;")) el.innerHTML = val;
      else el.textContent = val;
    }
  });
  $$("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  $("#langCurrentLabel").textContent = t("langName");
  $$(".lang-option").forEach((btn) => {
    const active = btn.dataset.lang === language;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  $$(".voice-lang-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === language);
  });
  $("#voiceOrbLabel").textContent = t("speakPrompt");

  updateTtsUI();
  updateApiStatus();
  updateUserBadge();
  renderExplorerViews();

  // If only the welcome greeting is shown and chat hasn't started yet, translate it seamlessly
  if (profile.name && messagesEl.children.length === 1 && history.length === 0) {
    renderPersonalizedWelcome();
  }
}

function updateTtsUI() {
  ttsToggle.classList.toggle("enabled", spokenEnabled);
  ttsToggle.setAttribute("aria-pressed", String(spokenEnabled));
  ttsToggle.title = spokenEnabled ? t("ttsOn") : t("ttsOff");
  $("#spokenResponseCheck").checked = spokenEnabled;
}

function updateApiStatus() {
  const el = $("#apiStatus");
  const label = $("#apiStatusLabel");
  if (!el || !label) return;
  const ready = el.dataset.configured === "true";
  el.classList.toggle("ready", ready);
  el.classList.toggle("missing", !ready);
  label.textContent = ready ? t("geminiReady") : t("geminiMissing");
}

function getGenderLabel(code) {
  if (code === "female") return t("genderFemale");
  if (code === "male") return t("genderMale");
  if (code === "other") return t("genderOther");
  return "";
}

function getWelcomeChips() {
  const byGender = t("welcomeChipsByGender") || {};
  return byGender[profile.gender] || byGender.other || [];
}

function updateUserBadge() {
  const badge = $("#userBadge");
  const text = $("#userBadgeText");
  if (profile && profile.name) {
    const parts = [profile.name];
    if (profile.age) parts.push(`${profile.age} ${t("userAgeSuffix")}`);
    if (profile.gender) parts.push(getGenderLabel(profile.gender));
    text.textContent = parts.join(" • ");
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
}

function renderSidebarTopics() {
  const grid = $("#sidebarTopicGrid");
  if (!grid) return;
  const firstTopic = profile.gender === "male"
    ? { id: "fitness", labelKey: "fitnessShort" }
    : { id: "menstrual", labelKey: "menstrualHealth" };
  const tileDefs = [
    firstTopic,
    { id: "mental", labelKey: "mentalHealth" },
    { id: "nutrition", labelKey: "nutrition" },
    { id: "skin", labelKey: "skinHair" },
    { id: "general", labelKey: "generalHealth" },
  ];
  grid.innerHTML = tileDefs.map((def) => `
    <button class="topic-tile" type="button" data-topic="${def.id}">
      <span class="topic-icon" aria-hidden="true">${getTopicIcon(def.id)}</span>
      <span>${t(def.labelKey)}</span>
    </button>
  `).join("") + `
    <button class="topic-tile topic-tile-more" type="button" data-nav="topics">
      <span class="dots-icon" aria-hidden="true">•••</span>
      <span>${escapeHtml(t("moreTopics"))}</span>
    </button>
  `;
  grid.querySelectorAll(".topic-tile[data-topic]").forEach((btn) => {
    btn.addEventListener("click", () => openTopicGuide(btn.dataset.topic));
  });
  const moreBtn = grid.querySelector('[data-nav="topics"]');
  if (moreBtn) {
    moreBtn.addEventListener("click", () => {
      activeTopicId = null;
      $("#topicDetailView").classList.add("hidden");
      $("#topicsListView").classList.remove("hidden");
      switchView("topics");
    });
  }
}

let activeTopicId = null;

function renderTopicDetail(topicId) {
  const pack = window.HEALTH_TOPIC_GUIDES && (window.HEALTH_TOPIC_GUIDES[language] || window.HEALTH_TOPIC_GUIDES.en);
  const topic = pack && pack.topics[topicId];
  const listView = $("#topicsListView");
  const detailView = $("#topicDetailView");
  if (!topic || !listView || !detailView) return;

  activeTopicId = topicId;
  const sec = pack.sections;
  const makeList = (items, bulletChar) =>
    `<ul class="topic-points-list">` +
    items.map((txt) => `<li><span class="pt-bullet">${bulletChar}</span><span>${renderMarkdown(txt).replace(/^<p>|<\/p>$/g, "")}</span></li>`).join("") +
    `</ul>`;

  detailView.innerHTML = `
    <button type="button" class="topic-back-btn" id="topicBackBtn">← ${escapeHtml(pack.backLabel)}</button>
    <div class="topic-hero accent-${escapeHtml(topic.accent || "blue")}">
      <div class="topic-hero-icon">${getTopicIcon(topicId)}</div>
      <div class="topic-hero-body">
        <h1>${escapeHtml(topic.title)}</h1>
        <p>${escapeHtml(topic.intro)}</p>
      </div>
      <button type="button" class="topic-hero-cta" id="topicChatCta">${escapeHtml(pack.chatCta)}</button>
    </div>

    <div class="topic-sections-grid">
      <div class="topic-detail-card card-overview">
        <h3><span class="section-badge-dot">ℹ</span><span>${escapeHtml(sec.overview)}</span></h3>
        ${makeList(topic.overview, "•")}
      </div>
      <div class="topic-detail-card card-symptoms">
        <h3><span class="section-badge-dot">✦</span><span>${escapeHtml(sec.symptoms)}</span></h3>
        ${makeList(topic.symptoms, "◦")}
      </div>
      <div class="topic-detail-card card-care">
        <h3><span class="section-badge-dot">✓</span><span>${escapeHtml(sec.care)}</span></h3>
        ${makeList(topic.care, "✓")}
      </div>
      <div class="topic-detail-card card-doctor">
        <h3><span class="section-badge-dot">!</span><span>${escapeHtml(sec.doctor)}</span></h3>
        ${makeList(topic.doctor, "!")}
      </div>
    </div>

    <div class="topic-quick-ask">
      <h3>${escapeHtml(sec.quickAsk)}</h3>
      <div class="topic-quick-chips">
        ${topic.quickQuestions.map((q, idx) => `<button type="button" class="quick-chip ${CHIP_TINTS[idx % CHIP_TINTS.length]}" data-topic-ask="${escapeHtml(q)}">${escapeHtml(q)}</button>`).join("")}
      </div>
    </div>
  `;

  listView.classList.add("hidden");
  detailView.classList.remove("hidden");

  $("#topicBackBtn").addEventListener("click", () => {
    activeTopicId = null;
    detailView.classList.add("hidden");
    listView.classList.remove("hidden");
  });
  $("#topicChatCta").addEventListener("click", () => {
    const found = t("topicCards").find((c) => c.id === topicId);
    const prompt = (found && found.prompt) || topic.quickQuestions[0] || `I have a question about ${topic.title}.`;
    switchView("chat");
    sendMessage(prompt);
  });
  detailView.querySelectorAll("[data-topic-ask]").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView("chat");
      sendMessage(btn.dataset.topicAsk);
    });
  });

  const scroller = detailView.closest(".subview-scroll");
  if (scroller) scroller.scrollTop = 0;
}

function openTopicGuide(topicId) {
  switchView("topics");
  renderTopicDetail(topicId);
}

function renderExplorerViews() {
  renderSidebarTopics();
  // Health Topics explorer grid (prioritizes gender-relevant topics first)
  const topicsGrid = $("#explorerTopicsGrid");
  if (topicsGrid) {
    const cards = [...t("topicCards")];
    if (profile.gender === "male") {
      cards.sort((a, b) => (a.id === "menstrual" ? 1 : b.id === "menstrual" ? -1 : a.id === "fitness" ? -1 : b.id === "fitness" ? 1 : 0));
    }
    topicsGrid.innerHTML = cards.map((card) => `
      <button class="explorer-card" type="button" data-open-topic="${escapeHtml(card.id)}">
        <span class="topic-icon">${getTopicIcon(card.id)}</span>
        <h3>${escapeHtml(card.title)}</h3>
        <p>${escapeHtml(card.desc)}</p>
        <span class="ask-pill">${escapeHtml(t("viewGuideLabel") || "Learn more →")}</span>
      </button>
    `).join("");
    topicsGrid.querySelectorAll("[data-open-topic]").forEach((btn) => {
      btn.addEventListener("click", () => openTopicGuide(btn.dataset.openTopic));
    });
  }

  // Keep detail view translated if currently open
  if (activeTopicId && !$("#topicDetailView").classList.contains("hidden")) {
    renderTopicDetail(activeTopicId);
  }

  // Wellness Tips checklist
  const wellnessGrid = $("#wellnessGrid");
  if (wellnessGrid) {
    wellnessGrid.innerHTML = t("wellnessItems").map((item) => {
      const done = checkedWellness.includes(item.id);
      return `
        <div class="wellness-card ${done ? "checked" : ""}" role="checkbox" aria-checked="${done}" tabindex="0" data-wellness="${item.id}">
          <span class="wellness-check">${done ? "✓" : ""}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.desc)}</p>
          </div>
        </div>`;
    }).join("");
    wellnessGrid.querySelectorAll("[data-wellness]").forEach((card) => {
      const toggle = () => {
        const id = card.dataset.wellness;
        if (checkedWellness.includes(id)) checkedWellness = checkedWellness.filter((x) => x !== id);
        else checkedWellness.push(id);
        localStorage.setItem("healthsaathi-wellness", JSON.stringify(checkedWellness));
        renderExplorerViews();
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
      });
    });
  }

  // Visual About showcase view
  renderAboutView();
}

const ABOUT_VISUAL_COPY = {
  en: {
    eyebrow: "AI-Powered • Multilingual • Voice-Enabled",
    stats: [
      ["3", "Languages (EN/KN/HI)"],
      ["8+", "Health Domains"],
      ["Voice", "Speech In & Read Aloud"],
      ["108/112", "Emergency Guard"],
    ],
    howTitle: "How HealthSaathi Works",
    steps: [
      ["👤", "Introduce Yourself", "Enter your name, age, and gender so every question stays relevant to you."],
      ["💬", "Share Your Concern", "Type naturally, tap quick options, or speak in English, Kannada, or Hindi."],
      ["🩺", "One Smart Question at a Time", "No overwhelming walls of text — friendly back-and-forth symptom checks."],
      ["✨", "Clear, Safe Guidance", "Easy explanations, everyday self-care tips, and when to see a doctor."],
    ],
    voiceTitle: "Multilingual Voice Pipeline",
    voiceNodes: [
      ["🎙️", "1. Speak", "EN / KN / HI + mixed"],
      ["📝", "2. Speech-to-Text", "Web Speech + Fallback"],
      ["🧠", "3. Gemini AI", "Context & empathy"],
      ["💡", "4. Smart Reply", "Options + guidance"],
      ["🔊", "5. Read Aloud", "Natural TTS voice"],
    ],
    featuresTitle: "9 Intelligent Features",
    featIcons: [
      ["👤", "tint-teal"], ["🎯", "tint-blue"], ["🧠", "tint-purple"],
      ["🌐", "tint-pink"], ["🩺", "tint-mint"], ["🚨", "tint-red"],
      ["📖", "tint-amber"], ["🗣️", "tint-indigo"], ["🎙️", "tint-cyan"],
    ],
    techTitle: "Technology Stack",
    techStack: ["Google Gemini API", "Python / Flask", "HTML5, CSS3, JavaScript", "Web Speech API", "Gemini Audio Fallback", "Session Memory"],
    domainsTitle: "Explore Health Domains",
  },
  kn: {
    eyebrow: "AI ಆಧಾರಿತ • ಬಹುಭಾಷಾ • ಧ್ವನಿ ಸಹಾಯಕ",
    stats: [
      ["3", "ಭಾಷೆಗಳು (EN/KN/HI)"],
      ["8+", "ಆರೋಗ್ಯ ಕ್ಷೇತ್ರಗಳು"],
      ["ಧ್ವನಿ", "ಮಾತನಾಡಿ ಮತ್ತು ಕೇಳಿ"],
      ["108/112", "ತುರ್ತು ರಕ್ಷಣೆ"],
    ],
    howTitle: "HealthSaathi ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
    steps: [
      ["👤", "ನಿಮ್ಮ ಪರಿಚಯ", "ಸೂಕ್ತ ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ ನಿಮ್ಮ ಹೆಸರು, ವಯಸ್ಸು ಮತ್ತು ಲಿಂಗ ನಮೂದಿಸಿ."],
      ["💬", "ನಿಮ್ಮ ಸಮಸ್ಯೆ ತಿಳಿಸಿ", "ಬರೆಯಿರಿ, ಆಯ್ಕೆಗಳನ್ನು ಒತ್ತಿ ಅಥವಾ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್, ಹಿಂದಿಯಲ್ಲಿ ಮಾತನಾಡಿ."],
      ["🩺", "ಒಂದೊಂದೇ ಚುರುಕಾದ ಪ್ರಶ್ನೆ", "ಒಮ್ಮೆಲೇ ಎಲ್ಲಾ ಪ್ರಶ್ನೆಗಳಿಲ್ಲ — ಸರಳ ಸಂಭಾಷಣೆಯಂತೆ ಲಕ್ಷಣಗಳ ವಿಚಾರಣೆ."],
      ["✨", "ಸರಳ, ಸುರಕ್ಷಿತ ಮಾರ್ಗದರ್ಶನ", "ಅರ್ಥವಾಗುವ ವಿವರಣೆ, ಸ್ವಯಂ ಆರೈಕೆ ಮತ್ತು ವೈದ್ಯರನ್ನು ಭೇಟಿ ಮಾಡುವ ಸಮಯ."],
    ],
    voiceTitle: "ಬಹುಭಾಷಾ ಧ್ವನಿ ಪ್ರಕ್ರಿಯೆ",
    voiceNodes: [
      ["🎙️", "1. ಮಾತನಾಡಿ", "EN / KN / HI + ಮಿಶ್ರ"],
      ["📝", "2. ಪಠ್ಯಕ್ಕೆ ಪರಿವರ್ತನೆ", "Web Speech + ಫಾಲ್‌ಬ್ಯಾಕ್"],
      ["🧠", "3. Gemini AI", "ಸಂದರ್ಭ ತಿಳುವಳಿಕೆ"],
      ["💡", "4. ಸ್ಮಾರ್ಟ್ ಉತ್ತರ", "ಆಯ್ಕೆ + ಮಾರ್ಗದರ್ಶನ"],
      ["🔊", "5. ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ", "Text-to-Speech"],
    ],
    featuresTitle: "9 ಚುರುಕಾದ ವೈಶಿಷ್ಟ್ಯಗಳು",
    featIcons: [
      ["👤", "tint-teal"], ["🎯", "tint-blue"], ["🧠", "tint-purple"],
      ["🌐", "tint-pink"], ["🩺", "tint-mint"], ["🚨", "tint-red"],
      ["📖", "tint-amber"], ["🗣️", "tint-indigo"], ["🎙️", "tint-cyan"],
    ],
    techTitle: "ತಂತ್ರಜ್ಞಾನಗಳು",
    techStack: ["Google Gemini API", "Python / Flask", "HTML5, CSS3, JavaScript", "Web Speech API", "Gemini Audio Fallback", "Session Memory"],
    domainsTitle: "ಆರೋಗ್ಯ ಕ್ಷೇತ್ರಗಳು",
  },
  hi: {
    eyebrow: "AI संचालित • बहुभाषी • वॉयस सक्षम",
    stats: [
      ["3", "भाषाएँ (EN/KN/HI)"],
      ["8+", "स्वास्थ्य क्षेत्र"],
      ["वॉयस", "बोलें और सुनें"],
      ["108/112", "आपातकालीन सुरक्षा"],
    ],
    howTitle: "HealthSaathi कैसे काम करता है",
    steps: [
      ["👤", "अपना परिचय दें", "सही और उपयोगी सवालों के लिए नाम, उम्र और लिंग चुनें।"],
      ["💬", "अपनी परेशानी बताएँ", "लिखें, विकल्प चुनें या हिन्दी, अंग्रेज़ी, कन्नड़ में बोलें।"],
      ["🩺", "एक-एक करके सरल सवाल", "सभी सवाल एक साथ नहीं — बिल्कुल प्राकृतिक बातचीत की तरह।"],
      ["✨", "स्पष्ट और सुरक्षित मार्गदर्शन", "सरल व्याख्या, देखभाल सुझाव और डॉक्टर से मिलने की सलाह।"],
    ],
    voiceTitle: "बहुभाषी वॉयस पाइपलाइन",
    voiceNodes: [
      ["🎙️", "1. बोलें", "EN / KN / HI + मिक्स"],
      ["📝", "2. टेक्स्ट में बदलें", "Web Speech + फ़ॉलबैक"],
      ["🧠", "3. Gemini AI", "संदर्भ और समझ"],
      ["💡", "4. स्मार्ट जवाब", "विकल्प + मार्गदर्शन"],
      ["🔊", "5. बोलकर सुनें", "Text-to-Speech"],
    ],
    featuresTitle: "9 प्रमुख AI विशेषताएँ",
    featIcons: [
      ["👤", "tint-teal"], ["🎯", "tint-blue"], ["🧠", "tint-purple"],
      ["🌐", "tint-pink"], ["🩺", "tint-mint"], ["🚨", "tint-red"],
      ["📖", "tint-amber"], ["🗣️", "tint-indigo"], ["🎙️", "tint-cyan"],
    ],
    techTitle: "तकनीकी स्टैक",
    techStack: ["Google Gemini API", "Python / Flask", "HTML5, CSS3, JavaScript", "Web Speech API", "Gemini Audio Fallback", "Session Memory"],
    domainsTitle: "स्वास्थ्य क्षेत्र देखें",
  },
};

function renderAboutView() {
  const container = $("#aboutVisualContainer");
  if (!container) return;
  const v = ABOUT_VISUAL_COPY[language] || ABOUT_VISUAL_COPY.en;
  const features = t("features");
  const safety = t("safetyItems");
  const topicCards = t("topicCards");

  container.innerHTML = `
    <div class="about-hero">
      <div class="about-hero-emblem" aria-hidden="true">
        <svg viewBox="0 0 110 92" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="abHeartGrad" x1="12" y1="8" x2="88" y2="86" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1cc3c8"/>
              <stop offset="55%" stop-color="#0d8fa4"/>
              <stop offset="100%" stop-color="#0c6e8f"/>
            </linearGradient>
          </defs>
          <path d="M51 82C51 82 14 58.2 14 32.5C14 19.5 24 10 35.8 10C43.2 10 49.4 13.9 51 18.8C52.6 13.9 58.8 10 66.2 10C78 10 88 19.5 88 32.5C88 58.2 51 82 51 82Z" fill="url(#abHeartGrad)"/>
          <path d="M23 42H36L42.5 25L50 56L56.5 34L62.5 42H79" stroke="#ffffff" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M93 11V29M84 20H102" stroke="#118ca3" stroke-width="5.2" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="about-hero-text">
        <span class="about-eyebrow-pill">✨ ${escapeHtml(v.eyebrow)}</span>
        <h1>${escapeHtml(t("aboutHeading"))}</h1>
        <p>${escapeHtml(t("aboutLead"))}</p>
        <div class="about-stats-row">
          ${v.stats.map(([big, lbl]) => `<div class="about-stat-chip"><strong>${escapeHtml(big)}</strong><span>${escapeHtml(lbl)}</span></div>`).join("")}
        </div>
      </div>
    </div>

    <div class="about-section-block">
      <h2 class="about-section-title"><span class="title-badge">⚡</span><span>${escapeHtml(v.howTitle)}</span></h2>
      <div class="about-flow-grid">
        ${v.steps.map(([emoji, title, desc], i) => `
          <div class="flow-step-card">
            <div class="flow-step-top"><span class="flow-num">${i + 1}</span><span class="flow-emoji" aria-hidden="true">${emoji}</span></div>
            <strong>${escapeHtml(title)}</strong>
            <p>${escapeHtml(desc)}</p>
          </div>
        `).join("")}
      </div>
    </div>

    <div class="about-section-block">
      <h2 class="about-section-title"><span class="title-badge">🎙️</span><span>${escapeHtml(v.voiceTitle)}</span></h2>
      <div class="about-voice-pipeline">
        ${v.voiceNodes.map(([icon, title, sub], i) => `
          <div class="vp-node">
            <span class="vp-icon" aria-hidden="true">${icon}</span>
            <strong>${escapeHtml(title)}</strong>
            <span>${escapeHtml(sub)}</span>
          </div>
          ${i < v.voiceNodes.length - 1 ? '<span class="vp-arrow" aria-hidden="true">→</span>' : ''}
        `).join("")}
      </div>
    </div>

    <div class="about-section-block">
      <h2 class="about-section-title"><span class="title-badge">✨</span><span>${escapeHtml(v.featuresTitle)}</span></h2>
      <div class="about-features">
        ${features.map(([title, desc], i) => {
          const [icon, tint] = v.featIcons[i % v.featIcons.length];
          return `
            <div class="about-feat-card">
              <span class="feat-icon-pill ${tint}" aria-hidden="true">${icon}</span>
              <div class="about-feat-body"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(desc)}</span></div>
            </div>
          `;
        }).join("")}
      </div>
    </div>

    <div class="about-split-row">
      <div class="about-mini-panel">
        <h2 class="about-section-title"><span class="title-badge">🛠️</span><span>${escapeHtml(v.techTitle)}</span></h2>
        <div class="tech-pills-wrap">
          ${v.techStack.map((item) => `<span class="tech-pill"><i></i>${escapeHtml(item)}</span>`).join("")}
        </div>
      </div>
      <div class="about-mini-panel">
        <h2 class="about-section-title"><span class="title-badge">💙</span><span>${escapeHtml(v.domainsTitle)}</span></h2>
        <div class="domain-pills-wrap">
          ${topicCards.map((c) => `<button type="button" class="domain-link-pill" data-about-topic="${escapeHtml(c.id)}">${getTopicIcon(c.id)}<span>${escapeHtml(c.title)}</span></button>`).join("")}
        </div>
      </div>
    </div>

    <div class="about-safety-box">
      <div class="about-safety-head">
        <span class="safety-shield" aria-hidden="true">🛡</span>
        <h3>${escapeHtml(t("safetyTitle"))}</h3>
      </div>
      <div class="about-safety-grid">
        ${safety.map((item) => `<div class="safety-item"><b>✓</b><span>${escapeHtml(item)}</span></div>`).join("")}
      </div>
    </div>
  `;

  container.querySelectorAll("[data-about-topic]").forEach((btn) => {
    btn.addEventListener("click", () => openTopicGuide(btn.dataset.aboutTopic));
  });
}

function switchView(viewName) {
  $$(".nav-item").forEach((btn) => btn.classList.toggle("active", btn.dataset.nav === viewName));
  $$(".tab-view").forEach((view) => view.classList.toggle("active", view.id === `view-${viewName}`));
  if (viewName === "chat") setTimeout(() => messageInput.focus(), 60);
}

// ==================== CHAT MESSAGES ====================
function addBotMessage(payload, options = {}) {
  const {
    topic_id = "none",
    card_title = "",
    message = "",
    questions = [],
    is_emergency = false,
  } = typeof payload === "string" ? { message: payload } : payload;

  const row = document.createElement("div");
  row.className = "message-row assistant";

  const avatar = document.createElement("div");
  avatar.className = "bot-avatar";
  avatar.innerHTML = BOT_AVATAR_SVG;

  const group = document.createElement("div");
  group.className = "msg-group";

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  if (options.error) bubble.classList.add("error-bubble");
  if (is_emergency) bubble.classList.add("emergency-bubble");

  let html = "";
  if (card_title) {
    const iconSvg = getTopicIcon(is_emergency ? "emergency" : topic_id);
    html += `<div class="symptom-card-header"><span class="card-topic-icon">${iconSvg}</span><span>${escapeHtml(card_title)}</span></div>`;
  }
  if (message) {
    html += `<div class="msg-body">${renderMarkdown(message)}</div>`;
  }
  if (Array.isArray(questions) && questions.length > 0) {
    html += `<ol class="symptom-questions">` +
      questions.map((q, i) => `<li class="symptom-q-item"><span class="q-num">${i + 1}</span><span>${escapeHtml(q)}</span></li>`).join("") +
      `</ol>`;
  }
  if (is_emergency) {
    html += `<button type="button" class="inline-em-btn" data-open-emergency="true">☎ ${escapeHtml(t("emergencyAction"))}</button>`;
  }
  bubble.innerHTML = html;

  const emBtn = bubble.querySelector("[data-open-emergency]");
  if (emBtn) emBtn.addEventListener("click", () => emergencyDialog.showModal());

  const meta = document.createElement("div");
  meta.className = "msg-meta";
  const plainForSpeech = [card_title, message, ...(questions || [])].filter(Boolean).join(". ");

  const speakBtn = document.createElement("button");
  speakBtn.type = "button";
  speakBtn.className = "speak-msg-btn";
  speakBtn.title = "Read aloud";
  speakBtn.setAttribute("aria-label", "Read message aloud");
  speakBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5L6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/></svg>`;
  speakBtn.addEventListener("click", () => speakText(plainForSpeech, speakBtn));

  const timeEl = document.createElement("time");
  timeEl.textContent = formatTime();
  meta.append(speakBtn, timeEl);

  group.append(bubble);

  // Render clickable option chips directly beneath the bot message for effortless conversational replies
  const replyChips = Array.isArray(options.quickReplies) ? options.quickReplies : [];
  if (replyChips.length > 0 && !is_emergency && !options.error) {
    const chipsWrap = document.createElement("div");
    chipsWrap.className = "inline-options-row";
    chipsWrap.setAttribute("role", "group");
    chipsWrap.setAttribute("aria-label", "Choose an option");
    replyChips.slice(0, 4).forEach((label, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `quick-chip ${CHIP_TINTS[idx % CHIP_TINTS.length]}`;
      btn.textContent = label;
      btn.addEventListener("click", () => sendMessage(label));
      chipsWrap.append(btn);
    });
    group.append(chipsWrap);
  }

  group.append(meta);
  row.append(avatar, group);
  messagesEl.append(row);
  chatScroll.scrollTop = chatScroll.scrollHeight;

  if (options.autoSpeak && spokenEnabled && !options.error) {
    speakText(plainForSpeech, speakBtn);
  }
}

function addUserMessage(text, attachment = null) {
  const row = document.createElement("div");
  row.className = "message-row user";

  const group = document.createElement("div");
  group.className = "msg-group";

  const bubble = document.createElement("div");
  bubble.className = "msg-bubble";
  if (attachment && attachment.previewUrl) {
    const img = document.createElement("img");
    img.src = attachment.previewUrl;
    img.alt = "Attached image";
    img.className = "msg-attachment-img";
    bubble.append(img);
  }
  if (text) {
    const p = document.createElement("div");
    p.textContent = text;
    bubble.append(p);
  }

  const meta = document.createElement("div");
  meta.className = "msg-meta";
  meta.innerHTML = `<time>${escapeHtml(formatTime())}</time><span class="ticks" aria-hidden="true">✓✓</span>`;

  group.append(bubble, meta);

  const avatar = document.createElement("div");
  avatar.className = "user-avatar";
  avatar.innerHTML = USER_AVATAR_SVG;

  row.append(group, avatar);
  messagesEl.append(row);
  chatScroll.scrollTop = chatScroll.scrollHeight;
}

function renderQuickReplies(chips) {
  // Always clear bottom strip; options are now shown inline beneath each question
  quickRepliesBar.classList.add("hidden");
  quickRepliesBar.innerHTML = "";
}

function clearOldInlineOptions() {
  $$(".inline-options-row").forEach((el) => el.remove());
}

function renderPersonalizedWelcome() {
  messagesEl.innerHTML = "";
  const msg = t("welcomeGreetingFn")(profile.name);
  addBotMessage({ message: msg }, { quickReplies: getWelcomeChips() });
  renderQuickReplies([]);
}

function openWelcomeDialog() {
  welcomeError.classList.add("hidden");
  welcomeNameInput.value = "";
  welcomeAgeInput.value = "";
  selectedWelcomeGender = "";
  $$(".gender-pill").forEach((pill) => {
    pill.classList.remove("active");
    pill.setAttribute("aria-checked", "false");
  });
  messagesEl.innerHTML = "";
  renderQuickReplies([]);
  if (!welcomeDialog.open) welcomeDialog.showModal();
  setTimeout(() => welcomeNameInput.focus(), 80);
}

// ==================== API COMMUNICATION ====================
async function checkConfig() {
  const el = $("#apiStatus");
  try {
    const res = await fetch("/api/config");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    el.dataset.configured = String(Boolean(data.configured));
  } catch {
    el.dataset.configured = "false";
  }
  updateApiStatus();
}

async function sendMessage(rawText) {
  const text = (rawText || "").trim();
  const attachment = pendingAttachment;
  if ((!text && !attachment) || busy) return;

  stopVoiceInput();
  stopSpeaking();
  switchView("chat");
  clearOldInlineOptions();
  addUserMessage(text, attachment);
  messageInput.value = "";
  messageInput.style.height = "auto";
  clearAttachment();
  renderQuickReplies([]);

  busy = true;
  sendButton.disabled = true;
  typingIndicator.classList.remove("hidden");
  chatScroll.scrollTop = chatScroll.scrollHeight;

  try {
    const payload = {
      message: text,
      history: history.slice(-24),
      language,
      profile,
    };
    if (attachment) {
      payload.attachment = { data: attachment.data, mimeType: attachment.mimeType };
    }

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);

    if (data.profile) {
      profile = {
        name: data.profile.name || profile.name,
        age: data.profile.age || profile.age,
        gender: data.profile.gender || profile.gender,
      };
      updateUserBadge();
      renderExplorerViews();
    }

    addBotMessage(data, { autoSpeak: true, quickReplies: data.quick_replies || [] });
    renderQuickReplies([]);

    const modelSummary = [data.card_title, data.message, ...(data.questions || [])].filter(Boolean).join("\n");
    history.push(
      { role: "user", text: text || "[Attached image]" },
      { role: "model", text: modelSummary }
    );
    if (history.length > 24) history.splice(0, history.length - 24);
  } catch (err) {
    addBotMessage({ message: err.message || "Something went wrong. Please try again." }, { error: true });
  } finally {
    typingIndicator.classList.add("hidden");
    sendButton.disabled = false;
    busy = false;
    messageInput.focus();
  }
}

async function resetChat() {
  stopVoiceInput();
  stopSpeaking();
  history = [];
  profile = { name: "", age: null, gender: "" };
  clearAttachment();
  updateUserBadge();
  renderExplorerViews();
  try { await fetch("/api/reset", { method: "POST" }); } catch {}
  switchView("chat");
  openWelcomeDialog();
}

// ==================== ATTACHMENTS ====================
function clearAttachment() {
  pendingAttachment = null;
  $("#attachmentPreview").classList.add("hidden");
  $("#fileInput").value = "";
}

$("#attachBtn").addEventListener("click", () => $("#fileInput").click());
$("#removeAttachment").addEventListener("click", clearAttachment);
$("#fileInput").addEventListener("change", (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
    addBotMessage({ message: "Please attach a JPG, PNG, or WebP image." }, { error: true });
    event.target.value = "";
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    addBotMessage({ message: "Please select an image smaller than 4 MB." }, { error: true });
    event.target.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result);
    const base64 = dataUrl.split(",")[1];
    pendingAttachment = { data: base64, mimeType: file.type, previewUrl: dataUrl, name: file.name };
    $("#attachmentThumb").src = dataUrl;
    $("#attachmentName").textContent = file.name;
    $("#attachmentPreview").classList.remove("hidden");
  };
  reader.readAsDataURL(file);
});

// ==================== VOICE INPUT (Web Speech + Gemini Audio Fallback) ====================
function setVoiceStatus(msg) {
  voiceStatus.textContent = msg || "";
  voiceStatus.classList.toggle("hidden", !msg);
  $("#voiceOrbTranscript").textContent = msg || "";
}

function updateVoiceUI(listening) {
  isListening = listening;
  voiceButton.classList.toggle("listening", listening);
  voiceButton.setAttribute("aria-pressed", String(listening));
  $("#voiceOrbBtn").classList.toggle("listening", listening);
}

function stopVoiceInput() {
  if (recognition && isListening && !isFallbackRecording) {
    try { recognition.stop(); } catch {}
  }
  if (mediaRecorder && isFallbackRecording && mediaRecorder.state === "recording") {
    try { mediaRecorder.stop(); } catch {}
  }
}

async function startMediaRecorderFallback() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    setVoiceStatus("Voice recording is not supported in this browser.");
    return;
  }
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    audioChunks = [];
    const mimeType = MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : "audio/mp4";
    mediaRecorder = new MediaRecorder(stream, { mimeType });
    isFallbackRecording = true;
    updateVoiceUI(true);
    setVoiceStatus(t("voiceListening"));

    mediaRecorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) audioChunks.push(e.data);
    };
    mediaRecorder.onstop = async () => {
      isFallbackRecording = false;
      updateVoiceUI(false);
      stream.getTracks().forEach((tr) => tr.stop());
      if (audioChunks.length === 0) { setVoiceStatus(t("voiceNoSpeech")); return; }

      setVoiceStatus(t("voiceTranscribing"));
      const blob = new Blob(audioChunks, { type: mimeType });
      const reader = new FileReader();
      reader.onloadend = async () => {
        const b64 = String(reader.result).split(",")[1];
        try {
          const res = await fetch("/api/transcribe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ data: b64, mimeType, language }),
          });
          const data = await res.json();
          if (!res.ok) throw new Error(data.error || "Transcription failed");
          if (data.transcript) {
            messageInput.value = [messageInput.value.trim(), data.transcript].filter(Boolean).join(" ");
            messageInput.dispatchEvent(new Event("input", { bubbles: true }));
            setVoiceStatus(`✓ "${data.transcript}"`);
            if (voiceDialog.open) voiceDialog.close();
          } else {
            setVoiceStatus(t("voiceNoSpeech"));
          }
        } catch (err) {
          setVoiceStatus(err.message || "Could not transcribe audio.");
        }
      };
      reader.readAsDataURL(blob);
    };
    mediaRecorder.start();
  } catch (err) {
    isFallbackRecording = false;
    updateVoiceUI(false);
    setVoiceStatus(t("voicePermDenied"));
  }
}

function startVoiceInput() {
  stopSpeaking();
  if (!SpeechRecognitionAPI) {
    setVoiceStatus(t("voiceFallbackInfo"));
    startMediaRecorderFallback();
    return;
  }

  voiceBaseText = messageInput.value.trim();
  recognition = new SpeechRecognitionAPI();
  recognition.lang = SPEECH_LOCALES[language] || "en-IN";
  recognition.continuous = false;
  recognition.interimResults = true;
  recognition.maxAlternatives = 1;

  let gotResult = false;
  recognition.onstart = () => {
    updateVoiceUI(true);
    setVoiceStatus(t("voiceListening"));
  };
  recognition.onresult = (event) => {
    gotResult = true;
    const results = Array.from(event.results);
    const transcript = results.map((r) => r[0].transcript.trim()).filter(Boolean).join(" ");
    messageInput.value = [voiceBaseText, transcript].filter(Boolean).join(" ");
    messageInput.dispatchEvent(new Event("input", { bubbles: true }));
    $("#voiceOrbTranscript").textContent = transcript;
  };
  recognition.onerror = (event) => {
    updateVoiceUI(false);
    if (event.error === "not-allowed" || event.error === "service-not-allowed") {
      setVoiceStatus(t("voicePermDenied"));
    } else if (event.error === "language-not-supported" || event.error === "network") {
      setVoiceStatus(t("voiceFallbackInfo"));
      startMediaRecorderFallback();
    } else if (event.error === "no-speech") {
      setVoiceStatus(t("voiceNoSpeech"));
    } else if (event.error !== "aborted") {
      setVoiceStatus(t("voiceFallbackInfo"));
      startMediaRecorderFallback();
    }
  };
  recognition.onend = () => {
    updateVoiceUI(false);
    if (gotResult) {
      setVoiceStatus("");
      if (voiceDialog.open) voiceDialog.close();
      messageInput.focus();
    } else if (voiceStatus.textContent === t("voiceListening")) {
      setVoiceStatus(t("voiceNoSpeech"));
    }
  };

  try {
    recognition.start();
  } catch {
    startMediaRecorderFallback();
  }
}

// ==================== TEXT-TO-SPEECH (SPOKEN AI RESPONSES) ====================
function stopSpeaking() {
  if ("speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch {}
  }
  if (activeSpeakBtn) {
    activeSpeakBtn.classList.remove("speaking");
    activeSpeakBtn = null;
  }
}

function speakText(rawText, btnEl = null) {
  if (!("speechSynthesis" in window)) return;
  const clean = String(rawText || "").replace(/\*\*/g, "").replace(/\*/g, "").replace(/[•#]/g, " ").trim();
  if (!clean) return;

  if (btnEl && btnEl === activeSpeakBtn && window.speechSynthesis.speaking) {
    stopSpeaking();
    return;
  }
  stopSpeaking();

  const utter = new SpeechSynthesisUtterance(clean);
  const targetLocale = SPEECH_LOCALES[language] || "en-IN";
  utter.lang = targetLocale;
  const voices = window.speechSynthesis.getVoices();
  const matched =
    voices.find((v) => v.lang.toLowerCase() === targetLocale.toLowerCase()) ||
    voices.find((v) => v.lang.toLowerCase().startsWith(language));
  if (matched) utter.voice = matched;
  utter.rate = 0.96;

  if (btnEl) {
    activeSpeakBtn = btnEl;
    btnEl.classList.add("speaking");
  }
  utter.onend = () => stopSpeaking();
  utter.onerror = () => stopSpeaking();
  window.speechSynthesis.speak(utter);
}

// ==================== EVENT LISTENERS ====================
chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  sendMessage(messageInput.value);
});

messageInput.addEventListener("input", () => {
  messageInput.style.height = "auto";
  messageInput.style.height = `${Math.min(messageInput.scrollHeight, 110)}px`;
});
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    chatForm.requestSubmit();
  }
});

// Language Dropdown
const langTrigger = $("#langTrigger");
const langMenu = $("#langMenu");
langTrigger.addEventListener("click", (e) => {
  e.stopPropagation();
  const opening = langMenu.classList.contains("hidden");
  langMenu.classList.toggle("hidden", !opening);
  langTrigger.setAttribute("aria-expanded", String(opening));
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#langDropdown")) {
    langMenu.classList.add("hidden");
    langTrigger.setAttribute("aria-expanded", "false");
  }
});
function setLanguage(newLang) {
  if (!I18N[newLang]) return;
  stopVoiceInput();
  stopSpeaking();
  language = newLang;
  localStorage.setItem("healthsaathi-language", language);
  langMenu.classList.add("hidden");
  langTrigger.setAttribute("aria-expanded", "false");
  setVoiceStatus("");
  applyLanguage();
}
$$(".lang-option").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
$$(".voice-lang-pill").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));

// Nav items
$$("[data-nav]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.nav;
    if (target === "topics") {
      activeTopicId = null;
      $("#topicDetailView").classList.add("hidden");
      $("#topicsListView").classList.remove("hidden");
    }
    switchView(target);
  });
});
$("#brandHome").addEventListener("click", (e) => { e.preventDefault(); switchView("chat"); });
$("#newChatBtn").addEventListener("click", resetChat);

// Right sidebar topic icons are rendered dynamically by renderSidebarTopics() based on gender & language

// Voice buttons & modal
voiceButton.addEventListener("click", () => (isListening ? stopVoiceInput() : startVoiceInput()));
$("#voiceOrbBtn").addEventListener("click", () => (isListening ? stopVoiceInput() : startVoiceInput()));
$("#voiceModalBtn").addEventListener("click", () => {
  $("#voiceOrbLabel").textContent = t("speakPrompt");
  $("#voiceOrbTranscript").textContent = "";
  voiceDialog.showModal();
});
$("#closeVoiceDialog").addEventListener("click", () => { stopVoiceInput(); voiceDialog.close(); });

// TTS toggles
function toggleSpoken() {
  spokenEnabled = !spokenEnabled;
  localStorage.setItem("healthsaathi-tts", String(spokenEnabled));
  if (!spokenEnabled) stopSpeaking();
  updateTtsUI();
}
ttsToggle.addEventListener("click", toggleSpoken);
$("#spokenResponseCheck").addEventListener("change", (e) => {
  spokenEnabled = e.target.checked;
  localStorage.setItem("healthsaathi-tts", String(spokenEnabled));
  if (!spokenEnabled) stopSpeaking();
  updateTtsUI();
});

// Emergency modal
$("#emergencyButton").addEventListener("click", () => emergencyDialog.showModal());
$("#closeEmergencyDialog").addEventListener("click", () => emergencyDialog.close());

// Theme toggle
$("#themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("healthsaathi-theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
});

// Prevent dismissing the Welcome dialog with Escape until profile is entered
welcomeDialog.addEventListener("cancel", (e) => {
  if (!profile.name) e.preventDefault();
});

// Enter in Name jumps cleanly to Age
welcomeNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    if (welcomeNameInput.value.trim()) {
      welcomeAgeInput.focus();
    } else {
      welcomeError.textContent = t("welcomeErrName");
      welcomeError.classList.remove("hidden");
    }
  }
});

// Gender pill selection inside Welcome Dialog
$$(".gender-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    selectedWelcomeGender = pill.dataset.gender;
    $$(".gender-pill").forEach((p) => {
      const active = p === pill;
      p.classList.toggle("active", active);
      p.setAttribute("aria-checked", String(active));
    });
    welcomeError.classList.add("hidden");
  });
});

// Welcome Onboarding Submit
welcomeForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const name = welcomeNameInput.value.trim();
  const ageRaw = welcomeAgeInput.value.trim();
  const age = Number(ageRaw);

  if (!name) {
    welcomeError.textContent = t("welcomeErrName");
    welcomeError.classList.remove("hidden");
    welcomeNameInput.focus();
    return;
  }
  if (!ageRaw || !Number.isInteger(age) || age < 1 || age > 120) {
    welcomeError.textContent = t("welcomeErrAge");
    welcomeError.classList.remove("hidden");
    welcomeAgeInput.focus();
    return;
  }
  if (!selectedWelcomeGender) {
    welcomeError.textContent = t("welcomeErrGender");
    welcomeError.classList.remove("hidden");
    return;
  }

  welcomeError.classList.add("hidden");
  profile = { name, age, gender: selectedWelcomeGender };
  updateUserBadge();
  renderExplorerViews();

  try {
    await fetch("/api/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profile),
    });
  } catch {}

  welcomeDialog.close();
  renderPersonalizedWelcome();
  messageInput.focus();
});

// ==================== BOOT ====================
if (localStorage.getItem("healthsaathi-theme") === "dark") {
  document.body.classList.add("dark-mode");
}
if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}
applyLanguage();
checkConfig();
openWelcomeDialog();
