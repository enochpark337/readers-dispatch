// sources.ts
// Reader's Dispatch — 언론사별 카테고리 RSS 소스 정의
// Phase 1에서 생존 검증 완료 (2026.07.15 기준)

export type Category =
  | 'world'      // 세계/국제
  | 'business'   // 경제/비즈니스
  | 'technology' // 기술
  | 'politics'   // 정치
  | 'society'    // 사회
  | 'culture';   // 문화

export interface FeedSource {
  id: string;           // 고유 id (예: 'bbc-world')
  outletId: string;     // 언론사 id (예: 'bbc')
  category: Category;
  url: string;
  labelKo: string;      // UI에 표시할 한글 라벨
}

export interface Outlet {
  id: string;
  name: string;
  nameKo: string;
  homepage: string;
}

// ── 언론사 목록 ──────────────────────────────────────

export const OUTLETS: Outlet[] = [
  { id: 'bbc', name: 'BBC', nameKo: 'BBC', homepage: 'https://www.bbc.com' },
  { id: 'guardian', name: 'The Guardian', nameKo: '가디언', homepage: 'https://www.theguardian.com' },
  { id: 'donga', name: 'Dong-A Ilbo', nameKo: '동아일보', homepage: 'https://www.donga.com' },
  { id: 'khan', name: 'Kyunghyang Shinmun', nameKo: '경향신문', homepage: 'https://www.khan.co.kr' },
];

// ── 피드 목록 (검증된 주소만) ──────────────────────────

export const FEED_SOURCES: FeedSource[] = [
  // BBC — 3종 모두 fetch 검증 완료
  { id: 'bbc-world', outletId: 'bbc', category: 'world', labelKo: '세계',
    url: 'https://feeds.bbci.co.uk/news/world/rss.xml' },
  { id: 'bbc-business', outletId: 'bbc', category: 'business', labelKo: '비즈니스',
    url: 'https://feeds.bbci.co.uk/news/business/rss.xml' },
  { id: 'bbc-technology', outletId: 'bbc', category: 'technology', labelKo: '기술',
    url: 'https://feeds.bbci.co.uk/news/technology/rss.xml' },

  // Guardian — 브라우저 직접 검증 완료
  { id: 'guardian-world', outletId: 'guardian', category: 'world', labelKo: '세계',
    url: 'https://www.theguardian.com/world/rss' },
  { id: 'guardian-business', outletId: 'guardian', category: 'business', labelKo: '비즈니스',
    url: 'https://www.theguardian.com/uk/business/rss' },
  { id: 'guardian-technology', outletId: 'guardian', category: 'technology', labelKo: '기술',
    url: 'https://www.theguardian.com/uk/technology/rss' },

  // 동아일보 — 브라우저 직접 검증 완료
  { id: 'donga-politics', outletId: 'donga', category: 'politics', labelKo: '정치',
    url: 'https://rss.donga.com/politics.xml' },
  { id: 'donga-business', outletId: 'donga', category: 'business', labelKo: '경제',
    url: 'https://rss.donga.com/economy.xml' },
  { id: 'donga-society', outletId: 'donga', category: 'society', labelKo: '사회',
    url: 'https://rss.donga.com/national.xml' },
  { id: 'donga-world', outletId: 'donga', category: 'world', labelKo: '국제',
    url: 'https://rss.donga.com/international.xml' },
  { id: 'donga-culture', outletId: 'donga', category: 'culture', labelKo: '문화',
    url: 'https://rss.donga.com/culture.xml' },

  // 경향신문 — 신규 주소로 검증 완료 (_news.xml 패턴)
  { id: 'khan-politics', outletId: 'khan', category: 'politics', labelKo: '정치',
    url: 'https://www.khan.co.kr/rss/rssdata/politic_news.xml' },
  { id: 'khan-business', outletId: 'khan', category: 'business', labelKo: '경제',
    url: 'https://www.khan.co.kr/rss/rssdata/economy_news.xml' },
  { id: 'khan-society', outletId: 'khan', category: 'society', labelKo: '사회',
    url: 'https://www.khan.co.kr/rss/rssdata/society_news.xml' },
  { id: 'khan-world', outletId: 'khan', category: 'world', labelKo: '국제',
    url: 'https://www.khan.co.kr/rss/rssdata/kh_world.xml' },
  { id: 'khan-culture', outletId: 'khan', category: 'culture', labelKo: '문화',
    url: 'https://www.khan.co.kr/rss/rssdata/culture_news.xml' },
];

// ── 헬퍼 함수 ────────────────────────────────────────

/** 특정 언론사의 피드만 가져오기 */
export function getFeedsByOutlet(outletId: string): FeedSource[] {
  return FEED_SOURCES.filter((f) => f.outletId === outletId);
}

/** 특정 카테고리의 피드만 가져오기 */
export function getFeedsByCategory(category: Category): FeedSource[] {
  return FEED_SOURCES.filter((f) => f.category === category);
}

/** 구독 중인 언론사 × 선택된 카테고리 조합으로 피드 필터링 */
export function getFilteredFeeds(
  subscribedOutletIds: string[],
  selectedCategory: Category | 'all'
): FeedSource[] {
  return FEED_SOURCES.filter((f) => {
    const outletMatch = subscribedOutletIds.includes(f.outletId);
    const categoryMatch = selectedCategory === 'all' || f.category === selectedCategory;
    return outletMatch && categoryMatch;
  });
}