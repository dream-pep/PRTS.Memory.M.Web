'use client';

import { motion } from 'framer-motion';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import { Building2, Zap, Factory, Droplets, Wrench } from 'lucide-react';

const facilities = [
  { icon: Zap, name: '发电站', level: 5, color: 'from-yellow-500/20 to-orange-500/20', textColor: 'text-yellow-400' },
  { icon: Factory, name: '制造站', level: 5, color: 'from-blue-500/20 to-cyan-500/20', textColor: 'text-blue-400' },
  { icon: Droplets, name: '加工站', level: 4, color: 'from-purple-500/20 to-pink-500/20', textColor: 'text-purple-400' },
  { icon: Building2, name: '宿舍', level: 5, color: 'from-green-500/20 to-emerald-500/20', textColor: 'text-green-400' },
  { icon: Wrench, name: '训练室', level: 3, color: 'from-red-500/20 to-orange-500/20', textColor: 'text-red-400' },
];

export default function BasePage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Building2 className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold">基建</h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-gradient-to-br from-primary/10 via-card to-accent/10 border border-primary/20 mb-4"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-muted-foreground">当前状态</span>
            <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs rounded-full">运作中</span>
          </div>
          <div className="flex justify-between text-center">
            <div>
              <div className="text-2xl font-bold text-primary">2,450</div>
              <div className="text-xs text-muted-foreground">订单进度</div>
            </div>
            <div>
              <div className="text-2xl font-bold">87%</div>
              <div className="text-xs text-muted-foreground">宿舍气氛</div>
            </div>
            <div>
              <div className="text-2xl font-bold">5</div>
              <div className="text-xs text-muted-foreground">干员心情</div>
            </div>
          </div>
        </motion.div>

        <div className="space-y-3">
          {facilities.map((facility, index) => (
            <motion.div
              key={facility.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl ${facility.color}`}>
                  <facility.icon className={`w-6 h-6 ${facility.textColor}`} />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{facility.name}</div>
                  <div className="text-xs text-muted-foreground">等级 {facility.level}</div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-primary">运作中</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
