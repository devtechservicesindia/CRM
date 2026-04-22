import { Customer } from '@/lib/models/customer.model';
import { initDatabase } from '@/lib/sequelize';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    await initDatabase();

    const { name, email, phone, address } = await req.json();

    // Validate phone
    if (!phone || phone.length !== 10) {
      return NextResponse.json(
        { message: 'Please Provide Valid Mobile Number' },
        { status: 400 }
      );
    }

    // Check email
    const customerCheckEmail = await Customer.findOne({
      where: { email }
    });

    if (customerCheckEmail) {
      return NextResponse.json(
        { message: 'Customer With Same Email Exists' },
        { status: 400 }
      );
    }

    // Check phone
    const customerCheckNumber = await Customer.findOne({
      where: { phone }
    });

    if (customerCheckNumber) {
      return NextResponse.json(
        { message: 'Customer With Same Number Exists' },
        { status: 400 }
      );
    }

    // Create customer
    const createCustomer = await Customer.create({
      name,
      email,
      phone,
      address
    });

    return NextResponse.json(createCustomer, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { message: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
