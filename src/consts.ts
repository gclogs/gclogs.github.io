export const SITE_TITLE = 'gclogs';
export const SITE_DESCRIPTION = '웹 보안을 공부하고, Mini LLM을 만들며 배운 것들을 기록하는 기술 블로그';
export const AUTHOR = 'gclogs';
export const GITHUB_URL = 'https://github.com/gclogs';

type Sub = { label: string; desc: string };
type Category = { label: string; desc: string; subs?: Record<string, Sub> };

export const CATEGORIES = {
  'web-security': {
    label: '웹 보안',
    desc: '개념을 잡고, 워게임과 PortSwigger로 직접 공격해 보기',
    subs: {
      concept: { label: '개념', desc: '해킹에 필요한 컴퓨터과학과 웹 보안 개념 정리' },
      wargame: { label: '워게임', desc: '드림핵 등 워게임 문제 풀이' },
      portswigger: { label: '실습 (PortSwigger)', desc: 'Web Security Academy Lab 모의해킹 풀이' },
    },
  },
  'mini-llm': {
    label: 'Mini LLM',
    desc: '작은 언어 모델을 직접 만들며 쓴 개념과 수학',
    subs: {
      concept: { label: '개념', desc: '사용한 개념이 무엇이고 왜 필요한지' },
      math: { label: '수학', desc: '수식으로 유도하고 증명해 보기' },
    },
  },
  quantum: { label: '양자보안', desc: '양자컴퓨팅, PQC, QKD 등 양자 시대의 보안' },
  gamedev: { label: '게임개발', desc: '엔진, 게임 로직, 개발 일지' },
  dev: { label: '기술글', desc: '개발 도구, 트러블슈팅, 그 밖의 기록' },
} as const satisfies Record<string, Category>;

export type CategoryKey = keyof typeof CATEGORIES;
export const CATEGORY_KEYS = Object.keys(CATEGORIES) as [CategoryKey, ...CategoryKey[]];

export function getSubs(category: CategoryKey): Record<string, Sub> {
  return (CATEGORIES[category] as Category).subs ?? {};
}

export function categoryPath(category: string, sub?: string) {
  return sub ? `/categories/${category}/${sub}/` : `/categories/${category}/`;
}

export const LAB_LEVELS = {
  apprentice: 'Apprentice',
  practitioner: 'Practitioner',
  expert: 'Expert',
} as const;
