import { NextRequest, NextResponse } from 'next/server';
import { Customer } from '@/lib/models/customer.model';

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json({ status: 409, warning: 'id not found' });
    }
    const customer = await Customer.findOne({ where: { id: params.id } });
    if (!customer) {
      return NextResponse.json({
        status: 409,
        warning: 'No Customer With This ID Found'
      });
    }
    return NextResponse.json({
      data: customer,
      message: 'Customer fetched successful'
    });
  } catch (err) {
    return NextResponse.json({ status: 500, error: err });
  }
}
