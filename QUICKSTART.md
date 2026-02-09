# 🚀 Quick Start Guide - Ohemaa Styles

## Option 1: Frontend Only (Fastest)

### Step 1: Open in Browser
Simply open `index.html` in your web browser. That's it!

The site works completely without any backend setup:
- ✅ Products display
- ✅ Shopping cart works (saves to browser)
- ✅ Wishlist works (saves to browser)
- ✅ Checkout form works
- ✅ WhatsApp ordering works

**No installation needed!**

---

## Option 2: Full Stack (With Backend API)

### Step 1: Install Node.js
Download from https://nodejs.org (v14 or higher)

### Step 2: Install Dependencies
```bash
cd backend
npm install
```

### Step 3: Start Backend Server
```bash
npm start
```

You should see:
```
Server running at http://localhost:5000
API available at http://localhost:5000/api
```

### Step 4: Open Frontend (in new terminal)
```bash
# From project root directory
python -m http.server 8000
```

Then open: http://localhost:8000

---

## 📝 Basic Customization

### 1. Change Your Business Name
**File:** `index.html`
```html
Find: <h1 class="navbar-logo">
            <i class="fas fa-bag-shopping"></i> Ohemaa Styles
        </h1>

Change to: <h1 class="navbar-logo">
            <i class="fas fa-bag-shopping"></i> Your Business Name
           </h1>
```

### 2. Set Your WhatsApp Number
**File:** `js/app.js`
```javascript
Find: const WHATSAPP_PHONE = '233551234567';

Change to: const WHATSAPP_PHONE = '233XXXXXXXXX';  // Your number
```

### 3. Update Business Contact Info
**File:** `index.html`
```html
Find the footer section and update:
- Phone numbers
- Email address
- Physical location
- Social media links
```

### 4. Change Colors (Brand)
**File:** `css/styles.css`
```css
Find: :root {
    --primary-green: #1a5d3a;      /* Main brand color */
    --gold-accent: #d4af37;        /* Accent color */
    --light-bg: #f5f5f0;           /* Background */
}
```

### 5. Add/Modify Products
**File:** `js/app.js`
```javascript
Find: const PRODUCTS = [ ... ]

Edit product names, prices, icons:
{ id: 1, name: 'Your Product', price: 100, icon: 'fa-icon', scarcity: 'Only X left', rating: 4.8 }
```

---

## 🧪 Testing Features

### Test Shopping Cart
1. Click "Add to Cart" on any product
2. Check cart count badge (top right)
3. Click cart icon in sticky bar (mobile) or checkout button

### Test WhatsApp Ordering
1. Add items to cart
2. Fill checkout form
3. Click "Send Order to WhatsApp"
4. Message appears in WhatsApp

### Test Search
1. Type in search bar
2. Products filter in real-time

### Test Wishlist
1. Click heart icon on product
2. Heart fills up
3. Click heart icon in navbar
4. See wishlist modal

### Test Mobile View
1. Open in browser
2. Press F12 (DevTools)
3. Click mobile device icon
4. See mobile-optimized layout
5. Bottom sticky action bar appears

---

## 🔧 API Testing (Backend Only)

### Test Backend Connection
```bash
curl http://localhost:5000/api/health
```

### Get All Products
```bash
curl http://localhost:5000/api/products
```

### Create Order
```bash
curl -X POST http://localhost:5000/api/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customer_name": "John Doe",
    "phone": "+233551234567",
    "region": "Greater Accra",
    "city": "Accra",
    "address": "Opposite Shell Station",
    "payment_method": "mobile-money",
    "items": [{"name": "Product", "price": 100}],
    "total": 100
  }'
```

---

## 📸 Screenshots & Testing Checklist

### Desktop View Should Have:
- [ ] Navigation bar with links
- [ ] Hero section with image
- [ ] Products grid (3 columns)
- [ ] Trust badges section
- [ ] Testimonials
- [ ] Photo gallery
- [ ] Process steps
- [ ] Footer

### Mobile View Should Have:
- [ ] Hamburger menu
- [ ] Search bar
- [ ] Products grid (1 column)
- [ ] Sticky action bar at bottom
- [ ] Responsive layout
- [ ] Mobile-friendly buttons

### Functionality Checklist:
- [ ] Products add to cart
- [ ] Search filters products
- [ ] Wishlist saves items
- [ ] Checkout form works
- [ ] WhatsApp links open
- [ ] Mobile menu opens/closes
- [ ] All links work
- [ ] Images load
- [ ] Smooth scrolling works

---

## 🚨 Common Issues & Fixes

### Issue 1: WhatsApp Links Don't Work
**Cause:** WhatsApp not installed or wrong URL format
**Fix:** 
1. Make sure WhatsApp is installed
2. Update phone number in `js/app.js`
3. Test on mobile phone

### Issue 2: Backend Won't Start
**Cause:** Node.js not installed or port already in use
**Fix:**
```bash
# Install Node.js from nodejs.org
# Then try different port:
PORT=5001 npm start
```

### Issue 3: Styles Look Wrong
**Cause:** CSS file not loading
**Fix:**
1. Check if `css/styles.css` exists
2. Clear browser cache (Ctrl+Shift+Del)
3. Restart server

### Issue 4: Cart Doesn't Save
**Cause:** LocalStorage disabled
**Fix:**
1. Enable JavaScript
2. Allow cookies/storage in browser
3. Clear history and try again

---

## 📱 Mobile Testing Checklist

### Before Deployment:
1. Test on iPhone (Safari)
2. Test on Android (Chrome)
3. Test on tablet (iPad, Galaxy Tab)
4. Test WhatsApp on mobile
5. Test all forms are fillable
6. Test buttons are clickable
7. Test images load quickly
8. Test offline mode (PWA ready)

---

## 💾 Database Testing (Backend)

### View Database
```bash
# Using SQLite command line (install from sqlite.org)
sqlite3 backend/ohemaa.db

# Common commands:
.tables                          # Show all tables
SELECT * FROM products;          # Show products
SELECT * FROM orders;            # Show orders
SELECT * FROM reviews;           # Show reviews
.exit                           # Exit
```

---

## 🎯 Next Steps After Setup

1. **Customize colors** - Match your brand
2. **Update products** - Add your actual items
3. **Set payment info** - Mobile Money, PayOnDelivery
4. **Add photos** - Replace placeholders
5. **Test thoroughly** - On mobile and desktop
6. **Share links** - Start marketing!
7. **Monitor orders** - Check backend database
8. **Gather feedback** - Improve based on customers

---

## 📚 Additional Resources

- **Express.js Docs:** https://expressjs.com
- **SQLite Tutorial:** https://www.sqlite.org/lang.html
- **Tailwind CSS:** https://tailwindcss.com
- **Font Awesome Icons:** https://fontawesome.com/icons
- **WhatsApp Business API:** https://www.whatsapp.com/business/

---

## ❓ Still Need Help?

1. Check README.md for detailed documentation
2. Review code comments in files
3. Check browser developer console (F12)
4. Verify all files are in correct directories
5. Try restarting server/browser

---

**Happy selling! 🎉**

For support: Contact your developer or refer to README.md
