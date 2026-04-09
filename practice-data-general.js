// practice-data-general.js - General agricultural practices data
const practiceDataGeneral = {
    'crop-rotation': {
        title: 'Crop Rotation',
        color: 'linear-gradient(135deg, #1b5e20, #2e7d32, #43a047)',
        icon: 'fa-sync-alt',
        badges: ['Essential', 'Soil Health', '6 Benefits'],
        intro: 'Crop rotation is an essential agricultural practice that improves soil health, boosts fertility, and manages pests by alternating crop types in a planned sequence. It reduces soil erosion, enhances nutrient cycling—particularly nitrogen fixation through legumes—and breaks disease cycles, leading to sustainable, higher-yielding, and more resilient, healthy soil.',
        content: `
            <h3><i class="fas fa-star" style="color:#f59e0b;"></i> Key Benefits for Soil Health</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fff3e0; color:#ef6c00;"><i class="fas fa-flask"></i></div>
                    <h4>Nutrient Management</h4>
                    <p>Different plants consume different nutrients and have varying root depths. Alternating crops prevents depletion and allows soil to recover.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-leaf"></i></div>
                    <h4>Nitrogen Fixation</h4>
                    <p>Planting legumes (beans, peas, soybeans, alfalfa) acts as natural fertilizer by adding nitrogen to the soil for subsequent crops.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#fce4ec; color:#c62828;"><i class="fas fa-shield-alt"></i></div>
                    <h4>Pest & Disease Control</h4>
                    <p>Rotating crops disrupts life cycles of soil-borne diseases and pests that rely on specific host plants, reducing chemical pesticide need.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e3f2fd; color:#1565c0;"><i class="fas fa-mountain"></i></div>
                    <h4>Improved Soil Structure</h4>
                    <p>Diverse root systems from different crops enhance soil structure, improving water infiltration and increasing organic matter content.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#f3e5f5; color:#7b1fa2;"><i class="fas fa-wind"></i></div>
                    <h4>Reduced Erosion</h4>
                    <p>Alternating crops with different root structures helps stabilize soil, reducing erosion risks from wind and water runoff.</p>
                </div>
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e0f2f1; color:#00695c;"><i class="fas fa-bacterium"></i></div>
                    <h4>Increased Biodiversity</h4>
                    <p>Diversified rotations promote a more diverse soil microbiome, essential for nutrient cycling and suppressing soil pathogens.</p>
                </div>
            </div>
            <h3><i class="fas fa-lightbulb" style="color:#f59e0b;"></i> Actionable Tips</h3>
            <div class="tip-list">
                <div class="tip-card">
                    <div class="tip-number" style="background:#e8f5e9; color:#2e7d32;">1</div>
                    <div>
                        <h4>Plan a 3-4 Year Rotation</h4>
                        <p>Avoid planting the same crop family in the same spot for 3-4 years. This gives soil time to recover and breaks pest cycles completely.</p>
                    </div>
                </div>
                <!-- ... other tips ... -->
            </div>
        `
    },
    'intercropping': {
        title: 'Intercropping',
        color: 'linear-gradient(135deg, #e65100, #ef6c00, #ff9800)',
        icon: 'fa-columns',
        badges: ['Intermediate', 'Efficiency', 'Space Optimization'],
        intro: 'Intercropping is the practice of growing two or more crops simultaneously in the same field. It maximizes land use, reduces risk, improves biodiversity, and can significantly increase total farm output.',
        content: `
            <h3><i class="fas fa-star" style="color:#f59e0b;"></i> Key Benefits</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-expand-arrows-alt"></i></div>
                    <h4>Maximum Land Use</h4>
                    <p>Utilize every square meter by combining tall and short crops, deep and shallow roots together.</p>
                </div>
                <!-- ... other benefits ... -->
            </div>
        `
    },
    'agroforestry': {
        title: 'Agroforestry',
        color: 'linear-gradient(135deg, #0d47a1, #1565c0, #1976d2)',
        icon: 'fa-tree',
        badges: ['Advanced', 'Ecosystem', 'Long-term'],
        intro: 'Agroforestry integrates trees and shrubs with crops and/or livestock on the same land. It creates sustainable, diverse, and productive land-use systems that provide food, timber, fuel, and ecosystem services.',
        content: `
            <h3><i class="fas fa-star" style="color:#f59e0b;"></i> Key Benefits</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-cloud"></i></div>
                    <h4>Carbon Sequestration</h4>
                    <p>Trees absorb CO₂ and help combat climate change while providing shade and windbreaks.</p>
                </div>
                <!-- ... other benefits ... -->
            </div>
        `
    },
    'biocontrol': {
        title: 'Biological Pest Control',
        color: 'linear-gradient(135deg, #4a148c, #7b1fa2, #9c27b0)',
        icon: 'fa-bug',
        badges: ['Basic', 'Eco-friendly', 'IPM'],
        intro: 'Bio-control uses natural enemies — predators, parasitoids, and microbial agents — to manage crop pests. It is a core component of Integrated Pest Management (IPM), reducing chemical pesticide use while maintaining ecological balance.',
        content: `
            <h3><i class="fas fa-star" style="color:#f59e0b;"></i> Bio-Control Methods</h3>
            <div class="benefit-grid">
                <div class="benefit-card">
                    <div class="benefit-icon" style="background:#e8f5e9; color:#2e7d32;"><i class="fas fa-spider"></i></div>
                    <h4>Predatory Insects</h4>
                    <p>Ladybugs eat aphids (50-60/day). Lacewings, ground beetles, and spiders are natural pest controllers.</p>
                </div>
            </div>
        `
    }
};

window.practiceDataGeneral = practiceDataGeneral;
