/**
 * Learning Style Core Library
 * UI非依存の学習スタイル診断ライブラリ
 * Vue や Gatsby から利用可能
 */

// 診断ロジック
export type { Answer, ScoreMap, DiagnoseResult } from './logic/diagnose.js';
export { diagnose } from './logic/diagnose.js';

// データ
export { default as weights } from './data/weights.json' assert { type: 'json' };
export { default as steps } from './data/steps.json' assert { type: 'json' };

// 型定義
export interface Step {
  id: number;
  text: string;
  category: 'visual' | 'auditory' | 'tactile';
}

export interface Weight {
  v: number;
  a: number;
  t: number;
}

// バージョン情報
export const version = '0.1.0';
