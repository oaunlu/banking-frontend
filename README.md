# Banking Frontend Application

A modern React banking application with authentication, account management, transfers, and transaction history.

## Features

- 🔐 User authentication (login/register)
- 💳 Account management (create, view, delete)
- 💸 Money transfers between accounts
- 📊 Transaction history & tracking
- 🎨 Beautiful UI with Tailwind CSS

## Tech Stack

- **React 19** + TypeScript
- **Redux Toolkit** for state management
- **React Router v7** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **Vite** for fast builds

## Quick Start

### Prerequisites
- Node.js v18+
- npm or yarn

### Installation

```bash
# Clone and install
git clone <repository-url>
cd banking-frontend
npm install

# Setup environment
cp .env.example .env
# Update VITE_API_URL in .env if needed
```

### Development

```bash
npm run dev
# App runs on http://localhost:5173
```

### Build

```bash
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## Project Structure

```
src/
├── api/              # API calls & endpoints
├── components/       # React components
├── store/            # Redux state management
├── types/            # TypeScript types
├── utils/            # Helper functions
└── App.tsx           # Main app with routing
```

## Key Components

- **Authentication**: Login & register pages with validation
- **Dashboard**: Overview with account summary
- **Account Management**: Create, view, and delete accounts
- **Money Transfer**: Send money between accounts
- **Transaction History**: View account transactions

## API Configuration

Set `VITE_API_URL` in `.env` to match your backend:

```env
VITE_API_URL=http://localhost:8080/api
```

The app automatically adds JWT tokens to all API requests.

## Routes

**Public:**
- `/login` - Login page
- `/register` - Registration page

**Protected:**
- `/dashboard` - Main dashboard
- `/accounts` - Account management
- `/transfer` - Money transfer
- `/transactions/:accountId` - Transaction history

## Environment Variables

```env
VITE_API_URL=http://localhost:8080/api
```
