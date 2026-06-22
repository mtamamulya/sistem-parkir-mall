/**
 * Auth utility — tanpa dependency eksternal, pakai Node.js built-in crypto.
 * Password : PBKDF2-SHA512 (100k iterasi) + random salt
 * Token    : JWT manual (HS256 via HMAC-SHA256)
 */
const crypto = require('crypto');

const SECRET      = process.env.JWT_SECRET || 'PARKIR_MALL_SECRET_2026_xK9mP3qR';
const ITERATIONS  = 100000;
const KEYLEN      = 64;
const DIGEST      = 'sha512';
const EXPIRY_MS   = 24 * 60 * 60 * 1000; // 24 jam

// ── Helpers ──────────────────────────────────────────────────────────────────
function toBase64url(buf) {
  const b = Buffer.isBuffer(buf) ? buf : Buffer.from(buf);
  return b.toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

// ── Password ─────────────────────────────────────────────────────────────────
function hashPassword(password) {
  const salt = crypto.randomBytes(32).toString('hex');
  const hash = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST).toString('hex');
  return { hash, salt };
}

function verifyPassword(password, hash, salt) {
  const check = crypto.pbkdf2Sync(password, salt, ITERATIONS, KEYLEN, DIGEST).toString('hex');
  // Constant-time comparison to prevent timing attacks
  return crypto.timingSafeEqual(Buffer.from(check, 'hex'), Buffer.from(hash, 'hex'));
}

// ── Token (JWT-like HS256) ────────────────────────────────────────────────────
function createToken(payload) {
  const header  = toBase64url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const data    = toBase64url(JSON.stringify({ ...payload, exp: Date.now() + EXPIRY_MS, iat: Date.now() }));
  const sigBuf  = crypto.createHmac('sha256', SECRET).update(`${header}.${data}`).digest();
  const sig     = toBase64url(sigBuf);
  return `${header}.${data}.${sig}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') throw new Error('Token tidak ada');
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Format token tidak valid');

  const [header, payload, sig] = parts;
  const expectedSig = toBase64url(crypto.createHmac('sha256', SECRET).update(`${header}.${payload}`).digest());

  if (sig !== expectedSig) throw new Error('Signature token tidak valid');

  const decoded = JSON.parse(Buffer.from(payload, 'base64').toString('utf-8'));
  if (decoded.exp < Date.now()) throw new Error('Token kadaluarsa');

  return decoded;
}

module.exports = { hashPassword, verifyPassword, createToken, verifyToken };
