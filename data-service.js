// data-service.js - Orchestrates automatic data safety and file storage
(function() {
    console.log("KrishiAI Data Service Initialized");

    // Keys we want to protect and store safely
    const PROTECTED_KEYS = [
        'currentUser', 
        'agroFlashNews', 
        'customCrops', 
        'editedCrops', 
        'adminUsers', 
        'editedPractices',
        'theme'
    ];

    /**
     * Automatically syncs localStorage to IndexedDB and CLOUD for "Real-Time Storage"
     */
    async function autoBackup() {
        if (!window.saveAppData) return;

        const payload = {};
        for (const key of PROTECTED_KEYS) {
            const data = localStorage.getItem(key);
            if (data) {
                let parsed;
                try {
                    parsed = JSON.parse(data);
                    await window.saveAppData(key, parsed);
                } catch (e) {
                    parsed = data;
                    await window.saveAppData(key, data);
                }
                payload[key] = parsed;
            }
        }

        // --- NEW: CLOUD SYNC ---
        if (window.krishiCloud && window.krishiCloud.auth.currentUser) {
            try {
                const uid = window.krishiCloud.auth.currentUser.uid;
                await window.krishiCloud.saveUserData(uid, {
                    ...payload,
                    lastSynced: new Date().toISOString()
                });
                updateCloudStatus(true);
            } catch (err) {
                console.error("Cloud Sync Failed:", err);
                updateCloudStatus(false);
            }
        }
        
        console.log("KrishiAI: Auto-backup complete.");
    }

    /**
     * Restore data from Safe Storage or CLOUD
     */
    async function restoreFromSafeStorage() {
        // First try local safe storage (IndexedDB)
        if (window.getAllAppData) {
            const safeData = await window.getAllAppData();
            applyDataToLocal(safeData);
        }

        // Then try Cloud if logged in
        if (window.krishiCloud && window.krishiCloud.auth.currentUser) {
            const cloudData = await window.krishiCloud.getUserData(window.krishiCloud.auth.currentUser.uid);
            if (cloudData) {
                console.log("KrishiAI: Restoring data from Cloud...");
                applyDataToLocal(cloudData);
            }
        }
    }

    function applyDataToLocal(data) {
        if (!data) return;
        let restoredCount = 0;
        for (const [key, value] of Object.entries(data)) {
            if (key === 'lastSynced') continue;
            // Only restore if local is empty or older
            if (!localStorage.getItem(key)) {
                const stringValue = typeof value === 'object' ? JSON.stringify(value) : value;
                localStorage.setItem(key, stringValue);
                restoredCount++;
            }
        }
        if (restoredCount > 0) {
            console.log(`KrishiAI: Restored ${restoredCount} items.`);
        }
    }

    function updateCloudStatus(online) {
        const dot = document.getElementById('cloud-status-dot');
        if (dot) {
            dot.style.background = online ? '#4caf50' : '#f44336';
            dot.title = online ? 'Cloud Synced' : 'Offline / Sync Error';
        }
    }

    // Handle Cloud Auth Changes
    window.addEventListener('cloudAuthChanged', (e) => {
        if (e.detail.loggedIn) {
            console.log("KrishiAI: Cloud Connected. Syncing...");
            restoreFromSafeStorage(); // Pull latest from cloud on login
            autoBackup(); // Push current if local has more info
        } else {
            updateCloudStatus(false);
        }
    });

    /**
     * Export all data to a JSON file (The "Separate Files" requirement)
     */
    window.exportAppDataToFile = async function() {
        const safeData = await window.getAllAppData() || {};
        // Also include what's currently in localStorage
        PROTECTED_KEYS.forEach(key => {
             const local = localStorage.getItem(key);
             if(local && !safeData[key]) {
                 try { safeData[key] = JSON.parse(local); } catch(e) { safeData[key] = local; }
             }
        });

        // Add static data for full backup
        const fullBackup = {
            timestamp: new Date().toISOString(),
            app: "KrishiAI",
            userData: safeData,
            staticData: {
                crops: window.staticCrops || [],
                practices: {
                    general: window.practiceDataGeneral || {},
                    part1: window.exploreDataPart1 || {},
                    part2: window.exploreDataPart2 || {},
                    tech: window.techData || {}
                }
            }
        };

        const blob = new Blob([JSON.stringify(fullBackup, null, 4)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `KrishiAI_Backup_${new Date().toLocaleDateString().replace(/\//g, '-')}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        alert("Success! Your data has been stored safely in a separate JSON file.");
    };

    // Run restoration on start
    restoreFromSafeStorage();

    // Setup periodic backup (every 30 seconds)
    setInterval(autoBackup, 30000);

    // Also backup on important events
    window.addEventListener('beforeunload', autoBackup);

})();
