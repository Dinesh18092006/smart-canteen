// ========== Data Initialization ==========
let orders = [];
let menuItems = [];
let inventory = [];
let notifications = [];
let charts = {};

// ========== Dummy Data Generation ==========
function initializeData() {
    // Load from localStorage or use defaults
    orders = JSON.parse(localStorage.getItem('orders')) || generateDummyOrders();
    menuItems = JSON.parse(localStorage.getItem('menuItems')) || generateDummyMenu();
    inventory = JSON.parse(localStorage.getItem('inventory')) || generateDummyInventory();
    notifications = JSON.parse(localStorage.getItem('notifications')) || [];
}

function generateDummyOrders() {
    const items = ['Burger', 'Pizza', 'Sandwich', 'Coffee', 'Tea', 'Pasta', 'Salad'];
    const statuses = ['received', 'pending', 'in-progress', 'ready', 'completed'];
    const orders = [];
    
    for (let i = 1; i <= 20; i++) {
        const item = items[Math.floor(Math.random() * items.length)];
        const quantity = Math.floor(Math.random() * 3) + 1;
        const price = Math.floor(Math.random() * 200) + 50;
        const status = statuses[Math.floor(Math.random() * statuses.length)];
        const time = new Date(Date.now() - Math.random() * 86400000).toLocaleTimeString();
        
        orders.push({
            id: `ORD${String(i).padStart(4, '0')}`,
            item,
            quantity,
            price,
            status,
            time
        });
    }
    return orders;
}

function generateDummyMenu() {
    return [
        {
            id: 1,
            name: 'Classic Burger',
            category: 'lunch',
            price: 150,
            image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400',
            description: 'Juicy beef patty with fresh veggies',
            available: true
        },
        {
            id: 2,
            name: 'Margherita Pizza',
            category: 'lunch',
            price: 250,
            image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
            description: 'Classic Italian pizza with mozzarella',
            available: true
        },
        {
            id: 3,
            name: 'Cappuccino',
            category: 'beverages',
            price: 80,
            image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
            description: 'Rich espresso with steamed milk',
            available: true
        },
        {
            id: 4,
            name: 'Chicken Sandwich',
            category: 'snacks',
            price: 120,
            image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400',
            description: 'Grilled chicken with special sauce',
            available: true
        },
        {
            id: 5,
            name: 'Pancakes',
            category: 'breakfast',
            price: 100,
            image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=400',
            description: 'Fluffy pancakes with maple syrup',
            available: true
        },
        {
            id: 6,
            name: 'Caesar Salad',
            category: 'lunch',
            price: 130,
            image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
            description: 'Fresh romaine with caesar dressing',
            available: true
        },
        {
            id: 7,
            name: 'Chocolate Cake',
            category: 'desserts',
            price: 90,
            image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400',
            description: 'Rich chocolate cake with frosting',
            available: true
        },
        {
            id: 8,
            name: 'Green Tea',
            category: 'beverages',
            price: 50,
            image: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=400',
            description: 'Refreshing green tea',
            available: true
        }
    ];
}

function generateDummyInventory() {
    return [
        { name: 'Burger Buns', quantity: 150, threshold: 50 },
        { name: 'Cheese', quantity: 80, threshold: 30 },
        { name: 'Tomatoes', quantity: 45, threshold: 50 },
        { name: 'Lettuce', quantity: 5, threshold: 20 },
        { name: 'Coffee Beans', quantity: 0, threshold: 10 },
        { name: 'Milk', quantity: 120, threshold: 40 }
    ];
}

// ========== Local Storage Functions ==========
function saveToLocalStorage() {
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
    localStorage.setItem('inventory', JSON.stringify(inventory));
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// ========== Page Navigation ==========
function setupNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const pages = document.querySelectorAll('.page');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const pageName = item.dataset.page;
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
            
            // Update active page
            pages.forEach(page => page.classList.remove('active'));
            document.getElementById(pageName).classList.add('active');
            
            // Refresh page content
            if (pageName === 'dashboard') updateDashboard();
            if (pageName === 'orders') renderOrders();
            if (pageName === 'menu') renderMenu();
            if (pageName === 'analytics') renderAnalytics();
            if (pageName === 'inventory') renderInventory();
            if (pageName === 'notifications') renderNotifications();
        });
    });
}

// ========== Live Clock ==========
function updateLiveClock() {
    const clockElement = document.getElementById('liveClock');
    const now = new Date();
    const timeString = now.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        second: '2-digit'
    });
    clockElement.textContent = timeString;
}

// ========== Dashboard Functions ==========
function updateDashboard() {
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const todayRevenue = orders.filter(o => o.status === 'completed')
        .reduce((sum, o) => sum + (o.price * o.quantity), 0);
    
    document.getElementById('totalOrders').textContent = totalOrders;
    document.getElementById('pendingOrders').textContent = pendingOrders;
    document.getElementById('completedOrders').textContent = completedOrders;
    document.getElementById('todayRevenue').textContent = `₹${todayRevenue}`;
    
    // Most ordered item
    const itemCounts = {};
    orders.forEach(order => {
        itemCounts[order.item] = (itemCounts[order.item] || 0) + order.quantity;
    });
    
    const mostOrdered = Object.entries(itemCounts).sort((a, b) => b[1] - a[1])[0];
    if (mostOrdered) {
        const menuItem = menuItems.find(m => m.name === mostOrdered[0]);
        document.getElementById('mostOrderedName').textContent = mostOrdered[0];
        document.getElementById('mostOrderedCount').textContent = `${mostOrdered[1]} orders`;
        if (menuItem) {
            document.getElementById('mostOrderedImage').src = menuItem.image;
        }
    }
    
    // Recent orders
    const recentOrdersHtml = orders.slice(0, 5).map(order => `
        <div class="recent-order-item">
            <div class="recent-order-info">
                <strong>${order.id}</strong> - ${order.item} x${order.quantity}
                <small>${order.time}</small>
            </div>
            <span class="status-badge status-${order.status}">${formatStatus(order.status)}</span>
        </div>
    `).join('');
    document.getElementById('recentOrders').innerHTML = recentOrdersHtml;
}

function formatStatus(status) {
    return status.split('-').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
}

// ========== Orders Functions ==========
function renderOrders() {
    const searchValue = document.getElementById('orderSearch').value.toLowerCase();
    const filterValue = document.getElementById('orderStatusFilter').value;
    
    let filteredOrders = orders;
    
    if (searchValue) {
        filteredOrders = filteredOrders.filter(o => 
            o.id.toLowerCase().includes(searchValue) || 
            o.item.toLowerCase().includes(searchValue)
        );
    }
    
    if (filterValue !== 'all') {
        filteredOrders = filteredOrders.filter(o => o.status === filterValue);
    }
    
    const ordersHtml = filteredOrders.map(order => `
        <tr>
            <td><strong>${order.id}</strong></td>
            <td>${order.item}</td>
            <td>${order.quantity}</td>
            <td>₹${order.price * order.quantity}</td>
            <td>${order.time}</td>
            <td><span class="status-badge status-${order.status}">${formatStatus(order.status)}</span></td>
            <td>
                <select class="status-selector" onchange="updateOrderStatus('${order.id}', this.value)">
                    <option value="received" ${order.status === 'received' ? 'selected' : ''}>Order Received</option>
                    <option value="pending" ${order.status === 'pending' ? 'selected' : ''}>Pending</option>
                    <option value="in-progress" ${order.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="ready" ${order.status === 'ready' ? 'selected' : ''}>Ready</option>
                    <option value="completed" ${order.status === 'completed' ? 'selected' : ''}>Completed</option>
                </select>
            </td>
        </tr>
    `).join('');
    
    document.getElementById('ordersTableBody').innerHTML = ordersHtml;
}

function updateOrderStatus(orderId, newStatus) {
    const order = orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        saveToLocalStorage();
        renderOrders();
        updateDashboard();
        showToast(`Order ${orderId} status updated to ${formatStatus(newStatus)}`);
    }
}

// ========== Menu Functions ==========
function renderMenu() {
    const searchValue = document.getElementById('menuSearch').value.toLowerCase();
    const filterValue = document.getElementById('categoryFilter').value;
    
    let filteredMenu = menuItems;
    
    if (searchValue) {
        filteredMenu = filteredMenu.filter(item => 
            item.name.toLowerCase().includes(searchValue)
        );
    }
    
    if (filterValue !== 'all') {
        filteredMenu = filteredMenu.filter(item => item.category === filterValue);
    }
    
    const menuHtml = filteredMenu.map(item => `
        <div class="menu-item">
            <img src="${item.image}" alt="${item.name}" class="menu-item-image" onerror="this.src='https://via.placeholder.com/400'">
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-name">${item.name}</h3>
                    <span class="menu-item-price">₹${item.price}</span>
                </div>
                <span class="menu-item-category">${item.category}</span>
                <p class="menu-item-description">${item.description}</p>
                <div class="menu-item-footer">
                    <span class="availability-badge ${item.available ? 'available' : 'unavailable'}">
                        ${item.available ? 'Available' : 'Unavailable'}
                    </span>
                    <div class="menu-item-actions">
                        <button class="icon-btn edit" onclick="editMenuItem(${item.id})">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="icon-btn delete" onclick="deleteMenuItem(${item.id})">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
    
    document.getElementById('menuGrid').innerHTML = menuHtml;
}

function openMenuModal(editId = null) {
    const modal = document.getElementById('menuModal');
    const form = document.getElementById('menuForm');
    const modalTitle = document.getElementById('modalTitle');
    
    if (editId) {
        const item = menuItems.find(m => m.id === editId);
        if (item) {
            modalTitle.textContent = 'Edit Menu Item';
            document.getElementById('editItemId').value = item.id;
            document.getElementById('itemName').value = item.name;
            document.getElementById('itemCategory').value = item.category;
            document.getElementById('itemPrice').value = item.price;
            document.getElementById('itemImage').value = item.image;
            document.getElementById('itemDescription').value = item.description;
            document.getElementById('itemAvailable').checked = item.available;
        }
    } else {
        modalTitle.textContent = 'Add Menu Item';
        form.reset();
        document.getElementById('editItemId').value = '';
    }
    
    modal.classList.add('active');
}

function editMenuItem(id) {
    openMenuModal(id);
}

function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this menu item?')) {
        menuItems = menuItems.filter(item => item.id !== id);
        saveToLocalStorage();
        renderMenu();
        showToast('Menu item deleted successfully');
    }
}

function handleMenuFormSubmit(e) {
    e.preventDefault();
    
    const editId = document.getElementById('editItemId').value;
    const name = document.getElementById('itemName').value.trim();
    const category = document.getElementById('itemCategory').value;
    const price = parseInt(document.getElementById('itemPrice').value);
    const image = document.getElementById('itemImage').value.trim() || 'https://via.placeholder.com/400';
    const description = document.getElementById('itemDescription').value.trim();
    const available = document.getElementById('itemAvailable').checked;
    
    // Validation
    if (!name || !category || !price) {
        showToast('Please fill all required fields', 'error');
        return;
    }
    
    // Check for duplicate names (excluding current item if editing)
    const duplicate = menuItems.find(item => 
        item.name.toLowerCase() === name.toLowerCase() && 
        item.id !== parseInt(editId)
    );
    
    if (duplicate) {
        showToast('An item with this name already exists', 'error');
        return;
    }
    
    if (editId) {
        // Edit existing item
        const item = menuItems.find(m => m.id === parseInt(editId));
        if (item) {
            item.name = name;
            item.category = category;
            item.price = price;
            item.image = image;
            item.description = description;
            item.available = available;
            showToast('Menu item updated successfully');
        }
    } else {
        // Add new item
        const newId = menuItems.length > 0 ? Math.max(...menuItems.map(m => m.id)) + 1 : 1;
        menuItems.push({
            id: newId,
            name,
            category,
            price,
            image,
            description,
            available
        });
        showToast('Menu item added successfully');
    }
    
    saveToLocalStorage();
    renderMenu();
    closeMenuModal();
}

function closeMenuModal() {
    document.getElementById('menuModal').classList.remove('active');
    document.getElementById('menuForm').reset();
}

// ========== Analytics Functions ==========
function renderAnalytics() {
    // Destroy existing charts
    Object.values(charts).forEach(chart => {
        if (chart) chart.destroy();
    });
    
    // Daily Orders Chart
    const dailyOrdersCtx = document.getElementById('dailyOrdersChart').getContext('2d');
    charts.dailyOrders = new Chart(dailyOrdersCtx, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Orders',
                data: [45, 52, 38, 65, 70, 58, 49],
                borderColor: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
    
    // Category Chart
    const categoryCtx = document.getElementById('categoryChart').getContext('2d');
    const categoryCounts = {};
    menuItems.forEach(item => {
        categoryCounts[item.category] = (categoryCounts[item.category] || 0) + 1;
    });
    
    charts.category = new Chart(categoryCtx, {
        type: 'pie',
        data: {
            labels: Object.keys(categoryCounts).map(c => c.charAt(0).toUpperCase() + c.slice(1)),
            datasets: [{
                data: Object.values(categoryCounts),
                backgroundColor: [
                    '#667eea',
                    '#f093fb',
                    '#4facfe',
                    '#43e97b',
                    '#fa709a'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true
        }
    });
    
    // Top Items Chart
    const topItemsCtx = document.getElementById('topItemsChart').getContext('2d');
    const itemCounts = {};
    orders.forEach(order => {
        itemCounts[order.item] = (itemCounts[order.item] || 0) + order.quantity;
    });
    
    const topItems = Object.entries(itemCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
    
    charts.topItems = new Chart(topItemsCtx, {
        type: 'bar',
        data: {
            labels: topItems.map(item => item[0]),
            datasets: [{
                label: 'Orders',
                data: topItems.map(item => item[1]),
                backgroundColor: '#667eea'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            }
        }
    });
}

// ========== Inventory Functions ==========
function renderInventory() {
    const inventoryHtml = inventory.map((item, index) => {
        let status = 'in-stock';
        let statusText = 'In Stock';
        
        if (item.quantity === 0) {
            status = 'out-of-stock';
            statusText = 'Out of Stock';
        } else if (item.quantity <= item.threshold) {
            status = 'low-stock';
            statusText = 'Low Stock';
        }
        
        return `
            <div class="inventory-item">
                <div class="inventory-header">
                    <h3 class="inventory-name">${item.name}</h3>
                    <span class="stock-indicator ${status}"></span>
                </div>
                <div class="inventory-quantity">${item.quantity}</div>
                <div class="inventory-status ${status}">${statusText}</div>
                <button class="update-stock-btn" onclick="updateStock(${index})">
                    <i class="fas fa-plus"></i> Update Stock
                </button>
            </div>
        `;
    }).join('');
    
    document.getElementById('inventoryGrid').innerHTML = inventoryHtml;
}

function updateStock(index) {
    const newQuantity = prompt(`Enter new quantity for ${inventory[index].name}:`, inventory[index].quantity);
    if (newQuantity !== null && !isNaN(newQuantity)) {
        inventory[index].quantity = parseInt(newQuantity);
        saveToLocalStorage();
        renderInventory();
        showToast(`${inventory[index].name} stock updated`);
    }
}

// ========== Notifications Functions ==========
function renderNotifications() {
    const notificationsHtml = notifications.map(notif => `
        <div class="notification-item">
            <p>${notif.message}</p>
            <small>${notif.time}</small>
        </div>
    `).join('');
    
    document.getElementById('notificationsList').innerHTML = notificationsHtml || '<p>No notifications yet</p>';
}

function sendNotification() {
    const text = document.getElementById('notificationText').value.trim();
    if (!text) {
        showToast('Please enter a notification message', 'error');
        return;
    }
    
    const notification = {
        message: text,
        time: new Date().toLocaleString()
    };
    
    notifications.unshift(notification);
    saveToLocalStorage();
    renderNotifications();
    
    document.getElementById('notificationText').value = '';
    showToast('Notification sent successfully');
    
    // Update badge
    updateNotificationBadge();
}

function updateNotificationBadge() {
    const badge = document.getElementById('notifBadge');
    badge.textContent = notifications.length;
}

// ========== Settings Functions ==========
function setupSettings() {
    // Theme toggle
    const themeButtons = document.querySelectorAll('.theme-btn');
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    themeButtons.forEach(btn => {
        if (btn.dataset.theme === savedTheme) {
            btn.classList.add('active');
        }
        
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem('theme', theme);
            
            themeButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            showToast(`${theme.charAt(0).toUpperCase() + theme.slice(1)} mode activated`);
        });
    });
    
    // Color picker
    const colorButtons = document.querySelectorAll('.color-btn');
    const savedColor = localStorage.getItem('accentColor') || 'blue';
    document.documentElement.setAttribute('data-accent', savedColor);
    
    colorButtons.forEach(btn => {
        if (btn.dataset.color === savedColor) {
            btn.classList.add('active');
        }
        
        btn.addEventListener('click', () => {
            const color = btn.dataset.color;
            document.documentElement.setAttribute('data-accent', color);
            localStorage.setItem('accentColor', color);
            
            colorButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            showToast(`Accent color changed to ${color}`);
        });
    });
    
    // Clear data button
    document.getElementById('clearDataBtn').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
            localStorage.clear();
            orders = generateDummyOrders();
            menuItems = generateDummyMenu();
            inventory = generateDummyInventory();
            notifications = [];
            saveToLocalStorage();
            showToast('All data has been reset');
            location.reload();
        }
    });
}

// ========== Toast Notification ==========
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.style.background = type === 'error' ? '#ef4444' : 'var(--surface-color)';
    toast.style.color = type === 'error' ? '#fff' : 'var(--text-primary)';
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ========== Mobile Menu Toggle ==========
function setupMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// ========== Event Listeners Setup ==========
function setupEventListeners() {
    // Orders page filters
    document.getElementById('orderSearch').addEventListener('input', renderOrders);
    document.getElementById('orderStatusFilter').addEventListener('change', renderOrders);
    
    // Menu page filters
    document.getElementById('menuSearch').addEventListener('input', renderMenu);
    document.getElementById('categoryFilter').addEventListener('change', renderMenu);
    
    // Menu modal
    document.getElementById('addMenuItemBtn').addEventListener('click', () => openMenuModal());
    document.getElementById('closeModal').addEventListener('click', closeMenuModal);
    document.getElementById('menuForm').addEventListener('submit', handleMenuFormSubmit);
    
    // Close modal when clicking outside
    document.getElementById('menuModal').addEventListener('click', (e) => {
        if (e.target.id === 'menuModal') {
            closeMenuModal();
        }
    });
    
    // Notifications
    document.getElementById('sendNotificationBtn').addEventListener('click', sendNotification);
}

// ========== Initialization ==========
window.addEventListener('DOMContentLoaded', () => {
    // Show loading screen
    const loadingScreen = document.getElementById('loadingScreen');
    
    setTimeout(() => {
        // Initialize data
        initializeData();
        saveToLocalStorage();
        
        // Setup all features
        setupNavigation();
        setupMobileMenu();
        setupEventListeners();
        setupSettings();
        
        // Initial render
        updateDashboard();
        renderOrders();
        renderMenu();
        renderInventory();
        renderNotifications();
        updateNotificationBadge();
        
        // Start live clock
        updateLiveClock();
        setInterval(updateLiveClock, 1000);
        
        // Hide loading screen
        loadingScreen.classList.add('hidden');
    }, 1500);
});

// Make functions globally accessible
window.updateOrderStatus = updateOrderStatus;
window.editMenuItem = editMenuItem;
window.deleteMenuItem = deleteMenuItem;
window.updateStock = updateStock;
