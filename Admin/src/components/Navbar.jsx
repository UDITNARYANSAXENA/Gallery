// components/Navbar.jsx
import { SignOutButton, useUser } from '@clerk/clerk-react';

const Navbar = () => {
  const { user } = useUser();

  return (
    <nav className="
      bg-gradient-to-r from-gray-900 to-gray-800 
      text-white shadow-lg
    ">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold text-xl">
            IM
          </div>
          <h1 className="text-xl md:text-2xl font-semibold tracking-tight">
            Image Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-sm opacity-80">
            {user?.firstName || user?.username}
          </span>
          <SignOutButton>
            <button className="
              px-4 py-2 text-sm font-medium 
              bg-white/10 hover:bg-white/20 
              rounded-lg transition-all duration-200
            ">
              Sign Out
            </button>
          </SignOutButton>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;