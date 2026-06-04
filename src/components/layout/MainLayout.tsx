import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { slideUp } from '@/utils/animations';
import Header from './Header';
import Sidebar from './Sidebar';
import ScrollVignette from './ScrollVignette';

interface MainLayoutProps {
  children: React.ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-background p-4 text-foreground">
      <div className="mx-auto max-w-[1600px]">
        {/* Header — separate floating card, sticky */}
        <Header />

        <div className="mt-4 flex gap-4">
          {/* Sidebar — separate floating card, sticky; mobile floating bottom bar */}
          <Sidebar
            mobileOpen={mobileSidebarOpen}
            onMobileClose={() => setMobileSidebarOpen(false)}
            onMobileOpen={() => setMobileSidebarOpen(true)}
          />

          <main className="min-w-0 flex-1 pb-24 lg:pb-0">
            <motion.div
              key={location.pathname}
              variants={slideUp}
              initial="hidden"
              animate="visible"
              className="w-full"
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>

      <ScrollVignette />
    </div>
  );
}
