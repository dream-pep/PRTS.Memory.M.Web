'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { operators, operatorClasses, factions, Operator } from '@/lib/data/operators';
import StatusBar from '@/components/Terminal/StatusBar';
import BottomNav from '@/components/Navigation/BottomNav';
import {
  Search,
  Filter,
  Star,
  ChevronDown,
  X,
  Sword,
  Heart,
  Sparkles,
  Crosshair,
  Wand2,
  Shield,
  Zap,
  Flag,
} from 'lucide-react';

const classIcons: Record<string, any> = {
  Guard: Sword,
  Medic: Heart,
  Support: Sparkles,
  Sniper: Crosshair,
  Caster: Wand2,
  Tank: Shield,
  Specialist: Zap,
  Vanguard: Flag,
};

export default function OperatorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedFaction, setSelectedFaction] = useState('all');
  const [selectedOperator, setSelectedOperator] = useState<Operator | null>(null);

  const filteredOperators = operators.filter((op) => {
    const matchesSearch = op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.nameEn.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesClass = selectedClass === 'all' || op.class === selectedClass;
    const matchesFaction = selectedFaction === 'all' || op.faction === selectedFaction;
    return matchesSearch && matchesClass && matchesFaction;
  });

  return (
    <div className="min-h-screen bg-background pb-20">
      <StatusBar />

      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="搜索干员..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-card border border-border rounded-xl text-sm focus:border-primary transition-colors"
              />
            </div>
            <button className="p-2 bg-card border border-border rounded-xl hover:border-primary transition-colors">
              <Filter className="w-5 h-5 text-muted-foreground" />
            </button>
          </div>

          <div className="flex gap-2 mt-3 overflow-x-auto pb-2 scrollbar-hide">
            {operatorClasses.map((cls) => (
              <button
                key={cls.id}
                onClick={() => setSelectedClass(cls.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                  selectedClass === cls.id
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-card text-muted-foreground hover:text-foreground'
                }`}
              >
                {cls.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-md mx-auto px-4 py-4">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-sm text-muted-foreground">
            共 {filteredOperators.length} 名干员
          </span>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {filteredOperators.map((operator, index) => (
            <motion.div
              key={operator.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => setSelectedOperator(operator)}
              className="group cursor-pointer"
            >
              <div className="relative aspect-square rounded-xl bg-gradient-to-br from-card to-secondary overflow-hidden border border-border group-hover:border-primary/50 transition-colors">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl">
                    {operator.id === 'amiya' ? '🐰' :
                     operator.id === 'exusiai' ? '😇' :
                     operator.id === 'silverash' ? '🗡️' :
                     operator.id === 'saria' ? '🛡️' :
                     operator.id === 'siege' ? '👑' :
                     operator.id === 'ifrit' ? '🔥' :
                     operator.id === 'chen' ? '⚔️' :
                     operator.id === 'eyjafjalla' ? '🗼' :
                     operator.id === 'blaze' ? '💥' :
                     operator.id === 'angelina' ? '✨' :
                     operator.id === 'skadi' ? '🌊' :
                     operator.id === 'w' ? '💣' : '❓'}
                  </span>
                </div>

                <div className="absolute top-1 right-1 px-1.5 py-0.5 bg-black/60 rounded text-xs flex items-center gap-0.5">
                  {Array.from({ length: operator.rarity }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent">
                  <div className="text-xs font-medium truncate">{operator.name}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {selectedOperator && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setSelectedOperator(null)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-card rounded-t-3xl border-t border-border"
          >
            <div className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center overflow-hidden">
                  <span className="text-5xl">
                    {selectedOperator.id === 'amiya' ? '🐰' :
                     selectedOperator.id === 'exusiai' ? '😇' :
                     selectedOperator.id === 'silverash' ? '🗡️' :
                     selectedOperator.id === 'saria' ? '🛡️' :
                     selectedOperator.id === 'siege' ? '👑' :
                     selectedOperator.id === 'ifrit' ? '🔥' :
                     selectedOperator.id === 'chen' ? '⚔️' :
                     selectedOperator.id === 'eyjafjalla' ? '🗼' :
                     selectedOperator.id === 'blaze' ? '💥' :
                     selectedOperator.id === 'angelina' ? '✨' :
                     selectedOperator.id === 'skadi' ? '🌊' :
                     selectedOperator.id === 'w' ? '💣' : '❓'}
                  </span>
                  <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/60 rounded text-xs flex">
                    {Array.from({ length: selectedOperator.rarity }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h2 className="text-xl font-bold">{selectedOperator.name}</h2>
                    <button
                      onClick={() => setSelectedOperator(null)}
                      className="p-1 hover:bg-secondary rounded-lg transition-colors"
                    >
                      <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    {(() => {
                      const Icon = classIcons[selectedOperator.class];
                      return Icon ? <Icon className="w-4 h-4 text-primary" /> : null;
                    })()}
                    <span className="text-sm text-muted-foreground">{selectedOperator.class}</span>
                    <span className="text-sm text-muted-foreground">|</span>
                    <span className="text-sm text-muted-foreground">{selectedOperator.faction}</span>
                  </div>

                  <p className="text-sm text-muted-foreground">{selectedOperator.description}</p>
                </div>
              </div>

              {selectedOperator.trait && (
                <div className="mt-4 p-3 bg-secondary/50 rounded-lg">
                  <div className="text-xs font-medium text-primary mb-1">特性</div>
                  <p className="text-sm text-muted-foreground">{selectedOperator.trait}</p>
                </div>
              )}

              {selectedOperator.skill && (
                <div className="mt-3 p-3 bg-secondary/50 rounded-lg">
                  <div className="text-xs font-medium text-accent mb-1">技能</div>
                  <p className="text-sm text-muted-foreground">{selectedOperator.skill}</p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}

      <BottomNav />
    </div>
  );
}
