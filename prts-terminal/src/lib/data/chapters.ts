export interface Stage {
  id: string;
  name: string;
  code: string;
  isCleared: boolean;
  stars: 0 | 1 | 2 | 3;
  practice?: boolean;
}

export interface Chapter {
  id: string;
  name: string;
  code: string;
  stages: Stage[];
  isUnlocked: boolean;
  progress: number;
  isMainStory: boolean;
}

export const chapters: Chapter[] = [
  {
    id: 'chapter-0',
    name: '序章',
    code: '第零章',
    isUnlocked: true,
    progress: 100,
    isMainStory: true,
    stages: [
      { id: '0-0', name: '待命', code: '0-0', isCleared: true, stars: 3 },
      { id: '0-1', name: '警戒', code: '0-1', isCleared: true, stars: 3 },
      { id: '0-2', name: '入侵', code: '0-2', isCleared: true, stars: 3 },
    ],
  },
  {
    id: 'chapter-1',
    name: '黑暗时代·上',
    code: '第一章',
    isUnlocked: true,
    progress: 85,
    isMainStory: true,
    stages: [
      { id: '1-1', name: '前进', code: '1-1', isCleared: true, stars: 3 },
      { id: '1-2', name: '遭遇', code: '1-2', isCleared: true, stars: 3 },
      { id: '1-3', name: '防线', code: '1-3', isCleared: true, stars: 3 },
      { id: '1-4', name: '支援', code: '1-4', isCleared: true, stars: 3 },
      { id: '1-5', name: '突进', code: '1-5', isCleared: true, stars: 3 },
      { id: '1-6', name: '战术', code: '1-6', isCleared: true, stars: 3 },
      { id: '1-7', name: '撤离', code: '1-7', isCleared: true, stars: 3 },
      { id: '1-8', name: '目标', code: '1-8', isCleared: true, stars: 3 },
      { id: '1-9', name: '首领', code: '1-9', isCleared: true, stars: 3 },
      { id: '1-10', name: '坚守', code: '1-10', isCleared: true, stars: 3 },
      { id: '1-11', name: '抉择', code: '1-11', isCleared: false, stars: 0 },
    ],
  },
  {
    id: 'chapter-2',
    name: '黑暗时代·下',
    code: '第二章',
    isUnlocked: true,
    progress: 70,
    isMainStory: true,
    stages: [
      { id: '2-1', name: '残翼', code: '2-1', isCleared: true, stars: 3 },
      { id: '2-2', name: '夜袭', code: '2-2', isCleared: true, stars: 3 },
      { id: '2-3', name: '夹击', code: '2-3', isCleared: true, stars: 2 },
      { id: '2-4', name: '据点', code: '2-4', isCleared: true, stars: 3 },
      { id: '2-5', name: '轰炸', code: '2-5', isCleared: true, stars: 3 },
      { id: '2-6', name: '死守', code: '2-6', isCleared: true, stars: 2 },
      { id: '2-7', name: '溃败', code: '2-7', isCleared: false, stars: 0 },
      { id: '2-8', name: '战终', code: '2-8', isCleared: false, stars: 0 },
    ],
  },
  {
    id: 'chapter-3',
    name: '暴行',
    code: '第三章',
    isUnlocked: true,
    progress: 50,
    isMainStory: true,
    stages: [
      { id: '3-1', name: '序曲', code: '3-1', isCleared: true, stars: 3 },
      { id: '3-2', name: '急行', code: '3-2', isCleared: true, stars: 2 },
      { id: '3-3', name: '破局', code: '3-3', isCleared: true, stars: 1 },
      { id: '3-4', name: '截击', code: '3-4', isCleared: false, stars: 0 },
      { id: '3-5', name: '阻截', code: '3-5', isCleared: false, stars: 0 },
      { id: '3-6', name: '阻击', code: '3-6', isCleared: false, stars: 0 },
      { id: '3-7', name: '激战', code: '3-7', isCleared: false, stars: 0 },
      { id: '3-8', name: '终局', code: '3-8', isCleared: false, stars: 0 },
    ],
  },
  {
    id: 'annihilation',
    name: '剿灭作战',
    code: '剿灭',
    isUnlocked: true,
    progress: 33,
    isMainStory: false,
    stages: [
      { id: 'ann-1', name: '切尔诺伯格', code: 'PRTS-剿灭-01', isCleared: true, stars: 3 },
      { id: 'ann-2', name: '龙门郊区', code: 'PRTS-剿灭-02', isCleared: true, stars: 2 },
      { id: 'ann-3', name: '龙门外环', code: 'PRTS-剿灭-03', isCleared: false, stars: 0 },
      { id: 'ann-4', name: '工业区', code: 'PRTS-剿灭-04', isCleared: false, stars: 0 },
    ],
  },
];

export const materialStages = [
  { id: 'ls-1', name: '物资运输', code: 'LS-1', type: 'LS', isCleared: true },
  { id: 'ls-2', name: '物资运输', code: 'LS-2', type: 'LS', isCleared: true },
  { id: 'ls-3', name: '物资运输', code: 'LS-3', type: 'LS', isCleared: true },
  { id: 'ls-4', name: '物资运输', code: 'LS-4', type: 'LS', isCleared: true },
  { id: 'ls-5', name: '物资运输', code: 'LS-5', type: 'LS', isCleared: true },
  { id: 'ls-6', name: '物资运输', code: 'LS-6', type: 'LS', isCleared: false },
  { id: 'ca-1', name: '战术演习', code: 'CA-1', type: 'CA', isCleared: true },
  { id: 'ca-2', name: '战术演习', code: 'CA-2', type: 'CA', isCleared: true },
  { id: 'ca-3', name: '战术演习', code: 'CA-3', type: 'CA', isCleared: true },
  { id: 'ca-4', name: '战术演习', code: 'CA-4', type: 'CA', isCleared: true },
  { id: 'ca-5', name: '战术演习', code: 'CA-5', type: 'CA', isCleared: false },
  { id: 'ap-1', name: '资源保障', code: 'AP-1', type: 'AP', isCleared: true },
  { id: 'ap-2', name: '资源保障', code: 'AP-2', type: 'AP', isCleared: true },
  { id: 'ap-3', name: '资源保障', code: 'AP-3', type: 'AP', isCleared: true },
  { id: 'ap-4', name: '资源保障', code: 'AP-4', type: 'AP', isCleared: false },
  { id: 'ap-5', name: '资源保障', code: 'AP-5', type: 'AP', isCleared: false },
  { id: 'sk-1', name: '技能演练', code: 'SK-1', type: 'SK', isCleared: true },
  { id: 'sk-2', name: '技能演练', code: 'SK-2', type: 'SK', isCleared: true },
  { id: 'sk-3', name: '技能演练', code: 'SK-3', type: 'SK', isCleared: true },
  { id: 'sk-4', name: '技能演练', code: 'SK-4', type: 'SK', isCleared: false },
  { id: 'sk-5', name: '技能演练', code: 'SK-5', type: 'SK', isCleared: false },
];

export const events = [
  {
    id: 'event-1',
    name: '生于黑夜',
    description: '活动进行中',
    startDate: '2025-01-01',
    endDate: '2025-01-15',
    isActive: true,
    stages: 8,
  },
  {
    id: 'event-2',
    name: '危机合约',
    description: '常驻活动',
    startDate: '常驻',
    endDate: '',
    isActive: false,
    stages: 15,
  },
];
