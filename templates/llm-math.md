---
title: "[Mini LLM 수학] Scaled Dot-Product Attention 유도"
description: 한 줄 요약
pubDate: 2026-12-06
category: mini-llm
sub: math
tags: [attention, softmax, linear-algebra]
draft: true
---

## 표기법

| 기호 | 의미 | shape |
| --- | --- | --- |
| $Q$ | Query | $T \times d_k$ |
| $K$ | Key | $T \times d_k$ |

## 정의

$$
\mathrm{Attention}(Q, K, V) = \mathrm{softmax}\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

## 유도

왜 $\sqrt{d_k}$ 로 나누는가? $q, k$ 의 각 성분이 평균 0, 분산 1 이면

$$
\mathrm{Var}(q \cdot k) = \sum_{i=1}^{d_k} \mathrm{Var}(q_i k_i) = d_k
$$

## 숫자로 확인

작은 예시로 직접 계산.

## 코드로 검증

```python
import torch
```

## 직관적 해석

수식이 의미하는 바를 말로 다시.
