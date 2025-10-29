// ===== Dummy Data =====
const menuItems = [
    { id: 1, name: 'Classic Burger', price: 120, category: 'meals', icon: '🍔', rating: 4.5, description: 'Juicy beef patty with fresh lettuce and tomato' },
    { id: 2, name: 'Cheese Pizza', price: 180, category: 'meals', icon: '🍕', rating: 4.7, description: 'Wood-fired pizza with melted mozzarella' },
    { id: 3, name: 'French Fries', price: 60, category: 'snacks', icon: '🍟', rating: 4.3, description: 'Crispy golden fries with special seasoning' },
    { id: 4, name: 'Chicken Sandwich', price: 150, category: 'meals', icon: '🥪', rating: 4.6, description: 'Grilled chicken with mayo and veggies' },
    { id: 5, name: 'Cold Coffee', price: 80, category: 'drinks', icon: '☕', rating: 4.4, description: 'Chilled coffee with cream and ice' },
    { id: 6, name: 'Chocolate Cake', price: 100, category: 'desserts', icon: '🍰', rating: 4.8, description: 'Rich chocolate layered cake' },
    { id: 7, name: 'Pasta', price: 140, category: 'meals', icon: '🍝', rating: 4.5, description: 'Creamy white sauce pasta with herbs' },
    { id: 8, name: 'Samosa', price: 30, category: 'snacks', icon: '🥟', rating: 4.2, description: 'Crispy triangular pastry with potato filling' },
    { id: 9, name: 'Mango Shake', price: 90, category: 'drinks', icon: '🥤', rating: 4.6, description: 'Fresh mango blended with milk' },
    { id: 10, name: 'Ice Cream', price: 70, category: 'desserts', icon: '🍦', rating: 4.7, description: 'Creamy vanilla ice cream' },
    { id: 11, name: 'Veg Wrap', price: 110, category: 'snacks', icon: '🌯', rating: 4.4, description: 'Tortilla wrap with fresh vegetables' },
    { id: 12, name: 'Lemon Tea', price: 40, category: 'drinks', icon: '🍵', rating: 4.1, description: 'Hot tea with fresh lemon and honey' }
];

const notifications = [
    { id: 1, title: "Today's Special Offer!", message: "Get 20% off on all Burgers and Combo Meals. Limited time only!", time: "2 hours ago", read: false },
    { id: 2, title: "New Menu Items Added", message: "Check out our latest additions - Vegan Burger and Fruit Smoothies!", time: "5 hours ago", read: false },
    { id: 3, title: "Canteen Timing Update", message: "Please note that the canteen will close at 5:00 PM today for maintenance.", time: "1 day ago", read: false },
    { id: 4, title: "Weekend Special", message: "This weekend enjoy our special Combo Meals at discounted prices!", time: "2 days ago", read: true },
    { id: 5, title: "Hygiene Certification", message: "We are proud to announce that we have received A+ grade in hygiene inspection.", time: "3 days ago", read: true }
];

// ===== State Management =====
let cart = [];
let orders = [];
let currentCategory = 'all';
let searchQuery = '';

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    initializeNavigation();
    initializeTheme();
    initializeColorPicker();
    renderMenuItems();
    renderNotifications();
    updateCartUI();
    updateProfileStats();
    checkOrderStatuses();
    
    // Event Listeners
    document.getElementById('searchInput').addEventListener('input', handleSearch);
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', handleFilter);
    });
    document.getElementById('cartBtn').addEventListener('click', () => navigateToPage('cart'));
    document.getElementById('floatingCart').addEventListener('click', () => navigateToPage('cart'));
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    document.getElementById('darkModeSwitch').addEventListener('change', toggleTheme);
});

// ===== Navigation =====
function initializeNavigation() {
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateToPage(page);
        });
    });
}

function navigateToPage(pageName) {
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Update active page
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    const targetPage = document.getElementById(`${pageName}Page`);
    if (targetPage) {
        targetPage.classList.add('active');
        
        // Refresh content based on page
        if (pageName === 'cart') {
            renderCart();
        } else if (pageName === 'orders') {
            renderOrders();
        } else if (pageName === 'profile') {
            updateProfileStats();
        }
    }
}

// ===== Menu Rendering =====
function renderMenuItems() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return; // Ensure menu grid exists
    
    const filteredItems = menuItems.filter(item => {
        const matchesCategory = currentCategory === 'all' || item.category === currentCategory;
        const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });
    
    if (filteredItems.length === 0) {
        menuGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <div style="font-size: 4rem; margin-bottom: 1rem;">🔍</div>
                <h3>No items found</h3>
                <p>Try adjusting your search or filter</p>
                <button class="btn btn-secondary" onclick="currentCategory='all';searchQuery='';renderMenuItems()">
                    Clear Filters
                </button>
            </div>
        `;
        return;
    }
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-item">
            <div class="item-image">
                <span>${item.icon}</span>
                ${item.category === 'meals' ? '<div class="item-badge">Popular</div>' : ''}
            </div>
            <div class="item-content">
                <div class="item-header">
                    <h3 class="item-name">${item.name}</h3>
                    <div class="item-rating">
                        <span>⭐</span>
                        <span>${item.rating}</span>
                    </div>
                </div>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <div class="item-price">₹${item.price}</div>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id}); event.stopPropagation();">
                        <span>+</span>
                        <span>Add</span>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function handleSearch(e) {
    searchQuery = e.target.value.trim();
    renderMenuItems();
}

function handleFilter(e) {
    if (!e.target.matches('.filter-btn')) return;
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    e.target.classList.add('active');
    currentCategory = e.target.dataset.category;
    renderMenuItems();
}

// Add event delegation for filter buttons
document.addEventListener('click', (e) => {
    if (e.target.matches('.filter-btn')) {
        handleFilter(e);
    }
});

// ===== Utility Functions =====
function calculateTotal() {
    return cart.reduce((total, item) => {
        const menuItem = menuItems.find(mi => mi.id === item.id);
        return total + (menuItem ? menuItem.price * item.quantity : 0);
    }, 0);
}

// ===== Cart Management =====
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existingItem = cart.find(i => i.id === itemId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    saveToLocalStorage();
    updateCartUI();
    showToast(`${item.name} added to cart! 🛒`);
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveToLocalStorage();
    updateCartUI();
    renderCart();
    showToast('Item removed from cart');
}

function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveToLocalStorage();
            updateCartUI();
            renderCart();
        }
    }
}

function clearCart() {
    if (cart.length === 0) return;
    
    if (confirm('Are you sure you want to clear your cart?')) {
        cart = [];
        saveToLocalStorage();
        updateCartUI();
        renderCart();
        showToast('Cart cleared');
    }
}

function renderCart() {
    const emptyCart = document.getElementById('emptyCart');
    const cartItems = document.getElementById('cartItems');
    const cartSummary = document.getElementById('cartSummary');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartItems.style.display = 'none';
        cartSummary.style.display = 'none';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartItems.style.display = 'flex';
    cartSummary.style.display = 'block';
    
    cartItems.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">${item.icon}</div>
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <div class="cart-item-price">₹${item.price} × ${item.quantity} = ₹${item.price * item.quantity}</div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                </div>
            </div>
        </div>
    `).join('');
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;
    
    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    document.getElementById('tax').textContent = `₹${tax.toFixed(2)}`;
    document.getElementById('total').textContent = `₹${total.toFixed(2)}`;
}

function updateCartUI() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => {
        el.textContent = cartCount;
    });
}

// ===== Billing & Payment =====
let selectedBillingMethod = null;

let selectedUpiApp = null;

function selectBillingMethod(method) {
    selectedBillingMethod = method;
    const cardDetails = document.getElementById('cardDetails');
    const upiDetails = document.getElementById('upiDetails');
    const confirmBtn = document.getElementById('confirmOrderBtn');
    
    // Update UI
    document.querySelectorAll('.billing-method').forEach(el => {
        el.style.borderColor = el.querySelector('input').value === method ? 
            'var(--primary-color)' : 'var(--border-color)';
    });
    
    // Show/hide payment details based on selection
    cardDetails.style.display = method === 'card' ? 'block' : 'none';
    upiDetails.style.display = method === 'upi' ? 'block' : 'none';
    
    // Enable/disable confirm button based on payment method
    if (method === 'card') {
        validateCardForm();
    } else if (method === 'upi') {
        validateUpiId();
    } else {
        // For COD, enable the button immediately
        confirmBtn.disabled = false;
    }
}

function selectUpiApp(app) {
    selectedUpiApp = app;
    document.querySelectorAll('.upi-app').forEach(el => {
        el.style.borderColor = el.getAttribute('onclick').includes(app) ? 
            'var(--primary-color)' : 'var(--border-color)';
    });
    validateUpiId();
}

function validateUpiId() {
    const upiInput = document.getElementById('upiId');
    if (!upiInput) return false; // If UPI input doesn't exist
    
    const upiId = upiInput.value.trim();
    const errorElement = document.getElementById('upiIdError');
    const confirmBtn = document.getElementById('confirmOrderBtn');
    
    // More lenient UPI ID validation
    const upiRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.]+$/;
    
    if (!upiId) {
        if (errorElement) errorElement.textContent = 'Please enter your UPI ID';
        if (confirmBtn) confirmBtn.disabled = true;
        return false;
    } 
    
    if (!upiRegex.test(upiId)) {
        if (errorElement) errorElement.textContent = 'Please enter a valid UPI ID (e.g., yourname@okbank)';
        if (confirmBtn) confirmBtn.disabled = true;
        return false;
    } 
    
    if (!selectedUpiApp) {
        if (errorElement) errorElement.textContent = 'Please select a UPI app';
        if (confirmBtn) confirmBtn.disabled = true;
        return false;
    }
    
    // If we get here, validation passed
    if (errorElement) errorElement.textContent = '';
    if (confirmBtn) confirmBtn.disabled = false;
    return true;
}

function formatCardNumber(input) {
    // Remove all non-digits
    let value = input.value.replace(/\D/g, '');
    
    // Add space after every 4 digits
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    
    // Update the input value
    input.value = value.trim();
    
    // Validate and update UI
    validateCardForm();
}

function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    
    // Add slash after MM
    if (value.length > 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    
    input.value = value;
    validateCardForm();
}

function validateCardForm() {
    const cardNumber = document.getElementById('cardNumber').value.replace(/\s+/g, '');
    const expiryDate = document.getElementById('expiryDate').value;
    const cvv = document.getElementById('cvv').value;
    const cardName = document.getElementById('cardName').value;
    const confirmBtn = document.getElementById('confirmOrderBtn');
    
    let isValid = true;
    
    // Validate card number (16 digits)
    if (cardNumber.length !== 16 || !/^\d+$/.test(cardNumber)) {
        document.getElementById('cardNumberError').textContent = 'Please enter a valid 16-digit card number';
        isValid = false;
    } else {
        document.getElementById('cardNumberError').textContent = '';
    }
    
    // Validate expiry date (MM/YY format and future date)
    const expiryRegex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!expiryRegex.test(expiryDate)) {
        document.getElementById('expiryDateError').textContent = 'Please enter a valid expiry date (MM/YY)';
        isValid = false;
    } else {
        const [month, year] = expiryDate.split('/');
        const now = new Date();
        const currentYear = now.getFullYear() % 100;
        const currentMonth = now.getMonth() + 1;
        
        if (parseInt(year) < currentYear || 
            (parseInt(year) === currentYear && parseInt(month) < currentMonth)) {
            document.getElementById('expiryDateError').textContent = 'Card has expired';
            isValid = false;
        } else {
            document.getElementById('expiryDateError').textContent = '';
        }
    }
    
    // Validate CVV (3 or 4 digits)
    if (!/^\d{3,4}$/.test(cvv)) {
        document.getElementById('cvvError').textContent = 'Please enter a valid CVV';
        isValid = false;
    } else {
        document.getElementById('cvvError').textContent = '';
    }
    
    // Validate card name
    if (!cardName.trim()) {
        document.getElementById('cardNameError').textContent = 'Please enter the name on card';
        isValid = false;
    } else {
        document.getElementById('cardNameError').textContent = '';
    }
    
    // Enable/disable confirm button based on validation
    confirmBtn.disabled = !isValid;
    
    return isValid;
}

// Add input event listeners for real-time validation
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('cardNumber')?.addEventListener('input', () => validateCardForm());
    document.getElementById('expiryDate')?.addEventListener('input', () => validateCardForm());
    document.getElementById('cvv')?.addEventListener('input', () => validateCardForm());
    document.getElementById('cardName')?.addEventListener('input', () => validateCardForm());
});

function processOrder() {
    console.log('Starting order processing...');
    
    // Get UI elements
    const confirmBtn = document.getElementById('confirmOrderBtn');
    const confirmText = document.getElementById('confirmOrderText');
    const loadingSpinner = document.getElementById('orderLoading');
    
    // Hide any previous error messages
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    
    // Set default to COD if no method selected
    if (!selectedBillingMethod) {
        console.log('No payment method selected, defaulting to COD');
        selectedBillingMethod = 'cod';
    }
    
    console.log('Selected payment method:', selectedBillingMethod);
    
    // Validate based on payment method
    let isValid = true;
    
    if (selectedBillingMethod === 'card') {
        console.log('Validating card form...');
        isValid = validateCardForm();
        if (!isValid) {
            console.log('Card validation failed');
            showToast('Please fill in all card details correctly', '⚠️');
            return false;
        }
    } else if (selectedBillingMethod === 'upi') {
        console.log('Validating UPI details...');
        isValid = validateUpiId();
        if (!isValid) {
            console.log('UPI validation failed');
            showToast('Please enter a valid UPI ID and select a UPI app', '⚠️');
            return false;
        }
    }
    
    console.log('Payment validation passed');
    
    // Show loading state
    console.log('Showing loading state...');
    if (confirmBtn) confirmBtn.disabled = true;
    if (confirmText) confirmText.style.display = 'none';
    if (loadingSpinner) loadingSpinner.style.display = 'flex';
    
    // Simulate API call with a promise
    console.log('Starting order processing promise...');
    return new Promise((resolve) => {
        // Short delay to show loading state
        setTimeout(() => {
            console.log('Processing order...');
            try {
                // Create order
                const paymentMethods = {
                    'card': { status: 'paid', method: 'card' },
                    'upi': { status: 'paid', method: 'upi' },
                    'cod': { status: 'pending', method: 'cash' }
                };
                
                const payment = paymentMethods[selectedBillingMethod] || paymentMethods['cod'];
                
                const order = {
                    id: generateOrderId(),
                    items: [...cart],
                    total: calculateTotal(),
                    status: payment.status,
                    paymentMethod: payment.method,
                    timestamp: new Date().toISOString(),
                    statusHistory: [
                        { 
                            status: 'Order Received', 
                            timestamp: new Date().toISOString(),
                            details: payment.method === 'upi' ? 
                                `Paid via UPI (${selectedUpiApp})` :
                                payment.method === 'card' ?
                                'Paid via Credit/Debit Card' :
                                'Cash on Delivery'
                        }
                    ]
                };
                
                console.log('Creating order:', order);
                
                // Add to orders
                if (!Array.isArray(orders)) {
                    console.log('Initializing orders array');
                    orders = [];
                }
                orders.unshift(order);
                
                // Clear cart
                console.log('Clearing cart...');
                cart = [];
                
                // Save to local storage
                console.log('Saving to localStorage...');
                saveToLocalStorage();
                
                // Update UI
                console.log('Updating UI...');
                updateCartUI();
                
                // Close modals
                console.log('Closing modals...');
                closeModal('billingMethodModal');
                
                // Show success message
                console.log('Showing success message...');
                showToast('Order placed successfully!', '🎉');
                
                // Navigate to orders page after a short delay
                console.log('Navigating to orders page...');
                setTimeout(() => {
                    navigateToPage('orders');
                    // Start order progress simulation after a short delay
                    setTimeout(() => {
                        console.log('Starting order progress simulation...');
                        simulateOrderProgress(order.id);
                    }, 500);
                }, 1000);
                
                console.log('Order processing complete');
                resolve(true);
            } catch (error) {
                console.error('Error processing order:', error);
                showToast('Error: ' + (error.message || 'Failed to process order'), '❌');
                resolve(false);
            } finally {
                // Always reset the button state, even if there was an error
                console.log('Resetting UI state...');
                if (confirmBtn) confirmBtn.disabled = false;
                if (confirmText) confirmText.style.display = 'inline';
                if (loadingSpinner) loadingSpinner.style.display = 'none';
            }
        }, 1500); // Simulate network delay
    });
}

// Handle order confirmation button click
async function handleOrderConfirmation(event) {
    event.preventDefault();
    try {
        const result = await processOrder();
        if (!result) {
            console.error('Order processing failed');
        }
    } catch (error) {
        console.error('Error in order confirmation:', error);
        showToast('Error processing order. Please try again.', '❌');
    }
}

// ===== Order Management =====
function placeOrder() {
    if (cart.length === 0) {
        showToast('Your cart is empty!', '🛒');
        return;
    }
    
    // Reset form
    selectedBillingMethod = null;
    document.getElementById('cardNumber').value = '';
    document.getElementById('expiryDate').value = '';
    document.getElementById('cvv').value = '';
    document.getElementById('cardName').value = '';
    document.querySelectorAll('.error-message').forEach(el => el.textContent = '');
    
    // Show billing method modal
    showModal('billingMethodModal');
}

function simulateOrderProgress(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const statusFlow = ['pending', 'progress', 'ready', 'completed'];
    const delays = [3000, 5000, 7000, 10000]; // Delays in milliseconds
    
    let currentStep = 0;
    
    function updateStatus() {
        if (currentStep < statusFlow.length) {
            setTimeout(() => {
                order.status = statusFlow[currentStep];
                order.statusHistory.push({
                    status: statusFlow[currentStep],
                    time: new Date().toISOString()
                });
                saveToLocalStorage();
                
                // Show notification
                const statusMessages = {
                    pending: '⏳ Your order is pending...',
                    progress: '👨‍🍳 Your order is being prepared!',
                    ready: '✅ Your order is ready for pickup!',
                    completed: '🎉 Order completed! Thank you!'
                };
                showToast(statusMessages[statusFlow[currentStep]]);
                
                // Update UI if on orders page
                if (document.getElementById('ordersPage').classList.contains('active')) {
                    renderOrders();
                }
                
                currentStep++;
                updateStatus();
            }, delays[currentStep]);
        }
    }
    
    updateStatus();
}

function renderOrders() {
    const ordersContent = document.getElementById('ordersContent');
    
    if (orders.length === 0) {
        ordersContent.innerHTML = `
            <div class="orders-empty">
                <div class="empty-icon">📦</div>
                <h3>No orders yet</h3>
                <p>Place your first order to see it here!</p>
                <button class="btn-primary" onclick="navigateToPage('menu')">Order Now</button>
            </div>
        `;
        return;
    }
    
    ordersContent.innerHTML = orders.map(order => {
        const date = new Date(order.timestamp);
        const statusClass = `status-${order.status}`;
        const statusText = {
            received: '🟣 Order Received',
            pending: '🟠 Pending',
            progress: '🟡 In Progress',
            ready: '🟢 Ready',
            completed: '⚪ Completed'
        }[order.status];
        
        return `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <h3 class="order-id">Order #${order.id}</h3>
                        <p class="order-date">${date.toLocaleString()}</p>
                    </div>
                    <div class="order-status ${statusClass}">${statusText}</div>
                </div>
                <div class="order-items">
                    ${order.items.map(item => `
                        <div class="order-item">
                            <span>${item.icon} ${item.name} × ${item.quantity}</span>
                            <span>₹${item.price * item.quantity}</span>
                        </div>
                    `).join('')}
                </div>
                <div class="order-footer">
                    <div class="order-total">Total: ₹${order.total.toFixed(2)}</div>
                    <button class="track-btn" onclick="showOrderTracking('${order.id}')">Track Order</button>
                </div>
            </div>
        `;
    }).join('');
}

function showOrderTracking(orderId) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    
    const timeline = document.getElementById('orderTimeline');
    const statuses = [
        { key: 'received', icon: '📝', label: 'Order Received', desc: 'Your order has been placed' },
        { key: 'pending', icon: '⏳', label: 'Pending', desc: 'Waiting to be processed' },
        { key: 'progress', icon: '👨‍🍳', label: 'In Progress', desc: 'Your food is being prepared' },
        { key: 'ready', icon: '✅', label: 'Ready', desc: 'Order ready for pickup' },
        { key: 'completed', icon: '🎉', label: 'Completed', desc: 'Order delivered successfully' }
    ];
    
    const currentStatusIndex = statuses.findIndex(s => s.key === order.status);
    
    timeline.innerHTML = statuses.map((status, index) => {
        const isCompleted = index <= currentStatusIndex;
        const isActive = index === currentStatusIndex;
        const statusHistory = order.statusHistory.find(h => h.status === status.key);
        const time = statusHistory ? new Date(statusHistory.time).toLocaleTimeString() : '';
        
        return `
            <div class="timeline-item ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}">
                <div class="timeline-icon">${status.icon}</div>
                <div class="timeline-content">
                    <h4>${status.label}</h4>
                    <p>${status.desc}</p>
                    ${time ? `<p style="color: var(--primary-color); font-weight: 600;">${time}</p>` : ''}
                </div>
            </div>
        `;
    }).join('');
    
    showModal('trackingModal');
}

function checkOrderStatuses() {
    // Check if any orders need status updates (for app reload)
    orders.forEach(order => {
        if (order.status !== 'completed') {
            const lastUpdate = new Date(order.statusHistory[order.statusHistory.length - 1].time);
            const timeSinceUpdate = Date.now() - lastUpdate.getTime();
            
            // If more than 10 seconds since last update, continue simulation
            if (timeSinceUpdate > 10000 && order.status !== 'completed') {
                simulateOrderProgress(order.id);
            }
        }
    });
}

// ===== Notifications =====
function renderNotifications() {
    const notificationsContent = document.getElementById('notificationsContent');
    const unreadCount = notifications.filter(n => !n.read).length;
    
    document.getElementById('notifBadge').textContent = unreadCount;
    if (unreadCount === 0) {
        document.getElementById('notifBadge').style.display = 'none';
    }
    
    notificationsContent.innerHTML = notifications.map(notif => `
        <div class="notification-card ${notif.read ? '' : 'unread'}" onclick="markAsRead(${notif.id})">
            <div class="notification-header">
                <h3 class="notification-title">${notif.title}</h3>
                <span class="notification-time">${notif.time}</span>
            </div>
            <p class="notification-message">${notif.message}</p>
        </div>
    `).join('');
}

function markAsRead(notifId) {
    const notif = notifications.find(n => n.id === notifId);
    if (notif && !notif.read) {
        notif.read = true;
        renderNotifications();
    }
}

// ===== Profile & Settings =====
function updateProfileStats() {
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.total, 0);
    
    // Calculate favorite item
    const itemCounts = {};
    orders.forEach(order => {
        order.items.forEach(item => {
            itemCounts[item.name] = (itemCounts[item.name] || 0) + item.quantity;
        });
    });
    
    let favoriteItem = '-';
    let maxCount = 0;
    for (const [item, count] of Object.entries(itemCounts)) {
        if (count > maxCount) {
            maxCount = count;
            favoriteItem = item;
        }
    }
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('totalSpent').textContent = `₹${totalSpent.toFixed(2)}`;
    document.getElementById('favoriteItem').textContent = favoriteItem;
}

// ===== Theme Management =====
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const savedColor = localStorage.getItem('accentColor') || '#FF6B6B';
    
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('darkModeSwitch').checked = true;
    }
    
    document.documentElement.style.setProperty('--primary-color', savedColor);
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.color === savedColor) {
            btn.classList.add('active');
        }
    });
}

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    document.getElementById('darkModeSwitch').checked = isDark;
}

function initializeColorPicker() {
    document.querySelectorAll('.color-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            document.documentElement.style.setProperty('--primary-color', color);
            localStorage.setItem('accentColor', color);
            
            // Update active state
            document.querySelectorAll('.color-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Update derived colors
            const primaryLight = lightenColor(color, 20);
            const primaryDark = darkenColor(color, 10);
            document.documentElement.style.setProperty('--primary-light', primaryLight);
            document.documentElement.style.setProperty('--primary-dark', primaryDark);
        });
    });
}

function lightenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) + amt;
    const G = (num >> 8 & 0x00FF) + amt;
    const B = (num & 0x0000FF) + amt;
    return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
        (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
        (B < 255 ? B < 1 ? 0 : B : 255))
        .toString(16).slice(1);
}

function darkenColor(color, percent) {
    const num = parseInt(color.replace("#", ""), 16);
    const amt = Math.round(2.55 * percent);
    const R = (num >> 16) - amt;
    const G = (num >> 8 & 0x00FF) - amt;
    const B = (num & 0x0000FF) - amt;
    return "#" + (0x1000000 + (R > 0 ? R : 0) * 0x10000 +
        (G > 0 ? G : 0) * 0x100 +
        (B > 0 ? B : 0))
        .toString(16).slice(1);
}

// ===== Modal Management =====
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

function closeConfirmationModal() {
    closeModal('confirmationModal');
    navigateToPage('orders');
}

// Close modal when clicking outside
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// ===== Toast Notifications =====
let toastTimeout;
function showToast(message, icon = '🔔') {
    const toast = document.getElementById('toast');
    const toastIcon = document.getElementById('toastIcon');
    const toastMessage = document.getElementById('toastMessage');
    
    toastIcon.textContent = icon;
    toastMessage.textContent = message;
    
    toast.classList.add('show');
    
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ===== LocalStorage Management =====
function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    const savedOrders = localStorage.getItem('orders');
    
    if (savedCart) {
        try {
            cart = JSON.parse(savedCart);
        } catch (e) {
            cart = [];
        }
    }
    
    if (savedOrders) {
        try {
            orders = JSON.parse(savedOrders);
        } catch (e) {
            orders = [];
        }
    }
}

// ===== Utility Functions =====
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

function generateOrderId() {
    return 'ORD' + Date.now().toString().slice(-8);
}

// ===== Keyboard Shortcuts =====
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
    
    // Escape to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});

// ===== Service Worker (for offline capability - optional) =====
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment if you create a service worker
        // navigator.serviceWorker.register('/sw.js');
    });
}

// ===== Console Welcome Message =====
console.log('%c🍽️ Smart Canteen User Panel', 'font-size: 24px; color: #FF6B6B; font-weight: bold;');
console.log('%cWelcome! Your food ordering experience starts here.', 'font-size: 14px; color: #636e72;');
console.log('%c💡 Tip: Press Ctrl+K to quick search', 'font-size: 12px; color: #4ECDC4;');
