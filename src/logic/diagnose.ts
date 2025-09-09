/**
 * 学習スタイル診断のコアロジック
 * UI非依存でVueやGatsbyから利用可能
 */

import weightsJson from '../data/weights.json' assert { type: 'json' };

export interface Answer {
  questionIndex: number;
  value: number; // 1-5のスコア（1: めったにない, 5: いつもそうだ）
}

export interface ScoreMap {
  v: number; // 視覚
  a: number; // 聴覚
  t: number; // 触覚・運動感覚
}

export interface DiagnoseResult {
  type: 'v' | 'a' | 't' | 'va' | 'vt' | 'at' | 'all';
  scores: ScoreMap;
  confidence: number; // 0-1の信頼度
}

/**
 * 学習スタイルを診断する
 * @param answers 回答配列
 * @returns 診断結果
 */
export function diagnose(answers: Answer[]): DiagnoseResult {
  // スコアを集計
  const scores = calculateScores(answers);
  
  // 判定ロジック
  const result = determineType(scores);
  
  return result;
}

/**
 * 回答からスコアを計算
 * @param answers 回答配列
 * @returns スコアマップ
 */
function calculateScores(answers: Answer[]): ScoreMap {
  const scores: ScoreMap = { v: 0, a: 0, t: 0 };
  
  // 各回答に対してスコアを加算
  for (const answer of answers) {
    const weights = getWeightsForQuestion(answer.questionIndex);
    scores.v += answer.value * weights.v;
    scores.a += answer.value * weights.a;
    scores.t += answer.value * weights.t;
  }
  
  return scores;
}

/**
 * 質問インデックスに対応する重みを取得
 * @param questionIndex 質問インデックス
 * @returns 重みマップ
 */
function getWeightsForQuestion(questionIndex: number): ScoreMap {
  const w = (weightsJson as Record<string, Partial<ScoreMap>>)[String(questionIndex)];
  return {
    v: w?.v ?? 0,
    a: w?.a ?? 0,
    t: w?.t ?? 0
  };
}

/**
 * スコアから学習タイプを判定
 * @param scores スコアマップ
 * @returns 診断結果
 */
function determineType(scores: ScoreMap): DiagnoseResult {
  const { v, a, t } = scores;
  const maxScore = Math.max(v, a, t);
  const arr = [v, a, t];
  const maxCount = arr.filter(s => s === maxScore).length;
  
  // コピーしてソート（副作用防止）
  const sorted = [...arr].sort((x, y) => y - x);
  const confidence = sorted[0] > 0 ? (sorted[0] - sorted[1]) / sorted[0] : 0;
  
  // 全部同点の場合
  if (maxCount === 3) {
    return {
      type: 'all',
      scores,
      confidence: 0
    };
  }
  
  // 2種同点の場合
  if (maxCount === 2) {
    if (v === maxScore && a === maxScore) {
      return { type: 'va', scores, confidence };
    }
    if (v === maxScore && t === maxScore) {
      return { type: 'vt', scores, confidence };
    }
    if (a === maxScore && t === maxScore) {
      return { type: 'at', scores, confidence };
    }
  }
  
  // 単独最高の場合
  if (v === maxScore) {
    return { type: 'v', scores, confidence };
  }
  if (a === maxScore) {
    return { type: 'a', scores, confidence };
  }
  if (t === maxScore) {
    return { type: 't', scores, confidence };
  }
  
  // フォールバック（通常は発生しない）
  return {
    type: 'all',
    scores,
    confidence: 0
  };
}
