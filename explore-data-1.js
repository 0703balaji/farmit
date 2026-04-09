// explore-data-1.js - Data for Explore Features 1 to 10
const exploreDataPart1 = {
    'farmer-community': {
        title: 'Farmer Community Forum',
        color: 'linear-gradient(135deg, #1b5e20, #2e7d32, #43a047)',
        icon: 'fa-comments',
        badges: ['Networking', 'Ask & Learn', 'Local Groups'],
        intro: 'Join the inter-communicating network of farmers. Connect, chat, and solve issues together. Real-time community support driven by experienced farmers around you.',
        content: `
            <h3><i class="fas fa-users" style="color:#2e7d32;"></i> Active Discussions</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-seedling"></i></div>
                    <div><h4>Best Tomato Varieties for Summer</h4><p>12 Replies · Last active 2 hours ago</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-bug"></i></div>
                    <div><h4>Identify this cotton leaf pest?</h4><p>45 Replies · Resolved by @AgriGuru</p></div>
                </div>
            </div>
            <div class="info-box"><p><strong>Join your local group!</strong> Enter your pin code in profile to join your district's farmer WhatsApp & Telegram integrations.</p></div>
        `
    },
    'direct-marketing': {
        title: 'Direct Marketing (Farmer to Customer)',
        color: 'linear-gradient(135deg, #e65100, #ef6c00, #ff9800)',
        icon: 'fa-handshake',
        badges: ['No Middlemen', 'Higher Profit', 'Fresh Produce'],
        intro: 'Cut out the middlemen and bring your produce directly to consumers. Direct marketing ensures 30-50% higher profits for farmers and fresher produce for buyers.',
        content: `
            <h3><i class="fas fa-bullhorn" style="color:#ef6c00;"></i> Marketing Strategies</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fff3e0; color:#ef6c00;"><i class="fas fa-store"></i></div>
                    <h4>Farm Stall / APMC</h4><p>Setup a local stall near main roads. Provide fresh harvest daily directly to passing customers.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fff3e0; color:#ef6c00;"><i class="fas fa-mobile"></i></div>
                    <h4>WhatsApp / Social Media</h4><p>Take pre-orders from nearby residential societies in bulk.</p>
                </div>
            </div>
            <div class="info-box"><p><strong>Pro Tip:</strong> Packaging and grading are key. Well graded tomatoes or onions can fetch up to 20% premium directly from consumers.</p></div>
        `
    },
    'share-experience': {
        title: 'Share Experience',
        color: 'linear-gradient(135deg, #c62828, #e53935, #ef5350)',
        icon: 'fa-share-alt',
        badges: ['Knowledge', 'Success Stories', 'Peer Learning'],
        intro: 'Farmers learn best from farmers. Share your success stories, failures, and field experiences. Build a repository of practical agricultural wisdom.',
        content: `
            <h3><i class="fas fa-star" style="color:#c62828;"></i> Top Stories This Week</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#fce4ec; color:#c62828;">M</div>
                    <div><h4>How I doubled my yield with Drip Irrigation</h4><p>By Mukesh Kumar, Maharashtra. Read about his journey shifting from flood to drip.</p></div>
                </div>
            </div>
            <div class="info-box"><p>Have an experience? Click the "+" button to write an article or upload a short video of your farm!</p></div>
        `
    },
    'seed-to-harvest': {
        title: 'Seed to Post-Harvest Practices',
        color: 'linear-gradient(135deg, #2e7d32, #43a047, #66bb6a)',
        icon: 'fa-seedling',
        badges: ['Complete Guide', 'Best Practices', 'Crop Specific'],
        intro: 'A comprehensive timeline guide from choosing the right seed variety to harvesting techniques, minimizing field losses, and proper post-harvest handling.',
        content: `
            <h3><i class="fas fa-stream" style="color:#2e7d32;"></i> The 4-Stage Plan</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">1</div>
                    <div><h4>Seed Selection & Sowing</h4><p>Choose high-yield, disease-resistant varieties. Treat seeds with Trichoderma before sowing.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">2</div>
                    <div><h4>Vegetative Growth</h4><p>Timely weeding, precise irrigation, and split fertilizer doses are critical.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">3</div>
                    <div><h4>Fruiting & Maturity</h4><p>Protect from pests and monitor weather conditions. Stop irrigation days prior to harvest depending on crop.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">4</div>
                    <div><h4>Post-Harvest Handling</h4><p>Correct moisture level drying, grading, and cold storage use to prevent 15-20% spoilage loss.</p></div>
                </div>
            </div>
        `
    },
    'field-mapping': {
        title: 'Field Mapping for Planting',
        color: 'linear-gradient(135deg, #1565c0, #1976d2, #42a5f5)',
        icon: 'fa-map-marked-alt',
        badges: ['Planning', 'Optimization', 'Yield Increase'],
        intro: 'Use smart field mapping to determine crop specification, optimal row direction, variable soil conditions, and precision planting schedules.',
        content: `
            <h3><i class="fas fa-map" style="color:#1565c0;"></i> Why Map Your Field?</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e3f2fd; color:#1565c0;"><i class="fas fa-sun"></i></div>
                    <h4>Sunlight Optimization</h4><p>Row direction (North-South) optimizes sun exposure, reducing shading between plants.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e3f2fd; color:#1565c0;"><i class="fas fa-chart-area"></i></div>
                    <h4>Variable Soil Use</h4><p>Plant heavy feeders in richer soil patches and hardy crops where soil is poorer.</p>
                </div>
            </div>
            <div class="info-box"><p><strong>Feature Coming Soon:</strong> Draw your field boundaries on a Google Map integration to receive automated planting grids!</p></div>
        `
    },
    'field-preparation': {
        title: 'Crop-based Field Preparation',
        color: 'linear-gradient(135deg, #4e342e, #5d4037, #8d6e63)',
        icon: 'fa-mountain',
        badges: ['Tillage', 'Soil Prep', 'Bed Making'],
        intro: 'Different crops need different soil conditions. Raised beds for vegetables, puddled soil for paddy, and deep tilling for root crops.',
        content: `
            <h3><i class="fas fa-tractor" style="color:#4e342e;"></i> Preparation Techniques</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#efebe9; color:#4e342e;">V</div>
                    <div><h4>Vegetables & Cash Crops</h4><p>Use raised beds (15-20cm height). Better drainage, loose soil for root expansion, easy weed control.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#efebe9; color:#4e342e;">R</div>
                    <div><h4>Root Crops (Potato, Carrot)</h4><p>Deep plowing up to 30cm to remove hardpan. Ensures uniform shape and size of the produce.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#efebe9; color:#4e342e;">C</div>
                    <div><h4>Cereals (Wheat, Maize)</h4><p>Zero-tillage / Minimum tillage is recommended to preserve soil moisture and organic carbon.</p></div>
                </div>
            </div>
        `
    },
    'crop-rotation-systems': {
        title: 'Crop Rotation, Intercropping & Multi-cropping',
        color: 'linear-gradient(135deg, #33691e, #558b2f, #7cb342)',
        icon: 'fa-sync-alt',
        badges: ['Diversity', 'Soil Health', 'Continuous Income'],
        intro: 'Combine crop rotation, intercropping, and multi-tier cropping systems to turn your farm into a resilient, high-density yielding ecosystem.',
        content: `
            <h3><i class="fas fa-layer-group" style="color:#33691e;"></i> Multi-Tier Cropping</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#f1f8e9; color:#33691e;"><i class="fas fa-tree"></i></div>
                    <h4>Top Tier</h4><p>Coconut, Papaya, Mango. Provides partial shade to the tiers below.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#f1f8e9; color:#33691e;"><i class="fas fa-pepper-hot"></i></div>
                    <h4>Middle Tier</h4><p>Banana, Cocoa, or tall vegetables like Okra or Climbing beans.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#f1f8e9; color:#33691e;"><i class="fas fa-leaf"></i></div>
                    <h4>Ground Tier</h4><p>Turmeric, Ginger, Sweet Potato, or leafy greens. Best use of space.</p>
                </div>
            </div>
            <div class="info-box"><p>Check the Agroecology section for specific guides on Crop Rotation and Intercropping combinations.</p></div>
        `
    },
    'high-profit-interlink': {
        title: 'High Profit Interlinked Farming System',
        color: 'linear-gradient(135deg, #f57f17, #f9a825, #fbc02d)',
        icon: 'fa-chart-line',
        badges: ['Income Multiplier', 'Zero Waste', 'Model Farm'],
        intro: 'In an interlinked system, the waste from one process becomes the food/input for another. This significantly slashes input costs and multiplies diverse income streams.',
        content: `
            <h3><i class="fas fa-project-diagram" style="color:#f57f17;"></i> The Classic Interlink Model</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#fffde7; color:#f57f17;">1</div>
                    <div><h4>Dairy / Poultry</h4><p>Generates milk/eggs + high-nitrogen manure/dung.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#fffde7; color:#f57f17;">2</div>
                    <div><h4>Biogas / Vermicompost</h4><p>Dung goes to Biogas (energy) & Vermicompost unit (premium organic fertilizer).</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#fffde7; color:#f57f17;">3</div>
                    <div><h4>Fish Pond</h4><p>Poultry droppings directly feed the fish pond. Fish water (nutrient-rich) fertilizes the fields.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#fffde7; color:#f57f17;">4</div>
                    <div><h4>Crop Field</h4><p>Nutrient-rich pond water & Vermicompost grow high-value crops with virtually ZERO external fertilizer costs.</p></div>
                </div>
            </div>
        `
    },
    'agri-tech-course': {
        title: 'Modern Technology Agriculture Courses',
        color: 'linear-gradient(135deg, #311b92, #4527a0, #673ab7)',
        icon: 'fa-graduation-cap',
        badges: ['Education', 'Certification', 'Agri-Tech'],
        intro: 'Enroll in cutting-edge agricultural courses focused on modern technology, precision farming, and agribusiness management.',
        content: `
            <h3><i class="fas fa-book" style="color:#4527a0;"></i> Available Courses (Coming Soon)</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#ede7f6; color:#4527a0;"><i class="fas fa-drone"></i></div>
                    <h4>Drone Operations for Agriculture</h4><p>Certification for operating agricultural spray drones safely and legally.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#ede7f6; color:#4527a0;"><i class="fas fa-laptop-house"></i></div>
                    <h4>Polyhouse Management Masterclass</h4><p>4-week program on climate control, fertigation, and exotic crop growing.</p>
                </div>
            </div>
            <div class="info-box"><p>Courses will be fully funded or subsidized via skill India initiatives. Stay tuned!</p></div>
        `
    },
    'integrated-farming': {
        title: 'Integrated Farming System (IFS)',
        color: 'linear-gradient(135deg, #004d40, #00695c, #00897b)',
        icon: 'fa-project-diagram',
        badges: ['Sustainability', 'Modern', 'Self-sufficient'],
        intro: 'IFS teaches how to combine crops, livestock, aquaculture, and forestry. It optimizes resource utilization and ensures farmers get food, fodder, fuel, and fertilizer directly from the farm.',
        content: `
            <h3><i class="fas fa-cogs" style="color:#00695c;"></i> Core Components of IFS</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e0f2f1; color:#00695c;">A</div>
                    <div><h4>Crops & Vegetables</h4><p>The primary income and food source.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e0f2f1; color:#00695c;">B</div>
                    <div><h4>Livestock</h4><p>Cows, buffaloes for daily income and manure.</p></div>
                </div>
                <div class="tip-card">
                    <div class="tip-number" style="background:#e0f2f1; color:#00695c;">C</div>
                    <div><h4>Boundary Plantations</h4><p>Timber trees/fodder crops acting as windbreaks and long-term savings.</p></div>
                </div>
            </div>
            <div class="info-box"><p>Small and marginal farmers practicing IFS can increase their net income by up to 3 to 5 times compared to mono-cropping.</p></div>
        `
    }
};

window.exploreDataPart1 = exploreDataPart1;
