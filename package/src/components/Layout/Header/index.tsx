'use client';

import { navLinks } from '@/app/api/navlink';
import { Icon } from '@iconify/react';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useRef, useState, useCallback } from 'react';
import NavLink from './Navigation/NavLink';
import { useTheme } from 'next-themes';
import { usePathname } from 'next/navigation';

const Header: React.FC = () => {
  const [sticky, setSticky] = useState(false);
  const [navbarOpen, setNavbarOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();
  const sideMenuRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  const handleClickOutside = (event: MouseEvent) => {
    if (sideMenuRef.current && !sideMenuRef.current.contains(event.target as Node)) {
      setNavbarOpen(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [handleScroll]);

  const isHomepage = pathname === '/';

  return (
    <header
      className={`fixed z-50 w-full transition-all duration-300 h-24 py-1 lg:px-0 px-4 ${
        sticky ? 'top-3' : 'top-0'
      }`}
    >
      <nav
        className={`container mx-auto max-w-8xl flex items-center justify-between py-4 transition-all duration-300 ${
          sticky
            ? 'shadow-lg bg-blue-50 dark:bg-blue-400 rounded-full top-5 px-4'
            : 'shadow-none top-0'
        }`}
      >
        <div className="flex justify-between items-center gap-2 w-full">
          {/* Logo */}
          <Link href="/">
            <div>
              <Image
                src="/images/header/paw.png"
                alt="Animal Center Logo"
                width={40}
                height={20}
                unoptimized
                className="dark:hidden"
              />
              <Image
                src="/images/header/paw.png"
                alt="Animal Center Logo"
                width={40}
                height={20}
                unoptimized
                className="hidden dark:block"
              />
            </div>
          </Link>

          {/* Right Controls */}
          <div className="flex items-center gap-2 sm:gap-6">
            {/* Theme Toggle */}
            <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              <Icon
                icon="solar:sun-bold"
                width={32}
                height={32}
                className={`dark:hidden block ${
                  isHomepage && !sticky ? 'text-white' : 'text-blue-400'
                }`}
              />
              <Icon
                icon="solar:moon-bold"
                width={32}
                height={32}
                className="dark:block hidden text-blue-100"
              />
            </button>

            {/* Contact Info (Desktop Only) */}
            <div className="hidden md:block">
              <Link
                href="#"
                className={`text-base flex items-center gap-2 border-r pr-6 ${
                  isHomepage
                    ? sticky
                      ? 'text-blue-400 dark:text-blue-100 hover:text-blue-500 border-blue-600 dark:border-blue-200'
                      : 'text-white hover:text-blue-200'
                    : 'text-blue-400 hover:text-blue-500'
                }`}
              >
                <Icon icon="ph:phone-bold" width={24} height={24} />
                +1234567890
              </Link>
            </div>

            {/* Menu Button */}
            <button
              onClick={() => setNavbarOpen(!navbarOpen)}
              aria-label="Toggle mobile menu"
              className={`flex items-center gap-3 p-2 sm:px-5 sm:py-3 rounded-full font-semibold border transition-all duration-300 ${
                isHomepage
                  ? sticky
                    ? 'text-white bg-blue-600 dark:bg-blue-200 dark:text-blue-800 dark:hover:text-white dark:hover:bg-blue-600 hover:text-blue-800 hover:bg-blue-200 border-blue-600'
                    : 'text-blue-800 bg-blue-100 hover:bg-transparent hover:text-white border-white'
                  : 'bg-blue-600 text-white hover:bg-transparent hover:text-blue-600 dark:bg-blue-300 dark:text-blue-900 dark:hover:bg-transparent dark:hover:text-white'
              }`}
            >
              <Icon icon="ph:list" width={24} height={24} />
              <span className="hidden sm:block">Menu</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay when navbar open */}
      {navbarOpen && <div className="fixed top-0 left-0 w-full h-full bg-black/50 z-40" />}

      {/* Side Menu */}
      <div
        ref={sideMenuRef}
        className={`fixed top-0 right-0 h-full w-full max-w-2xl bg-gray-800 text-white shadow-lg transition-transform duration-300 px-20 overflow-auto no-scrollbar z-50 ${
          navbarOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col justify-between h-full">
          {/* Close Button */}
          <div>
            <div className="flex items-center justify-start py-10">
              <button
                onClick={() => setNavbarOpen(false)}
                aria-label="Close mobile menu"
                className="bg-white p-3 rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="black"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Nav Links */}
            <nav className="flex flex-col items-start gap-4">
              <ul className="w-full">
                {navLinks.map((item, index) => (
                  <NavLink key={index} item={item} onClick={() => setNavbarOpen(false)} />
                ))}
                <li className="flex items-center gap-4">
                  <Link
                    href="/signin"
                    className="py-4 px-8 bg-blue-500 text-white text-base rounded-full border border-blue-500 font-semibold mt-3 hover:bg-transparent hover:text-blue-500 transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    href="/signup"
                    className="py-4 px-8 bg-transparent border border-blue-500 text-blue-200 text-base rounded-full font-semibold mt-3 hover:bg-blue-500 hover:text-white transition"
                  >
                    Sign Up
                  </Link>
                </li>
              </ul>
            </nav>
          </div>

          {/* Footer Contact */}
          <div className="my-16 text-blue-100 flex flex-col gap-1">
            <p className="text-base font-normal text-blue-200">Contact</p>
            <Link href="#" className="text-base font-medium hover:text-blue-300">
              hello@gmail.com
            </Link>
            <Link href="#" className="text-base font-medium hover:text-blue-300">
              +1234567890
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
