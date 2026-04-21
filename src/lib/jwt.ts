import jwt, { JwtPayload } from 'jsonwebtoken';

// 1. Strong typing for env variables
const ACCESS_SECRET = process.env.JWT_ACCESS_SECRET as string;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET as string;

// 2. Define user payload types
interface AccessTokenPayload {
  id: number;
  email: string;
}

interface RefreshTokenPayload {
  id: number;
}

// 3. Generate Access Token
export const generateAccessToken = (user: AccessTokenPayload): string => {
  return jwt.sign({ id: user.id, email: user.email }, ACCESS_SECRET, {
    expiresIn: '15m'
  });
};

// 4. Generate Refresh Token
export const generateRefreshToken = (user: RefreshTokenPayload): string => {
  return jwt.sign({ id: user.id }, REFRESH_SECRET, { expiresIn: '7d' });
};

// 5. Verify Access Token
export const verifyAccessToken = (token: string): AccessTokenPayload => {
  return jwt.verify(token, ACCESS_SECRET) as AccessTokenPayload;
};

// 6. Verify Refresh Token
export const verifyRefreshToken = (token: string): RefreshTokenPayload => {
  return jwt.verify(token, REFRESH_SECRET) as RefreshTokenPayload;
};
