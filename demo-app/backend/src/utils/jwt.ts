export interface TokenPayload {
  userId: string;
  email: string;
}

const SECRET_KEY = process.env.JWT_SECRET || 'demo-secret-key-change-in-production';

export const generateToken = (payload: TokenPayload): string => {
  // In a real app, use a proper JWT library like jsonwebtoken
  // This is a simplified version for demo purposes
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64');
  const body = Buffer.from(JSON.stringify(payload)).toString('base64');
  const signature = Buffer.from(`${header}.${body}.${SECRET_KEY}`).toString('base64');

  return `${header}.${body}.${signature}`;
};

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) {
      return null;
    }

    const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString());
    return payload as TokenPayload;
  } catch {
    return null;
  }
};
