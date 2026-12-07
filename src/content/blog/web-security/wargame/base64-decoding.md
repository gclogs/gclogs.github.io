---
title: "[워게임] Base64 인코딩된 데이터를 디코딩하기"
description: Base64가 무엇이고 어떻게 동작하는지 이해하고, 인코딩된 문자열을 디코딩해 플래그를 찾는다
pubDate: 2026-12-06
category: web-security
sub: wargame
tags: [base64, encoding, wargame]
source:
  name: "Dreamhack 워게임 - Base64 디코딩"
  url: https://dreamhack.io/wargame/challenges/3137
draft: true
---

드림핵 워게임에서 가장 기초적인 문제 중 하나로, Base64[^base64]로 인코딩된 문자열을 디코딩해서 플래그를 찾으면 해결되는 문제이다.

## 인코딩이란?

Base64를 알기 위해선 먼저 인코딩을 알아야 한다.
인코딩[^encoding]은 **정해진 규칙에 따라 데이터를 다른 표현 형태로 바꾸는 작업**이다.
중요한 건 규칙이 공개되어 있다는 점이다. 규칙만 알면 누구나 원래 데이터로 되돌릴 수 있다.

비유를 들자면 모스 부호와 같다.
"SOS"를 `··· --- ···`로 바꾸는 게 인코딩이고, 모스 부호표를 가진 사람이라면 누구나 다시 "SOS"로 읽어낼 수 있다.
글자를 전선이나 무선으로 보낼 수 있는 형태로 바꿨을 뿐, 내용을 숨긴 건 아니다.

### 왜 인코딩을 사용할까?

데이터를 **받는 쪽이 처리할 수 있는 형식**으로 맞춰주기 위해서다.

- 문자 인코딩 (UTF-8 등): 글자를 컴퓨터가 저장할 수 있는 바이트로 바꾼다
- URL 인코딩: URL에 쓸 수 없는 문자(공백, 한글 등)를 `%20` 같은 형태로 바꾼다
- Base64: 바이너리 데이터를 텍스트만 다루는 환경에서 안전하게 주고받을 수 있게 바꾼다

동영상이나 이미지 코덱처럼 용량을 줄이는 인코딩도 있지만, Base64는 오히려 크기가 약 33% 늘어난다.
용량보다 **호환성**을 위해 쓰는 인코딩이다.

## 디코딩이란?

디코딩[^decoding]은 더 쉽다. 인코딩된 데이터를 같은 규칙으로 거꾸로 돌려 원본으로 되돌리는 게 디코딩이다.

## 인코딩은 암호화가 아니다

보안 공부를 시작할 때 가장 많이 헷갈리는 부분이다.

| 구분 | 목적 | 되돌리려면 |
| --- | --- | --- |
| 인코딩 | 형식 변환 (호환성) | 규칙만 알면 됨, 키 없음 |
| 암호화[^encryption] | 기밀성 (내용 숨기기) | 비밀 키가 있어야 함 |
| 해시[^hash] | 무결성 확인 | 되돌릴 수 없음 (단방향) |

Base64로 바꾼 문자열은 알아보기 어려워 보여도 누구나 바로 디코딩할 수 있다.
그래서 비밀번호나 토큰을 Base64로만 감싸 두는 건 보안이 아니다.

## Base64

Base64는 바이너리 데이터를 **64개의 출력 가능한 ASCII[^ascii] 문자**로 표현하는 인코딩이다.

- 사용하는 문자 -> `A-Z`, `a-z`, `0-9`, `+`, `/` (총 64개)
- 패딩 문자[^padding] -> `=`

### 동작 원리

> 비트(bit)와 바이트(byte)가 헷갈린다면 [bit와 byte, 그리고 엔디안](../concept/bit-and-byte.md) 글을, 2진수가 낯설다면 [진법: 2진수, 10진수, 16진수](../concept/number-system.md) 글을 먼저 보고 오자.

$64 = 2^6$ 이므로 문자 하나가 6비트를 표현한다.
그래서 3바이트(24비트)를 6비트씩 4덩어리로 나눠 문자 4개로 바꾼다.

`Man`을 인코딩해 보면

| 단계 | M | a | n |
| --- | --- | --- | --- |
| ASCII | 77 | 97 | 110 |
| 2진수 | 01001101 | 01100001 | 01101110 |

24비트를 6비트씩 다시 자르면

| 6비트 | 010011 | 010110 | 000101 | 101110 |
| --- | --- | --- | --- | --- |
| 10진수 | 19 | 22 | 5 | 46 |
| Base64 문자 | T | W | F | u |

결과는 `TWFu`가 된다.

### 패딩 `=`

입력이 3바이트로 딱 나눠떨어지지 않으면 남는 자리를 `=`로 채운다.

```
Man -> TWFu
Ma  -> TWE=
M   -> TQ==
```

그래서 Base64 문자열은 길이가 항상 4의 배수이고, 끝에 `=`가 붙어 있는 경우가 많다.

### 웹에서 Base64를 만나는 곳

| 어디서 | 생김새 | 특징 |
| --- | --- | --- |
| HTTP Basic 인증 헤더[^basic] | `Authorization: Basic dXNlcjpwYXNz` | 디코딩하면 `user:pass` |
| JWT[^jwt] | `eyJhbGciOiJIUzI1NiJ9...` | header, payload가 Base64URL (`+`, `/` 대신 `-`, `_`) |
| Data URI | `data:image/png;base64,iVBORw0KGgo...` | 이미지를 HTML/CSS 안에 직접 넣을 때 씀 |
| 이메일 첨부파일 (MIME[^mime]) | `Content-Transfer-Encoding: base64` | 첨부파일을 텍스트로 바꿔서 보냄 |

Basic 인증 헤더를 디코딩하면 아이디와 비밀번호가 그대로 나온다.
HTTPS 없이 쓰면 패킷만 잡아도 계정 정보가 노출되는 이유다.

## 문제 풀이

<!-- 문제 설명, 주어진 문자열, 접근 과정을 적기 -->

문제에서 주어진 문자열이 `A-Z a-z 0-9 + /` 로만 이루어져 있고 끝이 `=`로 끝난다면 Base64를 의심해 볼 수 있다.

### 리눅스 / macOS 터미널

```bash
echo 'SGVsbG8sIERyZWFtaGFjayE=' | base64 -d
# Hello, Dreamhack!
```

### Python

```python
import base64

print(base64.b64decode('SGVsbG8sIERyZWFtaGFjayE=').decode())
# Hello, Dreamhack!
```

### CyberChef

웹에서 바로 해보고 싶다면 [CyberChef](https://gchq.github.io/CyberChef/)의 `From Base64` 레시피를 쓰면 된다.

### 플래그

```
DH{****}
```

> 다른 사람의 풀이 경험을 위해 플래그는 가렸다.

## 정리

- 인코딩은 공개된 규칙으로 데이터 형식을 바꾸는 것이고, 키 없이 누구나 되돌릴 수 있다
- Base64는 3바이트를 6비트씩 나눠 64개 문자 4개로 표현하며, 크기는 약 33% 커진다
- 끝에 붙는 `=`는 패딩이다
- Base64는 암호화가 아니므로 민감한 정보를 숨기는 용도로 쓰면 안 된다

[^base64]: 그림이나 파일 같은 컴퓨터 데이터를 알파벳 대소문자, 숫자, `+`, `/` 이렇게 64가지 글자만 써서 적는 방법이다. 글자만 주고받을 수 있는 곳에서도 그림 같은 데이터를 보낼 수 있게 해준다. 출처: [MDN - Base64](https://developer.mozilla.org/ko/docs/Glossary/Base64), [위키백과 - 베이스64](https://ko.wikipedia.org/wiki/베이스64)

[^encoding]: 정해진 약속표에 따라 데이터를 다른 모양으로 바꿔 적는 것이다. 글자를 모스 부호로 바꿔 적는 것처럼, 약속표만 있으면 누구나 원래대로 되돌릴 수 있다. 출처: [MDN - Character encoding](https://developer.mozilla.org/ko/docs/Glossary/Character_encoding), [위키백과 - 문자 인코딩](https://ko.wikipedia.org/wiki/문자_인코딩)

[^decoding]: 인코딩의 반대다. 모스 부호 `··· --- ···`를 약속표를 보고 다시 "SOS"로 읽어내는 것처럼, 바뀐 데이터를 원래 모양으로 되돌리는 것이다. 출처: [MDN - Character encoding](https://developer.mozilla.org/ko/docs/Glossary/Character_encoding), [위키백과 - 문자 인코딩](https://ko.wikipedia.org/wiki/문자_인코딩)

[^encryption]: 열쇠(키)를 가진 사람만 읽을 수 있게 내용을 꽁꽁 숨기는 것이다. 자물쇠 달린 일기장처럼 열쇠가 없으면 내용을 봐도 무슨 뜻인지 알 수 없다. 인코딩과 달리 "숨기는 것"이 목적이다. 출처: [MDN - 암호화](https://developer.mozilla.org/ko/docs/Glossary/Encryption), [위키백과 - 암호화](https://ko.wikipedia.org/wiki/암호화)

[^hash]: 어떤 데이터를 넣어도 항상 같은 길이의 "지문"을 만들어 주는 방법이다. 내용이 한 글자만 달라져도 지문이 완전히 바뀌어서 내용이 바뀌었는지 확인할 때 쓴다. 지문만 보고 원래 데이터를 알아낼 수는 없다. 출처: [MDN - Hash function](https://developer.mozilla.org/en-US/docs/Glossary/Hash_function), [위키백과 - 해시 함수](https://ko.wikipedia.org/wiki/해시_함수)

[^ascii]: 컴퓨터는 숫자만 알아듣기 때문에, 영어 알파벳, 숫자, 기호마다 번호를 하나씩 붙여 둔 약속표다. 예를 들어 `A`는 65번, `a`는 97번이다. 모두 128개의 글자가 들어 있다. 출처: [MDN - ASCII](https://developer.mozilla.org/en-US/docs/Glossary/ASCII), [위키백과 - ASCII](https://ko.wikipedia.org/wiki/ASCII)

[^padding]: 빈자리를 채우는 글자다. Base64는 글자를 항상 4개씩 묶어서 쓰는데, 데이터가 모자라 4칸을 다 못 채우면 남은 칸에 `=`를 넣어 자리를 맞춘다. 출처: [RFC 4648 4장](https://datatracker.ietf.org/doc/html/rfc4648#section-4)

[^basic]: 웹사이트에 "나 누구야" 하고 아이디와 비밀번호를 알려주는 가장 간단한 방법이다. `아이디:비밀번호`를 Base64로 바꿔서 요청에 붙여 보낸다. 숨긴 게 아니라 모양만 바꾼 것이라 HTTPS 없이 쓰면 위험하다. 출처: [MDN - HTTP 인증](https://developer.mozilla.org/ko/docs/Web/HTTP/Authentication), [RFC 7617](https://datatracker.ietf.org/doc/html/rfc7617)

[^jwt]: 로그인한 사람에게 주는 "출입증"이다. 누구인지 적힌 내용과 위조 방지 도장(서명)이 점(`.`)으로 이어져 있다. 내용 부분은 Base64URL로 바꿔 적었을 뿐이라 누구나 읽을 수 있으니 비밀 정보를 넣으면 안 된다. 출처: [jwt.io - Introduction](https://jwt.io/introduction), [RFC 7519](https://datatracker.ietf.org/doc/html/rfc7519)

[^mime]: 원래 글자만 보낼 수 있던 이메일에 사진이나 파일도 붙일 수 있게 만든 규칙이다. 첨부파일을 Base64로 바꿔 글자처럼 만들어서 보낸다. 출처: [위키백과 - MIME](https://ko.wikipedia.org/wiki/MIME)
