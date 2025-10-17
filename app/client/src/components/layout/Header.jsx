// src/components/layout/Header.jsx

"use client";

import Link from "next/link";
import { ShoppingCart, User as UserIcon, LogOut } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "@/store/features/auth/authSlice";
import { useRouter } from "next/navigation";

export default function Header() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { userInfo } = useSelector((state) => state.auth);
  const { totalItems } = useSelector((state) => state.cart);

  const handleLogout = () => {
    dispatch(logoutUser());
    router.push("/login");
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          BlashBerry
        </Link>
        <div className="flex items-center space-x-6">
          <Link
            href="/cart"
            className="relative flex items-center text-gray-600 hover:text-blue-600"
          >
            <ShoppingCart size={24} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
            <span className="ml-2 hidden md:inline">Cart</span>
          </Link>
          {userInfo ? (
            <div className="relative group">
              <button className="flex items-center text-gray-600 hover:text-blue-600">
                <UserIcon size={24} />
                <span className="ml-2 hidden md:inline">{userInfo.name}</span>
              </button>
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block">
                <Link
                  href="/profile"
                  className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  Profile
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center text-gray-600 hover:text-blue-600"
            >
              <UserIcon size={24} />
              <span className="ml-2 hidden md:inline">Sign In</span>
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
}
