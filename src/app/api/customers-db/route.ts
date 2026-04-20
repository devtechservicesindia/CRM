import { NextRequest, NextResponse } from 'next/server';
import { Customer, initDatabase } from '@/lib/sequelize';

/**
 * GET /api/customers-db — Get all customers from database
 * POST /api/customers-db — Create a new customer
 */

export async function GET() {
  try {
    await initDatabase();
    const customers = await Customer.findAll();
    return NextResponse.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await initDatabase();
    const body = await request.json();
    const customer = await Customer.create({
      name: body.name,
      email: body.email,
      phone: body.phone ?? null,
      address: body.address ?? null
    });
    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json(
      { error: 'Failed to create customer' },
      { status: 500 }
    );
  }
}
