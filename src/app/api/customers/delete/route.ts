import { Customer } from '@/lib/models/customer.model';
import { initDatabase } from '@/lib/sequelize';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    await initDatabase();

    const { id } = await req.json();

    // Delete customer
    const delUser = await Customer.destroy({ where: { id: id } });

    return NextResponse.json(delUser, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
