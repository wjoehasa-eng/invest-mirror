# 투자 거울 (invest-mirror)

5년 투자 기록으로 나의 매매 습관을 비추는 토스 스타일 투자 메타인지 PWA.

## 보안 원칙
- 이 폴더의 앱 코드(`index.html`, `app.js`, `styles.css` 등)에는 **실제 계좌 금액·종목·거래내역이 전혀 없다.**
- 기본 상태는 익명 데모(샘플) 데이터로 동작한다.
- **📂 내 데이터 불러오기 (.json)** 으로 `invest_mirror_data.json`을 고르면 데이터가 `localStorage`에만 저장되고 즉시 실제 데이터로 전환된다. 서버 전송 없음.
- 설정(⚙️) 시트에서 불러오기 / 내보내기 / 익명 데모로 초기화 가능.

## 파일
| 파일 | 설명 |
|---|---|
| `index.html` | 앱 껍데기 (상단바 · 데모 배너 · 본문 · 하단 4탭 · 설정 시트) |
| `styles.css` | 토스 스타일 디자인 (화이트 카드 · `#F2F4F6` 배경 · `#3182F6` 블루 · 수익 `#F04452` · 손실 `#3182F6`) |
| `app.js` | 4개 탭 렌더링·계산 로직 + 익명 데모 데이터 내장 |
| `manifest.webmanifest` | PWA 매니페스트 |
| `sw.js` | 오프라인 캐시 (앱 껍데기만 캐시, 사용자 JSON은 캐시 안 함) |
| `icon-192.png` / `icon-512.png` | 거울 + 차트 모티프 플랫 2D 아이콘 |
| `tools/make_icons.py` | 아이콘 생성 스크립트 (PIL) |

## 4개 탭
1. **진짜 성적표** — 「앱 표시 그대로」 ↔ 「실측 보정(나무·세후)」 토글, 평가·실현·배당 3단 구조, 원금/평가/본전 필요 상승률 게이지, 연도별 회전액·배당 SVG 차트, 🔍 증권사(나무증권) 실측 교차검증(괴리 확인 / 정상 일치)
2. **메타인지 거울** — 쏠림도(상위 6종목 비중), 4대 패턴 진단, 320종목 실현손익 TOP/BOTTOM 검색·정렬
3. **종목별 타임라인** — 35종목 선택, 매수·매도·배당·대체 타임라인, 가격대별 매수 집중도, 나무증권 실측 대조 경고/확인 박스(실측 대조가 끝난 종목만)
4. **미래 시뮬레이터** — 추가 매수 슬라이더(새 평단·보유량·본전 필요 상승률), 목표가 & 계좌 회복 계산기, 배당 현금흐름 전망

## 데이터 번들 만들기 (로컬)
```
python3 downloads/build_invest_mirror_bundle.py   # downloads/invest_mirror_data.json 생성
python3 downloads/make_invest_mirror_demo.py      # 익명 데모 데이터 (downloads/invest_mirror_demo.json)
```

## 로컬 실행
```
python3 -m http.server 8765 -d work/invest-mirror
# http://localhost:8765/
```

## GitHub Pages 배포 시
- 저장소 이름 예: `invest-mirror` (Public으로 올려도 코드에 개인정보 0%).
- 커밋 `user.name`/`user.email`은 `wjoehasa-eng` / `wjoehasa-eng@users.noreply.github.com` (noreply) 필수.
- `downloads/invest_mirror_data.json` 은 절대 저장소에 올리지 않는다 (기기에만 보관).
