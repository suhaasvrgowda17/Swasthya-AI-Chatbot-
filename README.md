# HealthSaathi — AI-Powered Universal Health Assistance Chatbot

A modern, pastel glassmorphism **multilingual health information assistant** powered by **Python Flask** and the **Google Gemini API**.

## Features

- **Personalized Onboarding**: Greets users directly inside the chat, naturally collects their name & age (in English, Kannada, Hindi, or mixed language), and keeps session context across turns.
- **Dynamic Symptom-Based Cards**: Instead of generic replies, HealthSaathi asks tailored follow-up questions in crisp numbered cards (`1`, `2`, `3`) paired with clickable quick-reply suggestion chips.
- **3-Language Interactive Experience**: Switch smoothly between **English**, **ಕನ್ನಡ (Kannada)**, and **हिन्दी (Hindi)**. Translates the entire UI, tips, topic cards, emergency alerts, quick replies, and AI responses while preserving conversation context. Understands natural code-mixing (Kanglish / Hinglish).
- **Voice Input & Spoken AI Responses**:
  - Browser Speech-to-Text (`en-IN`, `kn-IN`, `hi-IN`) with automatic **Gemini `/api/transcribe` audio fallback** when a browser lacks Kannada/Hindi speech recognition.
  - Text-to-Speech read-aloud toggle + per-message speaker buttons.
  - Dedicated multilingual Voice Assistant dialog.
- **Multidomain Health Topics**: Menstrual Health, Mental Health, Nutrition & Diet, Skin & Hair Care, General Health, Reproductive Health, Sleep & Fatigue, and Fitness & Activity.
- **Interactive Views**: Chat Assistant, Health Topics Explorer, Daily Wellness Checklist, and About / Safety Commitments.
- **Image Attachments**: Attach JPG/PNG/WebP images (up to 4 MB) for general health education via Gemini multimodal support.
- **Emergency Safety First**: Instant detection of life-threatening symptoms (in English, Kannada, and Hindi) with direct **108 / 112 / 102 / 14416** emergency helpline actions.
- **Light & Dark Glassmorphism Modes**.

## Run Locally

1. Install dependencies (if not already installed):
   ```powershell
   pip install -r requirements.txt
   ```
2. Configure `.env` with your Gemini API key (see `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-2.5-flash
   ```
3. Start the server:
   ```powershell
   python app.py
   ```
4. Open <http://127.0.0.1:5000>.

## Safety & Privacy

HealthSaathi provides general health education — it is **not** a doctor, does **not** diagnose conditions, and never prescribes medicines or dosage changes. In any medical emergency, call **108** or **112** (or your local emergency number) immediately.
