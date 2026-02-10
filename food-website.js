// Menu Data with variety of foods
const menuData = [
    // Pizza
    {
        id: 1,
        name: "Margherita Pizza",
        category: "pizza",
        price: 12.99,
        description: "Fresh mozzarella, tomato sauce, basil",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
        rating: 5
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "pizza",
        price: 14.99,
        description: "Loaded with pepperoni and cheese",
        image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400",
        rating: 5
    },
    {
        id: 3,
        name: "Vegetarian Pizza",
        category: "pizza",
        price: 13.99,
        description: "Bell peppers, olives, mushrooms, onions",
        image: "https://images.unsplash.com/photo-1511689660979-10d2b1aada49?w=400",
        rating: 4
    },
    // Burgers
    {
        id: 4,
        name: "Classic Burger",
        category: "burger",
        price: 9.99,
        description: "Beef patty, lettuce, tomato, cheese",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
        rating: 5
    },
    {
        id: 5,
        name: "Chicken Burger",
        category: "burger",
        price: 10.99,
        description: "Grilled chicken, special sauce, lettuce",
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400",
        rating: 4
    },
    {
        id: 6,
        name: "Double Cheeseburger",
        category: "burger",
        price: 13.99,
        description: "Double beef, double cheese, bacon",
        image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400",
        rating: 5
    },
    // Asian
    {
        id: 7,
        name: "Pad Thai",
        category: "asian",
        price: 11.99,
        description: "Stir-fried rice noodles, peanuts, vegetables",
        image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?w=400",
        rating: 5
    },
    {
        id: 8,
        name: "Sushi Platter",
        category: "asian",
        price: 18.99,
        description: "Assorted fresh sushi and sashimi",
        image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400",
        rating: 5
    },
    {
        id: 9,
        name: "Ramen Bowl",
        category: "asian",
        price: 12.99,
        description: "Rich broth, noodles, egg, vegetables",
        image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
        rating: 4
    },
    {
        id: 10,
        name: "Fried Rice",
        category: "asian",
        price: 9.99,
        description: "Chicken fried rice with vegetables",
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400",
        rating: 4
    },
    // Desserts
    {
        id: 11,
        name: "Chocolate Cake",
        category: "dessert",
        price: 6.99,
        description: "Rich chocolate layer cake",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
        rating: 5
    },
    {
        id: 12,
        name: "Tiramisu",
        category: "dessert",
        price: 7.99,
        description: "Classic Italian coffee dessert",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
        rating: 5
    },
    {
        id: 13,
        name: "Ice Cream Sundae",
        category: "dessert",
        price: 5.99,
        description: "Three scoops with toppings",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400",
        rating: 4
    },
    {
        id: 14,
        name: "Cheesecake",
        category: "dessert",
        price: 6.99,
        description: "Creamy New York style cheesecake",
        image: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=400",
        rating: 5
    },
    // Drinks
    {
        id: 15,
        name: "Fresh Juice",
        category: "drinks",
        price: 4.99,
        description: "Orange, apple, or mixed fruit",
        image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400",
        rating: 4
    },
    {
        id: 16,
        name: "Smoothie Bowl",
        category: "drinks",
        price: 7.99,
        description: "Acai berry with fresh fruits",
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=400",
        rating: 5
    },
    {
        id: 17,
        name: "Milkshake",
        category: "drinks",
        price: 5.99,
        description: "Chocolate, vanilla, or strawberry",
        image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400",
        rating: 4
    },
    {
        id: 18,
        name: "Iced Coffee",
        category: "drinks",
        price: 4.49,
        description: "Cold brew with ice and cream",
        image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400",
        rating: 4
    }
];

// Cart array
let cart = [];

// Payment history array
let paymentHistory = [];

// Backend configuration
const BACKEND_URL = 'http://localhost:3000/api';
let USE_BACKEND = false; // Set to true when backend is running

// Check if backend is available
async function checkBackendConnection() {
    try {
        const response = await fetch('http://localhost:3000/', { method: 'GET' });
        if (response.ok) {
            USE_BACKEND = true;
            console.log('✅ Backend connected successfully!');
            showBackendStatus(true);
            return true;
        }
    } catch (error) {
        USE_BACKEND = false;
        console.log('⚠️  Backend not available. Using localStorage mode.');
        showBackendStatus(false);
        return false;
    }
}

// Show backend connection status
function showBackendStatus(connected) {
    const statusIndicator = document.createElement('div');
    statusIndicator.className = 'backend-status';
    statusIndicator.innerHTML = `
        <i class="fas fa-${connected ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${connected ? 'Backend Connected' : 'Offline Mode'}</span>
    `;
    statusIndicator.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${connected ? 'rgba(76, 175, 80, 0.9)' : 'rgba(255, 152, 0, 0.9)'};
        color: white;
        padding: 10px 20px;
        border-radius: 30px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        font-size: 14px;
        font-weight: bold;
        animation: slideInStatus 0.5s ease;
    `;
    document.body.appendChild(statusIndicator);
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInStatus {
            from { transform: translateX(400px); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    // Remove after 5 seconds
    setTimeout(() => {
        statusIndicator.style.transition = 'all 0.5s';
        statusIndicator.style.transform = 'translateX(400px)';
        statusIndicator.style.opacity = '0';
        setTimeout(() => statusIndicator.remove(), 500);
    }, 5000);
}

// Load payment history from localStorage
function loadPaymentHistory() {
    const saved = localStorage.getItem('foodHubPaymentHistory');
    if (saved) {
        paymentHistory = JSON.parse(saved);
    }
}

// Save payment history to localStorage
function savePaymentHistory() {
    localStorage.setItem('foodHubPaymentHistory', JSON.stringify(paymentHistory));
}

// Initialize page
document.addEventListener('DOMContentLoaded', () => {
    loadMenu('all');
    setupFilterButtons();
    setupPaymentMethods();
    setupPaymentForm();
    loadPaymentHistory();
    loadCartFromStorage();
    checkBackendConnection();
});

// Load menu items
function loadMenu(category) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';
    
    const filteredItems = category === 'all' 
        ? menuData 
        : menuData.filter(item => item.category === category);
    
    filteredItems.forEach(item => {
        const menuItem = createMenuItem(item);
        menuGrid.appendChild(menuItem);
    });
}

// Create menu item element
function createMenuItem(item) {
    const div = document.createElement('div');
    div.className = 'menu-item';
    div.dataset.category = item.category;
    
    const stars = '★'.repeat(item.rating) + '☆'.repeat(5 - item.rating);
    
    div.innerHTML = `
        <div class="menu-item-image" style="background-image: url('${item.image}')"></div>
        <div class="menu-item-content">
            <div class="menu-item-header">
                <h3 class="menu-item-name">${item.name}</h3>
                <span class="menu-item-price">$${item.price.toFixed(2)}</span>
            </div>
            <p class="menu-item-description">${item.description}</p>
            <div class="menu-item-footer">
                <div class="menu-item-rating">${stars}</div>
                <button class="add-to-cart" onclick="addToCart(${item.id})">
                    <i class="fas fa-plus"></i> Add
                </button>
            </div>
        </div>
    `;
    
    return div;
}

// Setup filter buttons
function setupFilterButtons() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadMenu(btn.dataset.filter);
        });
    });
}

// Add to cart
function addToCart(itemId) {
    const item = menuData.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCart();
    showCartNotification();
}

// Update cart display
function updateCart() {
    const cartItems = document.getElementById('cartItems');
    const cartCount = document.querySelector('.cart-count');
    const totalAmount = document.querySelector('.total-amount');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        totalAmount.textContent = '$0.00';
        return;
    }
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" style="background-image: url('${item.image}')"></div>
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                <div class="cart-item-controls">
                    <button class="quantity-btn" onclick="decreaseQuantity(${item.id})">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button class="quantity-btn" onclick="increaseQuantity(${item.id})">+</button>
                </div>
            </div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalAmount.textContent = `$${total.toFixed(2)}`;
    
    // Save cart to localStorage
    saveCartToStorage();
}

// Save cart to localStorage
function saveCartToStorage() {
    localStorage.setItem('foodHubCart', JSON.stringify(cart));
}

// Load cart from localStorage
function loadCartFromStorage() {
    const saved = localStorage.getItem('foodHubCart');
    if (saved) {
        cart = JSON.parse(saved);
        updateCart();
    }
}

// Increase quantity
function increaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity++;
        updateCart();
    }
}

// Decrease quantity
function decreaseQuantity(itemId) {
    const item = cart.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
        item.quantity--;
        updateCart();
    }
}

// Remove from cart
function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    updateCart();
}

// Toggle cart sidebar
function toggleCart() {
    const cartSidebar = document.getElementById('cartSidebar');
    cartSidebar.classList.toggle('active');
}

// Show cart notification
function showCartNotification() {
    const cartIcon = document.querySelector('.cart-icon');
    cartIcon.style.transform = 'scale(1.3)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1)';
    }, 300);
}

// Scroll to menu
function scrollToMenu() {
    document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
}

// Proceed to checkout
function proceedToCheckout() {
    if (cart.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    toggleCart();
    openPaymentModal();
}

// Open payment modal
function openPaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.add('active');
    updatePaymentSummary();
}

// Close payment modal
function closePaymentModal() {
    const modal = document.getElementById('paymentModal');
    modal.classList.remove('active');
}

// Update payment summary
function updatePaymentSummary() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 5.00;
    const total = subtotal + delivery;
    
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('finalTotal').textContent = `$${total.toFixed(2)}`;
}

// Setup payment methods
function setupPaymentMethods() {
    const paymentMethods = document.querySelectorAll('.payment-method');
    
    paymentMethods.forEach(method => {
        method.addEventListener('click', () => {
            paymentMethods.forEach(m => m.classList.remove('active'));
            method.classList.add('active');
        });
    });
}

// Setup payment form
function setupPaymentForm() {
    const form = document.getElementById('paymentForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        processPayment();
    });
    
    // Format card number
    const cardInput = form.querySelector('input[type="text"]');
    cardInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\s/g, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
        e.target.value = formattedValue;
    });
    
    // Format expiry date
    const expiryInput = form.querySelectorAll('input[type="text"]')[1];
    expiryInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length >= 2) {
            value = value.slice(0, 2) + '/' + value.slice(2, 4);
        }
        e.target.value = value;
    });
}

// Process payment
function processPayment() {
    // Get payment details
    const form = document.getElementById('paymentForm');
    const cardNumber = form.querySelector('input[type="text"]').value;
    const cardHolder = form.querySelectorAll('input[type="text"]')[2].value;
    const deliveryAddress = form.querySelector('textarea').value;
    const paymentMethod = document.querySelector('.payment-method.active').dataset.method;
    
    // Create order object
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const delivery = 5.00;
    const total = subtotal + delivery;
    
    const order = {
        orderId: generateOrderId(),
        date: new Date().toISOString(),
        items: [...cart],
        subtotal: subtotal,
        deliveryFee: delivery,
        total: total,
        paymentMethod: paymentMethod,
        cardNumber: cardNumber.slice(-4), // Only store last 4 digits
        cardHolder: cardHolder,
        deliveryAddress: deliveryAddress,
        status: 'Processing'
    };
    
    // Simulate payment processing
    closePaymentModal();
    
    // Show loading
    const payBtn = document.querySelector('.pay-btn');
    const originalText = payBtn.innerHTML;
    payBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    payBtn.disabled = true;
    
    // Send to backend (simulated)
    sendOrderToBackend(order).then(response => {
        payBtn.innerHTML = originalText;
        payBtn.disabled = false;
        
        // Save to payment history
        paymentHistory.unshift(order);
        savePaymentHistory();
        
        // Clear cart
        cart = [];
        updateCart();
        
        // Show success modal with order ID
        showSuccessModal(order.orderId);
    }).catch(error => {
        payBtn.innerHTML = originalText;
        payBtn.disabled = false;
        alert('Payment failed. Please try again.');
        console.error('Payment error:', error);
    });
}

// Generate order ID
function generateOrderId() {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `ORD-${timestamp}-${random}`;
}

// Send order to backend (simulated API call)
function sendOrderToBackend(order) {
    return new Promise((resolve, reject) => {
        // Check if backend is enabled
        if (USE_BACKEND) {
            // Real backend call
            fetch(`${BACKEND_URL}/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(order)
            })
            .then(response => response.json())
            .then(data => {
                console.log('✅ Order sent to backend:', data);
                resolve(data);
            })
            .catch(error => {
                console.error('❌ Backend error:', error);
                console.log('📝 Falling back to localStorage');
                resolve({ success: true, orderId: order.orderId });
            });
        } else {
            // Simulate API call delay (localStorage mode)
            setTimeout(() => {
                // Simulate 95% success rate
                if (Math.random() > 0.05) {
                    console.log('📝 Order saved to localStorage:', order);
                    resolve({ success: true, orderId: order.orderId });
                } else {
                    reject(new Error('Payment processing failed'));
                }
            }, 2000);
        }
    });
}

// Show success modal
function showSuccessModal(orderId) {
    const modal = document.getElementById('successModal');
    const orderIdElement = modal.querySelector('.order-id');
    if (orderIdElement && orderId) {
        orderIdElement.textContent = `Order ID: ${orderId}`;
    }
    modal.classList.add('active');
}

// Close success modal
function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Close modals on outside click
window.addEventListener('click', (e) => {
    const paymentModal = document.getElementById('paymentModal');
    const successModal = document.getElementById('successModal');
    
    if (e.target === paymentModal) {
        closePaymentModal();
    }
    if (e.target === successModal) {
        closeSuccessModal();
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});

// Add scroll animation for navbar
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > lastScroll && currentScroll > 100) {
        navbar.style.transform = 'translateY(-100%)';
    } else {
        navbar.style.transform = 'translateY(0)';
    }
    
    lastScroll = currentScroll;
});

// Animate elements on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe menu items and gallery cards
setTimeout(() => {
    document.querySelectorAll('.menu-item, .gallery-card, .feature-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });
}, 100);

// Open payment history modal
function openPaymentHistory() {
    const modal = document.getElementById('historyModal');
    modal.classList.add('active');
    displayPaymentHistory();
}

// Close payment history modal
function closePaymentHistory() {
    const modal = document.getElementById('historyModal');
    modal.classList.remove('active');
}

// Display payment history
function displayPaymentHistory() {
    const historyContainer = document.getElementById('historyContainer');
    
    if (paymentHistory.length === 0) {
        historyContainer.innerHTML = '<p class="empty-history">No payment history found</p>';
        return;
    }
    
    historyContainer.innerHTML = paymentHistory.map(order => {
        const date = new Date(order.date);
        const formattedDate = date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
        
        return `
            <div class="history-card">
                <div class="history-header">
                    <div>
                        <h3>Order #${order.orderId}</h3>
                        <p class="history-date">${formattedDate}</p>
                    </div>
                    <div class="history-status ${order.status.toLowerCase()}">${order.status}</div>
                </div>
                <div class="history-items">
                    ${order.items.map(item => `
                        <div class="history-item">
                            <span>${item.name} x${item.quantity}</span>
                            <span>$${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="history-summary">
                    <div class="summary-line">
                        <span>Subtotal:</span>
                        <span>$${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div class="summary-line">
                        <span>Delivery:</span>
                        <span>$${order.deliveryFee.toFixed(2)}</span>
                    </div>
                    <div class="summary-line total">
                        <span>Total:</span>
                        <span>$${order.total.toFixed(2)}</span>
                    </div>
                </div>
                <div class="history-footer">
                    <span class="payment-info">
                        <i class="fas fa-credit-card"></i> •••• ${order.cardNumber}
                    </span>
                    <button class="print-bill-btn" onclick="printBill('${order.orderId}')">
                        <i class="fas fa-print"></i> Print Bill
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Print bill function
function printBill(orderId) {
    const order = paymentHistory.find(o => o.orderId === orderId);
    if (!order) return;
    
    const date = new Date(order.date);
    const formattedDate = date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    
    // Create printable bill
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Bill - ${order.orderId}</title>
            <style>
                * {
                    margin: 0;
                    padding: 0;
                    box-sizing: border-box;
                }
                body {
                    font-family: 'Courier New', monospace;
                    padding: 20px;
                    max-width: 800px;
                    margin: 0 auto;
                }
                .bill-container {
                    border: 2px solid #000;
                    padding: 30px;
                }
                .header {
                    text-align: center;
                    margin-bottom: 30px;
                    border-bottom: 2px dashed #000;
                    padding-bottom: 20px;
                }
                .logo {
                    font-size: 36px;
                    font-weight: bold;
                    margin-bottom: 10px;
                }
                .company-info {
                    font-size: 14px;
                    margin-top: 10px;
                }
                .order-info {
                    margin-bottom: 20px;
                }
                .order-info p {
                    margin: 5px 0;
                }
                .items-table {
                    width: 100%;
                    margin: 20px 0;
                    border-collapse: collapse;
                }
                .items-table th {
                    border-bottom: 2px solid #000;
                    padding: 10px;
                    text-align: left;
                }
                .items-table td {
                    padding: 10px;
                    border-bottom: 1px solid #ddd;
                }
                .items-table .text-right {
                    text-align: right;
                }
                .totals {
                    margin-top: 20px;
                    border-top: 2px solid #000;
                    padding-top: 20px;
                }
                .total-row {
                    display: flex;
                    justify-content: space-between;
                    margin: 8px 0;
                    font-size: 14px;
                }
                .total-row.grand {
                    font-size: 18px;
                    font-weight: bold;
                    border-top: 2px solid #000;
                    padding-top: 10px;
                    margin-top: 10px;
                }
                .footer {
                    margin-top: 30px;
                    text-align: center;
                    border-top: 2px dashed #000;
                    padding-top: 20px;
                    font-size: 12px;
                }
                @media print {
                    body {
                        padding: 0;
                    }
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <div class="bill-container">
                <div class="header">
                    <div class="logo">🍕 FoodHub</div>
                    <div class="company-info">
                        <p>Premium Food Delivery Service</p>
                        <p>Phone: (555) 123-4567 | Email: support@foodhub.com</p>
                        <p>www.foodhub.com</p>
                    </div>
                </div>
                
                <div class="order-info">
                    <p><strong>Order ID:</strong> ${order.orderId}</p>
                    <p><strong>Date:</strong> ${formattedDate}</p>
                    <p><strong>Payment Method:</strong> ${order.paymentMethod.toUpperCase()}</p>
                    <p><strong>Card:</strong> •••• ${order.cardNumber}</p>
                    <p><strong>Status:</strong> ${order.status}</p>
                </div>
                
                <table class="items-table">
                    <thead>
                        <tr>
                            <th>Item</th>
                            <th class="text-right">Qty</th>
                            <th class="text-right">Price</th>
                            <th class="text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${order.items.map(item => `
                            <tr>
                                <td>${item.name}</td>
                                <td class="text-right">${item.quantity}</td>
                                <td class="text-right">$${item.price.toFixed(2)}</td>
                                <td class="text-right">$${(item.price * item.quantity).toFixed(2)}</td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
                
                <div class="totals">
                    <div class="total-row">
                        <span>Subtotal:</span>
                        <span>$${order.subtotal.toFixed(2)}</span>
                    </div>
                    <div class="total-row">
                        <span>Delivery Fee:</span>
                        <span>$${order.deliveryFee.toFixed(2)}</span>
                    </div>
                    <div class="total-row grand">
                        <span>TOTAL PAID:</span>
                        <span>$${order.total.toFixed(2)}</span>
                    </div>
                </div>
                
                <div class="footer">
                    <p><strong>Delivery Address:</strong></p>
                    <p>${order.deliveryAddress}</p>
                    <br>
                    <p>Thank you for your order!</p>
                    <p>Enjoy your meal! 😊</p>
                </div>
            </div>
            <br>
            <div style="text-align: center;" class="no-print">
                <button onclick="window.print()" style="padding: 10px 30px; font-size: 16px; cursor: pointer; background: #ff6b35; color: white; border: none; border-radius: 5px;">
                    🖨️ Print Bill
                </button>
                <button onclick="window.close()" style="padding: 10px 30px; font-size: 16px; cursor: pointer; background: #666; color: white; border: none; border-radius: 5px; margin-left: 10px;">
                    Close
                </button>
            </div>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Clear payment history
function clearPaymentHistory() {
    if (confirm('Are you sure you want to clear all payment history? This action cannot be undone.')) {
        paymentHistory = [];
        savePaymentHistory();
        displayPaymentHistory();
    }
}

// Fetch orders from backend (when backend is ready)
function fetchOrdersFromBackend() {
    if (!USE_BACKEND) {
        console.log('Backend not available. Using localStorage.');
        return;
    }
    
    fetch(`${BACKEND_URL}/orders`)
        .then(response => response.json())
        .then(data => {
            if (data.success && data.orders) {
                console.log(`📦 Fetched ${data.orders.length} orders from backend`);
                paymentHistory = data.orders;
                savePaymentHistory();
                displayPaymentHistory();
            }
        })
        .catch(error => {
            console.error('Error fetching orders:', error);
        });
}

// Sync localStorage with backend
function syncWithBackend() {
    if (USE_BACKEND && paymentHistory.length > 0) {
        console.log('🔄 Syncing payment history with backend...');
        paymentHistory.forEach(order => {
            sendOrderToBackend(order)
                .then(() => console.log(`✅ Synced order: ${order.orderId}`))
                .catch(err => console.error(`❌ Failed to sync: ${order.orderId}`, err));
        });
    }
}
