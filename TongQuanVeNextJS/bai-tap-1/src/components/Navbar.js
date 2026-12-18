'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import styles from './Navbar.module.css';

const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Blog', path: '/blog' },
  { label: 'About', path: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className={styles.toolbar}>
      <nav aria-label="Main Navigation">
        <ul className={styles.navList}>
          {NAV_ITEMS.map(({ label, path }) => {
            const isActive = pathname === path;
            return (
              <li key={path}>
                <Link
                  href={path}
                  className={`${styles.navLink} ${isActive ? styles.active : ''}`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}