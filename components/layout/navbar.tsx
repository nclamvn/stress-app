'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Target, BarChart3, MessageCircle, Stethoscope, Sprout, User, LogOut, Settings, Award, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { AuthModal } from '@/components/auth';

interface NavItem {
  href: string;
  label: string;
  Icon: LucideIcon;
}

interface MockUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: '/missions', label: 'Nhiệm vụ', Icon: Target },
  { href: '/assessment', label: 'Khảo sát', Icon: BarChart3 },
  { href: '/chat', label: 'Trò chuyện', Icon: MessageCircle },
  { href: '/experts', label: 'Chuyên gia', Icon: Stethoscope },
];

export function Navbar() {
  const pathname = usePathname() || '';
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [user, setUser] = useState<MockUser | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load user from localStorage on mount (client-side only)
  useEffect(() => {
    setMounted(true);
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    setShowUserMenu(false);
  };

  const handleAuthSuccess = (newUser: MockUser) => {
    setUser(newUser);
  };

  // Get user initials
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 md:top-0 md:bottom-auto md:border-b md:border-t-0">
        <div className="max-w-4xl mx-auto px-4">
          {/* Desktop Header */}
          <div className="hidden md:flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Sprout className="w-6 h-6 text-primary-500" />
              <span className="font-heading font-semibold text-primary-600">
                Stress Relief
              </span>
            </Link>

            <div className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.Icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-playful text-sm font-medium transition-colors',
                      pathname.startsWith(item.href)
                        ? 'bg-primary-100 text-primary-700'
                        : 'text-gray-600 hover:bg-gray-100'
                    )}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Link>
                );
              })}
            </div>

            <div className="relative flex items-center gap-2">
              {!mounted ? (
                <div className="p-2">
                  <User className="w-5 h-5 text-gray-600" />
                </div>
              ) : user ? (
                <>
                  <button
                    onClick={() => setShowUserMenu(!showUserMenu)}
                    className="flex items-center gap-2 p-1.5 pr-3 rounded-full hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-sm font-medium">
                      {getInitials(user.name)}
                    </div>
                    <span className="text-sm font-medium text-gray-700 max-w-[100px] truncate">
                      {user.name}
                    </span>
                  </button>

                  {/* User dropdown menu */}
                  {showUserMenu && (
                    <>
                      <div
                        className="fixed inset-0 z-40"
                        onClick={() => setShowUserMenu(false)}
                      />
                      <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                        <div className="px-4 py-3 border-b border-gray-100">
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500 truncate">{user.email}</p>
                        </div>
                        <Link
                          href="/dashboard"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <BarChart3 className="w-4 h-4" />
                          <span>Dashboard</span>
                        </Link>
                        <Link
                          href="/badges"
                          onClick={() => setShowUserMenu(false)}
                          className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors"
                        >
                          <Award className="w-4 h-4" />
                          <span>Huy hiệu</span>
                        </Link>
                        <button
                          className="flex items-center gap-3 px-4 py-2.5 text-gray-700 hover:bg-gray-50 transition-colors w-full"
                        >
                          <Settings className="w-4 h-4" />
                          <span>Cài đặt</span>
                        </button>
                        <div className="border-t border-gray-100 mt-2 pt-2">
                          <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 px-4 py-2.5 text-red-600 hover:bg-red-50 transition-colors w-full"
                          >
                            <LogOut className="w-4 h-4" />
                            <span>Đăng xuất</span>
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                >
                  <User className="w-5 h-5 text-gray-600" />
                </button>
              )}
            </div>
          </div>

          {/* Mobile Bottom Nav */}
          <div className="flex md:hidden items-center justify-around py-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.Icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex flex-col items-center gap-1 px-3 py-2 rounded-playful transition-colors min-w-[60px]',
                    pathname.startsWith(item.href)
                      ? 'text-primary-600'
                      : 'text-gray-500'
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              );
            })}
            {/* User icon for mobile */}
            <button
              onClick={() => mounted && user ? setShowUserMenu(!showUserMenu) : setShowAuthModal(true)}
              className={cn(
                'flex flex-col items-center gap-1 px-3 py-2 rounded-playful transition-colors min-w-[60px]',
                mounted && user ? 'text-primary-600' : 'text-gray-500'
              )}
            >
              {mounted && user ? (
                <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-[10px] font-medium">
                  {getInitials(user.name)}
                </div>
              ) : (
                <User className="w-5 h-5" />
              )}
              <span className="text-xs font-medium">{mounted && user ? 'Tài khoản' : 'Đăng nhập'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={handleAuthSuccess}
      />
    </>
  );
}
