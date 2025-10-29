# 🍽️ Smart Canteen User Panel

A modern, fully responsive web application for ordering food from a smart canteen system. Built with pure HTML, CSS, and JavaScript - no backend required!

## ✨ Features

### 🍔 Menu/Home Page
- Browse all available food items with beautiful cards
- Category filters (All, Meals, Snacks, Drinks, Desserts)
- Real-time search functionality
- Today's Special banner with animations
- Add items to cart with one click
- Rating and price display for each item

### 🛒 Shopping Cart
- View all items in cart with quantity controls
- Increase/decrease quantity or remove items
- Live price calculation (subtotal + 5% tax)
- Clear cart option
- Place order with confirmation

### 📦 Order Management
- View all current and past orders
- Real-time order status tracking:
  - 🟣 Order Received
  - 🟠 Pending
  - 🟡 In Progress
  - 🟢 Ready for Pickup
  - ⚪ Completed
- Track order progress with visual timeline
- Automatic status updates with notifications

### 🔔 Notifications
- Important announcements and updates
- Mark notifications as read/unread
- Unread notification counter

### 👤 Profile & Settings
- User information display
- Order statistics:
  - Total orders placed
  - Total money spent
  - Favorite food item
- Theme customization:
  - Light/Dark mode toggle
  - 5 accent color options
- Settings persist across sessions

## 🎨 Design Features

- **Modern UI**: Clean, colorful design with smooth animations
- **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- **Dark Mode**: Beautiful dark theme with smooth transitions
- **Glassmorphism**: Subtle glass effects and gradients
- **Toast Notifications**: Real-time feedback for user actions
- **Modal Dialogs**: Order confirmation and tracking modals
- **Floating Cart Button**: Quick access to cart from any page
- **Keyboard Shortcuts**: Ctrl+K for search, Escape to close modals

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation required!

### Running the Application

1. Simply open `index.html` in your web browser
2. That's it! The app runs completely in the browser

**OR**

Double-click on `index.html` file to launch it directly.

## 📂 Project Structure

```
smart-canteen/user/
│
├── index.html          # Main HTML structure
├── base.css           # Base styles, variables, and layout
├── components.css     # Component-specific styles
├── theme.css          # Theme variations and utilities
├── script.js          # All JavaScript functionality
└── README.md          # This file
```

## 🛠️ Technology Stack

| Component | Technology |
|-----------|-----------|
| Structure | HTML5 |
| Styling | CSS3 (Flexbox, Grid, Animations) |
| Logic | Vanilla JavaScript (ES6+) |
| Storage | localStorage API |
| Icons | Unicode Emojis |

## 💾 Data Persistence

All data is stored locally in the browser using localStorage:
- **Cart items**: Persist across page reloads
- **Order history**: Saved permanently until manually cleared
- **Theme preferences**: Dark mode and accent color choices
- **Notifications**: Read/unread status

## 🎯 Key Functionalities

### Cart System
- Add items with automatic quantity tracking
- Update quantities with +/- buttons
- Remove individual items or clear entire cart
- Real-time total calculation with tax

### Order Tracking
- Automatic order status simulation
- Status updates every few seconds
- Visual timeline showing order progress
- Toast notifications for status changes

### Theme System
- Light/Dark mode toggle
- 5 pre-defined accent colors
- Smooth transitions between themes
- Preferences saved in localStorage

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px

## 🎨 Color Schemes

Default accent colors available:
- 🔴 Coral Red (#FF6B6B) - Default
- 🔵 Turquoise (#4ECDC4)
- 🟢 Mint Green (#95E1D3)
- 🔴 Light Coral (#F38181)
- 🟣 Purple (#AA96DA)

## ⌨️ Keyboard Shortcuts

- `Ctrl/Cmd + K`: Focus search bar
- `Escape`: Close any open modal

## 🧪 Testing Checklist

- [x] Menu items display correctly
- [x] Search and filter work properly
- [x] Add to cart functionality
- [x] Cart updates reflect immediately
- [x] Order placement creates new order
- [x] Order status updates automatically
- [x] Notifications display and mark as read
- [x] Profile statistics calculate correctly
- [x] Theme toggle persists on reload
- [x] Color picker changes accent color
- [x] Responsive on mobile devices
- [x] No console errors

## 🔒 Browser Compatibility

- ✅ Chrome/Edge (Latest)
- ✅ Firefox (Latest)
- ✅ Safari (Latest)
- ✅ Opera (Latest)

## 📊 Dummy Data

The app includes:
- **12 food items** across 4 categories
- **5 sample notifications**
- **Order simulation** with automatic status updates

## 🚀 Future Enhancements

Potential features to add:
- Payment gateway integration
- Real-time order sync with backend
- Push notifications
- Order history export
- Favorite items feature
- Dietary preference filters
- Rating and review system
- Live chat support

## 📝 Notes

- All data is stored locally and will be cleared if you clear browser data
- Order status simulation runs for demonstration purposes
- No actual payment processing is implemented
- This is a frontend-only application

## 👨‍💻 Development

Built with ❤️ using pure web technologies - no frameworks, no dependencies, just vanilla HTML, CSS, and JavaScript!

## 📄 License

This project is open source and available for educational purposes.

---

**Enjoy your Smart Canteen experience! 🎉**
