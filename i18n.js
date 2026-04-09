// =====================================================
// KrishiAI - Internationalization (i18n) System
// Supports: English (en), Tamil (ta)
// =====================================================

const translations = {
    en: {
        // ---- Header & Weather ----
        "weather.loading": "Loading...",
        "weather.locating": "Locating...",
        "weather.offline": "Offline",
        "weather.unavailable": "Unavailable",
        "weather.permDenied": "Perm Denied",
        "weather.clearSky": "Clear Sky",
        "weather.partlyCloudy": "Partly Cloudy",
        "weather.foggy": "Foggy",
        "weather.rainy": "Rainy",
        "weather.snowy": "Snowy",
        "weather.thunderstorm": "Thunderstorm",

        // ---- Flash News ----
        "flash.updates": "Updates",
        "flash.welcome": "Welcome to AgroLearn!",

        // ---- Home View ----
        "home.greeting": "Good Morning {name} 🌱",
        "home.heroTitle": "AI farming insights for Thanjavur farmers today",
        "home.heroSubtext": "Get personalized advice, scan crops, and stay ahead of the weather.",
        "home.chipPaddy": "Recommended: Paddy",
        "home.chipRain": "Rain in 3 Days",
        "home.chipPest": "Pest Alert Nearby",
        "home.askAI": "Ask KrishiAI",
        "home.weather": "Weather",
        "home.weatherSub": "Humidity 65% • Wind 12km/h",
        "home.alerts": "Alerts",
        "home.alertValue": "2 Pests",
        "home.alertSub": "Fall Armyworm detected nearby",
        "home.popularCrops": "Popular Crops",

        // ---- Category Filters ----
        "filter.all": "All",
        "filter.vegetables": "Vegetables",
        "filter.fruits": "Fruits",
        "filter.grains": "Grains",
        "filter.pulses": "Pulses",
        "filter.commercial": "Commercial",

        // ---- Explore View ----
        "explore.title": "Explore AgroLearn",
        "explore.subtitle": "Discover tools, techniques & community for modern farming",

        // Section: Community & Marketing
        "explore.community": "Community & Marketing",
        "explore.communitySub": "Connect, share & grow together",
        "explore.farmerCommunity": "Farmer Community",
        "explore.farmerCommunityDesc": "Inter-communication forum for farmer community discussions & networking",
        "explore.directMarketing": "Direct Marketing",
        "explore.directMarketingDesc": "Farmer-to-customer direct selling platform without middlemen",
        "explore.shareExperience": "Share Experience",
        "explore.shareExperienceDesc": "Farmers can share their field experience & success stories with others",
        "explore.badgeCommunity": "Community",
        "explore.badgeMarketing": "Marketing",
        "explore.badgeSocial": "Social",

        // Section: Crop Management
        "explore.cropMgmt": "Crop Management",
        "explore.cropMgmtSub": "Seeding to harvesting excellence",
        "explore.seedToHarvest": "Seed to Post-Harvest",
        "explore.seedToHarvestDesc": "Complete techniques from seeding to post-harvesting for different crops",
        "explore.fieldMapping": "Field Mapping",
        "explore.fieldMappingDesc": "Crop specification mapping for optimized planting & field planning",
        "explore.fieldPrep": "Field Preparation",
        "explore.fieldPrepDesc": "Crop-specific field preparation techniques & soil readiness guide",
        "explore.cropRotation": "Crop Rotation Systems",
        "explore.cropRotationDesc": "Crop rotation, intercropping & multi-cropping farming systems",
        "explore.highProfit": "High Profit Farming",
        "explore.highProfitDesc": "Maximize profits through interlinked farming systems & strategies",
        "explore.badgeEssential": "Essential",
        "explore.badgePlanning": "Planning",
        "explore.badgePreparation": "Preparation",
        "explore.badgeSystems": "Systems",
        "explore.badgeProfit": "Profit",

        // Section: Technology & AI
        "explore.techAI": "Technology & AI",
        "explore.techAISub": "Smart farming for the future",
        "explore.agriDrones": "Agri Drones",
        "explore.agriDronesSub": "Aerial Monitoring",
        "explore.iotSensors": "IoT Sensors",
        "explore.iotSensorsSub": "Smart Monitoring",
        "explore.gpsTractors": "GPS Tractors",
        "explore.gpsTractorsSub": "Precision Farming",
        "explore.solarPumps": "Solar Pumps",
        "explore.solarPumpsSub": "Green Energy",
        "explore.autoIrrigation": "Auto Irrigation",
        "explore.autoIrrigationSub": "Water Management",
        "explore.agriTechCourses": "Agri-Tech Courses",
        "explore.agriTechCoursesDesc": "Learn agriculture with modern technology — courses & certifications",
        "explore.integratedFarming": "Integrated Farming",
        "explore.integratedFarmingDesc": "Modern & integrated farming system techniques for higher productivity",
        "explore.modernFarming": "Modern Farming",
        "explore.modernFarmingDesc": "Latest farming methods & available technology for smart agriculture",
        "explore.aiDoubt": "AI Doubt Clearing",
        "explore.aiDoubtDesc": "Ask AgroBot AI for instant answers to all your farming doubts & queries",
        "explore.badgeEducation": "Education",
        "explore.badgeModern": "Modern",
        "explore.badgeInnovation": "Innovation",
        "explore.badgeAIPowered": "AI Powered",
        "explore.polyhouse": "Polyhouse & Greenhouse",
        "explore.polyhouseSub": "Climate Control • Protected Cultivation",
        "explore.soilTesting": "Soil Testing Kits",
        "explore.soilTestingSub": "Real-time Analysis • Nutrient Mapping",
        "explore.combineHarvesters": "Combine Harvesters",
        "explore.combineHarvestersSub": "Mechanization • Harvest Efficiency",
        "explore.coldStorage": "Cold Storage & Pack Houses",
        "explore.coldStorageSub": "Post-Harvest • Storage Technology",
        "explore.aiML": "AI & Machine Learning",
        "explore.aiMLSub": "Smart Analytics • Crop Prediction",

        // Section: Pest & Disease
        "explore.pestDisease": "Pest & Disease Management",
        "explore.pestDiseaseSub": "Identify, prevent & cure crop diseases",
        "explore.pestMgmt": "Pest Management",
        "explore.pestMgmtDesc": "Comprehensive pest & disease management strategies for all crops",
        "explore.pestScanner": "Pest & Disease Scanner",
        "explore.pestScannerDesc": "AI-powered scanning system to identify pests & diseases from photos",
        "explore.bioControl": "Bio-Control",
        "explore.bioControlDesc": "Natural biological pest control methods for eco-friendly farming",
        "explore.badgeProtection": "Protection",
        "explore.badgeAIScan": "AI Scan",
        "explore.badgeOrganic": "Organic",

        // Section: Soil & Water
        "explore.soilWater": "Soil & Water Management",
        "explore.soilWaterSub": "Optimize soil health & water usage",
        "explore.soilId": "Soil Identification",
        "explore.soilIdDesc": "Test & identify your soil type with weather indication analysis",
        "explore.waterIrrigation": "Water & Irrigation",
        "explore.waterIrrigationDesc": "Irrigation methods based on crops & water availability management",
        "explore.wasteMgmt": "Waste Management",
        "explore.wasteMgmtDesc": "Farm waste management & eco-friendly disposal methods",
        "explore.wasteToEnergy": "Waste to Energy",
        "explore.wasteToEnergyDesc": "Convert farm waste into energy & valuable by-products",
        "explore.badgeAnalysis": "Analysis",
        "explore.badgeWater": "Water",
        "explore.badgeEco": "Eco",
        "explore.badgeEnergy": "Energy",

        // Section: Traditional & Allied
        "explore.traditionalAllied": "Traditional & Allied Farming",
        "explore.traditionalAlliedSub": "Diversified farming for maximum income",
        "explore.traditionalFarming": "Traditional Farming",
        "explore.traditionalFarmingDesc": "Indigenous & traditional farming systems — wisdom of ancient methods",
        "explore.alliedFarming": "Allied Farming",
        "explore.alliedFarmingDesc": "Mushroom, sericulture, dairy, goat, poultry, duck, rabbit, fish & pig farming",
        "explore.agroforestry": "Agroforestry",
        "explore.agroforestryDesc": "Trees + crops together — sustainable ecosystem approach",
        "explore.badgeHeritage": "Heritage",
        "explore.badgeDiversified": "Diversified",
        "explore.badgeEcosystem": "Ecosystem",
        "explore.alliedCategories": "Allied Farming Categories",
        "explore.mushroom": "Mushroom",
        "explore.mushroomSub": "Cultivation",
        "explore.dairy": "Dairy",
        "explore.dairySub": "Milk Production",
        "explore.poultry": "Poultry",
        "explore.poultrySub": "Chicken & Eggs",
        "explore.fishFarming": "Fish Farming",
        "explore.fishFarmingSub": "Aquaculture",
        "explore.goatFarming": "Goat Farming",
        "explore.goatFarmingSub": "Livestock",
        "explore.sericulture": "Sericulture",
        "explore.sericultureSub": "Silk Production",

        // Section: Market & Resources
        "explore.marketResources": "Market & Resources",
        "explore.marketResourcesSub": "Seeds, prices & market intelligence",
        "explore.nearbySeeds": "Nearby Seeds & Plants",
        "explore.nearbySeedsDesc": "Find available seed & plant varieties in your nearby market",
        "explore.marketPrice": "Today's Market Price",
        "explore.marketPriceDesc": "Live daily market price for your products — powered by real-time data",
        "explore.badgeLocation": "Location",
        "explore.badgeLive": "Live",

        // Section: Agroecology Practices
        "explore.agroecology": "Agroecology Practices",
        "explore.agroecologySub": "Sustainable farming techniques",
        "explore.cropRotationPractice": "Crop Rotation",
        "explore.cropRotationPracticeSub": "Soil Health • Essential",
        "explore.intercropping": "Intercropping",
        "explore.intercroppingSub": "Efficiency • Intermediate",
        "explore.agroforestryPractice": "Agroforestry",
        "explore.agroforestryPracticeSub": "Ecosystem • Advanced",
        "explore.bioControlPractice": "Bio-Control",
        "explore.bioControlPracticeSub": "Pest Management • Basic",

        // ---- Detail View ----
        "detail.guide": "Guide",
        "detail.qa": "Q&A",
        "detail.reviews": "Reviews",
        "detail.planting": "Best Planting Time",
        "detail.plantingSub": "Seasonal Guide & Soil Prep",
        "detail.fertilizers": "Organic Fertilizers",
        "detail.fertilizersSub": "Manure, Compost & NPK",
        "detail.farmingProcess": "Farming Process",
        "detail.farmingProcessSub": "Irrigation & Weeding",
        "detail.harvesting": "Harvesting & Storage",
        "detail.harvestingSub": "Yield Maximization",
        "detail.askQuestion": "Ask a question about this crop...",
        "detail.postQuestion": "Post Question",
        "detail.writeReview": "Write a Review",
        "detail.shareExperience": "Share your farming experience...",
        "detail.submitReview": "Submit Review",

        // ---- Chatbot ----
        "chatbot.title": "AgroBot AI",
        "chatbot.status": "Online • Agriculture Expert",
        "chatbot.summerCrops": "Summer Crops",
        "chatbot.soilHealth": "Soil Health",
        "chatbot.organicFertilizers": "Organic Fertilizers",
        "chatbot.pestControl": "Pest Control",
        "chatbot.irrigation": "Irrigation",
        "chatbot.organicFarming": "Organic Farming",
        "chatbot.inputPlaceholder": "Ask anything about farming...",
        "chatbot.disclaimer": "AgroBot provides general farming guidance. Consult local experts for specific advice.",

        // ---- Scanner ----
        "scanner.title": "AI Plant Scanner",
        "scanner.pointCamera": "Point camera at plant leaf or crop",
        "scanner.uploadText": "Upload from gallery or take a live photo",
        "scanner.scanComplete": "Scan Complete",
        "scanner.scanAnother": "Scan Another Plant",

        // ---- Bottom Nav ----
        "nav.home": "Home",
        "nav.explore": "Explore",
        "nav.scan": "Scan",
        "nav.agrobot": "AgroBot",
        "nav.profile": "Profile",

        // ---- Profile ----
        "profile.crops": "Crops",
        "profile.courses": "Courses",
        "profile.rank": "Rank",
        "profile.myCourses": "My Courses",
        "profile.noCourses": "No courses started yet.",
        "profile.settings": "Settings",
        "profile.appSettings": "App Settings",
        "profile.logout": "Log Out",

        // ---- Market View ----
        "market.title": "Today's Mandi Prices",
        "market.subtitle": "Live wholesale prices in Tamil Nadu (Uzhavan App Data)",
        "market.filterAll": "All",
        "market.filterVeg": "Vegetables",
        "market.filterFruits": "Fruits",

        // ---- Profile Mega Menu ----
        "mega.myFarming": "My Farming",
        "mega.profile": "Profile",
        "mega.myFields": "My Fields",
        "mega.savedCrops": "Saved Crops",
        "mega.community": "Community",
        "mega.marketplace": "Marketplace Listings",
        "mega.communityPosts": "Community Posts",
        "mega.learningCourses": "Learning Courses",
        "mega.settings": "Settings",
        "mega.notifications": "Notifications",
        "mega.logout": "Logout",

        // ---- Crop Card ----
        "crop.modules": "Modules",
    },

    ta: {
        // ---- Header & Weather ----
        "weather.loading": "ஏற்றுகிறது...",
        "weather.locating": "இடம் கண்டறிகிறது...",
        "weather.offline": "ஆஃப்லைன்",
        "weather.unavailable": "கிடைக்கவில்லை",
        "weather.permDenied": "அனுமதி மறுக்கப்பட்டது",
        "weather.clearSky": "தெளிவான வானம்",
        "weather.partlyCloudy": "ஓரளவு மேகமூட்டம்",
        "weather.foggy": "மூடுபனி",
        "weather.rainy": "மழை",
        "weather.snowy": "பனிப்பொழிவு",
        "weather.thunderstorm": "இடியுடன் கூடிய மழை",

        // ---- Flash News ----
        "flash.updates": "செய்திகள்",
        "flash.welcome": "அக்ரோலெர்னுக்கு வரவேற்கிறோம்!",

        // ---- Home View ----
        "home.greeting": "காலை வணக்கம் {name} 🌱",
        "home.heroTitle": "தஞ்சாவூர் விவசாயிகளுக்கான AI விவசாய நுண்ணறிவு",
        "home.heroSubtext": "தனிப்பயனாக்கப்பட்ட ஆலோசனை, பயிர் ஸ்கேன், வானிலை முன்னறிவிப்பு பெறுங்கள்.",
        "home.chipPaddy": "பரிந்துரை: நெல்",
        "home.chipRain": "3 நாளில் மழை",
        "home.chipPest": "அருகில் பூச்சி எச்சரிக்கை",
        "home.askAI": "KrishiAI கேளுங்கள்",
        "home.weather": "வானிலை",
        "home.weatherSub": "ஈரப்பதம் 65% • காற்று 12km/h",
        "home.alerts": "எச்சரிக்கைகள்",
        "home.alertValue": "2 பூச்சிகள்",
        "home.alertSub": "அருகில் படைப்புழு கண்டறியப்பட்டது",
        "home.popularCrops": "பிரபலமான பயிர்கள்",

        // ---- Category Filters ----
        "filter.all": "அனைத்தும்",
        "filter.vegetables": "காய்கறிகள்",
        "filter.fruits": "பழங்கள்",
        "filter.grains": "தானியங்கள்",
        "filter.pulses": "பருப்பு வகைகள்",
        "filter.commercial": "வணிகப் பயிர்கள்",

        // ---- Explore View ----
        "explore.title": "அக்ரோலெர்ன் ஆராயுங்கள்",
        "explore.subtitle": "நவீன விவசாயத்திற்கான கருவிகள், நுட்பங்கள் & சமூகத்தை கண்டறியுங்கள்",

        // Section: Community & Marketing
        "explore.community": "சமூகம் & சந்தைப்படுத்துதல்",
        "explore.communitySub": "இணையுங்கள், பகிருங்கள் & வளருங்கள்",
        "explore.farmerCommunity": "விவசாயிகள் சமூகம்",
        "explore.farmerCommunityDesc": "விவசாயிகள் சமூக விவாதங்கள் & நெட்வொர்க்கிங் மன்றம்",
        "explore.directMarketing": "நேரடி சந்தைப்படுத்துதல்",
        "explore.directMarketingDesc": "இடைத்தரகர்கள் இல்லாமல் நேரடி விற்பனை தளம்",
        "explore.shareExperience": "அனுபவம் பகிர்தல்",
        "explore.shareExperienceDesc": "விவசாயிகள் தங்கள் நிலப் புலம் அனுபவங்களை பகிரலாம்",
        "explore.badgeCommunity": "சமூகம்",
        "explore.badgeMarketing": "சந்தை",
        "explore.badgeSocial": "சமூகம்",

        // Section: Crop Management
        "explore.cropMgmt": "பயிர் மேலாண்மை",
        "explore.cropMgmtSub": "விதைப்பு முதல் அறுவடை வரை",
        "explore.seedToHarvest": "விதை முதல் அறுவடை வரை",
        "explore.seedToHarvestDesc": "விதைப்பு முதல் அறுவடைக்குப் பின் நுட்பங்கள்",
        "explore.fieldMapping": "வயல் வரைபடம்",
        "explore.fieldMappingDesc": "சிறந்த நடவு & வயல் திட்டமிடல் வரைபடம்",
        "explore.fieldPrep": "வயல் தயாரிப்பு",
        "explore.fieldPrepDesc": "பயிர் சார்ந்த நிலத் தயாரிப்பு & மண் தயார்நிலை வழிகாட்டி",
        "explore.cropRotation": "பயிர் சுழற்சி அமைப்புகள்",
        "explore.cropRotationDesc": "பயிர் சுழற்சி, ஊடுபயிர் & பல பயிர் முறைகள்",
        "explore.highProfit": "அதிக லாப விவசாயம்",
        "explore.highProfitDesc": "ஒருங்கிணைந்த முறைகள் மூலம் லாபத்தை அதிகரிக்கவும்",
        "explore.badgeEssential": "அத்தியாவசியம்",
        "explore.badgePlanning": "திட்டமிடல்",
        "explore.badgePreparation": "தயாரிப்பு",
        "explore.badgeSystems": "அமைப்புகள்",
        "explore.badgeProfit": "லாபம்",

        // Section: Technology & AI
        "explore.techAI": "தொழில்நுட்பம் & AI",
        "explore.techAISub": "எதிர்காலத்திற்கான ஸ்மார்ட் விவசாயம்",
        "explore.agriDrones": "விவசாய ட்ரோன்கள்",
        "explore.agriDronesSub": "வான்வழி கண்காணிப்பு",
        "explore.iotSensors": "IoT சென்சார்கள்",
        "explore.iotSensorsSub": "ஸ்மார்ட் கண்காணிப்பு",
        "explore.gpsTractors": "GPS டிராக்டர்கள்",
        "explore.gpsTractorsSub": "துல்லிய விவசாயம்",
        "explore.solarPumps": "சோலார் பம்புகள்",
        "explore.solarPumpsSub": "பசுமை ஆற்றல்",
        "explore.autoIrrigation": "தானியங்கி நீர்ப்பாசனம்",
        "explore.autoIrrigationSub": "நீர் மேலாண்மை",
        "explore.agriTechCourses": "விவசாய தொழில்நுட்ப படிப்புகள்",
        "explore.agriTechCoursesDesc": "நவீன தொழில்நுட்பத்துடன் விவசாயம் கற்றுக்கொள்ளுங்கள்",
        "explore.integratedFarming": "ஒருங்கிணைந்த விவசாயம்",
        "explore.integratedFarmingDesc": "உயர் உற்பத்தித்திறனுக்கான நவீன ஒருங்கிணைந்த விவசாய நுட்பங்கள்",
        "explore.modernFarming": "நவீன விவசாயம்",
        "explore.modernFarmingDesc": "ஸ்மார்ட் விவசாயத்திற்கான சமீபத்திய முறைகள் & தொழில்நுட்பம்",
        "explore.aiDoubt": "AI சந்தேகம் தீர்த்தல்",
        "explore.aiDoubtDesc": "உங்கள் விவசாய சந்தேகங்களுக்கு AI உடனடி பதில்கள்",
        "explore.badgeEducation": "கல்வி",
        "explore.badgeModern": "நவீனம்",
        "explore.badgeInnovation": "புதுமை",
        "explore.badgeAIPowered": "AI இயக்கம்",
        "explore.polyhouse": "பாலிஹவுஸ் & கிரீன்ஹவுஸ்",
        "explore.polyhouseSub": "காலநிலை கட்டுப்பாடு • பாதுகாப்பான சாகுபடி",
        "explore.soilTesting": "மண் பரிசோதனை கருவிகள்",
        "explore.soilTestingSub": "நிகழ்நேர பகுப்பாய்வு • ஊட்டச்சத்து வரைபடம்",
        "explore.combineHarvesters": "கம்பைன் ஹார்வெஸ்டர்கள்",
        "explore.combineHarvestersSub": "இயந்திரமயமாக்கல் • அறுவடை திறன்",
        "explore.coldStorage": "குளிர் சேமிப்பு & பேக் ஹவுஸ்",
        "explore.coldStorageSub": "அறுவடைக்குப் பின் • சேமிப்பு தொழில்நுட்பம்",
        "explore.aiML": "AI & இயந்திர கற்றல்",
        "explore.aiMLSub": "ஸ்மார்ட் பகுப்பாய்வு • பயிர் கணிப்பு",

        // Section: Pest & Disease
        "explore.pestDisease": "பூச்சி & நோய் மேலாண்மை",
        "explore.pestDiseaseSub": "பயிர் நோய்களை கண்டறிந்து, தடுத்து, குணப்படுத்துங்கள்",
        "explore.pestMgmt": "பூச்சி மேலாண்மை",
        "explore.pestMgmtDesc": "அனைத்து பயிர்களுக்கும் விரிவான பூச்சி & நோய் மேலாண்மை",
        "explore.pestScanner": "பூச்சி & நோய் ஸ்கேனர்",
        "explore.pestScannerDesc": "புகைப்படங்களிலிருந்து பூச்சிகளை கண்டறிய AI ஸ்கேனிங்",
        "explore.bioControl": "உயிரி கட்டுப்பாடு",
        "explore.bioControlDesc": "சுற்றுச்சூழல் நட்பு இயற்கை உயிரியல் பூச்சி கட்டுப்பாட்டு முறைகள்",
        "explore.badgeProtection": "பாதுகாப்பு",
        "explore.badgeAIScan": "AI ஸ்கேன்",
        "explore.badgeOrganic": "இயற்கை",

        // Section: Soil & Water
        "explore.soilWater": "மண் & நீர் மேலாண்மை",
        "explore.soilWaterSub": "மண் ஆரோக்கியம் & நீர் பயன்பாட்டை மேம்படுத்துங்கள்",
        "explore.soilId": "மண் அடையாளம்",
        "explore.soilIdDesc": "வானிலை சூசனை பகுப்பாய்வுடன் உங்கள் மண் வகையை கண்டறியுங்கள்",
        "explore.waterIrrigation": "நீர் & நீர்ப்பாசனம்",
        "explore.waterIrrigationDesc": "பயிர்கள் & நீர் கிடைக்கும் தன்மை அடிப்படையில் நீர்ப்பாசன முறைகள்",
        "explore.wasteMgmt": "கழிவு மேலாண்மை",
        "explore.wasteMgmtDesc": "பண்ணை கழிவு & சுற்றுச்சூழல் நட்பு அகற்றல் முறைகள்",
        "explore.wasteToEnergy": "கழிவிலிருந்து ஆற்றல்",
        "explore.wasteToEnergyDesc": "பண்ணை கழிவை ஆற்றல் & மதிப்புமிக்க துணைப் பொருட்களாக மாற்றுங்கள்",
        "explore.badgeAnalysis": "பகுப்பாய்வு",
        "explore.badgeWater": "நீர்",
        "explore.badgeEco": "சுற்றுச்சூழல்",
        "explore.badgeEnergy": "ஆற்றல்",

        // Section: Traditional & Allied
        "explore.traditionalAllied": "பாரம்பரிய & துணை விவசாயம்",
        "explore.traditionalAlliedSub": "அதிக வருமானத்திற்கான பல்வகை விவசாயம்",
        "explore.traditionalFarming": "பாரம்பரிய விவசாயம்",
        "explore.traditionalFarmingDesc": "பண்டைய முறைகளின் ஞானம் — பூர்வீக விவசாய அமைப்புகள்",
        "explore.alliedFarming": "துணை விவசாயம்",
        "explore.alliedFarmingDesc": "காளான், பட்டுப்புழு, பால்பண்ணை, ஆடு, கோழி, வாத்து, முயல், மீன் & பன்றி வளர்ப்பு",
        "explore.agroforestry": "வேளாண் காடுகள்",
        "explore.agroforestryDesc": "மரங்கள் + பயிர்கள் — நிலையான சுற்றுச்சூழல் அணுகுமுறை",
        "explore.badgeHeritage": "பாரம்பரியம்",
        "explore.badgeDiversified": "பல்வகை",
        "explore.badgeEcosystem": "சுற்றுச்சூழல்",
        "explore.alliedCategories": "துணை விவசாய வகைகள்",
        "explore.mushroom": "காளான்",
        "explore.mushroomSub": "சாகுபடி",
        "explore.dairy": "பால்பண்ணை",
        "explore.dairySub": "பால் உற்பத்தி",
        "explore.poultry": "கோழி வளர்ப்பு",
        "explore.poultrySub": "கோழி & முட்டை",
        "explore.fishFarming": "மீன் வளர்ப்பு",
        "explore.fishFarmingSub": "நீர் வளர்ப்பு",
        "explore.goatFarming": "ஆடு வளர்ப்பு",
        "explore.goatFarmingSub": "கால்நடை",
        "explore.sericulture": "பட்டுப்புழு வளர்ப்பு",
        "explore.sericultureSub": "பட்டு உற்பத்தி",

        // Section: Market & Resources
        "explore.marketResources": "சந்தை & வளங்கள்",
        "explore.marketResourcesSub": "விதைகள், விலைகள் & சந்தை நுண்ணறிவு",
        "explore.nearbySeeds": "அருகிலுள்ள விதைகள் & செடிகள்",
        "explore.nearbySeedsDesc": "உங்கள் அருகிலுள்ள சந்தையில் கிடைக்கும் விதை வகைகளை கண்டறியுங்கள்",
        "explore.marketPrice": "இன்றைய சந்தை விலை",
        "explore.marketPriceDesc": "நிகழ்நேர தரவால் இயக்கப்படும் தினசரி சந்தை விலை",
        "explore.badgeLocation": "இடம்",
        "explore.badgeLive": "நேரடி",

        // Section: Agroecology Practices
        "explore.agroecology": "வேளாண் சூழலியல் நடைமுறைகள்",
        "explore.agroecologySub": "நிலையான விவசாய நுட்பங்கள்",
        "explore.cropRotationPractice": "பயிர் சுழற்சி",
        "explore.cropRotationPracticeSub": "மண் ஆரோக்கியம் • அத்தியாவசியம்",
        "explore.intercropping": "ஊடுபயிர்",
        "explore.intercroppingSub": "திறன் • நடுநிலை",
        "explore.agroforestryPractice": "வேளாண் காடுகள்",
        "explore.agroforestryPracticeSub": "சுற்றுச்சூழல் • மேம்பட்டது",
        "explore.bioControlPractice": "உயிரி கட்டுப்பாடு",
        "explore.bioControlPracticeSub": "பூச்சி மேலாண்மை • அடிப்படை",

        // ---- Detail View ----
        "detail.guide": "வழிகாட்டி",
        "detail.qa": "கேள்வி & பதில்",
        "detail.reviews": "மதிப்புரைகள்",
        "detail.planting": "சிறந்த நடவு நேரம்",
        "detail.plantingSub": "பருவ வழிகாட்டி & மண் தயாரிப்பு",
        "detail.fertilizers": "இயற்கை உரங்கள்",
        "detail.fertilizersSub": "எரு, உரம் & NPK",
        "detail.farmingProcess": "விவசாய செயல்முறை",
        "detail.farmingProcessSub": "நீர்ப்பாசனம் & களையெடுப்பு",
        "detail.harvesting": "அறுவடை & சேமிப்பு",
        "detail.harvestingSub": "மகசூல் அதிகரிப்பு",
        "detail.askQuestion": "இந்த பயிர் பற்றி கேள்வி கேளுங்கள்...",
        "detail.postQuestion": "கேள்வி பதிவிடு",
        "detail.writeReview": "மதிப்புரை எழுதுங்கள்",
        "detail.shareExperience": "உங்கள் விவசாய அனுபவத்தை பகிருங்கள்...",
        "detail.submitReview": "மதிப்புரை சமர்ப்பிக்கவும்",

        // ---- Chatbot ----
        "chatbot.title": "அக்ரோபாட் AI",
        "chatbot.status": "ஆன்லைன் • விவசாய நிபுணர்",
        "chatbot.summerCrops": "கோடை பயிர்கள்",
        "chatbot.soilHealth": "மண் ஆரோக்கியம்",
        "chatbot.organicFertilizers": "இயற்கை உரங்கள்",
        "chatbot.pestControl": "பூச்சி கட்டுப்பாடு",
        "chatbot.irrigation": "நீர்ப்பாசனம்",
        "chatbot.organicFarming": "இயற்கை விவசாயம்",
        "chatbot.inputPlaceholder": "விவசாயம் பற்றி எதையும் கேளுங்கள்...",
        "chatbot.disclaimer": "அக்ரோபாட் பொதுவான விவசாய வழிகாட்டுதலை வழங்குகிறது. குறிப்பிட்ட ஆலோசனைக்கு உள்ளூர் நிபுணர்களை அணுகவும்.",

        // ---- Scanner ----
        "scanner.title": "AI தாவர ஸ்கேனர்",
        "scanner.pointCamera": "தாவர இலை அல்லது பயிரை கேமராவில் காட்டுங்கள்",
        "scanner.uploadText": "கேலரியிலிருந்து பதிவேற்றவும் அல்லது நேரடி புகைப்படம் எடுக்கவும்",
        "scanner.scanComplete": "ஸ்கேன் முடிந்தது",
        "scanner.scanAnother": "மற்றொரு தாவரத்தை ஸ்கேன் செய்யுங்கள்",

        // ---- Bottom Nav ----
        "nav.home": "முகப்பு",
        "nav.explore": "ஆராய்",
        "nav.scan": "ஸ்கேன்",
        "nav.agrobot": "அக்ரோபாட்",
        "nav.profile": "சுயவிவரம்",

        // ---- Profile ----
        "profile.crops": "பயிர்கள்",
        "profile.courses": "படிப்புகள்",
        "profile.rank": "தரவரிசை",
        "profile.myCourses": "என் படிப்புகள்",
        "profile.noCourses": "இதுவரை படிப்புகள் தொடங்கப்படவில்லை.",
        "profile.settings": "அமைப்புகள்",
        "profile.appSettings": "ஆப் அமைப்புகள்",
        "profile.logout": "வெளியேறு",

        // ---- Market View ----
        "market.title": "இன்றைய மண்டி விலைகள்",
        "market.subtitle": "தமிழ்நாடு மொத்த விற்பனை விலைகள் (உழவன் ஆப் தரவு)",
        "market.filterAll": "அனைத்தும்",
        "market.filterVeg": "காய்கறிகள்",
        "market.filterFruits": "பழங்கள்",

        // ---- Profile Mega Menu ----
        "mega.myFarming": "என் விவசாயம்",
        "mega.profile": "சுயவிவரம்",
        "mega.myFields": "என் வயல்கள்",
        "mega.savedCrops": "சேமித்த பயிர்கள்",
        "mega.community": "சமூகம்",
        "mega.marketplace": "சந்தை பட்டியல்கள்",
        "mega.communityPosts": "சமூக இடுகைகள்",
        "mega.learningCourses": "கற்றல் படிப்புகள்",
        "mega.settings": "அமைப்புகள்",
        "mega.notifications": "அறிவிப்புகள்",
        "mega.logout": "வெளியேறு",

        // ---- Crop Card ----
        "crop.modules": "தொகுதிகள்",
    }
};

// Tamil crop name mappings
const cropNamesTamil = {
    "Tomato": "தக்காளி", "Potato": "உருளைக்கிழங்கு", "Onion": "வெங்காயம்",
    "Carrot": "கேரட்", "Spinach": "கீரை", "Cabbage": "முட்டைக்கோஸ்",
    "Cauliflower": "காலிஃபிளவர்", "Eggplant": "கத்திரிக்காய்", "Okra": "வெண்டைக்காய்",
    "Green Chili": "பச்சை மிளகாய்", "Capsicum": "குடை மிளகாய்", "Cucumber": "வெள்ளரிக்காய்",
    "Pumpkin": "பூசணிக்காய்", "Radish": "முள்ளங்கி", "Beetroot": "பீட்ரூட்",
    "Bitter Gourd": "பாகற்காய்", "Bottle Gourd": "சுரைக்காய்", "Sweet Potato": "சர்க்கரை வள்ளிக்கிழங்கு",
    "Drumstick": "முருங்கை", "Broccoli": "ப்ரோக்கோலி",
    "Mango": "மாம்பழம்", "Banana": "வாழை", "Apple": "ஆப்பிள்",
    "Papaya": "பப்பாளி", "Guava": "கொய்யா", "Pomegranate": "மாதுளை",
    "Watermelon": "தர்பூசணி", "Pineapple": "அன்னாசி", "Orange": "ஆரஞ்சு",
    "Lemon": "எலுமிச்சை", "Strawberry": "ஸ்ட்ராபெர்ரி", "Grapes": "திராட்சை",
    "Coconut": "தேங்காய்", "Jackfruit": "பலாப்பழம்", "Custard Apple": "சீதாப்பழம்",
    "Rice (Paddy)": "நெல்", "Wheat": "கோதுமை", "Maize (Corn)": "மக்காச்சோளம்",
    "Millet (Bajra)": "கம்பு", "Sorghum (Jowar)": "சோளம்", "Barley": "பார்லி",
    "Oats": "ஓட்ஸ்",
    "Chickpea": "கொண்டைக்கடலை", "Green Gram": "பாசிப்பயறு", "Black Gram": "உளுந்து",
    "Red Gram": "துவரம் பருப்பு", "Soybean": "சோயாபீன்", "Kidney Beans": "ராஜ்மா",
    "Sugarcane": "கரும்பு", "Cotton": "பருத்தி", "Turmeric": "மஞ்சள்",
    "Ginger": "இஞ்சி", "Garlic": "பூண்டு", "Coffee": "காபி",
    "Tea": "தேயிலை", "Sunflower": "சூரியகாந்தி", "Mustard": "கடுகு"
};

// Tamil category mappings
const categoryNamesTamil = {
    "vegetable": "காய்கறி", "fruit": "பழம்", "grain": "தானியம்",
    "pulse": "பருப்பு", "commercial": "வணிகம்"
};

// =====================================================
// i18n Engine
// =====================================================
let currentLang = localStorage.getItem('appLanguage') || 'en';

function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations['en'][key] || key;
}

function getCropName(englishName) {
    if (currentLang === 'ta' && cropNamesTamil[englishName]) {
        return cropNamesTamil[englishName];
    }
    return englishName;
}

function getCategoryName(category) {
    if (currentLang === 'ta' && categoryNamesTamil[category]) {
        return categoryNamesTamil[category];
    }
    return capitalize(category);
}

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('appLanguage', lang);

    // Update the dropdown
    const select = document.getElementById('language-select');
    if (select) select.value = lang;

    // Apply all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        let translated = t(key);
        if (translated) {
            if (key === 'home.greeting') {
                const user = JSON.parse(localStorage.getItem('currentUser')) || { name: 'Farmer' };
                const firstName = typeof user.name === 'string' ? user.name.split(' ')[0] : 'Farmer';
                translated = translated.replace('{name}', firstName);
            }
            el.textContent = translated;
        }
    });

    // Apply data-i18n-placeholder for inputs
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        const translated = t(key);
        if (translated) {
            el.placeholder = translated;
        }
    });

    // Re-render crops with translated names
    if (typeof renderCropsTranslated === 'function') {
        renderCropsTranslated();
    }

    // Update document lang attribute
    document.documentElement.lang = lang === 'ta' ? 'ta' : 'en';

    // Update Date Display Format
    const dateEl = document.getElementById('date-display');
    if (dateEl) {
        const now = new Date();
        const options = { weekday: 'long', day: 'numeric', month: 'short' };
        const locale = lang === 'ta' ? 'ta-IN' : 'en-US';
        dateEl.innerText = now.toLocaleDateString(locale, options);
    }
    
    // Refresh Market view if initialized
    if(typeof renderMarket === 'function') {
        const activeChip = document.querySelector('.market-chip.active');
        const filterStr = activeChip ? activeChip.innerText : 'All';
        
        // Reverse translate for filter string if switching from Tamil
        function normalizeFilter(f) {
            if(f === 'அனைத்தும்') return 'All';
            if(f === 'காய்கறிகள்') return 'Vegetables';
            if(f === 'பழங்கள்') return 'Fruits';
            return f;
        }
        
        renderMarket(normalizeFilter(filterStr));
    }
}

// Translated crop rendering
function renderCropsTranslated() {
    const cropList = document.getElementById('crop-list');
    if (!cropList) return;

    // Get current filter
    const activeChip = document.querySelector('.topic-chip.active');
    let currentFilter = 'all';
    if (activeChip) {
        const chipText = activeChip.getAttribute('data-i18n');
        if (chipText === 'filter.vegetables') currentFilter = 'vegetable';
        else if (chipText === 'filter.fruits') currentFilter = 'fruit';
        else if (chipText === 'filter.grains') currentFilter = 'grain';
        else if (chipText === 'filter.pulses') currentFilter = 'pulse';
        else if (chipText === 'filter.commercial') currentFilter = 'commercial';
    }

    const data = currentFilter === 'all' ? crops : crops.filter(c => c.category === currentFilter);

    cropList.innerHTML = '';
    data.forEach((crop, index) => {
        const card = document.createElement('div');
        card.className = 'crop-card anim-fade-in';
        card.style.animationDelay = `${index * 0.05}s`;
        card.style.opacity = '0';
        card.setAttribute('onclick', `openDetail(${crop.id})`);

        const displayName = getCropName(crop.name);
        const categoryDisplay = getCategoryName(crop.category);
        const modulesWord = t('crop.modules');

        card.innerHTML = `
            <img src="${crop.image}" alt="${displayName}" class="crop-img">
            <div class="crop-info">
                <h4>${displayName}</h4>
                <p>${crop.modules} ${modulesWord} • ${categoryDisplay}</p>
            </div>
        `;

        cropList.appendChild(card);
    });
}

// Initialize language on DOM ready
document.addEventListener('DOMContentLoaded', () => {
    const savedLang = localStorage.getItem('appLanguage') || 'en';

    // Set up language change listener
    const langSelect = document.getElementById('language-select');
    if (langSelect) {
        langSelect.value = savedLang;
        langSelect.addEventListener('change', (e) => {
            applyLanguage(e.target.value);
        });
    }

    // Apply saved language after a short delay to let other scripts initialize
    setTimeout(() => {
        applyLanguage(savedLang);
    }, 100);
});
