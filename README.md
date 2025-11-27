# ProductHub - Next.js Product Management Application

A modern, full-stack product management application built with Next.js 14, TypeScript, Tailwind CSS, NextAuth.js, and Express.js backend.

![ProductHub](https://via.placeholder.com/1200x630/3b82f6/ffffff?text=ProductHub)

## 🚀 Features

### Frontend
- **Modern UI/UX**: Clean, polished design with responsive layouts
- **Authentication**: Google OAuth and credential-based login/register via NextAuth.js
- **Protected Routes**: Secure pages that require authentication
- **Product Management**: Full CRUD operations for products
- **Search & Filter**: Search products with category filtering (UI)
- **Toast Notifications**: User-friendly feedback with react-hot-toast
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Backend
- **RESTful API**: Express.js server with CRUD endpoints
- **JSON File Storage**: Simple file-based data persistence
- **Sample Data**: Pre-populated with sample products
- **CORS Enabled**: Ready for frontend integration

## 📋 Pages & Routes

### Public Pages
| Route | Description |
|-------|-------------|
| `/` | Home page with hero, features, categories, stats, testimonials, and CTA sections |
| `/products` | Products listing page with search and category filter |
| `/products/[id]` | Individual product details page |
| `/about` | About page with company story, values, and team |
| `/contact` | Contact page with form and contact information |
| `/auth/login` | Login page with Google and credentials options |
| `/auth/register` | Registration page for new users |

### Protected Pages (Require Authentication)
| Route | Description |
|-------|-------------|
| `/products/add` | Add new product form |
| `/products/manage` | Manage all products (view/delete) |

### API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| POST | `/api/products` | Create new product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |
| GET | `/api/health` | Health check endpoint |

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **NextAuth.js** - Authentication solution
- **React Hot Toast** - Toast notifications
- **Lucide React** - Beautiful icons

### Backend
- **Express.js** - Node.js web framework
- **UUID** - Unique ID generation
- **CORS** - Cross-origin resource sharing
- **JSON File** - Simple data storage

## 📦 Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Step 1: Clone and Install Dependencies

```bash
# Clone the repository (if applicable)
cd task

# Install frontend dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..
```

### Step 2: Environment Setup

Create a `.env.local` file in the root directory:

```env
# NextAuth Configuration
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production

# Google OAuth (optional - get from Google Cloud Console)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### Step 3: Run the Application

```bash
# Option 1: Run both frontend and backend together
npm run dev:all

# Option 2: Run separately in different terminals
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run dev
```

### Step 4: Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api

## 🔐 Authentication Setup

### Credentials Login
The application includes a credential-based authentication system:
1. Register a new account via the Register page
2. Login with your credentials
3. Access protected pages

### Google OAuth (Optional)
To enable Google login:
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:3000/api/auth/callback/google`
6. Copy Client ID and Client Secret to `.env.local`

## 📁 Project Structure

```
task/
├── backend/
│   ├── data/
│   │   └── products.json      # Product data storage
│   ├── package.json           # Backend dependencies
│   └── server.js              # Express server
├── src/
│   ├── app/
│   │   ├── api/auth/[...nextauth]/
│   │   │   └── route.ts       # NextAuth API route
│   │   ├── auth/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── products/
│   │   │   ├── [id]/page.tsx  # Product details
│   │   │   ├── add/page.tsx   # Add product (protected)
│   │   │   ├── manage/page.tsx # Manage products (protected)
│   │   │   └── page.tsx       # Products listing
│   │   ├── about/page.tsx
│   │   ├── contact/page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx           # Home page
│   ├── components/
│   │   ├── home/
│   │   │   ├── Categories.tsx
│   │   │   ├── CTA.tsx
│   │   │   ├── Features.tsx
│   │   │   ├── Hero.tsx
│   │   │   ├── Stats.tsx
│   │   │   └── Testimonials.tsx
│   │   ├── layout/
│   │   │   ├── Footer.tsx
│   │   │   └── Navbar.tsx
│   │   ├── products/
│   │   │   └── ProductCard.tsx
│   │   └── providers/
│   │       └── AuthProvider.tsx
│   └── types/
│       └── index.ts           # TypeScript types
├── .env.example
├── .env.local
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 UI Components

### Buttons
- **Primary**: Blue filled button for main actions
- **Secondary**: Light blue button for secondary actions
- **Outline**: Bordered button for tertiary actions

### Cards
- Consistent shadow and border styling
- Hover effects with subtle transform
- Responsive padding

### Forms
- Consistent input styling
- Icon prefixes for inputs
- Clear labels and placeholders
- Loading states on submit

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔧 Development

### Available Scripts

```bash
# Frontend development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run backend server
npm run server

# Run both frontend and backend
npm run dev:all
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
