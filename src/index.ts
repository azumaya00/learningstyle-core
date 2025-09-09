/**
 * Learning Style Core Library
 * UI非依存の学習スタイル診断ライブラリ
 * Vue や Gatsby から利用可能
 */

// 診断ロジック
export { diagnose } from './logic/diagnose.js';
export { Answer, DiagnoseResult, ScoreMap } from './logic/diagnose.js';

// データ
export { default as weights } from './data/weights.js';
export { default as questionMeta } from './data/questions.meta.js';

// 型定義
export interface QuestionMeta {
  id: number;
  category: 'visual' | 'auditory' | 'tactile';
}

export interface Weight {
  v: number;
  a: number;
  t: number;
}

// バージョン情報
export const version = '0.1.0';
