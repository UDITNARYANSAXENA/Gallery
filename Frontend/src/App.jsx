// App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  SignInButton,
  UserButton,
} from '@clerk/clerk-react';
import Home from './pages/Home';
import LikedImages from './pages/LikedImages';

const pubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function App() {
  return (
    <ClerkProvider publishableKey={pubKey}>
      <Router>
        <nav className="
          bg-white/80 dark:bg-gray-900/80 
          backdrop-blur-md shadow-sm border-b border-gray-200/50 dark:border-gray-800/50
          sticky top-0 z-50 transition-all duration-300
        ">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <Link
              to="/"
              className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
            >
              Gallery
            </Link>

            <div className="flex items-center gap-6">
              <Link
                to="/"
                className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors"
              >
                Home
              </Link>

              <SignedIn>
                <Link
                  to="/liked"
                  className="text-gray-700 dark:text-gray-200 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors"
                >
                  Liked
                </Link>
                <UserButton afterSignOutUrl="/" />
              </SignedIn>

              <SignedOut>
                <SignInButton mode="modal">
                  <button className="
                    bg-gradient-to-r from-indigo-600 to-purple-600 
                    text-white px-5 py-2.5 rounded-full font-medium 
                    hover:from-indigo-700 hover:to-purple-700 
                    transition-all duration-300 shadow-md hover:shadow-lg active:scale-95
                  ">
                    Sign In
                  </button>
                </SignInButton>
              </SignedOut>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/liked" element={<LikedImages />} />
        </Routes>
      </Router>
    </ClerkProvider>
  );
}

export default App;