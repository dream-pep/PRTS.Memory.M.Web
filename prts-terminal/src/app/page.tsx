'use client';

import { motion } from 'framer-motion';
import StatusBar from '@/components/Terminal/StatusBar';
import Header from '@/components/Terminal/Header';
import MenuGrid from '@/components/Terminal/MenuGrid';
import TaskOverview from '@/components/Terminal/TaskOverview';
import BottomNav from '@/components/Navigation/BottomNav';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />
      
      <main className="max-w-md mx-auto">
        <Header />
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="px-4 mb-4"
        >
          <div className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-primary/10 via-card to-accent/10 border border-primary/20">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <span className="text-2xl">🎖️</span>
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium">欢迎回来，博士</div>
              <div className="text-xs text-muted-foreground">博士等级 Lv.120</div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">1,234</div>
              <div className="text-xs text-muted-foreground">合成玉</div>
            </div>
          </div>
        </motion.div>

        <MenuGrid />
        
        <TaskOverview />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="px-4 py-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold">最新资讯</h2>
            <button className="text-xs text-primary hover:underline">更多</button>
          </div>

          <div className="space-y-3">
            {[
              {
                title: '「生于黑夜」活动现已开启',
                time: '2小时前',
                type: '活动',
                typeColor: 'bg-primary/20 text-primary',
              },
              {
                title: '干员「号角」即将加入干员预告',
                time: '5小时前',
                type: '情报',
                typeColor: 'bg-blue-500/20 text-blue-400',
              },
              {
                title: '危机合约「赝波行动」即将开启',
                time: '1天前',
                type: '公告',
                typeColor: 'bg-yellow-500/20 text-yellow-400',
              },
            ].map((news, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-1 ${news.typeColor} text-xs rounded-full`}>
                    {news.type}
                  </span>
                  <span className="text-xs text-muted-foreground">{news.time}</span>
                </div>
                <div className="text-sm font-medium">{news.title}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>

      <BottomNav />
    </div>
  );
}
