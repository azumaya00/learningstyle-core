# Learning Style Core

学習スタイル診断のコアライブラリ - UI非依存のTypeScriptライブラリ

## 概要

Learning Style Coreは、学習スタイル診断のロジック部分を独立したライブラリとして提供します。VueやGatsbyなどのフロントエンドフレームワークから利用可能で、UIの実装に依存しない診断機能を提供します。

## 特徴

- **UI非依存**: フロントエンドフレームワークに依存しない純粋なTypeScriptライブラリ
- **Vue & Gatsby対応**: 両方のフレームワークから利用可能
- **TypeScript**: 完全な型安全性を提供
- **軽量**: 最小限の依存関係で高速動作

## インストール

GitHub Packagesからインストール：

```bash
npm install @azumaya00/learningstyle-core
```

## 使用方法

### 基本的な使用例

```typescript
import { diagnose, questionMeta, type Answer } from '@azumaya00/learningstyle-core';

// 回答データの準備
const answers: Answer[] = [
  { questionIndex: 0, value: 5 }, // いつもそうだ
  { questionIndex: 1, value: 3 }, // 時々そうだ
  { questionIndex: 2, value: 1 }, // めったにない
  // ... 他の回答
];

// 診断実行
const result = diagnose(answers);

console.log(result.type); // 'v', 'a', 't', 'va', 'vt', 'at', 'all'
console.log(result.scores); // { v: 15, a: 8, t: 12 }
console.log(result.confidence); // 0.8 (信頼度)
```

### Vue.jsでの使用例

```typescript
import { diagnose, type Answer } from '@azumaya00/learningstyle-core';

export default {
  data() {
    return {
      answers: [] as Answer[],
      result: null
    }
  },
  methods: {
    submitAnswers() {
      this.result = diagnose(this.answers);
    }
  }
}
```

### Gatsbyでの使用例

```typescript
import { diagnose, questionMeta, type Answer } from '@azumaya00/learningstyle-core';

// 診断ロジック
const processAnswers = (answers: Answer[]) => {
  return diagnose(answers);
};
```

## API リファレンス

### `diagnose(answers: Answer[]): DiagnoseResult`

学習スタイルを診断します。

**パラメータ:**
- `answers`: 回答配列

**戻り値:**
- `type`: 診断結果タイプ ('v' | 'a' | 't' | 'va' | 'vt' | 'at' | 'all')
- `scores`: 各タイプのスコア
- `confidence`: 診断の信頼度 (0-1)

### `Answer`

```typescript
interface Answer {
  questionIndex: number; // 質問のインデックス (0-23)
  value: number;         // 回答値 (1-5)
}
```

### `DiagnoseResult`

```typescript
interface DiagnoseResult {
  type: 'v' | 'a' | 't' | 'va' | 'vt' | 'at' | 'all';
  scores: {
    v: number; // 視覚スコア
    a: number; // 聴覚スコア
    t: number; // 触覚・運動感覚スコア
  };
  confidence: number; // 信頼度 (0-1)
}
```

### `questionMeta`

質問のメタデータ配列。各質問には以下の情報が含まれます：

```typescript
interface QuestionMeta {
  id: number;
  category: 'visual' | 'auditory' | 'tactile';
}
```

**注意**: 質問文（text）はUI側で管理されます。このライブラリは診断ロジックのみを提供します。

## 診断ロジック

1. **スコア計算**: 各回答に対して重み付けされたスコアを計算
2. **タイプ判定**:
   - 最多スコアが2種同点 → 複合タイプ (va/vt/at)
   - 全部同点 → all
   - それ以外 → 単独タイプ (v/a/t)
3. **信頼度計算**: 最大スコアと次点の差から信頼度を算出

## 開発

```bash
# 依存関係のインストール
npm install

# ビルド
npm run build

# 型チェック
npx tsc --noEmit
```

## ライセンス

UNLICENSED

## 作者

rie
