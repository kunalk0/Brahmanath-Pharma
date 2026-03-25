const crypto = require("crypto");

const COOKIE_NAME = "brahmanath_admin";

function getSecret() {
  return process.env.ADMIN_SESSION_SECRET || "brahmanath-local-session-secret";
}

function sign(value) {
  return crypto.createHmac("sha256", getSecret()).update(value).digest("hex");
}

function createSessionToken(email) {
  const payload = Buffer.from(
    JSON.stringify({
      email,
      exp: Date.now() + 1000 * 60 * 60 * 24 * 7
    })
  ).toString("base64url");

  return `${payload}.${sign(payload)}`;
}

function verifySessionToken(token) {
  if (!token || !token.includes(".")) {
    return null;
  }

  const [payload, signature] = token.split(".");

  if (sign(payload) !== signature) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));

    if (!parsed.exp || parsed.exp < Date.now()) {
      return null;
    }

    return parsed;
  } catch (error) {
    return null;
  }
}

function getAdminCredentials() {
  return {
    email: process.env.ADMIN_EMAIL || "admin@brahmanathpharma.com",
    password: process.env.ADMIN_PASSWORD || "ChangeMe123!"
  };
}

module.exports = {
  COOKIE_NAME,
  createSessionToken,
  verifySessionToken,
  getAdminCredentials
};
