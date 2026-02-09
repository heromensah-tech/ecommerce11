const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files from frontend
app.use(express.static(path.join(__dirname, '..')));

// Initialize SQLite Database
const db = new sqlite3.Database(path.join(__dirname, 'ohemaa.db'), (err) => {
    if (err) {
        console.error('Database error:', err);
    } else {
        console.log('Connected to SQLite database');
        initializeDatabase();
    }
});

// Initialize database tables
function initializeDatabase() {
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            price REAL NOT NULL,
            icon TEXT NOT NULL,
            scarcity TEXT,
            rating REAL DEFAULT 4.5,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS orders (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_name TEXT NOT NULL,
            phone TEXT NOT NULL,
            region TEXT NOT NULL,
            city TEXT NOT NULL,
            address TEXT NOT NULL,
            payment_method TEXT NOT NULL,
            items TEXT NOT NULL,
            total REAL NOT NULL,
            status TEXT DEFAULT 'pending',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            product_id INTEGER NOT NULL,
            rating INTEGER NOT NULL,
            comment TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(product_id) REFERENCES products(id)
        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS wishlist (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            customer_id TEXT NOT NULL,
            product_id INTEGER NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(product_id) REFERENCES products(id)
        )
    `);

    // Seed initial products
    seedProducts();
}

// Seed products
function seedProducts() {
    const products = [
        { name: 'Premium Leather Sneakers', price: 185, icon: 'fa-shoe-prints', scarcity: 'Only 3 left', rating: 4.8 },
        { name: 'Ankara Fabric Dress', price: 120, icon: 'fa-shirt', scarcity: 'Fast-selling', rating: 4.9 },
        { name: 'Gold-Plated Bracelet Set', price: 95, icon: 'fa-ring', scarcity: 'Only 5 left', rating: 4.7 },
        { name: 'Designer Handbag', price: 250, icon: 'fa-bag-shopping', scarcity: 'Only 7 left', rating: 4.6 },
        { name: 'Stainless Steel Watch', price: 160, icon: 'fa-watch', scarcity: 'Fast-selling', rating: 4.8 },
        { name: 'Natural Skincare Kit', price: 140, icon: 'fa-sun-plant-wilt', scarcity: 'Only 2 left', rating: 5.0 }
    ];

    db.all('SELECT COUNT(*) as count FROM products', (err, rows) => {
        if (rows[0].count === 0) {
            products.forEach(product => {
                db.run(
                    'INSERT INTO products (name, price, icon, scarcity, rating) VALUES (?, ?, ?, ?, ?)',
                    [product.name, product.price, product.icon, product.scarcity, product.rating]
                );
            });
            console.log('Products seeded');
        }
    });
}

// ===== API ROUTES =====

// Get all products
app.get('/api/products', (req, res) => {
    db.all('SELECT * FROM products', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// Get single product
app.get('/api/products/:id', (req, res) => {
    const { id } = req.params;
    db.get('SELECT * FROM products WHERE id = ?', [id], (err, row) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else if (row) {
            res.json(row);
        } else {
            res.status(404).json({ error: 'Product not found' });
        }
    });
});

// Get reviews for product
app.get('/api/products/:id/reviews', (req, res) => {
    const { id } = req.params;
    db.all('SELECT * FROM reviews WHERE product_id = ? ORDER BY created_at DESC', [id], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows || []);
        }
    });
});

// Post order
app.post('/api/orders', (req, res) => {
    const { customer_name, phone, region, city, address, payment_method, items, total } = req.body;

    db.run(
        'INSERT INTO orders (customer_name, phone, region, city, address, payment_method, items, total) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [customer_name, phone, region, city, address, payment_method, JSON.stringify(items), total],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, status: 'Order created successfully' });
            }
        }
    );
});

// Get orders
app.get('/api/orders', (req, res) => {
    db.all('SELECT * FROM orders ORDER BY created_at DESC LIMIT 50', (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json(rows);
        }
    });
});

// Post review
app.post('/api/reviews', (req, res) => {
    const { product_id, rating, comment } = req.body;

    if (!product_id || !rating) {
        res.status(400).json({ error: 'Product ID and rating are required' });
        return;
    }

    db.run(
        'INSERT INTO reviews (product_id, rating, comment) VALUES (?, ?, ?)',
        [product_id, rating, comment],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, status: 'Review created successfully' });
            }
        }
    );
});

// Get wishlist
app.get('/api/wishlist/:customerId', (req, res) => {
    const { customerId } = req.params;
    db.all(
        'SELECT p.* FROM wishlist w JOIN products p ON w.product_id = p.id WHERE w.customer_id = ?',
        [customerId],
        (err, rows) => {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json(rows || []);
            }
        }
    );
});

// Add to wishlist
app.post('/api/wishlist', (req, res) => {
    const { customer_id, product_id } = req.body;

    if (!customer_id || !product_id) {
        res.status(400).json({ error: 'Customer ID and product ID are required' });
        return;
    }

    db.run(
        'INSERT INTO wishlist (customer_id, product_id) VALUES (?, ?)',
        [customer_id, product_id],
        function(err) {
            if (err) {
                res.status(500).json({ error: err.message });
            } else {
                res.json({ id: this.lastID, status: 'Added to wishlist' });
            }
        }
    );
});

// Remove from wishlist
app.delete('/api/wishlist/:id', (req, res) => {
    const { id } = req.params;
    db.run('DELETE FROM wishlist WHERE id = ?', [id], function(err) {
        if (err) {
            res.status(500).json({ error: err.message });
        } else {
            res.json({ status: 'Removed from wishlist' });
        }
    });
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'Server is running', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log(`API available at http://localhost:${PORT}/api`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
    db.close();
    console.log('Database connection closed');
    process.exit(0);
});
