# 나은찡 방학 EBS

나은찡이 방학 동안 가볍게 보는 **EBS 무료 교양·문학 클립 4개**와 **예비 중2 무료 강좌 2개**를 한 화면에 모은 별도 PWA입니다.

- 라이브: https://suniquekim84-gif.github.io/naneun-ebs/
- 검색 차단: `<meta name="robots" content="noindex, nofollow">`
- 모든 보기 버튼은 **EBS 공식 사이트(`*.ebs.co.kr`)로만** 연결합니다. (유튜브 링크 없음)
- 오늘 본 편 체크와 누적 횟수는 이 기기의 `localStorage`에만 저장합니다.
  - `naneun_ebs_done_YYYY-MM-DD_{id}`
  - `naneun_ebs_count_{id}`
- `manifest.webmanifest` · `sw.js` 오프라인 캐시 · 아이콘 구성으로 홈 화면에 추가해 앱처럼 열 수 있습니다.

## 프로그램

| 구분 | 프로그램 | 설명 | EBS 링크 |
| --- | --- | --- | --- |
| 교양·문학 | 지식채널e | 사회·과학·인문 5분 클립 | https://home.ebs.co.kr/jisike/replayListNew |
| 교양·문학 | 역사채널e | 한국사·근현대사 5분 클립 | https://home.ebs.co.kr/historye/main |
| 교양·문학 | 다큐프라임 | AI 사피엔스 · 생각의 멸종 · 공부불안 등 | https://docuprime.ebs.co.kr/docuprime/newReplay?courseId=BP0PAPB0000000005 |
| 교양·문학 | EBS AI 문학관 | 동백꽃 · 메밀꽃 필 무렵 등 단편문학 13편 | https://www.ebs.co.kr/search?autoChk=Y&channel=&clipClass=ALL&collection=again&query=EBS+AI+%EB%AC%B8%ED%95%99%EA%B4%80 |
| 중2 무료 | EBS 중학 뉴런 국어2 (개념책) | 중2 문학·문법 무료 70강 | https://mid.ebs.co.kr/course/view?courseId=100007169 |
| 중2 무료 | EBS 중학 뉴런 과학2 (개념책) | 중2 과학 개념 무료 70강 | https://mid.ebs.co.kr/course/view?courseId=100007177 |

EBS 로그인: https://sso.ebs.co.kr/auth/login

## 파일

- `index.html` · `styles.css` · `app.js` — 화면과 체크/누적 저장
- `manifest.webmanifest` · `icon.svg` · `icons/` — 홈 화면 추가(PWA) 아이콘
- `sw.js` — 오프라인 캐시 (`naneun-ebs-v1`)
- `assets/fonts/` — NanumSquareRound · GmarketSans (로컬 폰트)
