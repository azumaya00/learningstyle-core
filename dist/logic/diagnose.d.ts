/**
 * 学習スタイル診断のコアロジック
 * UI非依存でVueやGatsbyから利用可能
 */
export interface Answer {
    questionIndex: number;
    value: number;
}
export interface ScoreMap {
    v: number;
    a: number;
    t: number;
}
export interface DiagnoseResult {
    type: 'v' | 'a' | 't' | 'va' | 'vt' | 'at' | 'all';
    scores: ScoreMap;
    confidence: number;
}
/**
 * 学習スタイルを診断する
 * @param answers 回答配列
 * @returns 診断結果
 */
export declare function diagnose(answers: Answer[]): DiagnoseResult;
