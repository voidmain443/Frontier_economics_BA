# D. Korean macro data sources and episodes — research notes

Compiled 2026-11-19. Purpose: data/episode backbone for the Korean intermediate-macro textbook and the computational-economics textbook.

**How things were verified**

- **ECOS (Bank of Korea).** I called the live ECOS Open API with the public `sample` key, which returns at most 10 rows per call; I paged through all results. I pulled the full table catalogue (844 entries), item lists and data series directly. Any ECOS code or number below marked VERIFIED came back from these calls on 2026-11-19.
  - URL patterns:
    - Table name: `https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/10/{STAT_CODE}`
    - Item list: `https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/{STAT_CODE}`
    - Data: `https://ecos.bok.or.kr/api/StatisticSearch/sample/json/kr/1/10/{STAT_CODE}/{CYCLE}/{START}/{END}/{ITEM1}[/{ITEM2}]`
  - For real use, get a personal key at https://ecos.bok.or.kr/api/ (the sample key is capped at 10 rows).
- **KOSIS.** I confirmed table IDs by fetching `https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId={ID}` and reading the embedded `tblNm`.
- **국가데이터처 (Statistics Korea).** It was renamed 국가데이터처, and kostat.go.kr now 301-redirects to https://mods.go.kr. I read the press releases and their attached PDFs on mods.go.kr.
- **BIS.** I used the SDMX API (stats.bis.org).
- **BOK, KDI, IMF, Fed.** I fetched publication pages and PDFs directly.
- **Web search** ran out partway through the session, so later items come from direct page navigation only. Anything I could not confirm from a primary page is marked **UNVERIFIED**.

---

## 1. ECOS 통계표 codes (통계코드)

The national accounts in ECOS are now on the **2020 base year**: the parent node is "2.1. 국민소득통계(2020년 기준년)" (ECOS catalogue, VERIFIED). Sample data URLs follow the pattern above.

| Concept | STAT_CODE | Exact ECOS table name | Key item codes (VERIFIED) | Cycle / coverage |
|---|---|---|---|---|
| Real GDP & expenditure components, SA, quarterly | **200Y108** | 2.1.2.2.2. 국내총생산에 대한 지출(계절조정, 실질, 분기) | 10601 국내총생산에 대한 지출; 1010110 민간(최종소비); 1010120 정부; 1020110 총고정자본형성; 1020111 건설투자; 1020112 설비투자; 1020113 지식재산생산물투자; 1020120 재고증감 및 귀중품 순취득; 10301 수출; 10401 (공제)수입; 10501 통계상 불일치 (십억원, chained 2020 prices) | Q, 1960Q1–2026Q3 |
| Nominal, SA | 200Y107 | 2.1.2.2.1. 국내총생산에 대한 지출(계절조정, 명목, 분기) | same structure | Q |
| Real, NSA (quarterly + annual) | 200Y110 | 2.1.2.2.4. 국내총생산에 대한 지출(원계열, 실질, 분기 및 연간) | same structure | Q, A |
| Growth-rate summary | **200Y102** | 2.1.1.2. 주요지표(분기지표) | 10111 GDP(실질, 계절조정, 전기비); 10211 GDP(실질, 원계열, 전년동기비); 10122 민간소비; 10123 설비투자; 10124 건설투자; 301 GDP 디플레이터 등락률; **40101 총저축률; 40102 국내총투자율**; 40103 (가계순저축률) | Q, 1960Q1–2026Q3 |
| Annual summary | **200Y101** | 2.1.1.1. 주요지표(연간지표) | 20101 국내총생산(실질성장률); 10101 명목 GDP; **7010200 피용자보수비율** (the former 노동소득분배율, now named this in ECOS); **80101 총저축률; 8010200 국내총투자율**; 8010400 가계순저축률; 90103 GDP 디플레이터 (2020=100); 9010301 디플레이터 등락률 | A, 1953–2025 |
| GDP deflator (expenditure side) | **200Y112** | 2.1.2.4.2. 국내총생산에 대한 지출 디플레이터(분기 및 연간) | 10601 국내총생산에 대한 지출 (2020=100) | Q (to 2026Q2), A |
| GDP deflator (by activity) | 200Y111 | 2.1.2.4.1. 경제활동별 국내총생산 디플레이터(분기 및 연간) | | Q, A |
| Saving & investment (levels) | 200Y155 / 200Y156 | 2.1.9.1. 총저축과 총투자(계절조정, 명목, 분기) / 2.1.9.2. 총저축과 총투자(원계열, 명목, 분기 및 연간) | | Q |
| CPI | **901Y009** | 4.2.1. 소비자물가지수 (source shown: 국가데이터처) | **0 총지수** (2020=100) | M 1965.01–2026.10 |
| Core CPI | **901Y010** | 4.2.2. 소비자물가지수(특수분류) | **QB 농산물및석유류제외지수**; DB 식료품 및 에너지제외 지수; 110 생활물가지수; 10 신선식품 | M |
| Import prices | **401Y015** | 4.3.2.1. 수입물가지수(기본분류) | item1 *AA 총지수; item2 (통화계약구분) **W 원화기준, C 계약통화기준**, D 달러기준 (2020=100) | M 1971.01–2026.10 |
| Base rate | **722Y001** | 1.3.1. 한국은행 기준금리 및 여수신금리 | **0101000 한국은행 기준금리** (D/M/Q/A); 0104000 자금조정 대출금리 | D 1999.05.06– |
| Call rate (daily) | **817Y002** | 1.3.2.1. 시장금리(일별) | **010101000 콜금리(1일, 전체거래)**; 010102000 (중개회사거래) | D |
| Call rate & Treasury yields (M/Q/A) | **721Y001** | 1.3.2.2. 시장금리(월,분기,년) | **1010000 무담보콜금리(1일)** (M from 1991.01); **5020000 국고채(3년)**; 5050000 국고채(10년); 5090000 국고채(2년); 2010000 CD(91일) | M |
| Treasury yields (daily) | 817Y002 | (as above) | **010200000 국고채(3년)**; 010210000 국고채(10년); 010195000 국고채(2년); 010220000 (20년); 010230000 (30년) | D |
| KRW/USD, daily | **731Y001** | 3.1.1.1. 주요국 통화의 대원화환율 (source: 서울외국환중개) | **0000001 원/미국달러(매매기준율)**, from 1964.05.04 | D |
| KRW/USD open/high/low/close | **731Y003** | 3.1.1.3. 원화의 대미달러, 원화의 대위안/대엔 환율 | 0000002 시가; 0000005 고가; 0000004 저가; **0000003 종가 15:30**; 0000013 종가 (from 2024.07) | D 1990.03– |
| KRW/USD monthly/annual | **731Y004** | 3.1.2.1. 주요국 통화의 대원화환율 | item1 0000001; item2 **0000100 평균자료 / 0000200 말일자료** | M/Q/S/A |
| Monetary base (new aggregates) | **102Y004** (평잔, SA) / **102Y002** (평잔, 원계열) / 102Y003 (말잔, SA) / 102Y001 (말잔, 원계열) | 1.1.1.1.x 본원통화 구성내역(…) under "1.1. 통화/유동성(신지표)" | ABA1 본원통화 | M 2003.10– |
| M2 평잔 | **161Y005** (SA) / **161Y006** (원계열) | 1.1.3.1.1/2. M2 상품별 구성내역(평잔, …) | BBHA00 M2(평잔, 원계열) | M 2003.10– |
| M2 말잔 | **161Y007** (SA) / **161Y008** (원계열) | 1.1.3.1.3/4. M2 상품별 구성내역(말잔, …) | BBGA00 M2(말잔, 원계열) | M |
| (old aggregates) | 102Y101–102Y104; 101Y001–101Y004 | "1.7. 통화/유동성(구지표)" | — | M |
| Household credit (quarterly) | **151Y001** | 1.2.4.1.1. 가계신용(업권별, 분기) | **1000000 가계신용**; 1100000 가계대출; 1111000 예금은행 | Q 2002Q4–2026Q3 |
| Household loans by lender (monthly) | **151Y002** | 1.2.4.2.1. 예금취급기관 가계대출(업권별, 월) | 1110000 예금취급기관; **1111000 예금은행**; 11A0000 비은행예금취급기관 | M 2003.10– |
| Household credit by purpose | 151Y004 (Q) / 151Y005 (M) | 가계신용(용도별, 분기) / 예금취급기관 가계대출(용도별, 월) | | |
| House prices, KB | **901Y062** | 4.4.1.1. 주택매매가격지수(KB) | **P63A 총지수**; P63AC 아파트; P63ACA 아파트(서울); P63AD 총지수(서울) (base **2026.01=100**) | M 1986.01–2026.10 |
| House prices, 한국부동산원 | **901Y149** (기준월 2026.06) / 901Y144 (2026.01) / 901Y113 (2025.03) / 901Y093 (2021.06, ends 2025.03) | 4.4.3.1.x 유형별 주택매매가격지수(기준월: …) | 901Y149: item1 구분 00 종합 / 01 아파트; item2 a0 전국 / a1 수도권 / a2 지방. **Order in the URL: 00/a0** | M 2021.06– |
| Balance of payments | **301Y013** | 2.5.1.1. 국제수지 (BPM6) | **000000 경상수지**; 100000 상품수지 (백만달러) | M/Q/A 1980– |
| Current account SA | 301Y017 | 2.5.1.2. 경상수지(계절조정) | SA000 경상수지 | M |
| Expected inflation | **511Y003** | 6.2.3. 기대인플레이션율(전국, 월) | **FMB 향후1년 기대인플레이션율** (from 2002.02); FMA 물가인식(지난 1년) | M |
| Consumer survey | 511Y002 | 6.2.1. 소비자동향조사(전국, 월, 2008.9~) | FMFA 물가수준전망(1년후)CSI | M |
| **Real effective exchange rate** | **none in ECOS** | I found no table with "실효" anywhere in the 844-entry ECOS catalogue | Use **BIS**: dataset WS_EER, key **M.R.B.KR** ("Korea – Real – Broad (64 economies)"), 2020=100 | M |

Notes:

- **Labour share.** In the 2020-base ECOS tables the item is called **피용자보수비율** (200Y101 item 7010200), not 노동소득분배율. The values are 2019 65.4, 2020 67.4, 2021 66.0, 2022 67.8, **2023 68.8**, 2024 67.4, 2025 66.8 (%). VERIFIED (ECOS). Exactly when BOK adopted the new name is UNVERIFIED (probably the June 2024 base-year revision).
- **Saving and investment rates (200Y101).** 총저축률 2025 = 35.1%, 2024 = 34.7%. 국내총투자율 2025 = 28.6%, 2024 = 29.5%. VERIFIED.
- **Rate history caveat.** Before March 2008 the 722Y001 "기준금리" series holds the old 콜금리 목표 (call-rate target). The policy-rate switch in March 2008 is well known but UNVERIFIED in this session.
- **CPI rebasing (warning for code users).** 국가데이터처 will rebase the CPI from 2020=100 to **2025=100**. The rebased index is due **2026-12-18**, and figures for Jan 2025–Nov 2026 may be revised. The release proposes 455 representative items and the first classification revision since 2006. VERIFIED: https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=445795 (posted 2026-07-07). Expect the 901Y009/901Y010 values (and possibly the base label) to change after that date.
- **KB index rebasing.** The KB index is now based at 2026.01=100, and the 부동산원 index is re-based every few months, which creates new STAT_CODEs. Code should look the STAT_CODE up by name rather than hard-coding it.

---

## 2. KOSIS / 국가데이터처

### 2.1 장래인구추계 (population projections)

The latest national projection is still the **2022-based "장래인구추계: 2022~2072년"** (released 2023-12-14). The projections board on mods.go.kr (bid=207) lists nothing newer as of 2026-11-19; its newest entries are 2022-based regional and household spin-offs.

- Board list: https://mods.go.kr/board.es?mid=a10301010000&bid=207&act=list
- Release: https://mods.go.kr/board.es?mid=a10301010000&bid=207&act=view&list_no=428476 (PDF attachment read)
- Briefing: https://www.korea.kr/briefing/policyBriefingView.do?newsId=156605259 (VERIFIED)

A June 2026 news report said a new projection was planned for H2 2026, with no date given (https://www.nocutnews.co.kr/news/6526400). It had not appeared by 2026-11-19.

Median scenario (중위추계). All figures are from the release's tables [표 1-1], [표 1-5] and [표 1-6], VERIFIED from the PDF:

| | 2022 | 2025 | 2030 | 2040 | **2050** | 2060 | **2072** |
|---|---|---|---|---|---|---|---|
| Total population (만명) | 5,167 | 5,168 | 5,131 | 5,006 | **4,711** | 4,230 | **3,622** |
| Working-age 15–64 (만명) | 3,674 | 3,591 | 3,417 | 2,903 | **2,445** | 2,069 | **1,658** |
| Working-age share (%) | 71.1 | 69.5 | 66.6 | 58.0 | **51.9** | 48.9 | **45.8** |
| 65+ (만명) | 898 | 1,051 | 1,298 | 1,715 | **1,891** | 1,868 | **1,727** |
| 65+ share (%) | 17.4 | 20.3 | 25.3 | 34.3 | **40.1** | 44.2 | **47.7** |

- Total population peaked at 5,184만 in 2020. The high and low scenarios give 4,282만 and 3,017만 for 2072.
- The dependency ratio rises from 41 (2022) to 119 (2072) per 100 working-age people.
- **TFR assumptions** ([표 2-10], median): 2023 0.72, 2024 0.68, **2025 0.65 (trough)**, 2026 0.68, 2030 0.82, 2040 1.05, 2050 1.08, 2072 1.08. High scenario: 2025 0.75, 2072 1.34. Low scenario: 2072 0.82.
  - Teaching point: actual TFR was 0.75 in 2024 and 0.80 in 2025, above even the high scenario (0.70 and 0.75).
- KOSIS tables (VERIFIED by tblNm):
  - **DT_1BPA001** "성 및 연령별 추계인구(1세별, 5세별) / 전국"
  - **DT_1BPA002** "주요 인구지표(성비,인구성장률,인구구조,부양비 등) / 전국"
  - **DT_1BPA003** "주요 연령계층별 추계인구(생산연령인구, 고령인구 등) / 전국"
  - **DT_1BPA401** "시나리오별 추계인구(총인구, 인구구조, 성비 등) / 전국"
  - URL form: https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1BPA003

### 2.2 Total fertility rate

Series 2015–2025 from the 2025 출생통계, [표 1], VERIFIED: 1.24, 1.17, 1.05, 0.98, 0.92, 0.84, 0.81, 0.78, **0.72 (2023)**, **0.75 (2024)**, **0.80 (2025)**.

- **2023 = 0.72** is confirmed (record low; 230,028 births).
- **2024 = 0.75** (238,317 births, +3.6%).
- **2025 final = 0.80** (+0.05; births 254.3천 = 254,341, +6.7%), released **2026-08-26**.
  - https://mods.go.kr/board.es?mid=a10301010000&bid=204&act=view&list_no=446625 (PDF read)
  - Press coverage: https://www.fnnews.com/news/202608261202208775
- **2025 preliminary = 0.80**, released 2026-02-25 (254,500 births). Seen in news via search, e.g. https://m.seoul.co.kr/news/2026/02/25/20260225500119. I did not open the primary release itself, but the final figure matches.
- **2026 (preliminary)**, from 「2026년 6월 및 2분기 인구동향」 (posted 2026-08-26), PDF read, VERIFIED: https://mods.go.kr/board.es?mid=a10301010000&bid=204&act=view&list_no=446612
  - Quarterly TFR: 2026Q1 = **0.95**, 2026Q2 = **0.88** (+0.11 yoy). For comparison, 2025 by quarter was Q2 0.77, Q3 0.81, Q4 0.78.
  - Monthly TFR: April 2026 0.93, May 0.85, June 0.88.
  - Births H1 2026: 145,804 (+15.4%).
- **Latest monthly**, 「2026년 8월 인구동향」 (posted 2026-10-28), VERIFIED: https://mods.go.kr/board.es?mid=a10301010000&bid=204&act=view&list_no=447664
  - August births 23,703 (+13.0% yoy); July 24,275 (+11.1%).
  - **Jan–Aug 2026 births 193,783 (+14.5%)**.
- KOSIS tables, VERIFIED:
  - **DT_1B81A21** "시도/합계출산율, 모의 연령별 출산율" (annual TFR)
  - **DT_1B8000G** "월.분기.연간 인구동향(출생,사망,혼인,이혼)" (monthly/quarterly)
  - DT_1B8000F "인구동태건수 및 동태율 추이"
  - DT_1B81A12 "시도/성/모의 연령(5세계급)/출산순위별 출생" (counts, not TFR)

### 2.3 Other KOSIS tables (VERIFIED by tblNm)

- **가계동향조사** (orgId 101). The 평균소비성향 row is inside the income-and-expenditure tables.
  - **DT_1L9U003** "소득5분위별 가구당 가계수지 (전국,1인이상)"
  - **DT_1L9U004** "소득10분위별 가구당 가계수지 (전국,1인이상)"
  - DT_1L9U001 "가구당 월평균 가계수지 (전국,1인이상)"
  - DT_1L9U022 "소득5분위별 가구당 가계수지 (전국,1인이상,실질)"
  - Latest release: 2026 2/4분기, https://mods.go.kr/board.es?mid=a10301010000&bid=214&act=view&list_no=446633
- **가계금융복지조사** (orgId 101; co-produced with BOK and FSS)
  - **DT_1HDAAA01** "지역별 자산, 부채, 소득 현황"
  - DT_1HDAAA06 "가구주연령계층별(10세) 자산, 부채, 소득 현황"
  - **DT_1HDAAD01** "가구특성별 자산·부채"
  - DT_1HDAAD02 "소득분위별 자산, 부채, 순자산 점유율"
  - DT_1HDAAB01 "가구특성별 소득원천별 가구소득"
  - The latest survey is the **2025** edition (released Dec 2025): https://mods.go.kr/board.es?mid=a10301010000&bid=215&act=view&list_no=439535. The 2026 survey was not yet out on 2026-11-19; it is usually published in December.
- **경제활동인구조사**
  - **DT_1DA7001S** "성별 경제활동인구 총괄" (실업률 included)
  - **DT_1DA7102S** "성/연령별 실업률"
  - DT_1DA7104S "행정구역(시도)/성별 실업률"
  - DT_1DA7002S "연령별 경제활동인구 총괄"
  - Latest: **October 2026 unemployment rate 2.0%** (−0.2%p yoy); **seasonally adjusted 2.5%**; employment rate (15–64) 70.4%; employed 29.179 million (+139천). 「2026년 10월 고용동향」, posted 2026-11-11, VERIFIED: https://mods.go.kr/board.es?mid=a10301010000&bid=210&act=view&list_no=447893
- **CPI, October 2026**: headline **2.8%**, 농산물및석유류제외 2.8%, 식료품및에너지제외 2.8%, 생활물가 2.6%. Posted 2026-11-03, VERIFIED: https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=447801

---

## 3. 잠재성장률 (potential growth)

### Bank of Korea

**BOK 이슈노트 제2024-33호 「우리 경제의 잠재성장률과 향후 전망」**, 이은경·천동민 (모형전망팀), registered **2024-12-19**. VERIFIED, PDF read.

- Page: https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10088713&menuNo=200433
- PDF: https://www.bok.or.kr/fileSrc/portal/0a3bacef1a4d45068619e6bb286787a3/1/f71197321f034822b68aad62c9eec9b4.pdf
- Estimates (<표 3>): 2001–05 **5.0%**; 2016–20 "2% 중반"; 2021–23 **2.1%**; **2024–26 2.0%**.
- Methods: production-function model and multivariate filter (Kalman filter, with a semi-structural model), plus an HP filter. The contribution figures average the production-function and multivariate-filter results.
- Baseline projection: "이르면 2020년대 후반에 1%대 진입"; "2030년대 1% 초중반"; "2040년대 후반 연평균 약 0.6%".
- Scenarios (late 2040s):
  - TFP-optimistic (structural reform): **1.8% in the early 2030s and 1.3% in the late 2040s**, about +0.7%p over baseline.
  - TFP-pessimistic: **0.4%**.
  - Fertility scenario: about +0.1–0.2%p.
  - Better productivity of women and older workers: about +0.1%p.
  - Conclusion: under current trends potential growth "2040년대에는 1% 이하로까지 하락할 가능성".
- Note on dating: the task brief mentioned a "late-2023 estimate of about 2% for 2024–26". The primary source I found for that number is this **December 2024** issue note. If a separate late-2023 BOK estimate exists (for example a box in the Nov 2023 경제전망보고서), I could not verify it.

**Earlier BOK estimate.** BOK 이슈노트 「코로나19를 감안한 우리경제의 잠재성장률 재추정」 (2021-09-13) put potential growth at "2% 내외" for 2021–22. The figure is cited in the 2024-33 PDF; the page is https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10066499&menuNo=200433 (title and date VERIFIED from the BOK list).

**BOK long-run demographics study.** 「[23.11월 중장기 심층연구] 초저출산 및 초고령사회: 극단적 인구구조의 원인, 영향, 대책」, BOK 경제연구원 (황인도 외), registered 2024-01-02. VERIFIED: https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10081530&menuNo=201140

- Without effective policy, the probability of growth at or below 0% in the 2050s is **68%**.
- Raising TFR by 0.2 lifts potential growth in the 2040s by about 0.1%p.
- Low fertility explains about 70% of population aging over 50 years.

### KDI

**KDI 경제전망 2025 상반기, 현안분석 「잠재성장률 전망과 정책적 시사점」**, 김지연·김준형·정규철, **2025-05-08**. VERIFIED; exact phrases extracted from the page: https://www.kdi.re.kr/research/analysisView?art_no=3671

- Scenarios by TFP growth: baseline 0.6%/yr (10-year average); optimistic 0.9%; pessimistic 0.3%.
- Baseline:
  - "금년(2025) 잠재성장률은 **1%대 후반**으로 추정"
  - "2030년에는 **1%대 초반**"
  - "**2040년대에는 0% 내외**"
  - The video transcript adds that late-2040s negative growth is possible.
- The labour-input contribution turns negative around 2030.

**KDI 경제전망 2022 하반기, 현안분석 「장기경제성장률 전망과 시사점」**, 김지연·정규철·허진욱, **2022-11-08**. VERIFIED: https://www.kdi.re.kr/research/analysisView?art_no=3421

- "향후 5년간(2023~27년) 잠재성장률은 2.0% 정도".
- 2050 growth: **0.5%** baseline (TFP 1%); about 1% optimistic (TFP 1.3%); about 0% pessimistic (TFP 0.7%).

**Older KDI.** KDI 정책포럼 제273호 (이재준, 2019-04-18) 「고령화 사회, 경제성장 전망과 대응방향」: growth about 2% in the 2020s and about 1% in the 2040s. VERIFIED: https://www.kdi.re.kr/research/focusView?pub_no=16107

---

## 4. BOK macro models (public documentation)

**VERIFIED documents**

- **BOK-LOOK.** 「BOK-LOOK: A Semi-Structural Model for Korea's Open Economy and Monetary Policy Analysis」, BOK 경제연구 **제2025-3호**, 정승렬·강석일·윤진운·조형배·이동재 (거시모형팀), **2025-02-03**. https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10089589&menuNo=200431
  - Large semi-structural model "inspired by FRB/US", estimated with a fully Bayesian method, with VAR-based expectations and polynomial adjustment costs.
  - Detailed foreign block; explicit household debt and house prices.
  - "tailored to generate internally consistent projections" plus scenario and counterfactual analysis.
  - This is the **newer semi-structural forecasting model**. Whether it is the main model behind the published 경제전망 is not stated on the page (UNVERIFIED), but its stated purpose is baseline projections.
- **BOK-GPM.** 「글로벌 전망모형(BOK-GPM) 재구축 결과」, BOK 이슈노트 **제2025-7호**, 윤혁진·정승렬 (금융모형팀·거시모형팀), **2025-04-01**. https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10090654&menuNo=200433
  - Multi-country model built in 2014 and now rebuilt: estimation through 2023, emerging Asia added, trade/FX/financial spillover channels refined.
- **DSGE with financial frictions.** 「거시금융연계 DSGE 모형을 이용한 경기변동 요인 및 통화정책효과 분석」, BOK 경제연구 **제2013-30호**, 배병호 (조사국), 2013-12-31. https://www.bok.or.kr/portal/bbs/P0002455/view.do?nttId=196015&menuNo=200431
  - Small-open-economy DSGE with financial frictions. The page does not say whether this is the official "BOK-DSGE".
- **Survey of DSGE models.** 「주요국 중앙은행의 DSGE 모형 개발현황 및 향후 개선과제」: BOK 경제연구 제2012-14호 (2012-11-28) and 경제분석 (2014-03-31). Titles VERIFIED from BOK lists, nttId 185160 / 198350.
- **TANK model.** 「가계부채 제약하의 통화정책: 2주체 거시모형(TANK)에서의 정량적 분석」, BOK 경제연구 **제2019-9호**, 정용승(경희대)·송승주(BOK 모형연구팀), 2019-02-19 (also published in 경제분석 2019.06). https://www.bok.or.kr/portal/bbs/P0002455/view.do?nttId=10050130&menuNo=200431
  - Flexible inflation targeting comes close to Ramsey policy.
  - This is the closest BOK-published heterogeneous-agent macro model I found.
- **Recent DSGE work:**
  - 「Green Transition, Energy Substitution, and Macroeconomic Dynamics in a DSGE Model for Korea」, BOK 경제연구 제2026-10호 (2026-06-09), nttId 10098342
  - 「Diagnostic Expectations into Housing DSGE…」, 제2025-19호 (2025-11-11), nttId 10094514
  - Titles VERIFIED from list; authors not fetched.
- **Nowcasting and real-time tools** (BOK blog 2024-04-29, 이창훈): https://www.bok.or.kr/portal/bbs/B0000347/view.do?nttId=10083859&menuNo=201106
  - ML real-time inflation forecasting (이슈노트 2024-5)
  - GDP nowcasting (이슈노트 2022-7, 이현창 외)
  - PRISM-Now ensemble nowcast (BOK 경제연구 2023-27, nttId 10081181)
  - Large/nonlinear BVAR forecasting (BOK 경제연구 2023-17, nttId 10078977)

**UNVERIFIED (not found)**

- **BOKDPM** (BOK Dynamic Projection Model), the original **BOK-DSGE** model document, and **BOK20** or other numbered macroeconometric models (BOK04/BOK12). None appeared in the titles I scanned:
  - BOK 경제연구 list back to 2008
  - 경제분석 list back to about 2008
  - all BOK 이슈노트 back to 2016
  - the 이슈분석·심층연구 list
  - The documentation may have appeared in 조사통계월보 or as internal manuals. Do not cite author or year without checking.
- **BOK HANK model.** No BOK publication with "HANK" in its title turned up in those lists (through 2026-11). The closest items are:
  - TANK (2019-9)
  - Hand-to-mouth and MPC (2018-21)
  - the Auclert-style interest-exposure analysis (2024.2 핵심이슈; section 6d)
- **Model used for 경제전망.** No primary page states which model produces the official forecast. BOK-LOOK (2025) is the documented projection model; the claim that it is the main one is UNVERIFIED.

---

## 5. Episodes

### 5.1 1997 외환위기

- **KRW/USD.** Monthly averages in ECOS 731Y004: Oct 1997 921.85; Nov 1,025.58; **Dec 1997 1,484.08**; **Jan 1998 1,706.80** (highest monthly average); Feb 1,623.06. Annual average 1997 951.11, 1998 1,398.88. VERIFIED.
  - Daily peak, Dec 1997 – Jan 1998: **매매기준율 1,964.8 (1997-12-24)** (731Y001). **Closing (15:30) 1,962.0 and intraday high 1,995.0 on 1997-12-23** (731Y003). VERIFIED.
- **Call rate** (721Y001 1010000, monthly average): Nov 1997 14.00%; Dec 21.29%; **Jan 1998 25.34% (peak)**; Feb 23.43%; then down to 7.00% by Dec 1998. Daily peak in the Dec97–Jan98 window: **27.15% on 1997-12-30** (817Y002). VERIFIED.
  - I scanned daily data only for Dec 1997 – Jan 1998. The monthly averages fall afterwards, so a higher later daily value is unlikely but unchecked.
- **Real GDP growth** (200Y101 20101, current 2020-base chained series): 1997 **6.3%**, **1998 −4.9%**, 1999 11.6%. VERIFIED. Older base years showed −5.1% for 1998 (UNVERIFIED in this session).
- **IMF program.** The IMF approved a **three-year Stand-By credit of SDR 15.5 billion (about US$21 billion)** on **1997-12-04**, with **SDR 4.1 billion (about US$5.56 billion) available immediately**. The release also notes:
  - World Bank ready to provide up to **US$10bn**
  - ADB up to **US$4bn**
  - a bilateral "second line of defense … in excess of **US$20bn**"
  - VERIFIED: https://www.imf.org/en/News/Articles/2015/09/14/01/49/pr9755
  - The commonly cited total of "about $57–58bn" is UNVERIFIED as an exact figure.
- **Current account** (301Y013 000000, BPM6, $ million): 1996 **−24,461**; 1997 **−10,812**; **1998 +40,113**; 1999 +21,785. The 1997→98 swing is about **+$50.9bn** and 1996→98 about **+$64.6bn**. VERIFIED.

### 5.2 2008 global financial crisis

- **Base-rate path** (722Y001 daily, dates are effective dates), VERIFIED:
  - 2008-08-07: 5.00→**5.25%**
  - 2008-10-09: →5.00
  - 2008-10-27: →**4.25** (−75bp)
  - 2008-11-07: →4.00
  - 2008-12-11: →3.00 (−100bp)
  - 2009-01-09: →2.50
  - 2009-02-12: →**2.00**
  - Total −325bp in about 4 months; held at 2.00% until 2010-07.
- **KRW/USD** (731Y003 closing 15:30), VERIFIED:
  - 2008 peak: **1,513.0 on 2008-11-24**
  - Crisis peak: **1,570.3 on 2009-03-02**; 매매기준율 1,573.6 on 2009-03-03
  - Monthly averages: Oct 2008 1,326.92; Nov 1,390.09; **Mar 2009 1,461.98** (highest)
- **Fed–BOK swap.** The Fed announced swap lines "up to **$30 billion** each" with the BOK, Banco Central do Brasil, Banco de Mexico and MAS on **October 29, 2008** (US time; October 30 in Korea), authorized through April 30, 2009. VERIFIED: https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm
- **Annual real growth**: 2008 3.0%, 2009 0.8%. VERIFIED (ECOS 200Y101).

### 5.3 2020 COVID-19

- **Rate cuts**, VERIFIED:
  - **Emergency meeting 2020-03-16**: base rate **1.25%→0.75%** (−50bp), effective 2020-03-17. The ECOS daily series shows the change on 20200317. The same package cut the 금융중개지원대출 rate from 0.50–0.75% to **0.25%** and added bank debentures to eligible OMO securities.
    - https://www.bok.or.kr/portal/bbs/P0000559/view.do?nttId=10057023&menuNo=201263
  - **2020-05-28**: →**0.50%** (ECOS daily).
- **Unlimited (full-allotment) RP purchases**, VERIFIED. BOK press release 2020-03-26 (공보 2020-03-37호), 「한국은행, 전액공급방식의 유동성 지원제도 도입 등 금융안정방안 실시」:
  - Weekly 91-day RP purchases "시장의 유동성 수요 전액을 제한없이 공급", **April–June 2020**, every Tuesday (first auction 4.2).
  - Fixed rate capped at "기준금리 + 10bp".
  - Non-bank RP counterparties expanded from 5 to **16**; public-institution bonds (8 issuers) added as eligible securities and collateral, effective 2020-04-01.
  - Page: https://www.bok.or.kr/portal/bbs/B0000502/view.do?nttId=10057197&menuNo=201263
  - PDF: https://www.bok.or.kr/fileSrc/portal/a508669ba28c1a6bd6ce15526b0ea889/1/202003260335565620.pdf
- **Fed–BOK swap, 2020.** "up to **$60 billion**", announced **2020-03-19**, "for at least six months". VERIFIED: https://www.federalreserve.gov/newsevents/pressreleases/monetary20200319b.htm. The BOK's own release of the same day is 「한국은행, 미 연준과 통화스왑계약 체결」 (nttId 10057102; title VERIFIED).
- **Real GDP growth 2020: −0.7%**; 2021 4.7%. VERIFIED (ECOS 200Y101, 2020 base).
- **전국민 긴급재난지원금: about 14.3조원 — UNVERIFIED.** I could not reach the MOIS or korea.kr primary page after web search ran out. The commonly cited timing (cash to vulnerable households from 2020-05-04; card applications from 2020-05-11) is also UNVERIFIED and needs a check against 행정안전부 releases.
  - Related verified BOK work on a later transfer: BOK 이슈노트 제2026-13호 「민생회복 소비쿠폰의 경제적 효과 평가」 (2026-06-10), nttId 10098410; title only.

### 5.4 The 2021–2026 rate cycle (722Y001 daily effective dates, VERIFIED)

**Hiking cycle:**

| Date | Base rate | Note |
|---|---|---|
| 2021-08-26 | 0.50→**0.75%** | first hike |
| 2021-11-25 | 1.00% | |
| 2022-01-14 | 1.25% | |
| 2022-04-14 | 1.50% | |
| 2022-05-26 | 1.75% | |
| 2022-07-13 | **2.25%** | first 50bp "big step" |
| 2022-08-25 | 2.50% | |
| 2022-10-12 | **3.00%** | 50bp |
| 2022-11-24 | 3.25% | |
| 2023-01-13 | **3.50% (peak)** | held until Oct 2024 |

**Easing cycle:**

| Date | Base rate |
|---|---|
| 2024-10-11 | **3.25%** (first cut) |
| 2024-11-28 | 3.00% |
| 2025-02-25 | 2.75% |
| 2025-05-29 | **2.50%** (held through June 2026) |

**New tightening in 2026 (new information, post-cutoff):**

- **2026-07-16: 2.50→2.75%.** First hike since Jan 2023; unanimous (7–0); Governor **신현송**.
  - MPB statement PDF: https://www.bok.or.kr/fileSrc/portal/a534dd7896734fd58291a63f8db8dfd4/2/cc193adff1ee4a49ae9ea94d07791758.pdf (statement page: https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11062952&menuNo=201154)
  - News (vote and governor): https://news.bizwatch.co.kr/article/finance/2026/07/16/0013. Per that article, June CPI was 3.2% and core 2.5%.
- **2026-08-27: 2.75→3.00%.** The statement cites growth forecasts of **3.3% (2026)** and **2.9% (2027)**, up from 2.6% and 2.1% in May; CPI 2.7% (2026) and 2.3% (2027); July CPI 2.8%; core 2.6%.
  - https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11064199&menuNo=201154
- **2026-10-22: held at 3.00%** ("두 차례 인상의 파급영향을 점검").
  - https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11065830&menuNo=201154
- **Current level (2026-11-19): 3.00%** (ECOS daily through 2026-11-17). **Latest change: 2026-08-27.**
  - The next MPB meeting is presumably late November 2026; the exact date is UNVERIFIED.

**Inflation:**

- **CPI peak July 2022 = 6.3% yoy**: computed from 901Y009 index (108.73 / 102.26). Core (농산물및석유류제외, 901Y010 QB) peaked at about 4.8% (Nov 2022 / Jan 2023, computed). The computed series runs:
  - 2022: Jun 6.0, Jul 6.3, Aug 5.7, Oct 5.6
  - 2023: Jul 2.4
  - 2024: Oct 1.3
  - 2026: May 3.1, Jun 3.2, Aug 3.1, **Oct 2.8**
  - Computed values from rounded indices can differ from official releases by ±0.1pp; Oct 2026 2.8% matches the official release.
- **Expected inflation** (511Y003 FMB): **peak 4.7% in July 2022**; 2.4% in June 2025; 2.7% in Sep–Oct 2026. VERIFIED.

**KRW/USD 2022–2026** (731Y003 closing; 731Y004 averages), VERIFIED:

- **2022 peak.** Closing **1,439.9 on 2022-09-28** (1,439.8 on 2022-10-21); intraday high **1,444.2 on 2022-10-25**. Highest monthly average: **Oct 2022, 1,426.66**.
- **Annual averages**: 2022 1,291.95; 2023 1,305.41; **2024 1,363.98**; **2025 1,422.22**.
- **Late-2024 spike** (after the Dec 3 martial-law shock): monthly average Dec 2024 1,434.42; Jan 2025 1,455.79. Closing **1,472.5 on 2024-12-30**; intraday high **1,486.7 on 2024-12-27**.
- **April 2025**: closing **1,484.1 on 2025-04-09** (tariff shock).
- **2026**:
  - The won weakened to a monthly average of **1,527.30 in June 2026**, with a closing peak of **1,555.8 on 2026-07-02**. This is above every 2022–2025 peak I checked; "highest since March 2009" is my inference from scanning those windows, not a full daily scan.
  - It then appreciated sharply: Aug 1,406.30, Sep 1,359.00, **Oct 1,337.66**.
  - **Latest closing 1,330.0 on 2026-11-19.**
  - Related: BOK 이슈노트 제2026-30호 「원화절상의 경제적 영향」 (2026-11-19), nttId 11066803, title only.
- **REER (BIS WS_EER M.R.B.KR, 2020=100)**: 2025-06 92.43; trough **2026-06 83.04**; **2026-10 95.05**. VERIFIED: https://stats.bis.org/api/v1/data/WS_EER/M.R.B.KR/all?startPeriod=2025-06&format=csv

### 5.5 Household debt and housing

- **가계신용** (151Y001 1000000, 십억원), VERIFIED:
  - 2021Q4 1,861.7조; 2022Q4 1,865.8조; 2023Q1 1,851.1조 (trough); 2024Q4 1,922.7조; 2025Q4 1,979.6조; 2026Q1 1,994.4조; 2026Q2 2,020.8조
  - **2026Q3 = 2,030.5조원** (the stock first passed 2,000조 in 2026Q2)
  - 가계대출 2026Q3: 1,896.8조
  - Release: 「2026년 3/4분기중 가계신용(잠정)」 (BOK, 2026-11-18). Title and date VERIFIED from the BOK list, nttId 11066748.
- **Household debt / GDP**:
  - **BIS** (WS_TC Q.KR.H.A.M.770.A, credit to households and NPISHs, % of GDP), VERIFIED: https://stats.bis.org/api/v1/data/WS_TC/Q.KR.H.A.M.770.A/all?startPeriod=2020-Q1&format=csv
    - 2020Q1 90.1; **peak 2021Q3 99.1**; 2022Q4 97.1; 2023Q4 93.0; 2024Q4 89.4; 2025Q4 88.1; **2026Q1 85.1 (latest)**
  - My own BOK-concept ratio: 가계신용 2025Q4 / nominal GDP 2025 (2,676.7조, 200Y101) ≈ **74.0%** (computed, not an official statistic).
  - The **IIF** figure was not fetched (UNVERIFIED).
- **House prices, KB national total** (901Y062 P63A, 2026.01=100), VERIFIED:
  - Path: Dec 2020 91.92 → Dec 2021 105.68 → **peak Jun–Jul 2022 106.90** → Dec 2022 103.75 → Dec 2023 98.93 → **trough Jun 2024 98.45** → Dec 2024 98.77 → Dec 2025 99.81 → **Oct 2026 102.42**
  - Dec/Dec changes: 2021 **+15.0%**, 2022 −1.8%, 2023 −4.6%, 2024 −0.2%, 2025 +1.0%; Jan–Oct 2026 +2.6%; yoy Oct 2026 +3.2%
- **House prices, KB Seoul apartments** (P63ACA), VERIFIED:
  - 2022 peak (Jul 2022) 96.11 → trough May 2024 86.08 → Dec 2025 99.14 → **Oct 2026 110.02 (record)**
  - Dec/Dec changes: 2021 +16.4%, 2022 −3.0%, 2023 −6.3%, 2024 +2.8%, **2025 +11.3%**; yoy Oct 2026 **+14.1%**
- The 한국부동산원 series (901Y149 etc.) is available but split by rebasing month.

---

## 6. BOK / KDI analysis on specific topics

### (a) The 2022 inflation decomposition (supply vs demand)

- **KDI 경제전망 2024 하반기 「최근 물가 변동 요인 분석 및 시사점」**, 황선주, 2024-11-11. VERIFIED: https://www.kdi.re.kr/research/analysisView?art_no=3626
  - Method: sign-restricted SVAR (Uhlig 2005) with CPI, GDP, base rate and government spending, 2001Q1–2024Q3, with historical decomposition.
  - Findings:
    - Expansionary fiscal policy contributed **+0.7%p** to H2-2022 inflation.
    - Cumulative rate hikes lowered 2024 inflation by **−0.8%p**; without them "3% 내외의 고물가" would have persisted.
    - Impulse responses: a 1pp rate cut raises inflation by up to 0.2pp after about 3 quarters.
  - It gives no full pp table of supply vs demand for 2022.
- **BOK 「[26.8월 이슈분석] 수요주도 물가압력이 근원물가에 미치는 영향」**, 정원석·장태윤·김상효 (물가동향팀), 2026-08-30. VERIFIED, PDF read: https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=11064292&menuNo=201140
  - It identifies four "수요주도 高근원물가기" since 2000: 2002Q1–Q4, 2007Q2–2008Q3, 2011Q2–Q4, and **2022Q1–2024Q1**.
  - The 2022 episode is classified as demand-driven (post-pandemic pent-up demand), "though also affected by supply-chain disruption and energy price surges".
  - A 1pp wider GDP gap raises core inflation by about **0.1–0.4pp**; GDI gains add 0.05–0.2pp.
- **BOK 이슈노트 제2022-34호 「고인플레이션 지속가능성 점검」**, 오강현 외 (물가분석부·전망모형팀), 2022-09-07. VERIFIED: https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10072648&menuNo=200433
  - "5∼6%대의 높은 물가 오름세가 상당기간"; expectations in the 4% range; positive output gap in 2022–23.
  - Qualitative only on the page; the PDF was not read.
- Other titles (VERIFIED from the BOK list; contents not read):
  - 이슈노트 2023-19 「최근 물가 흐름에 대한 평가: Headline, Core, and Underlying inflation」 (2023-06-19, nttId 10077939)
  - 2022-10 「물가상승압력 확산 동향 평가」 (2022-02-13)
  - 2021 「공급병목이 물가에 미치는 영향」 (2021-12-21, nttId 10068038)
  - BOK 경제연구 2023-11 「Changes in Inflation Dynamics in Korea: Global Factor, Country Factor, and their Propagation」 (nttId 10077735)
- A Shapiro-style supply/demand pp decomposition for Korea 2022 from the BOK is **UNVERIFIED**; it may exist as a box in the 2022–23 경제전망보고서.

### (b) Korea's neutral rate

- **BOK 경제연구 제2024-13호 「Exploring the Natural Interest Rate in Korea: A Multi-Model Approach」**, Kyung-tak Do (도경탁), Joo-hyun Ahn, Hye-ri Jung, 2024-11-03. VERIFIED: https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10087782&menuNo=200431
  - Four models (semi-structural and time-series, adjusted for a small open economy).
  - Real r* estimates: **1.4–3.1% (2000Q1)** → **−1.1–0.5% (2020Q1)** → **−0.2–1.3% (2024Q1)**. The decline "appears to have paused and reversed" since the pandemic.
  - Models differ by 1–2pp. External variables lower the estimate by about 0.4pp in the post-GFC period and raise it by about 0.3pp in the post-pandemic period.
- Older (title VERIFIED from list): 경제분석 2014-01-02 「소규모 개방경제의 특성을 고려한 중립적 실질금리 추정 및 변동요인 분석」 (nttId 196046).

### (c) Aging and the neutral rate / potential growth

- **BOK 「[25.5월 중장기 심층연구] 초고령화에 따른 통화정책 여건 변화와 시사점」**, 이재원·황인도·황설웅·장훈·곽보름·이예일·김우석 (금융통화연구실), 2025-06-04, in the May 2025 경제전망보고서. VERIFIED: https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10091747&menuNo=201140
  - With fertility and life expectancy held at 1991 levels, the **2024 equilibrium real rate would be about 1.4%p higher**.
  - Aging adds about **−0.15%p per year** of disinflationary pressure over 2025–2070.
  - Under the reform scenario, real rates and growth average about 1%p higher over 2025–2070.
  - Aging lowers bank capital ratios (panel of 7,148 OECD banks).
- **BOK 경제연구 제2020-1호 「인구 고령화가 실질 금리에 미치는 영향」** (2020-01-13; also in 경제분석 2020-03-31). Title VERIFIED from list, nttId 10055972 / 10057349; content not read.
- Potential growth and aging: BOK 이슈노트 2024-33 and the BOK 23.11 study (section 3). KDI 2025: the labour contribution turns negative around 2030 (section 3).
- KDI policy reports (titles VERIFIED from the KDI list; content not read):
  - 「고령화 시대의 인플레이션 동학과 통화정책: 소비패턴을 중심으로」 (pub_no 18860)
  - 「한국의 인구변동과 인플레이션」 (pub_no 18346)
  - KDI FOCUS 「인구구조 변화가 가계부채에 미치는 영향」 (pub_no 18853)
  - KDI 경제전망 2025 상반기 「인구 요인이 소비성향에 미치는 영향과 시사점」 (art_no 3669)

### (d) Heterogeneous-household transmission of monetary policy

- **BOK 이슈노트 제2022-45호 「금리상승 시 소비감소의 이질적 효과: 가계 특성별 미시자료를 이용한 소비제약 분석」**, 오태희·이규환·남명훈·이재운 (동향분석팀), 2022-12-07, using KLIPS data. VERIFIED: https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10074253&menuNo=200433
  - A 1pp higher DSR → consumption **−0.37%** per year on average.
  - Much larger effects for high-debt/low-income and high-debt/non-owner households.
  - A debt-to-income ratio of about 200% or more turns debt into a drag on consumption.
- **BOK 「[24.2월 핵심이슈] 가계별 금리익스포저를 감안한 금리상승의 소비 영향 점검」**, 정동재·이아랑·이규환·이승주·유현수 (거시분석팀), 2024-02-25. VERIFIED, PDF read: https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10082637&menuNo=201140
  - Uses Auclert (2019) unhedged interest-rate exposure (URE).
  - The redistribution channel's consumption rate-elasticity is about **−0.06**, i.e. 1pp higher rate → household consumption growth −0.06pp. That is about **23%** of the intertemporal-substitution channel, so the total effect is **"20% 이상"** larger.
  - "Losers" are households in their 30s–40s with mid-to-high income and high consumption; "winners" are in their 60s with high assets.
  - Korea's share of variable-rate mortgages is **65.1%** (22Q4 balance; vs US 6.1%, UK 13.1%).
  - Wealthy hand-to-mouth share is about 25–30%, citing Park (2017) and Song (2020).
- **BOK 「[25.11월 핵심이슈] 부동산發 가계부채 누증이 소비에 미치는 영향」** (2025-11-30). VERIFIED, PDF read: https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10094842&menuNo=201140
  - Excess household-credit accumulation has slowed private consumption by **0.40–0.44% per year since 2013**; consumption would be **4.9–5.4% higher** in 2024 without it.
  - Demographics (0.8%p) and debt (about 0.4%p) explain most of the 1.6%p structural slowdown in consumption growth.
  - Housing wealth effect: **0.02%** (vs 0.03–0.23% in other countries).
- **BOK 경제연구 제2018-21호 「Leverage, Hand-to-Mouth Households, and MPC Heterogeneity: Evidence from South Korea」**, 송상윤 (Sang-Yoon Song), 2018-07-30. VERIFIED: https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10046291&menuNo=200431
  - MPC is higher when liquid assets are below about 2 months of income, or leverage is at least 0.6.
  - The response to negative income shocks is asymmetrically larger.
- **TANK model** (BOK 경제연구 2019-9; see section 4).
- Other relevant titles (VERIFIED from BOK lists; contents not read):
  - 「The Effects of Monetary Policy on Consumption: Workers vs. Retirees」 (BOK 경제연구 2021-4, nttId 10062737)
  - 「Lending to vulnerable households and consumption: Evidence from Korea」 (2026-5, nttId 10096446)
  - 「Inflation Disagreement and Monetary Transmission in Korea」 (2024-9, nttId 10085929)
  - 「The Effects of Monetary Policy Shocks on Inflation Heterogeneity: The Case of Korea」 (2023-21, nttId 10080446)
  - 「[24.5월 핵심이슈] 고물가와 소비 - 가계의 소비바스켓과 금융자산에 따른 이질적인 영향」 (nttId 10084339)
  - 이슈노트 2022-27 「금리 상승의 내수 부문별 영향 점검」 (nttId 10071893)
  - 이슈노트 2026-23 「가구DB를 이용한 가계부채 리스크 평가」 (nttId 11064490)
  - 이슈노트 2026-7 「주택가격 상승이 연령별 소비 및 후생에 미치는 영향」 (nttId 10096466)
  - All BOK URLs follow the form `https://www.bok.or.kr/portal/bbs/{board}/view.do?nttId={n}`.

---

## Open UNVERIFIED items (to check before print)

1. 긴급재난지원금 total (about 14.3조원) and payment dates (MOIS / korea.kr).
2. Documentation, authors and year for BOKDPM, the original BOK-DSGE, and BOK20 (and BOK04/BOK12); which model produces the official 경제전망.
3. Any BOK HANK paper.
4. A BOK supply-vs-demand pp decomposition of 2022 inflation.
5. The exact total of the 1997 IMF-led package (the components are verified).
6. The IIF household-debt figure.
7. The date BOK renamed 노동소득분배율 to 피용자보수비율.
8. The date of the November 2026 MPB meeting.
9. Daily call-rate maximum after January 1998 (not scanned).
