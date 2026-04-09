// Database wrapper for storing large files like Videos using IndexedDB
const DB_NAME = 'AgroLearnDB';
const DB_VERSION = 1;
const STORE_NAME = 'videos';

function openDB() {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);
        request.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME);
            }
            if (!db.objectStoreNames.contains('appData')) {
                db.createObjectStore('appData');
            }
        };
        request.onsuccess = (e) => resolve(e.target.result);
        request.onerror = (e) => reject(e.target.error);
    });
}

window.saveVideoToDB = async function (id, file) {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, id);
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

window.getVideoFromDB = async function (id) {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const request = tx.objectStore(STORE_NAME).get(id);
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
};

window.saveAppData = async function (key, data) {
    const db = await openDB();
    const tx = db.transaction('appData', 'readwrite');
    tx.objectStore('appData').put(data, key);
    return new Promise((resolve, reject) => {
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
    });
};

window.getAppData = async function (key) {
    const db = await openDB();
    const tx = db.transaction('appData', 'readonly');
    const request = tx.objectStore('appData').get(key);
    return new Promise((resolve, reject) => {
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
};

window.getAllAppData = async function () {
    const db = await openDB();
    const tx = db.transaction('appData', 'readonly');
    const store = tx.objectStore('appData');
    const request = store.getAll();
    const keysRequest = store.getAllKeys();
    
    return new Promise((resolve, reject) => {
        request.onsuccess = () => {
            keysRequest.onsuccess = () => {
                const result = {};
                keysRequest.result.forEach((key, index) => {
                    result[key] = request.result[index];
                });
                resolve(result);
            };
        };
        request.onerror = () => reject(request.error);
    });
};
