'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isInvestment, setIsInvestment] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    if (token && user) {
      setIsLoggedIn(true);
      const parsed = JSON.parse(user);
      setIsInvestment(parsed.isInvestment || false);
    }
  }, [pathname]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setIsInvestment(false);
    window.location.href = '/';
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Tesla-style Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wider">
          TESLA
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <Link href="/" className="hover:text-gray-300 transition">Vehicles</Link>
          <Link href="/" className="hover:text-gray-300 transition">Energy</Link>
          <Link href="/" className="hover:text-gray-300 transition">Charging</Link>
          <Link href="/" className="hover:text-gray-300 transition">Discover</Link>
        </div>

        {/* Auth Buttons */}
        <div className="flex items-center space-x-4">
          {isLoggedIn ? (
            <>
              {isInvestment && (
                <Link
                  href="/investment"
                  className="text-sm font-medium hover:text-gray-300 transition"
                >
                  Investment
                </Link>
              )}
              <button
                onClick={handleLogout}
                className="text-sm font-medium hover:text-gray-300 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-sm font-medium hover:text-gray-300 transition"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-1.5 border border-white rounded-full text-sm font-medium hover:bg-white hover:text-black transition"
              >
                Account
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}