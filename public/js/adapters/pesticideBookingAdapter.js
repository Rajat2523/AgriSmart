/**
 * AgriSmart - Pesticide & Agrochemical Booking Provider Adapter (Phase 6)
 * 
 * LEGAL & REGULATORY COMPLIANCE NOTE:
 * ===================================
 * Under the Insecticides Act (1968), Insecticides Rules (1971), and State Agrochemical Licensing regulations,
 * all commercial sales, distribution, and stocking of scheduled insecticides/fungicides require integration
 * with verified, state-licensed agricultural input retail dealers and authorized distributor networks with
 * mandatory batch-tracking, manufacturer CIB&RC registration, and farmer advisory compliance.
 */

export const PESTICIDE_SEED_CATALOG = [
  // 1. Fungicides (फफूंदनाशक / ਉੱਲੀਨਾਸ਼ਕ / बुरशीनाशक)
  {
    id: 'chem-tilt',
    name: 'Tilt (Propiconazole 25% EC)',
    category: 'fungicide',
    brand: 'Syngenta / Dhanuka',
    activeIngredient: 'Propiconazole 25% EC',
    packSize: '500 ml',
    price: 680,
    mrp: 750,
    icon: '🧪',
    badge: 'Best for Rust',
    targets: 'Wheat Yellow Rust, Paddy Sheath Blight, Groundnut Tikka',
    dosage: '200 ml / acre in 150-200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.8,
    reviewsCount: 342,
    inStock: true
  },
  {
    id: 'chem-amistar',
    name: 'Amistar Top (Azoxystrobin 18.2% + Difenoconazole 11.4% SC)',
    category: 'fungicide',
    brand: 'Syngenta',
    activeIngredient: 'Azoxystrobin 18.2% + Difenoconazole 11.4% SC',
    packSize: '200 ml',
    price: 950,
    mrp: 1050,
    icon: '🧪',
    badge: 'Dual Strobilurin',
    targets: 'Tomato Early & Late Blight, Paddy Blast, Chilli Anthracnose',
    dosage: '200 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.9,
    reviewsCount: 218,
    inStock: true
  },
  {
    id: 'chem-ridomil',
    name: 'Ridomil Gold (Metalaxyl-M 4% + Mancozeb 64% WP)',
    category: 'fungicide',
    brand: 'Syngenta',
    activeIngredient: 'Metalaxyl-M 4% + Mancozeb 64% WP',
    packSize: '500 g',
    price: 620,
    mrp: 700,
    icon: '🧪',
    badge: 'Systemic Contact',
    targets: 'Mustard White Rust, Potato Late Blight, Grape Downy Mildew',
    dosage: '500 g / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.7,
    reviewsCount: 195,
    inStock: true
  },
  {
    id: 'chem-bavistin',
    name: 'Bavistin (Carbendazim 50% WP)',
    category: 'fungicide',
    brand: 'Crystal Crop',
    activeIngredient: 'Carbendazim 50% WP',
    packSize: '500 g',
    price: 280,
    mrp: 320,
    icon: '🧪',
    badge: 'Seed & Drench',
    targets: 'Sugarcane Red Rot, Seed Treatment, Fusarium Wilt, Anthracnose',
    dosage: '2 g / kg seed or 500 g / acre drench',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.6,
    reviewsCount: 412,
    inStock: true
  },
  {
    id: 'chem-folicur',
    name: 'Folicur (Tebuconazole 25.9% EC)',
    category: 'fungicide',
    brand: 'Bayer CropScience',
    activeIngredient: 'Tebuconazole 25.9% EC',
    packSize: '250 ml',
    price: 740,
    mrp: 810,
    icon: '🧪',
    badge: 'Triazole Expert',
    targets: 'Powdery Mildew, Wheat Yellow & Brown Rust, Chilli Leaf Spot',
    dosage: '250 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.8,
    reviewsCount: 167,
    inStock: true
  },
  {
    id: 'chem-contaf',
    name: 'Contaf Plus (Hexaconazole 5% SC)',
    category: 'fungicide',
    brand: 'Rallis India (Tata)',
    activeIngredient: 'Hexaconazole 5% SC',
    packSize: '500 ml',
    price: 380,
    mrp: 430,
    icon: '🧪',
    badge: 'Popular Choice',
    targets: 'Sheath Blight, Powdery Mildew, Tikka Disease, Mango Scab',
    dosage: '400-500 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.7,
    reviewsCount: 289,
    inStock: true
  },
  {
    id: 'chem-blitox',
    name: 'Blitox 50 (Copper Oxychloride 50% WP)',
    category: 'fungicide',
    brand: 'Rallis India',
    activeIngredient: 'Copper Oxychloride 50% WP',
    packSize: '500 g',
    price: 340,
    mrp: 390,
    icon: '🧪',
    badge: 'Copper Protection',
    targets: 'Fruit Rot, Anthracnose, Leaf Blights, Citrus Canker',
    dosage: '600 g / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.6,
    reviewsCount: 145,
    inStock: true
  },

  // 2. Insecticides (कीटनाशक / ਕੀੜੇਮਾਰ / कीटकनाशक)
  {
    id: 'chem-coragen',
    name: 'Coragen (Chlorantraniliprole 18.5% SC)',
    category: 'insecticide',
    brand: 'FMC India',
    activeIngredient: 'Chlorantraniliprole 18.5% SC',
    packSize: '150 ml',
    price: 1450,
    mrp: 1600,
    icon: '🪲',
    badge: 'Top Stem Borer',
    targets: 'Paddy Yellow Stem Borer, Sugarcane Early Shoot Borer, Tomato Borer',
    dosage: '60 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.9,
    reviewsCount: 520,
    inStock: true
  },
  {
    id: 'chem-pegasus',
    name: 'Pegasus (Diafenthiuron 50% WP)',
    category: 'insecticide',
    brand: 'Syngenta',
    activeIngredient: 'Diafenthiuron 50% WP',
    packSize: '250 g',
    price: 720,
    mrp: 790,
    icon: '🪲',
    badge: 'Whitefly & Mite Specialist',
    targets: 'Cotton Whitefly (CLCuV Vector), Mites, Thrips, Aphids',
    dosage: '250 g / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.8,
    reviewsCount: 310,
    inStock: true
  },
  {
    id: 'chem-proclaim',
    name: 'Proclaim (Emamectin Benzoate 5% SG)',
    category: 'insecticide',
    brand: 'Syngenta',
    activeIngredient: 'Emamectin Benzoate 5% SG',
    packSize: '100 g',
    price: 420,
    mrp: 480,
    icon: '🪲',
    badge: 'Bollworm & Caterpillar',
    targets: 'Cotton Bollworm, Tomato Fruit Borer, Gram Pod Borer',
    dosage: '80-100 g / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.8,
    reviewsCount: 265,
    inStock: true
  },
  {
    id: 'chem-lano',
    name: 'Lano (Pyriproxyfen 10% EC)',
    category: 'insecticide',
    brand: 'Sumitomo Chemical',
    activeIngredient: 'Pyriproxyfen 10% EC',
    packSize: '500 ml',
    price: 550,
    mrp: 620,
    icon: '🪲',
    badge: 'IGR Molting Inhibitor',
    targets: 'Cotton Whitefly Nymphs, Chilli Thrips, Sucking Pests',
    dosage: '400-500 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.7,
    reviewsCount: 140,
    inStock: true
  },
  {
    id: 'chem-confidor',
    name: 'Confidor (Imidacloprid 17.8% SL)',
    category: 'insecticide',
    brand: 'Bayer CropScience',
    activeIngredient: 'Imidacloprid 17.8% SL',
    packSize: '250 ml',
    price: 390,
    mrp: 440,
    icon: '🪲',
    badge: 'Systemic Sucking Pest',
    targets: 'Aphids, Jassids, Leafhoppers, Thrips in Cotton & Mustard',
    dosage: '60-80 ml / acre in 150 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.7,
    reviewsCount: 410,
    inStock: true
  },
  {
    id: 'chem-fame',
    name: 'Fame (Flubendiamide 39.35% SC)',
    category: 'insecticide',
    brand: 'Bayer CropScience',
    activeIngredient: 'Flubendiamide 39.35% SC',
    packSize: '100 ml',
    price: 890,
    mrp: 980,
    icon: '🪲',
    badge: 'Caterpillar Control',
    targets: 'Tomato Fruit Borer, Cabbage Diamondback Moth, Cotton Bollworm',
    dosage: '40-50 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.8,
    reviewsCount: 188,
    inStock: true
  },

  // 3. Bio-Organics (जैविक / ਜੈਵਿਕ / सेंद्रिय)
  {
    id: 'bio-neem',
    name: 'EcoNeem Plus (Pure Cold-Pressed Neem Oil 10,000 ppm)',
    category: 'bio',
    brand: 'GreenBio Organic',
    activeIngredient: 'Azadirachtin 1.0% (10,000 ppm)',
    packSize: '1 Liter',
    price: 480,
    mrp: 550,
    icon: '🌿',
    badge: '100% Organic Certified',
    targets: 'Whiteflies, Aphids, Mites, Organic Insect Repellent & Antifeedant',
    dosage: '3-4 ml / L water (600 ml / acre)',
    cibrExpiry: 'OMRI / NPOP Certified',
    rating: 4.9,
    reviewsCount: 360,
    inStock: true
  },
  {
    id: 'bio-tricho',
    name: 'Tricho-Shield (Trichoderma viride 1.5% WP)',
    category: 'bio',
    brand: 'Biotech Kisan',
    activeIngredient: 'Trichoderma viride (2x10^8 CFU/g)',
    packSize: '1 kg',
    price: 180,
    mrp: 220,
    icon: '🌿',
    badge: 'Root Guard Bio-Agent',
    targets: 'Root Rot, Damping Off, Fusarium Wilt, Soil-Borne Fungal Pathogens',
    dosage: '1 kg / acre mixed in 100 kg FYM or 5 g / L drench',
    cibrExpiry: 'NPOP Certified Organic',
    rating: 4.8,
    reviewsCount: 290,
    inStock: true
  },
  {
    id: 'bio-pseudo',
    name: 'Pseudo-Max (Pseudomonas fluorescens 1.0% WP)',
    category: 'bio',
    brand: 'Biotech Kisan',
    activeIngredient: 'Pseudomonas fluorescens (1x10^8 CFU/g)',
    packSize: '1 kg',
    price: 190,
    mrp: 230,
    icon: '🌿',
    badge: 'Bio-Bactericide & PGPR',
    targets: 'Bacterial Leaf Blight, Sheath Rot, Induced Systemic Resistance',
    dosage: '1 kg / acre soil application or 5 g / L spray',
    cibrExpiry: 'NPOP Certified Organic',
    rating: 4.7,
    reviewsCount: 175,
    inStock: true
  },

  // 4. Bactericides & Antibiotics (जीवाणुनाशक / ਬੈਕਟੀਰੀਆਨਾਸ਼ਕ)
  {
    id: 'chem-strepto',
    name: 'Streptocycline 90:10 (Streptomycin + Tetracycline)',
    category: 'bactericide',
    brand: 'Hindustan Antibiotics',
    activeIngredient: 'Streptomycin Sulphate 90% + Tetracycline Hydrochloride 10%',
    packSize: '12 g Pouch (Box of 2)',
    price: 95,
    mrp: 120,
    icon: '🦠',
    badge: 'Antibacterial Cure',
    targets: 'Paddy Bacterial Leaf Blight, Citrus Canker, Black Arm of Cotton',
    dosage: '12 g in 100-120 L water mixed with 250 g Copper Oxychloride',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.9,
    reviewsCount: 480,
    inStock: true
  },
  {
    id: 'chem-validamycin',
    name: 'Sheathmar (Validamycin 3% L)',
    category: 'bactericide',
    brand: 'Dhanuka Agritech',
    activeIngredient: 'Validamycin 3% L',
    packSize: '500 ml',
    price: 310,
    mrp: 360,
    icon: '🦠',
    badge: 'Rice Sheath Specialist',
    targets: 'Paddy Sheath Blight, Damping Off in Vegetables',
    dosage: '400-500 ml / acre in 200 L water',
    cibrExpiry: 'Valid (CIB&RC Registered)',
    rating: 4.7,
    reviewsCount: 220,
    inStock: true
  }
];

const CART_STORAGE_KEY = 'agrismart_cart_items';
const ORDERS_STORAGE_KEY = 'agrismart_order_history';

let inMemoryCart = [];
let inMemoryOrders = null;

export class PesticideBookingAdapter {
  /**
   * Fetch catalog with category filter & text search
   */
  static getCatalog(category = 'all', searchQuery = '') {
    const q = (searchQuery || '').toLowerCase().trim();
    return PESTICIDE_SEED_CATALOG.filter(item => {
      const matchCategory = category === 'all' || item.category === category;
      const matchSearch = !q || 
        item.name.toLowerCase().includes(q) || 
        item.activeIngredient.toLowerCase().includes(q) || 
        item.targets.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q);
      return matchCategory && matchSearch;
    });
  }

  /**
   * Get single product by ID
   */
  static getProductById(productId) {
    return PESTICIDE_SEED_CATALOG.find(p => p.id === productId) || null;
  }

  /**
   * Get current cart
   */
  static getCart() {
    if (typeof localStorage !== 'undefined') {
      try {
        const data = localStorage.getItem(CART_STORAGE_KEY);
        return data ? JSON.parse(data) : [];
      } catch {
        return inMemoryCart;
      }
    }
    return inMemoryCart;
  }

  /**
   * Add item to cart
   */
  static addToCart(productId, quantity = 1) {
    const product = this.getProductById(productId);
    if (!product) return this.getCart();

    const cart = this.getCart();
    const existingIndex = cart.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        packSize: product.packSize,
        icon: product.icon,
        category: product.category,
        brand: product.brand,
        quantity: Math.max(1, quantity)
      });
    }

    inMemoryCart = cart;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } catch (e) {}
    }
    return cart;
  }

  /**
   * Update item quantity in cart
   */
  static updateCartQuantity(productId, quantity) {
    let cart = this.getCart();
    if (quantity <= 0) {
      cart = cart.filter(item => item.id !== productId);
    } else {
      const item = cart.find(i => i.id === productId);
      if (item) item.quantity = quantity;
    }

    inMemoryCart = cart;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
      } catch (e) {}
    }
    return cart;
  }

  /**
   * Remove item from cart
   */
  static removeFromCart(productId) {
    return this.updateCartQuantity(productId, 0);
  }

  /**
   * Clear all items from cart
   */
  static clearCart() {
    inMemoryCart = [];
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(CART_STORAGE_KEY);
      } catch (e) {}
    }
    return [];
  }

  /**
   * Calculate complete order summary including optional Drone Spraying Service
   */
  static calculateOrderSummary({ droneSpraying = false, acreage = 5 } = {}) {
    const cart = this.getCart();
    const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const itemsSubtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const droneRatePerAcre = 450;
    const droneServiceCost = droneSpraying ? (acreage * droneRatePerAcre) : 0;

    // Delivery is free for orders > ₹999 or when drone service is booked
    const deliveryFee = (itemsSubtotal > 999 || itemsSubtotal === 0 || droneSpraying) ? 0 : 70;
    
    // 5% Agri GST on products and services
    const gst = Math.round((itemsSubtotal + droneServiceCost) * 0.05);
    const grandTotal = itemsSubtotal + droneServiceCost + deliveryFee + gst;

    return {
      itemsCount,
      itemsSubtotal,
      droneSpraying,
      acreage,
      droneRatePerAcre,
      droneServiceCost,
      deliveryFee,
      gst,
      grandTotal,
      cart
    };
  }

  /**
   * Process mock payment (COD or Placeholder UPI) and generate persistent order record
   */
  static async processPayment({ 
    paymentMethod = 'COD', 
    upiApp = 'gpay', 
    droneSpraying = false, 
    acreage = 5,
    deliveryAddress = 'Samrala Road, Ludhiana, Punjab - 141114',
    farmerName = 'Harpreet Singh'
  } = {}) {
    const delay = paymentMethod === 'UPI' ? 800 : 300;
    await new Promise(r => setTimeout(r, delay));

    const summary = this.calculateOrderSummary({ droneSpraying, acreage });
    if (summary.itemsCount === 0 && !droneSpraying) {
      throw new Error('Cannot process order with an empty cart.');
    }

    const orderId = `AGRI-ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const transactionId = paymentMethod === 'UPI' ? `UPI-TXN-${Date.now()}` : 'CASH-ON-DELIVERY';

    const orderRecord = {
      orderId,
      transactionId,
      createdAt: new Date().toISOString(),
      displayDate: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
      status: 'CONFIRMED',
      paymentMethod,
      upiApp: paymentMethod === 'UPI' ? upiApp : null,
      paymentStatus: paymentMethod === 'UPI' ? 'PAID' : 'PENDING_ON_DELIVERY',
      farmerName,
      deliveryAddress,
      items: summary.cart,
      itemsSubtotal: summary.itemsSubtotal,
      droneSpraying,
      acreage,
      droneServiceCost: summary.droneServiceCost,
      deliveryFee: summary.deliveryFee,
      gst: summary.gst,
      grandTotal: summary.grandTotal,
      estimatedDelivery: 'Within 48 hours (Delivered by Verified Licensed Input Dealer)',
      dronePilotSlot: droneSpraying ? 'Tomorrow 06:30 AM (Garuda Kisan Drone V2 - DGCA Pilot #4821)' : null
    };

    const history = this.getOrderHistory();
    history.unshift(orderRecord);
    inMemoryOrders = history;

    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(history));
      } catch (e) {}
    }

    // Clear cart after successful order
    this.clearCart();

    return {
      success: true,
      order: orderRecord
    };
  }

  /**
   * Retrieve order history
   */
  static getOrderHistory() {
    if (inMemoryOrders) return inMemoryOrders;

    if (typeof localStorage !== 'undefined') {
      try {
        const data = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (data) {
          inMemoryOrders = JSON.parse(data);
          return inMemoryOrders;
        }
      } catch {}
    }

    const seedOrders = [
      {
        orderId: 'AGRI-ORD-894120',
        transactionId: 'UPI-TXN-1724741829000',
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        displayDate: '24 Aug 2026',
        status: 'DELIVERED',
        paymentMethod: 'UPI',
        upiApp: 'gpay',
        paymentStatus: 'PAID',
        farmerName: 'Harpreet Singh',
        deliveryAddress: 'Samrala Road, Ludhiana, Punjab - 141114',
        items: [
          { id: 'chem-tilt', name: 'Tilt (Propiconazole 25% EC)', price: 680, packSize: '500 ml', quantity: 2, icon: '🧪' },
          { id: 'bio-neem', name: 'EcoNeem Plus (10,000 ppm)', price: 480, packSize: '1 Liter', quantity: 1, icon: '🌿' }
        ],
        itemsSubtotal: 1840,
        droneSpraying: true,
        acreage: 5,
        droneServiceCost: 2250,
        deliveryFee: 0,
        gst: 205,
        grandTotal: 4295,
        estimatedDelivery: 'Delivered on 25 Aug 2026',
        dronePilotSlot: 'Completed by Gurpreet Singh (Pilot #4821)'
      }
    ];

    inMemoryOrders = seedOrders;
    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(seedOrders));
      } catch {}
    }
    return inMemoryOrders;
  }

  /**
   * Find order by ID
   */
  static getOrderById(orderId) {
    return this.getOrderHistory().find(o => o.orderId === orderId) || null;
  }
}
