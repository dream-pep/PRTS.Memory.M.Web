'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Terminal, Building2, Package, ShoppingBag } from 'lucide-react';

const navItems = [
  { icon: Home, label: '首页', href: '/' },
  { icon: Terminal, label: '终端', href: '/combat' },
  { icon: Building2, label: '基建', href: '/base' },
  { icon: Package, label: '仓库', href: '/warehouse' },
  { icon: ShoppingBag, label: '商店', href: '/store' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-lg border-t border-border z-50">
      <div className="max-w-md mx-auto px-2">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || 
              (item.href !== '/' && pathname.startsWith(item.href));

            return (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileTap={{ scale: 0.9 }}
                  className={`relative flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                    isActive
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute inset-0 bg-primary/10 rounded-xl"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}

                  <div className="relative z-10">
                    <item.icon className={`w-6 h-6 ${isActive ? 'drop-shadow-lg' : ''}`} />
                    
                    {isActive && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"
                      />
                    )}
                  </div>

                  <span className="relative z-10 text-xs font-medium">
                    {item.label}
                  </span>

                  {isActive && (
                    <motion.div
                      layoutId="activeDot"
                      className="absolute bottom-0 w-8 h-0.5 bg-primary rounded-full"
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    />
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="h-safe-area-inset-bottom bg-background" />
    </nav>
  );
}
