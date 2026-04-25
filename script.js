  (function(){
    // ---------- FULL MENU DATA (extracted from images) ----------
    const menuItems = [
      // Milkshakes
      { name: "Milkshake Vanilla", category: "milkshakes", price: 150, desc: "Classic vanilla shake", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Chocolate", category: "milkshakes", price: 150, desc: "Rich chocolate shake",  image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Mango", category: "milkshakes", price: 150, desc: "Tropical mango",  image: "./assets/Milkshake/Milkshake.jpg"},
      { name: "Milkshake Pistachio", category: "milkshakes", price: 180, desc: "Creamy pistachio",  image: "./assets/Milkshake/Milkshake.jpg"},
      { name: "Milkshake Strawberry", category: "milkshakes", price: 150, desc: "Sweet strawberry", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Caramel", category: "milkshakes", price: 150, desc: "Buttery caramel", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Oreo", category: "milkshakes", price: 150, desc: "Cookies & cream", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Nutella", category: "milkshakes", price: 150, desc: "Hazelnut cocoa", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Blueberry", category: "milkshakes", price: 150, desc: "Vibrant blueberry", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Snickers", category: "milkshakes", price: 150, desc: "Caramel peanut", image: "./assets/Milkshake/Milkshake.jpg" },
      { name: "Milkshake Lotus", category: "milkshakes", price: 150, desc: "Biscoff cookie", image: "./assets/Milkshake/Milkshake.jpg" },
      // Iced Coffee
      { name: "Iced Latte", category: "iced_coffee", price: 120, desc: "Smooth espresso & milk", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Iced Mocha", category: "iced_coffee", price: 160, desc: "Chocolate & espresso", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Iced Spanish Latte", category: "iced_coffee", price: 160, desc: "Sweetened condensed milk", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Iced Caramel Macchiato", category: "iced_coffee", price: 160, desc: "Caramel vanilla", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Iced White Mocha", category: "iced_coffee", price: 160, desc: "White chocolate", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Classic Frappuccino", category: "iced_coffee", price: 160, desc: "Blended coffee", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Caramel Frappuccino", category: "iced_coffee", price: 160, desc: "Caramel blended", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Chocolate Frappuccino", category: "iced_coffee", price: 160, desc: "Choc blended", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Pistachio Frappuccino", category: "iced_coffee", price: 170, desc: "Nutty & sweet", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      { name: "Matcha Frappuccino", category: "iced_coffee", price: 170, desc: "Green tea sweet", image: "./assets/IcedCoffee/IcedCoffee.jpg" },
      // Fresh Juices
      { name: "Mango Juice", category: "juices", price: 110, desc: "Fresh mango", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Guava Juice", category: "juices", price: 110, desc: "Sweet guava", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Banana Juice", category: "juices", price: 110, desc: "Creamy banana", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Lemon Juice", category: "juices", price: 100, desc: "Zesty lemon", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Strawberry Juice", category: "juices", price: 110, desc: "Fresh strawberry", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Watermelon Juice", category: "juices", price: 110, desc: "Refreshing melon", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Lemon Mint Juice", category: "juices", price: 110, desc: "Cool mint", image: "./assets/FreshJuices/FreshJuices.png" },
      { name: "Avocado Nuts", category: "juices", price: 160, desc: "Avocado & nuts", image: "./assets/FreshJuices/FreshJuices.png" },
      // Mix Juice / Soda / Smoothie
      { name: "Florida Mix", category: "smoothie", price: 130, desc: "Mixed citrus", image: "./assets/Smoothie/Mix.png" },
      { name: "Manhattan Mix", category: "smoothie", price: 130, desc: "Tropical blend", image: "./assets/Smoothie/Mix.png" },
      { name: "Sunshine Soda", category: "smoothie", price: 110, desc: "Citrus sparkle", image: "./assets/Smoothie/Mix.png" },
      { name: "Sunrise Soda", category: "smoothie", price: 110, desc: "Orange sunrise", image: "./assets/Smoothie/Mix.png" },
      { name: "Classic Mojito", category: "smoothie", price: 110, desc: "Lime mint soda", image: "./assets/Smoothie/Mix.png" },
      { name: "Blueberry Mojito", category: "smoothie", price: 130, desc: "Blueberry mojito", image: "./assets/Smoothie/Mix.png" },
      { name: "Passion Mojito", category: "smoothie", price: 130, desc: "Passion fruit", image: "./assets/Smoothie/Mix.png" },
      { name: "Strawberry Mojito", category: "smoothie", price: 130, desc: "Strawberry fizz", image: "./assets/Smoothie/Mix.png" },
      { name: "Mango Smoothie", category: "smoothie", price: 110, desc: "Creamy mango", image: "./assets/Smoothie/Mix.png" },
      { name: "Strawberry Smoothie", category: "smoothie", price: 110, desc: "Berry blend", image: "./assets/Smoothie/Mix.png" },
      { name: "Watermelon Smoothie", category: "smoothie", price: 120, desc: "Watermelon mint", image: "./assets/Smoothie/Mix.png" },
      // Basic Coffee
      { name: "Turkish Coffee (Single)", category: "basic_coffee", price: 60, desc: "Traditional single", image: "./assets/Coffee/coffee.png" },
      { name: "Turkish Coffee (Double)", category: "basic_coffee", price: 70, desc: "Double strong", image: "./assets/Coffee/coffee.png" },
      { name: "French Coffee", category: "basic_coffee", price: 90, desc: "French press style", image: "./assets/Coffee/coffee.png" },
      { name: "Hazelnut Coffee", category: "basic_coffee", price: 90, desc: "Nutty aroma", image: "./assets/Coffee/coffee.png" },
      // Cold Drinks
      { name: "Soft Drink", category: "cold_drinks", price: 60, desc: "Can soda", image: "https://images.unsplash.com/photo-1622484211884-8e8e5eb5df12?w=400&h=400&fit=crop" },
      { name: "Red Bull", category: "cold_drinks", price: 120, desc: "Energy drink", image: "https://images.unsplash.com/photo-1622484211884-8e8e5eb5df12?w=400&h=400&fit=crop" },
      { name: "Red Bull Flavor", category: "cold_drinks", price: 140, desc: "Flavored energy", image: "https://images.unsplash.com/photo-1622484211884-8e8e5eb5df12?w=400&h=400&fit=crop" },
      { name: "Small Water", category: "cold_drinks", price: 15, desc: "Mineral water", image: "https://images.unsplash.com/photo-1616118132534-381e8988ff92?w=400&h=400&fit=crop" },
      // Matcha
      { name: "Matcha Latte", category: "matcha", price: 120, desc: "Smooth matcha", image: "./assets/Matcha/Matcha.webp" },
      { name: "Coconut Matcha Latte", category: "matcha", price: 170, desc: "Tropical matcha", image: "./assets/Matcha/Matcha.webp" },
      { name: "Iced Matcha Latte", category: "matcha", price: 130, desc: "Chilled matcha", image: "./assets/Matcha/Matcha.webp" },
      { name: "Iced Spanish Matcha", category: "matcha", price: 160, desc: "Sweet matcha", image: "./assets/Matcha/Matcha.webp" },
      // Espresso
      { name: "Espresso", category: "espresso", price: 70, desc: "Single shot", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop" },
      { name: "Macchiato (Double)", category: "espresso", price: 100, desc: "Espresso stain", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop" },
      { name: "Americano", category: "espresso", price: 90, desc: "Watered espresso", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop" },
      { name: "Cortado", category: "espresso", price: 100, desc: "Balanced milk", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop" },
      { name: "Latte", category: "espresso", price: 120, desc: "Creamy latte", image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=400&h=400&fit=crop" },
      // Hot Drinks
      { name: "Tea", category: "hot_drinks", price: 50, desc: "Classic tea", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop" },
      { name: "Nescafe", category: "hot_drinks", price: 120, desc: "Instant coffee", image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400&h=400&fit=crop" },
      { name: "Green Tea", category: "hot_drinks", price: 60, desc: "Fresh green", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop" },
      { name: "Flavored Tea", category: "hot_drinks", price: 70, desc: "Fruity tea", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop" },
      { name: "Yansoon", category: "hot_drinks", price: 50, desc: "Anise tea", image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop" },
      { name: "Hot Chocolate Hazelnut", category: "hot_drinks", price: 180, desc: "Rich hazelnut cocoa", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop" },
      { name: "Sahlab with Nuts", category: "hot_drinks", price: 170, desc: "Creamy sahlab", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop" },
      { name: "Cappuccino", category: "hot_drinks", price: 130, desc: "Foam perfect", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop" },
      { name: "Flat White", category: "hot_drinks", price: 110, desc: "Velvety microfoam", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop" },
      { name: "Spanish Latte", category: "hot_drinks", price: 140, desc: "Sweetened latte", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop" },
      { name: "Caramel Mocha", category: "hot_drinks", price: 150, desc: "Caramel chocolate", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400&h=400&fit=crop" },
      { name: "Hot Chocolate Marshmallow", category: "hot_drinks", price: 180, desc: "Topped marshmallows", image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=400&h=400&fit=crop" },
      // Desserts (sample)
      { name: "Lotus Cheesecake", category: "desserts", price: 160, desc: "Biscoff cheesecake", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop" },
      { name: "Chocolate Cheesecake", category: "desserts", price: 150, desc: "Decadent chocolate", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop" },
      { name: "Pistachio Cheesecake", category: "desserts", price: 180, desc: "Green delight", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop" },
      { name: "Red Velvet Cake", category: "desserts", price: 150, desc: "Classic red velvet", image: "https://images.unsplash.com/photo-1587310133308-8b8c2e5ad1a0?w=400&h=400&fit=crop" },
      { name: "Molten Cake", category: "desserts", price: 140, desc: "Lava chocolate", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=400&fit=crop" },
      { name: "Nutella San Sebastian", category: "desserts", price: 180, desc: "Basque cheesecake", image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=400&fit=crop" },
      // Pancake
      { name: "Nutella Pancake", category: "pancake", price: 150, desc: "Fluffy Nutella", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop" },
      { name: "Lotus Pancake", category: "pancake", price: 150, desc: "Biscoff spread", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop" },
      { name: "Kinder Pancake", category: "pancake", price: 150, desc: "Kinder chocolate", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop" },
      { name: "Pistachio Pancake", category: "pancake", price: 170, desc: "Nut heaven", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400&h=400&fit=crop" },
      // Sundae
      { name: "Blueberry Sundae", category: "sundae", price: 100, desc: "Berry sundae", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop" },
      { name: "Nutella Sundae", category: "sundae", price: 120, desc: "Hazelnut sundae", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop" },
      { name: "Lotus Sundae", category: "sundae", price: 120, desc: "Cookie butter", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop" },
      { name: "Pistachio Sundae", category: "sundae", price: 150, desc: "Pistachio cream", image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=400&fit=crop" },
      // Waffle
      { name: "Nutella Waffle", category: "waffle", price: 150, desc: "Crispy waffle", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop" },
      { name: "Lotus Waffle", category: "waffle", price: 150, desc: "Lotus spread", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop" },
      { name: "Kinder Waffle", category: "waffle", price: 150, desc: "Kinder chocolate", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop" },
      { name: "Four Seasons Waffle", category: "waffle", price: 180, desc: "Mix of toppings", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop" },
      { name: "Waffle Pan Nutella", category: "waffle", price: 150, desc: "Pan baked Nutella", image: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=400&h=400&fit=crop" }
    ];

    // Categories for navigation (with smaller icons and text in CSS)
    const categories = [
      { id: "milkshakes", name: "Milkshakes", icon: "fas fa-blender" },
      { id: "iced_coffee", name: "Iced Coffee", icon: "fas fa-mug-hot" },
      { id: "juices", name: "Juices", icon: "fas fa-apple-alt" },
      { id: "smoothie", name: "Smoothies", icon: "fas fa-carrot" },
      { id: "basic_coffee", name: "Coffee", icon: "fas fa-coffee" },
      { id: "matcha", name: "Matcha", icon: "fas fa-leaf" },
      { id: "espresso", name: "Espresso", icon: "fas fa-mug-saucer" },
      { id: "hot_drinks", name: "Hot Drinks", icon: "fas fa-fire" },
      { id: "desserts", name: "Desserts", icon: "fas fa-cake-candles" },
      { id: "pancake", name: "Pancakes", icon: "fas fa-egg" },
      { id: "sundae", name: "Sundaes", icon: "fas fa-ice-cream" },
      { id: "waffle", name: "Waffles", icon: "fas fa-waffle" },
      { id: "selection", name: "Cart", icon: "fas fa-basket-shopping" }
    ];

    const STORAGE_KEY = 'charlies_menu_cart';
    let selection = [];
    let nextId = 0;
    let activeCategory = "milkshakes";
    let currentSearch = "";
    let isLoading = false;
    let loadTimeout = null;
    let cardObserver = null;
    const dynamicContainer = document.getElementById("dynamicContent");
    const searchInput = document.getElementById("searchInput");
    const searchWrapper = document.getElementById("searchWrapper");
    const bottomNav = document.getElementById("bottomNav");

    function loadSelection() {
      const stored = localStorage.getItem(STORAGE_KEY);
      if(stored) {
        try {
          const parsed = JSON.parse(stored);
          if(Array.isArray(parsed)) { selection = parsed; if(selection.length) nextId = Math.max(...selection.map(i=>i.id)) + 1; }
        } catch(e) {}
      }
    }
    function saveSelection() { localStorage.setItem(STORAGE_KEY, JSON.stringify(selection)); }

    function showToast(itemName) {
      let toast = document.querySelector('.toast-notification');
      if(toast) toast.remove();
      toast = document.createElement('div');
      toast.className = 'toast-notification';
      toast.innerHTML = `<i class="fas fa-check-circle"></i> ${itemName} added`;
      document.body.appendChild(toast);
      setTimeout(()=> toast.classList.add('show'), 10);
      setTimeout(()=> { toast.classList.remove('show'); setTimeout(()=>toast.remove(), 300); }, 1800);
    }

    function addToSelection(name, price) {
      let existing = selection.find(i => i.name === name);
      if(existing) existing.quantity++;
      else selection.push({ id: nextId++, name, price, quantity: 1 });
      saveSelection();
      showToast(name);
      if(activeCategory === "selection") renderSelectionPage();
    }
    function updateQty(id, delta) {
      let idx = selection.findIndex(i => i.id === id);
      if(idx !== -1) {
        let newQty = selection[idx].quantity + delta;
        if(newQty <= 0) selection.splice(idx,1);
        else selection[idx].quantity = newQty;
        saveSelection();
        if(activeCategory === "selection") renderSelectionPage();
      }
    }
    function removeItem(id) { selection = selection.filter(i => i.id !== id); saveSelection(); if(activeCategory === "selection") renderSelectionPage(); }
    function clearAll() { selection = []; saveSelection(); if(activeCategory === "selection") renderSelectionPage(); }

    function renderSelectionPage() {
      if(!selection.length) {
        dynamicContainer.innerHTML = `<div class="selection-view"><div class="selection-header"><h3><i class="fas fa-basket-shopping"></i> Your Cart</h3><button id="clearAllBtn" class="clear-btn">Clear</button></div><div class="empty-selection">✨ Tap + to add delicious items</div><div class="selection-total"><span>Total:</span><span>0 EGP</span></div></div>`;
        let btn = document.getElementById("clearAllBtn"); if(btn) btn.onclick = clearAll;
        return;
      }
      let total = 0;
      let itemsHtml = selection.map(item => {
        total += item.price * item.quantity;
        return `<div class="selection-item" data-id="${item.id}"><div class="item-details"><div class="item-title">${item.name}</div><div class="item-price-sm">${item.price} EGP</div></div><div class="item-actions"><button class="qty-btn dec-qty" data-id="${item.id}">-</button><span class="item-qty">${item.quantity}</span><button class="qty-btn inc-qty" data-id="${item.id}">+</button><button class="remove-item" data-id="${item.id}"><i class="fas fa-trash-can"></i></button></div></div>`;
      }).join('');
      dynamicContainer.innerHTML = `<div class="selection-view"><div class="selection-header"><h3><i class="fas fa-basket-shopping"></i> Your Cart</h3><button id="clearAllBtn" class="clear-btn">Clear</button></div><div class="selection-list">${itemsHtml}</div><div class="selection-total"><span>Total:</span><span>${total} EGP</span></div></div>`;
      document.querySelectorAll(".dec-qty").forEach(btn=> btn.addEventListener("click",(e)=> updateQty(parseInt(btn.dataset.id), -1)));
      document.querySelectorAll(".inc-qty").forEach(btn=> btn.addEventListener("click",(e)=> updateQty(parseInt(btn.dataset.id), 1)));
      document.querySelectorAll(".remove-item").forEach(btn=> btn.addEventListener("click",(e)=> removeItem(parseInt(btn.dataset.id))));
      let clearBtn = document.getElementById("clearAllBtn"); if(clearBtn) clearBtn.onclick = clearAll;
    }

    function getFilteredMenu() {
      let filtered = menuItems.filter(i => i.category === activeCategory);
      if(currentSearch.trim()) {
        let kw = currentSearch.toLowerCase();
        filtered = filtered.filter(i => i.name.toLowerCase().includes(kw) || i.desc.toLowerCase().includes(kw));
      }
      return filtered;
    }

    function renderMenuCards(items) {
      if(!items.length) { dynamicContainer.innerHTML = `<div class="no-results"><i class="fas fa-search"></i> No items found</div>`; return; }
      dynamicContainer.innerHTML = items.map(item => `
        <div class="menu-card">
          <div class="card-img"><img src="${item.image}" alt="${item.name}" loading="lazy" onerror="this.src='https://placehold.co/400x400?text=Charlie\'s'"></div>
          <div class="card-info">
            <div class="item-name">${item.name}</div>
            <div class="item-desc">${item.desc}</div>
            <div class="price-row">
              <div class="price">${item.price} EGP</div>
              <button class="add-btn" data-name="${item.name}" data-price="${item.price}"><i class="fas fa-plus"></i></button>
            </div>
          </div>
        </div>`).join('');
      document.querySelectorAll(".add-btn").forEach(btn=> btn.addEventListener("click",(e)=>{
        e.stopPropagation();
        btn.classList.add("added-animation"); setTimeout(()=> btn.classList.remove("added-animation"),300);
        addToSelection(btn.dataset.name, parseInt(btn.dataset.price));
      }));
    }

    function observeCards() {
      if(cardObserver) cardObserver.disconnect();
      let cards = document.querySelectorAll(".menu-card");
      cards.forEach(c=>c.classList.remove("revealed"));
      cardObserver = new IntersectionObserver(entries=> entries.forEach(e=> { if(e.isIntersecting){ e.target.classList.add("revealed"); cardObserver.unobserve(e.target); } }), { threshold:0.1 });
      cards.forEach(c=>cardObserver.observe(c));
      cards.forEach(c=>{ if(c.getBoundingClientRect().top < window.innerHeight-80) c.classList.add("revealed"); });
    }

    function refreshMenu() {
      if(isLoading || activeCategory === "selection") return;
      renderMenuCards(getFilteredMenu());
      observeCards();
    }

    function switchCategory(catId) {
      if(loadTimeout) clearTimeout(loadTimeout);
      isLoading = true;
      dynamicContainer.innerHTML = `<div class="loading-spinner"><div class="spinner"></div></div>`;
      loadTimeout = setTimeout(()=>{
        activeCategory = catId;
        if(activeCategory === "selection") { searchWrapper.classList.add("search-hidden"); renderSelectionPage(); }
        else { searchWrapper.classList.remove("search-hidden"); renderMenuCards(getFilteredMenu()); observeCards(); }
        isLoading = false;
        loadTimeout = null;
      }, 200);
    }

    function renderBottomNav() {
      bottomNav.innerHTML = categories.map(cat => `<button class="nav-item ${activeCategory===cat.id ? 'active':''}" data-category="${cat.id}"><i class="${cat.icon}"></i><span>${cat.name}</span></button>`).join('');
      document.querySelectorAll(".nav-item").forEach(btn=> btn.addEventListener("click",()=>{
        let catId = btn.dataset.category;
        if(catId === activeCategory || isLoading) return;
        if(catId !== "selection") { searchInput.value = ""; currentSearch = ""; }
        document.querySelectorAll(".nav-item").forEach(n=> n.classList.remove("active"));
        btn.classList.add("active");
        switchCategory(catId);
        document.querySelector(".menu-section").scrollIntoView({ behavior: "smooth", block:"start" });
      }));
    }

    let searchDeb;
    function handleSearch(e) {
      if(activeCategory === "selection") return;
      if(searchDeb) clearTimeout(searchDeb);
      searchDeb = setTimeout(()=>{
        currentSearch = e.target.value.trim();
        if(!isLoading){
          dynamicContainer.style.opacity = "0.6";
          setTimeout(()=>{ refreshMenu(); dynamicContainer.style.opacity="1"; }, 120);
        } else refreshMenu();
      }, 250);
    }

    loadSelection();
    renderBottomNav();
    searchInput.addEventListener("input", handleSearch);
    switchCategory("milkshakes");
  })();
