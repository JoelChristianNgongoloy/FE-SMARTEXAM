import { useState } from 'react';
import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChevronDown,
  faChevronUp,
  faAnglesLeft,
  faAnglesRight,
  faArrowRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';
import { toast } from 'sonner';
import { useTranslation } from 'react-i18next';
import { useAuthStore } from '@/stores/auth.store';
import { SIDEBAR_MENU, isMenuGroup } from '@/lib/rbac';
import type { SidebarItem, MenuGroup, MenuItem } from '@/lib/rbac';
import { logout as logoutApi } from '@/services/auth.service';

export default function Sidebar() {
  const { t } = useTranslation();
  const [isExpanded, setIsExpanded] = useState(() => {
    const saved = localStorage.getItem('smartexam-sidebar-expanded');
    return saved !== null ? saved === 'true' : true;
  });
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('smartexam-sidebar-groups');
      return saved ? JSON.parse(saved) : {};
    } catch { return {}; }
  });
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const role = user?.role;

  // Filter menu berdasarkan role user
  const visibleMenu = SIDEBAR_MENU.filter((item) => role && item.roles.includes(role));

  const toggleGroup = (label: string) => {
    if (!isExpanded) {
      setIsExpanded(true);
      localStorage.setItem('smartexam-sidebar-expanded', 'true');
    }
    setOpenGroups((prev) => {
      const next = { ...prev, [label]: !prev[label] };
      localStorage.setItem('smartexam-sidebar-groups', JSON.stringify(next));
      return next;
    });
  };

  const isActive = (path: string) => currentPath === path;
  const isGroupActive = (group: MenuGroup) => group.children.some((c) => currentPath === c.path);

  const renderMenuItem = (item: MenuItem) => {
    const active = isActive(item.path);
    return (
      <li key={item.path} className="px-3">
        <Link
          to={item.path}
          className={`flex items-center gap-3 py-2.5 px-3 rounded-lg transition-colors ${
            active
              ? 'bg-primary-50 text-primary-500 font-semibold border-l-[3px] border-primary-500'
              : 'text-white-500 hover:bg-white-100 hover:text-black-900'
          } ${!isExpanded ? 'justify-center' : ''}`}
        >
          <FontAwesomeIcon icon={item.icon} className="w-[18px] h-[18px] flex-shrink-0" />
          {isExpanded && <span className="text-sm whitespace-nowrap">{item.label}</span>}
        </Link>
      </li>
    );
  };

  const renderMenuGroup = (group: MenuGroup) => {
    const visibleChildren = group.children.filter((c) => role && c.roles.includes(role));
    if (visibleChildren.length === 0) return null;

    const isOpen = openGroups[group.label] ?? isGroupActive(group);
    const groupActive = isGroupActive(group);

    return (
      <li key={group.label} className="px-3">
        <button
          type="button"
          onClick={() => toggleGroup(group.label)}
          className={`w-full flex items-center py-2.5 px-3 rounded-lg transition-colors ${
            groupActive ? 'text-primary-500' : 'text-white-500 hover:text-black-900 hover:bg-white-100'
          } ${!isExpanded ? 'justify-center' : 'justify-between'}`}
        >
          <div className="flex items-center gap-3">
            <FontAwesomeIcon icon={group.icon} className={`w-[18px] h-[18px] flex-shrink-0 ${groupActive ? 'text-primary-500' : 'text-white-400'}`} />
            {isExpanded && <span className="text-sm font-medium whitespace-nowrap">{group.label}</span>}
          </div>
          {isExpanded && (
            <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} className="w-3 h-3 text-white-400" />
          )}
        </button>

        {isExpanded && isOpen && (
          <ul className="mt-1 mb-2 space-y-0.5">
            {visibleChildren.map((child) => {
              const active = isActive(child.path);
              return (
                <li key={child.path} className="pl-10 relative">
                  <div className="absolute left-[26px] top-0 bottom-0 w-[2px] bg-white-200" />
                  <Link
                    to={child.path}
                    className={`block py-2 px-3 text-sm rounded-md transition-colors ${
                      active ? 'text-primary-500 font-medium bg-primary-50' : 'text-white-500 hover:text-black-900'
                    }`}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </li>
    );
  };

  const renderItem = (item: SidebarItem) =>
    isMenuGroup(item) ? renderMenuGroup(item) : renderMenuItem(item);

  return (
    <aside
      className={`relative bg-white-00 border-r border-white-100 h-full flex flex-col transition-all duration-300 ease-in-out flex-shrink-0 ${
        isExpanded ? 'w-64' : 'w-20'
      }`}
    >
      {/* Toggle button — on the border line */}
      <button
        type="button"
        onClick={() => {
          const next = !isExpanded;
          setIsExpanded(next);
          localStorage.setItem('smartexam-sidebar-expanded', String(next));
        }}
        className="absolute top-4 -right-3 z-10 w-6 h-6 rounded-full bg-white-00 border border-white-200 shadow-sm flex items-center justify-center text-primary-500 hover:text-primary-800 hover:border-primary-300 transition-colors focus:outline-none"
        title={isExpanded ? t('sidebar.closeSidebar') : t('sidebar.openSidebar')}
      >
        <FontAwesomeIcon icon={isExpanded ? faAnglesLeft : faAnglesRight} className="w-3 h-3" />
      </button>

      {/* Header */}
      <div className="flex items-center justify-center h-14 border-b border-white-100 px-4">
        {isExpanded ? (
          <img src="/smart_exam.svg" alt="SmartExam" className="h-8" />
        ) : (
          <img src="/smart_exam.png" alt="SmartExam" className="w-8 h-8 object-contain" />
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1">
          {visibleMenu.map(renderItem)}
        </ul>
      </nav>

      {/* Footer: user info + logout */}
      <div className="border-t border-white-100 flex items-center h-14 px-4">
        <div className={`flex items-center w-full ${isExpanded ? 'gap-3' : 'justify-center'}`}>
          <div className="w-9 h-9 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold text-sm flex-shrink-0">
            {user?.name?.charAt(0).toUpperCase() ?? 'U'}
          </div>
          {isExpanded && (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-black-900 truncate">{user?.name}</p>
                <p className="text-xs text-white-400 capitalize">{user?.role}</p>
              </div>
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(true)}
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white-400 hover:text-error-500 hover:bg-error-50 transition-colors flex-shrink-0"
                title={t('sidebar.logout')}
              >
                <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-4 h-4" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Logout confirmation dialog */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black-900/40">
          <div className="bg-white-00 rounded-2xl p-6 shadow-xl max-w-sm w-full mx-4 animate-fade-up">
            <h3 className="text-lg font-bold text-black-900 mb-2">{t('auth.logout.confirmTitle')}</h3>
            <p className="text-sm text-white-500 mb-6">{t('auth.logout.confirmMessage')}</p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="px-4 py-2 text-sm font-medium text-white-500 hover:text-black-900 rounded-lg transition-colors"
              >
                {t('auth.logout.cancel')}
              </button>
              <button
                type="button"
                onClick={async () => {
                  setShowLogoutConfirm(false);
                  try { await logoutApi(); } catch { /* ignore */ }
                  logout();
                  toast.success(t('auth.logout.success'));
                  navigate({ to: '/login' });
                }}
                className="px-4 py-2 text-sm font-medium text-white-00 bg-error-500 hover:bg-error-600 rounded-lg transition-colors"
              >
                {t('auth.logout.confirm')}
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}