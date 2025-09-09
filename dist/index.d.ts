/**
 * Learning Style Core Library
 * UI非依存の学習スタイル診断ライブラリ
 * Vue や Gatsby から利用可能
 */
export type { Answer, ScoreMap, DiagnoseResult } from './logic/diagnose.js';
export { diagnose } from './logic/diagnose.js';
export { default as weights } from './data/weights.json';
export { default as steps } from './data/steps.json';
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
export declare const version = "0.1.0";
