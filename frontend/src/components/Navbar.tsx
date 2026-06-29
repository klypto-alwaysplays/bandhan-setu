'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <nav className="bg-rose-600 text-white shadow-md">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link href={user ? '/dashboard' : '/'} className="text-xl font-bold tracking-tight">
          MatrimonyConnect
        </Link>
        {user ? (
          <div className="flex items-center gap-4 text-sm">
            <Link href="/dashboard" className="hover:text-rose-200">Browse</Link>
            <Link href="/profile/edit" className="hover:text-rose-200">My Profile</Link>
            <Link href="/interests" className="hover:text-rose-200">Interests</Link>
            <button onClick={handleLogout} className="rounded-md bg-white text-rose-600 px-3 py-1.5 font-medium hover:bg-rose-50">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3 text-sm">
            <Link href="/login" className="hover:text-rose-200">Login</Link>
            <Link href="/register" className="rounded-md bg-white text-rose-600 px-3 py-1.5 font-medium hover:bg-rose-50">
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
