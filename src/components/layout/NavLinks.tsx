'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export type NavLink = {
  href: string;
  label: string;
};

export const publicLinks: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/books', label: 'All Books' },
];

export const privateLinks: NavLink[] = [
  { href: '/add-book', label: 'Add Book' },
  { href: '/my-books', label: 'My Books' },
  { href: '/my-borrows', label: 'My Borrows' },
];

type NavLinksProps = {
  links: NavLink[];
  vertical?: boolean;
  onNavigate?: () => void;
};

export default function NavLinks({
  links,
  vertical = false,
  onNavigate,
}: NavLinksProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <ul
      className={vertical ? 'flex flex-col gap-1' : 'flex items-center gap-1'}
    >
      {links.map(({ href, label }) => {
        const active = isActive(href);
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={`relative block rounded-field px-3.5 py-2 text-sm font-semibold transition-colors duration-150 ${
                vertical
                  ? active
                    ? 'bg-primary/10 text-primary'
                    : 'text-base-content/75 hover:bg-base-200 hover:text-base-content'
                  : `after:absolute after:inset-x-3.5 after:-bottom-px after:h-0.5 after:origin-left after:bg-primary after:transition-transform after:duration-200 after:ease-out ${
                      active
                        ? 'text-primary after:scale-x-100'
                        : 'text-base-content/75 after:scale-x-0 hover:text-base-content hover:after:scale-x-100'
                    }`
              }`}
            >
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
