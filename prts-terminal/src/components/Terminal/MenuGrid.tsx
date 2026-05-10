'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Sword,
  Heart,
  Sparkles,
  Crosshair,
  Wand2,
  Building2,
  ShoppingCart,
  Users,
  Map,
  Gamepad2,
} from 'lucide-react';

const menuItems = [
  {
    icon: Sword,
    label: '作战',
    href: '/combat',
    description: '任务关卡',
    color: 'from-red-500/20 to-orange-500/20',
    iconColor: 'text-red-400',
  },
  {
    icon: Users,
    label: '干员',
    href: '/operators',
    description: '档案总览',
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: Sparkles,
    label: '公招',
    href: '/recruit',
    description: '公开招募',
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: 'text-purple-400',
  },
  {
    icon: Building2,
    label: '基建',
    href: '/base',
    description: '设施管理',
    color: 'from-green-500/20 to-emerald-500/20',
    iconColor: 'text-green-400',
  },
  {
    icon: ShoppingCart,
    label: '商店',
    href: '/store',
    description: '商城补给',
    color: 'from-yellow-500/20 to-amber-500/20',
    iconColor: 'text-yellow-400',
  },
  {
    icon: Map,
    label: '仓库',
    href: '/warehouse',
    description: '物资存储',
    color: 'from-indigo-500/20 to-violet-500/20',
    iconColor: 'text-indigo-400',
  },
];

export default function MenuGrid() {
  return (
    <div className="px-4 py-6">
      <div className="grid grid-cols-3 gap-3">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1, duration: 0.3 }}
          >
            <Link href={item.href}>
              <div className="group relative p-4 rounded-xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-1">
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`} />

                <div className="relative z-10 flex flex-col items-center gap-2">
                  <item.icon className={`w-8 h-8 ${item.iconColor} group-hover:scale-110 transition-transform duration-300`} />

                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                      {item.label}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {item.description}
                    </div>
                  </div>
                </div>

                <div className="absolute top-2 right-2 w-2 h-2 bg-primary/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/20"
      >
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Gamepad2 className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">活动进行中</span>
          </div>
          <span className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full">
            生于黑夜
          </span>
        </div>

        <p className="text-xs text-muted-foreground mb-3">
          参与活动获取限定奖励，活动将于01月15日结束
        </p>

        <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
          <div className="h-full w-3/4 bg-gradient-to-r from-primary to-accent rounded-full" />
        </div>

        <div className="flex justify-between mt-2 text-xs text-muted-foreground">
          <span>进度 75%</span>
          <span>剩余 5天</span>
        </div>
      </motion.div>
    </div>
  );
}
