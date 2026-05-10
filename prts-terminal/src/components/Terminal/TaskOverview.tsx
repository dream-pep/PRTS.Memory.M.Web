'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Star, Trophy, Target } from 'lucide-react';

export default function TaskOverview() {
  const tasks = [
    {
      icon: Target,
      label: '每日任务',
      progress: 3,
      total: 4,
      reward: '龙门币 × 20000',
      color: 'text-green-400',
      bgColor: 'bg-green-400/20',
    },
    {
      icon: Trophy,
      label: '周常任务',
      progress: 12,
      total: 15,
      reward: '采购凭证 × 20',
      color: 'text-yellow-400',
      bgColor: 'bg-yellow-400/20',
    },
    {
      icon: Star,
      label: '本周剿灭',
      progress: 800,
      total: 1800,
      reward: '合成玉 × 600',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/20',
    },
  ];

  return (
    <div className="px-4 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">任务概览</h2>
        <button className="text-xs text-primary hover:underline">查看全部</button>
      </div>

      <div className="space-y-3">
        {tasks.map((task, index) => (
          <motion.div
            key={task.label}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-4 rounded-xl bg-card border border-border hover:border-primary/30 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${task.bgColor}`}>
                  <task.icon className={`w-5 h-5 ${task.color}`} />
                </div>
                <div>
                  <div className="text-sm font-medium">{task.label}</div>
                  <div className="text-xs text-muted-foreground">
                    奖励: {task.reward}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm font-bold text-primary">
                  {task.progress}/{task.total}
                </div>
                <div className="text-xs text-muted-foreground">
                  {Math.round((task.progress / task.total) * 100)}%
                </div>
              </div>
            </div>

            <div className="h-2 bg-secondary rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(task.progress / task.total) * 100}%` }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.8 }}
                className={`h-full bg-gradient-to-r ${task.color.replace('text-', 'from-').replace('400', '-500')} to-transparent rounded-full`}
              />
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 p-4 rounded-xl border border-border bg-gradient-to-br from-card to-primary/5"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">本月签到</span>
          <span className="text-xs text-muted-foreground">01/01 - 01/31</span>
        </div>

        <div className="flex justify-between">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-colors ${
                i < 5
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-muted-foreground'
              }`}
            >
              {i + 1}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
