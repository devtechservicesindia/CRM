# Setup Instructions for New Developers

## Prerequisites
- Node.js v18+
- npm or yarn
- PostgreSQL running locally or accessible

## Initial Setup

### 1. Clone and Install
```bash
git clone <repo-url>
cd CRM
npm install
```

### 2. Configure Environment Variables
Create a `.env.local` file in the project root:
```
DATABASE_URL=postgresql://user:password@localhost:5432/crm_db
```

**⚠️ Important:** 
- `.env.local` is in `.gitignore` - you must create it locally
- Get the DATABASE_URL from your team lead
- Never commit `.env.local` to git

### 3. Sync Database Models
```bash
npm run sync
```
This initializes the database and syncs all Sequelize models.

### 4. Start Development
```bash
npm run dev
```

## If Code Works on Your Machine But Not on Others

Run these commands on the affected device:
```bash
# 1. Clean install
rm -r node_modules .next
npm install

# 2. Create/verify .env.local exists with correct DATABASE_URL

# 3. Sync models again
npm run sync

# 4. Clear Next.js cache and rebuild
npm run dev
```

## Troubleshooting

### "DATABASE_URL must be defined" Error
- [ ] Check `.env.local` file exists in project root
- [ ] Verify DATABASE_URL is set correctly
- [ ] Restart your dev server

### Models not syncing
- [ ] Verify database connection is working
- [ ] Check PostgreSQL is running
- [ ] Run `npm run sync` again with verbose output

### TypeScript compilation errors
- [ ] Run `npm install` to ensure all types are installed
- [ ] Clear `.next` folder: `rm -r .next`
- [ ] Restart dev server

## Useful Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run sync      # Sync database models
npm run lint      # Run ESLint
npm start         # Start production server
```
