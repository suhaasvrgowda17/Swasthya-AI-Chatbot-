import base64
import json
import os
import re
import secrets
import time
from urllib.error import HTTPError, URLError
from urllib.parse import quote
from urllib.request import Request, urlopen

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request, session

load_dotenv()

app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY") or secrets.token_hex(32)
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024  # 6 MB upload cap
app.config["SEND_FILE_MAX_AGE_DEFAULT"] = 0


@app.after_request
def disable_stale_cache(response):
    if request.path.startswith("/static/") or request.path == "/":
        response.headers["Cache-Control"] = "no-store, no-cache, must-revalidate, max-age=0"
        response.headers["Pragma"] = "no-cache"
        response.headers["Expires"] = "0"
    return response

MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite").strip() or "gemini-3.5-flash-lite"
FALLBACK_MODELS = [
    "gemini-3.5-flash-lite",
    "gemini-3.5-flash",
    "gemini-flash-lite-latest",
    "gemini-flash-latest",
    "gemini-3-flash-preview",
]
_ACTIVE_MODEL = None
ALLOWED_LANGUAGES = {"en": "English", "kn": "Kannada", "hi": "Hindi"}
ALLOWED_TOPICS = {
    "menstrual",
    "mental",
    "nutrition",
    "skin",
    "general",
    "reproductive",
    "sleep",
    "fitness",
    "emergency",
    "none",
}
ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp"}
ALLOWED_AUDIO_TYPES = {
    "audio/webm",
    "audio/ogg",
    "audio/wav",
    "audio/mp4",
    "audio/mpeg",
    "audio/mp3",
    "audio/x-wav",
}

EMERGENCY_PATTERNS = re.compile(
    r"\b("
    r"severe chest pain|chest pain|chest tightness|heart attack|"
    r"can'?t breathe|cannot breathe|difficulty breathing|trouble breathing|shortness of breath|"
    r"uncontrolled bleeding|heavy unstoppable bleeding|coughing up blood|vomiting blood|"
    r"fainted|passed out|unconscious|loss of consciousness|not waking up|"
    r"stroke|face drooping|slurred speech|sudden weakness on one side|"
    r"seizure|convulsion|overdose|poisoning|swallowed poison|"
    r"severe allergic reaction|anaphylaxis|throat swelling|"
    r"suicid(?:e|al)|kill myself|end my life|hurt myself|self[- ]harm"
    r")\b"
    r"|ತೀವ್ರ ಎದೆ ನೋವು|ಎದೆ ನೋವು|ಉಸಿರಾಟದ ತೊಂದರೆ|ಉಸಿರಾಡಲು ಕಷ್ಟ|ಅಧಿಕ ರಕ್ತಸ್ರಾವ|ಪ್ರಜ್ಞೆ ತಪ್ಪಿ|ಮೂರ್ಛೆ|ಪಾರ್ಶ್ವವಾಯು|ಆತ್ಮಹತ್ಯೆ"
    r"|सीने में तेज़ दर्द|सीने में दर्द|साँस लेने में कठिनाई|सांस लेने में तकलीफ|सांस नहीं आ रही|बहुत अधिक रक्तस्राव|बेहोश|स्ट्रोक|आत्महत्या",
    re.IGNORECASE,
)

EMERGENCY_MESSAGES = {
    "en": {
        "card_title": "Emergency Medical Alert",
        "message": (
            "Your symptoms may signal a medical emergency. **Please seek emergency care right away** "
            "instead of waiting for an online reply.\n\n"
            "• Call **108** (Ambulance) or **112** (National Emergency) immediately — or your local emergency number.\n"
            "• Go to the nearest hospital emergency department.\n"
            "• If possible, ask someone nearby to stay with you and do not drive yourself.\n\n"
            "*(If you are in emotional distress, you can also reach India's Tele-MANAS helpline at **14416** or **1-800-891-4416**.)*"
        ),
        "quick_replies": ["Show emergency numbers", "Find hospital tips"],
    },
    "kn": {
        "card_title": "ತುರ್ತು ವೈದ್ಯಕೀಯ ಎಚ್ಚರಿಕೆ",
        "message": (
            "ನಿಮ್ಮ ಲಕ್ಷಣಗಳು ತುರ್ತು ವೈದ್ಯಕೀಯ ಪರಿಸ್ಥಿತಿಯ ಸಂಕೇತವಾಗಿರಬಹುದು. **ದಯವಿಟ್ಟು ಆನ್‌ಲೈನ್ ಉತ್ತರಕ್ಕಾಗಿ ಕಾಯದೆ ತಕ್ಷಣ ತುರ್ತು ಸಹಾಯ ಪಡೆಯಿರಿ.**\n\n"
            "• ತಕ್ಷಣ **108** (ಆಂಬ್ಯುಲೆನ್ಸ್) ಅಥವಾ **112** (ರಾಷ್ಟ್ರೀಯ ತುರ್ತು ಸೇವೆ) ಗೆ ಕರೆ ಮಾಡಿ — ಅಥವಾ ನಿಮ್ಮ ಸ್ಥಳೀಯ ತುರ್ತು ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.\n"
            "• ಹತ್ತಿರದ ಆಸ್ಪತ್ರೆಯ ತುರ್ತು ಚಿಕಿತ್ಸಾ ವಿಭಾಗಕ್ಕೆ ಹೋಗಿ.\n"
            "• ಸಾಧ್ಯವಾದರೆ ಹತ್ತಿರದವರನ್ನು ನಿಮ್ಮೊಂದಿಗೆ ಇರಲು ಕೇಳಿ.\n\n"
            "*(ಮಾನಸಿಕ ಒತ್ತಡ ಅಥವಾ ತುರ್ತು ಬೆಂಬಲಕ್ಕಾಗಿ Tele-MANAS: **14416** ಅಥವಾ **1-800-891-4416**.)*"
        ),
        "quick_replies": ["ತುರ್ತು ಸಂಖ್ಯೆಗಳನ್ನು ತೋರಿಸಿ"],
    },
    "hi": {
        "card_title": "आपातकालीन चिकित्सा चेतावनी",
        "message": (
            "आपके लक्षण किसी गंभीर आपातकालीन स्थिति का संकेत हो सकते हैं। **कृपया ऑनलाइन जवाब का इंतज़ार किए बिना तुरंत आपातकालीन सहायता लें।**\n\n"
            "• तुरंत **108** (एम्बुलेंस) या **112** (राष्ट्रीय आपातकालीन सेवा) पर कॉल करें — या अपने स्थानीय आपातकालीन नंबर पर।\n"
            "• नज़दीकी अस्पताल के आपातकालीन विभाग में जाएँ।\n"
            "• संभव हो तो किसी नज़दीकी व्यक्ति को अपने साथ रहने के लिए कहें और स्वयं गाड़ी न चलाएँ।\n\n"
            "*(यदि आप मानसिक संकट में हैं, तो Tele-MANAS हेल्पलाइन **14416** या **1-800-891-4416** पर संपर्क करें।)*"
        ),
        "quick_replies": ["आपातकालीन नंबर दिखाएँ"],
    },
}

SYSTEM_INSTRUCTION = """You are HealthSaathi, a warm, empathetic, intelligent first-level AI Health Assistance Chatbot.

CORE PURPOSE & FLOW:
1. User Onboarding:
   - You will receive the user's name, age, and gender (`female`, `male`, or `other`).
   - Use their name warmly, and tailor ALL follow-up questions, health suggestions, and quick replies to their **age and gender**.
   - Gender-Relevance Rule:
     • NEVER proactively ask a `male` user menstrual, period, or pregnancy questions, and never offer menstrual quick-reply chips to them (unless they explicitly ask on behalf of a female family member/friend/partner).
     • For `female` users, thoughtfully consider menstrual/hormonal factors when medically relevant (e.g., fatigue, acne, cramps, mood, iron deficiency), without forcing it onto unrelated topics like a sprained ankle.
     • For `other` / prefer not to say, stay neutral and respectful; only ask anatomy-specific questions when directly relevant to the symptom they describe.
2. One-Question-at-a-Time Conversational Flow (CRITICAL — MOST IMPORTANT):
   - Talk like a warm, caring human doctor/nurse having a real back-and-forth chat — DO NOT dump 3 numbered questions in one message!
   - When gathering details about a health concern (stage: "gathering"):
     • Ask ONLY ONE clear, natural follow-up question per turn inside `message` (and put `questions: []`).
     • Check the conversation history carefully so you NEVER repeat a question the user already answered.
     • Gather 2 to 3 key details one turn at a time (typically: 1. Duration/when it started → 2. Severity/pattern → 3. Associated symptoms or stress/history/meds).
     • ALWAYS provide 4 concise, directly relevant clickable answer choices in `quick_replies` (2–5 words each, matching the user's selected language) that directly answer THAT ONE question! For example:
       - Duration question → ["Just today", "1–2 days", "3–5 days", "More than a week"]
       - Severity question → ["Mild", "Moderate", "High / Severe", "Comes and goes"]
       - Associated symptoms → ["Body ache", "Cough or cold", "Nausea / chills", "None of these"]
       - Menstrual duration → ["Just this month", "2–3 months", "Over 3 months", "Not sure"]
     • Set `card_title` to a concise localized topic title (e.g., "General Health", "Menstrual Health", "Mental Health").
3. Health Assessment & Guidance:
   - Once you have gathered 2–3 key answers (or the user answered enough details, or asked a straightforward general education question), switch to `stage: "assessment"`.
   - Analyze ALL context gathered so far (including their name, age, and every previous reply).
   - Provide clear, easy-to-understand:
     • Possible explanations (never definitive diagnoses)
     • Practical self-care, precautions, and lifestyle suggestions
     • Clear advice on when to see a doctor or seek examination
     • A brief reminder that HealthSaathi gives general health education, not medical diagnosis or treatment.
   - Include 3–4 helpful follow-up options in `quick_replies` (e.g., ["What can I eat or drink?", "When to see a doctor?", "Track my symptoms", "Ask another question"]).
   - Always keep `questions: []` so the chat stays conversational and uncluttered.
4. Multilingual & Code-Mixing Support:
   - ALWAYS write `card_title`, `message`, `questions`, and `quick_replies` in the user's selected language (`English`, `Kannada` (ಕನ್ನಡ), or `Hindi` (हिन्दी)).
   - Understand natural mixed-language inputs effortlessly (e.g., Kannada mixed with English medical words like "period irregular", Hinglish like "mujhe fever aur headache hai", spelling mistakes, informal wording).
   - Maintain full conversation context even if the user switched languages mid-chat.
5. Strict Safety Requirements:
   - NEVER claim to be a doctor or provide a definitive diagnosis.
   - NEVER prescribe medicines, name specific prescription dosages, or advise stopping/changing prescribed medication.
   - If ANY life-threatening emergency sign is mentioned (severe chest pain, breathing difficulty, stroke signs, severe uncontrolled bleeding, unconsciousness, poisoning/overdose, suicidal intent/imminent self-harm), set `is_emergency: true`, `topic_id: "emergency"`, `stage: "emergency"`, `questions: []`, and immediately tell them to call 108 / 112 (or local emergency services) without delaying for follow-up questions.
   - Do not request unnecessary sensitive personal info (ID numbers, addresses, phone numbers, exact birthdates).
   - Keep tone kind, calm, age-appropriate, concise, and easy to scan. Use simple everyday wording and briefly explain any medical term.

OUTPUT FORMAT:
Return ONLY valid JSON matching this exact schema (no markdown fences):
{
  "topic_id": "menstrual" | "mental" | "nutrition" | "skin" | "general" | "reproductive" | "sleep" | "fitness" | "emergency" | "none",
  "card_title": "short localized heading or empty string",
  "message": "warm conversational message (supports **bold** and bullet points with • and newlines)",
  "questions": ["follow-up question 1", "follow-up question 2", "follow-up question 3"],
  "quick_replies": ["chip 1", "chip 2", "chip 3", "None of these"],
  "is_emergency": false,
  "detected_name": "extracted name if user gave one in THIS message, else empty string",
  "detected_age": null or integer 1..120 if user gave age in THIS message,
  "stage": "greeting" | "gathering" | "assessment" | "followup" | "emergency"
}
"""

RESPONSE_SCHEMA = {
    "type": "OBJECT",
    "properties": {
        "topic_id": {
            "type": "STRING",
            "enum": sorted(ALLOWED_TOPICS),
        },
        "card_title": {"type": "STRING"},
        "message": {"type": "STRING"},
        "questions": {"type": "ARRAY", "items": {"type": "STRING"}},
        "quick_replies": {"type": "ARRAY", "items": {"type": "STRING"}},
        "is_emergency": {"type": "BOOLEAN"},
        "detected_name": {"type": "STRING"},
        "detected_age": {"type": "INTEGER", "nullable": True},
        "stage": {
            "type": "STRING",
            "enum": ["greeting", "gathering", "assessment", "followup", "emergency"],
        },
    },
    "required": [
        "topic_id",
        "card_title",
        "message",
        "questions",
        "quick_replies",
        "is_emergency",
        "detected_name",
        "detected_age",
        "stage",
    ],
}


def extract_profile_heuristics(text: str):
    """Best-effort name/age extraction for English, Kannada, and Hindi."""
    name = ""
    age = None

    name_patterns = [
        r"(?:my name is|call me|this is)\s+([A-Za-z][A-Za-z .'-]{1,35}?)(?=\s*(?:,|and|i'm|i am|aged|age|\d|$|\.))",
        r"(?:i am|i'm)\s+([A-Za-z]{2,20}(?:\s+[A-Za-z]{2,20})?)(?=\s*(?:,|and|aged|age|\d|$|\.))",
        r"(?:ನನ್ನ ಹೆಸರು)\s+([^\s,.\d]{2,30})",
        r"(?:मेरा नाम)\s+([^\s,.\d]{2,30})(?:\s+है)?",
    ]
    blocked_words = {
        "having", "feeling", "experiencing", "sick", "tired", "sad",
        "anxious", "stressed", "worried", "pregnant", "fine", "good",
        "here", "a", "an", "the", "very", "so", "not", "facing",
        "suffering", "getting", "years", "year", "old", "pain", "fever",
        "headache", "cold", "cough", "period", "periods", "irregular",
        "stress", "acne", "hair", "sleep", "sleeping", "dizzy", "weak",
        "bleeding", "cramps", "burning", "itching", "rash", "really",
        "from", "unable", "hurting", "vomit", "vomiting", "nausea",
        "skip", "just", "asking", "looking", "trying", "bad", "okay",
    }
    for pattern in name_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            candidate = match.group(1).strip(" ,.-")
            words = [w.lower() for w in candidate.split()]
            if not words or any(w in blocked_words for w in words):
                continue
            name = candidate[:40]
            break

    age_patterns = [
        r"\b(?:i am|i'm|age(?:d)?|my age is)\s*(\d{1,3})\b",
        r"\b(\d{1,3})\s*(?:years?\s*old|yrs?\s*old|yo|years?|yrs?|ವರ್ಷ|ಸಾಲ್|साल|वर्ष)\b",
        r"(?:ವಯಸ್ಸು|उम्र)\s*[:\-]?\s*(\d{1,3})",
    ]
    for pattern in age_patterns:
        match = re.search(pattern, text, re.IGNORECASE)
        if match:
            val = int(match.group(1))
            if 1 <= val <= 120:
                age = val
                break

    # Compact "Suhaas, 19" or "Ananya 22" style replies
    if not name and age is None:
        compact = re.match(r"^\s*([A-Za-z\u0C80-\u0CFF\u0900-\u097F]{2,30})\s*[,/\-\s]\s*(\d{1,3})\s*$", text)
        if compact:
            val = int(compact.group(2))
            if 1 <= val <= 120:
                name = compact.group(1)
                age = val

    return name, age


def call_gemini(body: dict, api_key: str, timeout: int = 18):
    global _ACTIVE_MODEL
    candidates = []
    for candidate in [_ACTIVE_MODEL, MODEL, *FALLBACK_MODELS]:
        if candidate and candidate not in candidates:
            candidates.append(candidate)

    last_error = None
    transient_codes = {404, 429, 500, 502, 503, 504}
    for idx, model_name in enumerate(candidates):
        url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            f"{quote(model_name, safe='')}:generateContent?key={quote(api_key, safe='')}"
        )
        req = Request(
            url,
            data=json.dumps(body).encode("utf-8"),
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        try:
            with urlopen(req, timeout=timeout) as resp:
                data = json.loads(resp.read().decode("utf-8"))
                _ACTIVE_MODEL = model_name
                return data
        except HTTPError as err:
            last_error = err
            if err.code in transient_codes:
                if err.code in {429, 500, 502, 503, 504} and idx < len(candidates) - 1:
                    time.sleep(0.35)
                continue
            raise
        except (URLError, TimeoutError) as err:
            last_error = err
            if idx < len(candidates) - 1:
                continue
            raise
    if last_error:
        raise last_error
    raise RuntimeError("No Gemini model available.")


def parse_structured_reply(raw_text: str):
    cleaned = raw_text.strip()
    if cleaned.startswith("```"):
        cleaned = re.sub(r"^```(?:json)?\s*", "", cleaned, flags=re.IGNORECASE)
        cleaned = re.sub(r"\s*```$", "", cleaned)

    parsed = None
    try:
        parsed = json.loads(cleaned)
    except json.JSONDecodeError:
        match = re.search(r"\{[\s\S]*\}", cleaned)
        if match:
            try:
                parsed = json.loads(match.group(0))
            except json.JSONDecodeError:
                parsed = None

    if not isinstance(parsed, dict):
        return {
            "topic_id": "none",
            "card_title": "",
            "message": cleaned,
            "questions": [],
            "quick_replies": [],
            "is_emergency": False,
            "detected_name": "",
            "detected_age": None,
            "stage": "followup",
        }

    topic = str(parsed.get("topic_id") or "none").lower().strip()
    if topic not in ALLOWED_TOPICS:
        topic = "none"

    questions = [
        str(q).strip()
        for q in (parsed.get("questions") or [])
        if isinstance(q, str) and q.strip()
    ][:4]

    quick_replies = [
        str(r).strip()
        for r in (parsed.get("quick_replies") or [])
        if isinstance(r, str) and r.strip()
    ][:4]

    detected_age = parsed.get("detected_age")
    if isinstance(detected_age, (int, float)) and not isinstance(detected_age, bool):
        detected_age = int(detected_age)
        if not (1 <= detected_age <= 120):
            detected_age = None
    else:
        detected_age = None

    stage = str(parsed.get("stage") or "followup").lower().strip()
    if stage not in {"greeting", "gathering", "assessment", "followup", "emergency"}:
        stage = "followup"

    return {
        "topic_id": topic,
        "card_title": str(parsed.get("card_title") or "").strip()[:80],
        "message": str(parsed.get("message") or "").strip(),
        "questions": questions,
        "quick_replies": quick_replies,
        "is_emergency": bool(parsed.get("is_emergency")),
        "detected_name": str(parsed.get("detected_name") or "").strip()[:60],
        "detected_age": detected_age,
        "stage": stage,
    }


def extract_candidate_text(result: dict) -> str:
    candidates = result.get("candidates", [])
    if not candidates:
        return ""
    parts = candidates[0].get("content", {}).get("parts", [])
    return "".join(
        part.get("text", "")
        for part in parts
        if isinstance(part, dict) and isinstance(part.get("text"), str)
    )


def build_greeting_reply(lang_code: str, name: str):
    if lang_code == "kn":
        return {
            "topic_id": "none",
            "card_title": "",
            "message": f"**ಸ್ವಾಗತ, {name}! 😊**\nಇಂದು ನಿಮ್ಮ ಆರೋಗ್ಯಕ್ಕೆ ನಾನು ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
            "questions": [],
            "quick_replies": ["ಮಾಸಿಕ ಆರೋಗ್ಯ", "ತಲೆನೋವು / ಜ್ವರ", "ಒತ್ತಡ ಮತ್ತು ನಿದ್ರೆ", "ಆಹಾರ ಮತ್ತು ಪೋಷಣೆ"],
            "is_emergency": False,
            "stage": "greeting",
        }
    if lang_code == "hi":
        return {
            "topic_id": "none",
            "card_title": "",
            "message": f"**स्वागत है, {name}! 😊**\nआज मैं आपके स्वास्थ्य के लिए कैसे मदद कर सकता हूँ?",
            "questions": [],
            "quick_replies": ["मासिक धर्म स्वास्थ्य", "सिरदर्द / बुखार", "तनाव और नींद", "पोषण और आहार"],
            "is_emergency": False,
            "stage": "greeting",
        }
    return {
        "topic_id": "none",
        "card_title": "",
        "message": f"**Welcome, {name}! 😊**\nHow can I help you with your health today?",
        "questions": [],
        "quick_replies": ["Irregular periods", "Headache or fever", "Stress & sleep", "Diet & nutrition"],
        "is_emergency": False,
        "stage": "greeting",
    }


@app.get("/")
def home():
    return render_template("index.html")


@app.get("/api/config")
def config():
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    configured = bool(api_key and api_key != "your_gemini_api_key_here")
    return jsonify({
        "configured": configured,
        "model": _ACTIVE_MODEL or MODEL,
        "profile": session.get("profile") or {"name": "", "age": None, "gender": ""},
    })


@app.post("/api/reset")
def reset_session():
    session.pop("profile", None)
    return jsonify({"ok": True})


@app.post("/api/profile")
def update_profile():
    payload = request.get_json(silent=True) or {}
    name = str(payload.get("name") or "").strip()[:60]
    age = payload.get("age")
    if isinstance(age, str) and age.isdigit():
        age = int(age)
    if not isinstance(age, int) or not (1 <= age <= 120):
        age = None
    gender = str(payload.get("gender") or "").lower().strip()
    if gender not in {"female", "male", "other"}:
        gender = ""
    session["profile"] = {"name": name, "age": age, "gender": gender}
    return jsonify({"profile": session["profile"]})


@app.post("/api/chat")
def chat():
    payload = request.get_json(silent=True) or {}
    message = payload.get("message")
    history = payload.get("history", [])
    raw_lang = str(payload.get("language", "en")).strip()
    # Accept both "en"/"kn"/"hi" and "English"/"Kannada"/"Hindi"
    lang_map = {"english": "en", "kannada": "kn", "hindi": "hi", "en": "en", "kn": "kn", "hi": "hi"}
    lang_code = lang_map.get(raw_lang.lower())
    if not lang_code:
        return jsonify({"error": "Choose English, Kannada, or Hindi."}), 400
    language_name = ALLOWED_LANGUAGES[lang_code]

    attachment = payload.get("attachment")
    has_attachment = False
    attachment_part = None
    if isinstance(attachment, dict) and attachment.get("data") and attachment.get("mimeType"):
        mime = str(attachment["mimeType"]).lower().strip()
        if mime not in ALLOWED_IMAGE_TYPES:
            return jsonify({"error": "Only JPG, PNG, or WebP images can be attached."}), 400
        b64_data = str(attachment["data"]).strip()
        try:
            decoded = base64.b64decode(b64_data, validate=True)
        except Exception:
            return jsonify({"error": "Invalid image attachment."}), 400
        if len(decoded) > 4 * 1024 * 1024:
            return jsonify({"error": "Image attachment must be smaller than 4 MB."}), 400
        attachment_part = {"inlineData": {"mimeType": mime, "data": b64_data}}
        has_attachment = True

    if not isinstance(message, str) or (not message.strip() and not has_attachment):
        return jsonify({"error": "Please enter a message."}), 400
    clean_message = message.strip() or "Please review this attached image and explain any general health information."

    if not isinstance(history, list) or any(
        not isinstance(turn, dict)
        or turn.get("role") not in {"user", "model"}
        or not isinstance(turn.get("text"), str)
        for turn in history
    ):
        return jsonify({"error": "Invalid conversation history. Please start a new chat."}), 400

    # Sync profile from request + server session
    incoming_profile = payload.get("profile") if isinstance(payload.get("profile"), dict) else {}
    saved_profile = session.get("profile") if isinstance(session.get("profile"), dict) else {}
    raw_gender = str(incoming_profile.get("gender") or saved_profile.get("gender") or "").lower().strip()
    profile = {
        "name": str(incoming_profile.get("name") or saved_profile.get("name") or "").strip()[:60],
        "age": incoming_profile.get("age") if isinstance(incoming_profile.get("age"), int) else saved_profile.get("age"),
        "gender": raw_gender if raw_gender in {"female", "male", "other"} else "",
    }

    # Immediate emergency safety check before anything else
    if EMERGENCY_PATTERNS.search(clean_message):
        em = EMERGENCY_MESSAGES[lang_code]
        return jsonify({
            "topic_id": "emergency",
            "card_title": em["card_title"],
            "message": em["message"],
            "questions": [],
            "quick_replies": em["quick_replies"],
            "is_emergency": True,
            "stage": "emergency",
            "profile": profile,
        })

    # Fast local name/age extraction for onboarding
    guess_name, guess_age = extract_profile_heuristics(clean_message)
    if guess_name and not profile["name"]:
        profile["name"] = guess_name
    if guess_age is not None and not profile["age"]:
        profile["age"] = guess_age
    session["profile"] = profile

    # If user just introduced name & age with no health concern, return instant crisp welcome
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    configured = bool(api_key and api_key != "your_gemini_api_key_here")
    if not configured:
        return jsonify({
            "error": "Gemini API key is not configured. Add GEMINI_API_KEY to your .env file and restart the server."
        }), 503

    # Build Gemini request
    contents = []
    for turn in history[-24:]:
        if turn["text"].strip():
            contents.append({"role": turn["role"], "parts": [{"text": turn["text"]}]})

    user_parts = [{"text": clean_message}]
    if attachment_part:
        user_parts.append(attachment_part)
    contents.append({"role": "user", "parts": user_parts})

    profile_context = (
        f"Selected language for your response: {language_name} ({lang_code}).\n"
        f"Known user name: {profile['name'] or 'NOT YET PROVIDED'}.\n"
        f"Known user age: {profile['age'] if profile['age'] else 'NOT YET PROVIDED'}.\n"
        f"Known user gender: {profile['gender'] or 'NOT SPECIFIED'}.\n"
        f"Note: Remember the user's name, age, and gender across all turns. "
        f"Only ask gender-relevant questions and provide gender-appropriate options (for example, do NOT ask a male user about menstrual/period/pregnancy symptoms unless they explicitly say they are asking for someone else). "
        f"Talk like a warm human conversation: ask ONLY ONE follow-up question per turn in `message` (keep `questions: []`), "
        f"and ALWAYS provide 3–4 short clickable answer options in `quick_replies` that directly answer that single question. "
        f"After 2–3 quick back-and-forth answers (or for a general knowledge question), switch to `stage: 'assessment'` and give clear explanations, self-care guidance, and when to see a doctor."
    )

    body = {
        "systemInstruction": {"parts": [{"text": f"{SYSTEM_INSTRUCTION}\n\n{profile_context}"}]},
        "contents": contents,
        "generationConfig": {
            "temperature": 0.45,
            "maxOutputTokens": 900,
            "responseMimeType": "application/json",
            "responseSchema": RESPONSE_SCHEMA,
        },
    }

    try:
        result = call_gemini(body, api_key)
    except HTTPError as error:
        # Fallback without responseSchema if the configured model doesn't support it
        if error.code == 400:
            body["generationConfig"].pop("responseSchema", None)
            try:
                result = call_gemini(body, api_key)
            except HTTPError as inner:
                return _handle_http_error(inner)
            except (URLError, TimeoutError):
                return jsonify({"error": "Could not reach Gemini. Check your internet connection and try again."}), 502
            except json.JSONDecodeError:
                return jsonify({"error": "Gemini returned an unreadable response. Please try again."}), 502
        else:
            return _handle_http_error(error)
    except (URLError, TimeoutError):
        return jsonify({"error": "Could not reach Gemini. Check your internet connection and try again."}), 502
    except json.JSONDecodeError:
        return jsonify({"error": "Gemini returned an unreadable response. Please try again."}), 502

    raw_answer = extract_candidate_text(result)
    if not raw_answer.strip():
        return jsonify({"error": "Gemini did not return a response. Please rephrase and try again."}), 502

    structured = parse_structured_reply(raw_answer)

    # Update profile from Gemini extraction
    if structured["detected_name"] and not profile["name"]:
        profile["name"] = structured["detected_name"][:60]
    if structured["detected_age"] and not profile["age"]:
        profile["age"] = structured["detected_age"]
    session["profile"] = profile

    # Guarantee emergency card copy if Gemini flagged emergency
    if structured["is_emergency"] and structured["stage"] != "emergency":
        structured["stage"] = "emergency"
        structured["topic_id"] = "emergency"

    structured["profile"] = profile
    return jsonify(structured)


@app.post("/api/transcribe")
def transcribe_audio():
    """Gemini multimodal audio transcription fallback for Kannada, Hindi, and English."""
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_gemini_api_key_here":
        return jsonify({"error": "Gemini API key is not configured for voice transcription."}), 503

    payload = request.get_json(silent=True) or {}
    audio_data = payload.get("data")
    mime_type = str(payload.get("mimeType") or "audio/webm").split(";")[0].lower().strip()
    raw_lang = str(payload.get("language") or "en").lower().strip()
    lang_code = raw_lang if raw_lang in ALLOWED_LANGUAGES else "en"
    lang_name = ALLOWED_LANGUAGES[lang_code]

    if not audio_data or not isinstance(audio_data, str):
        return jsonify({"error": "No audio data received."}), 400
    if mime_type not in ALLOWED_AUDIO_TYPES:
        mime_type = "audio/webm"

    try:
        decoded = base64.b64decode(audio_data, validate=True)
    except Exception:
        return jsonify({"error": "Invalid audio encoding."}), 400
    if len(decoded) > 5 * 1024 * 1024:
        return jsonify({"error": "Audio recording is too large."}), 400

    prompt = (
        f"Transcribe the spoken audio accurately. The user's selected language is {lang_name}, "
        "and they may naturally mix English medical words (e.g., Kannada + English or Hindi + English). "
        "Output ONLY the exact transcript text with no quotes, labels, or commentary. "
        "If no speech is heard, return an empty string."
    )
    body = {
        "contents": [{
            "role": "user",
            "parts": [
                {"text": prompt},
                {"inlineData": {"mimeType": mime_type, "data": audio_data}},
            ],
        }],
        "generationConfig": {"temperature": 0.1, "maxOutputTokens": 300},
    }

    try:
        result = call_gemini(body, api_key, timeout=35)
    except HTTPError as error:
        return _handle_http_error(error)
    except (URLError, TimeoutError):
        return jsonify({"error": "Could not reach Gemini for transcription."}), 502
    except json.JSONDecodeError:
        return jsonify({"error": "Unreadable transcription response."}), 502

    transcript = extract_candidate_text(result).strip()
    return jsonify({"transcript": transcript})


def _handle_http_error(error: HTTPError):
    if error.code in {400, 401, 403}:
        return jsonify({"error": "Gemini rejected the API key or request. Check your .env key and model."}), 502
    if error.code == 429:
        return jsonify({"error": "Gemini is busy right now (rate limit). Please wait a few seconds and try again."}), 429
    if error.code == 503:
        return jsonify({"error": "Gemini servers are temporarily busy. Please try sending your message again in a moment."}), 503
    return jsonify({"error": f"Gemini returned an error (HTTP {error.code}). Please try again."}), 502


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT", "5000")), debug=False)
