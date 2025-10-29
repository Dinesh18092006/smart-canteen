# 🍽️ Smart Canteen Admin Panel

A modern, responsive, and feature-rich **Smart Canteen Admin Panel** built with pure HTML, CSS, and JavaScript. This frontend-only application provides a complete dashboard for managing canteen operations including orders, menu items, inventory, analytics, and notifications.

## ✨ Features

### 📊 Dashboard Overview
- **Real-time Statistics**: Total orders, pending orders, completed orders, and today's revenue
- **Most Ordered Item**: Visual display of the most popular menu item
- **Recent Orders**: Quick view of the latest orders with status indicators
- **Animated Cards**: Smooth animations and hover effects

### 🛒 Orders Management
- **Five-Stage Status Flow**:
  - 🟣 Order Received
  - 🟠 Pending
  - 🟡 In Progress
  - 🟢 Ready
  - ⚪ Completed
- **Real-time Status Updates**: Update order status with instant UI refresh
- **Search & Filter**: Find orders by ID or item name, filter by status
- **Responsive Table**: Clean, organized order display

### 🍔 Menu Management
- **Full CRUD Operations**: Add, Edit, Delete menu items
- **Image Support**: Custom images for each menu item with fallback
- **Categories**: Breakfast, Lunch, Snacks, Beverages, Desserts
- **Availability Toggle**: Mark items as available or unavailable
- **Search & Filter**: Filter menu by category or search by name
- **Modal Forms**: Clean, user-friendly forms for item management
- **Validation**: Prevents duplicate items and empty fields

### 📈 Analytics & Insights
- **Daily Orders Chart**: Line chart showing order trends throughout the week
- **Sales by Category**: Pie chart displaying menu distribution
- **Top 5 Bestsellers**: Bar chart of most ordered items
- **Powered by Chart.js**: Beautiful, responsive charts

### 📦 Inventory Management
- **Stock Tracking**: Monitor ingredient quantities
- **Color-Coded Indicators**:
  - 🟢 In Stock
  - 🟡 Low Stock (at or below threshold)
  - 🔴 Out of Stock
- **Quick Updates**: Update stock quantities with one click
- **Threshold Alerts**: Automatic status based on stock levels

### 🔔 Notifications & Announcements
- **Broadcast Messages**: Send notifications to all users
- **Notification History**: View all sent notifications with timestamps
- **Badge Counter**: Visual notification count in sidebar
- **Persistent Storage**: Notifications saved in localStorage

### ⚙️ Settings
- **Theme Toggle**: Switch between Light and Dark modes with smooth animations
- **Accent Colors**: Choose from Blue, Green, Purple, or Orange themes
- **Data Management**: Reset all data to defaults
- **Persistent Preferences**: Settings saved in localStorage

## 🚀 Getting Started

### Prerequisites
- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or database required!

### Installation

1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. That's it! The application will load with dummy data

### File Structure
```
smart-canteen/admin/
├── index.html      # Main HTML structure
├── styles.css      # All styling and animations
├── script.js       # JavaScript logic and functionality
└── README.md       # This file
```

## 💡 Usage Guide

### Dashboard
- View key metrics and statistics at a glance
- Check the most ordered item
- Review recent orders

### Managing Orders
1. Navigate to **Orders** page
2. Use the search bar to find specific orders
3. Filter by status using the dropdown
4. Update order status using the dropdown in each row
5. Status changes are instant and persist in localStorage

### Managing Menu Items

#### Adding New Items
1. Click the **+ floating button** (bottom right)
2. Fill in the form:
   - Item Name (required)
   - Category (required)
   - Price (required)
   - Image URL (optional, defaults to placeholder)
   - Description (optional)
   - Availability checkbox
3. Click **Save Item**

#### Editing Items
1. Click the **Edit** button on any menu item
2. Modify the details in the modal form
3. Click **Save Item**

#### Deleting Items
1. Click the **Delete** button on any menu item
2. Confirm the deletion

### Viewing Analytics
1. Navigate to **Analytics** page
2. View three interactive charts:
   - Daily order trends
   - Category distribution
   - Top 5 bestselling items

### Managing Inventory
1. Navigate to **Inventory** page
2. View stock levels with color indicators
3. Click **Update Stock** on any item
4. Enter new quantity

### Sending Notifications
1. Navigate to **Notifications** page
2. Type your message in the text area
3. Click **Send Notification**
4. View sent notifications below

### Customizing Settings
1. Navigate to **Settings** page
2. Toggle between Light/Dark theme
3. Choose your preferred accent color
4. Clear all data if needed

## 🎨 Design Features

- **Modern UI**: Clean, professional design with gradients and shadows
- **Glassmorphism**: Subtle transparency effects
- **Smooth Animations**: Transitions, hover effects, and loading animations
- **Responsive Layout**: Works on desktop, tablet, and mobile devices
- **Color-Coded Status**: Visual indicators for order status and stock levels
- **Live Clock**: Real-time clock in the top navigation bar
- **Loading Screen**: Animated loading screen on startup

## 💾 Data Persistence

All data is stored in the browser's **localStorage**, including:
- Orders
- Menu items
- Inventory levels
- Notifications
- User settings (theme, accent color)

**Note**: Data persists across browser sessions but is specific to each browser. Clearing browser data or localStorage will reset the application.

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic structure
- **CSS3**: Modern styling with CSS Grid, Flexbox, custom properties, animations
- **Vanilla JavaScript (ES6)**: All functionality without frameworks
- **Chart.js**: Data visualization
- **Font Awesome**: Icons
- **localStorage API**: Data persistence

### Browser Compatibility
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Key JavaScript Features
- Modular functions for each feature
- Event delegation for dynamic content
- LocalStorage CRUD operations
- Real-time data filtering and searching
- Form validation
- Dynamic chart generation
- Toast notifications
- Responsive sidebar toggle

## 🐛 Troubleshooting

### Charts not displaying
- Ensure you have an internet connection (Chart.js is loaded via CDN)
- Check browser console for errors

### Data not persisting
- Check if localStorage is enabled in your browser
- Clear browser cache and try again

### Images not loading
- Check the image URLs
- The application uses placeholder images as fallback

## 📝 Features Checklist

- ✅ Dashboard with real-time stats
- ✅ Orders management with 5-stage status flow
- ✅ Menu CRUD operations with localStorage
- ✅ Analytics with Chart.js
- ✅ Inventory management with color-coded alerts
- ✅ Notifications system
- ✅ Settings (Dark/Light mode, theme colors)
- ✅ Responsive design
- ✅ Loading animation
- ✅ Live clock
- ✅ Search and filter functionality
- ✅ Form validation
- ✅ Toast notifications
- ✅ Modal dialogs
- ✅ LocalStorage persistence
- ✅ Zero console errors

## 🎯 Future Enhancements (Optional)

While this is a complete frontend solution, you could extend it with:
- Backend API integration
- Real-time updates using WebSocket
- Print order receipts
- Export data to CSV/PDF
- User authentication
- Multi-language support
- Advanced analytics with date ranges

## 📄 License

This project is open source and available for educational and commercial use.

## 👨‍💻 Author

Created with ❤️ for Smart Canteen Management

---

**Enjoy managing your canteen with style!** 🍽️✨
