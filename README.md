# TMGPLUS – Simple React + Node.js Version

## Quick Start

### 1. Setup Database
```bash
psql -U postgres -c "CREATE DATABASE tmgplus;"
psql -U postgres -d tmgplus -f backend/src/db.sql
```

### 2. Backend Setup
```bash
cd backend
cp .env.example .env
# Edit .env with your DATABASE_URL
npm install
npm run seed     # Creates demo users
npm run dev
```

### 3. Frontend Setup (separate terminal)
```bash
cd frontend
npm install
npm run dev
```

Open: http://localhost:5173

## Demo Accounts
| Role  | Mobile     | Password  |
|-------|-----------|-----------|
| Admin | 9999999999 | admin123 |
| User  | 9474652990 | user123  |
| User  | 8888888888 | user123  |

## Invite Codes
`888888` | `777777` | `999999`

## Features
- Login/Register with Indian mobile (+91 prefix)
- KYC verification with Aadhaar + PAN
- Dashboard with feature boxes (Stock, OTC, IPO, Deposit, Support, Loan)
- Market data (SENSEX, NIFTY, Top Gainers/Losers)
- Portfolio & Holdings page
- Deposit / Withdrawal management
- Live chat support widget
- Loan applications
- Full admin panel (sidebar layout)
