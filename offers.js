/* =========================================================
   WEEKLY OFFERS  -  edit this file to change the deals.
   Each offer: name, size, dept (food | personal | household),
   mrp (old price), price (offer price), pic (emoji or image path),
   tag (optional sticker text, e.g. "BUY 1 GET 1").
   Save the file and refresh the page - nothing else to change.
   ========================================================= */
window.STORE_OFFERS = {
  validTill: "31 Dec 2026",
  items: [
    { name: "Premium Basmati Rice", size: "5 kg",      dept: "food",      mrp: 699, price: 499, pic: "🍚" },
    { name: "Sunflower Oil",        size: "1 L pouch", dept: "food",      mrp: 185, price: 139, pic: "🫗" },
    { name: "Fresh Bananas",        size: "1 dozen",   dept: "food",      mrp: 70,  price: 49,  pic: "🍌", tag: "FRESH TODAY" },
    { name: "Assorted Biscuits",    size: "Pack of 4", dept: "food",      mrp: 120, price: 99,  pic: "🍪", tag: "COMBO" },
    { name: "Herbal Shampoo",       size: "340 ml",    dept: "personal",  mrp: 299, price: 199, pic: "🧴", tag: "BUY 1 GET 1" },
    { name: "Bath Soap",            size: "Pack of 5", dept: "personal",  mrp: 250, price: 175, pic: "🧼" },
    { name: "Toothpaste",           size: "2 x 150 g", dept: "personal",  mrp: 220, price: 159, pic: "🪥" },
    { name: "Detergent Powder",     size: "4 kg",      dept: "household", mrp: 540, price: 399, pic: "🧺", tag: "MEGA SAVER" },
    { name: "Dishwash Liquid",      size: "750 ml",    dept: "household", mrp: 199, price: 149, pic: "🍽️" },
    { name: "Floor Cleaner",        size: "2 L",       dept: "household", mrp: 380, price: 249, pic: "🧽" },
    { name: "Fresh Tomatoes",       size: "1 kg",      dept: "food",      mrp: 60,  price: 39,  pic: "🍅", tag: "FRESH TODAY" },
    { name: "Hand Wash Refill",     size: "750 ml",    dept: "personal",  mrp: 160, price: 109, pic: "🫧" }
  ]
};

/* =========================================================
   STORE DETAILS  -  name, address, phone and opening hours.
   Hours use 24h time. Days: 0 = Sunday ... 6 = Saturday.
   ========================================================= */
window.STORE_INFO = {
  phone: "+91 98765 43210",
  whatsapp: "919876543210",
  hours: [
    { day: 0, open: "09:00", close: "21:00" },
    { day: 1, open: "08:00", close: "22:00" },
    { day: 2, open: "08:00", close: "22:00" },
    { day: 3, open: "08:00", close: "22:00" },
    { day: 4, open: "08:00", close: "22:00" },
    { day: 5, open: "08:00", close: "22:30" },
    { day: 6, open: "08:00", close: "22:30" }
  ]
};
