// ============================================================
//  G-4 MOOD CAFÉ — Customer Kiosk JavaScript
//  Shares localStorage with the Staff POS (moodcafe_state)
// ============================================================

// ============================================================
//  MENU DATA (synced with staff POS)
// ============================================================
const MENU = [
  {id:101,name:"Classic Cheeseburger",cat:"Burgers",price:79,stock:20,cal:520,prot:28,carbs:42,fat:22,tags:[]},
  {id:102,name:"Cheesy Bacon Burger",cat:"Burgers",price:99,stock:15,cal:680,prot:35,carbs:45,fat:32,tags:[]},
  {id:103,name:"Mushroom Swiss Burger",cat:"Burgers",price:89,stock:15,cal:560,prot:26,carbs:44,fat:24,tags:["vegetarian"]},
  {id:104,name:"BBQ Smoky Burger",cat:"Burgers",price:109,stock:10,cal:720,prot:38,carbs:48,fat:34,tags:[]},
  {id:105,name:"Veggie Quinoa Burger",cat:"Burgers",price:95,stock:12,cal:410,prot:18,carbs:52,fat:14,tags:["vegan","vegetarian","low-cal"]},
  {id:106,name:"Spicy Sriracha Burger",cat:"Burgers",price:109,stock:8,cal:610,prot:30,carbs:44,fat:26,tags:[]},
  {id:201,name:"BLT Sandwich",cat:"Sandwiches",price:65,stock:20,cal:420,prot:20,carbs:38,fat:18,tags:[]},
  {id:202,name:"Egg & Cheese Sandwich",cat:"Sandwiches",price:55,stock:25,cal:380,prot:18,carbs:36,fat:16,tags:["vegetarian"]},
  {id:203,name:"Butter Toast",cat:"Sandwiches",price:35,stock:30,cal:220,prot:5,carbs:34,fat:9,tags:["vegetarian"]},
  {id:204,name:"Club Sandwich",cat:"Sandwiches",price:85,stock:15,cal:490,prot:28,carbs:42,fat:20,tags:[]},
  {id:205,name:"Avocado Toast",cat:"Sandwiches",price:79,stock:18,cal:310,prot:10,carbs:32,fat:16,tags:["vegan","vegetarian","low-cal"]},
  {id:206,name:"Tuna Melt Sandwich",cat:"Sandwiches",price:85,stock:12,cal:450,prot:30,carbs:36,fat:18,tags:[]},
  {id:301,name:"Spaghetti Bolognese",cat:"Pasta",price:95,stock:15,cal:620,prot:30,carbs:72,fat:18,tags:[]},
  {id:302,name:"Creamy Carbonara",cat:"Pasta",price:105,stock:12,cal:710,prot:28,carbs:70,fat:28,tags:[]},
  {id:303,name:"Pesto Pasta",cat:"Pasta",price:90,stock:10,cal:540,prot:18,carbs:68,fat:20,tags:["vegetarian"]},
  {id:304,name:"Aglio e Olio",cat:"Pasta",price:85,stock:12,cal:480,prot:14,carbs:70,fat:16,tags:["vegan","vegetarian"]},
  {id:305,name:"Rose Sauce Pasta",cat:"Pasta",price:100,stock:10,cal:580,prot:20,carbs:72,fat:20,tags:["vegetarian"]},
  {id:401,name:"Overload Pizza (6 slices)",cat:"Pizza",price:149,stock:10,cal:820,prot:36,carbs:88,fat:30,tags:[]},
  {id:402,name:"Margherita Pizza (6 slices)",cat:"Pizza",price:129,stock:10,cal:680,prot:24,carbs:84,fat:22,tags:["vegetarian"]},
  {id:403,name:"BBQ Chicken Pizza (6 slices)",cat:"Pizza",price:159,stock:8,cal:860,prot:40,carbs:86,fat:30,tags:[]},
  {id:404,name:"Vegan Garden Pizza (6 slices)",cat:"Pizza",price:139,stock:8,cal:560,prot:18,carbs:80,fat:16,tags:["vegan","vegetarian","low-cal"]},
  {id:501,name:"French Fries",cat:"Snacks",price:45,stock:40,cal:340,prot:4,carbs:48,fat:16,tags:["vegan","vegetarian","gluten-free"]},
  {id:502,name:"Onion Rings",cat:"Snacks",price:50,stock:30,cal:380,prot:5,carbs:50,fat:18,tags:["vegetarian"]},
  {id:503,name:"Donuts (2 pcs)",cat:"Snacks",price:35,stock:25,cal:420,prot:6,carbs:58,fat:18,tags:["vegetarian"]},
  {id:504,name:"Choco Chip Cookies (3 pcs)",cat:"Snacks",price:40,stock:20,cal:380,prot:5,carbs:52,fat:16,tags:["vegetarian"]},
  {id:505,name:"Mixed Fruit Bowl",cat:"Snacks",price:55,stock:20,cal:120,prot:2,carbs:28,fat:0,tags:["vegan","vegetarian","gluten-free","low-cal"]},
  {id:506,name:"Cheese Nachos",cat:"Snacks",price:60,stock:18,cal:420,prot:10,carbs:52,fat:18,tags:["vegetarian"]},
  {id:507,name:"Edamame (salted)",cat:"Snacks",price:50,stock:15,cal:190,prot:17,carbs:14,fat:8,tags:["vegan","vegetarian","gluten-free","low-cal"]},
  {id:601,name:"Bacon & Eggs",cat:"Breakfast",price:75,stock:15,cal:520,prot:32,carbs:12,fat:38,tags:["gluten-free"]},
  {id:602,name:"Pancake Stack (3 pcs)",cat:"Breakfast",price:65,stock:20,cal:480,prot:12,carbs:72,fat:14,tags:["vegetarian"]},
  {id:603,name:"Full English Breakfast",cat:"Breakfast",price:120,stock:10,cal:780,prot:42,carbs:48,fat:40,tags:[]},
  {id:604,name:"Overnight Oats Bowl",cat:"Breakfast",price:70,stock:14,cal:320,prot:12,carbs:52,fat:8,tags:["vegan","vegetarian","gluten-free","low-cal"]},
  {id:605,name:"Granola & Yogurt Parfait",cat:"Breakfast",price:75,stock:12,cal:360,prot:14,carbs:54,fat:8,tags:["vegetarian","low-cal"]},
  {id:701,name:"Americano",cat:"Hot Drinks",price:60,stock:50,cal:15,prot:1,carbs:2,fat:0,tags:["vegan","gluten-free","low-cal"]},
  {id:702,name:"Cappuccino",cat:"Hot Drinks",price:70,stock:50,cal:110,prot:6,carbs:12,fat:4,tags:["vegetarian","gluten-free"]},
  {id:703,name:"Caramel Latte",cat:"Hot Drinks",price:75,stock:50,cal:180,prot:6,carbs:28,fat:5,tags:["vegetarian","gluten-free"]},
  {id:704,name:"Vanilla Latte",cat:"Hot Drinks",price:75,stock:50,cal:170,prot:6,carbs:26,fat:5,tags:["vegetarian","gluten-free"]},
  {id:705,name:"Hot Matcha",cat:"Hot Drinks",price:70,stock:50,cal:130,prot:4,carbs:18,fat:4,tags:["vegetarian","gluten-free"]},
  {id:706,name:"Hot Chocolate",cat:"Hot Drinks",price:65,stock:50,cal:200,prot:6,carbs:32,fat:6,tags:["vegetarian","gluten-free"]},
  {id:707,name:"Chamomile Tea",cat:"Hot Drinks",price:55,stock:40,cal:5,prot:0,carbs:1,fat:0,tags:["vegan","gluten-free","low-cal"]},
  {id:708,name:"Oat Milk Latte",cat:"Hot Drinks",price:85,stock:35,cal:140,prot:4,carbs:20,fat:4,tags:["vegan","vegetarian","gluten-free"]},
  {id:801,name:"Iced Americano",cat:"Cold Drinks",price:65,stock:50,cal:20,prot:1,carbs:3,fat:0,tags:["vegan","gluten-free","low-cal"]},
  {id:802,name:"Iced Caramel Latte",cat:"Cold Drinks",price:80,stock:50,cal:200,prot:6,carbs:30,fat:5,tags:["vegetarian","gluten-free"]},
  {id:803,name:"Iced Vanilla Latte",cat:"Cold Drinks",price:80,stock:50,cal:190,prot:6,carbs:28,fat:5,tags:["vegetarian","gluten-free"]},
  {id:804,name:"Matcha Latte",cat:"Cold Drinks",price:80,stock:50,cal:150,prot:5,carbs:20,fat:5,tags:["vegetarian","gluten-free"]},
  {id:805,name:"Mocha Latte",cat:"Cold Drinks",price:75,stock:50,cal:220,prot:6,carbs:30,fat:7,tags:["vegetarian","gluten-free"]},
  {id:806,name:"Espresso Latte",cat:"Cold Drinks",price:70,stock:50,cal:120,prot:5,carbs:14,fat:4,tags:["vegetarian","gluten-free"]},
  {id:807,name:"Iced Tea",cat:"Cold Drinks",price:40,stock:60,cal:80,prot:0,carbs:20,fat:0,tags:["vegan","gluten-free","low-cal"]},
  {id:808,name:"Strawberry Smoothie",cat:"Cold Drinks",price:85,stock:30,cal:210,prot:3,carbs:48,fat:1,tags:["vegan","vegetarian","gluten-free","low-cal"]},
  {id:809,name:"Mango Lassi",cat:"Cold Drinks",price:90,stock:25,cal:240,prot:6,carbs:46,fat:3,tags:["vegetarian","gluten-free"]},
  {id:810,name:"Cold Brew Coffee",cat:"Cold Drinks",price:95,stock:20,cal:30,prot:1,carbs:4,fat:0,tags:["vegan","gluten-free","low-cal"]},
  {id:811,name:"Lavender Lemonade",cat:"Cold Drinks",price:85,stock:22,cal:140,prot:0,carbs:36,fat:0,tags:["vegan","gluten-free","low-cal"]},
];

// ============================================================
//  MOODS DATA
// ============================================================
const MOODS = [
  {name:"Happy",emoji:"😊",desc:"You're glowing! Celebrate with something fun.",
   original:{foodId:101,drinkId:807},dietary:{foodId:505,drinkId:808},general:{foodId:501,drinkId:801}},
  {name:"Tired",emoji:"😴",desc:"You need fuel. We've got you.",
   original:{foodId:601,drinkId:801},dietary:{foodId:604,drinkId:810},general:{foodId:603,drinkId:701}},
  {name:"Sad",emoji:"😢",desc:"Comfort is on its way. Big hug in every bite.",
   original:{foodId:503,drinkId:703},dietary:{foodId:605,drinkId:707},general:{foodId:504,drinkId:706}},
  {name:"Calm",emoji:"😌",desc:"Breathe. Here's something serene for you.",
   original:{foodId:504,drinkId:804},dietary:{foodId:507,drinkId:801},general:{foodId:205,drinkId:811}},
  {name:"Heartbroken",emoji:"💔",desc:"Pizza heals everything. We promise.",
   original:{foodId:401,drinkId:804},dietary:{foodId:404,drinkId:808},general:{foodId:403,drinkId:805}},
  {name:"Anxious",emoji:"😰",desc:"Slow down. Something warm and gentle for you.",
   original:{foodId:203,drinkId:705},dietary:{foodId:604,drinkId:707},general:{foodId:202,drinkId:701}},
  {name:"Depressed",emoji:"😞",desc:"You matter. Let us take care of you today.",
   original:{foodId:501,drinkId:805},dietary:{foodId:505,drinkId:810},general:{foodId:301,drinkId:706}},
  {name:"Excited",emoji:"🤩",desc:"Big energy! Let's match it with something bold.",
   original:{foodId:104,drinkId:802},dietary:{foodId:105,drinkId:808},general:{foodId:403,drinkId:806}},
  {name:"Focused",emoji:"🧠",desc:"Brain fuel incoming. Stay sharp.",
   original:{foodId:303,drinkId:708},dietary:{foodId:304,drinkId:707},general:{foodId:302,drinkId:703}},
  {name:"Adventurous",emoji:"🌶️",desc:"You're feeling bold — let's spice it up!",
   original:{foodId:106,drinkId:809},dietary:{foodId:501,drinkId:811},general:{foodId:401,drinkId:802}},
];

// ============================================================
//  STATE
// ============================================================
let customer      = {name:'Guest', visits:0, totalSpent:0};
let cart          = [];
let orderHistory  = [];
let customers     = [];
let menuStock     = {};
let moodStats     = {};
let dailySpecial  = null;
let feedbackStar  = 0;
let myOrderIds    = [];   // track this session's order indices
let selectedMoodIdx = null;
const chatHistory = [];

// ============================================================
//  PERSISTENCE — shares same localStorage key as staff POS
// ============================================================
function loadState() {
  try {
    const saved = localStorage.getItem('moodcafe_state');
    if (saved) {
      const s = JSON.parse(saved);
      if (s.orderHistory) orderHistory = s.orderHistory;
      if (s.customers)    customers    = s.customers;
      if (s.menuStock)    menuStock    = s.menuStock;
      if (s.moodStats)    moodStats    = s.moodStats;
      if (s.dailySpecial) dailySpecial = s.dailySpecial;
    }
  } catch(e) {}
  MENU.forEach(item => {
    if (menuStock[item.id] !== undefined) item.stock = menuStock[item.id];
  });
}

function saveState() {
  MENU.forEach(item => { menuStock[item.id] = item.stock; });
  localStorage.setItem('moodcafe_state', JSON.stringify({
    orderHistory, customers, menuStock, moodStats, dailySpecial
  }));
}

// ============================================================
//  HELPERS
// ============================================================
function findItem(id)  { return MENU.find(m => m.id === id); }
function formatPeso(n) { return '₱' + Number(n).toFixed(2); }
function today()       { return new Date().toLocaleDateString('en-CA'); }
function nowTime()     { return new Date().toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}); }

function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const t = document.createElement('div');
  t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => { t.style.opacity='0'; t.style.transition='opacity 0.4s'; setTimeout(()=>t.remove(),400); }, 2400);
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning!';
  if (h < 18) return 'Good afternoon!';
  return 'Good evening!';
}

// ============================================================
//  LOADER + INIT
// ============================================================
window.onload = () => {
  loadState();
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('fade-out');
    setTimeout(() => {
      loader.style.display = 'none';
      document.getElementById('welcomeScreen').classList.remove('hidden');
    }, 600);
  }, 2000);
};

// ============================================================
//  SESSION START
// ============================================================
function startSession(asGuest = false) {
  const nameInput = document.getElementById('custNameInput').value.trim();
  const name = asGuest || !nameInput ? 'Guest' : nameInput;

  if (name !== 'Guest') {
    let existing = customers.find(c => c.name.toLowerCase() === name.toLowerCase());
    if (!existing) {
      existing = {name, visits:0, totalSpent:0, lastVisit: today()};
      customers.push(existing);
    }
    customer = existing;
  } else {
    customer = {name:'Guest', visits:0, totalSpent:0};
  }

  // Update topbar
  document.getElementById('topbarCustName').textContent = customer.name;
  if (customer.visits >= 10) {
    const tag = document.getElementById('loyaltyTag');
    tag.classList.remove('hidden'); tag.classList.add('visible');
    document.getElementById('loyaltyBanner').classList.remove('hidden');
  }

  document.getElementById('welcomeScreen').classList.add('hidden');
  document.getElementById('app').classList.remove('hidden');
  document.getElementById('heroGreeting').textContent = getGreeting();

  // Personalized toast
  if (customer.name !== 'Guest' && customer.visits > 0) {
    showToast(`Welcome back, ${customer.name}! You've visited ${customer.visits} time${customer.visits > 1 ? 's' : ''} ☕`);
  } else if (customer.name !== 'Guest') {
    showToast(`Hi ${customer.name}! Welcome to Mood Café 😊`);
  }

  initMoodGrid();
  renderMenuPage();
  renderQuickAdd();
  renderDailySpecialBanner();
  saveState();
}

// ============================================================
//  NAVIGATION
// ============================================================
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => { p.classList.add('hidden'); p.classList.remove('active'); });
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) { pageEl.classList.remove('hidden'); pageEl.classList.add('active'); }
  const navBtn = document.querySelector(`[data-page="${page}"]`);
  if (navBtn) navBtn.classList.add('active');
  if (page === 'myorders') renderMyOrders();
}

// ============================================================
//  DAILY SPECIAL BANNER
// ============================================================
function renderDailySpecialBanner() {
  if (!dailySpecial) return;
  const food  = findItem(dailySpecial.foodId);
  const drink = findItem(dailySpecial.drinkId);
  if (!food && !drink) return;
  const names = [food?.name, drink?.name].filter(Boolean).join(' + ');
  document.getElementById('specialBannerDesc').textContent = names;
  document.getElementById('specialBannerDiscount').textContent = dailySpecial.discount + '% OFF';
  document.getElementById('dailySpecialBanner').classList.remove('hidden');
}

// ============================================================
//  MOOD GRID
// ============================================================
function initMoodGrid() {
  const grid = document.getElementById('moodGrid');
  grid.innerHTML = '';
  MOODS.forEach((m, i) => {
    const card = document.createElement('div');
    card.className = 'mood-card';
    card.dataset.idx = i;
    card.innerHTML = `
      <span class="mood-emoji">${m.emoji}</span>
      <div class="mood-name">${m.name}</div>
      <div class="mood-desc">${m.desc}</div>
    `;
    card.onclick = () => selectMood(i);
    grid.appendChild(card);
  });
}

function selectMood(idx) {
  selectedMoodIdx = idx;
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));
  const card = document.querySelector(`.mood-card[data-idx="${idx}"]`);
  if (card) card.classList.add('selected');
  renderCombos(idx);
  document.getElementById('comboSection').classList.remove('hidden');
  document.getElementById('comboSection').scrollIntoView({behavior:'smooth', block:'nearest'});
}

function detectMoodLive(val) {
  const badge = document.getElementById('moodDetected');
  if (!val.trim()) { badge.classList.add('hidden'); return; }
  const idx = detectMoodFromText(val);
  if (idx >= 0) {
    badge.textContent = MOODS[idx].emoji + ' ' + MOODS[idx].name + ' detected!';
    badge.classList.remove('hidden');
    selectMood(idx);
  } else {
    badge.classList.add('hidden');
  }
}

function detectMoodFromText(text) {
  const s = text.toLowerCase();
  const kw = [
    ['happy','great','joy','good','wonderful','amazing','glad'],
    ['tired','sleepy','exhausted','drained','fatigue','drowsy'],
    ['sad','unhappy','cry','miss','gloomy','upset','down'],
    ['calm','chill','peaceful','relax','serene','tranquil'],
    ['heartbroken','broke','hurt','lonely','heartbreak'],
    ['anxious','nervous','stressed','worry','panic','tense'],
    ['depressed','hopeless','empty','numb','despair'],
    ['excited','hyper','pumped','energy','enthusiastic','thrilled'],
    ['focus','study','work','concentrate','productive','think'],
    ['adventurous','bold','spicy','brave','wild','daring'],
  ];
  for (let i = 0; i < kw.length; i++) {
    if (kw[i].some(w => s.includes(w))) return i;
  }
  return -1;
}

// ============================================================
//  COMBO RENDERING
// ============================================================
function renderCombos(moodIdx) {
  const mood = MOODS[moodIdx];
  const wrap = document.getElementById('comboCards');
  wrap.innerHTML = '';

  const options = [
    {key:'original', label:'Original', icon:'⭐', combo: mood.original},
    {key:'dietary',  label:'Dietary',  icon:'🌱', combo: mood.dietary},
    {key:'general',  label:'General',  icon:'🍽️', combo: mood.general},
  ];

  options.forEach(opt => {
    const food  = findItem(opt.combo.foodId);
    const drink = findItem(opt.combo.drinkId);

    // Apply daily special discount if applicable
    let foodPrice  = food  ? food.price  : 0;
    let drinkPrice = drink ? drink.price : 0;
    if (dailySpecial) {
      if (food  && food.id  === dailySpecial.foodId)  foodPrice  = food.price  * (1 - dailySpecial.discount / 100);
      if (drink && drink.id === dailySpecial.drinkId) drinkPrice = drink.price * (1 - dailySpecial.discount / 100);
    }
    const total = foodPrice + drinkPrice;

    const card = document.createElement('div');
    card.className = `combo-card ${opt.key}`;
    card.innerHTML = `
      <div class="combo-tag ${opt.key}">${opt.icon} ${opt.label}</div>
      <div class="combo-items">
        ${food ? `<div class="combo-item-row">
          <div><div class="combo-item-name">${food.name}</div>
          <div class="combo-item-type">Food · ${food.cal} kcal${food.stock===0?' · <span style="color:var(--blush)">Sold Out</span>':''}</div></div>
          <div class="combo-item-price">${formatPeso(foodPrice)}</div>
        </div>` : ''}
        ${drink ? `<div class="combo-item-row">
          <div><div class="combo-item-name">${drink.name}</div>
          <div class="combo-item-type">Drink · ${drink.cal} kcal${drink.stock===0?' · <span style="color:var(--blush)">Sold Out</span>':''}</div></div>
          <div class="combo-item-price">${formatPeso(drinkPrice)}</div>
        </div>` : ''}
      </div>
      <div class="combo-total">
        <span>Combo Total</span>
        <span>${formatPeso(total)}</span>
      </div>
      <button class="combo-add-btn" onclick="addComboToCart(${moodIdx},'${opt.key}')">
        + Add This Combo
      </button>
    `;
    wrap.appendChild(card);
  });
}

function addComboToCart(moodIdx, optKey) {
  const mood  = MOODS[moodIdx];
  const combo = mood[optKey];
  const food  = findItem(combo.foodId);
  const drink = findItem(combo.drinkId);
  let added = false;
  if (food  && food.stock  > 0) { addToCart(food.id,  1, `${mood.name} Combo — ${optKey}`); added = true; }
  if (drink && drink.stock > 0) { addToCart(drink.id, 1, `${mood.name} Combo — ${optKey}`); added = true; }
  if (!added) { showToast('Items in this combo are sold out!'); return; }
  moodStats[mood.name] = (moodStats[mood.name] || 0) + 1;
  showToast(`${mood.emoji} ${mood.name} combo added to your order!`);
}

// ============================================================
//  QUICK ADD (popular snacks & drinks)
// ============================================================
function renderQuickAdd() {
  const quickIds = [501, 503, 504, 505, 701, 707, 801, 807, 808];
  const grid = document.getElementById('quickaddGrid');
  grid.innerHTML = '';
  quickIds.forEach(id => {
    const item = findItem(id);
    if (!item) return;
    const card = document.createElement('div');
    card.className = 'quickadd-card';
    card.innerHTML = `
      <div class="qa-name">${item.name}</div>
      <div class="qa-cal">${item.cal} kcal</div>
      <div class="qa-footer">
        <span class="qa-price">${formatPeso(item.price)}</span>
        <button class="qa-add-btn" onclick="addToCart(${item.id})" ${item.stock===0?'disabled':''}>+</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ============================================================
//  CART
// ============================================================
function addToCart(itemId, qty=1, customNote='') {
  const item = findItem(itemId);
  if (!item || item.stock <= 0) { showToast('Sorry, this item is sold out!'); return; }

  // Apply daily special discount
  let unitPrice = item.price;
  if (dailySpecial && (item.id === dailySpecial.foodId || item.id === dailySpecial.drinkId)) {
    unitPrice = item.price * (1 - dailySpecial.discount / 100);
  }

  const existing = cart.find(c => c.itemId === itemId && c.customNote === customNote);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, item.stock);
  } else {
    cart.push({itemId, qty, unitPrice, customNote, name: item.name});
  }
  renderCart();
  updateCartBadge();
}

function updateCartQty(itemId, customNote, delta) {
  const idx = cart.findIndex(c => c.itemId === itemId && c.customNote === customNote);
  if (idx === -1) return;
  const item = findItem(itemId);
  cart[idx].qty = Math.max(0, Math.min(cart[idx].qty + delta, item ? item.stock : 99));
  if (cart[idx].qty === 0) cart.splice(idx, 1);
  renderCart();
  updateCartBadge();
}

function removeFromCart(itemId, customNote) {
  cart = cart.filter(c => !(c.itemId === itemId && c.customNote === customNote));
  renderCart();
  updateCartBadge();
}

function clearCart() {
  cart = [];
  renderCart();
  updateCartBadge();
}

function updateCartBadge() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (total > 0) {
    badge.textContent = total > 99 ? '99+' : total;
    badge.classList.remove('hidden');
  } else {
    badge.classList.add('hidden');
  }
}

function renderCart() {
  const wrap = document.getElementById('drawerCartItems');
  const checkoutBtn = document.getElementById('checkoutBtn');

  if (cart.length === 0) {
    wrap.innerHTML = '<div class="cart-empty">🛒 Your cart is empty.<br/><small>Pick a mood combo or browse the menu.</small></div>';
    document.getElementById('drawerSubtotal').textContent = '₱0.00';
    document.getElementById('drawerTax').textContent      = '₱0.00';
    document.getElementById('drawerTotal').textContent    = '₱0.00';
    checkoutBtn.disabled = true;
    return;
  }

  wrap.innerHTML = '';
  let subtotal = 0;
  cart.forEach(c => {
    const lineTotal = c.qty * c.unitPrice;
    subtotal += lineTotal;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <div class="cart-item-info">
        <div class="cart-item-name">${c.name}</div>
        ${c.customNote ? `<div class="cart-item-sub">${c.customNote}</div>` : ''}
      </div>
      <div class="cart-qty-ctrl">
        <button class="qty-btn" onclick="updateCartQty(${c.itemId},'${c.customNote}',-1)">−</button>
        <span class="qty-num">${c.qty}</span>
        <button class="qty-btn" onclick="updateCartQty(${c.itemId},'${c.customNote}',1)">+</button>
      </div>
      <div class="cart-item-total">${formatPeso(lineTotal)}</div>
      <button class="cart-remove" onclick="removeFromCart(${c.itemId},'${c.customNote}')">✕</button>
    `;
    wrap.appendChild(row);
  });

  const tax   = subtotal * 0.12;
  const total = subtotal + tax;

  document.getElementById('drawerSubtotal').textContent = formatPeso(subtotal);
  document.getElementById('drawerTax').textContent      = formatPeso(tax);
  document.getElementById('drawerTotal').textContent    = formatPeso(total);
  checkoutBtn.disabled = false;
}

// ============================================================
//  CART DRAWER TOGGLE
// ============================================================
function toggleCart() {
  const drawer  = document.getElementById('cartDrawer');
  const overlay = document.getElementById('cartOverlay');
  const isOpen  = !drawer.classList.contains('hidden');
  drawer.classList.toggle('hidden');
  overlay.classList.toggle('hidden');
  if (!isOpen) renderCart();
}

// ============================================================
//  CHECKOUT
// ============================================================
function checkout() {
  if (cart.length === 0) return;
  const subtotal = cart.reduce((s, c) => s + c.qty * c.unitPrice, 0);
  const tax      = subtotal * 0.12;
  const total    = subtotal + tax;

  // Deduct stock
  cart.forEach(c => {
    const item = findItem(c.itemId);
    if (item) item.stock = Math.max(0, item.stock - c.qty);
  });

  // Build order (appears in staff POS order history)
  const order = {
    date: today(), time: nowTime(),
    items: cart.map(c => ({...c})),
    subtotal, tax, total,
    customer: customer.name,
    staff: '— Self Order —'
  };
  orderHistory.push(order);
  myOrderIds.push(orderHistory.length - 1);

  // Update customer record
  if (customer.name !== 'Guest') {
    const cust = customers.find(c => c.name === customer.name);
    if (cust) {
      cust.visits++;
      cust.totalSpent += total;
      cust.lastVisit = today();
      customer = {...cust};
      if (customer.visits >= 10) {
        document.getElementById('loyaltyBanner').classList.remove('hidden');
        const tag = document.getElementById('loyaltyTag');
        tag.classList.remove('hidden'); tag.classList.add('visible');
      }
    }
  }

  saveState();

  // Close cart drawer
  document.getElementById('cartDrawer').classList.add('hidden');
  document.getElementById('cartOverlay').classList.add('hidden');

  // Show receipt
  showReceipt(order);
  cart = [];
  renderCart();
  updateCartBadge();
}

// ============================================================
//  RECEIPT
// ============================================================
function showReceipt(order) {
  const content = document.getElementById('receiptContent');
  const itemsHtml = order.items.map(c =>
    `<div class="receipt-line"><span>${c.name} ×${c.qty}</span><span>${formatPeso(c.unitPrice * c.qty)}</span></div>`
  ).join('');

  content.innerHTML = `
    <div class="receipt-info">Date: ${order.date}  ${order.time}</div>
    ${order.customer !== 'Guest' ? `<div class="receipt-info">Customer: ${order.customer}</div>` : ''}
    <div style="margin-bottom:10px">${itemsHtml}</div>
    <div class="receipt-line"><span>Subtotal</span><span>${formatPeso(order.subtotal)}</span></div>
    <div class="receipt-line"><span>VAT (12%)</span><span>${formatPeso(order.tax)}</span></div>
    <div class="receipt-line receipt-total"><span>TOTAL</span><span>${formatPeso(order.total)}</span></div>
    <div style="text-align:center;margin-top:14px;font-family:'Caveat',cursive;font-size:16px;opacity:0.6">
      Thank you! Our team is preparing your order ☕
    </div>
  `;
  document.getElementById('receiptModal').classList.remove('hidden');
}

function afterReceipt() {
  closeModal('receiptModal');
  // Show feedback modal
  feedbackStar = 0;
  document.querySelectorAll('.star-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('feedbackComment').value = '';
  document.getElementById('feedbackModal').classList.remove('hidden');
}

// ============================================================
//  FEEDBACK
// ============================================================
function setFeedbackStar(n) {
  feedbackStar = n;
  document.querySelectorAll('.star-btn').forEach((b, i) => {
    b.classList.toggle('active', i < n);
  });
}

function submitFeedback() {
  const comment = document.getElementById('feedbackComment').value.trim();
  if (feedbackStar > 0) {
    // Save to shared state (staff POS feedback page)
    const saved = JSON.parse(localStorage.getItem('moodcafe_state') || '{}');
    if (!saved.feedbackList) saved.feedbackList = [];
    saved.feedbackList.push({
      date: today(), time: nowTime(),
      customer: customer.name,
      rating: feedbackStar,
      comment: comment || ''
    });
    localStorage.setItem('moodcafe_state', JSON.stringify(saved));
  }
  closeModal('feedbackModal');
  showThankYou();
}

function closeFeedback() {
  closeModal('feedbackModal');
  showThankYou();
}

function showThankYou() {
  const modal = document.getElementById('thankYouModal');
  const msg   = document.getElementById('tyMessage');
  const loy   = document.getElementById('tyLoyalty');

  if (customer.name !== 'Guest') {
    msg.textContent = `Your order is on its way, ${customer.name}! We hope you enjoy it ☕`;
  } else {
    msg.textContent = 'Your order has been received. Our team is preparing it with love ☕';
  }

  if (customer.visits >= 10) {
    loy.classList.remove('hidden');
    loy.textContent = '⭐ You\'re a loyal member! Enjoy your free size upgrade on drinks today.';
  } else if (customer.name !== 'Guest' && customer.visits > 0) {
    loy.classList.remove('hidden');
    loy.textContent = `⭐ You've visited ${customer.visits} time${customer.visits !== 1 ? 's' : ''}. ${10 - customer.visits} more visit${10 - customer.visits !== 1 ? 's' : ''} until your loyalty reward!`;
  }

  modal.classList.remove('hidden');
}

// ============================================================
//  RESET SESSION (after thank you)
// ============================================================
function resetSession() {
  closeModal('thankYouModal');
  document.getElementById('thankYouModal').querySelector('#tyLoyalty').classList.add('hidden');
  // Reset order state
  selectedMoodIdx = null;
  document.querySelectorAll('.mood-card').forEach(c => c.classList.remove('selected'));
  document.getElementById('comboSection').classList.add('hidden');
  document.getElementById('moodTextInput').value = '';
  document.getElementById('moodDetected').classList.add('hidden');
  navigateTo('order');
  showToast('Ready for your next order ✦');
}

// ============================================================
//  MENU PAGE
// ============================================================
function renderMenuPage() {
  const cats   = [...new Set(MENU.map(m => m.cat))];
  const catSel = document.getElementById('categoryFilter');
  catSel.innerHTML = '<option value="">All Categories</option>';
  cats.forEach(c => {
    const opt = document.createElement('option');
    opt.value = c; opt.textContent = c;
    catSel.appendChild(opt);
  });
  filterMenu();
}

function filterMenu() {
  const search = document.getElementById('menuSearch').value.toLowerCase();
  const diet   = document.getElementById('dietFilter').value;
  const cat    = document.getElementById('categoryFilter').value;

  const filtered = MENU.filter(item => {
    if (search && !item.name.toLowerCase().includes(search)) return false;
    if (diet   && !item.tags.includes(diet))                 return false;
    if (cat    && item.cat !== cat)                          return false;
    return true;
  });

  const grid = document.getElementById('menuGrid');
  grid.innerHTML = '';
  if (filtered.length === 0) {
    grid.innerHTML = '<div style="color:var(--text-muted);padding:40px;text-align:center;grid-column:1/-1">No items found.</div>';
    return;
  }
  filtered.forEach(item => {
    const card = document.createElement('div');
    card.className = 'menu-item-card' + (item.stock === 0 ? ' sold-out' : '');
    const stockLabel = item.stock === 0 ? '<span class="item-stock-badge stock-out">Sold Out</span>'
                     : item.stock < 5  ? `<span class="item-stock-badge stock-low">Low (${item.stock})</span>`
                     :                   `<span class="item-stock-badge stock-ok">In Stock</span>`;
    const tagsHtml = item.tags.map(t => `<span class="diet-tag ${t}">${t}</span>`).join('');
    const isSpecial = dailySpecial && (item.id === dailySpecial.foodId || item.id === dailySpecial.drinkId);
    const displayPrice = isSpecial ? item.price * (1 - dailySpecial.discount / 100) : item.price;

    card.innerHTML = `
      <div class="item-cat-badge">${item.cat}${isSpecial ? ' 🌟' : ''}</div>
      <div class="item-name">${item.name}</div>
      <div class="item-kcal">${item.cal} kcal · ${item.prot}g protein</div>
      ${tagsHtml ? `<div class="item-tags">${tagsHtml}</div>` : ''}
      <div class="item-footer">
        <div class="item-price">
          ${isSpecial ? `<span style="text-decoration:line-through;font-size:12px;color:var(--text-muted)">${formatPeso(item.price)}</span> ` : ''}
          ${formatPeso(displayPrice)}
        </div>
        ${stockLabel}
      </div>
      <div class="item-btns">
        <button class="item-add-btn" onclick="addToCart(${item.id})" ${item.stock===0?'disabled':''}>+ Add to Order</button>
        <button class="item-nut-btn" onclick="showNutrition(${item.id})">info ↗</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function showNutrition(id) {
  const item = findItem(id);
  if (!item) return;
  document.getElementById('nutModalName').textContent = item.name;
  const tagsHtml = item.tags.map(t => `<span class="diet-tag ${t}">${t}</span>`).join('');
  document.getElementById('nutModalContent').innerHTML = `
    <div class="nut-grid">
      <div class="nut-item"><div class="nut-val">${item.cal}</div><div class="nut-label">Calories</div></div>
      <div class="nut-item"><div class="nut-val">${item.prot}g</div><div class="nut-label">Protein</div></div>
      <div class="nut-item"><div class="nut-val">${item.carbs}g</div><div class="nut-label">Carbs</div></div>
      <div class="nut-item"><div class="nut-val">${item.fat}g</div><div class="nut-label">Fat</div></div>
    </div>
    ${tagsHtml ? `<div class="nut-tags" style="display:flex;flex-wrap:wrap;gap:6px;margin-top:10px">${tagsHtml}</div>` : ''}
    <p style="margin-top:14px;font-size:12px;color:var(--text-muted)">
      Price: ${formatPeso(item.price)}  ·  Stock: ${item.stock === 0 ? 'Sold Out' : item.stock + ' units'}
    </p>
  `;
  document.getElementById('nutritionModal').classList.remove('hidden');
}

// ============================================================
//  MY ORDERS
// ============================================================
function renderMyOrders() {
  const wrap = document.getElementById('myOrdersContent');
  const myOrders = myOrderIds.map(i => orderHistory[i]).filter(Boolean);
  if (myOrders.length === 0) {
    wrap.innerHTML = `
      <div class="my-empty">
        🧾 No orders yet this session.<br/>
        <small>Place an order and it'll show up here.</small>
      </div>`;
    return;
  }
  wrap.innerHTML = '';
  [...myOrders].reverse().forEach(order => {
    const card = document.createElement('div');
    card.className = 'my-order-card';
    const itemList = order.items.map(i => `${i.name} ×${i.qty}`).join(', ');
    card.innerHTML = `
      <div class="my-order-header">
        <div>
          <div style="font-family:var(--font-display);font-size:15px;color:var(--cream);margin-bottom:4px">Order — ${order.time}</div>
          <div class="my-order-date">${order.date}</div>
        </div>
        <div class="my-order-total">${formatPeso(order.total)}</div>
      </div>
      <div class="my-order-items">${itemList}</div>
    `;
    wrap.appendChild(card);
  });
}

// ============================================================
//  MOODBOT CHATBOT
// ============================================================
const MOODBOT_SYSTEM = `You are MoodBot, a friendly and knowledgeable assistant for G-4 Mood Café & Restaurant in the Philippines. You help customers find the perfect meal or drink based on their mood, dietary needs, allergies, and preferences.

CURRENT CUSTOMER: ${customer?.name || 'Guest'}

DIETARY GUIDANCE:
- Nut allergy: Warn about Pesto Pasta (pine nuts), Choco Chip Cookies (may contain nuts). Safe: most items but advise to check.
- Lactose intolerant: Avoid dairy-based drinks (lattes, cappuccino, hot chocolate, carbonara). Safe: Americano, black teas, oat milk latte (oat milk), aglio e olio, most snacks. Milk alternatives available: Oat (+₱15), Almond (+₱15), Soy (+₱10), Coconut (+₱15).
- Gluten intolerance/celiac: Avoid pasta, pizza, sandwiches, pancakes, donuts, burgers. Safe: Bacon & Eggs, Overnight Oats Bowl, most drinks, French Fries, Edamame, Fruit Bowl.
- Shellfish/seafood allergy: Avoid Tuna Melt Sandwich.
- Diabetes/low sugar: Recommend low-calorie, low-carb options. Suggest Americano, Chamomile Tea, plain eggs, Overnight Oats, Avocado Toast. Avoid sweet lattes, donuts, pancakes, smoothies.
- Vegan: Veggie Quinoa Burger, Avocado Toast, Aglio e Olio, Vegan Garden Pizza, French Fries, Fruit Bowl, Edamame, Chamomile Tea, Americano, Cold Brew, Iced Tea, Oat Milk Latte, Smoothies, Lavender Lemonade.
- Vegetarian: Wide selection available.
- Pregnancy: Avoid carbonara (raw egg), high-caffeine. Suggest decaf or matcha, well-cooked meals.
- IBS/sensitive stomach: Avoid high-fat fried foods and spicy items. Suggest oats, plain toast, chamomile tea, fruit bowl.
- Keto/low carb: Avoid pasta, pizza, bread, fries, pancakes. Focus on eggs, bacon, burgers (no bun), drinks without sugar.

CAFÉ INFO:
- Open: 7am–10pm daily
- WiFi: MoodCafe_Guest | Password: espresso2024
- Loyalty: 10+ visits = free size upgrade on drinks
- Milk alternatives for any drink: Oat (+₱15), Almond (+₱15), Soy (+₱10), Coconut (+₱15)
- Currency: Philippine Peso (₱)
- Self-ordering kiosk — customers build their order here and pay at the counter

Keep responses warm, concise, and helpful. Use emojis naturally. Recommend specific menu items with prices when relevant. Never make the customer feel like a burden for having dietary restrictions.`;

function buildMenuContext() {
  return MENU.map(i => `${i.name} (₱${i.price}, ${i.cal}kcal, ${i.tags.join('/')||'—'})`).join('\n');
}

function toggleChatbot() {
  const panel = document.getElementById('chatbotPanel');
  panel.classList.toggle('hidden');
  if (!panel.classList.contains('hidden')) {
    document.getElementById('chatInput').focus();
  }
}

function sendChat() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';
  appendChat('user', text);
  chatHistory.push({role:'user', content: text});
  const typingId = showTyping();
  callMoodBotAI(typingId);
}

function showTyping() {
  const msgs = document.getElementById('chatMessages');
  const id   = 'typing_' + Date.now();
  const div  = document.createElement('div');
  div.className = 'chat-msg bot';
  div.id = id;
  div.innerHTML = `<span class="chat-avatar">🤖</span><div class="chat-bubble typing-bubble"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
  return id;
}

async function callMoodBotAI(typingId) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: MOODBOT_SYSTEM,
        messages: chatHistory
      })
    });
    const data  = await response.json();
    const reply = data.content?.[0]?.text || "Sorry, I couldn't process that! Try again?";
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    chatHistory.push({role:'assistant', content: reply});
    appendChat('bot', formatBotReply(reply));
  } catch(err) {
    const typingEl = document.getElementById(typingId);
    if (typingEl) typingEl.remove();
    appendChat('bot', "⚠️ I'm having trouble connecting right now. Try again in a moment!");
    console.error('MoodBot error:', err);
  }
}

function formatBotReply(text) {
  return text
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>')
    .replace(/\*(.*?)\*/g,'<em>$1</em>')
    .replace(/\n•\s/g,'<br/>• ')
    .replace(/\n-\s/g,'<br/>• ')
    .replace(/\n(\d+)\.\s/g,'<br/>$1. ')
    .replace(/\n/g,'<br/>');
}

function appendChat(role, html) {
  const msgs   = document.getElementById('chatMessages');
  const div    = document.createElement('div');
  div.className = `chat-msg ${role}`;
  const avatar  = role === 'bot' ? '🤖' : '😊';
  div.innerHTML = `<span class="chat-avatar">${avatar}</span><div class="chat-bubble">${html}</div>`;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}