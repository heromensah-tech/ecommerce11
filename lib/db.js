import path from "path";
import sqlite3 from "sqlite3";

const dbPath = path.join(process.cwd(), "backend", "ohemaa.db");
let db;
let initPromise;

function getDb() {
  if (!db) {
    db = new sqlite3.Database(dbPath);
  }
  return db;
}

export function run(dbInstance, sql, params = []) {
  return new Promise((resolve, reject) => {
    dbInstance.run(sql, params, function(err) {
      if (err) {
        reject(err);
      } else {
        resolve(this);
      }
    });
  });
}

export function get(dbInstance, sql, params = []) {
  return new Promise((resolve, reject) => {
    dbInstance.get(sql, params, (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
}

export function all(dbInstance, sql, params = []) {
  return new Promise((resolve, reject) => {
    dbInstance.all(sql, params, (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

async function initializeDatabase(dbInstance) {
  await run(
    dbInstance,
    "CREATE TABLE IF NOT EXISTS products (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, price REAL NOT NULL, icon TEXT NOT NULL, scarcity TEXT, rating REAL DEFAULT 4.5, created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
  );
  await run(
    dbInstance,
    "CREATE TABLE IF NOT EXISTS orders (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_name TEXT NOT NULL, phone TEXT NOT NULL, region TEXT NOT NULL, city TEXT NOT NULL, address TEXT NOT NULL, payment_method TEXT NOT NULL, items TEXT NOT NULL, total REAL NOT NULL, status TEXT DEFAULT 'pending', created_at DATETIME DEFAULT CURRENT_TIMESTAMP)"
  );
  await run(
    dbInstance,
    "CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, product_id INTEGER NOT NULL, rating INTEGER NOT NULL, comment TEXT, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(product_id) REFERENCES products(id))"
  );
  await run(
    dbInstance,
    "CREATE TABLE IF NOT EXISTS wishlist (id INTEGER PRIMARY KEY AUTOINCREMENT, customer_id TEXT NOT NULL, product_id INTEGER NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(product_id) REFERENCES products(id))"
  );

  const row = await get(dbInstance, "SELECT COUNT(*) as count FROM products");
  if (row?.count === 0) {
    const products = [
      { name: "Premium Leather Sneakers", price: 185, icon: "shoe", scarcity: "Only 3 left", rating: 4.8 },
      { name: "Ankara Fabric Dress", price: 120, icon: "shirt", scarcity: "Fast-selling", rating: 4.9 },
      { name: "Gold-Plated Bracelet Set", price: 95, icon: "gem", scarcity: "Only 5 left", rating: 4.7 },
      { name: "Designer Handbag", price: 250, icon: "bag", scarcity: "Only 7 left", rating: 4.6 },
      { name: "Stainless Steel Watch", price: 160, icon: "watch", scarcity: "Fast-selling", rating: 4.8 },
      { name: "Natural Skincare Kit", price: 140, icon: "sparkles", scarcity: "Only 2 left", rating: 5.0 }
    ];

    for (const product of products) {
      await run(
        dbInstance,
        "INSERT INTO products (name, price, icon, scarcity, rating) VALUES (?, ?, ?, ?, ?)",
        [product.name, product.price, product.icon, product.scarcity, product.rating]
      );
    }
  }
}

export async function ensureDb() {
  const dbInstance = getDb();
  if (!initPromise) {
    initPromise = initializeDatabase(dbInstance);
  }
  await initPromise;
  return dbInstance;
}
