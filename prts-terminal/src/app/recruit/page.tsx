'use client';

import { motion } from 'framer-motion';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import { Search, Star, RefreshCw } from 'lucide-react';

export default function RecruitPage() {
  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />
      <div className="max-w-md mx-auto px-4 py-6">
        <div className="text-center py-12">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center"
          >
            <Search className="w-12 h-12 text-purple-400" />
          </motion.div>
          <h2 className="text-2xl font-bold mb-2">公开招募</h2>
          <p className="text-muted-foreground mb-6">招募干员，获取新的助手</p>
          
          <div className="p-6 rounded-xl bg-card border border-border mb-4">
            <div className="grid grid-cols-3 gap-4 mb-4">
              {['高级资深干员', '资深干员', '普通干员'].map((tag, i) => (
                <motion.button
                  key={tag}
                  whileTap={{ scale: 0.95 }}
                  className={`p-3 rounded-lg border transition-colors ${
                    i === 0 ? 'bg-purple-500/20 border-purple-500/50' : 'bg-secondary/50 border-border'
                  }`}
                >
                  <div className="text-xs font-medium">{tag}</div>
                </motion.button>
              ))}
            </div>
            
            <motion.button
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold flex items-center justify-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              开始招募
            </motion.button>
          </div>

          <p className="text-xs text-muted-foreground">
            招募凭证: 128
          </p>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
