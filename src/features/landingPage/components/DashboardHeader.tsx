'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { Menu } from 'lucide-react';

import JompsShopLogoDark from '@/assets/JompshopLogoDark';
import JompsShopLogo from '@/assets/jompshop_logo';
import ThemeToggle from '@/components/buttons/ToggleButton';
import useColorScheme from '@/hooks/useColorScheme';
import { useAppSelector } from '@/hooks/store/store';
import DashboardSidebar from './DashboardSidebar';

const DashboardHeader = () => {
  const router = useRouter();
  const { user } = useAppSelector((state) => state.auth);
  const [showSidebar, setShowSidebar] = useState(false);
  const isDark: boolean = useColorScheme();

  return (
    <>
      {/* Desktop */}
      <header className="fixed top-0 right-5 z-30 hidden w-fit items-center justify-end gap-2 rounded-full px-4 py-2 backdrop-blur md:flex">
        <ThemeToggle />
        <button
          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#C9922A]/40 text-xs font-bold text-primary"
          onClick={() => router.push('/profile')}
          aria-label="Profile"
        >
          {user?.fullName?.[0] || 'H'}
        </button>
      </header>

      {/* Mobile */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-between border-b border-[#1A7A6E]/15 bg-bg/80 px-4 py-3 backdrop-blur md:hidden">
        {isDark ? (
          <JompsShopLogoDark width={120} />
        ) : (
          <JompsShopLogo width={120} />
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.85 }}
            onClick={() => setShowSidebar(true)}
            aria-label="Open menu"
          >
            <Menu className="cursor-pointer text-muted" />
          </motion.button>
        </div>
      </header>

      <DashboardSidebar
        openSidebar={showSidebar}
        setOpenSideBar={setShowSidebar}
      />
    </>
  );
};

export default DashboardHeader;
