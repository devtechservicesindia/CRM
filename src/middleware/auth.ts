import { verifyAccessToken } from '@/lib/jwt';
import { NextResponse } from 'next/server';
import { NextRequest } from 'next/server';

// 1. Define user payload (match your JWT)
interface AuthUser {
  id: number;
  email: string;
}

// 2. Extend NextRequest to include user
interface AuthenticatedRequest extends NextRequest {
  user?: AuthUser;
}

// 3. Define handler type
type Handler = (req: AuthenticatedRequest, ...args: any[]) => Promise<Response>;

// 4. Middleware wrapper
export const authMiddleware = (handler: Handler) => {
  return async (
    req: AuthenticatedRequest,
    ...args: any[]
  ): Promise<Response> => {
    try {
      const authHeader = req.headers.get('authorization');

      if (!authHeader) {
        return NextResponse.json({ error: 'No token' }, { status: 401 });
      }

      const token = authHeader.split(' ')[1];

      if (!token) {
        return NextResponse.json(
          { error: 'Invalid token format' },
          { status: 401 }
        );
      }

      const decoded = verifyAccessToken(token);

      req.user = decoded; // ✅ now TS understands this

      return handler(req, ...args);
    } catch (err) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
  };
};
