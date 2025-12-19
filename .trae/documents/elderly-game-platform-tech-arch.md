## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[本地存储]
  B --> D[游戏引擎]
  
  subgraph "前端层"
    B
    D[中国象棋引擎]
    E[中国麻将引擎]
    F[五子棋引擎]
    G[跳棋引擎]
  end
  
  subgraph "数据层"
    C[浏览器本地存储]
  end
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + TailwindCSS@3 + Vite
- **初始化工具**: vite-init
- **游戏引擎**: 纯JavaScript实现的游戏逻辑引擎
- **状态管理**: React Context + useReducer
- **路由**: React Router@6
- **UI组件**: 自定义组件库(大字体、高对比度)
- **部署**: Cloudflare Pages (纯静态部署)

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| / | 首页，游戏列表和导航 |
| /game/chess | 中国象棋游戏页面 |
| /game/mahjong | 中国麻将游戏页面 |
| /game/gomoku | 五子棋游戏页面 |
| /game/chinese-checkers | 跳棋游戏页面 |
| /user | 用户中心页面 |
| /leaderboard | 排行榜页面 |
| /settings | 设置页面(字体大小、主题等) |

## 4. 核心数据模型

### 4.1 本地存储数据结构

```typescript
// 用户数据
interface UserData {
  id: string;
  nickname: string;
  avatar: string;
  registeredAt: number;
  gameStats: GameStatistics;
}

// 游戏统计
interface GameStatistics {
  chess: GameStat;
  mahjong: GameStat;
  gomoku: GameStat;
  chineseCheckers: GameStat;
}

interface GameStat {
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  bestScore: number;
}

// 游戏记录
interface GameRecord {
  id: string;
  gameType: 'chess' | 'mahjong' | 'gomoku' | 'chineseCheckers';
  result: 'win' | 'loss' | 'draw';
  score: number;
  playedAt: number;
  duration: number;
}
```

### 4.2 响应式设计策略 (移动端优先)
- **核心策略**：采用 Mobile-First (移动端优先) 设计理念，首先确保在手机端 (Portrait & Landscape) 的完美体验，然后通过 Tailwind CSS 的断点 (`md`, `lg`) 适配平板和桌面端。
- **断点规划**：
  - Default: < 768px (手机竖屏/横屏)，单列布局，全屏游戏区域。
  - `md`: >= 768px (平板)，适度增加内边距，优化导航栏展示。
  - `lg`: >= 1024px (桌面)，限制最大宽度 (Max-width container)，保持大字体和大触控区域，背景增加纹理或装饰，防止界面过于拉伸。
- **触控优化**：
  - 最小点击区域：44x44px (遵循 WCAG 标准)。
  - 避免悬停交互 (Hover)，改用点击反馈 (Active state)。
  - 禁用双击缩放 (`touch-action: manipulation`)。

## 5. 游戏引擎架构

### 5.1 中国象棋引擎
```typescript
interface ChessEngine {
  // 棋盘状态
  board: ChessPiece[][];
  currentPlayer: 'red' | 'black';
  gameStatus: 'playing' | 'check' | 'checkmate' | 'draw';
  
  // 核心方法
  movePiece(from: Position, to: Position): MoveResult;
  getValidMoves(position: Position): Position[];
  isValidMove(from: Position, to: Position): boolean;
  undoMove(): void;
  getGameState(): GameState;
}
```

### 5.2 中国麻将引擎
```typescript
interface MahjongEngine {
  // 游戏状态
  players: Player[];
  currentPlayer: number;
  wall: Tile[];
  discardPile: Tile[];
  
  // 核心方法
  drawTile(): Tile;
  discardTile(tile: Tile): void;
  canWin(tiles: Tile[]): boolean;
  canPong(tiles: Tile[], discard: Tile): boolean;
  canChow(tiles: Tile[], discard: Tile): boolean;
  canKong(tiles: Tile[], discard: Tile): boolean;
}
```

### 5.3 五子棋引擎
```typescript
interface GomokuEngine {
  board: number[][];
  currentPlayer: number;
  winner: number | null;
  
  placePiece(row: number, col: number): boolean;
  checkWin(row: number, col: number): boolean;
  getBoardState(): number[][];
  resetGame(): void;
}
```

### 5.4 跳棋引擎
```typescript
interface ChineseCheckersEngine {
  board: number[][];
  players: Player[];
  currentPlayer: number;
  
  getValidMoves(piece: Position): Position[];
  movePiece(from: Position, to: Position): boolean;
  checkWin(player: number): boolean;
  getBoardState(): BoardState;
}
```

## 6. 组件架构

### 6.1 核心组件
```
src/
├── components/
│   ├── common/
│   │   ├── LargeButton/     # 大按钮组件
│   │   ├── GameCard/        # 游戏卡片
│   │   ├── ScoreBoard/      # 记分板
│   │   └── Timer/           # 计时器
│   ├── games/
│   │   ├── ChessBoard/      # 象棋棋盘
│   │   ├── MahjongTable/    # 麻将桌
│   │   ├── GomokuBoard/     # 五子棋棋盘
│   │   └── ChineseCheckersBoard/ # 跳棋棋盘
│   └── layout/
│       ├── Header/          # 顶部导航
│       ├── Footer/          # 底部操作栏
│       └── GameLayout/      # 游戏页面布局
├── engines/
│   ├── ChessEngine.ts       # 象棋引擎
│   ├── MahjongEngine.ts     # 麻将引擎
│   ├── GomokuEngine.ts      # 五子棋引擎
│   └── ChineseCheckersEngine.ts # 跳棋引擎
├── hooks/
│   ├── useGameState.ts      # 游戏状态管理
│   ├── useLocalStorage.ts   # 本地存储
│   └── useSound.ts          # 音效控制
├── utils/
│   ├── constants.ts         # 常量定义
│   ├── helpers.ts           # 工具函数
│   └── validators.ts        # 验证函数
└── types/
    ├── game.ts              # 游戏相关类型
    └── user.ts              # 用户相关类型
```

## 7. 性能优化策略

### 7.1 代码分割
- 按游戏类型进行代码分割
- 懒加载游戏引擎
- 预加载核心资源

### 7.2 渲染优化
- 使用React.memo优化组件重渲染
- 虚拟化长列表(如排行榜)
- Canvas渲染复杂棋盘

### 7.3 存储优化
- 游戏状态本地缓存
- 图片资源压缩和WebP格式
- Service Worker缓存策略

## 8. 部署配置

### 8.1 Cloudflare Pages配置
```toml
# wrangler.toml
name = "elderly-game-platform"
main = "dist/index.html"
compatibility_date = "2024-01-01"

[build]
command = "npm run build"

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy = "strict-origin-when-cross-origin"

[[headers]]
  for = "*.js"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"

[[headers]]
  for = "*.css"
  [headers.values]
    Cache-Control = "public, max-age=31536000, immutable"
```

### 8.2 构建优化
- 启用Gzip压缩
- 资源预加载
- PWA支持(可选)