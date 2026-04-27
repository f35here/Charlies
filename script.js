  (function(){
    // ---------- FULL MENU DATA (extracted from images) ----------
    const menuItems = [
      // Milkshakes (IMAGES DONE)
      { name: "Milkshake Vanilla", category: "milkshakes", price: 150, desc: "Classic vanilla shake", image: "./assets/Milkshake/Milkshake Vanilla.jpg" },
      { name: "Milkshake Chocolate", category: "milkshakes", price: 150, desc: "Rich chocolate shake",  image: "./assets/Milkshake/Milkshake Chocolate.jpg" },
      { name: "Milkshake Mango", category: "milkshakes", price: 150, desc: "Tropical mango",  image: "./assets/Milkshake/Milkshake Mango.jpg"},
      { name: "Milkshake Pistachio", category: "milkshakes", price: 180, desc: "Creamy pistachio",  image: "./assets/Milkshake/Milkshake Pistachio.png"},
      { name: "Milkshake Strawberry", category: "milkshakes", price: 150, desc: "Sweet strawberry", image: "./assets/Milkshake/Milkshake Strawberry.jpg" },
      { name: "Milkshake Caramel", category: "milkshakes", price: 150, desc: "Buttery caramel", image: "./assets/Milkshake/Milkshake Caramel.jpg" },
      { name: "Milkshake Oreo", category: "milkshakes", price: 150, desc: "Cookies & cream", image: "./assets/Milkshake/Milkshake Oreo.webp" },
      { name: "Milkshake Nutella", category: "milkshakes", price: 150, desc: "Hazelnut cocoa", image: "./assets/Milkshake/Milkshake Nutella.webp" },
      { name: "Milkshake Blueberry", category: "milkshakes", price: 150, desc: "Vibrant blueberry", image: "./assets/Milkshake/Milkshake Blueberry.jpg" },
      { name: "Milkshake Snickers", category: "milkshakes", price: 150, desc: "Caramel peanut", image: "./assets/Milkshake/Milkshake Snickers.webp" },
      { name: "Milkshake Lotus", category: "milkshakes", price: 150, desc: "Biscoff cookie", image: "./assets/Milkshake/Milkshake Lotus.jpg" },
      // Iced Coffee (IMAGES DONE)
      { name: "Iced Latte", category: "iced_coffee", price: 120, desc: "Smooth espresso & milk", image: "./assets/IcedCoffee/Iced Latte.jpg" },
      { name: "Iced Mocha", category: "iced_coffee", price: 160, desc: "Chocolate & espresso", image: "./assets/IcedCoffee/Iced Mocha.webp" },
      { name: "Iced Spanish Latte", category: "iced_coffee", price: 160, desc: "Sweetened condensed milk", image: "./assets/IcedCoffee/Iced Spanish Latte.jpg" },
      { name: "Iced Caramel Macchiato", category: "iced_coffee", price: 160, desc: "Caramel vanilla", image: "./assets/IcedCoffee/Iced Caramel Macchiato.jpg" },
      { name: "Iced White Mocha", category: "iced_coffee", price: 160, desc: "White chocolate", image: "./assets/IcedCoffee/Iced White Mocha.webp" },
      { name: "Classic Frappuccino", category: "iced_coffee", price: 160, desc: "Blended coffee", image: "./assets/IcedCoffee/Classic Frappuccino.jpg" },
      { name: "Caramel Frappuccino", category: "iced_coffee", price: 160, desc: "Caramel blended", image: "./assets/IcedCoffee/Caramel Frappuccino.jpg" },
      { name: "Chocolate Frappuccino", category: "iced_coffee", price: 160, desc: "Choc blended", image: "./assets/IcedCoffee/Chocolate Frappuccino.avif" },
      { name: "Pistachio Frappuccino", category: "iced_coffee", price: 170, desc: "Nutty & sweet", image: "./assets/IcedCoffee/Pistachio Frappuccino.jpg" },
      { name: "Matcha Frappuccino", category: "iced_coffee", price: 170, desc: "Green tea sweet", image: "./assets/IcedCoffee/Matcha Frappuccino.webp" },
      // Fresh Juices (IMAGES DONE)
      { name: "Mango Juice", category: "juices", price: 110, desc: "Fresh mango", image: "./assets/FreshJuices/Mango Juice.jpg" },
      { name: "Guava Juice", category: "juices", price: 110, desc: "Sweet guava", image: "./assets/FreshJuices/Guava Juice.jpg" },
      { name: "Banana Juice", category: "juices", price: 110, desc: "Creamy banana", image: "./assets/FreshJuices/Banana Juice.avif" },
      { name: "Lemon Juice", category: "juices", price: 100, desc: "Zesty lemon", image: "./assets/FreshJuices/Lemon Juice.jpg" },
      { name: "Strawberry Juice", category: "juices", price: 110, desc: "Fresh strawberry", image: "./assets/FreshJuices/Strawberry Juice.jpg" },
      { name: "Watermelon Juice", category: "juices", price: 110, desc: "Refreshing melon", image: "./assets/FreshJuices/Watermelon Juice.jpg" },
      { name: "Lemon Mint Juice", category: "juices", price: 110, desc: "Cool mint", image: "./assets/FreshJuices/Lemon Mint Juice.jpg" },
      { name: "Avocado Nuts", category: "juices", price: 160, desc: "Avocado & nuts", image: "./assets/FreshJuices/Avocado Nuts.jpg" },
      // Mix Juice / Soda / Smoothie (IMAGES DONE)
      { name: "Florida Mix", category: "smoothie", price: 130, desc: "Mixed citrus", image: "./assets/Smoothie/Florida Mix.png" },
      { name: "Manhattan Mix", category: "smoothie", price: 130, desc: "Tropical blend", image: "./assets/Smoothie/Manhattan Mix.jpg" },
      { name: "Sunshine Soda", category: "smoothie", price: 110, desc: "Citrus sparkle", image: "./assets/Smoothie/Sunshine Soda.webp" },
      { name: "Sunrise Soda", category: "smoothie", price: 110, desc: "Orange sunrise", image: "./assets/Smoothie/Sunrise Soda.webp" },
      { name: "Classic Mojito", category: "smoothie", price: 110, desc: "Lime mint soda", image: "./assets/Smoothie/Classic Mojito.jpg" },
      { name: "Blueberry Mojito", category: "smoothie", price: 130, desc: "Blueberry mojito", image: "./assets/Smoothie/Blueberry Mojito.jpg" },
      { name: "Passion Mojito", category: "smoothie", price: 130, desc: "Passion fruit", image: "./assets/Smoothie/Passion Mojito.jpg" },
      { name: "Strawberry Mojito", category: "smoothie", price: 130, desc: "Strawberry fizz", image: "./assets/Smoothie/Strawberry Mojito.jpg" },
      { name: "Mango Smoothie", category: "smoothie", price: 110, desc: "Creamy mango", image: "./assets/Smoothie/Mango Smoothie.jpg" },
      { name: "Strawberry Smoothie", category: "smoothie", price: 110, desc: "Berry blend", image: "./assets/Smoothie/Strawberry Smoothie.jpg" },
      { name: "Watermelon Smoothie", category: "smoothie", price: 120, desc: "Watermelon mint", image: "./assets/Smoothie/Watermelon Smoothie.jpg" },
      // Basic Coffee (IMAGES DONE)
      { name: "Turkish Coffee (Single)", category: "basic_coffee", price: 60, desc: "Traditional single", image: "./assets/Coffee/Turkish Coffee (Single).jpg" },
      { name: "Turkish Coffee (Double)", category: "basic_coffee", price: 70, desc: "Double strong", image: "./assets/Coffee/Turkish Coffee (Double).jpg" },
      { name: "French Coffee", category: "basic_coffee", price: 90, desc: "French press style", image: "./assets/Coffee/French Coffee.jpg" },
      { name: "Hazelnut Coffee", category: "basic_coffee", price: 90, desc: "Nutty aroma", image: "./assets/Coffee/Hazelnut Coffee.jpg" },
      // Cold Drinks
      { name: "Soft Drink", category: "cold_drinks", price: 60, desc: "Can soda", image: "./assets/Cold Drinks/Soft Drink.jpg" },
      { name: "Red Bull", category: "cold_drinks", price: 120, desc: "Energy drink", image: "./assets/Cold Drinks/Red Bull.jpg" },
      { name: "Red Bull Flavor", category: "cold_drinks", price: 140, desc: "Flavored energy", image: "./assets/Cold Drinks/Red Bull Flavor.jpg" },
      { name: "Small Water", category: "cold_drinks", price: 15, desc: "Mineral water", image: "./assets/Cold Drinks/Small Water.jpg" },
      // Matcha
      { name: "Matcha Latte", category: "matcha", price: 120, desc: "Smooth matcha", image: "./assets/Matcha/Matcha Latte.jpg" },
      { name: "Coconut Matcha Latte", category: "matcha", price: 170, desc: "Tropical matcha", image: "./assets/Matcha/Coconut Matcha Latte.jpg" },
      { name: "Iced Matcha Latte", category: "matcha", price: 130, desc: "Chilled matcha", image: "./assets/Matcha/Iced Matcha Latte.webp" },
      { name: "Iced Spanish Matcha", category: "matcha", price: 160, desc: "Sweet matcha", image: "./assets/Matcha/Iced Spanish Matcha.jpg" },
      // Espresso
      { name: "Espresso", category: "espresso", price: 70, desc: "Single shot", image: "./assets/Espresso/Espresso.webp" },
      { name: "Macchiato (Double)", category: "espresso", price: 100, desc: "Espresso stain", image: "./assets/Espresso/Macchiato (Double).webp" },
      { name: "Americano", category: "espresso", price: 90, desc: "Watered espresso", image: "./assets/Espresso/Americano.webp" },
      { name: "Cortado", category: "espresso", price: 100, desc: "Balanced milk", image: "./assets/Espresso/Cortado.jpg" },
      { name: "Latte", category: "espresso", price: 120, desc: "Creamy latte", image: "./assets/Espresso/Latte.jpg" },
      // Hot Drinks
      { name: "Tea", category: "hot_drinks", price: 50, desc: "Classic tea", image: "./assets/Hot Drinks/Tea.jpg" },
      { name: "Nescafe", category: "hot_drinks", price: 120, desc: "Instant coffee", image: "./assets/Hot Drinks/Nescafe.webp" },
      { name: "Green Tea", category: "hot_drinks", price: 60, desc: "Fresh green", image: "./assets/Hot Drinks/Green Tea.webp" },
      { name: "Flavored Tea", category: "hot_drinks", price: 70, desc: "Fruity tea", image: "./assets/Hot Drinks/Flavored Tea.webp" },
      { name: "Yansoon", category: "hot_drinks", price: 50, desc: "Anise tea", image: "./assets/Hot Drinks/Yansoon.jpg" },
      { name: "Hot Chocolate Hazelnut", category: "hot_drinks", price: 180, desc: "Rich hazelnut cocoa", image: "./assets/Hot Drinks/Hot Chocolate Hazelnut.jpg" },
      { name: "Sahlab with Nuts", category: "hot_drinks", price: 170, desc: "Creamy sahlab", image: "./assets/Hot Drinks/Sahlab with Nuts.jpg" },
      { name: "Cappuccino", category: "hot_drinks", price: 130, desc: "Foam perfect", image: "./assets/Hot Drinks/Cappuccino.jpg" },
      { name: "Flat White", category: "hot_drinks", price: 110, desc: "Velvety microfoam", image: "./assets/Hot Drinks/Flat White.jpg" },
      { name: "Spanish Latte", category: "hot_drinks", price: 140, desc: "Sweetened latte", image: "./assets/Hot Drinks/Spanish Latte.jpg" },
      { name: "Caramel Mocha", category: "hot_drinks", price: 150, desc: "Caramel chocolate", image: "./assets/Hot Drinks/Caramel Mocha.webp" },
      { name: "Hot Chocolate Marshmallow", category: "hot_drinks", price: 180, desc: "Topped marshmallows", image: "./assets/Hot Drinks/Hot Chocolate Marshmallow.jpg" },
      // Desserts (sample)
      { name: "Lotus Cheesecake", category: "desserts", price: 160, desc: "Biscoff cheesecake", image: "./assets/Desserts/Lotus Cheesecake.jpg" },
      { name: "Chocolate Cheesecake", category: "desserts", price: 150, desc: "Decadent chocolate", image: "./assets/Desserts/Chocolate Cheesecake.jpg" },
      { name: "Pistachio Cheesecake", category: "desserts", price: 180, desc: "Green delight", image: "./assets/Desserts/Pistachio Cheesecake.webp" },
      { name: "Red Velvet Cake", category: "desserts", price: 150, desc: "Classic red velvet", image: "./assets/Desserts/Red Velvet Cake.jpg" },
      { name: "Molten Cake", category: "desserts", price: 140, desc: "Lava chocolate", image: "./assets/Desserts/Molten Cake.avif" },
      { name: "Nutella San Sebastian", category: "desserts", price: 180, desc: "Basque cheesecake", image: "./assets/Desserts/Nutella San Sebastian.webp" },
      // Pancake
      { name: "Nutella Pancake", category: "pancake", price: 150, desc: "Fluffy Nutella", image: "./assets/Pancake/Nutella Pancake.jpg" },
      { name: "Lotus Pancake", category: "pancake", price: 150, desc: "Biscoff spread", image: "./assets/Pancake/Lotus Pancake.jpg" },
      { name: "Kinder Pancake", category: "pancake", price: 150, desc: "Kinder chocolate", image: "./assets/Pancake/Kinder Pancake.jpg" },
      { name: "Pistachio Pancake", category: "pancake", price: 170, desc: "Nut heaven", image: "./assets/Pancake/Pistachio Pancake.jpg" },
      // Sundae
      { name: "Blueberry Sundae", category: "sundae", price: 100, desc: "Berry sundae", image: "./assets/Sundae/Blueberry Sundae.avif" },
      { name: "Nutella Sundae", category: "sundae", price: 120, desc: "Hazelnut sundae", image: "./assets/Sundae/Nutella Sundae.jpg" },
      { name: "Lotus Sundae", category: "sundae", price: 120, desc: "Cookie butter", image: "./assets/Sundae/Lotus Sundae.png" },
      { name: "Pistachio Sundae", category: "sundae", price: 150, desc: "Pistachio cream", image: "./assets/Sundae/Pistachio Sundae.jpg" },
      // Waffle
      { name: "Nutella Waffle", category: "waffle", price: 150, desc: "Crispy waffle", image: "./assets/Waffle/Nutella Waffle.jpg" },
      { name: "Lotus Waffle", category: "waffle", price: 150, desc: "Lotus spread", image: "./assets/Waffle/Lotus Waffle.webp" },
      { name: "Kinder Waffle", category: "waffle", price: 150, desc: "Kinder chocolate", image: "./assets/Waffle/Kinder Waffle.png" },
      { name: "Four Seasons Waffle", category: "waffle", price: 180, desc: "Mix of toppings", image: "./assets/Waffle/Four Seasons Waffle.jpg" },
      { name: "Waffle Pan Nutella", category: "waffle", price: 150, desc: "Pan baked Nutella", image: "./assets/Waffle/Waffle Pan Nutella.jpg" }
    ];

    // Categories for navigation (with smaller icons and text in CSS)
    const categories = [
      { id: "milkshakes", name: "Milkshakes", icon: "fas fa-blender" },
      { id: "iced_coffee", name: "Iced Coffee", icon: "fas fa-mug-hot" },
      { id: "juices", name: "Juices", icon: "fas fa-apple-alt" },
      { id: "smoothie", name: "Smoothies", icon: "fas fa-carrot" },
      { id: "basic_coffee", name: "Coffee", icon: "fas fa-coffee" },
      { id: "cold_drinks", name: "Cold Drinks", icon: "fas fa-cocktail" },
      { id: "matcha", name: "Matcha", icon: "fas fa-leaf" },
      { id: "espresso", name: "Espresso", icon: "fas fa-mug-saucer" },
      { id: "hot_drinks", name: "Hot Drinks", icon: "fas fa-fire" },
      { id: "desserts", name: "Desserts", icon: "fas fa-cake-candles" },
      { id: "pancake", name: "Pancakes", icon: "fas fa-egg" },
      { id: "sundae", name: "Sundaes", icon: "fas fa-ice-cream" },
      { id: "waffle", name: "Waffles", icon: "fas fa-cookie" },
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
