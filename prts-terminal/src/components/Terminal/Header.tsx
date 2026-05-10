'use client';

import { motion } from 'framer-motion';
import { Bot } from 'lucide-react';

export default function Header() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="relative px-6 py-8 text-center overflow-hidden"
    >
      <div className="absolute inset-0 prts-gradient opacity-50"></div>

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Bot className="w-8 h-8 text-primary animate-pulse-glow" />
          <h1 className="text-2xl font-bold terminal-text text-primary">
            PRTS
          </h1>
        </div>

        <p className="text-xs text-muted-foreground tracking-widest uppercase">
          Process Reformed Tactical System
        </p>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ delay: 0.5, duration: 1 }}
          className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mt-4"
        />

        <div className="mt-4 flex items-center justify-center gap-2">
          <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
          <span className="text-xs text-muted-foreground">系统在线</span>
        </div>
      </div>
    </motion.div>
  );
}
