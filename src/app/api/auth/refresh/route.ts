import { NextResponse } from 'next/server';
import { verifyRefreshToken, generateAccessToken } from '@/lib/jwt.ts';
import { User } from '@/lib/models/user.model.ts';
import { initDatabase } from '@/lib/sequelize.ts';

export async function POST(req: any) {
  await initDatabase();

  const { refreshToken } = await req.json();

  if (!refreshToken) {
    return NextResponse.json({ error: 'No token' }, { status: 401 });
  }

  try {
    const decoded = verifyRefreshToken(refreshToken);

    const user = await User.findByPk(decoded.id);

    if (!user || user.refreshToken !== refreshToken) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 403 });
    }

    const newAccessToken = generateAccessToken(user);

    return NextResponse.json({ accessToken: newAccessToken });
  } catch (err) {
    return NextResponse.json({ error: 'Token expired' }, { status: 403 });
  }
}
