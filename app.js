/**
 * Lady Fashion - E-commerce Logic
 */

// --- Data ---
const products = [
    // Sacs féminins
    {
        id: 'sac1',
        name: 'Sac Élégance Beige',
        category: 'sacs',
        price: 129.99,
        description: 'Sac à main design de luxe beige et or.',
        image: 'assets/bag_product_1773681960661.png'
    },
    {
        id: 'sac2',
        name: 'Sac Noir Classique',
        category: 'sacs',
        price: 145.00,
        description: 'Petit sac noir chic pour soirées.',
        image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 'sac3',
        name: 'Sac Cabas Cuir Rose',
        category: 'sacs',
        price: 89.90,
        description: 'Confort et espace au quotidien.',
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=600&auto=format&fit=crop'
    },

    // Accessoires (bijoux, bagues, chaînettes, bracelets)
    {
        id: 'acc1',
        name: 'Chaînette Or et Diamants',
        category: 'accessoires',
        price: 250.00,
        description: 'Collier élégant avec diamants discrets.',
        image: 'assets/accessory_product_1773681980187.png'
    },
    {
        id: 'acc2',
        name: 'Bague Éternité',
        category: 'accessoires',
        price: 195.50,
        description: 'Bague fine en or blanc chic.',
        image: 'https://images.unsplash.com/photo-1605100804763-247f673f5424?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 'acc3',
        name: 'Bracelet Perles',
        category: 'accessoires',
        price: 75.00,
        description: 'Bracelet perles de culture douces.',
        image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=600&auto=format&fit=crop'
    },

    // Souliers féminins (soirées, sport)
    {
        id: 'shoe1',
        name: 'Escarpins Soirée Noir/Or',
        category: 'souliers',
        price: 159.00,
        description: 'Talons hauts élégants pour la fête.',
        image: 'assets/shoe_product_1773682112580.png'
    },
    {
        id: 'shoe2',
        name: 'Baskets Sport Chic',
        category: 'souliers',
        price: 110.00,
        description: 'Souliers de sport confortables en rose pastel.',
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 'shoe3',
        name: 'Sandales d\'été Beige',
        category: 'souliers',
        price: 85.00,
        description: 'Légèreté et style pour pieds nus.',
        image: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?q=80&w=600&auto=format&fit=crop'
    },

    // Pantalons féminins
    {
        id: 'pant1',
        name: 'Pantalon Large Beige',
        category: 'pantalons',
        price: 95.00,
        description: 'Chic fashion, coupe ample et élégante.',
        image: 'assets/pants_product_1773682128395.png'
    },
    {
        id: 'pant2',
        name: 'Pantalon Tailleur Noir',
        category: 'pantalons',
        price: 105.00,
        description: 'Le classique working girl moderne.',
        image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600&auto=format&fit=crop'
    },

    // Robes
    {
        id: 'robe1',
        name: 'Robe d\'été Rose',
        category: 'robes',
        price: 135.00,
        description: 'Fluide, douce, parfaite pour l\'été.',
        // Generated image failed, using a stylish placeholder from Unsplash
        image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=600&auto=format&fit=crop'
    },
    {
        id: 'robe2',
        name: 'Robe de Soirée Noire',
        category: 'robes',
        price: 189.00,
        description: 'Élégance absolue pour vos sorties.',
        image: 'https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=600&auto=format&fit=crop'
    }
];

// --- State ---
let cart = [];
let currentCategory = 'all';

// --- DOM Elements ---
const productsGrid = document.getElementById('products-grid');
const categoryTitle = document.getElementById('category-title');
const emptyState = document.getElementById('empty-state');
const cartToggle = document.getElementById('cart-toggle');
const closeCartBtn = document.getElementById('close-cart');
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total');
const cartBadge = document.getElementById('cart-badge');
const emptyCartMsg = document.getElementById('empty-cart-msg');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toast-message');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const navLogo = document.getElementById('nav-logo');
const contactForm = document.getElementById('contact-form');

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Attempt to load the logo if available in assets, else fallback to text
    navLogo.src = 'assets/logo_lady_fashion_1773681647517.png';
    navLogo.onerror = () => { navLogo.style.display = 'none'; }; // Hide icon if not found

    renderProducts(products);
    setupEventListeners();
});

// --- Event Listeners ---
function setupEventListeners() {
    // Cart Sidebar Toggle
    cartToggle.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Mobile Menu Toggle
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);

    // Checkout Button
    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) {
            showToast("Votre panier est vide !", true);
        } else {
            showToast("Redirection vers le paiement...");
            // Simulate checkout
            setTimeout(() => {
                cart = [];
                updateCartUI();
                closeCart();
            }, 1500);
        }
    });

    // Contact Form Submit
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // Use mailto as requested natively, or simulate submission
        const mailtoLink = `mailto:binja.joa2006@gmail.com?subject=Message de ${encodeURIComponent(name)}&body=${encodeURIComponent(message + '\n\nEmail: ' + email)}`;
        window.location.href = mailtoLink;
        
        showToast("Ouverture de votre client mail...");
        contactForm.reset();
    });
}

// --- Navigation & Filtering ---
function scrollToTop(e) {
    if(e) e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    filterCategory('all');
}

function filterCategory(category) {
    currentCategory = category;
    document.getElementById('products-section').scrollIntoView({ behavior: 'smooth' });
    
    // Update title
    const titles = {
        'all': 'Tous nos articles',
        'sacs': 'Sacs Féminins',
        'accessoires': 'Accessoires & Bijoux',
        'souliers': 'Souliers Féminins',
        'pantalons': 'Pantalons Féminins',
        'robes': 'Robes'
    };
    categoryTitle.textContent = titles[category] || 'Articles';

    // Filter array
    const filtered = category === 'all' 
        ? products 
        : products.filter(p => p.category === category);
    
    renderProducts(filtered);
}

function toggleMobileMenu() {
    mobileMenu.classList.toggle('hidden');
}

// --- Rendering Products ---
function renderProducts(items) {
    productsGrid.innerHTML = '';
    
    if (items.length === 0) {
        productsGrid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }
    
    productsGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    items.forEach((item, index) => {
        // Build card
        const card = document.createElement('div');
        card.className = `product-card bg-white rounded-2xl border border-gray-100 overflow-hidden flex flex-col h-full opacity-0`;
        // Cascading animation delay
        card.style.animation = `fadeInUp 0.5s ease-out ${index * 0.1}s forwards`;
        
        card.innerHTML = `
            <div class="product-img-container h-64 w-full bg-gray-50 flex items-center justify-center relative group">
                <img src="${item.image}" alt="${item.name}" class="object-cover h-full w-full" 
                     onerror="this.src='https://placehold.co/400x400/F5F5DC/1C1C1C?text=Lady+Fashion'">
                <!-- Quick add overlay on desktop -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button onclick="addToCart('${item.id}')" class="bg-white text-lady-dark font-medium px-6 py-2 rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-lady-pink">
                        Aperçu
                    </button>
                </div>
            </div>
            <div class="p-5 flex flex-col flex-grow">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="font-medium text-lg text-lady-dark">${item.name}</h3>
                    <span class="font-bold text-lady-gold">${item.price.toFixed(2)} €</span>
                </div>
                <p class="text-gray-500 text-sm mb-4 flex-grow">${item.description}</p>
                <button onclick="addToCart('${item.id}')" class="btn-add-cart w-full border border-lady-dark text-lady-dark py-2.5 rounded-lg font-medium hover:bg-lady-dark hover:text-white mt-auto">
                    Ajouter au panier
                </button>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

// --- Cart Logic ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Check if already in cart to increase quantity, otherwise add new
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`${product.name} ajouté au panier`);
    
    // Animate badge
    cartBadge.classList.remove('scale-100');
    cartBadge.classList.add('scale-125');
    setTimeout(() => {
        cartBadge.classList.remove('scale-125');
        cartBadge.classList.add('scale-100');
    }, 200);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, delta) {
    const item = cart.find(p => p.id === productId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Badge
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    if (totalItems > 0) {
        cartBadge.classList.remove('opacity-0');
        cartBadge.classList.add('opacity-100');
    } else {
        cartBadge.classList.add('opacity-0');
        cartBadge.classList.remove('opacity-100');
    }

    // Render Items
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        emptyCartMsg.classList.remove('hidden');
    } else {
        emptyCartMsg.classList.add('hidden');
        
        cart.forEach(item => {
            const itemEl = document.createElement('div');
            itemEl.className = 'flex gap-4 p-3 bg-white border border-gray-100 rounded-xl shadow-sm relative';
            itemEl.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg bg-gray-50 border border-gray-100">
                <div class="flex-grow flex flex-col justify-between">
                    <div>
                        <h4 class="font-medium text-sm text-lady-dark pr-6 leading-tight">${item.name}</h4>
                        <span class="text-lady-gold font-bold block mt-1">${item.price.toFixed(2)} €</span>
                    </div>
                    <div class="flex items-center gap-3 mt-2">
                        <div class="flex items-center border border-gray-200 rounded-md bg-gray-50">
                            <button onclick="updateQuantity('${item.id}', -1)" class="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-200 rounded-l-md transition-colors">-</button>
                            <span class="w-6 text-center text-sm font-medium">${item.quantity}</span>
                            <button onclick="updateQuantity('${item.id}', 1)" class="w-6 h-6 flex items-center justify-center text-gray-500 hover:text-black hover:bg-gray-200 rounded-r-md transition-colors">+</button>
                        </div>
                    </div>
                </div>
                <button onclick="removeFromCart('${item.id}')" class="absolute top-3 right-3 text-gray-300 hover:text-red-500 transition-colors">
                    <i class="fas fa-trash-alt text-sm"></i>
                </button>
            `;
            cartItemsContainer.appendChild(itemEl);
        });
    }

    // Update Total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `${total.toFixed(2)} €`;
}

// --- Cart Modal Handling ---
function openCart() {
    cartOverlay.classList.remove('hidden');
    // slight delay for rendering display block before opacity transition
    setTimeout(() => {
        cartOverlay.classList.remove('opacity-0');
    }, 10);
    cartSidebar.classList.remove('translate-x-full');
    document.body.style.overflow = 'hidden'; // Prevent body scroll
}

function closeCart() {
    cartOverlay.classList.add('opacity-0');
    cartSidebar.classList.add('translate-x-full');
    document.body.style.overflow = ''; // Restore scroll
    
    setTimeout(() => {
        cartOverlay.classList.add('hidden');
    }, 300); // match transition duration
}

// --- UI Utilities ---
let toastTimeout;
function showToast(message, isError = false) {
    toastMessage.textContent = message;
    
    const iconDiv = toast.querySelector('div');
    if (isError) {
        iconDiv.className = 'w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-red-500';
        iconDiv.innerHTML = '<i class="fas fa-exclamation-circle"></i>';
        toast.classList.replace('border-lady-rose', 'border-red-500');
    } else {
        iconDiv.className = 'w-8 h-8 rounded-full bg-lady-pink flex items-center justify-center text-lady-rose';
        iconDiv.innerHTML = '<i class="fas fa-check"></i>';
        toast.classList.replace('border-red-500', 'border-lady-rose');
    }

    toast.classList.remove('translate-y-[150%]');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.add('translate-y-[150%]');
    }, 3000);
}
