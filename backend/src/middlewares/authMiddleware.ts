import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

export interface AuthRequest extends Request {
  teacher?: {
    id: string;
    email: string;
    name: string;
  };
}

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === 'production' || process.env.VERCEL) {
      throw new Error('JWT_SECRET environment variable wajib diatur di lingkungan produksi.');
    }
    return 'ecoplay-dev-secret-key';
  }
  return secret;
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ success: false, message: 'Akses ditolak: Token autentikasi tidak ditemukan.' });
    return;
  }

  const token = authHeader.split(' ')[1];
  const secret = getJwtSecret();

  try {
    const decoded = jwt.verify(token, secret) as { id: string; email: string; name: string };
    req.teacher = decoded;
    next();
  } catch (error) {
    res.status(403).json({ success: false, message: 'Akses ditolak: Token tidak valid atau telah kedaluwarsa.' });
  }
}

const authRateLimits = new Map<string, { count: number; resetAt: number }>();

export function authRateLimiter(req: Request, res: Response, next: NextFunction): void {
  const ip = req.ip || (req.headers['x-forwarded-for'] as string) || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxRequests = 20;

  const entry = authRateLimits.get(ip);
  if (!entry || now > entry.resetAt) {
    if (authRateLimits.size > 1000) authRateLimits.clear();
    authRateLimits.set(ip, { count: 1, resetAt: now + windowMs });
    next();
    return;
  }

  if (entry.count >= maxRequests) {
    res.status(429).json({ success: false, message: 'Terlalu banyak percobaan autentikasi. Silakan coba lagi nanti.' });
    return;
  }

  entry.count++;
  next();
}
