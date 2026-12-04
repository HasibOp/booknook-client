'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiOutlineMenuAlt3, HiX } from 'react-icons/hi';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useSession } from '@/lib/auth-client';
import Logo from './Logo';
import NavLinks, { privateLinks, publicLinks } from './NavLinks';
import UserMenu from './UserMenu';

export default function Navbar() {
  const { data: session, isPending } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const user = session?.user;
  const links = user ? [...publicLinks, ...privateLinks] : publicLinks;

  return (
    <header className='sticky top-0 z-40 border-b border-base-300 bg-base-100/92 backdrop-blur-sm'>
      <nav className='container-page flex h-16 items-center justify-between gap-4'>
        <Logo />

        <div className='hidden lg:block'>
          <NavLinks links={links} />
        </div>

        <div className='flex items-center gap-2'>
          <ThemeToggle />
          {isPending ? (
            <span
              className='skeleton size-10 rounded-full'
              aria-label='Loading account'
            />
          ) : user ? (
            <UserMenu name={user.name} email={user.email} image={user.image} />
          ) : (
            <div className='hidden items-center gap-2 sm:flex'>
              <Link href='/login' className='btn btn-ghost px-4'>
                Login
              </Link>
              <Link href='/register' className='btn btn-primary px-4'>
                Register
              </Link>
            </div>
          )}

          <button
            type='button'
            className='btn btn-ghost btn-circle lg:hidden'
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <HiX className='size-6' />
            ) : (
              <HiOutlineMenuAlt3 className='size-6' />
            )}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className='border-t border-base-300/70 bg-base-100 lg:hidden'>
          <div className='container-page flex flex-col gap-4 py-4'>
            <NavLinks links={links} vertical onNavigate={closeMenu} />
            {!user && !isPending && (
              <div className='flex gap-2 sm:hidden'>
                <Link
                  href='/login'
                  onClick={closeMenu}
                  className='btn btn-outline flex-1'
                >
                  Login
                </Link>
                <Link
                  href='/register'
                  onClick={closeMenu}
                  className='btn btn-primary flex-1'
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
