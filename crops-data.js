// crops-data.js - Static list of 50+ crops
const staticCrops = [
    // --- Vegetables ---
    { id: 1, name: "Tomato", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=tomato+plant+farm&w=500&h=300&c=7" },
    { id: 2, name: "Potato", category: "vegetable", modules: 5, image: "https://tse2.mm.bing.net/th?q=potato+field&w=500&h=300&c=7" },
    { id: 3, name: "Onion", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=onion+farming&w=500&h=300&c=7" },
    { id: 4, name: "Carrot", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=carrot+farm&w=500&h=300&c=7" },
    { id: 5, name: "Spinach", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=spinach+farm&w=500&h=300&c=7" },
    { id: 6, name: "Cabbage", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=cabbage+farm&w=500&h=300&c=7" },
    { id: 7, name: "Cauliflower", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=cauliflower+farm&w=500&h=300&c=7" },
    { id: 8, name: "Eggplant", category: "vegetable", modules: 5, image: "https://tse2.mm.bing.net/th?q=eggplant+farm&w=500&h=300&c=7" },
    { id: 9, name: "Okra", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=okra+farming&w=500&h=300&c=7" },
    { id: 10, name: "Green Chili", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=green+chili+farm&w=500&h=300&c=7" },
    { id: 11, name: "Capsicum", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=capsicum+farming&w=500&h=300&c=7" },
    { id: 12, name: "Cucumber", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=cucumber+farm&w=500&h=300&c=7" },
    { id: 13, name: "Pumpkin", category: "vegetable", modules: 5, image: "https://tse2.mm.bing.net/th?q=pumpkin+patch+farm&w=500&h=300&c=7" },
    { id: 14, name: "Radish", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=radish+farm&w=500&h=300&c=7" },
    { id: 15, name: "Beetroot", category: "vegetable", modules: 3, image: "https://tse2.mm.bing.net/th?q=beetroot+farming&w=500&h=300&c=7" },
    { id: 16, name: "Bitter Gourd", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=bitter+gourd+farm&w=500&h=300&c=7" },
    { id: 17, name: "Bottle Gourd", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=bottle+gourd+farm&w=500&h=300&c=7" },
    { id: 18, name: "Sweet Potato", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=sweet+potato+farming&w=500&h=300&c=7" },
    { id: 19, name: "Drumstick", category: "vegetable", modules: 5, image: "https://tse2.mm.bing.net/th?q=moringa+farm&w=500&h=300&c=7" },
    { id: 20, name: "Broccoli", category: "vegetable", modules: 4, image: "https://tse2.mm.bing.net/th?q=broccoli+farm&w=500&h=300&c=7" },

    // --- Fruits ---
    { id: 21, name: "Mango", category: "fruit", modules: 6, image: "https://tse2.mm.bing.net/th?q=mango+orchard&w=500&h=300&c=7" },
    { id: 22, name: "Banana", category: "fruit", modules: 5, image: "https://tse2.mm.bing.net/th?q=banana+plantation&w=500&h=300&c=7" },
    { id: 23, name: "Apple", category: "fruit", modules: 6, image: "https://tse2.mm.bing.net/th?q=apple+orchard&w=500&h=300&c=7" },
    { id: 24, name: "Papaya", category: "fruit", modules: 4, image: "https://tse2.mm.bing.net/th?q=papaya+farming&w=500&h=300&c=7" },
    { id: 25, name: "Guava", category: "fruit", modules: 5, image: "https://tse2.mm.bing.net/th?q=guava+farming&w=500&h=300&c=7" },
    { id: 26, name: "Pomegranate", category: "fruit", modules: 5, image: "https://tse2.mm.bing.net/th?q=pomegranate+farm&w=500&h=300&c=7" },
    { id: 27, name: "Watermelon", category: "fruit", modules: 4, image: "https://tse2.mm.bing.net/th?q=watermelon+field&w=500&h=300&c=7" },
    { id: 28, name: "Pineapple", category: "fruit", modules: 6, image: "https://tse2.mm.bing.net/th?q=pineapple+farm&w=500&h=300&c=7" },
    { id: 29, name: "Orange", category: "fruit", modules: 6, image: "https://tse2.mm.bing.net/th?q=orange+grove&w=500&h=300&c=7" },
    { id: 30, name: "Lemon", category: "fruit", modules: 5, image: "https://tse2.mm.bing.net/th?q=lemon+tree+farm&w=500&h=300&c=7" },
    { id: 31, name: "Strawberry", category: "fruit", modules: 6, image: "https://tse2.mm.bing.net/th?q=strawberry+field&w=500&h=300&c=7" },
    { id: 32, name: "Grapes", category: "fruit", modules: 7, image: "https://tse2.mm.bing.net/th?q=purple+grapes+vineyard+bunches&w=500&h=300&c=7" },
    { id: 33, name: "Coconut", category: "fruit", modules: 5, image: "https://tse2.mm.bing.net/th?q=coconut+farm&w=500&h=300&c=7" },
    { id: 34, name: "Jackfruit", category: "fruit", modules: 4, image: "https://tse2.mm.bing.net/th?q=jackfruit+tree&w=500&h=300&c=7" },
    { id: 35, name: "Custard Apple", category: "fruit", modules: 4, image: "https://tse2.mm.bing.net/th?q=custard+apple+farm&w=500&h=300&c=7" },

    // --- Grains ---
    { id: 36, name: "Rice (Paddy)", category: "grain", modules: 8, image: "https://tse2.mm.bing.net/th?q=rice+paddy+field&w=500&h=300&c=7" },
    { id: 37, name: "Wheat", category: "grain", modules: 7, image: "https://tse2.mm.bing.net/th?q=wheat+field&w=500&h=300&c=7" },
    { id: 38, name: "Maize (Corn)", category: "grain", modules: 5, image: "https://tse2.mm.bing.net/th?q=corn+field&w=500&h=300&c=7" },
    { id: 39, name: "Millet (Bajra)", category: "grain", modules: 5, image: "https://tse2.mm.bing.net/th?q=millet+farm&w=500&h=300&c=7" },
    { id: 40, name: "Sorghum (Jowar)", category: "grain", modules: 5, image: "https://tse2.mm.bing.net/th?q=sorghum+field&w=500&h=300&c=7" },
    { id: 41, name: "Barley", category: "grain", modules: 5, image: "https://tse2.mm.bing.net/th?q=barley+field&w=500&h=300&c=7" },
    { id: 42, name: "Oats", category: "grain", modules: 4, image: "https://tse2.mm.bing.net/th?q=oats+farming&w=500&h=300&c=7" },

    // --- Pulses ---
    { id: 43, name: "Chickpea", category: "pulse", modules: 4, image: "https://tse2.mm.bing.net/th?q=chickpea+farming&w=500&h=300&c=7" },
    { id: 44, name: "Green Gram", category: "pulse", modules: 4, image: "https://tse2.mm.bing.net/th?q=mung+bean+plant&w=500&h=300&c=7" },
    { id: 45, name: "Black Gram", category: "pulse", modules: 4, image: "https://tse2.mm.bing.net/th?q=urad+dal+farming&w=500&h=300&c=7" },
    { id: 46, name: "Red Gram", category: "pulse", modules: 5, image: "https://tse2.mm.bing.net/th?q=pigeon+pea+farm&w=500&h=300&c=7" },
    { id: 47, name: "Soybean", category: "pulse", modules: 5, image: "https://tse2.mm.bing.net/th?q=soybean+farm&w=500&h=300&c=7" },
    { id: 48, name: "Kidney Beans", category: "pulse", modules: 4, image: "https://tse2.mm.bing.net/th?q=kidney+bean+plant&w=500&h=300&c=7" },

    // --- Commercial / Spices ---
    { id: 49, name: "Sugarcane", category: "commercial", modules: 7, image: "https://tse2.mm.bing.net/th?q=sugarcane+field&w=500&h=300&c=7" },
    { id: 50, name: "Cotton", category: "commercial", modules: 6, image: "https://tse2.mm.bing.net/th?q=cotton+farm&w=500&h=300&c=7" },
    { id: 51, name: "Turmeric", category: "commercial", modules: 5, image: "https://tse2.mm.bing.net/th?q=turmeric+farming&w=500&h=300&c=7" },
    { id: 52, name: "Ginger", category: "commercial", modules: 5, image: "https://tse2.mm.bing.net/th?q=ginger+farm&w=500&h=300&c=7" },
    { id: 53, name: "Garlic", category: "commercial", modules: 4, image: "https://tse2.mm.bing.net/th?q=garlic+farm&w=500&h=300&c=7" },
    { id: 54, name: "Coffee", category: "commercial", modules: 8, image: "https://tse2.mm.bing.net/th?q=coffee+plantation&w=500&h=300&c=7" },
    { id: 55, name: "Tea", category: "commercial", modules: 8, image: "https://tse2.mm.bing.net/th?q=tea+plantation&w=500&h=300&c=7" },
    { id: 56, name: "Sunflower", category: "commercial", modules: 4, image: "https://tse2.mm.bing.net/th?q=sunflower+field&w=500&h=300&c=7" },
    { id: 57, name: "Mustard", category: "commercial", modules: 4, image: "https://tse2.mm.bing.net/th?q=mustard+field&w=500&h=300&c=7" }
];

window.staticCrops = staticCrops;
