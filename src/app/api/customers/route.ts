import { NextRequest, NextResponse } from 'next/server';
import { initDatabase } from '@/lib/sequelize';
import { Op } from 'sequelize';
import { Customer } from '@/lib/models/customer.model';

export async function POST(request: NextRequest) {
  try {
    await initDatabase();

    const { page, limit, search } = await request.json();

    const filterPage = Math.max(1, Number(page) || 1);
    const filterLimit = Math.max(1, Number(limit) || 10);
    const filterSearch = search?.trim() || '';

    const offset = (filterPage - 1) * filterLimit;

    const whereCondition = filterSearch
      ? {
          [Op.or]: [
            { name: { [Op.like]: `%${filterSearch}%` } },
            { email: { [Op.like]: `%${filterSearch}%` } },
            { phone: { [Op.like]: `%${filterSearch}%` } }
          ]
        }
      : {};

    const { count, rows } = await Customer.findAndCountAll({
      where: whereCondition,
      limit: filterLimit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    return NextResponse.json({
      data: rows,
      pagination: {
        total: count,
        page: filterPage,
        limit: filterLimit,
        totalPages: Math.ceil(count / filterLimit)
      }
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    );
  }
}

// export async function POST(request: NextRequest) {
//   try {
//     const body = await request.json();
//     const newCustomer: Customer = {
//       id: `c-${Date.now()}`,
//       name: body.name,
//       email: body.email,
//       phone: body.phone,
//       totalSpent: Number(body.totalSpent) || 0,
//       level: body.level || 'Bronze',
//       lastVisit: new Date().toISOString(),
//       sessions: 0,
//       joinDate: new Date().toISOString(),
//       isActive: false,
//       avgSession: 0,
//       avatar: body.avatar || '',
//     };
//     store.customers.unshift(newCustomer);
//     return NextResponse.json(newCustomer, { status: 201 });
//   } catch {
//     return NextResponse.json({ error: 'Failed to create customer' }, { status: 500 });
//   }
// }
