---
title: "[PortSwigger] SQL injection - Lab 이름"
description: 한 줄 요약
pubDate: 2026-12-06
category: web-security
sub: portswigger
tags: [sqli]
lab:
  name: Lab 이름 그대로
  level: apprentice # apprentice | practitioner | expert
  url: https://portswigger.net/web-security/
draft: true
---

## Lab 목표

Lab 설명을 내 말로 요약. 무엇을 달성하면 풀리는가.

## 배경 개념

필요한 개념 짧게. 자세한 건 [개념 글](/blog/web-security/dreamhack/...) 링크.

## 정찰

어디가 입력 지점인지, 어떤 요청이 오가는지 (Burp 화면).

```http
GET /filter?category=Gifts HTTP/2
```

## 공격

시도한 순서대로. 실패한 시도도 적기.

```
' OR 1=1--
```

## 왜 되는가

서버에서 실제로 실행됐을 쿼리/코드를 추측해서 설명.

```sql
SELECT * FROM products WHERE category = '' OR 1=1--' AND released = 1
```

## 대응 방안

- 개발자 입장에서 어떻게 막아야 하는지

## 배운 점

- 
