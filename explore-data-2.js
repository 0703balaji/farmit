// explore-data-2.js - Data for Explore Features 11 to 22
const exploreDataPart2 = {
    'modern-farming': {
        title: 'Modern Farming Methods',
        color: 'linear-gradient(135deg, #1565c0, #1976d2, #42a5f5)',
        icon: 'fa-robot',
        badges: ['Innovation', 'Hydroponics', 'Vertical Tech'],
        intro: 'Step beyond traditional soil-based agriculture. Explore hydroponics, vertical farming, aeroponics, and aquaponics to grow more with 90% less water.',
        content: `
            <h3><i class="fas fa-flask" style="color:#1565c0;"></i> Key Modern Methods</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e3f2fd; color:#1565c0;"><i class="fas fa-water"></i></div>
                    <h4>Hydroponics</h4><p>Soilless farming using nutrient solutions. Perfect for lettuce, spinach, exotic herbs.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e3f2fd; color:#1565c0;"><i class="fas fa-align-justify"></i></div>
                    <h4>Vertical Farming</h4><p>Stacking crops in multi-layers indoors under LED lights. Massive space efficiency.</p>
                </div>
            </div>
        `
    },
    'pest-disease-mgmt': {
        title: 'Pest & Disease Management',
        color: 'linear-gradient(135deg, #b71c1c, #d32f2f, #e53935)',
        icon: 'fa-bug',
        badges: ['Protection', 'Cure', 'IPM Handbook'],
        intro: 'Comprehensive pest & disease management leveraging Integrated Pest Management (IPM). Learn biological, cultural, mechanical, and finally chemical control methods.',
        content: `
            <h3><i class="fas fa-shield-virus" style="color:#b71c1c;"></i> The IPM Pyramid</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#ffebee; color:#b71c1c;">1</div>
                    <div><h4>Cultural Methods</h4><p>Crop rotation to break pest cycles, resistant varieties, trap crops like Marigold around tomatoes.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#ffebee; color:#b71c1c;">2</div>
                    <div><h4>Mechanical / Physical</h4><p>Sticky traps (Yellow/Blue), Pheromone traps, light traps, or manually picking larger pests.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#ffebee; color:#b71c1c;">3</div>
                    <div><h4>Chemical Control</h4><p>Targeted use of pesticides only when economic threshold limit (ETL) is crossed.</p></div>
                </div>
            </div>
            <div class="info-box"><p>Check the Biological Pest Control guide for organic predators and parasitic wasps.</p></div>
        `
    },
    'pest-scan': {
        title: 'AI Pest & Disease Scanner',
        color: 'linear-gradient(135deg, #880e4f, #ad1457, #c2185b)',
        icon: 'fa-camera',
        badges: ['AI Scan', 'Instant Diagnosis', 'Beta'],
        intro: 'Take a picture of any diseased leaf, stem, or fruit on your farm. AgroBot AI will instantly identify the pest/disease and suggest organic & chemical treatments.',
        content: `
            <h3><i class="fas fa-robot" style="color:#880e4f;"></i> How It Works</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fce4ec; color:#880e4f;"><i class="fas fa-camera"></i></div>
                    <h4>1. Snap</h4><p>Take a clear photo of the sick part of the plant.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fce4ec; color:#880e4f;"><i class="fas fa-search"></i></div>
                    <h4>2. Analyze</h4><p>AI compares your image with thousands of known crop patterns.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fce4ec; color:#880e4f;"><i class="fas fa-prescription-bottle"></i></div>
                    <h4>3. Action</h4><p>Receive immediate bio-control or pesticide recommendation with dosage.</p>
                </div>
            </div>
            <div class="info-box"><p><strong>Feature Coming Soon:</strong> Direct camera integration in the upcoming Android app update.</p></div>
        `
    },
    'soil-identification': {
        title: 'Soil Identification & Weather Indication',
        color: 'linear-gradient(135deg, #3e2723, #4e342e, #5d4037)',
        icon: 'fa-globe-americas',
        badges: ['Analysis', 'Weather Synced', 'Precision'],
        intro: 'Identify your precise soil type: red, black cotton, alluvial, laterite, or desert. Pair this data with live weather indication for perfect irrigation planning.',
        content: `
            <h3><i class="fas fa-cloud-sun-rain" style="color:#3e2723;"></i> Soil-Weather Sync</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#efebe9; color:#4e342e;">B</div>
                    <div><h4>Black Soil (Regur)</h4><p>High moisture retention. Stop irrigation entirely if rain is forecasted. Prone to deep cracking when dry.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#efebe9; color:#4e342e;">A</div>
                    <div><h4>Alluvial / Sandy</h4><p>Drains fast. Requires frequent, light irrigation. Requires heavy organic matter application.</p></div>
                </div>
            </div>
        `
    },
    'water-management': {
        title: 'Water Management & Irrigation Methods',
        color: 'linear-gradient(135deg, #006064, #00838f, #00acc1)',
        icon: 'fa-faucet',
        badges: ['Water', 'Drip Systems', 'Efficiency'],
        intro: 'Automated and systematic irrigation methods based on crops and water availability. Shift from flood irrigation to high-efficiency micro-irrigation.',
        content: `
            <h3><i class="fas fa-tint" style="color:#006064;"></i> Efficient Systems</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e0f7fa; color:#006064;"><i class="fas fa-tint"></i></div>
                    <h4>Drip Irrigation</h4><p>90% efficient. Saves water by delivering drops to root zones directly. Best for vegetables.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e0f7fa; color:#006064;"><i class="fas fa-shower"></i></div>
                    <h4>Sprinkler</h4><p>75% efficient. Excellent for closely spaced crops like wheat, onion, garlic.</p>
                </div>
            </div>
            <div class="info-box"><p>Combine this with Soil Moisture Sensors (IoT) for total automation!</p></div>
        `
    },
    'waste-management': {
        title: 'Farm Waste Management',
        color: 'linear-gradient(135deg, #1b5e20, #2e7d32, #43a047)',
        icon: 'fa-recycle',
        badges: ['Eco', 'Zero Burning', 'Composting'],
        intro: 'Turn stubble and farm residue into black gold. Burning crop residue destroys soil microbiology and organic carbon; manage waste to build soil instead.',
        content: `
            <h3><i class="fas fa-leaf" style="color:#2e7d32;"></i> Waste Management Strategies</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">1</div>
                    <div><h4>In-situ incorporation</h4><p>Use rotavator or zero-till methods to mix stubble into soil.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">2</div>
                    <div><h4>Vermicomposting</h4><p>Mix 50% cow dung + 50% farm residue with earthworms. Excellent fertilizer in 45 days.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">3</div>
                    <div><h4>Bio-Decomposer</h4><p>Use Pusa decomposer or similar microbes directly on field to decompose stubble in 20-25 days.</p></div>
                </div>
            </div>
        `
    },
    'waste-to-energy': {
        title: 'Waste to Energy & By-products',
        color: 'linear-gradient(135deg, #f57f17, #f9a825, #fbc02d)',
        icon: 'fa-bolt',
        badges: ['Energy', 'Biogas', 'Pellets'],
        intro: 'Extract energy from farm waste. Real operational data collection to monitor conversion of cow dung & stubble into cooking gas, electricity, and by-products.',
        content: `
            <h3><i class="fas fa-fire" style="color:#f57f17;"></i> Conversion Methods</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fffde7; color:#f57f17;"><i class="fas fa-burn"></i></div>
                    <h4>Biogas Plant</h4><p>Converts animal and crop waste into Methane (cooking/electricity) and nutrient-rich slurry.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fffde7; color:#f57f17;"><i class="fas fa-box"></i></div>
                    <h4>Bio-Briquettes</h4><p>Compress dry stubble into high-calorific briquettes to replace coal in local industries.</p>
                </div>
            </div>
            <div class="info-box"><p>Gobardhan scheme provides subsidies for setting up village-level biogas plants!</p></div>
        `
    },
    'traditional-farming': {
        title: 'Traditional Farming Systems',
        color: 'linear-gradient(135deg, #e65100, #ef6c00, #ff9800)',
        icon: 'fa-hands',
        badges: ['Heritage', 'Indigenous', 'Organic'],
        intro: 'Revive indigenous traditional farming wisdom, techniques relying entirely on farm-made inputs like Jeevamrutha, Panchagavya, and natural seeds.',
        content: `
            <h3><i class="fas fa-seedling" style="color:#e65100;"></i> Traditional Formulations</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#fff3e0; color:#ef6c00;">J</div>
                    <div><h4>Jeevamrutha</h4><p>Cow dung, urine, jaggery, pulse flour mixture. Enriches soil microbial count astronomically.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#fff3e0; color:#ef6c00;">B</div>
                    <div><h4>Beejamrutha</h4><p>Traditional seed-treatment formulation to protect young roots from fungus and soil-borne diseases.</p></div>
                </div>
            </div>
        `
    },
    'allied-farming': {
        title: 'Agri-Based Cultivation & Allied Farming',
        color: 'linear-gradient(135deg, #2e7d32, #43a047, #66bb6a)',
        icon: 'fa-horse',
        badges: ['Diversified', 'Extra Income', 'Resilience'],
        intro: 'Diversify and significantly increase farm income through allied agricultural ventures including mushroom, sericulture, dairy, goat, poultry, duck, rabbit, fish, and pig farming.',
        content: `
            <h3><i class="fas fa-list" style="color:#2e7d32;"></i> Allied Sectors</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-drumstick-bite"></i></div>
                    <h4>Poultry & Goatery</h4><p>Rapid cash flow. Goat farming (poor man's cow) requires low capital.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-fish"></i></div>
                    <h4>Aquaculture</h4><p>Fish/Prawn farming in farm ponds. Synergizes perfectly with duck and poultry.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-cloud-meatball"></i></div>
                    <h4>Mushroom Cultivation</h4><p>Indoor culture using straw waste. Very high ROI in limited space (Oyster & Button).</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-spider"></i></div>
                    <h4>Sericulture</h4><p>Silkworm rearing paired with Mulberry cultivation. Lucrative export potential.</p>
                </div>
            </div>
            <div class="info-box"><p>Scroll through the 'Allied Farming Categories' in the Explore section for specific details on each!</p></div>
        `
    },
    // Mini sections for horizontal allied scroll
    'mushroom-farming': {
        title: 'Mushroom Cultivation',
        color: 'linear-gradient(135deg, #4e342e, #5d4037, #8d6e63)',
        icon: 'fa-cloud-meatball',
        badges: ['High ROI', 'Indoor', 'Waste Use'],
        intro: 'Requires minimal space and relies on agricultural waste (straw). Highly profitable 30-45 day cycle.',
        content: `<p>Start with Oyster mushrooms which are resilient to temperature fluctuations, then progress to premium Button or Shiitake mushrooms in controlled environments.</p>`
    },
    'dairy-farming': {
        title: 'Dairy Farming',
        color: 'linear-gradient(135deg, #1565c0, #1976d2, #42a5f5)',
        icon: 'fa-cow',
        badges: ['Milk', 'Daily Income', 'Manure'],
        intro: 'Classic allied farming providing daily cash flow through milk, while assuring constant manure supply.',
        content: `<p>Combine dairy with forage crops like Napier grass to cut feed costs by 40%.</p>`
    },
    'poultry-farming': {
        title: 'Poultry & Ducks',
        color: 'linear-gradient(135deg, #e65100, #ef6c00, #ff9800)',
        icon: 'fa-egg',
        badges: ['Meat', 'Eggs', 'Fast Cash'],
        intro: 'Backyard or commercial poultry (Broiler/Layer) for rapid turn-around. Ducks are excellent for integrated rice-duck farming.',
        content: `<p>Kadaknath or local free-range breeds fetch premium prices over commercial broilers.</p>`
    },
    'fish-farming': {
        title: 'Fish Farming',
        color: 'linear-gradient(135deg, #00838f, #00acc1, #26c6da)',
        icon: 'fa-fish',
        badges: ['Aquaculture', 'Ponds', 'High Yield'],
        intro: 'Utilize farm ponds or dig new ones for composite fish culture (Rohu, Catla, Mrigal).',
        content: `<p>Combines perfectly with poultry—the dropping feed plankton which feed the fish.</p>`
    },
    'goat-farming': {
        title: 'Goat & Sheep Farming',
        color: 'linear-gradient(135deg, #33691e, #558b2f, #7cb342)',
        icon: 'fa-paw',
        badges: ['Livestock', 'Low Cost', 'Meat'],
        intro: 'Known as the poor man’s cow, very hardy, breeds fast, and requires lower initial capital than dairy.',
        content: `<p>Stall-fed goat farming is highly profitable on as little as half an acre.</p>`
    },
    'sericulture': {
        title: 'Sericulture',
        color: 'linear-gradient(135deg, #4527a0, #5e35b1, #7e57c2)',
        icon: 'fa-spider',
        badges: ['Silk', 'Commercial', 'Export'],
        intro: 'Cultivating Mulberry plants to feed Silkworms for cocoon/silk production.',
        content: `<p>Requires dedicated indoor rearing houses. Assured market by government silk boards.</p>`
    },
    'nearby-seeds': {
        title: 'Nearby Seed & Plant Varieties',
        color: 'linear-gradient(135deg, #1b5e20, #2e7d32, #43a047)',
        icon: 'fa-map-marker-alt',
        badges: ['Location', 'Market', 'Live Stock'],
        intro: 'Instantly view available seed varieties, saplings, and farming supplies in your nearby APMC mandis or local agro-dealers.',
        content: `
            <h3><i class="fas fa-store" style="color:#2e7d32;"></i> Local Dealers Status</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">S</div>
                    <div><h4>AgriKendra - 2km</h4><p>In Stock: Hybrid Tomato (Arka Rakshak), Moong (Pusa Vishal).</p></div>
                </div>
            </div>
            <div class="info-box"><p>Check back to see real-time inventory from your registered local dealers.</p></div>
        `
    },
    'market-prices': {
        title: 'Live Market Pricing (Google Powered)',
        color: 'linear-gradient(135deg, #283593, #3949ab, #5c6bc0)',
        icon: 'fa-rupee-sign',
        badges: ['Live', 'Real-time', 'Analytics'],
        intro: 'Access live mandi prices pulled from national agricultural market portals and Google data to know exactly how much your produce is worth today.',
        content: `
            <h3><i class="fas fa-chart-line" style="color:#283593;"></i> Today's Averages</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8eaf6; color:#283593;"><i class="fas fa-arrow-up"></i></div>
                    <h4>Tomato</h4><p>₹22/kg (+12%) <br> Demand High.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8eaf6; color:#283593;"><i class="fas fa-arrow-down"></i></div>
                    <h4>Onion</h4><p>₹18/kg (-2%) <br> Stable pricing.</p>
                </div>
            </div>
            <div class="info-box"><p>Prices update daily at 10 AM. You can set alerts for target prices!</p></div>
        `
    }
};

window.exploreDataPart2 = exploreDataPart2;
