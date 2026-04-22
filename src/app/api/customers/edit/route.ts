import { Customer } from '@/lib/models/customer.model';
import { initDatabase } from '@/lib/sequelize';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    await initDatabase();

    const { id, name, email, phone, address, totalSpent, lastVisit } =
      await req.json();

    // Validate phone
    if (!phone || phone.length !== 10) {
      return NextResponse.json(
        { message: 'Please Provide Valid Mobile Number' },
        { status: 400 }
      );
    }

    // Update customer
    const updateCustomer = await Customer.update(
      {
        name,
        email,
        phone,
        address,
        totalSpent,
        lastVisit
      },
      { where: { id: id } }
    );

    return NextResponse.json(updateCustomer, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
