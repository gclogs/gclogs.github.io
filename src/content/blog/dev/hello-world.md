---
title: 기술 블로그를 시작하며
description: 왜 블로그를 시작했고, 앞으로 어떤 글을 쓸지 정리해 봤습니다.
pubDate: 2026-12-06
category: dev
tags: [blog, astro, github-pages]
---

## 왜 블로그인가

초심자로서 웹 보안부터 차근차근 공부합니다. 드림핵으로 개념을 잡고, PortSwigger에서 직접 공격해 보며 기록합니다.

공부한 내용은 시간이 지나면 흐려집니다. 글로 정리하면 내가 무엇을 정확히 알고, 무엇을 모르는지 드러납니다.
그리고 그 기록이 쌓이면 자연스럽게 포트폴리오가 됩니다.

## 앞으로 쓸 글

| 카테고리 | 내용 |
| --- | --- |
| 웹 보안 / 개념 | 드림핵으로 공부한 웹 보안 개념 정리 |
| 웹 보안 / 실습 | PortSwigger Web Security Academy Lab 풀이 |
| Mini LLM / 개념 | 직접 만드는 LLM에 사용한 개념 |
| Mini LLM / 수학 | 그 개념을 수식으로 유도하기 |
| 양자보안 | 양자컴퓨팅, PQC, QKD |
| 게임개발 | 엔진, 게임 로직, 개발 일지 |
| 기술글 | 개발 도구, 트러블슈팅 |

## 이 블로그는

- [Astro](https://astro.build)로 만들고 GitHub Pages로 배포합니다.
- 글은 마크다운으로 쓰고 `git push` 하면 GitHub Actions가 자동으로 배포합니다.

```bash
git add .
git commit -m "새 글"
git push
```
