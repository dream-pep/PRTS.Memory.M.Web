'use client';

import { motion } from 'framer-motion';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import { Package, Grid3X3, List, Search, Filter } from 'lucide-react';

const materials = [
  { id: 1, name: '龙门币', count: 123456, icon: '💰', type: 'currency' },
  { id: 2, name: '合成玉', count: 2468, icon: '💎', type: 'currency' },
  { id: 3, name: '作战记录', count: 520, icon: '📋', type: 'material' },
  { id: 4, name: '技巧概要', count: 88, icon: '📖', type: 'material' },
  { id: 5, name: '源石', count: 42, icon: '💎', type: 'material' },
  { id: 6, name: '采购凭证', count: 256, icon: '🎫', type: 'token' },
];

export default function WarehousePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />
      
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-bold">仓库</h1>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 bg-card border border-border rounded-lg">
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button className="p-2 bg-card border border-border rounded-lg">
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="搜索物资..."
              className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-xl text-sm"
            />
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-4">
        <div className="grid grid-cols-2 gap-3">
          {materials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="text-xs text-muted-foreground capitalize">{item.type}</div>
                </div>
              </div>
              <div className="text-lg font-bold text-primary">
                {item.count.toLocaleString()}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/20">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium">仓库容量</span>
            <span className="text-sm text-primary font-medium">68/100</span>
          </div>
          <div className="h-2 bg-secondary rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '68%' }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
            />
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
