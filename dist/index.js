/**
 * Learning Style Core Library
 * UI非依存の学習スタイル診断ライブラリ
 * Vue や Gatsby から利用可能
 */
export { diagnose } from './logic/diagnose.js';
// データ
export { default as weights } from './data/weights.json' assert { type: 'json' };
export { default as steps } from './data/steps.json' assert { type: 'json' };
// バージョン情報
export const version = '0.1.0';
