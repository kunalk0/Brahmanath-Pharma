const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");
const siteData = require("../data/siteData");

const dataDir = path.join(process.cwd(), "data");
const dbPath = path.join(dataDir, "store.db");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    price INTEGER NOT NULL,
    moq TEXT,
    pack TEXT,
    image TEXT,
    lead_time TEXT,
    short_description TEXT,
    description TEXT,
    benefits TEXT,
    tags TEXT,
    featured INTEGER DEFAULT 0,
    active INTEGER DEFAULT 1,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    created_at TEXT NOT NULL,
    status TEXT NOT NULL,
    customer_name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    city TEXT NOT NULL,
    intent TEXT NOT NULL,
    notes TEXT,
    items TEXT NOT NULL,
    total INTEGER NOT NULL,
    payment_method TEXT NOT NULL,
    razorpay_order_id TEXT,
    razorpay_payment_id TEXT
  );
`);

const insertProduct = db.prepare(`
  INSERT OR IGNORE INTO products (
    id, name, category, price, moq, pack, image, lead_time, short_description,
    description, benefits, tags, featured, active, updated_at
  ) VALUES (
    @id, @name, @category, @price, @moq, @pack, @image, @lead_time, @short_description,
    @description, @benefits, @tags, @featured, @active, @updated_at
  )
`);

for (const product of siteData.products) {
  insertProduct.run({
    id: product.id,
    name: product.name,
    category: product.category,
    price: product.price,
    moq: product.moq,
    pack: product.pack,
    image: product.image,
    lead_time: product.leadTime,
    short_description: product.shortDescription,
    description: product.description,
    benefits: JSON.stringify(product.benefits || []),
    tags: JSON.stringify(product.tags || []),
    featured: product.featured ? 1 : 0,
    active: 1,
    updated_at: new Date().toISOString()
  });
}

function mapProduct(row) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    price: row.price,
    moq: row.moq,
    pack: row.pack,
    image: row.image,
    leadTime: row.lead_time,
    shortDescription: row.short_description,
    description: row.description,
    benefits: JSON.parse(row.benefits || "[]"),
    tags: JSON.parse(row.tags || "[]"),
    featured: Boolean(row.featured),
    active: Boolean(row.active)
  };
}

function mapOrder(row) {
  return {
    id: row.id,
    createdAt: row.created_at,
    status: row.status,
    customer: {
      name: row.customer_name,
      phone: row.phone,
      email: row.email,
      city: row.city,
      intent: row.intent,
      notes: row.notes || ""
    },
    items: JSON.parse(row.items || "[]"),
    total: row.total,
    paymentMethod: row.payment_method,
    razorpayOrderId: row.razorpay_order_id,
    razorpayPaymentId: row.razorpay_payment_id
  };
}

function getProducts() {
  return db.prepare("SELECT * FROM products WHERE active = 1 ORDER BY category, name").all().map(mapProduct);
}

function getAllProducts() {
  return db.prepare("SELECT * FROM products ORDER BY category, name").all().map(mapProduct);
}

function updateProduct(payload) {
  db.prepare(`
    UPDATE products
    SET price = @price, moq = @moq, pack = @pack, active = @active, updated_at = @updated_at
    WHERE id = @id
  `).run({
    id: payload.id,
    price: payload.price,
    moq: payload.moq,
    pack: payload.pack,
    active: payload.active ? 1 : 0,
    updated_at: new Date().toISOString()
  });

  return db.prepare("SELECT * FROM products WHERE id = ?").get(payload.id);
}

function createOrder(payload) {
  const id = payload.id || `BRA-${Date.now()}`;

  db.prepare(`
    INSERT INTO orders (
      id, created_at, status, customer_name, phone, email, city, intent, notes,
      items, total, payment_method, razorpay_order_id, razorpay_payment_id
    ) VALUES (
      @id, @created_at, @status, @customer_name, @phone, @email, @city, @intent, @notes,
      @items, @total, @payment_method, @razorpay_order_id, @razorpay_payment_id
    )
  `).run({
    id,
    created_at: new Date().toISOString(),
    status: payload.status || "new",
    customer_name: payload.customer.name,
    phone: payload.customer.phone,
    email: payload.customer.email,
    city: payload.customer.city,
    intent: payload.customer.intent,
    notes: payload.customer.notes || "",
    items: JSON.stringify(payload.items || []),
    total: payload.total,
    payment_method: payload.paymentMethod,
    razorpay_order_id: payload.razorpayOrderId || "",
    razorpay_payment_id: payload.razorpayPaymentId || ""
  });

  return getOrderById(id);
}

function getOrders() {
  return db.prepare("SELECT * FROM orders ORDER BY created_at DESC").all().map(mapOrder);
}

function getOrderById(id) {
  const row = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
  return row ? mapOrder(row) : null;
}

module.exports = {
  db,
  siteContent: siteData,
  getProducts,
  getAllProducts,
  updateProduct,
  createOrder,
  getOrders,
  getOrderById
};
