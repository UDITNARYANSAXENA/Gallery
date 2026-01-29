// Admin/src/App.jsx
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
  useUser,
} from '@clerk/clerk-react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import EditImage from './pages/EditImage';

const publishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!publishableKey) {
  throw new Error('Missing Clerk Publishable Key. Add VITE_CLERK_PUBLISHABLE_KEY to .env');
}

function App() {
  return (
    <ClerkProvider publishableKey={publishableKey}>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <AuthWrapper>
                <Dashboard />
              </AuthWrapper>
            }
          />

          <Route
            path="/edit/:id"
            element={
              <AuthWrapper>
                <EditImage />
              </AuthWrapper>
            }
          />

          {/* Add more routes if needed */}
        </Routes>
      </Router>
    </ClerkProvider>
  );
}

// Single wrapper component that handles SignedIn / SignedOut + admin check
function AuthWrapper({ children }) {
  const { isLoaded, isSignedIn, user } = useUser();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center text-lg">
        Loading authentication...
      </div>
    );
  }

  if (!isSignedIn) {
    return <RedirectToSignIn />;
  }

  // Admin check
  const isAdmin = user?.publicMetadata?.role === 'admin';

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-600 text-xl p-8">
        Access Denied: Admin privileges required
      </div>
    );
  }

  return <>{children}</>;
}

export default App;