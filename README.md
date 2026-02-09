# Ohemaa Styles - Ghana E-Commerce Platform

A modern, mobile-first e-commerce platform designed specifically for Ghanaian small businesses. Built with vanilla JavaScript, Tailwind CSS, Node.js/Express backend, and SQLite database.

## 🎯 Features

### Frontend Features
- ✅ **Product Grid** - Responsive product display with scarcity badges
- ✅ **Shopping Cart** - Add/remove items with persistent storage (localStorage)
- ✅ **Wishlist System** - Save favorite products for later
- ✅ **Product Search** - Real-time search filtering
- ✅ **Checkout Form** - Collect customer details and shipping info
- ✅ **WhatsApp Integration** - One-click ordering via WhatsApp
- ✅ **Mobile Sticky Action Bar** - Quick access to call, chat, cart
- ✅ **Customer Reviews** - Star ratings and testimonials
- ✅ **Trust Signals** - Delivery info, payment methods, location
- ✅ **Animations** - Smooth scroll, fade-in effects, hover states
- ✅ **Responsive Design** - Mobile-first, works on all devices
- ✅ **Accessibility** - Semantic HTML, high contrast, keyboard navigation

### Backend Features
- ✅ **RESTful API** - Full CRUD operations for products, orders, reviews
- ✅ **SQLite Database** - Lightweight, serverless data persistence
- ✅ **Order Management** - Track customer orders
- ✅ **Review System** - Collect and store product reviews
- ✅ **Wishlist API** - Backend wishlist management (optional)
- ✅ **Error Handling** - Comprehensive error responses
- ✅ **Cors Support** - Cross-origin requests enabled

## 📁 Project Structure

```
ecommerce11/
├── index.html                 # Main HTML file
├── css/
│   └── styles.css           # All styles (external)
├── js/
│   ├── app.js               # Main application logic
│   └── api-client.js        # API communication
├── backend/
│   ├── server.js            # Express server
│   ├── package.json         # Node dependencies
│   ├── .env                 # Environment config
│   └── ohemaa.db            # SQLite database (auto-created)
└── README.md                # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- A modern web browser
- WhatsApp Business account (for order integration)

### Frontend Setup (Frontend Only)

1. **No installation needed!** The frontend works standalone:
```bash
# Just open index.html in your browser
# Or use a local server:
python -m http.server 8000
# Visit http://localhost:8000
```

### Full Stack Setup (With Backend)

1. **Install backend dependencies:**
```bash
cd backend
npm install
```

2. **Start the backend server:**
```bash
# Development mode (with auto-restart)
npm run dev

# Production mode
npm start
```

The server will run at `http://localhost:5000`

3. **Update API URL in frontend:**
Edit `js/app.js` and ensure:
```javascript
const API_BASE_URL = 'http://localhost:5000/api';
```

4. **Open frontend in browser:**
```bash
# In the root directory, serve with Python or any local server
python -m http.server 8000
# Visit http://localhost:8000
```

## 📱 Features in Detail

### Shopping Cart
- Add/remove products
- Persistent storage (localStorage)
- Cart count badge
- Total calculation
- One-click WhatsApp ordering

### Wishlist System
- Heart icon to save products
- Dedicated wishlist modal
- Quick order from wishlist
- Visual feedback (active state)

### Checkout Process
1. Select items or add to cart
2. Click "Complete Your Order"
3. Fill customer details
4. Select payment method
5. Send order via WhatsApp

### Payment Methods
- Mobile Money (MTN, Telecel, AT)
- Pay on Delivery (Accra only)
- Pre-filled WhatsApp message with order summary

### Search & Filter
- Real-time product search
- Filter by product name
- Instant UI updates

### Reviews (Optional Backend Feature)
- Star rating system
- Customer testimonials
- Product review submission
- Review display on product pages

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `GET /api/products/:id/reviews` - Get product reviews

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders

### Reviews
- `POST /api/reviews` - Submit product review
- `GET /api/products/:id/reviews` - Get reviews for product

### Wishlist (Optional)
- `GET /api/wishlist/:customerId` - Get customer's wishlist
- `POST /api/wishlist` - Add to wishlist
- `DELETE /api/wishlist/:id` - Remove from wishlist

### Health
- `GET /api/health` - Server status check

## 🎨 Customization

### Change Business Details
Edit `index.html`:
```html
<h1 class="navbar-logo">
    <i class="fas fa-bag-shopping"></i> Your Business Name
</h1>
```

### Update WhatsApp Number
Edit `js/app.js`:
```javascript
const WHATSAPP_PHONE = '233551234567'; // Change this
```

### Modify Products
Edit `js/app.js` - `PRODUCTS` array or use backend API

### Change Colors
Edit `css/styles.css` - CSS variables at the top:
```css
:root {
    --primary-green: #1a5d3a;
    --gold-accent: #d4af37;
    --light-bg: #f5f5f0;
}
```

### Add Social Links
Edit footer in `index.html`:
```html
<a href="your-instagram-link" target="_blank">
    <i class="fab fa-instagram"></i>
</a>
```

## 📊 Database Schema

### Products Table
```sql
CREATE TABLE products (
    id INTEGER PRIMARY KEY,
    name TEXT,
    price REAL,
    icon TEXT,
    scarcity TEXT,
    rating REAL,
    created_at DATETIME
)
```

### Orders Table
```sql
CREATE TABLE orders (
    id INTEGER PRIMARY KEY,
    customer_name TEXT,
    phone TEXT,
    region TEXT,
    city TEXT,
    address TEXT,
    payment_method TEXT,
    items TEXT (JSON),
    total REAL,
    status TEXT,
    created_at DATETIME
)
```

### Reviews Table
```sql
CREATE TABLE reviews (
    id INTEGER PRIMARY KEY,
    product_id INTEGER,
    rating INTEGER,
    comment TEXT,
    created_at DATETIME,
    FOREIGN KEY(product_id) REFERENCES products(id)
)
```

## 🔒 Security Notes

### Current Implementation
- Frontend input validation
- CORS enabled for localhost
- Data stored in localStorage (client-side)

### Production Recommendations
1. Add authentication/authorization
2. Validate all API inputs
3. Use HTTPS for all connections
4. Add rate limiting
5. Implement user sessions
6. Store sensitive data securely
7. Add payment gateway integration
8. Sanitize all user inputs
9. Use environment variables for secrets
10. Add database backups

## 📈 Performance Optimizations

### Frontend
- Lazy loading for images
- CSS animations (GPU-accelerated)
- Intersection Observer for scroll effects
- Local storage for state management
- Minimal JavaScript bundle

### Backend
- Efficient database queries
- Connection pooling
- Caching strategies
- Gzip compression
- Rate limiting (recommended)

### Browsers Supported
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🐛 Troubleshooting

### CORS Errors
**Problem:** Frontend can't reach backend
**Solution:** 
- Ensure backend is running on http://localhost:5000
- Check CORS is enabled in `server.js`
- Update API_BASE_URL in `js/app.js`

### Database Errors
**Problem:** SQLite database not found
**Solution:**
- Ensure backend folder exists
- Run `npm install` in backend folder
- Delete ohemaa.db and restart server

### WhatsApp Links Not Working
**Problem:** WhatsApp orders not opening
**Solution:**
- Verify WhatsApp phone number is correct
- Ensure WhatsApp Business account is set up
- Test on mobile device

## 📝 License

MIT License - Free for commercial and personal use

## 👥 Support

For issues or questions:
1. Check troubleshooting section
2. Review API documentation
3. Check browser console for errors
4. Verify all dependencies are installed

## 🌍 Deployment

### Frontend (Static Hosting)
- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront

### Backend (Node.js Hosting)
- Heroku
- Railway
- Render
- AWS EC2
- DigitalOcean

### Database
- Keep SQLite for simple deployments
- Migrate to PostgreSQL for production scale

## 📱 Mobile Optimization

- ✅ Responsive grid layouts
- ✅ Touch-friendly buttons (minimum 44x44px)
- ✅ Bottom sticky action bar
- ✅ Large tap targets
- ✅ High contrast text
- ✅ Optimized images
- ✅ Fast loading time

## 🎓 Learning Resources

- Express.js: https://expressjs.com
- SQLite: https://www.sqlite.org
- Tailwind CSS: https://tailwindcss.com
- WhatsApp API: https://developers.facebook.com/docs/whatsapp

---

**Created for Ghanaian small businesses** 🇬🇭

Made with ❤️ by Ohemaa Styles
