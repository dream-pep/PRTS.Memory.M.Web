'use client';

import { motion } from 'framer-motion';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import { ShoppingCart, Gift, Star, Package, Ticket, CreditCard } from 'lucide-react';

const storeItems = [
  {
    id: 1,
    name: '月卡',
    price: 30,
    icon: '📅',
    description: '每日领取合成玉',
    tag: '热门',
    tagColor: 'bg-red-500/20 text-red-400',
  },
  {
    id: 2,
    name: '首充双倍',
    price: 6,
    icon: '💎',
    description: '购买额外赠送',
    tag: '特惠',
    tagColor: 'bg-yellow-500/20 text-yellow-400',
  },
  {
    id: 3,
    name: '月礼包',
    price: 168,
    icon: '🎁',
    description: '包含大量资源',
    tag: '推荐',
    tagColor: 'bg-green-500/20 text-green-400',
  },
  {
    id: 4,
    name: '组合礼包',
    price: 98,
    icon: '📦',
    description: '多种道具组合',
    tag: '',
    tagColor: '',
  },
];

const tabs = [
  { id: 'all', label: '全部', icon: Package },
  { id: 'headhunting', label: '寻访', icon: Star },
  { id: 'monthly', label: '月卡', icon: Ticket },
  { id: 'gift', label: '礼包', icon: Gift },
];

export default function StorePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />
      
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <h1 className="text-lg font-bold">商店</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 bg-primary/20 rounded-full text-sm text-primary font-medium">
                余额: 1,234
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                className="px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 bg-card border border-border hover:border-primary/50"
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-gradient-to-br from-yellow-500/10 via-card to-orange-500/10 border border-yellow-500/20 mb-4"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-3xl">🪙</span>
            <div className="flex-1">
              <div className="text-sm text-muted-foreground">可用余额</div>
              <div className="text-2xl font-bold text-yellow-400">1,234 合成玉</div>
            </div>
          </div>
          <button className="w-full py-3 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-xl font-medium flex items-center justify-center gap-2">
            <CreditCard className="w-5 h-5" />
            购买合成玉
          </button>
        </motion.div>

        <div className="mb-4">
          <h2 className="text-sm font-medium text-muted-foreground mb-3">推荐商品</h2>
          <div className="space-y-3">
            {storeItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center text-3xl">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium">{item.name}</span>
                      {item.tag && (
                        <span className={`px-2 py-0.5 ${item.tagColor} text-xs rounded-full`}>
                          {item.tag}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{item.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">¥{item.price}</div>
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className="mt-2 px-4 py-1 bg-primary text-primary-foreground rounded-lg text-sm font-medium"
                    >
                      购买
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-card border border-border">
          <h3 className="text-sm font-medium mb-3">商店说明</h3>
          <div className="space-y-2 text-xs text-muted-foreground">
            <p>• 购买前请确认您的网络连接稳定</p>
            <p>• 支付成功后，物品将直接发放到您的账户</p>
            <p>• 如遇支付问题，请联系客服处理</p>
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
