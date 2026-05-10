'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { chapters, Chapter, Stage } from '@/lib/data/chapters';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import {
  ChevronRight,
  Star,
  Lock,
  Map,
  Sword,
  Target,
  Gift,
  Zap,
  ChevronDown,
} from 'lucide-react';

const tabs = [
  { id: 'main', label: '主线剧情', icon: Map },
  { id: 'annihilation', label: '剿灭作战', icon: Sword },
  { id: 'material', label: '物资准备', icon: Gift },
  { id: 'event', label: '活动关卡', icon: Zap },
];

export default function CombatPage() {
  const [activeTab, setActiveTab] = useState('main');
  const [expandedChapter, setExpandedChapter] = useState<string | null>('chapter-1');

  const mainChapters = chapters.filter((c) => c.isMainStory);
  const annihilationChapters = chapters.filter((c) => !c.isMainStory);

  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />

      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-primary" />
            <h1 className="text-lg font-bold">作战终端</h1>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-4">
        {activeTab === 'main' && (
          <div className="space-y-4">
            {mainChapters.map((chapter, chapterIndex) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: chapterIndex * 0.1 }}
                className="rounded-xl bg-card border border-border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">{chapterIndex + 1}</span>
                      </div>
                      {!chapter.isUnlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                          <Lock className="w-5 h-5 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium">{chapter.code}</div>
                      <div className="text-lg font-bold">{chapter.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm text-primary font-medium">{chapter.progress}%</div>
                      <div className="text-xs text-muted-foreground">进度</div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedChapter === chapter.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                </button>

                {expandedChapter === chapter.id && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-border"
                  >
                    <div className="p-4 grid grid-cols-3 gap-2">
                      {chapter.stages.map((stage, stageIndex) => (
                        <motion.button
                          key={stage.id}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: stageIndex * 0.05 }}
                          className={`relative p-3 rounded-lg border transition-all ${
                            stage.isCleared
                              ? 'bg-primary/10 border-primary/30 hover:border-primary'
                              : 'bg-secondary/50 border-border hover:border-muted'
                          }`}
                        >
                          <div className="text-xs font-medium mb-1">{stage.code}</div>
                          <div className="text-xs text-muted-foreground truncate">{stage.name}</div>
                          
                          <div className="flex justify-center gap-0.5 mt-2">
                            {[1, 2, 3].map((star) => (
                              <Star
                                key={star}
                                className={`w-3 h-3 ${
                                  star <= stage.stars
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'annihilation' && (
          <div className="space-y-4">
            {annihilationChapters.map((chapter, index) => (
              <motion.div
                key={chapter.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl bg-card border border-border overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedChapter(expandedChapter === chapter.id ? null : chapter.id)
                  }
                  className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center">
                      <Sword className="w-6 h-6 text-red-400" />
                    </div>
                    <div className="text-left">
                      <div className="text-sm font-medium text-red-400">剿灭作战</div>
                      <div className="text-lg font-bold">{chapter.name}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-sm text-primary font-medium">{chapter.progress}%</div>
                      <div className="text-xs text-muted-foreground">进度</div>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedChapter === chapter.id ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    </motion.div>
                  </div>
                </button>

                {expandedChapter === chapter.id && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-border"
                  >
                    <div className="p-4 space-y-2">
                      {chapter.stages.map((stage, stageIndex) => (
                        <motion.button
                          key={stage.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: stageIndex * 0.05 }}
                          className={`w-full p-3 rounded-lg border flex items-center justify-between transition-all ${
                            stage.isCleared
                              ? 'bg-red-500/10 border-red-500/30 hover:border-red-500'
                              : 'bg-secondary/50 border-border hover:border-muted'
                          }`}
                        >
                          <div>
                            <div className="text-sm font-medium">{stage.code}</div>
                            <div className="text-xs text-muted-foreground">{stage.name}</div>
                          </div>

                          <div className="flex items-center gap-2">
                            <div className="flex gap-0.5">
                              {[1, 2, 3].map((star) => (
                                <Star
                                  key={star}
                                  className={`w-3 h-3 ${
                                    star <= stage.stars
                                      ? 'text-yellow-400 fill-yellow-400'
                                      : 'text-muted-foreground'
                                  }`}
                                />
                              ))}
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground" />
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'material' && (
          <div className="space-y-4">
            {['LS', 'CA', 'AP', 'SK'].map((type, index) => (
              <motion.div
                key={type}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-xl bg-card border border-border overflow-hidden"
              >
                <div className="p-4 bg-gradient-to-r from-primary/10 to-transparent border-b border-border">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-muted-foreground">
                        {type === 'LS' ? '物资运输' : type === 'CA' ? '战术演习' : type === 'AP' ? '资源保障' : '技能演练'}
                      </div>
                      <div className="text-lg font-bold">{type}-1 至 {type}-6</div>
                    </div>
                    <Gift className="w-8 h-8 text-primary" />
                  </div>
                </div>

                <div className="p-4 grid grid-cols-3 gap-2">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <motion.button
                      key={i}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.2 + i * 0.05 }}
                      className={`p-3 rounded-lg border transition-all ${
                        i < 5
                          ? 'bg-primary/10 border-primary/30 hover:border-primary'
                          : 'bg-secondary/50 border-border hover:border-muted'
                      }`}
                    >
                      <div className="text-xs font-medium">{type}-{i + 1}</div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {activeTab === 'event' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-xl bg-gradient-to-br from-primary/20 via-card to-accent/20 border border-primary/30 overflow-hidden"
          >
            <div className="p-6 text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <Zap className="w-8 h-8 text-primary-foreground" />
              </div>
              <div className="text-sm text-primary font-medium mb-2">活动进行中</div>
              <div className="text-2xl font-bold mb-2">生于黑夜</div>
              <p className="text-sm text-muted-foreground mb-4">
                参与活动获取限定奖励和干员
              </p>
              <div className="flex justify-center gap-2">
                <button className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  前往参与
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
