'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { themes, Theme } from '@/lib/data/themes';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import {
  Settings,
  Palette,
  Bot,
  Image,
  Info,
  ChevronRight,
  Check,
  Moon,
  Sun,
  Sparkles,
  Globe,
} from 'lucide-react';

export default function SettingsPage() {
  const [currentTheme, setCurrentTheme] = useState('default');
  const [currentAssistant, setCurrentAssistant] = useState('Amiya');
  const [showThemeSelector, setShowThemeSelector] = useState(false);

  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />

      <div className="max-w-md mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <Settings className="w-6 h-6 text-primary" />
          <h1 className="text-xl font-bold">设置中心</h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="rounded-xl bg-card border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Palette className="w-4 h-4" />
                界面设置
              </div>
            </div>

            <button
              onClick={() => setShowThemeSelector(!showThemeSelector)}
              className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg"
                  style={{ backgroundColor: themes[currentTheme as keyof typeof themes].colors.primary }}
                />
                <div className="text-left">
                  <div className="text-sm font-medium">界面主题</div>
                  <div className="text-xs text-muted-foreground">
                    {themes[currentTheme as keyof typeof themes].name}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            {showThemeSelector && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                className="p-4 border-t border-border bg-secondary/30"
              >
                <div className="grid grid-cols-2 gap-3">
                  {Object.values(themes).map((theme) => (
                    <button
                      key={theme.id}
                      onClick={() => {
                        setCurrentTheme(theme.id);
                        setShowThemeSelector(false);
                      }}
                      className={`relative p-4 rounded-xl border transition-all ${
                        currentTheme === theme.id
                          ? 'border-primary bg-primary/10'
                          : 'border-border hover:border-primary/50'
                      }`}
                    >
                      <div
                        className="w-full h-16 rounded-lg mb-2"
                        style={{
                          background: `linear-gradient(135deg, ${theme.colors.primary} 0%, ${theme.colors.secondary} 100%)`,
                        }}
                      />
                      <div className="text-xs font-medium">{theme.name}</div>
                      <div className="text-xs text-muted-foreground truncate">{theme.description}</div>
                      {currentTheme === theme.id && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors border-t border-border">
              <div className="flex items-center gap-3">
                <Bot className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-sm font-medium">首页助理</div>
                  <div className="text-xs text-muted-foreground">阿米娅</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors border-t border-border">
              <div className="flex items-center gap-3">
                <Image className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-sm font-medium">场景选择</div>
                  <div className="text-xs text-muted-foreground">视野</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="rounded-xl bg-card border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Settings className="w-4 h-4" />
                系统设置
              </div>
            </div>

            <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors">
              <div className="flex items-center gap-3">
                <Moon className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-sm font-medium">夜间模式</div>
                  <div className="text-xs text-muted-foreground">跟随系统设置</div>
                </div>
              </div>
              <div className="w-12 h-6 bg-primary/20 rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-primary rounded-full" />
              </div>
            </button>

            <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors border-t border-border">
              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-sm font-medium">语言</div>
                  <div className="text-xs text-muted-foreground">简体中文</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <button className="w-full p-4 flex items-center justify-between hover:bg-secondary/30 transition-colors border-t border-border">
              <div className="flex items-center gap-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <div className="text-left">
                  <div className="text-sm font-medium">音效</div>
                  <div className="text-xs text-muted-foreground">系统提示音</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="rounded-xl bg-card border border-border overflow-hidden">
            <div className="p-4 border-b border-border">
              <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <Info className="w-4 h-4" />
                系统信息
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">版本号</span>
                <span className="text-sm font-medium">2.3.0</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">构建号</span>
                <span className="text-sm font-medium">2025.01.01</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">终端类型</span>
                <span className="text-sm font-medium">PRTS-N</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">服务端状态</span>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-green-400">在线</span>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-border">
              <div className="text-center text-xs text-muted-foreground mb-4">
                © 2025 Hypergryph All Rights Reserved
              </div>
              <button className="w-full py-3 bg-primary/10 text-primary rounded-xl font-medium hover:bg-primary/20 transition-colors">
                检查更新
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      <BottomNav />
    </div>
  );
}
