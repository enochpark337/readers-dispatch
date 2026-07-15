// types.ts
// Reader's Dispatch — 공통 타입 정의

import type { Category } from './sources';

/** RSS에서 파싱해온 기사 하나를 정규화한 형태 */
export interface Article {
  id: string;            // guid 기반 고유 id (없으면 link로 대체)
  outletId: string;      // 'bbc' | 'guardian' | 'donga' | 'khan'
  outletNameKo: string;  // UI 표시용 언론사명
  category: Category;
  title: string;
  summary: string;       // RSS description — 커스텀 디자인 적용 대상 (본문 전체 아님)
  link: string;          // 원문 링크 — "원문 보기" 버튼에 사용
  publishedAt: string;   // ISO 8601
  isRead: boolean;
}

/** localStorage에 저장되는 구독 상태 */
export interface SubscriptionState {
  subscribedOutletIds: string[];   // 구독 중인 언론사 id 목록
  selectedCategory: Category | 'all';
  fontChoice: FontOption;
  readArticleIds: string[];        // 읽음 처리된 기사 id 목록
}

export type FontOption = 'serif-classic' | 'sans-modern' | 'serif-modern';

export const DEFAULT_SUBSCRIPTION_STATE: SubscriptionState = {
  subscribedOutletIds: ['bbc', 'guardian', 'donga', 'khan'], // 기본값: 전체 구독
  selectedCategory: 'all',
  fontChoice: 'serif-classic',
  readArticleIds: [],
};