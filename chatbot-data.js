// chatbot-data.js - Knowledge base and patterns for AgroBot
const chatbotKnowledgeBase = {
    tomato: "🍅 <strong>Tomato Farming Guide</strong><br><br>• <strong>Season:</strong> Rabi & Kharif (Oct-Feb best)<br>• <strong>Soil:</strong> Well-drained sandy loam, pH 6.0-7.0<br>• <strong>Spacing:</strong> 60×45 cm<br>• <strong>Water:</strong> Regular drip irrigation, avoid waterlogging<br>• <strong>Fertilizer:</strong> NPK 120:60:60 kg/ha + FYM 25t/ha<br>• <strong>Pests:</strong> Fruit borer, whitefly, leaf curl virus<br>• <strong>Harvest:</strong> 65-85 days after transplanting<br>• <strong>Yield:</strong> 25-40 tonnes/hectare<br>• <strong>Tip:</strong> Stake plants for better airflow and fruit quality.",
    potato: "🥔 <strong>Potato Farming Guide</strong><br><br>• <strong>Season:</strong> Rabi (Oct-Dec planting)<br>• <strong>Soil:</strong> Sandy loam, well-drained, pH 5.5-6.5<br>• <strong>Seed rate:</strong> 25-30 quintals/ha<br>• <strong>Spacing:</strong> 60×20 cm<br>• <strong>Fertilizer:</strong> NPK 180:80:100 kg/ha<br>• <strong>Irrigation:</strong> 8-12 irrigations needed<br>• <strong>Pests:</strong> Late blight, aphids, tuber moth<br>• <strong>Harvest:</strong> 90-120 days<br>• <strong>Yield:</strong> 25-35 tonnes/ha<br>• <strong>Tip:</strong> Earth up ridges at 30 & 45 days for better tuber development.",
    rice: "🌾 <strong>Rice (Paddy) Farming Guide</strong><br><br>• <strong>Season:</strong> Kharif (June-July sowing)<br>• <strong>Soil:</strong> Clay loam, waterlogged conditions, pH 5.5-6.5<br>• <strong>Varieties:</strong> Basmati, Sona Masuri, IR-64, Swarna<br>• <strong>Seed rate:</strong> 20-25 kg/ha (transplanting)<br>• <strong>Water:</strong> Standing water 5cm during tillering<br>• <strong>Fertilizer:</strong> NPK 120:60:60 kg/ha<br>• <strong>Pests:</strong> Stem borer, BPH, blast disease<br>• <strong>Harvest:</strong> 120-150 days<br>• <strong>Yield:</strong> 4-8 tonnes/ha<br>• <strong>Tip:</strong> SRI method can boost yield by 30-50% with less water.",
    // ... and so on ...
    hydroponics: "🏗️ <strong>Hydroponics & Soilless Farming</strong><br><br>Growing without soil using nutrient-rich water:<br><br>• <strong>NFT (Nutrient Film):</strong> Thin film of nutrients, great for leafy greens<br>• <strong>Deep Water Culture:</strong> Roots submerged, fast growth<br>• <strong>Grow Bags:</strong> Cocopeat + perlite media, for tomato/capsicum<br><br><strong>Best crops:</strong> Lettuce, spinach, herbs, strawberry, tomato, capsicum<br><strong>Setup cost:</strong> ₹500-1500/sq.m depending on system<br><strong>Advantages:</strong> 90% less water, no weeding, year-round production<br><strong>ROI:</strong> 2-3 years typically for commercial setups"
};

const chatbotPatterns = [
    { keys: ["tomato", "tamatar"], topic: "tomato" },
    { keys: ["potato", "aloo"], topic: "potato" },
    { keys: ["rice", "paddy", "chawal", "dhan"], topic: "rice" },
    { keys: ["wheat", "gehu", "gehun"], topic: "wheat" },
    { keys: ["mango", "aam"], topic: "mango" },
    { keys: ["onion", "pyaz", "pyaj"], topic: "onion" },
    { keys: ["sugarcane", "ganna"], topic: "sugarcane" },
    { keys: ["cotton", "kapas"], topic: "cotton" },
    { keys: ["banana", "kela"], topic: "banana" },
    { keys: ["maize", "corn", "makka", "makki"], topic: "maize" },
    { keys: ["soil", "mitti", "soil health", "soil fertility"], topic: "soil_health" },
    { keys: ["organic fertilizer", "jaivik khad", "compost", "vermicompost", "fym", "farmyard", "panchagavya", "jeevamrutha"], topic: "organic_fertilizer" },
    { keys: ["pest", "keet", "insect", "bug", "pest control", "pest management", "keetanashak"], topic: "pest_control" },
    { keys: ["irrigation", "sinchai", "drip", "sprinkler", "water supply"], topic: "irrigation" },
    { keys: ["organic farming", "jaivik kheti", "natural farming", "zero budget"], topic: "organic_farming" },
    { keys: ["summer crop", "summer", "grishma", "garmi"], topic: "summer_crops" },
    { keys: ["winter crop", "rabi", "winter", "sardi"], topic: "winter_crops" },
    { keys: ["kharif", "monsoon", "rainy", "barsat", "sawan"], topic: "kharif_crops" },
    { keys: ["fertilizer", "khad", "urea", "dap", "npk", "nutrient"], topic: "fertilizer_general" },
    { keys: ["crop rotation", "fasal chakra", "rotation"], topic: "crop_rotation" },
    { keys: ["seed treatment", "beej upchar", "seed"], topic: "seed_treatment" },
    { keys: ["water management", "jal prabandhan", "water save", "water conservation"], topic: "water_management" },
    { keys: ["disease", "rog", "blight", "wilt", "rust", "mildew", "fungus", "fungal"], topic: "disease_management" },
    { keys: ["market", "sell", "price", "mandi", "bazar", "enam", "msp"], topic: "market_tips" },
    { keys: ["government", "scheme", "subsidy", "yojana", "pm kisan", "pmfby", "kcc", "loan"], topic: "government_schemes" },
    { keys: ["hydroponic", "soilless", "indoor farm"], topic: "hydroponics" }
];

const categorizationData = {
    roots: {
        crops: ["carrot", "radish", "beetroot", "sweet potato", "garlic", "lahsun", "ginger", "adrak", "turmeric", "haldi"],
        emoji: "🥕",
        advice: "Root crops require deep, loose, and well-drained soil to develop properly. Heavy clay soil will cause stunted or deformed roots."
    },
    leafy: {
        crops: ["spinach", "cabbage", "cauliflower", "broccoli", "lettuce", "kale"],
        emoji: "🥬",
        advice: "Leafy greens require steady moisture and cool conditions to prevent bolting (going to seed early)."
    },
    fruiting_veg: {
        crops: ["eggplant", "brinjal", "okra", "bhindi", "chili", "capsicum", "cucumber", "pumpkin", "bitter gourd", "bottle gourd", "drumstick", "moringa"],
        emoji: "🍆",
        advice: "Fruiting vegetables are heavy feeders and require plenty of sunlight (6-8 hours daily)."
    },
    fruits_orchards: {
        crops: ["papaya", "guava", "pomegranate", "watermelon", "pineapple", "orange", "lemon", "strawberry", "grapes", "coconut", "jackfruit", "apple"],
        emoji: "🍎",
        advice: "Fruit and orchard crops are long-term investments requiring careful canopy management."
    },
    cereals_millets: {
        crops: ["millet", "bajra", "sorghum", "jowar", "barley", "oats"],
        emoji: "🌾",
        advice: "Cereals and millets are highly resilient and generally require less water and inputs than other crops."
    },
    pulses_legumes: {
        crops: ["chickpea", "chana", "moong", "urad", "arhar", "soybean", "rajma", "pea"],
        emoji: "🌱",
        advice: "Pulses and legumes actively improve soil health by fixing atmospheric nitrogen into the soil."
    },
    commercial_oilseeds: {
        crops: ["coffee", "tea", "sunflower", "mustard", "sarson", "groundnut", "peanut", "cashew"],
        emoji: "🌻",
        advice: "Commercial and oilseed crops require specific regional climates and distinct management."
    }
};

window.chatbotKnowledgeBase = chatbotKnowledgeBase;
window.chatbotPatterns = chatbotPatterns;
window.categorizationData = categorizationData;
