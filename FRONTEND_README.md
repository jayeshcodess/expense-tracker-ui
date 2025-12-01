# 💰 Expense Tracker Frontend

A modern, responsive React application for tracking income and expenses built with Vite, TypeScript, and React Router.

## 🚀 Features

- ✅ **Dashboard** - View all transactions with beautiful summary cards
- 📊 **Financial Summary** - Track total income, expenses, and balance
- 🔍 **Filtering** - Filter transactions by type (income/expense) or category
- ➕ **Add/Edit Transactions** - Easy-to-use modal form for managing transactions
- 📁 **Category Management** - Create, edit, and delete expense categories
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- 📱 **Responsive** - Works perfectly on desktop, tablet, and mobile devices

## 🛠️ Tech Stack

- **React 19** - Latest React with new features
- **TypeScript** - Type-safe code
- **Vite** - Lightning-fast build tool
- **React Router DOM** - Client-side routing
- **Axios** - HTTP client for API calls
- **CSS3** - Modern styling with gradients and animations

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure the backend API is running on `http://localhost:3000`

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and visit: `http://localhost:5173`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Navigation.tsx   # Top navigation bar
│   ├── Summary.tsx      # Financial summary cards
│   ├── TransactionList.tsx   # List of transactions
│   └── TransactionForm.tsx   # Add/Edit transaction modal
├── pages/              # Page components
│   ├── Dashboard.tsx   # Main dashboard page
│   └── Categories.tsx  # Categories management page
├── services/           # API service layer
│   └── api.ts         # Axios API calls
├── types/             # TypeScript type definitions
│   └── index.ts       # Shared types and interfaces
├── App.tsx            # Main app component with routing
├── App.css            # App-specific styles
├── main.tsx           # React entry point
└── index.css          # Global styles
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔗 API Integration

The frontend connects to the backend API at `http://localhost:3000/api`:

### Endpoints Used:
- `GET /categories` - Fetch all categories
- `POST /categories` - Create new category
- `PUT /categories/:id` - Update category
- `DELETE /categories/:id` - Delete category
- `GET /transactions` - Fetch all transactions (with filters)
- `GET /transactions/summary` - Get financial summary
- `POST /transactions` - Create new transaction
- `PUT /transactions/:id` - Update transaction
- `DELETE /transactions/:id` - Delete transaction

## 🎨 Features Showcase

### Dashboard
- Beautiful gradient background
- Summary cards showing:
  - Total Income (with green gradient)
  - Total Expenses (with red gradient)
  - Current Balance (with purple gradient)
  - Transaction Count (with pink gradient)
- Filter transactions by type or category
- Quick add, edit, and delete actions

### Category Management
- Create new categories
- Edit existing categories inline
- Delete categories (with validation)
- View transaction count per category

### Transaction Form
- Modal-based form
- Support for multiple currencies (INR, USD, EUR, GBP, JPY)
- Type selection (Income/Expense)
- Category dropdown
- Form validation
- Edit existing transactions

## 🎨 UI/UX Highlights

- **Gradients**: Beautiful color gradients throughout
- **Animations**: Smooth hover effects and transitions
- **Icons**: Emoji icons for visual appeal
- **Responsive**: Mobile-first design
- **Loading States**: Spinner animations
- **Error Handling**: User-friendly error messages
- **Empty States**: Helpful messages when no data

## 🔧 Configuration

To change the API URL, edit the `API_BASE_URL` in `src/services/api.ts`:

```typescript
const API_BASE_URL = 'http://localhost:3000/api';
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🚀 Deployment

Build for production:
```bash
npm run build
```

The build output will be in the `dist/` folder, ready to be deployed to any static hosting service (Vercel, Netlify, GitHub Pages, etc.).

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ using React + TypeScript + Vite
