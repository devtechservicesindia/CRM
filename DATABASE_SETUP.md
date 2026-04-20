# PostgreSQL Database Connection Setup

## Configuration Complete ✅

Your Next.js CRM is now connected to your local PostgreSQL database.

### Connection Details
- **Host**: localhost
- **Port**: 5433
- **User**: postgres
- **Database**: gameCrm
- **Connection String** (in `.env.local`): `postgresql://postgres:12345678@localhost:5433/gameCrm`

### What Was Set Up

1. **Dependencies Installed**
   - `@prisma/client` - Prisma ORM client
   - `prisma` - Prisma CLI
   - `pg` - PostgreSQL driver

2. **Environment Configuration**
   - `.env.local` - Contains your DATABASE_URL

3. **Sequelize Configuration**
   - `src/lib/sequelize.ts` - Sequelize connection and models for your CRM
   - Models defined: Customer, Station, Message

4. **Example API Route**
   - `src/app/api/customers-db/route.ts` - Example using Sequelize to fetch/create customers

### Usage in API Routes

To use Sequelize in your API routes:

```typescript
import { initDatabase, Customer } from '@/lib/sequelize';

await initDatabase();

// Get all customers
const customers = await Customer.findAll();

// Create a customer
const newCustomer = await Customer.create({
  name: 'John Doe',
  email: 'john@example.com',
  phone: '1234567890',
  address: '123 Main St',
});

// Update a customer
const updated = await Customer.update(
  { name: 'Jane Doe' },
  { where: { id: 'customer-id' } }
);

// Delete a customer
await Customer.destroy({ where: { id: 'customer-id' } });
```

### Database Schema

#### Customer Table
```typescript
id       - String (unique ID)
name     - String
email    - String (unique)
phone    - String (optional)
address  - String (optional)
createdAt - DateTime (auto)
updatedAt - DateTime (auto)
```

#### Station Table
```typescript
id       - String (unique ID)
name     - String
location - String (optional)
createdAt - DateTime (auto)
updatedAt - DateTime (auto)
```

#### Message Table
```typescript
id       - String (unique ID)
content  - String
createdAt - DateTime (auto)
updatedAt - DateTime (auto)
```

### Useful Commands

```bash
# Install Sequelize if needed
npm install sequelize pg

# Run your Next.js app
npm run dev
```

### Next Steps

1. Update existing API routes to use Prisma instead of mock data
2. Modify `src/data/store.ts` to use the database
3. Update your components to fetch from the new database endpoints
4. Test the connection with your API
