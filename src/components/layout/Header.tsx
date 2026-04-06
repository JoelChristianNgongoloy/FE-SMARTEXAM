import { useMemo } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronDown, faChevronRight, faHouse, faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';
import { useAuthStore } from '@/stores/auth.store';
import { SIDEBAR_MENU, isMenuGroup } from '@/lib/rbac';
import Badge from '@/components/shared/Badge';

// ---------------------------------------------------------------------------
// Avatar — DiceBear identicon (GitHub-style geometric pattern)
// ---------------------------------------------------------------------------

function getAvatarUrl(seed: string, size = 80) {
  return `https://api.dicebear.com/9.x/identicon/svg?seed=${encodeURIComponent(seed)}&size=${size}&backgroundColor=e0f2fe`;
}

// ---------------------------------------------------------------------------
// Breadcrumb helpers
// ---------------------------------------------------------------------------

interface Crumb {
  label: string;
  path?: string;
}

function useBreadcrumbs(): Crumb[] {
  const location = useLocation();
  const pathname = location.pathname;
  const user = useAuthStore((s) => s.user);
  const role = user?.role;

  return useMemo(() => {
    const crumbs: Crumb[] = [];

    if (pathname === '/dashboard') {
      crumbs.push({ label: 'Dashboard' });
      return crumbs;
    }

    // Find matching menu item for label
    for (const item of SIDEBAR_MENU) {
      if (!role || !item.roles.includes(role)) continue;

      if (isMenuGroup(item)) {
        for (const child of item.children) {
          if (child.path === pathname) {
            crumbs.push({ label: item.label });
            crumbs.push({ label: child.label });
            return crumbs;
          }
        }
      } else {
        if (item.path === pathname) {
          crumbs.push({ label: item.label });
          return crumbs;
        }
      }
    }

    // Fallback: capitalize path segments
    const segments = pathname.split('/').filter(Boolean);
    segments.forEach((seg) => {
      crumbs.push({ label: seg.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()) });
    });

    return crumbs;
  }, [pathname, role]);
}

// ---------------------------------------------------------------------------
// Header
// ---------------------------------------------------------------------------

export default function Header() {
  const user = useAuthStore((s) => s.user);
  const crumbs = useBreadcrumbs();

  const avatarUrl = useMemo(
    () => getAvatarUrl(user?.email ?? user?.name ?? 'user'),
    [user?.email, user?.name],
  );

  return (
    <header className="w-full bg-white-00 border-b border-white-100 font-sans h-14">
      <div className="flex items-center h-full px-6 gap-4">

        {/* Left: Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm min-w-0 shrink-0">
          <Link to="/dashboard" className="text-white-400 hover:text-primary-500 transition-colors">
            <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
          </Link>
          {crumbs.map((crumb, i) => (
            <span key={i} className="flex items-center gap-1.5">
              <FontAwesomeIcon icon={faChevronRight} className="w-2.5 h-2.5 text-white-300" />
              {i === crumbs.length - 1 ? (
                <span className="text-black-800 font-semibold truncate max-w-[180px]">
                  {crumb.label}
                </span>
              ) : (
                <span className="text-white-400 truncate max-w-[140px]">
                  {crumb.label}
                </span>
              )}
            </span>
          ))}
        </nav>

        {/* Center: Search bar */}
        <div className="flex-1 flex justify-center px-4">
          <div className="relative w-full max-w-md">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-white-300">
              <FontAwesomeIcon icon={faMagnifyingGlass} className="h-3.5 w-3.5" />
            </span>
            <input
              type="text"
              placeholder="Cari menu, halaman, atau fitur..."
              aria-label="Cari menu, halaman, atau fitur"
              className="w-full h-9 rounded-lg border border-white-100 bg-white-50 pl-9 pr-4 text-sm text-black-800 placeholder:text-white-300 transition-all focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-100"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center space-x-5 shrink-0">
          {/* Notification Bell */}
          <button className="relative text-white-400 hover:text-black-900 transition-colors p-1">
            <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
            <Badge
              background="bg-error-500"
              textColor="text-white-00"
              border="border-white-00"
              text="99+"
              className="absolute -top-1 -right-1 min-w-[20px] justify-center px-1.5 py-0 text-[9px] leading-[18px] shadow-sm"
            />
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <img
              src={avatarUrl}
              alt={user?.name ?? 'User'}
              className="w-9 h-9 rounded-full border border-white-200 object-cover bg-white-50"
            />
            <div className="flex flex-col">
              <span className="text-sm font-bold text-black-800 leading-tight">
                {user?.name ?? 'User'}
              </span>
              <div className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-success-500" />
                <span className="text-[10px] text-success-700 font-bold bg-success-50 px-1 rounded-sm">
                  Online
                </span>
              </div>
            </div>
            <FontAwesomeIcon icon={faChevronDown} className="w-3 h-3 text-white-400" />
          </div>
        </div>
      </div>
    </header>
  );
}