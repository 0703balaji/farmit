// ===== AGROBOT AI - Agriculture Knowledge Chatbot =====
// Reads all settings from admin panel config (agroBotConfig in localStorage)

let chatbotOpen = false;

// Get bot config from admin settings
function getBotAdminConfig() {
    const defaults = {
        enabled: true,
        fabVisible: true,
        name: "AgroBot AI",
        subtitle: "Online • Agriculture Expert",
        welcomeMessage: "Hello! 🌾 I'm <strong>AgroBot</strong>, your AI agriculture assistant. Ask me anything about crops, soil, fertilizers, irrigation, pest control, organic farming, and more! Use the quick topics above or type your question below.",
        typingDelay: 1000,
        showTopics: true,
        showDisclaimer: true,
        disclaimerText: "AgroBot provides general farming guidance. Consult local experts for specific advice.",
        quickTopics: [
            { label: "Summer Crops", question: "What crops grow best in summer?", icon: "fa-sun" },
            { label: "Soil Health", question: "How to improve soil fertility?", icon: "fa-mountain" },
            { label: "Organic Fertilizers", question: "Best organic fertilizers for vegetables?", icon: "fa-leaf" },
            { label: "Pest Control", question: "How to manage pests naturally?", icon: "fa-bug" },
            { label: "Irrigation", question: "What are drip irrigation benefits?", icon: "fa-tint" },
            { label: "Organic Farming", question: "How to start organic farming?", icon: "fa-spa" }
        ],
        customQA: []
    };
    const saved = localStorage.getItem('agroBotConfig');
    if (saved) return { ...defaults, ...JSON.parse(saved) };
    return defaults;
}

// Apply admin settings to chatbot UI on load
function applyBotConfig() {
    const config = getBotAdminConfig();
    const fab = document.getElementById('chatbot-fab');
    const panel = document.getElementById('chatbot-panel');

    if (!fab || !panel) return;

    // Bot enabled/disabled
    if (!config.enabled) {
        fab.style.display = 'none';
        panel.style.display = 'none';
        // Also hide nav item
        const navBot = document.querySelector('a[href="#chatbot"]');
        if (navBot) navBot.style.display = 'none';
        return;
    } else {
        fab.style.display = '';
        panel.style.display = '';
        const navBot = document.querySelector('a[href="#chatbot"]');
        if (navBot) navBot.style.display = '';
    }

    // FAB visibility
    if (!config.fabVisible) {
        fab.style.display = 'none';
    }

    // Bot name & subtitle
    const headerName = panel.querySelector('.chatbot-header h3');
    const headerStatus = panel.querySelector('.chatbot-status');
    if (headerName) headerName.textContent = config.name;
    if (headerStatus) {
        headerStatus.innerHTML = `<span class="status-dot"></span>${config.subtitle}`;
    }

    // Match name in nav and hero
    const navBotSpan = document.querySelector('a[href="#chatbot"] span');
    if (navBotSpan) navBotSpan.textContent = config.name;

    const heroBtn = document.querySelector('.premium-hero .premium-btn-primary');
    if (heroBtn) heroBtn.innerHTML = `<i class="fas fa-robot"></i> Ask ${config.name}`;

    // Quick topics
    const topicsContainer = document.getElementById('chatbot-topics');
    if (topicsContainer) {
        if (!config.showTopics) {
            topicsContainer.style.display = 'none';
        } else {
            topicsContainer.style.display = 'flex';
            topicsContainer.innerHTML = '';
            config.quickTopics.forEach(t => {
                const btn = document.createElement('button');
                btn.className = 'quick-topic';
                btn.innerHTML = `<i class="fas ${t.icon}"></i> ${t.label}`;
                btn.onclick = () => askQuickTopic(t.question);
                topicsContainer.appendChild(btn);
            });
        }
    }

    // Disclaimer
    const disclaimer = panel.querySelector('.chatbot-disclaimer');
    if (disclaimer) {
        if (!config.showDisclaimer) {
            disclaimer.style.display = 'none';
        } else {
            disclaimer.style.display = 'block';
            disclaimer.textContent = config.disclaimerText;
        }
    }
}

// Toggle chatbot panel
function toggleChatbot() {
    const config = getBotAdminConfig();
    if (!config.enabled) return;

    const panel = document.getElementById('chatbot-panel');
    const fab = document.getElementById('chatbot-fab');
    chatbotOpen = !chatbotOpen;
    if (chatbotOpen) {
        panel.classList.add('active');
        if (fab) fab.classList.add('hidden');
        if (document.getElementById('chatbot-messages').children.length === 0) {
            addBotMessage(config.welcomeMessage);
        }
        setTimeout(() => document.getElementById('chatbot-input').focus(), 400);
    } else {
        panel.classList.remove('active');
        if (fab && config.fabVisible) fab.classList.remove('hidden');
    }
}

// Send message
function sendChatMessage() {
    const input = document.getElementById('chatbot-input');
    const text = input.value.trim();
    if (!text) return;
    addUserMessage(text);
    input.value = '';

    // Track chat count
    const count = parseInt(localStorage.getItem('agroBotChatCount') || '0');
    localStorage.setItem('agroBotChatCount', (count + 1).toString());

    const config = getBotAdminConfig();
    const delay = config.typingDelay || 1000;

    showTyping();
    setTimeout(() => { removeTyping(); addBotMessage(generateResponse(text)); }, delay + Math.random() * 500);
}

function askQuickTopic(q) { document.getElementById('chatbot-input').value = q; sendChatMessage(); }

function addUserMessage(text) {
    const el = document.createElement('div');
    el.className = 'chat-bubble user';
    el.innerHTML = `${text} <div style="font-size:0.75rem; text-align:right; opacity:0.7; margin-top:4px;">${getTime()}</div>`;
    document.getElementById('chatbot-messages').appendChild(el);
    scrollChat();
}

function addBotMessage(html) {
    const el = document.createElement('div');
    el.className = 'chat-bubble ai';
    el.innerHTML = `${html} <div style="font-size:0.75rem; text-align:right; opacity:0.5; margin-top:4px;">${getTime()}</div>`;
    document.getElementById('chatbot-messages').appendChild(el);
    scrollChat();
}

function showTyping() {
    const el = document.createElement('div');
    el.id = 'typing-msg';
    el.innerHTML = `<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
    document.getElementById('chatbot-messages').appendChild(el);
    scrollChat();
}

function removeTyping() { const t = document.getElementById('typing-msg'); if (t) t.remove(); }
function scrollChat() { const c = document.getElementById('chatbot-messages'); c.scrollTop = c.scrollHeight; }
function getTime() { return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }

function clearChat() {
    document.getElementById('chatbot-messages').innerHTML = '';
    const config = getBotAdminConfig();
    addBotMessage("Chat cleared! 🌱 How can I help you with agriculture today?");
}

// ===== AGRICULTURE KNOWLEDGE BASE =====
// Data is now loaded from chatbot-data.js
const KB = window.chatbotKnowledgeBase || {};
const patterns = window.chatbotPatterns || [];
const categorisedCrops = window.categorizationData || {};

function generateResponse(input) {
    const q = input.toLowerCase().trim();
    const config = getBotAdminConfig();

    // Check admin custom Q&A FIRST (highest priority)
    if (config.customQA && config.customQA.length > 0) {
        for (const qa of config.customQA) {
            for (const keyword of qa.keywords) {
                if (q.includes(keyword)) {
                    return qa.response;
                }
            }
        }
    }

    // Greetings
    if (/^(hi|hello|hey|namaste|namaskar|good morning|good evening)/.test(q)) {
        return "Namaste! 🙏🌾 Welcome to " + config.name + ". I can help you with:<br><br>🌱 Crop guides (50+ crops)<br>🏔️ Soil & fertilizer advice<br>🐛 Pest & disease management<br>💧 Irrigation techniques<br>🌿 Organic farming<br>💰 Market & government schemes<br><br>What would you like to know?";
    }

    // Thanks
    if (/thank|dhanyavad|shukriya/.test(q)) {
        return "You're welcome! 🌾 Happy farming! Feel free to ask more questions anytime. 😊";
    }

    // Help
    if (/^(help|what can you|what do you)/.test(q)) {
        return "I can help with:<br><br>🌾 <strong>Crop Guides:</strong> Tomato, Rice, Wheat, Mango + 50 more<br>🏔️ <strong>Soil Health:</strong> Testing, improvement, pH management<br>🧪 <strong>Fertilizers:</strong> Organic & chemical recommendations<br>🐛 <strong>Pest Control:</strong> Natural & integrated pest management<br>💧 <strong>Irrigation:</strong> Drip, sprinkler, water-saving tips<br>🌿 <strong>Organic Farming:</strong> Transition, certification, practices<br>📅 <strong>Seasonal Crops:</strong> Summer, Rabi, Kharif crops<br>💰 <strong>Marketing:</strong> MSP, eNAM, value addition<br>🏛️ <strong>Government Schemes:</strong> PM-KISAN, subsidies, loans<br><br>Just type your question!";
    }

    // Weather
    if (/weather|climate|temperature|mausam/.test(q)) {
        return "🌤️ <strong>Weather & Farming Tips</strong><br><br>• Check your local weather at the top of the AgroLearn app!<br>• <strong>Hot (>35°C):</strong> Increase irrigation, use mulch, shade nets<br>• <strong>Cold (<10°C):</strong> Protect crops from frost, irrigate before cold nights<br>• <strong>Rainy:</strong> Ensure field drainage, watch for fungal diseases<br>• <strong>Dry spells:</strong> Prioritize critical crop stages for irrigation<br><br>📱 Use IMD (India Meteorological Dept) forecasts for planning sowing dates.";
    }

    // Weed
    if (/weed|kharpatwar|grass|unwanted plant/.test(q)) {
        return "🌿 <strong>Weed Management</strong><br><br>• <strong>Manual:</strong> Hand weeding at 20-25 DAS & 40-45 DAS<br>• <strong>Mulching:</strong> Plastic or straw mulch suppresses weeds<br>• <strong>Herbicides:</strong> Pre-emergence (Pendimethalin) or post-emergence (2,4-D for broadleaf)<br>• <strong>Intercropping:</strong> Dense canopy crops shade out weeds<br>• <strong>Cover Crops:</strong> Suppress weeds between main crops<br>• <strong>Mechanical:</strong> Power weeder saves 60% labor vs manual<br><br>⚠️ Always use herbicides at recommended dose!";
    }

    // Greenhouse
    if (/greenhouse|polyhouse|protected cultivation|shade net/.test(q)) {
        return "🏠 <strong>Protected Cultivation</strong><br><br>• <strong>Types:</strong> Naturally ventilated polyhouse, shade net, climate-controlled<br>• <strong>Best crops:</strong> Capsicum, tomato, cucumber, roses, gerbera<br>• <strong>Cost:</strong> NVP ₹800-1200/sq.m, Hi-tech ₹2500-4000/sq.m<br>• <strong>Subsidy:</strong> NHM provides 50% subsidy<br>• <strong>Returns:</strong> 2-5x higher than open field<br>• <strong>Advantage:</strong> Year-round production<br><br>💡 Start with a small 500-1000 sq.m pilot.";
    }

    // Mushroom
    if (/mushroom|kumb|oyster mushroom/.test(q)) {
        return "🍄 <strong>Mushroom Farming</strong><br><br>• <strong>Types:</strong> Button, Oyster, Shiitake, Milky<br>• <strong>Substrate:</strong> Paddy straw (Oyster), compost (Button)<br>• <strong>Temperature:</strong> Button 14-18°C, Oyster 20-30°C<br>• <strong>Investment:</strong> ₹50,000-2,00,000 for small unit<br>• <strong>Cycle:</strong> First harvest in 15-20 days (Oyster)<br>• <strong>Profit:</strong> ₹500-700/kg retail<br><br>🏠 Can be done in a spare room! Low space, high returns!";
    }

    // Beekeeping
    if (/bee|honey|madhumakhi|beekeeping|apiculture/.test(q)) {
        return "🐝 <strong>Beekeeping</strong><br><br>• <strong>Species:</strong> Apis mellifera most popular<br>• <strong>Investment:</strong> ₹5,000-8,000 per colony<br>• <strong>Yield:</strong> 20-40 kg honey/colony/year<br>• <strong>Price:</strong> ₹200-500/kg<br>• <strong>Benefits:</strong> Honey + 15-30% crop yield from pollination<br>• <strong>Placement:</strong> Near mustard, sunflower, citrus orchards<br><br>🌻 Beekeeping + farming = double income!";
    }

    // Dairy
    if (/dairy|cow|buffalo|cattle|milk|livestock|pashu|gaay|bhains/.test(q)) {
        return "🐄 <strong>Dairy Farming</strong><br><br>• <strong>Breeds:</strong> HF, Jersey (high yield), Sahiwal, Gir (desi, A2 milk)<br>• <strong>Feed:</strong> Green fodder 25-30 kg + dry 5-10 kg + concentrate 3-5 kg/day<br>• <strong>Milk yield:</strong> HF 15-25 L/day, Desi 5-10 L/day<br>• <strong>Fodder crops:</strong> Napier grass, Berseem, Lucerne<br>• <strong>Income:</strong> ₹40-60/litre for A2 milk<br><br>🐮 Integrated farming (crop + dairy) is the most sustainable model!";
    }

    // Match knowledge base patterns
    for (const p of patterns) {
        for (const key of p.keys) {
            if (q.includes(key)) {
                return KB[p.topic];
            }
        }
    }

    let matchedCrop = null;
    let matchedCategory = null;

    // Search through categories
    for (const [catName, data] of Object.entries(categorisedCrops)) {
        for (const cn of data.crops) {
            if (q.includes(cn)) {
                matchedCrop = cn;
                matchedCategory = data;
                break;
            }
        }
        if (matchedCrop) break;
    }

    if (matchedCrop) {
        const titleCaseCrop = matchedCrop.charAt(0).toUpperCase() + matchedCrop.slice(1);
        
        // Extract specific diseases or issues from input
        let specificContext = "";
        if (q.includes("disease") || q.includes("pest") || q.includes("bug")) {
            specificContext = `<br><br><strong>⚠️ Pest Management for ${titleCaseCrop}:</strong> Act early. Use sticky traps and biological agents like Neem Oil or Beauveria bassiana before turning to chemical pesticides.`;
        } else if (q.includes("fertilizer") || q.includes("grow") || q.includes("yield")) {
            specificContext = `<br><br><strong>🧪 Yield Tips for ${titleCaseCrop}:</strong> Regularly test your soil to maintain the correct pH. Apply Farm Yard Manure (FYM) as basal dressing, and top-dress according to the crop's specific NPK needs.`;
        } else if (q.includes("water") || q.includes("irrigation") || q.includes("dry")) {
            specificContext = `<br><br><strong>💧 Water Advice:</strong> Avoid overhead watering if possible to prevent fungal diseases on leaves. Drip irrigation ensures deep root delivery.`;
        }

        return `${matchedCategory.emoji} <strong>Expert Guide for ${titleCaseCrop}</strong><br><br>` + 
               `${matchedCategory.advice}` + 
               `${specificContext}<br><br>` + 
               `<em>Do you want localized market prices or specific disease alerts for this crop?</em>`;
    }

    // Fallback
    return "🤔 I'm not sure about that specific topic. Here are things I can help with:<br><br>🌾 <strong>Crop names:</strong> Tomato, Rice, Wheat, Mango, Cotton, etc.<br>🏔️ <strong>Soil & Fertilizers:</strong> \"How to improve soil fertility?\"<br>🐛 <strong>Pest Control:</strong> \"How to manage pests naturally?\"<br>💧 <strong>Irrigation:</strong> \"What are drip irrigation benefits?\"<br>🌿 <strong>Organic:</strong> \"How to start organic farming?\"<br>📅 <strong>Seasons:</strong> \"Best summer/winter/kharif crops?\"<br>🏛️ <strong>Schemes:</strong> \"Government schemes for farmers\"<br>🍄 <strong>Other:</strong> Mushroom, beekeeping, dairy, hydroponics<br><br>Try asking one of these! 😊";
}

// Initialize: apply admin config when page loads
document.addEventListener('DOMContentLoaded', () => {
    applyBotConfig();
});
