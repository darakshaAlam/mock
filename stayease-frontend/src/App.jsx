import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import LoadingSpinner from './components/ui/LoadingSpinner';
import './index.css';

// Lazy load components for better performance
import { Suspense, lazy } from 'react';

const Search = lazy(() => import('./pages/Search'));
const HotelDetails = lazy(() => import('./pages/HotelDetails'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const Bookings = lazy(() => import('./pages/Bookings'));
const Profile = lazy(() => import('./pages/Profile'));

// Loading component for lazy routes
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <div className="text-center">
      <LoadingSpinner size="lg" />
      <p className="mt-4 text-gray-600">Loading...</p>
    </div>
  </div>
);

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route
                path="search"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Search />
                  </Suspense>
                }
              />
              <Route
                path="hotels/:id"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <HotelDetails />
                  </Suspense>
                }
              />
              <Route
                path="bookings"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Bookings />
                  </Suspense>
                }
              />
              <Route
                path="profile"
                element={
                  <Suspense fallback={<PageLoader />}>
                    <Profile />
                  </Suspense>
                }
              />
            </Route>
            
            {/* Auth Routes (without main layout) */}
            <Route
              path="login"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Login />
                </Suspense>
              }
            />
            <Route
              path="register"
              element={
                <Suspense fallback={<PageLoader />}>
                  <Register />
                </Suspense>
              }
            />
          </Routes>
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;