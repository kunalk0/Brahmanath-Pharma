const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const siteData = require("./data/siteData");

const PORT = process.env.PORT || 3000;
const publicDir = path.join(__dirname, "public");
const ordersPath = path.join(__dirname, "data", "orders.json");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp"
};

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function readOrders() {
  try {
    const raw = fs.readFileSync(ordersPath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
}

function writeOrders(orders) {
  fs.writeFileSync(ordersPath, JSON.stringify(orders, null, 2));
}

function collectRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) {
        reject(new Error("Payload too large"));
        req.destroy();
      }
    });

    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function validateOrder(payload) {
  const items = Array.isArray(payload.items) ? payload.items.filter((item) => item && item.id && item.quantity) : [];
  const customer = payload.customer || {};
  const requiredFields = ["name", "phone", "email", "city", "intent"];
  const missing = requiredFields.filter((field) => !String(customer[field] || "").trim());

  if (!items.length) {
    return "At least one product is required.";
  }

  if (missing.length) {
    return `Missing customer fields: ${missing.join(", ")}`;
  }

  return null;
}

function serveFile(filePath, res) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (error, content) => {
    if (error) {
      sendJson(res, 404, { error: "File not found" });
      return;
    }

    res.writeHead(200, { "Content-Type": contentType });
    res.end(content);
  });
}

function handleApi(req, res, parsedUrl) {
  if (req.method === "GET" && parsedUrl.pathname === "/api/site-data") {
    sendJson(res, 200, siteData);
    return true;
  }

  if (req.method === "GET" && parsedUrl.pathname === "/api/orders") {
    sendJson(res, 200, readOrders());
    return true;
  }

  if (req.method === "POST" && parsedUrl.pathname === "/api/orders") {
    collectRequestBody(req)
      .then((body) => {
        const payload = JSON.parse(body || "{}");
        const validationError = validateOrder(payload);

        if (validationError) {
          sendJson(res, 400, { error: validationError });
          return;
        }

        const orders = readOrders();
        const newOrder = {
          id: `BRA-${Date.now()}`,
          createdAt: new Date().toISOString(),
          status: "new",
          customer: payload.customer,
          items: payload.items,
          summary: payload.summary || {}
        };

        orders.unshift(newOrder);
        writeOrders(orders);
        sendJson(res, 201, { ok: true, order: newOrder });
      })
      .catch((error) => {
        sendJson(res, 400, { error: error.message || "Invalid request" });
      });

    return true;
  }

  return false;
}

const server = http.createServer((req, res) => {
  const parsedUrl = new URL(req.url, `http://${req.headers.host}`);

  if (handleApi(req, res, parsedUrl)) {
    return;
  }

  let safePath = parsedUrl.pathname === "/" ? "/index.html" : parsedUrl.pathname;
  safePath = path.normalize(safePath).replace(/^(\.\.[\\/])+/, "");
  const filePath = path.join(publicDir, safePath);

  if (!filePath.startsWith(publicDir)) {
    sendJson(res, 403, { error: "Forbidden" });
    return;
  }

  fs.stat(filePath, (error, stats) => {
    if (!error && stats.isFile()) {
      serveFile(filePath, res);
      return;
    }

    serveFile(path.join(publicDir, "index.html"), res);
  });
});

server.listen(PORT, () => {
  console.log(`Brahmanath Pharma storefront running on http://localhost:${PORT}`);
});
