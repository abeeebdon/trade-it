'use client';
import { NAV } from './data';
import { useAppDispatch, useAppSelector } from '@/hooks/store/store';
import Link from 'next/link';
import { ChevronLast, LogOut } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import LogoutModal from './LogoutModal';
import { logout } from '@/store/auth/auth.slice';
import JompShopLogo from '@/assets/JompShopIcon';
import useColorScheme from '@/hooks/useColorScheme';
import { logoutAction } from '@/features/authentication/components/helper';
import { cn } from '@/lib/cn';

NAV.super_admin = NAV.admin;

export default function Sidebar() {
  const isDark = useColorScheme();
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAppSelector((state) => state.auth);
  const [hideLabel, setHideLabel] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<{
    label: string;
    top: number;
  } | null>(null);
  const items = NAV[user?.role ?? 'admin'] || NAV.exporter;
  const [loading, setLoading] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const dispatch = useAppDispatch();
  const handlelogout = () => {
    setLoading(true);
    setTimeout(() => {
      logoutFn();
      setLoading(false);
    }, 2000);
  };
  const logoutFn = async () => {
    await logoutAction();
    dispatch(logout());
    router.push('/login');
  };

  return (
    <>
      <aside
        className={`relative top-0 h-screen overflow-y-auto hide-scrollbar hidden md:flex bg-bg border-r border-secondary/20 flex-col z-40 ${hideLabel ? 'w-20' : 'max-w-60'}`}
      >
        <div className="px-4 py-5  flex items-center gap-2">
          <JompShopLogo
            primaryColor={isDark ? 'white' : '#31005C'}
            secondaryColor={isDark ? '#EFA005' : '#EFA005'}
            width={40}
            height={40}
            className=""
          />
          <button
            onClick={() => {
              setHoveredItem(null);
              setHideLabel((prev) => !prev);
            }}
            className="absolute cursor-pointer block -right-1 z-50 top-20 bg-bg border border-secondary/30 rounded-full p-1 shadow"
          >
            <ChevronLast
              size={16}
              className={cn(
                'transition-transform duration-300',
                !hideLabel && 'rotate-180',
              )}
            />
          </button>
          {!hideLabel && (
            <div className="hidden md:flex flex-col ">
              <span className="font-bold  text-secondary tracking-wider text-xl">
                JOMPSHOP
              </span>
              <span className="text-xs ml-0.5   dark:text-[#1A7A6E] text-[#4a2e8a]  font-mono">
                EXPORT OS v1.1
              </span>
            </div>
          )}
        </div>

        <nav className="flex-1   py-4 overflow-y-auto">
          {items.map((item) => {
            const Icon = item.icon;
            const isActive = item.to === pathname;
            return (
              <div key={item.to} className="relative">
                <Link
                  href={item.to}
                  onMouseEnter={(event) => {
                    if (!hideLabel) return;
                    const rect = event.currentTarget.getBoundingClientRect();
                    setHoveredItem({
                      label: item.label,
                      top: rect.top + rect.height / 2,
                    });
                  }}
                  onMouseLeave={() => setHoveredItem(null)}
                  className={`flex items-center gap-3 px-4  py-3 border-l-2 ${
                    isActive
                      ? 'border-[#C9922A] bg-primary-dim/50 text-[#C9922A]'
                      : 'border-transparent text-muted hover:text-text hover:bg-secondary/20'
                  }`}
                >
                  {<Icon size={18} />}
                  {!hideLabel && (
                    <span className="hidden md:block text-muted text-[13px] font-medium tracking-wide">
                      {item.label}
                    </span>
                  )}
                </Link>
              </div>
            );
          })}
          <div className="px-3 py-3">
            <button
              onClick={() => setShowLogoutModal(true)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded text-muted hover:text-text hover:bg-secondary/50 text-[12px] transition-colors"
            >
              <LogOut size={16} />
              {!hideLabel && <span className="hidden md:inline">Sign out</span>}
            </button>
          </div>
        </nav>

        <LogoutModal
          open={showLogoutModal}
          onConfirm={handlelogout}
          onClose={() => setShowLogoutModal(false)}
          loading={loading}
        />
      </aside>
      {hideLabel && hoveredItem && (
        <p
          style={{ top: hoveredItem.top }}
          className="pointer-events-none fixed left-20 z-9999 -translate-y-1/2 whitespace-nowrap rounded border border-border bg-bg px-2 py-1 text-xs text-text shadow"
        >
          {hoveredItem.label}
        </p>
      )}
    </>
  );
}
