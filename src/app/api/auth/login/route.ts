import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { User } from '@/lib/models/user.model.ts';
import { generateAccessToken, generateRefreshToken } from '@/lib/jwt.ts';
import { initDatabase } from '@/lib/sequelize.ts';

export async function POST(req: any) {
  try {
    await initDatabase();

    const { email, password } = await req.json();

    const user = await User.findOne({ where: { email } });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // const isMatch = await bcrypt.compare(password, user.password);

    // if (!isMatch) {
    //   return NextResponse.json(
    //     { error: 'Invalid credentials' },
    //     { status: 401 }
    //   );
    // }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    user.refreshToken = refreshToken;
    await user.save();

    return NextResponse.json({
      accessToken,
      refreshToken
    });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ err });
  }
}
