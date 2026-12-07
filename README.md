# gclogs.github.io

웹 보안 · Mini LLM · 양자보안 · 게임개발 기술 블로그. [Astro](https://astro.build) + GitHub Pages.

## 로컬 실행

```bash
npm install
npm run dev     # http://localhost:4321
```

## 카테고리

| category | sub | 폴더 | 내용 |
| --- | --- | --- | --- |
| `web-security` | `concept` | `web-security/concept/` | 해킹에 필요한 개념 정리 |
| `web-security` | `wargame` | `web-security/wargame/` | 드림핵 등 워게임 풀이 |
| `web-security` | `portswigger` | `web-security/portswigger/` | PortSwigger Lab 풀이 |
| `mini-llm` | `concept` | `mini-llm/concept/` | 사용한 개념 |
| `mini-llm` | `math` | `mini-llm/math/` | 수학적 유도 |
| `quantum` | | `quantum/` | 양자보안 |
| `gamedev` | | `gamedev/` | 게임개발 |
| `dev` | | `dev/` | 기술글 |

카테고리 수정은 `src/consts.ts`

## 새 글 쓰기

1. `templates/` 에서 맞는 템플릿을 `src/content/blog/<폴더>/<영문-슬러그>.md` 로 복사
2. frontmatter 수정 후 본문 작성. 블로그에 보이는 제목은 파일 이름이 아니라 `title` (한글로 쓰기)
3. `draft: true` 면 로컬에서만 보임. 공개할 때 지우기
4. `git push` 하면 자동 배포

수식은 `$인라인$`, `$$블록$$` (KaTeX)
