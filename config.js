// ===============================
// NOVA AI CONFIG
// ===============================

// OpenRouter API Key
const OPENROUTER_API_KEY = "";

// Site Information
const SITE_NAME = "Nova AI Assistant";

const SITE_URL = window.location.origin;

// AI Model
const AI_MODEL = "deepseek/deepseek-chat-v3-0324";

// Default Settings
const CONFIG = {

    model: AI_MODEL,

    temperature: 0.7,

    max_tokens: 1024,

    top_p: 1,

    stream: false

};

// Export
window.OPENROUTER_API_KEY = OPENROUTER_API_KEY;
window.CONFIG = CONFIG;
window.SITE_NAME = SITE_NAME;
window.SITE_URL = SITE_URL;

console.log("✅ Config Ready");