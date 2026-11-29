import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';

const SECRET_STRING =
  process.env.JWT_SECRET || 'chigilar_production_jwt_secret_key_2026_pes1ug24cs302';

export const JWT_SECRET = new TextEncoder().encode(SECRET_STRING);

export async function signToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('8h')
    .sign(JWT_SECRET);
}

export async function verifyToken(token) {
  const { payload } = await jwtVerify(token, JWT_SECRET);
  return payload;
}

export async function hashPassword(plainPassword) {
  return await bcrypt.hash(String(plainPassword), 10);
}

export async function verifyPassword(plainPassword, hash) {
  if (!hash) return false;
  return await bcrypt.compare(String(plainPassword), String(hash));
}