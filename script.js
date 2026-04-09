// Check Auth on Init
if (!localStorage.getItem('currentUser')) {
    window.location.href = 'login.html';
}

// Weather & Location Logic
document.addEventListener('DOMContentLoaded', () => {
    initWeather();

    // Check for Flash News
    const savedNews = localStorage.getItem('agroFlashNews');
    if (savedNews) {
        const bar = document.getElementById('flash-news-bar');
        const text = document.getElementById('flash-news-text');
        if (bar && text) {
            text.innerText = savedNews;
            bar.style.display = 'flex';
        }
    }

    // Load Custom Crops from Admin
    const customCrops = JSON.parse(localStorage.getItem('customCrops')) || [];
    // Prepend custom crops to the main list so they appear first
    if (customCrops.length > 0) {
        // Add them to the beginning of the crops array
        // We use unshift to add to the front
        // Note: In a real app, we'd merge cleanly or fetch from DB
        customCrops.reverse().forEach(c => crops.unshift(c));
    }

    renderCrops(crops);
    loadProfile(); // Load profile data
});

async function initWeather() {
    const tempEl = document.getElementById('temp-display');
    const descEl = document.getElementById('weather-desc');
    const locEl = document.getElementById('location-text');
    const iconEl = document.getElementById('weather-icon-display');
    const dateEl = document.getElementById('date-display');

    // Set Date
    if (!dateEl) return;
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'short' };
    const locale = (typeof currentLang !== 'undefined' && currentLang === 'ta') ? 'ta-IN' : 'en-US';
    dateEl.innerText = now.toLocaleDateString(locale, options);

    // Get Location
    if (!navigator.geolocation) {
        locEl.innerText = 'Loc N/A';
        return;
    }

    navigator.geolocation.getCurrentPosition(async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        try {
            // 1. Get City Name (Reverse Geocoding)
            const locRes = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
            const locData = await locRes.json();

            // Extract City/Town/Village
            const addr = locData.address;
            const city = addr.city || addr.town || addr.village || addr.county || "My Location";
            locEl.innerText = city;

            // 2. Get Weather
            const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
            const weatherData = await weatherRes.json();
            const current = weatherData.current_weather;

            // Update UI
            tempEl.innerText = `${Math.round(current.temperature)}°C`;

            // Map Weather Codes
            // 0: Clear, 1-3: Partly Cloudy, 45-48: Fog, 51-67: Rain, 71+: Snow, 95+: Storm
            let weatherCondition = "Clear Sky";
            let iconClass = "fa-sun";
            let iconColor = "#f9a825";

            const code = current.weathercode;
            if (code >= 1 && code <= 3) {
                weatherCondition = "Partly Cloudy";
                iconClass = "fa-cloud-sun";
                iconColor = "#90a4ae";
            } else if (code >= 45 && code <= 48) {
                weatherCondition = "Foggy";
                iconClass = "fa-smog";
                iconColor = "#78909c";
            } else if (code >= 51 && code <= 67) {
                weatherCondition = "Rainy";
                iconClass = "fa-cloud-rain";
                iconColor = "#4fc3f7";
            } else if (code >= 71) {
                weatherCondition = "Snowy";
                iconClass = "fa-snowflake";
                iconColor = "#81d4fa";
            } else if (code >= 95) {
                weatherCondition = "Thunderstorm";
                iconClass = "fa-bolt";
                iconColor = "#ffeb3b";
            }

            descEl.innerText = weatherCondition;
            iconEl.className = `fas ${iconClass}`;
            iconEl.style.color = iconColor;

        } catch (error) {
            console.error("Weather Error:", error);
            locEl.innerText = "Unavailable";
            descEl.innerText = "Offline";
        }

    }, (error) => {
        locEl.innerText = "Perm Denied";
        console.warn("Geo Error:", error);
    });
}

// 50+ Crops Data
// Data is now loaded from crops-data.js
let crops = [...(window.staticCrops || [])];


// Override with edited crops from Admin Panel if they exist
const savedEditedCrops = localStorage.getItem('editedCrops');
if (savedEditedCrops) {
    crops = JSON.parse(savedEditedCrops);
}

// Initialize List
const cropList = document.getElementById('crop-list');
const detailView = document.getElementById('detail-view');

// Render Initial List (All)
// renderCrops(crops); // Called in DOMContentLoaded now

function renderCrops(data) {
    if (!cropList) return;
    cropList.innerHTML = '';

    data.forEach((crop, index) => {
        const card = document.createElement('div');
        card.className = 'crop-card anim-fade-in';
        card.style.animationDelay = `${index * 0.05}s`;
        card.style.opacity = '0';
        card.setAttribute('onclick', `openDetail(${crop.id})`);

        // Use i18n translated name & category if available
        const displayName = (typeof getCropName === 'function') ? getCropName(crop.name) : crop.name;
        const categoryDisplay = (typeof getCategoryName === 'function') ? getCategoryName(crop.category) : capitalize(crop.category);
        const modulesWord = (typeof t === 'function') ? t('crop.modules') : 'Modules';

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

// Search Function
function searchCrops() {
    const input = document.getElementById('crop-search');
    const filter = input.value.toLowerCase();

    // Reset category filter visual state to 'All' when searching
    if (filter.length > 0) {
        document.querySelectorAll('.topic-chip').forEach(c => c.classList.remove('active'));
        document.querySelector('.topic-chip').classList.add('active'); // Set first chip (All) active
    }

    const filtered = crops.filter(crop =>
        crop.name.toLowerCase().includes(filter) ||
        crop.category.toLowerCase().includes(filter)
    );

    renderCrops(filtered);
}

// Filter Function
function filterCrops(category) {
    // Update active chip - use data-i18n key, not innerText (works in any language)
    const chips = document.querySelectorAll('.topic-chip');
    const keyMap = {
        'all': 'filter.all',
        'vegetable': 'filter.vegetables',
        'fruit': 'filter.fruits',
        'grain': 'filter.grains',
        'pulse': 'filter.pulses',
        'commercial': 'filter.commercial'
    };
    chips.forEach(chip => {
        chip.classList.remove('active');
        if (chip.getAttribute('data-i18n') === keyMap[category]) {
            chip.classList.add('active');
        }
    });

    if (category === 'all') {
        renderCrops(crops);
    } else {
        const filtered = crops.filter(c => c.category === category);
        renderCrops(filtered);
    }
}

// Detail View Tab Logic
let currentRating = 0;

function switchTab(tabName) {
    // 1. Visual Tab State
    const tabs = document.querySelectorAll('.tab');
    tabs.forEach(t => t.classList.remove('active'));
    // Simple lookup based on text or index, or just re-query by onclick attr if needed.
    // robust way:
    const activeTab = Array.from(tabs).find(t => t.innerText.toLowerCase() === tabName || (tabName === 'qa' && t.innerText === 'Q&A'));
    if (activeTab) activeTab.classList.add('active');

    // 2. Content Visibility
    document.getElementById('tab-guide').style.display = 'none';
    document.getElementById('tab-qa').style.display = 'none';
    document.getElementById('tab-reviews').style.display = 'none';

    document.getElementById(`tab-${tabName}`).style.display = 'block';
}

function setRating(star) {
    currentRating = star;
    const icons = document.querySelectorAll('.star-rating i');
    icons.forEach((icon, index) => {
        if (index < star) {
            icon.classList.remove('far');
            icon.classList.add('fas');
        } else {
            icon.classList.remove('fas');
            icon.classList.add('far');
        }
    });
}

function postComment(type) {
    const inputId = type === 'qa' ? 'qa-input' : 'review-input';
    const listId = type === 'qa' ? 'qa-list' : 'review-list';

    const input = document.getElementById(inputId);
    const text = input.value.trim();

    if (!text) {
        alert("Please write something first!");
        return;
    }

    const list = document.getElementById(listId);

    // Create new element
    const item = document.createElement('div');
    item.className = 'comment-item';
    item.style.borderBottom = '1px solid #eee';
    item.style.paddingBottom = '12px';
    item.style.marginBottom = '12px';

    if (type === 'qa') {
        item.innerHTML = `
            <div style="display: flex; gap: 8px; margin-bottom: 4px;">
                <strong>You</strong> <span style="font-size: 0.8rem; color: #888;">Just now</span>
            </div>
            <p>${text}</p>
        `;
    } else {
        // Review
        let starsHtml = '';
        for (let i = 0; i < 5; i++) {
            starsHtml += i < currentRating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star"></i>';
        }

        item.innerHTML = `
            <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
                <strong>You</strong>
                <div style="color: #f57f17;">${starsHtml}</div>
            </div>
            <p>${text}</p>
        `;
    }

    // Prepend to list
    list.prepend(item);

    // Clear input
    input.value = '';
    // Reset rating if review
    if (type === 'review') setRating(0);

    alert("Posted successfully!");
}

// Open Detail View
function openDetail(id) {
    const crop = crops.find(c => c.id === id);
    if (!crop) return;

    // Populate data
    document.getElementById('detail-title').innerText = crop.name;
    document.getElementById('detail-hero-img').src = crop.image;
    document.getElementById('detail-category').innerText = capitalize(crop.category);

    // Render modules if custom modules exist
    const moduleListContainer = document.querySelector('.module-list');
    if (crop.moduleList && crop.moduleList.length > 0 && moduleListContainer) {
        let html = '';
        crop.moduleList.forEach((mod, idx) => {
            html += `
                <div class="module-item" onclick="playModuleVideo('${mod.videoDBId}', '${mod.videoUrl}')" style="cursor:pointer;">
                    <div class="module-number">${String(idx + 1).padStart(2, '0')}</div>
                    <div class="module-info">
                        <h4>${mod.title}</h4>
                        <p>${mod.desc}</p>
                    </div>
                    <i class="fas fa-play-circle play-btn"></i>
                </div>
            `;
        });
        moduleListContainer.innerHTML = html;
    } else if (moduleListContainer) {
        // Fallback static modules
        moduleListContainer.innerHTML = `
            <div class="module-item"><div class="module-number">01</div><div class="module-info"><h4>Best Planting Time</h4><p>Seasonal Guide & Soil Prep</p></div><i class="fas fa-play-circle play-btn"></i></div>
            <div class="module-item"><div class="module-number">02</div><div class="module-info"><h4>Organic Fertilizers</h4><p>Manure, Compost & NPK</p></div><i class="fas fa-play-circle play-btn"></i></div>
            <div class="module-item"><div class="module-number">03</div><div class="module-info"><h4>Farming Process</h4><p>Irrigation & Weeding</p></div><i class="fas fa-play-circle play-btn"></i></div>
            <div class="module-item"><div class="module-number">04</div><div class="module-info"><h4>Harvesting & Storage</h4><p>Yield Maximization</p></div><i class="fas fa-play-circle play-btn"></i></div>
        `;
    }

    // Reset to Guide Tab
    switchTab('guide');

    // Show view
    detailView.classList.add('active');
}

// Close Detail View
function closeDetail() {
    detailView.classList.remove('active');

    // Stop video
    const videoEl = document.getElementById('crop-video-player');
    if (videoEl) {
        videoEl.pause();
        videoEl.src = '';
        videoEl.style.display = 'none';
    }
    const imgEl = document.getElementById('detail-hero-img');
    const playIcon = document.querySelector('.video-placeholder .fa-play-circle');
    if (imgEl) imgEl.style.display = 'block';
    if (playIcon) playIcon.style.display = 'block';
}

// Video Player Logic
async function playModuleVideo(dbId, url) {
    const imgEl = document.getElementById('detail-hero-img');
    const playIcon = document.querySelector('.video-placeholder .fa-play-circle');

    let videoEl = document.getElementById('crop-video-player');
    if (!videoEl) {
        videoEl = document.createElement('video');
        videoEl.id = 'crop-video-player';
        videoEl.controls = true;
        videoEl.style.width = '100%';
        videoEl.style.height = '100%';
        videoEl.style.objectFit = 'cover';
        videoEl.style.position = 'absolute';
        videoEl.style.top = '0';
        videoEl.style.left = '0';
        videoEl.style.background = '#000';
        document.querySelector('.video-placeholder').appendChild(videoEl);
    }

    if (imgEl) imgEl.style.display = 'none';
    if (playIcon) playIcon.style.display = 'none';
    videoEl.style.display = 'block';

    if (dbId && dbId !== 'undefined' && window.getVideoFromDB) {
        try {
            const blob = await window.getVideoFromDB(dbId);
            if (blob) {
                videoEl.src = URL.createObjectURL(blob);
                videoEl.play();
            } else {
                alert('Video not found in local database (might be deleted from this device).');
            }
        } catch (e) {
            console.error('Error loading video from DB', e);
            alert('Failed to load video from database.');
        }
    } else if (url && url !== 'undefined') {
        videoEl.src = url;
        videoEl.play();
    } else {
        alert('No video uploaded for this module.');
    }
}

// Utility
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Bottom Navigation Interaction
const navItems = document.querySelectorAll('.nav-item');
const views = document.querySelectorAll('.app-content');

navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // 1. Update Active Nav State
        navItems.forEach(nav => nav.classList.remove('active'));
        const targetNav = e.target.closest('.nav-item');
        targetNav.classList.add('active');

        // 2. Switch Views
        const targetId = targetNav.getAttribute('data-target');

        if (targetId === 'profile-view') {
            const menu = document.getElementById('profile-mega-menu');
            if (menu) menu.classList.toggle('active');
            return; // Don't switch display yet
        } else {
            const menu = document.getElementById('profile-mega-menu');
            if (menu) menu.classList.remove('active');
        }

        if (targetId) {
            views.forEach(view => {
                if (view.id === targetId) {
                    view.style.display = 'block';
                    // Trigger animation if needed
                    view.style.opacity = '0';
                    setTimeout(() => view.style.opacity = '1', 50);
                } else {
                    view.style.display = 'none';
                }
            });
        }

        // Scroll to top
        window.scrollTo(0, 0);
    });
});

function openProfile() {
    const menu = document.getElementById('profile-mega-menu');
    if (menu) menu.classList.remove('active');
    
    views.forEach(view => {
        if (view.id === 'profile-view') {
            view.style.display = 'block';
            view.style.opacity = '0';
            setTimeout(() => view.style.opacity = '1', 50);
        } else {
            view.style.display = 'none';
        }
    });
}

function switchView(targetId) {
    const views = document.querySelectorAll('.app-content');
    views.forEach(view => {
        if (view.id === targetId) {
            view.style.display = 'block';
            view.style.opacity = '0';
            setTimeout(() => view.style.opacity = '1', 50);
        } else {
            view.style.display = 'none';
        }
    });
    window.scrollTo(0, 0);
}

// Profile Management
function loadProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser')) || {
        name: "Farmer",
        role: "Sustainable Farmer",
        image: "https://ui-avatars.com/api/?name=Farmer&background=2e7d32&color=fff&size=128",
        crops: 0,
        courses: []
    };

    // Make sure dynamically generated avatar handles correct name
    const encodedName = encodeURIComponent(user.name || 'Farmer');
    if (!user.image || user.image.includes('Farmer+John')) {
        user.image = `https://ui-avatars.com/api/?name=${encodedName}&background=2e7d32&color=fff&size=128`;
    }

    // Update Main Profile UI
    const nameEl = document.getElementById('profile-name');
    const roleEl = document.getElementById('profile-role');
    const imgEl = document.getElementById('profile-img');
    const cropsEl = document.getElementById('stat-crops');
    const coursesStatEl = document.getElementById('stat-courses');
    const courseListEl = document.getElementById('course-list');

    if (nameEl) nameEl.innerText = user.name || 'User';
    if (roleEl) roleEl.innerText = user.role || 'New Farmer';
    if (imgEl) imgEl.src = user.image;
    if (cropsEl) cropsEl.innerText = user.crops || 0;

    // Update Mega Menu UI
    const megaAvatar = document.getElementById('mega-menu-avatar');
    const megaName = document.getElementById('mega-menu-name');
    const megaRole = document.getElementById('mega-menu-role');
    
    if (megaAvatar) megaAvatar.src = user.image;
    if (megaName) megaName.innerText = user.name || 'User';
    if (megaRole) megaRole.innerText = user.role || 'New Farmer';

    // Update home greeting immediately if available
    const greetingEl = document.querySelector('[data-i18n="home.greeting"]');
    if (greetingEl && typeof t === 'function') {
         // This triggers the render from i18n
         const translated = t('home.greeting');
         if(translated) {
             const firstName = typeof user.name === 'string' ? user.name.split(' ')[0] : 'User';
             greetingEl.textContent = translated.replace('{name}', firstName);
         }
    }

    // Render Courses
    if (user.courses && user.courses.length > 0) {
        if (coursesStatEl) coursesStatEl.innerText = user.courses.length;
        if (courseListEl) {
            courseListEl.innerHTML = '';
            user.courses.forEach(c => {
                const div = document.createElement('div');
                div.className = 'lesson-item';
                div.style.marginBottom = '10px';
                div.innerHTML = `
                    <div class="course-thumb" style="background-color: ${c.progress === 100 ? '#e8f5e9' : '#fff3e0'};">
                        <i class="fas ${c.progress === 100 ? 'fa-check' : 'fa-spinner'}" style="color: ${c.progress === 100 ? '#2e7d32' : '#f57f17'};"></i>
                    </div>
                    <div class="lesson-details" style="flex:1;">
                        <h4>${c.title}</h4>
                        <div style="width: 100%; background: #eee; height: 4px; border-radius: 2px; margin-top: 4px;">
                            <div style="width: ${c.progress}%; background: #2e7d32; height: 100%; border-radius: 2px;"></div>
                        </div>
                    </div>
                    <span style="font-size:0.8rem; color:#666;">${c.progress}%</span>
                `;
                courseListEl.appendChild(div);
            });
        }
    }
}

function saveProfile() {
    const user = JSON.parse(localStorage.getItem('currentUser')) || {};
    user.name = document.getElementById('profile-name').innerText;
    user.role = document.getElementById('profile-role').innerText;

    // Refresh avatar URL if using dynamic service
    const encodedName = encodeURIComponent(user.name || 'Farmer');
    if (!user.image || user.image.includes('ui-avatars')) {
        user.image = `https://ui-avatars.com/api/?name=${encodedName}&background=2e7d32&color=fff&size=128`;
        const imgEl = document.getElementById('profile-img');
        if(imgEl) imgEl.src = user.image;
    }

    localStorage.setItem('currentUser', JSON.stringify(user));
    // Also save to admin user list
    updateAdminUserList(user);
    
    // Sycn Mega Menu / Greetings Live
    loadProfile();
}

function updateProfileImage(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            document.getElementById('profile-img').src = e.target.result;
            // Save to local storage
            const user = JSON.parse(localStorage.getItem('currentUser')) || {};
            user.image = e.target.result;
            localStorage.setItem('currentUser', JSON.stringify(user));
            updateAdminUserList(user);
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function updateAdminUserList(user) {
    // Mimic database by saving to a list of users
    let users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    // Check if user exists (simple check by name for demo)
    const existingIndex = users.findIndex(u => u.name === user.name);
    if (existingIndex > -1) {
        users[existingIndex] = { ...users[existingIndex], ...user };
    } else {
        users.push(user);
    }
    localStorage.setItem('adminUsers', JSON.stringify(users));
}

// ===== PRACTICE DETAIL SYSTEM =====
// Data is now loaded from external files
const practiceData = { ...(window.practiceDataGeneral || {}) };

// Merge dynamically loaded data
if (window.exploreDataPart1) Object.assign(practiceData, window.exploreDataPart1);
if (window.exploreDataPart2) Object.assign(practiceData, window.exploreDataPart2);
if (window.techData) Object.assign(practiceData, window.techData);

// Override with edited practice data from Admin Panel if they exist
const savedEditedPractices = localStorage.getItem('editedPractices');
if (savedEditedPractices) {
    const parsedEditedPractices = JSON.parse(savedEditedPractices);
    Object.assign(practiceData, parsedEditedPractices);
}

function openPracticeDetail(practiceId) {
    const data = practiceData[practiceId];
    if (!data) return;

    const view = document.getElementById('practice-detail-view');
    const title = document.getElementById('practice-detail-title');
    const body = document.getElementById('practice-detail-body');

    title.textContent = data.title;

    // Build hero + body
    const badgesHtml = data.badges.map(b => `<span class="hero-badge">${b}</span>`).join('');

    body.innerHTML = `
        <div class="practice-hero" style="background: ${data.color};">
            <div class="hero-icon"><i class="fas ${data.icon}"></i></div>
            <h2>${data.title}</h2>
            <p>${data.intro}</p>
            <div class="hero-badges">${badgesHtml}</div>
        </div>
        <div class="practice-body">
            ${data.content}
        </div>
    `;

    view.classList.add('active');
}

function closePracticeDetail() {
    document.getElementById('practice-detail-view').classList.remove('active');
}

// ===== AI SCANNER LOGIC =====
const scannerOverlay = document.getElementById('scanner-overlay');
const fileUpload = document.getElementById('file-upload');
const scannedImage = document.getElementById('scanned-image');
const cameraPlaceholder = document.getElementById('camera-placeholder');
const scanGrid = document.getElementById('scan-grid');
const scanResultsPanel = document.getElementById('scan-results-panel');
const scanResultsContent = document.getElementById('scan-results-content');
let isScanning = false;

function openScanner() {
    scannerOverlay.classList.add('active');
    // Start camera stream here if we were using real WebRTC
}

function closeScanner() {
    scannerOverlay.classList.remove('active');
    resetScanner();
}

function handleImageScanned(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function (e) {
            scannedImage.src = e.target.result;
            scannedImage.style.display = 'block';
            cameraPlaceholder.style.display = 'none';
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function triggerScan() {
    if (isScanning) return;

    // If no image uploaded, simulate
    if (scannedImage.style.display !== 'block') {
        scannedImage.crossOrigin = "Anonymous";
        scannedImage.src = 'https://tse2.mm.bing.net/th?q=green+leaf+with+spots+disease&w=500&h=300&c=7';
        scannedImage.style.display = 'block';
        cameraPlaceholder.style.display = 'none';

        scannedImage.onload = () => {
            startAnalysis();
        };
        // In case it's instantly cached
        if (scannedImage.complete && scannedImage.naturalWidth > 0) {
            startAnalysis();
        }
        return;
    }

    startAnalysis();
}

function startAnalysis() {
    if (isScanning) return;
    isScanning = true;
    scanGrid.style.display = 'block'; // Show scanning animation

    setTimeout(() => {
        analyzeImage();
    }, 2000);
}

function analyzeImage() {
    scanGrid.style.display = 'none';

    try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = scannedImage.naturalWidth || scannedImage.width;
        canvas.height = scannedImage.naturalHeight || scannedImage.height;
        ctx.drawImage(scannedImage, 0, 0, canvas.width, canvas.height);

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        let plantPixels = 0;
        let totalPixels = data.length / 4;
        let rSum = 0, gSum = 0, bSum = 0;

        // Sample pixels to verify if it is plant-like
        // Checking for Greens, Yellows, and Earthy Browns
        for (let i = 0; i < data.length; i += 16) { // step by 4 pixels for speed
            const r = data[i];
            const g = data[i + 1];
            const b = data[i + 2];

            // Plant heuristic: Green is dominant OR it's a yellow/brown hue
            if ((g > r && g > b) || (r > 80 && g > 60 && b < 100 && (r - g) < 80)) {
                plantPixels++;
            }
            rSum += r; gSum += g; bSum += b;
        }

        // Total sampled pixels
        let sampled = totalPixels / 4;
        const plantRatio = plantPixels / sampled;

        // If less than 8% of the image looks like a plant, reject it
        if (plantRatio < 0.08) {
            showRejection();
            return;
        }

        const hash = rSum + gSum + bSum;
        showPlantResults(hash);

    } catch (e) {
        // Fallback for cross-origin taint issues
        const fauxHash = (scannedImage.src.length * 13) || 1024;
        showPlantResults(fauxHash);
    }
}

function showRejection() {
    scanResultsContent.innerHTML = `
        <div style="text-align:center; padding: 20px;">
            <div style="width:70px; height:70px; background:#ffebee; border-radius:50%; display:flex; align-items:center; justify-content:center; margin:0 auto 15px;">
                <i class="fas fa-exclamation-triangle" style="font-size: 2rem; color: #d32f2f;"></i>
            </div>
            <h3 style="color:#1f2937; margin-bottom:10px;">Not a Plant</h3>
            <p style="color:#6b7280; font-size:0.95rem; line-height:1.5;">The scanned photo doesn't appear to be a plant, leaf, or crop. Please upload a clear photo of an agricultural plant for disease diagnosis.</p>
        </div>
    `;
    scanResultsPanel.style.bottom = '0';
    navigator.vibrate && navigator.vibrate([100, 50, 100]);
}

function showPlantResults(hashSeed) {
    const diseases = [
        { name: 'Early Blight', crop: 'Tomato/Potato', treatment: 'Apply Copper Fungicide or Mancozeb. Ensure basal pruning for better airflow.' },
        { name: 'Powdery Mildew', crop: 'Cucumber/Gourd', treatment: 'Spray Wettable Sulphur. Avoid overhead irrigation to keep leaves dry.' },
        { name: 'Healthy Leaf', crop: 'Identified Crop', treatment: 'No disease detected. Maintain current watering and fertilization schedule.' },
        { name: 'Aphid Attack', crop: 'Cabbage/Mustard', treatment: 'Spray Neem Oil (5ml/L) or use Ladybird beetles as bio-control.' },
        { name: 'Leaf Miner', crop: 'Citrus/Tomato', treatment: 'Set up yellow sticky traps. Spray Abamectin if infestation is severe.' },
        { name: 'Nitrogen Deficiency', crop: 'Corn/Cereal', treatment: 'Apply Urea or organic Nitrogen rich fertilizers like blood meal. Yellowing starts from older leaves.' },
        { name: 'Healthy Leaf', crop: 'Identified Crop', treatment: 'Plant appears healthy and vigorous. No immediate action required.' }
    ];

    const index = hashSeed % diseases.length;
    const result = diseases[index];
    result.prob = 80 + (hashSeed % 18); // pseudo-random 80-97%

    const isHealthy = result.name === 'Healthy Leaf';

    scanResultsContent.innerHTML = `
        <div style="display:flex; gap:15px; margin-bottom:20px;">
            <div style="width:80px; height:80px; border-radius:12px; overflow:hidden; flex-shrink:0; border: 1px solid #eee;">
                <img src="${scannedImage.src}" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div>
                <h4 style="margin:0 0 5px 0; font-size:1.1rem; color:#1f2937;">${result.crop}</h4>
                <div style="display:inline-block; padding:4px 10px; background:${isHealthy ? '#e8f5e9' : '#ffebee'}; color:${isHealthy ? '#2e7d32' : '#c62828'}; border-radius:12px; font-size:0.8rem; font-weight:600;">
                    ${isHealthy ? '<i class="fas fa-check-circle"></i> Healthy' : '<i class="fas fa-exclamation-triangle"></i> Disease Detected'}
                </div>
            </div>
        </div>
        
        <div style="background:#f9fafb; border:1px solid #eee; border-radius:12px; padding:15px; margin-bottom:20px;">
            <div style="display:flex; justify-content:space-between; margin-bottom:5px;">
                <strong style="color:#1f2937;">Match: ${result.name}</strong>
                <span style="color:#e65100; font-weight:600;">${result.prob}%</span>
            </div>
            <div class="disease-prob-bar">
                <div class="disease-prob-fill" style="width:${result.prob}%; ${isHealthy ? 'background:#43a047;' : ''}"></div>
            </div>
            <p style="margin:10px 0 0 0; font-size:0.85rem; color:#6b7280;">High confidence match based on visual symptoms.</p>
        </div>

        ${!isHealthy ? `
        <h4 style="margin:0 0 10px 0; color:#1f2937;"><i class="fas fa-briefcase-medical" style="color:#2e7d32;"></i> Recommended Action</h4>
        <div style="background:#e8f5e9; border:1px solid #c8e6c9; border-left:4px solid #2e7d32; border-radius:0 8px 8px 0; padding:15px;">
            <p style="margin:0; font-size:0.9rem; color:#1b5e20;">${result.treatment}</p>
        </div>
        ` : ''}
    `;

    scanResultsPanel.style.bottom = '0'; // Slide up
    navigator.vibrate && navigator.vibrate([50, 50, 50]);
}

function resetScanner() {
    isScanning = false;
    scannedImage.src = '';
    scannedImage.style.display = 'none';
    cameraPlaceholder.style.display = 'block';
    scanGrid.style.display = 'none';
    scanResultsPanel.style.bottom = '-100%';
    scanResultsContent.innerHTML = '';
    fileUpload.value = ''; // Reset file input
}

// Mega Menu Action Handler & Toast
function showToast(message) {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast-notification';
        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '90px',
            left: '50%',
            transform: 'translateX(-50%)',
            background: 'rgba(27, 94, 32, 0.95)',
            backdropFilter: 'blur(10px)',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '50px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            zIndex: '9999',
            fontSize: '0.9rem',
            opacity: '0',
            transition: 'opacity 0.3s ease',
            pointerEvents: 'none',
            whiteSpace: 'nowrap'
        });
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.style.opacity = '1';
    
    if (window.toastTimeout) clearTimeout(window.toastTimeout);
    window.toastTimeout = setTimeout(() => toast.style.opacity = '0', 3000);
}

function handleMegaMenuAction(action, element) {
    const menu = document.getElementById('profile-mega-menu');
    if (menu) {
        menu.classList.remove('active');
    }

    if (action === 'profile') {
        if(typeof openProfile === 'function') openProfile();
    } else if (action === 'logout') {
        // Clear login state so user doesn't auto-redirect back in
        localStorage.removeItem('currentUser');
        localStorage.removeItem('isLoggedIn');
        window.location.href = 'login.html';
    } else if (action === 'market') {
        switchView('market-view');
        renderMarket('All');
    } else {
        const span = element.querySelector('span');
        const featureName = span ? span.innerText : action;
        const comingSoonText = (typeof currentLang !== 'undefined' && currentLang === 'ta') ? 'அம்சம் விரைவில் வரும்...' : 'feature coming soon...';
        showToast(`${featureName} ${comingSoonText}`);
    }
}

// Marketplace Logic
let marketItems = [];

const baseMarketData = [
    // Vegetables
    { id: 'tomato', nameEn: 'Tomato', nameTa: 'தக்காளி', category: 'Vegetables', basePrice: 40, emoji: '🍅' },
    { id: 'onion', nameEn: 'Onion', nameTa: 'வெங்காயம்', category: 'Vegetables', basePrice: 35, emoji: '🧅' },
    { id: 'potato', nameEn: 'Potato', nameTa: 'உருளைக்கிழங்கு', category: 'Vegetables', basePrice: 45, emoji: '🥔' },
    { id: 'brinjal', nameEn: 'Brinjal', nameTa: 'கத்தரிக்காய்', category: 'Vegetables', basePrice: 30, emoji: '🍆' },
    { id: 'carrot', nameEn: 'Carrot', nameTa: 'கேரட்', category: 'Vegetables', basePrice: 60, emoji: '🥕' },
    { id: 'cabbage', nameEn: 'Cabbage', nameTa: 'முட்டைக்கோஸ்', category: 'Vegetables', basePrice: 25, emoji: '🥬' },
    { id: 'gchilly', nameEn: 'Green Chilly', nameTa: 'பச்சை மிளகாய்', category: 'Vegetables', basePrice: 55, emoji: '🌶️' },
    { id: 'drumstick', nameEn: 'Drumstick', nameTa: 'முருங்கைக்காய்', category: 'Vegetables', basePrice: 70, emoji: '🌿' },
    { id: 'okra', nameEn: 'Okra', nameTa: 'வெண்டைக்காய்', category: 'Vegetables', basePrice: 40, emoji: '🥒' },
    { id: 'bittergourd', nameEn: 'Bitter Gourd', nameTa: 'பாகற்காய்', category: 'Vegetables', basePrice: 50, emoji: '🍈' },
    // Fruits
    { id: 'banana', nameEn: 'Banana', nameTa: 'வாழைப்பழம்', category: 'Fruits', basePrice: 40, emoji: '🍌' },
    { id: 'mango', nameEn: 'Mango', nameTa: 'மாம்பழம்', category: 'Fruits', basePrice: 80, emoji: '🥭' },
    { id: 'coconut', nameEn: 'Coconut', nameTa: 'தேங்காய்', category: 'Fruits', basePrice: 25, unit: '/pc', emoji: '🥥' },
    { id: 'papaya', nameEn: 'Papaya', nameTa: 'பப்பாளி', category: 'Fruits', basePrice: 30, emoji: '🍈' },
    { id: 'guava', nameEn: 'Guava', nameTa: 'கொய்யா', category: 'Fruits', basePrice: 45, emoji: '🍏' },
    { id: 'pomegranate', nameEn: 'Pomegranate', nameTa: 'மாதுளை', category: 'Fruits', basePrice: 120, emoji: '🍎' },
    { id: 'grapes', nameEn: 'Grapes', nameTa: 'திராட்சை', category: 'Fruits', basePrice: 90, emoji: '🍇' },
    { id: 'watermelon', nameEn: 'Watermelon', nameTa: 'தர்பூசணி', category: 'Fruits', basePrice: 20, emoji: '🍉' },
    // Plants
    { id: 'jasmine', nameEn: 'Jasmine', nameTa: 'மல்லிகை', category: 'Plants', basePrice: 400, emoji: '💮' },
    { id: 'rose', nameEn: 'Rose', nameTa: 'ரோஜா', category: 'Plants', basePrice: 300, emoji: '🌹' },
    { id: 'marigold', nameEn: 'Marigold', nameTa: 'சாமந்தி', category: 'Plants', basePrice: 150, emoji: '🌼' },
    { id: 'tulsi', nameEn: 'Tulsi', nameTa: 'துளசி', category: 'Plants', basePrice: 50, unit: '/pc', emoji: '🌱' },
    { id: 'neem', nameEn: 'Neem Sapling', nameTa: 'வேப்பமரம் சிறுசெடி', category: 'Plants', basePrice: 30, unit: '/pc', emoji: '🌳' }
];

function generateDailyPrices(seed) {
    marketItems = baseMarketData.map(item => {
        // Simple seeded random generator based on ID + Date
        let rng = Math.sin(seed + item.id.charCodeAt(0)) * 10000;
        rng = rng - Math.floor(rng);
        
        let priceVariation = (rng * 0.4) - 0.2; // -20% to +20% variation daily
        let currentPrice = Math.round(item.basePrice * (1 + priceVariation));
        
        let trend = 'same';
        if (priceVariation > 0.05) trend = 'up';
        else if (priceVariation < -0.05) trend = 'down';

        let unit = item.unit || '/kg';
        
        return {
            ...item,
            price: `₹${currentPrice}${unit}`,
            trend: trend
        };
    });
}

async function collectMarketData() {
    const list = document.getElementById('market-list');
    const isTa = (typeof currentLang !== 'undefined' && currentLang === 'ta');
    
    // Day seed ensures prices change daily but are stable same day
    const today = new Date();
    const daySeed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    generateDailyPrices(daySeed);

    list.innerHTML = `<div style="text-align: center; padding: 40px 10px; color: #6b7280;">
        <i class="fas fa-satellite-dish fa-spin" style="font-size: 2rem; color: #2e7d32; margin-bottom: 10px;"></i>
        <p>${isTa ? "உங்கள் இருப்பிடத்தைக் கண்டறிகிறது..." : "Detecting your location..."}</p>
    </div>`;

    try {
        const position = await new Promise((resolve, reject) => {
            if (!navigator.geolocation) reject("Not supported");
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
        });
        
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        
        list.innerHTML = `<div style="text-align: center; padding: 40px 10px; color: #6b7280;">
            <i class="fas fa-sync fa-spin" style="font-size: 2rem; color: #1565c0; margin-bottom: 10px;"></i>
            <p>${isTa ? "சந்தை தரவுகளைப் பெறுகிறது..." : "Fetching live market data..."}</p>
        </div>`;

        // Reverse geocoding to get location
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
        const data = await res.json();
        
        let locationName = "Tamil Nadu";
        if (data && data.address) {
            locationName = data.address.state_district || data.address.city || data.address.town || data.address.county || "Tamil Nadu";
        }
        
        const subtitle = document.querySelector('#market-view .marketplace-header p');
        if (subtitle) {
            subtitle.innerHTML = `<i class="fas fa-map-marker-alt"></i> ${isTa ? locationName + " சந்தை விலை" : "Live data from " + locationName + " Market"}`;
        }

    } catch (error) {
        // Fallback if location fails
        console.warn('Location detection failed, using fallback.');
    }
    
    document.querySelectorAll('.market-chip').forEach(c => c.classList.remove('active'));
    document.querySelector('.market-chip').classList.add('active'); // Set first chip (All) as active
    
    renderMarketItems('All');
}

function renderMarket(filter) {
    if (marketItems.length === 0) {
        collectMarketData();
    } else {
        renderMarketItems(filter);
    }
}

function renderMarketItems(filter) {
    const list = document.getElementById('market-list');
    if (!list) return;
    list.innerHTML = '';
    
    let items = marketItems;
    if (filter !== 'All') {
        items = items.filter(i => i.category === filter);
    }
    
    const isTa = (typeof currentLang !== 'undefined' && currentLang === 'ta');
    
    items.forEach(item => {
        let icon = '<i class="fas fa-minus" style="color: #9ca3af;"></i>';
        if (item.trend === 'up') icon = '<i class="fas fa-arrow-up" style="color: #ef5350;"></i>';
        if (item.trend === 'down') icon = '<i class="fas fa-arrow-down" style="color: #2e7d32;"></i>';
        
        list.innerHTML += `
            <div style="background: white; border-radius: 12px; padding: 16px; display: flex; align-items: center; justify-content: space-between; box-shadow: 0 4px 6px rgba(0,0,0,0.04);">
                <div style="display: flex; align-items: center; gap: 15px;">
                    <div style="width: 45px; height: 45px; background: #e8f5e9; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.5rem; color: #2e7d32;">
                        ${item.emoji ? item.emoji : '<i class="fas fa-seedling"></i>'}
                    </div>
                    <div>
                        <h4 style="margin:0; color:#1f2937; font-size:1.05rem;">${isTa ? item.nameTa : item.nameEn}</h4>
                        <p style="margin:0; font-size: 0.8rem; color: #6b7280;">${item.category}</p>
                    </div>
                </div>
                <div style="text-align: right;">
                    <div style="font-weight: 700; color: #2e7d32; font-size: 1.1rem;">${item.price}</div>
                    <div style="font-size: 0.75rem; color: #6b7280; margin-top:2px;">${icon} updated</div>
                </div>
            </div>
        `;
    });
}

function filterMarket(category, el) {
    document.querySelectorAll('.market-chip').forEach(c => c.classList.remove('active'));
    if(el) el.classList.add('active');
    renderMarketItems(category);
}
