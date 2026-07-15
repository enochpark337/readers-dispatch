// subscriptionStorage.ts
// Reader's Dispatch — 구독 상태 localStorage 어댑터
// (나중에 클라우드 저장으로 확장할 경우, 동일한 인터페이스로 GoogleDriveAdapter를 만들어 교체)

import { DEFAULT_SUBSCRIPTION_STATE, type SubscriptionState, type FontOption } from './types';
import type { Category } from './sources';

const STORAGE_KEY = 'readers-dispatch:subscription-state';

/** 저장된 구독 상태 불러오기 (없으면 기본값 반환) */
export function loadSubscriptionState(): SubscriptionState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SUBSCRIPTION_STATE;
    const parsed = JSON.parse(raw) as SubscriptionState;
    // 필드 누락 대비 기본값과 병합 (스키마 변경 시에도 안전하게)
    return { ...DEFAULT_SUBSCRIPTION_STATE, ...parsed };
  } catch (err) {
    console.error('구독 상태를 불러오는 중 오류:', err);
    return DEFAULT_SUBSCRIPTION_STATE;
  }
}

/** 구독 상태 전체 저장 */
export function saveSubscriptionState(state: SubscriptionState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('구독 상태를 저장하는 중 오류:', err);
  }
}

/** 특정 언론사 구독 토글 (구독 ↔ 해지) */
export function toggleOutletSubscription(outletId: string): SubscriptionState {
  const current = loadSubscriptionState();
  const isSubscribed = current.subscribedOutletIds.includes(outletId);
  const next: SubscriptionState = {
    ...current,
    subscribedOutletIds: isSubscribed
      ? current.subscribedOutletIds.filter((id) => id !== outletId)
      : [...current.subscribedOutletIds, outletId],
  };
  saveSubscriptionState(next);
  return next;
}

/** 카테고리 필터 변경 */
export function setSelectedCategory(category: Category | 'all'): SubscriptionState {
  const current = loadSubscriptionState();
  const next: SubscriptionState = { ...current, selectedCategory: category };
  saveSubscriptionState(next);
  return next;
}

/** 폰트 선택 변경 */
export function setFontChoice(font: FontOption): SubscriptionState {
  const current = loadSubscriptionState();
  const next: SubscriptionState = { ...current, fontChoice: font };
  saveSubscriptionState(next);
  return next;
}

/** 기사 읽음 처리 */
export function markArticleAsRead(articleId: string): SubscriptionState {
  const current = loadSubscriptionState();
  if (current.readArticleIds.includes(articleId)) return current;
  const next: SubscriptionState = {
    ...current,
    readArticleIds: [...current.readArticleIds, articleId],
  };
  saveSubscriptionState(next);
  return next;
}

/** 전체 초기화 (설정 화면의 "초기화" 버튼용) */
export function resetSubscriptionState(): SubscriptionState {
  saveSubscriptionState(DEFAULT_SUBSCRIPTION_STATE);
  return DEFAULT_SUBSCRIPTION_STATE;
}