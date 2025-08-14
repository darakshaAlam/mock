# StayEase Frontend

A modern, production-ready hotel booking platform built with React + Vite for MERN stack applications.

## ✨ Features

- **Modern Tech Stack**: React 18, Vite 5, Tailwind CSS
- **Authentication**: Context-based auth with JWT support
- **Responsive Design**: Mobile-first, fully responsive UI
- **API Integration**: Axios-based API client with interceptors
- **Type Safety**: Modern JavaScript with proper validation
- **Performance**: Lazy loading, code splitting, optimized builds
- **Production Ready**: ESLint, proper error handling, loading states

## 🚀 Quick Start

### Prerequisites

- Node.js v18+ 
- npm v8+ (or yarn v1.22+)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd stayease-frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Layout components (Header, Footer)
│   └── ui/             # Basic UI components
├── context/            # React Context providers
├── hooks/              # Custom React hooks
├── pages/              # Route components
│   ├── auth/           # Authentication pages
│   └── ...             # Other pages
├── utils/              # Utility functions and API client
├── App.jsx             # Main application component
└── main.jsx           # Application entry point
```

## 🔧 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Clean install
rm -rf node_modules package-lock.json && npm install
```

## 🔌 API Integration

The app uses Axios for API calls with automatic:
- Request/response interceptors
- JWT token handling
- Error handling
- Request timeout management

### API Configuration

```javascript
// Configure in src/utils/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
```

### Making API Calls

```javascript
import { apiService } from '../utils/api';

// Login user
const result = await apiService.auth.login({ email, password });

// Get hotels
const hotels = await apiService.hotels.getAll();

// Create booking
const booking = await apiService.bookings.create(bookingData);
```

## 🎨 Styling & UI

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Components**: Reusable UI components with consistent styling
- **Responsive Design**: Mobile-first approach
- **Modern Design**: Clean, professional interface

### Custom CSS Classes

```css
.btn-primary         # Primary button style
.btn-secondary       # Secondary button style  
.input-field         # Form input style
.card               # Card container style
```

## 🔐 Authentication

Built-in authentication system with:
- JWT token management
- Protected routes
- User context
- Automatic token refresh

### Usage

```javascript
import { useAuth } from '../context/AuthContext';

const { user, isAuthenticated, login, logout } = useAuth();
```

## 🌐 Environment Variables

Create `.env` file based on `.env.example`:

```bash
# Backend API URL
VITE_API_URL=http://localhost:5000/api

# App Configuration  
VITE_APP_NAME=StayEase
VITE_APP_VERSION=1.0.0
```

## 📱 Pages & Routes

- `/` - Home page with search
- `/search` - Hotel search results  
- `/hotels/:id` - Hotel details
- `/login` - User authentication
- `/register` - User registration
- `/bookings` - User bookings
- `/profile` - User profile

## 🛠 Built With

- **React 18.2** - UI Framework
- **Vite 5.0** - Build tool
- **React Router 6.20** - Routing
- **Tailwind CSS 3.3** - Styling
- **Axios 1.6** - HTTP Client
- **Lucide React** - Icons

## 🔒 Security Features

- JWT token automatic handling
- Request/response interceptors
- Input validation
- XSS protection
- Secure HTTP-only cookies support

## 📈 Performance

- Lazy loading for route components
- Code splitting
- Optimized bundle size
- Image optimization
- Proper loading states

## 🐛 Error Handling

- Global error boundaries
- API error handling
- User-friendly error messages
- Loading states for better UX

## 🚀 Production Deployment

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The `dist` folder contains the production build ready for deployment.

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request