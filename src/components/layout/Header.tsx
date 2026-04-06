import { useEffect, useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faChevronDown } from '@fortawesome/free-solid-svg-icons';
import { useAuthStore } from '@/stores/auth.store';
import { cn } from '@/lib/utils';

/** Gravatar supports SHA-256 hashes */
async function sha256(message: string): Promise<string> {
  const msgBuffer = new TextEncoder().encode(message);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function useGravatarUrl(email: string | undefined, size = 80) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    if (!email) return;
    const trimmed = email.trim().toLowerCase();
    sha256(trimmed).then((hash) => {
      setUrl(`https://www.gravatar.com/avatar/${hash}?s=${size}&d=mp`);
    });
  }, [email, size]);
  return url;
}

export default function Header() {
  const user = useAuthStore((s) => s.user);

  const gravatarUrl = useGravatarUrl(user?.email);

  return (
    <header className="w-full bg-white-00 border-b border-white-100 font-sans h-14">
      <div className="flex items-center justify-end h-full px-6">
        {/* Right side actions */}
        <div className="flex items-center space-x-5">
          {/* Notification Bell */}
          <button className="relative text-white-400 hover:text-black-900 transition-colors">
            <FontAwesomeIcon icon={faBell} className="w-5 h-5" />
            <span className="absolute -top-1.5 -right-1.5 flex h-4 w-5 items-center justify-center rounded-full bg-error-500 text-[9px] font-bold text-white-00 border-2 border-white-00">
              99+
            </span>
          </button>

          {/* User Profile */}
          <div className="flex items-center space-x-3 cursor-pointer">
            <img
              src={gravatarUrl}
              alt={user?.name ?? 'User'}
              className={cn(
                'w-9 h-9 rounded-full border border-white-200 object-cover bg-white-100',
              )}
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