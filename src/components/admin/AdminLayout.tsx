'use client';

import Link from 'next/link';
import { LayoutDashboard, LogOut, Menu, Package, Pencil, Settings, ShoppingCart, Users, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { brand } from '../../lib-brand';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    try {
      if (localStorage.getItem('vanza-admin-session') !== 'active') {
        router.replace('/admin/login');
        return;
      }
      setReady(true);
    } catch {
      router.replace('/admin/login');
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem('vanza-admin-session');
    localStorage.removeItem('vanza-admin-user');
    router.replace('/admin/login');
  };

  const links = [
    ['Dashboard', '/admin', LayoutDashboard],
    ['Products', '/admin/products', Package],
    ['Orders', '/admin/orders', ShoppingCart],
    ['Customers', '/admin/customers', Users],
    ['Website Content', '/admin/content', Pencil],
    ['Settings', '/admin/settings', Settings],
  ] as const;

  if (!ready) return null;

  return (
    <div className="admin-app">
      <aside className={open ? 'admin-sidebar open' : 'admin-sidebar'}>
        <div className="admin-brand-row">
          <Link href="/admin" className="admin-logo">
            <strong>{brand.shortName}</strong>
            <span>ADMIN</span>
          </Link>
          <button type="button" className="admin-close" onClick={() => setOpen(false)} aria-label="Close admin menu">
            <X />
          </button>
        </div>

        <nav aria-label="Admin navigation">
          {links.map(([name, url, Icon]) => (
            <Link
              className={pathname === url || (url !== '/admin' && pathname.startsWith(url)) ? 'active' : ''}
              onClick={() => setOpen(false)}
              href={url}
              key={name}
            >
              <Icon size={18} />
              <span>{name}</span>
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <Link href="/" className="admin-store">← <span>Back to store</span></Link>
          <button type="button" className="admin-logout" onClick={logout}>
            <LogOut size={15} />
            Sign out
          </button>
        </div>
      </aside>

      <main className="admin-main">
        <header className="admin-mobile-top">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open admin menu">
            <Menu />
          </button>
          <span>{brand.shortName} ADMIN</span>
          <Link href="/">Store</Link>
        </header>
        <div className="admin-content">{children}</div>
      </main>
    </div>
  );
}
