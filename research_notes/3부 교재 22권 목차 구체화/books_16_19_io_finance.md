# 권 16 산업조직론 · 권 19 금융경제학: 장마다 담아야 할 것과 목차 수정안 (조사일 2026-11-19)

읽은 것: `docs/books/16-io.md`, `docs/books/19-finance.md`(목차와 장마다 다섯 항목), `docs/books/00-common.md` 2절(14부분 짜임), `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_fields.md`의 권 16·19, `docs/next-series.md` 4.2. 시리즈 안의 중복을 보려고 `06-micro`, `07-games`, `08-macro`, `10-computation`, `13-banking`, `20-behavioral`의 목차와 겹치는 장의 '다루는 법'도 읽었다. 판(edition) 검증은 canon_fields.md를 그대로 쓰고 다시 하지 않았다.

출처 표기:
- ✔ = 이번 세션에 원문 페이지나 Crossref 메타데이터(DOI)로 확인했다.
- † = Crossref가 시작 쪽만 준 JSTOR 항목이다. 끝 쪽은 기억으로 보충했다.
- △ = 원고본(NBER, SSRN)만 확인했거나, 출판 서지나 수치를 기억에 의존했다. 원문과 대조해야 한다.
- ✗ = 확인하지 못했다.
- '[초록 기억]'은 논문 초록의 수치를 기억으로 적은 것이다.

조사 제약: 세션 도중 웹 검색 한도(에이전트가 함께 쓰는 200회)가 소진되었다. 그 뒤에는 이미 알던 URL의 직접 열람, Crossref 메타데이터 API, EODHD 시세 자료만 썼다. 그래서 한국의 개별 사건 일부(공정위의 개별 의결, 밸류업 세부 일정, 2026년 대기업집단 지정 수 등)는 ✗로 남겼고, 확인할 1차 출처를 적었다.

---

## 1. 권 16 산업조직론: 2026년의 교재는 장마다 무엇을 담아야 하는가

### Takeaway
2026년 학부·대학원 산업조직론의 중심은 이론 모형을 다시 유도하는 데서 옮겨 갔다. 수요, 생산함수, 경쟁 방식, 진입을 자료로 추정하는 것이 중심이 되었다(Toronto ECO310, Stanford Econ 257 2026, Hortaçsu–Joo). 탐색, 광고, 온라인 시장, 거대 플랫폼 규제도 정규 단원이 되었다(MIT 14.271 2022, 14.27).

현재 설계에는 세 가지 문제가 있다.
- 13장 가운데 다섯 장(2, 3, 7, 8, 9장)이 중급 미시경제학 9~10장과 게임이론 4·7·9·10장을 같은 수치와 같은 증거로 되풀이한다.
- 수요 추정과 마크업 측정이 한 장(5장)에 몰려 있다.
- 탐색과 광고, 배제 행위, 기업집단(재벌), 공동 소유, 합병 사후 평가가 빠져 있다.

권장안은 13장을 15장으로 늘리는 것이다.
- 3장을 '경쟁 방식의 측정'에 흡수한다.
- 5장을 수요 추정과 마크업 측정으로 나눈다.
- '탐색·전환 비용·광고'와 '기업집단과 소유'를 새 장으로 더한다.
- 12장은 수직 관계 중심으로 다시 잡는다.

### Cited Findings

#### 1.1 주요 강의와 교재가 가르치는 것, 그리고 그 순서

| 강의·교재 | 수준·시기 | 다루는 순서 | 출처 |
|---|---|---|---|
| MIT 14.271 IO I (Glenn Ellison) | 대학원, 2022 가을 | 독점 가격과 내구재(1–2강) → 가격 차별 → 정태 경쟁과 차별화 모형 → 수요·공급·시장지배력의 추정(7–8강) → 탐색 1·2 → 거대 기술기업 규제(11강) → 윤리와 시장 → 탐색의 실증 모형 → 동태 경쟁 → 진입 → 전략적 투자 → 제한된 합리성 → 경매 → 광고 → 온라인 시장(25–26강). 교재 Tirole과 논문. | [OCW calendar](https://ocw.mit.edu/courses/14-271-industrial-organization-i-fall-2022/pages/calendar) ✔ |
| MIT 14.27 Economics and E-Commerce | 학부, 2014 가을 | IO 기초(독점 가격, 가격 차별, 차별화, 진입 장벽) → 온라인 경매와 eBay, 공동구매, 가격 탐색, 탐색과 난독화(obfuscation), 전자 소매, 판매세, 검색 광고, 경매 형식, 디스플레이 광고, 알리바바와 기업지배구조. 문제 세트 4개, 기말 프로젝트. | [OCW syllabus](https://ocw.mit.edu/courses/14-27-economics-and-e-commerce-fall-2014/pages/syllabus) △(검색 요약으로만 확인) |
| Stanford Econ 257 IO I (Cuesta·Einav·Somaini) | 박사, 2026 가을 | 가격과 시장지배력(3회) → 수요 추정(3회) → 합병 → 담합과 가격 담합 → 단일재 경매 → 다수재 경매 → 실증 메커니즘 설계 → 정태 진입 → 재배치(repositioning) → 소비자 탐색과 불완전 정보 → 공간 탐색 마찰 → 생산함수 추정 → 생산성과 경쟁 → 생산성과 무역 → 단일 주체 동학. 문제 세트 5개는 "substantial empirical and computational exercises"이다. AI 사용을 허용하되 검증은 학생의 책임이다. | [syllabus PDF](https://web.stanford.edu/~leinav/teaching/econ257/syllabus.pdf) ✔ |
| Stanford Econ 157 (불완전경쟁) | 학부 | 요람 설명뿐이다. 강의계획서를 찾지 못했다. | [Stanford Bulletin](https://bulletin.stanford.edu/courses/1133581) △ |
| Toronto ECO310 Empirical IO (Aguirregabiria) | 학부, 2023 가을 | "There is no textbook." 북 프로젝트와 조사 논문(ABBP, Aguirregabiria–Slade, Berry–Reiss, Nevo 2011, Reiss–Wolak)을 쓰고 Stata로 실습한다. 1 소개(시장지배력의 측정과 설명, 구조 모형의 예) → 2 생산성과 생산함수 추정(동시성, 동태 패널, 제어함수) → 3 차별화 상품 수요(상품 공간과 특성 공간, Berry 1994, BLP 1995) → 4 가격·수량 경쟁(추측 변이, Genesove–Mullin 1998의 설탕, Nevo 2001의 시리얼) → 5 진입(Bresnahan–Reiss 1991, 이질 기업의 진입). | [course outline PDF](https://www.economics.utoronto.ca/index.php/index/teaching/downloadCourseOutline/6626/997887327) ✔. 계획서는 Bresnahan–Reiss를 JPE "95"권으로 잘못 적었고, 실제는 99(5)이다 ✔ |
| LSE EC313 Industrial Economics (Martin Pesendorfer) | 학부 3학년, 2026/27 | 독점, 가격 차별, 과점, 합병, 제품 차별화, 담합, 경매, 매칭 시장, 산업 사례와 경쟁정책. 교재 Church–Ware, Tirole, Haeringer(Market Design). 평가는 시험 100%. | [course guide](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC313.htm) ✔ |
| Berkeley Econ 121 IO and Public Policy | 학부 | 2025 가을 강의자는 Nano Barahona이고, 강의계획서는 찾지 못했다. 2006년 Farrell 판은 카르텔, 과점, 가격 차별, 약탈을 다루고 교재는 Carlton–Perloff이다. | [2025 Fall class](https://classes.berkeley.edu/node/444827) △; [Farrell 2006](https://eml.berkeley.edu/~webfac/farrell/e121_sp06/e121.shtml) △ |
| POSTECH 산업조직론 CMEF407 (정진호) | 학부, 2026-2 | 교재 Pepall 5판. 미시 복습(시장구조) → 게임(쿠르노, 베르트랑) → 가격 차별(선형, 비선형, 차별화) → 반경쟁 행위와 반독점(진입 저지, 약탈, 담합) → M&A(수평, 수직·복합) → 비가격 경쟁(광고, R&D). | [강의계획서](https://plms.postech.ac.kr/local/ubion/course/syllabusV.php?id=15943) ✔ |
| Harvard(Ec 1610?, Ec 2610), Yale, 서울대·연세대·고려대 | — | 공개 강의계획서를 찾지 못했다. 검색 결과에 Harvard·Yale 학부 IO가 없었다. | (Gaps) |
| Belleflamme–Peitz, *Industrial Organization: Markets and Strategies* 2판(CUP 2015) | 교재 | I 시작(1–2장) / II 시장지배력(3 정태 불완전경쟁, 4 동태적 측면) / III 시장지배력의 원천(5 제품 차별화, 6 광고와 마케팅, 7 소비자 관성) / IV 가격 전략(8 집단·개인화 가격, 9 메뉴 가격, 10 시점 간 가격 차별, 11 묶어 팔기) / V 품질과 정보(12 비대칭 정보와 가격·광고 신호, 13 경험재) / VI 경쟁정책 이론(14 카르텔과 암묵적 담합, 15 수평 합병, 16 전략적 기존 기업과 진입, 17 수직 관계) / VII R&D와 지식재산(18, 19). 네트워크와 플랫폼을 다루는 제8부는 발췌본 목차가 19장에서 끊겨 확인하지 못했다. | [CUP excerpt PDF](https://assets.cambridge.org/97811070/69978/excerpt/9781107069978_excerpt.pdf) ✔ |
| Hortaçsu–Joo, *Structural Econometric Modeling in IO and Quantitative Marketing*(PUP 2023-10-24) | 대학원 입문 | 이산 선택, 수요 추정, 정태·동태 게임, 소비자 탐색, 경매. 장 목록은 이미지로만 있어 읽지 못했다. | [PUP](https://press.princeton.edu/isbn/9780691243467) ✔ |
| *Handbook of IO* vol. 4 (2021) | 조사 | Berry–Haile, "Foundations of demand estimation", pp. 1–62 ✔. Jullien–Pavan–Rysman, "Two-sided markets, pricing, and network effects", pp. 485–592 ✔. canon_fields.md가 미확인으로 남긴 쪽수를 이번에 확인했다. Lee–Whinston–Yurukoglu와 De Loecker–Syverson은 NBER 원고본만 확인했다 △. | [DOI 10.1016/bs.hesind.2021.11.001](https://doi.org/10.1016/bs.hesind.2021.11.001); [DOI 10.1016/bs.hesind.2021.11.007](https://doi.org/10.1016/bs.hesind.2021.11.007) |

순서에서 공통점이 셋 보인다.
1. 가격과 시장지배력을 가장 먼저 다룬다(MIT 14.271, Stanford 257, LSE, POSTECH).
2. 수요 추정을 독립 단원으로 둔다. Toronto, Stanford, MIT는 생산함수와 생산성 추정도 따로 둔다.
3. 합병, 담합, 경매를 수요 추정 뒤의 '응용'으로 함께 묶는다(Stanford 257 Part 2: "the analysis of mergers, collusion, and auctions").

#### 1.2 시리즈 안의 중복(설계 파일 대조)

| 권 16의 장 | 겹치는 장 | 같은 것 | 출처 |
|---|---|---|---|
| 2장 독점의 가격표 | 중급 미시경제학 9장(독점과 가격 차별) | 마크업 1/\|ε\|, 1·2·3급 차별, 재판매 불가라는 결정적 가정, Graddy(1995)라는 같은 증거 | `docs/books/06-micro.md` 9장, `16-io.md` 2장 |
| 3장 쿠르노와 베르트랑 | 중급 미시 10장(쿠르노), 게임이론 4장(가격 경쟁과 용량) | q = 3.33, P = 5.33, (12 + 2n)/(n + 1), 1/(n\|ε\|), 베르트랑 역설, 에지워스, Kreps–Scheinkman. 수치까지 같다 | `06-micro.md` 10장, `07-games.md` 4장 |
| 7장 시장지배력과 혁신 | 게임이론 7장(혁신 경쟁) | Arrow의 대체 효과, Gilbert–Newbery의 선점, Aghion et al.(2005), 같은 양손잡이 | `07-games.md` 7장 |
| 8장 담합 | 게임이론 9장(반복 게임과 담합) | δ* = 9/17, 이윤 12.5/14.06/11.11, Friedman, Fudenberg–Maskin, Green–Porter | `07-games.md` 9장 |
| 9장 경매 | 게임이론 10장(숨은 가치와 경매) | b(v) = (n − 1)v/n, 비크리, 수입 동등 정리, Lucking-Reiley(1999)라는 같은 증거 | `07-games.md` 10장 |
| 12장 연결된 기업 | 중급 거시경제학 18장(연결된 기업), 계산경제학 11장(산업연관의 계산) | 같은 질문("한 산업의 충격은 왜 평균으로 상쇄되지 않는가"), 운송장비 최종수요 1원이 2.36원을 끌어낸다는 같은 수 | `08-macro.md` 18장, `10-computation.md` 11장 |

함의: 이 다섯 장은 앞 권에 이미 있는 내용을 '1쪽 요약'으로 받는 것이 맞다. 각 장의 본문은 Toronto와 Stanford가 하는 실증과 정책으로 돌리는 것이 자연스럽다.

#### 1.3 장별 노트

각 장에 다섯 가지를 적는다. 지금 설계, 2026년 교재가 담아야 할 것(모형·결과, 정전 논문, 사실), 한국 자료와 사건, 판정이다. 서지의 전체 형식과 검증 상태는 1.5절의 표에 있다.

**1장. 진입과 시장의 크기**
- *지금.* 자유 진입의 정수 조건, 자연독점, Sutton(1991), Mankiw–Whinston(1986), Bresnahan–Reiss(1991), Berry(1992).
- *담아야 할 것.*
  - 진입 문턱의 비율 S_{N+1}/S_N로 경쟁의 효과를 재는 방법을 다룬다. 순서 프로빗으로 추정한다(Toronto 5단원, Stanford 257 "Static Entry", Hortaçsu–Joo의 진입 게임). Bresnahan–Reiss의 주요 결과는 경쟁의 효과 대부분이 둘째·셋째 진입자에서 나타나고 그 뒤 1기업당 문턱이 거의 일정하다는 것이다[기억 △].
  - 과잉 진입 정리(Mankiw–Whinston 1986)와 그 실증(Berry–Waldfogel 1999, 라디오 방송)을 다룬다.
  - 이질 기업과 다수 균형을 다룬다(Berry 1992. 부분 식별은 Ciliberto–Tamer 2009).
  - 내생적 매몰비용과 경계 접근을 다룬다(Sutton 1991; Bresnahan 1992의 서평 ✔ RAND 23(1): 137–). 광고와 R&D가 큰 산업에서는 시장이 커져도 집중도가 0으로 가지 않는다.
- *한국.* 건강보험심사평가원 요양기관 현황(시군구별 의원·치과·약국 수)과 KOSIS 주민등록인구로 Bresnahan–Reiss의 의사·치과 분석을 그대로 복제할 수 있다. 다만 공공데이터 항목명과 제공 주기는 ✗이다. 진입 규제 사례(편의점 근접 출점 자율규약, 택시 면허 총량)도 세부는 ✗이다.
- *판정.* 유지한다. 연습의 '측정' 항목을 순서 프로빗 진입 문턱 추정으로 바꾸고, 쓰기 과제에서 '판매 빼앗기'를 Berry–Waldfogel처럼 측정했는지 묻는다.

**2장. 독점의 가격표**
- *지금.* 3급과 2급 가격 차별, 이부가격, 묶어 팔기, Schmalensee–Varian의 총산출 조건, Graddy(1995).
- *중복.* 중급 미시 9장과 증거까지 같다.
- *담아야 할 것.*
  - 메뉴 가격(Mussa–Rosen 1978)은 유지한다.
  - 내구재와 코스 추측, 시점 간 가격 차별을 더한다. MIT 14.271 1–2강과 B&P 10장이 다룬다.
  - 데이터 기반 개인화 가격을 더한다(Dubé–Misra 2023 JPE ✔). 이 연구는 대규모 가격 실험으로 수요를 추정하고 개인화 가격의 이윤과 소비자 잉여를 계산한다. 수치는 ✗이다. 경쟁 아래의 개인화 가격은 Rhodes–Zhou(2024 AER ✔)가 다룬다.
  - 증거를 바꾼다. Graddy는 중급 미시 9장에 넘기고, Grennan(2013 AER ✔)의 병원별 의료기기 가격(가격 차별과 협상)이나 Dubé–Misra를 쓴다.
- *한국.* 통신사 요금제 메뉴(데이터 단가), 유료 멤버십(이부가격), 항공·숙박의 동적 가격. 단말기유통법 폐지 시행(2025년 7월로 기억한다)과 그 뒤의 보조금 경쟁은 ✗이다.
- *판정.* 유지한다. 미시 9장과 겹치는 유도는 앞 권 요약으로 줄이고, 내구재와 개인화 가격을 더한다.

**3장. 쿠르노와 베르트랑**
- *중복.* 중급 미시 10장, 게임이론 4장과 거의 전부 겹친다.
- *2026년 교재가 하는 것.* Toronto 4단원과 MIT 14.271 7–8강은 경쟁 방식(conduct)을 자료로 가린다. 그 재료는 다음과 같다.
  - Bresnahan(1982): 수요곡선이 회전할 때만 경쟁 방식이 식별된다.
  - Genesove–Mullin(1998 ✔): 미국 설탕 산업(1890–1914)의 실제 한계비용 자료로 추측 변이 추정치를 검증했다.
  - Nevo(2001 ✔): 시리얼 마크업이 다제품 내시–베르트랑과 맞고 담합과는 맞지 않는다.
  - 에지워스 순환: Noel(2007 JIE ✔)의 토론토 휘발유, Byrne–de Roos(2019 AER ✔)의 호주 퍼스 휘발유 가격 선도.
  - Theocharis의 불안정 결과는 수학적 근거로 남긴다.
- *한국.* 오피넷 주유소별 일별 가격(설계에 이미 있다).
- *판정.* 독립 장으로 두지 않는다. 새 6장 '마크업과 경쟁 방식을 측정한다'에 흡수하고(1.4절 목차), 이론은 '중급 미시 10장, 게임이론 4장 요약'으로 받는다.

**4장. 제품 차별화**
- *지금.* 호텔링, d'Aspremont–Gabszewicz–Thisse(1979)의 부존재, Salop(1979), Mazzeo(2002 ✔).
- *담아야 할 것.*
  - 로짓 무작위 효용을 차별화의 둘째 언어로 둔다. 5장 수요 추정으로 가는 다리다.
  - 수직 차별화를 다룬다(Shaked–Sutton 1982 ✗).
  - 제품 재배치를 다룬다(Stanford 257 "Repositioning").
  - 연결: 국제무역론 4장(다양성 선호)과 중급 미시 9장(독점적 경쟁).
- *한국.* 소상공인시장진흥공단 상가(상권)정보, 가맹사업 영업지역(설계에 있다).
- *판정.* 유지하고 3장 자리로 당긴다.

**5장. 시장지배력을 측정한다 → 둘로 나눈다**
- *지금.* 러너 지수와 HHI, 수요 쪽 도구변수와 BLP, 생산 쪽 Hall(1988)과 De Loecker–Warzynski(2012), De Loecker–Eeckhout–Unger(2020), Bond et al.(2021)이 한 장에 있다. Toronto와 Stanford는 이것을 2~3개 단원에 나누어 가르친다.
- *5a 수요를 추정한다.*
  - 로짓에서 Berry(1994)의 역산 ln s_j − ln s_0 = δ_j를 유도한다.
  - 가격의 내생성과 도구(비용 이동 변수, BLP 도구, 차별화 도구)를 다룬다.
  - 중첩 로짓을 거쳐 무작위 계수 BLP(1995)로 간다. 축약 사상은 설계에 이미 있다.
  - 비모수 식별(Berry–Haile 2021 ✔)을 다룬다.
  - 실습은 PyBLP(Conlon–Gortmaker 2020 ✔. 미시 자료 확장은 2025 J. Econometrics, canon_fields.md)로 한다.
  - Hortaçsu–Joo의 순서(수요 → 공급과 마크업 → 반사실)를 따른다(next-series.md 4.2).
  - 한국: 한국자동차산업협회(KAMA)의 차종별 신차 판매와 제조사 가격표로 '한국 신차 시장 BLP'를 만들 수 있다. 자료의 차종 단위 공개 여부는 ✗이다.
- *5b 마크업과 경쟁 방식을 측정한다(옛 3장 흡수).*
  - 수요 쪽 마크업(Nevo 2001)과 경쟁 방식 검정(옛 3장)을 다룬다.
  - 생산 쪽: Hall(1988 ✔), De Loecker–Warzynski(2012 ✔).
  - 생산함수 추정(Toronto 2단원, Stanford 257): Olley–Pakes(1996)의 투자 제어함수, Levinsohn–Petrin(2003 ✔)의 중간재, Ackerberg–Caves–Frazer(2015 ✔)의 노동 공선성.
  - 상승 논쟁. De Loecker–Eeckhout–Unger(2020 ✔)는 미국 상장사의 매출 가중 평균 마크업이 1980년 1.21에서 2016년 1.61로 올랐다고 했다[초록 기억 △]. 이에 대한 반론은 다음과 같다.
    - Basu(2019 JEP ✔)와 Syverson(2019 JEP ✔)이 같은 호의 심포지엄에서 증거를 비판적으로 정리했다.
    - Bond–Hashemi–Kaplan–Zoch(2021 JME ✔): 매출로 추정한 산출 탄력성으로는 마크업이 식별되지 않는다.
    - Raval(2023 RES ✔): 같은 기업에서 가변 투입(노동, 재료)을 바꾸면 마크업의 수준과 추세가 달라진다.
    - Traina(2018, 판관비 포함 시 상승이 완만하다) ✗.
    - '좋은 집중과 나쁜 집중'(Covarrubias–Gutiérrez–Philippon 2020 ✔).
    - 슈퍼스타 기업과 노동 몫(Autor et al. 2020 QJE ✔).
  - 종합 조사: De Loecker–Syverson(2021) △.
  - 한국: OpenDART의 매출원가·판관비로 두 정의의 마크업을 구하는 연습은 설계에 있고 유지한다. 공정위 시장구조조사(CR3, HHI)의 최신판과 주기는 ✗이다. 한국 기업 마크업 추정 연구(한국은행, KDI)는 찾지 못했다 ✗.
- *판정.* 나눈다(+1). 근거: Toronto 2·3·4단원, Stanford 257 수요 추정 3회와 생산성 3회, MIT 14.271 7–8강, Hortaçsu–Joo.

**6장. 진입 저지와 설비**
- *지금.* Dixit(1980), Stackelberg, 경합 가능 시장, 연쇄점 역설, Goolsbee–Syverson(2008 ✔).
- *빠진 것: 배제 행위.* POSTECH(약탈), Berkeley 2006(약탈), B&P 16장, MIT 14.271(전략적 투자)이 다룬다.
  - 약탈 가격과 회수 가능성.
  - 배타 조건(Aghion–Bolton 1987, Rasmusen–Ramseyer–Wiley 1991 ✗).
  - 끼워팔기(Whinston 1990).
  - 충성 리베이트.
- *한국.* 아래 사건은 모두 ✗이다. 공정위 의결서와 판결문으로 확인해야 한다.
  - 퀄컴 표준필수특허 사건: 2016년 공정위 1조 원대 과징금, 2023년 대법원 확정으로 기억한다.
  - 구글 안드로이드 OS 파편화 금지 사건(2021).
  - 인텔 리베이트 사건(2008).
- *판정.* '진입 저지와 배제'로 넓힌다.

**7장. 시장지배력과 혁신**
- *중복.* 게임이론 7장(Arrow, Gilbert–Newbery, Aghion et al.이 모두 거기 있다).
- *담아야 할 것.*
  - 이론은 요약으로 받는다.
  - 실증의 대립을 중심에 둔다. Aghion–Bloom–Blundell–Griffith–Howitt(2005 QJE ✔)의 역U자, Bloom–Draca–Van Reenen(2016 RES ✔), Autor–Dorn–Hanson–Pisano–Shu(2020 AER: Insights ✔).
  - 특허 제도(B&P 19장)를 다룬다.
  - 킬러 인수(Cunningham–Ederer–Ma 2021 JPE ✔)로 합병 장과 잇는다. 이 연구는 신약 인수의 약 5.3~7.4%가 경쟁 프로젝트를 죽이려는 인수라고 추정했다[초록 기억 △].
- *한국.* KIPRIS 특허, 공정위 시장구조조사(설계에 있다).
- *판정.* 유지한다. 이론 유도를 줄여서 생긴 자리에 실증 설계와 킬러 인수를 넣는다. 합병 장 뒤로 옮기는 것도 고려한다(1.4절).

**8장. 담합**
- *중복.* 게임이론 9장.
- *담아야 할 것(실증과 정책).*
  - 철도 카르텔(Porter 1983)과 카르텔 성공의 결정 요인(Levenstein–Suslow 2006 JEL ✔).
  - 자진신고 감면의 효과(Miller 2009 AER ✗).
  - 가격 선도를 통한 암묵적 조정(Byrne–de Roos 2019 ✔).
  - 알고리즘 담합. Calvano–Calzolari–Denicolò–Pastorello(2020 AER ✔)는 Q-학습 가격 알고리즘이 소통 없이 경쟁 가격보다 높은 가격과 처벌 전략을 학습함을 보였다[초록 기억 △]. Assad–Clark–Ershov–Xu(2024 JPE ✔)는 독일 주유소에서 알고리즘 가격 채택이 마진을 높였고, 복점에서 두 주유소가 모두 채택할 때 효과가 컸음을 보였다[수치는 기억 △: 약 9%, 복점 둘 다 채택 시 약 28%]. 알고리즘의 가격 갱신 빈도 경쟁은 Brown–MacKay(NBER w28860 ✔, 출판본 △)가 다룬다.
  - 정보 교환을 다룬다.
- *한국.* 공정위 의결서, 통계연보(사건 수와 과징금; canon_fields.md에서 2025년도판 게시 확인).
  - 아래는 모두 ✗이다. 2021년 공정거래법 개정의 정보교환 담합 규정, 은행 LTV 정보교환 사건, 이동통신 3사 판매장려금 사건(2025년으로 기억한다), 조달청·공정위의 입찰담합 징후분석시스템.
- *판정.* 유지한다. 반복 게임의 유도는 게임이론 9장에 맡기고, 적발, 자진신고, 알고리즘으로 다시 짠다.

**9장. 경매**
- *중복.* 게임이론 10장(수식과 증거가 같다).
- *담아야 할 것(실증과 조달).*
  - 입찰로부터 가치 분포를 비모수로 되찾는 방법(Guerre–Perrigne–Vuong 2000 ✔).
  - 공개 대 봉인과 진입(Athey–Levin–Seira 2011 QJE ✔).
  - 입찰 담합의 적발(Porter–Zona 1993 JPE ✔).
  - 다수재·주파수 경매(Stanford 257).
  - 검색 광고 경매 GSP(Edelman–Ostrovsky–Schwarz 2007; 1.5절 표).
  - 실증 메커니즘 설계(Stanford 257). 매칭 시장은 LSE EC313이 다룬다.
- *한국.* 나라장터 개찰 결과(공공데이터포털, 설계에 있다). 적격심사의 복수예비가격(예비가격 여럿 가운데 추첨해 예정가격을 정하는 방식)은 한국 고유의 경매 설계로, 연습 소재가 된다. 세부 규칙은 ✗이다. 2018년 5G 주파수 경매의 낙찰 총액도 ✗이다.
- *판정.* 유지한다. 이론은 게임이론 10장에 맡기고 실증과 조달로 돌린다.

**10장. 합병**
- *지금.* 로짓 모의실험, UPP(Farrell–Shapiro 2010 ✔), Williamson 상충, Farrell–Shapiro(1990), Ashenfelter–Hosken(2010 ✔), Nevo(2000 ✔).
- *담아야 할 것.*
  - 사후 평가의 축적: Kwoka(2015, MIT Press ✔), Bhattacharya–Illanes–Stillerman(2023, NBER w31123 ✔).
    - 주의: 이 논문의 저자는 'Padi'가 아니라 David Stillerman이다.
  - 모의실험이 놓치는 합병 뒤 조정 효과(Miller–Weinberg 2017 Econometrica ✔, MillerCoors).
  - 킬러 인수(Cunningham–Ederer–Ma 2021).
  - 공동 소유. Azar–Schmalz–Tecu(2018 JF ✔)는 미국 항공 노선에서 기관투자자의 공동 소유가 운임을 높였다고 보고했다[크기는 기억 △: 3~7%]. 반론은 Dennis–Gerardi–Schenone(2022 JF ✔, 효과 없음)이고, 측정은 Backus–Conlon–Sinkinson(2021 AEJ: Micro ✔)이 다룬다.
  - 심사 기준. 2023년 미국 합병지침(HHI 1,800, 증가분 100으로 기억한다)과 공정위 기업결합 심사기준의 안전지대 수치는 ✗이다.
- *한국.* 통계연보의 기업결합 심사 건수 ✔(canon_fields.md). 아래 사건은 ✗이며 공정위 보도자료로 확인해야 한다.
  - 대한항공–아시아나: 공정위 조건부 승인, 2024년 말 결합 완료로 기억한다.
  - 배민–요기요: 2020년, 요기요 매각 조건.
  - SKT–CJ헬로비전: 2016년 불허.
- *판정.* 유지한다. 사후 평가와 킬러 인수를 넣는다. 공동 소유는 새 '기업집단과 소유' 장과 나눈다.

**11장. 기업 크기의 분포: 대표 기업은 없다**
- *지금.* Gibrat과 Simon, Lucas(1977)의 상쇄 논증, Gabaix(2011), Axtell(2001), Syverson(2004).
- *담아야 할 것.*
  - 생산성의 분산과 재배분을 다룬다. Olley–Pakes(1996)의 집계 생산성 분해(가중치 없는 평균 + 점유율과 생산성의 공분산), Hsieh–Klenow(2009), Syverson(2011 JEL ✔).
  - 슈퍼스타 기업(Autor et al. 2020)을 다룬다.
  - 긴장의 장이므로 Gabaix의 입자 잔차는 유지한다.
- *한국.* OpenDART 상장사 매출(설계에 있다). 대기업집단의 자산 비중은 공정위 지정 자료에서 얻는다 ✗.
- *판정.* 유지한다(긴장의 장). 생산성 분해를 더하고 새 기업집단 장으로 넘기는 다리를 둔다.

**12장. 연결된 기업: 공급망과 수직 관계 → 수직 관계 중심으로**
- *중복.* 중급 거시 18장, 계산경제학 11장과 같은 질문, 같은 수다.
- *담아야 할 것(B&P 17장, POSTECH 수직합병, Handbook vol. 4의 Lee–Whinston–Yurukoglu).*
  - 이중 마진(Spengler 1950).
  - 수직 제한(재판매가격 유지, 배타 지역).
  - 봉쇄(Ordover–Saloner–Salop 1990; Hart–Tirole 1990, 둘 다 ✗).
  - 협상 모형(Nash-in-Nash)과 수직 통합의 후생(Crawford–Lee–Whinston–Yurukoglu 2018 Econometrica ✔).
  - 수직 결합 심사.
  - 공급망 전파(Acemoglu et al. 2012; Barrot–Sauvagnat 2016 QJE ✔; Carvalho et al. 2021)는 한 절로 줄이고 거시 18장을 가리킨다.
- *한국.* 하도급(하도급법, 기술 유용), 가맹사업의 필수품목·차액가맹금. 둘 다 세부는 ✗이다. 2019년 일본 수출 규제는 설계에 있다.
- *판정.* 수직 관계 중심으로 다시 쓴다. 토대 4절이 11–12장에 배정한 긴장(상쇄 논증)은 11장에 두고, 12장에서는 한 절로 받는다. 다른 안은 긴장을 거시 18장에 넘기는 것이다. 이 결정은 `docs/part3-foundations.md` 4절의 배정을 바꾸므로 편집 결정이 필요하다.

**13장. 플랫폼: 양면 시장**
- *지금.* Rochet–Tirole(2003), Armstrong(2006), Katz–Shapiro, 경쟁적 병목, Rysman(2004), 쏠림의 고정점.
- *담아야 할 것.*
  - Rochet–Tirole(2006 RAND ✔, 진행 보고), Weyl(2010 AER ✔, 다면 플랫폼의 가격 이론), Jullien–Pavan–Rysman(2021 ✔).
  - 자사 우대(Hagiu–Teh–Wright 2022; 1.5절 표).
  - 플랫폼 합병과 네트워크 효과의 측정(Farronato–Fong–Fradkin, NBER w28047 ✔, 출판본 △).
  - 데이터와 시장지배력(Kirpalani–Philippon, NBER w28023 ✔).
  - 디지털 시장 규제(MIT 14.271 11강 "Regulating the Tech Giants").
- *EU DMA ✔.* Regulation (EU) 2022/1925. 2022-09-14 채택, 2022-10-12 관보 게재, 2022-11-01 발효, 2023-05-02 적용 개시([DMA 공식 페이지](https://digital-markets-act.ec.europa.eu/about-dma_en)). 집행위원회는 Apple의 반조종(anti-steering) 의무 위반에 5억 유로, Meta의 '개인정보를 덜 쓰는 선택지' 의무 위반에 2억 유로의 벌금을 부과했다([IP/25/1085](https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1085) ✔. 날짜는 보도자료 본문에 없어 2025년 4월로 기억한다 △).
- *한국 플랫폼법 현황(2026-11 기준).*
  - 여당은 독과점 규율('독점규제법') 대신 '거래공정화법'을 먼저 추진했다. 2025년 12월 이정문 의원 안을 단일안으로 정무위에 상정했다([전자신문 2026-01-01](https://www.etnews.com/20251227000019) ✔).
  - 공정화법안은 2026-11 현재 정무위에 계류 중이다. 내용은 수수료 체계·노출 기준·정산 방식의 계약서 명시, 거래조건 변경의 사전 고지, 판매대금 지급 기한이다. 미국 업계 단체 5곳이 2026-11-02 USTR에 대응을 요구했고, 2026년 7월에는 국방수권법 수정안이 공동 발의되었으나 본회의 심의 대상이 되지 않았다([파이낸셜뉴스·뉴스1 2026-11-05](https://www.fnnews.com/news/202611050602421115) ✔).
  - 공정위는 입법 정체 속에 공정거래법 시행령(시장지배적지위 남용)을 25년 만에 고치려 한다. 개정안은 비공개 정보 유용, 경쟁제한적 끼워팔기를 별도 유형으로 신설, 플랫폼 우회 방해, 디지털 핵심 데이터·소프트웨어 접근 차단을 담는다. 입법예고는 2026-12-16까지이고 2027년 상반기 완료가 목표다([와이드경제 2026-11-10](https://www.widedaily.com/news/articleView.html?idxno=303296) ✔).
  - 같은 기사는 대법원이 2025년 10월 네이버 쇼핑 알고리즘(자사 우대) 사건에서 공정위 제재를 취소 취지로 파기환송했다고 전한다(보도 기준이고 판결문은 ✗).
- *배달앱.*
  - 상생협의체는 2024-11-14 12차 회의에서 중개수수료를 9.8%에서 매출 구간별 2.0~7.8%로 낮추는 차등안에 합의했다. 입점업체 단체 일부는 퇴장했다([바이라인네트워크 2024-11-14](https://byline.network/2024/11/14_20192773), [ZDNet](https://zdnet.co.kr/view/?no=20241114184425) △ 검색 요약).
  - 2026-04-10 을지로위원회 주도의 새 협의체 1차 회의가 열렸고 2차는 취소되었다. 배민의 '라이트요금제'(배달 1km 제한, 중개수수료 5%대 후반, 매출 4구간을 2구간으로 통합)에 점주 단체가 반발하며 수수료 상한제를 요구했다([비즈워치 2026-05-07](https://news.bizwatch.co.kr/article/consumer/2026/05/06/0035) ✔).
  - 국회 계류 법안: 송재봉·김원이 의원(소상공인법 개정), 이강일 의원(배달플랫폼 거래 공정화), 김남근 의원(음식배달플랫폼 이용료)([전자신문](https://www.etnews.com/20251227000019) ✔).
- *모빌리티.* 공정위는 2026-11-16 카카오모빌리티·티맵모빌리티·씨엠엔피·와이엘피에 대해 동의의결 절차를 시작했다([공정위 보도자료 목록](https://www.ftc.go.kr/www/selectReportUserList.do?key=10) ✔. 사건의 내용은 목록에 없다 ✗).
- *판정.* 유지하고 넓힌다. 확장안에서는 '디지털 시장의 규제'를 독립 장으로 나눈다.

**새 장 후보 A. 탐색, 전환 비용, 광고**
- *근거(2곳 이상).* MIT 14.271(탐색 3회와 광고 1회), Stanford 257(소비자 탐색, 공간 탐색 마찰), MIT 14.27(가격 탐색, 난독화, 검색·디스플레이 광고), Hortaçsu–Joo(소비자 탐색), B&P 6·7·12·13장, POSTECH(광고).
- *담을 것.*
  - Diamond(1971)의 역설과 가격 분산 모형(Varian 1980; Stahl 1989, 둘 다 ✗).
  - 난독화와 탐색 비용(Ellison–Ellison 2009; 1.5절 표).
  - 전환 비용(Klemperer 1995; 1.5절 표).
  - 광고의 정보·설득·보완 관점.
  - 인덱스 펀드 시장의 탐색 비용(Hortaçsu–Syverson 2004 QJE ✗)은 금융경제학과 잇는 다리가 된다.
- *한국.* 오피넷 가격 분산, 이동통신 번호이동(전환 비용), 온라인 보험 비교 서비스(✗).

**새 장 후보 B. 기업집단과 소유 구조(재벌, 공동 소유)**
- *근거.* 시리즈 22권 어디에도 재벌·기업집단 장이 없다(`grep` 결과, 금융경제학 9장의 부채비율 200% 한 줄뿐). 정갑영 외 7판에 '한국 산업의 시장구조' 장이 있다(canon_fields.md). 해외 강의계획서에는 없으므로 '2곳 이상의 해외 강의' 기준은 충족하지 않는다. 대신 한국 학생에게 필수라는 점과 MIT 14.27의 '알리바바와 기업지배구조' 같은 소유 구조 단원이 근거다.
- *담을 것.*
  - 기업집단의 이론과 '모범인가 기생인가'(Khanna–Yafeh 2007 JEL ✔).
  - 피라미드 소유의 이론(Almeida–Wolfenzon 2006)과 한국 재벌의 구조(Almeida–Park–Subrahmanyam–Wolfenzon 2011 JFE ✔).
  - 터널링(Johnson–La Porta–Lopez-de-Silanes–Shleifer 2000 AER P&P ✔; Bertrand–Mehta–Mullainathan 2002 △).
  - 한국 재벌 계열사 합병의 터널링(Bae–Kang–Kim 2002 JF ✔).
  - 다각화의 비용(Ferris–Kim–Kitsabunnarat 2003 JBF ✔).
  - 외환위기 전 지배구조와 수익성(Joh 2003 JFE ✔), 위기 때의 지배구조와 기업 가치(Baek–Kang–Park 2004 JFE ✔).
  - 공동 소유(10장에서 가져온다).
- *한국.* 공정위 기업집단포털(egroup.go.kr. 내용은 canon_fields.md에서도 열리지 않았다 ✗), 공시대상기업집단 지정(매년 5월). 2026년 지정 수는 ✗이다. 공정위는 2026-11-19 '2026년 공시대상기업집단 내부거래 현황'을 공개했다([보도자료 목록](https://www.ftc.go.kr/www/selectReportUserList.do?key=10) ✔. 수치는 ✗).
- *금융경제학과의 분담.* 시장구조와 내부 거래는 권 16, 소수주주와 기업 가치(코리아 디스카운트)는 권 19(2.3절의 새 장)가 맡는다.

#### 1.4 빠진 주제 점검표(과제가 지정한 항목)

| 주제 | 2곳 이상의 강의·교재 | 지금 설계 | 제안 |
|---|---|---|---|
| 마크업 상승과 측정 논쟁 | MIT 14.271(시장지배력 추정), Stanford 257(생산성), JEP 2019 심포지엄(Basu; Syverson) | 5장에 DEU와 Bond et al. | 5b장에서 확대 |
| 합병 분석과 사후 평가 | Stanford 257, LSE EC313, POSTECH, B&P 15장 | 10장(사후 평가 1편) | Kwoka, Bhattacharya et al., Miller–Weinberg 추가 |
| 수직 관계 | B&P 17장, POSTECH, Handbook vol. 4 | 12장에 이중 마진 한 줄 | 12장 재편 |
| 플랫폼과 양면 시장 | MIT 14.271(온라인 시장), 14.27, B&P(2021) | 13장 | 유지·확대 |
| 디지털 시장 규제(DMA, 플랫폼법) | MIT 14.271 11강, 14.27 | 13장 연습 한 줄 | 13장 확대 또는 독립 장 |
| 알고리즘 가격과 담합 | 해외 강의계획서 목록에서는 확인 못 함 ✗. 문헌은 AER 2020, JPE 2024 | 없음 | 8장 |
| 공동 소유 | 강의계획서에서는 확인 못 함 ✗. 문헌은 JF 2018, 2022, AEJ 2021 | 없음 | 10장 또는 새 장 B |
| 킬러 인수 | 강의계획서에서는 확인 못 함 ✗. 문헌은 JPE 2021 | 없음 | 7장 또는 10장 |
| 수요 추정(Berry 1994, BLP 1995) | Toronto 3, Stanford 257(3회), MIT 14.271, Hortaçsu–Joo | 5장의 일부 | 독립 장(5a) |
| 진입 모형(Bresnahan–Reiss 1991) | Toronto 5, Stanford 257, MIT 14.271, Hortaçsu–Joo | 1장 | 유지, 추정을 강화 |
| 생산성 추정(OP, LP, ACF) | Toronto 2, Stanford 257(3회) | 없음(DLW 식만) | 5b와 11장 |
| 경매(실증) | Stanford 257(3회), LSE, MIT 14.271, Hortaçsu–Joo | 9장(이론, 게임이론 10장과 중복) | 실증과 조달로 |
| 탐색과 정보 | MIT 14.271(3회), Stanford 257(2회), MIT 14.27, Hortaçsu–Joo, B&P 7·12–13 | 없음 | 새 장 A |
| 광고 | MIT 14.271, 14.27, B&P 6, POSTECH | 없음 | 새 장 A |
| 내구재와 시점 간 차별 | MIT 14.271 1–2강, B&P 10 | 없음 | 2장 |
| 배제(약탈, 끼워팔기, 배타 조건) | POSTECH, Berkeley 2006, B&P 16, MIT 14.271 | 6장은 진입 저지만 | 6장 확대 |
| 동태 모형(Rust, 동태 게임) | Stanford 257, MIT 14.271, Hortaçsu–Joo, Handbook vol. 4(ACR 2021) | 없음 | 학부에는 선택 절. 계산경제학 6장(가치함수 반복)을 가리킨다 |
| 재벌과 기업집단 | 한국 교재(정갑영 외 7판). 해외 강의계획서에는 없음 | 시리즈 전체에 없음 | 새 장 B |
| 매칭 시장 | LSE EC313 | 없음 | 낮은 우선. 게임이론이나 미시에서 다룬다 |

#### 1.5 서지 검증표(권 16)

| 서지 | 상태 | DOI·출처 |
|---|---|---|
| Bresnahan, T. & Reiss, P. (1991). Entry and competition in concentrated markets. *JPE* 99(5): 977–1009 | ✔ | [10.1086/261786](https://doi.org/10.1086/261786) |
| Berry, S. (1992). Estimation of a model of entry in the airline industry. *Econometrica* 60(4): 889–917 | ✔† | [10.2307/2951571](https://doi.org/10.2307/2951571) |
| Mankiw, N. G. & Whinston, M. (1986). Free entry and social inefficiency. *RAND J. Econ.* 17(1): 48–58 | ✔† | [10.2307/2555627](https://doi.org/10.2307/2555627) |
| Bresnahan, T. (1992). Sutton's *Sunk Costs and Market Structure* (서평). *RAND J. Econ.* 23(1): 137– | ✔ | [10.2307/2555437](https://doi.org/10.2307/2555437) |
| Grennan, M. (2013). Price discrimination and bargaining: Evidence from medical devices. *AER* 103(1): 145–177 | ✔ | [10.1257/aer.103.1.145](https://doi.org/10.1257/aer.103.1.145) |
| Dubé, J.-P. & Misra, S. (2023). Personalized pricing and consumer welfare. *JPE* 131(1): 131–189 | ✔ | [10.1086/720793](https://doi.org/10.1086/720793) |
| Rhodes, A. & Zhou, J. (2024). Personalized pricing and competition. *AER* 114(7): 2141–2170 | ✔ | [10.1257/aer.20221524](https://doi.org/10.1257/aer.20221524) |
| Graddy, K. (1995). Testing for imperfect competition at the Fulton fish market. *RAND J. Econ.* 26(1): 75–92 | ✔† | [10.2307/2556036](https://doi.org/10.2307/2556036) |
| Mazzeo, M. (2002). Product choice and oligopoly market structure. *RAND J. Econ.* 33(2): 221–242 | ✔† | [10.2307/3087431](https://doi.org/10.2307/3087431) |
| Noel, M. (2007). Edgeworth price cycles: Evidence from the Toronto retail gasoline market. *J. Ind. Econ.* 55(1): 69–92 | ✔ | [10.1111/j.1467-6451.2007.00303.x](https://doi.org/10.1111/j.1467-6451.2007.00303.x) |
| Byrne, D. & de Roos, N. (2019). Learning to coordinate: A study in retail gasoline. *AER* 109(2): 591–619 | ✔ | [10.1257/aer.20170116](https://doi.org/10.1257/aer.20170116) |
| Genesove, D. & Mullin, W. (1998). Testing static oligopoly models: Conduct and cost in the sugar industry, 1890–1914. *RAND J. Econ.* 29(2): 355–377 | ✔ | [10.2307/2555893](https://doi.org/10.2307/2555893) |
| Berry, S. (1994). Estimating discrete-choice models of product differentiation. *RAND J. Econ.* 25(2): 242–262 | ✔† | [10.2307/2555829](https://doi.org/10.2307/2555829) |
| Berry, S., Levinsohn, J. & Pakes, A. (1995). Automobile prices in market equilibrium. *Econometrica* 63(4): 841–890 | ✔† | [10.2307/2171802](https://doi.org/10.2307/2171802) |
| Nevo, A. (2001). Measuring market power in the ready-to-eat cereal industry. *Econometrica* 69(2): 307–342 | ✔ | [10.1111/1468-0262.00194](https://doi.org/10.1111/1468-0262.00194) |
| Nevo, A. (2000). Mergers with differentiated products: The case of the ready-to-eat cereal industry. *RAND J. Econ.* 31(3): 395–421 | ✔† | [10.2307/2600994](https://doi.org/10.2307/2600994) |
| Conlon, C. & Gortmaker, J. (2020). Best practices for differentiated products demand estimation with PyBLP. *RAND J. Econ.* 51(4): 1108–1161 | ✔ | [10.1111/1756-2171.12352](https://doi.org/10.1111/1756-2171.12352) |
| Berry, S. & Haile, P. (2021). Foundations of demand estimation. *Handbook of IO* vol. 4: 1–62 | ✔ | [10.1016/bs.hesind.2021.11.001](https://doi.org/10.1016/bs.hesind.2021.11.001) |
| Hall, R. (1988). The relation between price and marginal cost in U.S. industry. *JPE* 96(5): 921–947 | ✔ | [10.1086/261570](https://doi.org/10.1086/261570) |
| De Loecker, J. & Warzynski, F. (2012). Markups and firm-level export status. *AER* 102(6): 2437–2471 | ✔ | [10.1257/aer.102.6.2437](https://doi.org/10.1257/aer.102.6.2437) |
| Olley, S. & Pakes, A. (1996). The dynamics of productivity in the telecommunications equipment industry. *Econometrica* 64(6): 1263–1297 | ✔† | [10.2307/2171831](https://doi.org/10.2307/2171831) |
| Levinsohn, J. & Petrin, A. (2003). Estimating production functions using inputs to control for unobservables. *REStud* 70(2): 317–341 | ✔ | [10.1111/1467-937x.00246](https://doi.org/10.1111/1467-937x.00246) |
| Ackerberg, D., Caves, K. & Frazer, G. (2015). Identification properties of recent production function estimators. *Econometrica* 83(6): 2411–2451 | ✔ | [10.3982/ecta13408](https://doi.org/10.3982/ecta13408) |
| De Loecker, J., Eeckhout, J. & Unger, G. (2020). The rise of market power and the macroeconomic implications. *QJE* 135(2): 561–644 | ✔ | [10.1093/qje/qjz041](https://doi.org/10.1093/qje/qjz041) |
| Basu, S. (2019). Are price-cost markups rising in the United States? A discussion of the evidence. *JEP* 33(3): 3–22 | ✔ | [10.1257/jep.33.3.3](https://doi.org/10.1257/jep.33.3.3) |
| Syverson, C. (2019). Macroeconomics and market power: Context, implications, and open questions. *JEP* 33(3): 23–43 | ✔ | [10.1257/jep.33.3.23](https://doi.org/10.1257/jep.33.3.23) |
| Bond, S., Hashemi, A., Kaplan, G. & Zoch, P. (2021). Some unpleasant markup arithmetic. *J. Monetary Econ.* 121: 1–14 | ✔ | [10.1016/j.jmoneco.2021.05.004](https://doi.org/10.1016/j.jmoneco.2021.05.004) |
| Raval, D. (2023). Testing the production approach to markup estimation. *REStud* 90(5): 2592–2611 | ✔ | [10.1093/restud/rdad002](https://doi.org/10.1093/restud/rdad002) |
| Covarrubias, M., Gutiérrez, G. & Philippon, T. (2020). From good to bad concentration? US industries over the past 30 years. *NBER Macro Annual* 34: 1–46 | ✔ | [10.1086/707169](https://doi.org/10.1086/707169) |
| Autor, D., Dorn, D., Katz, L., Patterson, C. & Van Reenen, J. (2020). The fall of the labor share and the rise of superstar firms. *QJE* 135(2): 645–709 | ✔ | [10.1093/qje/qjaa004](https://doi.org/10.1093/qje/qjaa004) |
| De Loecker, J. & Syverson, C. (2021). An industrial organization perspective on productivity. NBER w29229(*Handbook of IO* vol. 4 장) | △ | [10.3386/w29229](https://doi.org/10.3386/w29229) |
| Goolsbee, A. & Syverson, C. (2008). How do incumbents respond to the threat of entry? *QJE* 123(4): 1611–1633 | ✔ | [10.1162/qjec.2008.123.4.1611](https://doi.org/10.1162/qjec.2008.123.4.1611) |
| Aghion, P., Bloom, N., Blundell, R., Griffith, R. & Howitt, P. (2005). Competition and innovation: An inverted-U relationship. *QJE* 120(2): 701–728 | ✔ | [10.1162/0033553053970214](https://doi.org/10.1162/0033553053970214) |
| Bloom, N., Draca, M. & Van Reenen, J. (2016). Trade induced technical change? *REStud* 83(1): 87–117 | ✔ | [10.1093/restud/rdv039](https://doi.org/10.1093/restud/rdv039) |
| Autor, D., Dorn, D., Hanson, G., Pisano, G. & Shu, P. (2020). Foreign competition and domestic innovation: Evidence from US patents. *AER: Insights* 2(3): 357–374 | ✔ | [10.1257/aeri.20180481](https://doi.org/10.1257/aeri.20180481) |
| Cunningham, C., Ederer, F. & Ma, S. (2021). Killer acquisitions. *JPE* 129(3): 649–702 | ✔ | [10.1086/712506](https://doi.org/10.1086/712506) |
| Porter, R. (1983). A study of cartel stability: The Joint Executive Committee, 1880–1886. *Bell J. Econ.* 14(2): 301–314 | ✔† | [10.2307/3003634](https://doi.org/10.2307/3003634) |
| Green, E. & Porter, R. (1984). Noncooperative collusion under imperfect price information. *Econometrica* 52(1): 87–100 | ✔† | [10.2307/1911462](https://doi.org/10.2307/1911462) |
| Levenstein, M. & Suslow, V. (2006). What determines cartel success? *JEL* 44(1): 43–95 | ✔ | [10.1257/002205106776162681](https://doi.org/10.1257/002205106776162681) |
| Calvano, E., Calzolari, G., Denicolò, V. & Pastorello, S. (2020). Artificial intelligence, algorithmic pricing, and collusion. *AER* 110(10): 3267–3297 | ✔ | [10.1257/aer.20190623](https://doi.org/10.1257/aer.20190623) |
| Assad, S., Clark, R., Ershov, D. & Xu, L. (2024). Algorithmic pricing and competition: Empirical evidence from the German retail gasoline market. *JPE* 132(3): 723–771 | ✔ | [10.1086/726906](https://doi.org/10.1086/726906) |
| Brown, Z. & MacKay, A. (2021). Competition in pricing algorithms. NBER w28860(출판본 AEJ: Micro로 기억 △) | △ | [10.3386/w28860](https://doi.org/10.3386/w28860) |
| Porter, R. & Zona, J. D. (1993). Detection of bid rigging in procurement auctions. *JPE* 101(3): 518–538 | ✔ | [10.1086/261885](https://doi.org/10.1086/261885) |
| Guerre, E., Perrigne, I. & Vuong, Q. (2000). Optimal nonparametric estimation of first-price auctions. *Econometrica* 68(3): 525–574 | ✔ | [10.1111/1468-0262.00123](https://doi.org/10.1111/1468-0262.00123) |
| Athey, S., Levin, J. & Seira, E. (2011). Comparing open and sealed bid auctions: Evidence from timber auctions. *QJE* 126(1): 207–257 | ✔ | [10.1093/qje/qjq001](https://doi.org/10.1093/qje/qjq001) |
| Lucking-Reiley, D. (1999). Using field experiments to test equivalence between auction formats. *AER* 89(5): 1063–1080 | ✔ | [10.1257/aer.89.5.1063](https://doi.org/10.1257/aer.89.5.1063) |
| Farrell, J. & Shapiro, C. (2010). Antitrust evaluation of horizontal mergers: An economic alternative to market definition. *B.E. J. Theor. Econ.* 10(1) | ✔ | [10.2202/1935-1704.1563](https://doi.org/10.2202/1935-1704.1563) |
| Ashenfelter, O. & Hosken, D. (2010). The effect of mergers on consumer prices: Evidence from five mergers on the enforcement margin. *J. Law Econ.* 53(3): 417–466 | ✔ | [10.1086/605092](https://doi.org/10.1086/605092) |
| Kwoka, J. (2015). *Mergers, Merger Control, and Remedies: A Retrospective Analysis of U.S. Policy*. MIT Press(Crossref 등록 2014) | ✔ | [10.7551/mitpress/9841.001.0001](https://doi.org/10.7551/mitpress/9841.001.0001) |
| Bhattacharya, V., Illanes, G. & Stillerman, D. (2023). Merger effects and antitrust enforcement: Evidence from US consumer packaged goods. NBER w31123 | ✔(원고본) | [10.3386/w31123](https://doi.org/10.3386/w31123) |
| Miller, N. & Weinberg, M. (2017). Understanding the price effects of the MillerCoors joint venture. *Econometrica* 85(6): 1763–1791 | ✔ | [10.3982/ecta13333](https://doi.org/10.3982/ecta13333) |
| Azar, J., Schmalz, M. & Tecu, I. (2018). Anticompetitive effects of common ownership. *JF* 73(4): 1513–1565 | ✔ | [10.1111/jofi.12698](https://doi.org/10.1111/jofi.12698) |
| Dennis, P., Gerardi, K. & Schenone, C. (2022). Common ownership does not have anticompetitive effects in the airline industry. *JF* 77(5): 2765–2798 | ✔ | [10.1111/jofi.13176](https://doi.org/10.1111/jofi.13176) |
| Backus, M., Conlon, C. & Sinkinson, M. (2021). Common ownership in America: 1980–2017. *AEJ: Micro* 13(3): 273–308 | ✔ | [10.1257/mic.20190389](https://doi.org/10.1257/mic.20190389) |
| Gabaix, X. (2011). The granular origins of aggregate fluctuations. *Econometrica* 79(3): 733–772 | △(원고본만 Crossref) | [NBER w15286](https://doi.org/10.3386/w15286) |
| Syverson, C. (2011). What determines productivity? *JEL* 49(2): 326–365 | ✔ | [10.1257/jel.49.2.326](https://doi.org/10.1257/jel.49.2.326) |
| Khanna, T. & Yafeh, Y. (2007). Business groups in emerging markets: Paragons or parasites? *JEL* 45(2): 331–372 | ✔ | [10.1257/jel.45.2.331](https://doi.org/10.1257/jel.45.2.331) |
| Almeida, H., Park, S. Y., Subrahmanyam, M. & Wolfenzon, D. (2011). The structure and formation of business groups: Evidence from Korean chaebols. *JFE* 99(2): 447–475 | ✔ | [10.1016/j.jfineco.2010.08.017](https://doi.org/10.1016/j.jfineco.2010.08.017) |
| Bae, K.-H., Kang, J.-K. & Kim, J.-M. (2002). Tunneling or value added? Evidence from mergers by Korean business groups. *JF* 57(6): 2695–2740 | ✔ | [10.1111/1540-6261.00510](https://doi.org/10.1111/1540-6261.00510) |
| Johnson, S., La Porta, R., Lopez-de-Silanes, F. & Shleifer, A. (2000). Tunneling. *AER* 90(2): 22–27 | ✔ | [10.1257/aer.90.2.22](https://doi.org/10.1257/aer.90.2.22) |
| Bertrand, M., Mehta, P. & Mullainathan, S. (2002). Ferreting out tunneling: An application to Indian business groups. *QJE* 117(1): 121–148 | △(NBER w7952만 Crossref) | [10.3386/w7952](https://doi.org/10.3386/w7952) |
| Ferris, S., Kim, K. & Kitsabunnarat, P. (2003). The costs (and benefits?) of diversified business groups: The case of Korean chaebols. *J. Banking Finance* 27(2): 251–273 | ✔ | [10.1016/s0378-4266(01)00248-5](https://doi.org/10.1016/s0378-4266(01)00248-5) |
| Joh, S. W. (2003). Corporate governance and firm profitability: Evidence from Korea before the economic crisis. *JFE* 68(2): 287–322 | ✔ | [10.1016/s0304-405x(03)00068-0](https://doi.org/10.1016/s0304-405x(03)00068-0) |
| Baek, J.-S., Kang, J.-K. & Park, K. S. (2004). Corporate governance and firm value: Evidence from the Korean financial crisis. *JFE* 71(2): 265–313 | ✔ | [10.1016/s0304-405x(03)00167-3](https://doi.org/10.1016/s0304-405x(03)00167-3) |
| Crawford, G., Lee, R., Whinston, M. & Yurukoglu, A. (2018). The welfare effects of vertical integration in multichannel television markets. *Econometrica* 86(3): 891–954 | ✔ | [10.3982/ecta14031](https://doi.org/10.3982/ecta14031) |
| Lee, R., Whinston, M. & Yurukoglu, A. (2021). Structural empirical analysis of contracting in vertical markets. NBER w29282(*Handbook of IO* vol. 4 장) | △ | [10.3386/w29282](https://doi.org/10.3386/w29282) |
| Barrot, J.-N. & Sauvagnat, J. (2016). Input specificity and the propagation of idiosyncratic shocks in production networks. *QJE* 131(3): 1543–1592 | ✔ | [10.1093/qje/qjw018](https://doi.org/10.1093/qje/qjw018) |
| Acemoglu, D., Carvalho, V., Ozdaglar, A. & Tahbaz-Salehi, A. (2012). The network origins of aggregate fluctuations. *Econometrica* 80(5): 1977–2016 | △(SSRN만) | [SSRN 1947096](https://doi.org/10.2139/ssrn.1947096) |
| Baqaee, D. & Farhi, E. (2019). The macroeconomic impact of microeconomic shocks: Beyond Hulten's theorem. *Econometrica* 87(4): 1155–1203 | △(원고본만) | [NBER w23145](https://doi.org/10.3386/w23145) |
| Rochet, J.-C. & Tirole, J. (2003). Platform competition in two-sided markets. *JEEA* 1(4): 990–1029 | ✔ | [10.1162/154247603322493212](https://doi.org/10.1162/154247603322493212) |
| Rochet, J.-C. & Tirole, J. (2006). Two-sided markets: A progress report. *RAND J. Econ.* 37(3): 645–667 | ✔ | [10.1111/j.1756-2171.2006.tb00036.x](https://doi.org/10.1111/j.1756-2171.2006.tb00036.x) |
| Armstrong, M. (2006). Competition in two-sided markets. *RAND J. Econ.* 37(3): 668–691 | ✔ | [10.1111/j.1756-2171.2006.tb00037.x](https://doi.org/10.1111/j.1756-2171.2006.tb00037.x) |
| Weyl, E. G. (2010). A price theory of multi-sided platforms. *AER* 100(4): 1642–1672 | ✔ | [10.1257/aer.100.4.1642](https://doi.org/10.1257/aer.100.4.1642) |
| Jullien, B., Pavan, A. & Rysman, M. (2021). Two-sided markets, pricing, and network effects. *Handbook of IO* vol. 4: 485–592 | ✔ | [10.1016/bs.hesind.2021.11.007](https://doi.org/10.1016/bs.hesind.2021.11.007) |
| Rysman, M. (2004). Competition between networks: A study of the market for yellow pages. *REStud* 71(2): 483–512 | ✔ | [10.1111/0034-6527.00512](https://doi.org/10.1111/0034-6527.00512) |
| Farronato, C., Fong, J. & Fradkin, A. (2020). Dog eat dog: Measuring network effects using a digital platform merger. NBER w28047 | △ | [10.3386/w28047](https://doi.org/10.3386/w28047) |
| Kirpalani, R. & Philippon, T. (2020). Data sharing and market power with two-sided platforms. NBER w28023 | △ | [10.3386/w28023](https://doi.org/10.3386/w28023) |
| Asker, J., Collard-Wexler, A. & De Loecker, J. (2017). Market power, production (mis)allocation, and OPEC. NBER w23801(출판본 JPE 2019로 기억 △) | △ | [10.3386/w23801](https://doi.org/10.3386/w23801) |
| Einav, L. & Levin, J. (2010). Empirical industrial organization: A progress report. *JEP* 24(2): 145–162 | ✔ | [10.1257/jep.24.2.145](https://doi.org/10.1257/jep.24.2.145) |
| Ciliberto, F. & Tamer, E. (2009). Market structure and multiple equilibria in airline markets. *Econometrica* 77(6): 1791–1828 | ✔ | [10.3982/ecta5368](https://doi.org/10.3982/ecta5368) |
| Berry, S. & Waldfogel, J. (1999). Free entry and social inefficiency in radio broadcasting. *RAND J. Econ.* 30(3): 397–420 | ✔† | [10.2307/2556055](https://doi.org/10.2307/2556055) |
| Hagiu, A., Teh, T.-H. & Wright, J. (2022). Should platforms be allowed to sell on their own marketplaces? *RAND J. Econ.* 53(2): 297–327 | ✔ | [10.1111/1756-2171.12408](https://doi.org/10.1111/1756-2171.12408) |
| Klemperer, P. (1995). Competition when consumers have switching costs. *REStud* 62(4): 515–539 | ✔ | [10.2307/2298075](https://doi.org/10.2307/2298075) |
| Whinston, M. (1990). Tying, foreclosure, and exclusion. *AER* 80(4): 837–859 | △(NBER w2995만) | [10.3386/w2995](https://doi.org/10.3386/w2995) |
| Aghion, P. & Bolton, P. (1987). Contracts as a barrier to entry. *AER* 77(3): 388–401 | ✗(Crossref에서 찾지 못함, 서지는 기억) | — |
| Edelman, B., Ostrovsky, M. & Schwarz, M. (2007). Internet advertising and the generalized second-price auction. *AER* 97(1): 242–259 | △(NBER w11765만) | [10.3386/w11765](https://doi.org/10.3386/w11765) |
| Ellison, G. & Ellison, S. F. (2009). Search, obfuscation, and price elasticities on the Internet. *Econometrica* 77(2): 427–452 | △(NBER w10570만) | [10.3386/w10570](https://doi.org/10.3386/w10570) |
| Almeida, H. & Wolfenzon, D. (2006). A theory of pyramidal ownership and family business groups. *JF* 61(6): 2637–2680 | △(NBER w11368만) | [10.3386/w11368](https://doi.org/10.3386/w11368) |
| Hsieh, C.-T. & Klenow, P. (2009). Misallocation and manufacturing TFP in China and India. *QJE* 124(4): 1403–1448 | △(SSRN만 확인) | [SSRN 1442871](https://doi.org/10.2139/ssrn.1442871) |
| Choi, J. P., Jeon, D.-S. & Whinston, M. (2026). Tying with network effects. *AER* 116(1): 332–374(Crossref 검색 중 발견한 최신 문헌. 플랫폼 끼워팔기 절의 후보) | ✔ | [10.1257/aer.20240461](https://doi.org/10.1257/aer.20240461) |

### Inferences

#### 빠진 주제(권 16)
1. **탐색, 전환 비용, 광고.** 가장 큰 빈칸이다. MIT 14.271(4회), Stanford 257(2회), MIT 14.27, Hortaçsu–Joo, B&P가 모두 다루는데 설계에는 단원이 없다. 한국 자료(오피넷 가격 분산, 번호이동)로 바로 측정할 수 있다.
2. **기업집단(재벌)과 소유 구조.** 시리즈 전체에 없다. 한국 경제학 전공자의 산업조직론에서 빠지면 안 된다. 공동 소유와 터널링이 같은 '소유 구조'라는 숨은 축 위에 놓인다. 10장이 이미 소유 구조를 숨은 축으로 쓰고 있다.
3. **생산함수와 생산성 추정.** 5장의 De Loecker–Warzynski 식은 생산함수 탄력성이 필요한데, 그 추정법(OP, LP, ACF)이 설계에 없다. 그래서 Bond et al.의 비판을 학생이 읽을 수 없다.
4. **배제 행위(약탈, 끼워팔기, 배타 조건).** 한국 공정위의 대형 사건(퀄컴, 구글)이 이 유형이다. 플랫폼 시행령 개정안도 '경쟁제한적 끼워팔기'를 신설한다.
5. **합병 사후 평가, 킬러 인수, 공동 소유, 알고리즘 담합.** 각각 한 절로 해당 장(10장, 7장, 8장)에 넣는다.
6. **내구재와 개인화 가격.** 2장에 넣는다.
7. **디지털 시장 규제(DMA, 한국 플랫폼법·시행령).** 13장에 넣는다.

#### 고칠 장(권 16)
- **3장**은 중급 미시 10장, 게임이론 4장과 중복된다. 독립 장을 없애고 '경쟁 방식을 자료로 가린다'로 바꾸어 마크업 장에 흡수한다.
- **5장**은 둘로 나눈다(수요 추정 / 마크업과 경쟁 방식).
- **2, 7, 8, 9장**은 앞 권(미시 9장, 게임 7·9·10장)과 같은 증거(Graddy, Lucking-Reiley)와 같은 수치를 쓴다. 이론은 1쪽 요약으로 받고 본문을 실증(Grennan, Dubé–Misra / 혁신 실증의 대립 / 적발과 알고리즘 / GPV, Athey–Levin–Seira, 조달)으로 돌린다. 그러면 '같은 구조를 다른 권에서 다시 만난다'는 시리즈의 장점은 살고 중복은 없어진다.
- **6장**은 '진입 저지와 배제'로 넓힌다.
- **12장**은 수직 관계 중심으로 다시 쓴다. 공급망 전파는 거시 18장과 계산 11장에 이미 있으므로 한 절로 줄인다. 다만 토대 4절의 긴장 배정을 바꾸는 문제이므로 편집 결정이 필요하다.
- **13장**은 DMA, 한국 플랫폼법, 시행령, 배달앱, 카카오모빌리티를 넣어 넓힌다.
- 장 번호가 바뀌면 다른 권의 '산업조직론 N장' 참조(공공경제학 6장, 계산경제학 4장 등)를 고쳐야 한다.

#### 목차 제안(권 16)
권장안은 15장이다(+2: 3장 흡수 −1, 5장 분할 +1, 새 장 A +1, 새 장 B +1). 순서는 Hortaçsu–Joo의 수요 → 마크업 → 반사실 사슬을 끊지 않도록 짰다.

1. 진입과 시장의 크기 — 한 시장에는 기업이 몇 개 들어서는가?(진입 문턱 추정 강화)
2. 독점의 가격표 — 시장지배력을 가진 기업은 왜 가격을 하나만 매기지 않는가?(내구재, 개인화 가격 추가. 증거 교체)
3. 제품 차별화 — 비슷한 물건을 파는 기업은 서로 얼마나 떨어져 자리 잡는가?(옛 4장. 로짓 무작위 효용 추가)
4. **탐색, 전환 비용, 광고** — 같은 휘발유가 왜 이웃 주유소에서 다른 값에 팔리는가?(신설)
5. **수요를 추정한다** — 판매량과 가격 자료에서 대체의 크기를 어떻게 읽는가?(옛 5장 앞부분. PyBLP)
6. **마크업과 경쟁 방식을 측정한다** — 한국 기업의 가격은 한계비용보다 얼마나 높고, 그것은 올랐는가?(옛 5장 뒷부분 + 옛 3장 + 생산함수 추정)
7. 담합 — 경쟁자들은 왜 함께 가격을 올리고, 그 합의는 언제 끝나며, 알고리즘은 그것을 바꾸는가?(옛 8장)
8. 합병 — 두 경쟁자가 합치면 가격은 얼마나 오르고, 합병 뒤 실제로 올랐는가?(옛 10장. 사후 평가, 킬러 인수)
9. 진입 저지와 배제 — 기존 기업은 진입자를 막을 수 있고, 막는 계약은 언제 위법인가?(옛 6장 확대)
10. 시장지배력과 혁신 — 경쟁은 혁신을 늘리는가, 줄이는가?(옛 7장)
11. 경매와 조달 — 공공 조달의 입찰 기록에서 담합과 가치를 어떻게 읽는가?(옛 9장)
12. 기업 크기의 분포: 대표 기업은 없다(옛 11장. 긴장의 장. 생산성 분해 추가)
13. **기업집단과 소유 구조** — 한 총수가 수십 개 회사를 지배하면 시장과 가격에 무엇이 바뀌는가?(신설. 공동 소유 포함)
14. 수직 관계 — 제조사와 유통사가 각각 마크업을 붙이면, 통합은 소비자에게 이득인가?(옛 12장 재편)
15. 플랫폼: 양면 시장과 그 규제 — 한쪽에는 무료로 팔고 다른 쪽에는 높은 수수료를 받는 이유는 무엇이고, 규제는 무엇을 바꾸는가?(옛 13장 확대)

- 최소안(14장): 3장 흡수, 5장 분할, 새 장 B만 넣는다. 탐색은 3장(차별화)의 한 절로 둔다.
- 확장안(16장): 15장을 '양면 시장'과 '디지털 시장의 규제'로 나눈다.
- 22권과 여덟 작업의 구조는 그대로 둔다. 장 수가 바뀌면 시리즈 총 장 수 301도 함께 바뀐다(권장안 +2).

### Gaps
- Harvard(Ec 1610?, Ec 2610), Yale, Stanford Econ 157, Berkeley Econ 121(2025 판)의 학부 IO 강의계획서를 찾지 못했다. 서울대·연세대·고려대 산업조직론 강의계획서도 공개본을 찾지 못했다. 한국 쪽은 POSTECH 하나뿐이다.
- MIT 14.27(2014)은 검색 요약으로만 확인했다. 14.272(IO II) 강의계획서는 보지 못했다.
- Hortaçsu–Joo의 장 목록(PUP 페이지가 이미지)과 Belleflamme–Peitz 2판의 제8부(네트워크·플랫폼) 장 목록을 읽지 못했다.
- 다음 수치는 초록이나 기억에 의존한다: Bresnahan–Reiss의 문턱 결과, De Loecker–Eeckhout–Unger의 1.21→1.61, Cunningham–Ederer–Ma의 5.3~7.4%, Azar–Schmalz–Tecu의 3~7%, Assad et al.의 9%와 28%, Calvano et al.의 학습 결과. 원문 대조가 필요하다.
- 한국의 개별 사건과 수치가 ✗이다: 퀄컴·구글·인텔·통신 3사·은행 LTV 의결, 대한항공–아시아나·배민–요기요·SKT–CJ헬로비전 결합 심사, 2023년 미국 합병지침과 공정위 심사기준의 HHI 기준, 2026년 공시대상기업집단 지정 수, 공정위 시장구조조사, 단말기유통법 폐지 시행일, 5G 주파수 경매 금액, 복수예비가격 규칙. 웹 검색 한도 소진 때문이다. 확인할 곳: 공정위 보도자료·의결서(ftc.go.kr, case.ftc.go.kr), 기업집단포털(egroup.go.kr), 법제처(law.go.kr), 과기정통부 보도자료.
- 대법원의 2025년 10월 네이버 쇼핑 파기환송은 와이드경제 보도 한 건으로만 확인했다. 판결문(사건번호)을 확인해야 한다.
- 한국 기업의 마크업 추정 연구(한국은행, KDI, 학술지)를 찾지 못했다.

---

## 2. 권 19 금융경제학: 2026년의 교재는 장마다 무엇을 담아야 하는가

### Takeaway
설계의 강점은 세 가지다. p = E(mx)라는 하나의 척추, 그로스먼–스티글리츠와 거래 없음이라는 두 긴장, 공매도 금지 같은 한국의 설계 있는 증거.

경제학과식 자산가격 강의(Campbell FDM, Cochrane 강의, Booth 34901)와 투자론식 강의(MIT 15.401, LSE FM214·FM322, BKM)에 견주면 다섯 가지가 빠져 있다.
1. 요인 모형과 '요인 동물원', 기계학습.
2. 현재가치 관계와 수익률 예측.
3. 시장 미시구조와 유동성.
4. 배당, 대리인 문제, 지배구조. 한국에서는 이것이 '코리아 디스카운트'이고, 2025~2026년 상법 개정 세 차례가 이 문제를 겨냥했다.
5. 중개 기관과 수요 체계에 기반한 자산 가격.

두 장은 다른 권과 증거까지 겹친다. 7장은 행동경제학 7장과, 12장은 화폐금융론 7·8장 및 계산경제학 12장과 겹친다.

권장안은 12장을 15장으로 늘리는 것이다.
- '요인', '수익률 예측', '지배주주와 소수주주(코리아 디스카운트)'를 새 장으로 더한다.
- 7장은 '거래와 유동성'으로, 12장은 '중개 기관과 자산 가격'으로 다시 잡는다.
- 기후·ESG와 암호자산은 절로 넣는다.

### Cited Findings

#### 2.1 주요 강의와 교재가 가르치는 것, 그리고 그 순서

| 강의·교재 | 수준·시기 | 다루는 순서 | 출처 |
|---|---|---|---|
| MIT 15.401 Finance Theory I (Andrew Lo) | MBA·상급 학부, 2008 가을 | 20회. 현재가치(2–4) → 채권(5–) → 주식(8–10) → 선도·선물·옵션 → 중간시험(11) → 위험과 수익, 포트폴리오 이론, CAPM과 APT, 자본 예산, 효율적 시장(–20). 필수 교재 Brealey–Myers–Allen 9판, 선택 교재 BKM *Investments* 8판. | [OCW syllabus](https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/syllabus) △(검색 요약); [readings](https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/pages/readings/) ✔(canon_fields.md) |
| MIT 15.415 | — | 찾지 못함 | ✗ |
| Yale ECON 252 Financial Markets (Robert Shiller) | 학부, 2011 봄 | 1 소개 → 2 위험과 금융위기 → 3 금융의 기술과 발명 → 4 분산 투자와 지원 기관 → 5 보험 → 7 효율적 시장 → 8 부채와 레버리지 순환 → 9 주식 → 10 부동산 → 11 행동재무 → 12 일탈·위기·규제 → 13 은행 → 15 선도·선물 → 17 옵션 → 18 통화정책 → 19 투자은행 → 20 전문 운용자 → 21 거래소·브로커·딜러·청산소 → 22 공공·비영리 금융(6·14는 초청 강연, 16은 미확인). | [Open Yale Courses](https://oyc.yale.edu/economics/econ-252-11/lecture-1) △(목록은 검색 요약으로 조합) |
| LSE FM214 Principles of Finance I(정량판) | 학부 2학년, 2026/27 | 자본시장 이론, 포트폴리오 이론, 주식·채권시장, CAPM, 효율적 시장, 파생상품 가격, 자금 원천. FM210보다 수학 모형과 통계 방법에 더 무게를 둔다. 교재 BMA. | [course guide](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/FM/2026_FM214.htm) ✔ |
| LSE FM215 Principles of Finance II | 학부 2학년, 2026/27 | 투자안 선택, 배당 정책, 자본 구조를 먼저 마찰 없는 세계에서, 다음에 마찰(세금, 파산 비용, 비효율·비경쟁 금융시장, 사익을 좇는 경영자)이 있는 세계에서 다룬다. | [course guide](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/FM/2026_FM215.htm) ✔ |
| LSE FM322 Derivatives | 학부 3학년, 2026/27 | 무차익, 복제, 위험중립 가격을 이산 시간에서 도입한 뒤 Black–Scholes로 간다. 주식 옵션, 선도·선물, 금리 파생상품을 다룬다. | [course guide](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/FM/2026_FM322.htm) ✔ |
| Princeton ECO 362/363 | 학부, 금융 부전공 필수 | 금융자산 가치평가 중심. 자본 예산, 자본 구조, 위험 관리, 유동성, 기업지배구조, 기업재무와 금융기관·시장의 상호작용. ECO 465는 찾지 못함. | [Bendheim Center](https://bcf.princeton.edu/academic-programs/minor-in-finance/requirements) △(검색 요약) |
| Berkeley Econ 136 Financial Economics | 학부 | 금융자산과 금융기관의 분석. 현대 자산 가치평가 이론, 금융 중개 기관과 그 규제. 2023–2025 강의자는 Stephen Bianchi. | [class listing](https://classes.berkeley.edu/node/444858) △ |
| Stanford ECON 140 | 학부 | "foundations of financial economics"라는 요람 설명뿐이다. | [Stanford Bulletin](https://bulletin.stanford.edu/courses/1133331) △ |
| Harvard Ec 2723 | 박사 | Campbell은 FDM이 자신이 20년 가까이 가르친 박사 2년차 자산가격 강의에 기초한다고 썼다. Ec 1723은 찾지 못했다. | [HKS 페이지](https://www.hks.harvard.edu/centers/mrcbg/programs/growthpolicy/financial-decisions-and-markets-course-asset-pricing) △ |
| Chicago Booth BUS 34901(Hansen–Heaton 2023), 35904(Cochrane) | 박사 | 필수 교재는 Campbell과 Cochrane. Cochrane 강의는 p = E(mx), GMM, 요인 모형, 예측 가능성, 기간 구조, 주식 프리미엄 순서이다. | canon_fields.md ✔ |
| Campbell, *Financial Decisions and Markets*(PUP 2018) | 교재 | I 정태(1 불확실성 아래의 선택, 2 정태 포트폴리오 선택, 3 정태 균형 자산가격, 4 확률적 할인 인자) / II 시점 간(5 현재가치 관계, 6 소비 기반 자산가격, 7 생산 기반 자산가격, 8 확정 소득 증권, 9 시점 간 위험) / III 이질적 투자자(10 가계 금융, 11 위험 분담과 투기, 12 비대칭 정보와 유동성). | [목차 PDF(uni.li)](https://toc.uni.li/FLMF049474.pdf) ✔ |
| 한국(서울대·연세대·고려대의 금융경제학·투자론) | — | 공개 강의계획서를 찾지 못했다(canon_fields.md에서도 마찬가지). | ✗ |

순서에서 두 계열이 보인다.
- **투자론 계열**(MIT 15.401, LSE FM214, BKM): 현재가치 → 채권 → 주식 → 파생상품 → 포트폴리오 → CAPM/APT → 효율적 시장.
- **경제학 계열**(Campbell, Cochrane): 선택 → 포트폴리오 → 균형 → SDF → 현재가치와 예측 → 소비 기반 → 기간 구조 → 이질적 투자자 → 정보와 유동성.

현재 설계는 경제학 계열을 따른다. 그 계열과 비교하면 Campbell 5장(현재가치 관계와 예측)과 12장(비대칭 정보와 유동성)이 빠져 있다. 투자론 계열과 비교하면 APT와 요인 모형이 빠져 있다. 기업재무(배당, 지배구조)는 LSE FM215와 Princeton ECO 362/363이 따로 다룬다.

#### 2.2 시리즈 안의 중복과 오류(설계 파일 대조)

| 권 19의 장 | 겹치는 장 | 같은 것 |
|---|---|---|
| 7장 합리적 거래자는 왜 거래하는가 | 행동경제학 7장(과신과 거래) | 같은 긴장(거래 없음 정리와 실제 거래량), 같은 증거(Grinblatt–Keloharju 2009, Barber–Odean 2000) |
| 12장 같은 자산을 든 기관들 | 화폐금융론 7장(도매 자금의 인출과 헐값 매각), 8장(은행 사이의 전염), 계산경제학 12장(청산의 계산) | Brunnermeier–Pedersen(2009), 헐값 매각(Shleifer–Vishny), 2022년 레고랜드, Eisenberg–Noe(2001) 청산 벡터 |
| 4장 | 중급 거시 7장(오일러 방정식) | 기초를 공유하는 정상적인 겹침이다 |

설계 오류도 하나 있다. 1장 '다시 나온다'에 "금융경제학 1장(금리의 기간 구조)"라고 자기 자신을 가리키는 항목이 있다(`docs/books/19-finance.md` 1장). 화폐금융론 3장(금리 위험)을 가리키려 한 것으로 보인다.

#### 2.3 장별 노트

**1장. 현재가치와 금리의 기간 구조**
- *지금.* PV, 기대 가설, Campbell–Shiller(1991 ✔), 한국의 2021~2023년 금리 인상기.
- *담아야 할 것.*
  - 선도금리와 부트스트래핑.
  - 기대 가설 검정(Campbell–Shiller 1991; Fama–Bliss 1987 ✗).
  - 채권 초과수익의 예측(Cochrane–Piazzesi 2005 AER ✔. 선도금리의 '천막 모양' 조합 하나가 만기 전체의 초과수익을 예측한다).
  - 안전자산의 편의 수익(Krishnamurthy–Vissing-Jorgensen 2012 JPE ✔. 국채 공급과 회사채 스프레드).
  - 신용 스프레드(9장의 Merton 1974로 가는 다리).
- *한국.* ECOS 국고채 3·5·10·30년. 2024년 10월 이후의 인하 경로는 ✗(ECOS로 확인).
- *판정.* 유지한다. '다시 나온다'의 자기 참조를 고친다.

**2장. 분산 투자는 상관이다**
- *담아야 할 것.* Markowitz(1952). 추정 오차와 1/N 비교(DeMiguel–Garlappi–Uppal 2009 ✗). 자국 편향(French–Poterba 1991 ✗, 설계에 있다).
- *한국.* 국민연금의 국내주식 25.8%(433.8조 원)와 해외주식 36.8%(619.3조 원)(2026년 8월 말, [국민연금 기금운용본부](https://fund.nps.or.kr/) ✔)로 설계의 자국 편향 쓰기 연습을 바로 할 수 있다. 세계 시가총액에서 한국이 차지하는 비중(MSCI ACWI 비중)은 ✗.
- *판정.* 유지한다.

**3장. 시장과 함께 움직이는 위험만 값을 받는다**
- *담아야 할 것.*
  - Fama–MacBeth(1973 ✔), Black–Jensen–Scholes(1972), Fama–French(1992 ✔), Roll(1977 ✔)은 설계에 있다.
  - 증권시장선이 평평한 까닭을 차입 제약으로 설명하는 '베타에 반하는 베팅'(Frazzini–Pedersen 2014 JFE ✔)을 더한다. 저베타 이상 현상이 결정적 가정(무제한 차입)을 바꾼 결과라는 점이 이 장의 형식과 맞는다.
- *판정.* 유지한다. 연습의 '3요인 모형으로 바꾼다'는 새 요인 장으로 넘긴다.

**4장. 모든 자산의 가격은 하나의 식이다**
- *담아야 할 것.*
  - 자산 가격 기본 정리, Hansen–Jagannathan(1991 ✔), Hansen–Singleton(1982 ✔), GMM은 설계에 있다.
  - 주식 프리미엄 퍼즐(Mehra–Prescott 1985 ✔). 1889–1978년 미국에서 주식 실질수익 약 7%, 무위험 실질수익 약 0.8%, 프리미엄 약 6%였다[기억 △].
  - 세 해법: 습관(Campbell–Cochrane 1999 △), 장기 위험(Bansal–Yaron 2004 ✔), 재난(Barro 2006 ✔). 기간별 위험 가격은 QuantMFR의 충격 탄력성으로 다룬다(next-series.md 4.2).
  - 선택 절 '기후 위험의 가격'(Giglio–Kelly–Stroebel 2021 ARFE ✔; Hong–Karolyi–Scheinkman 2020 RFS ✔ 특별호 서문)을 두어 환경경제학 8장(할인)과 잇는다.
- *판정.* 유지한다.

**신설 A. 요인과 요인 동물원** — 기대수익률을 설명한다는 수백 개의 변수 가운데 몇 개가 남는가?
- *근거(2곳 이상).* MIT 15.401(CAPM과 APT), Cochrane 35904(요인 모형), Campbell FDM 3–4장, BKM. next-series.md 4.2는 이미 Gu–Kelly–Xiu의 표본 밖 설계를 KRX·OpenDART로 복제하자고 제안했다. 그런데 그 제안이 들어갈 장이 설계에 없다.
- *담을 것.*
  - APT(Ross 1976 ✗)와 ICAPM(Merton 1973 ✗).
  - 요인: Fama–French 3요인(1993 ✔), 모멘텀(Jegadeesh–Titman 1993 ✔), 수익성(Novy-Marx 2013 ✔), 5요인(Fama–French 2015 ✔), q-요인(Hou–Xue–Zhang 2015 △).
  - '특성인가 공분산인가'(Kelly–Pruitt–Su 2019 ✔).
  - 요인 동물원: Harvey–Liu–Zhu(2016 RFS ✔)는 새 요인의 t 통계량 문턱을 3.0 이상으로 올려야 한다고 했다[초록 기억]. Hou–Xue–Zhang(2020 RFS ✔)은 이상 현상 452개 가운데 다수가 재현되지 않는다고 보고했다[비율은 기억 △]. 반론은 Jensen–Kelly–Pedersen(2023 JF △)의 '대부분 재현된다'이다. 공개 자료는 Chen–Zimmermann(2022 CFR ✔)에 있다.
  - 출판 뒤의 감소: McLean–Pontiff(2016 JF ✔). 수익률이 표본 밖에서 약 26%, 출판 뒤 약 58% 낮아졌다[초록 기억].
  - 새 요인의 검정(Feng–Giglio–Xiu 2020 JF ✔).
  - 기계학습: Gu–Kelly–Xiu(2020 RFS ✔)의 표본 밖 R²와 Kelly–Xiu(2023 FnT, canon_fields.md ✔). 반증 조건은 '표본 밖 R²가 0 이하이면 표본 안의 예측력은 과적합이다'로 둔다.
  - 녹색 요인 절: 탄소 위험 프리미엄(Bolton–Kacperczyk 2021 JFE ✔), 균형에서의 지속가능 투자(Pástor–Stambaugh–Taylor 2021 △), ESG 평가의 불일치(Berg–Kölbel–Rigobon 2022 RoF ✔. 평가사 사이 상관이 0.38~0.71이다[초록 기억 △]).
- *한국.* KRX 수익률과 OpenDART 재무로 크기, 장부가/시가, 수익성, 투자, 모멘텀 요인을 만든다. 공개 국제 요인 자료(JKP)에 한국이 들어 있는지는 ✗이다.

**5장 → 신 6장. 가격은 정보를 반영하는가**
- *담아야 할 것.*
  - Fama(1970 ✗)와 결합 가설은 설계에 있다. 사건 연구(Fama–Fisher–Jensen–Roll 1969 ✔), 실적 발표 뒤 표류(Bernard–Thomas 1989 ✔)도 설계에 있다.
  - 분산비 검정(Lo–MacKinlay 1988 RFS ✔)을 더한다.
  - 실러의 분산 경계는 신설 B로 옮긴다.
- *한국.* OpenDART 공시 시각과 KRX 일별 주가(설계에 있다).
- *판정.* 유지한다. 결합 가설의 둘째 항(기대수익률 모형)을 신설 A의 요인으로 둘 수 있어서, 요인 장을 앞에 두는 것이 논리에 맞다.

**신설 B. 수익률은 예측되는가: 할인율의 변동** — 배당수익률이 낮은 해 뒤에는 배당이 오르는가, 주가가 내리는가?
- *근거.* Campbell FDM 5장(현재가치 관계), Cochrane 35904(예측 가능성), Yale 252 7강(효율적 시장). 설계는 LeRoy–Lucas의 '예측 가능하다고 비효율은 아니다'를 5장 수학적 근거에 한 줄로 썼을 뿐, 그것을 측정하는 장이 없다.
- *담을 것.*
  - Campbell–Shiller(1988 RFS ✔)의 로그 선형 항등식: 배당/가격 비율의 변동은 미래 수익률과 미래 배당 성장의 예측으로 나뉜다.
  - Shiller(1981)의 분산 경계 △(옛 5장에서 옮긴다).
  - Cochrane(2008 RFS ✔)의 '짖지 않은 개': 배당 성장은 예측되지 않으므로 수익률이 예측되어야 한다.
  - Cochrane(2011 JF ✔): 할인율 변동이 가격 변동의 대부분이다.
  - 표본 밖 실패(Welch–Goyal 2008 RFS ✔)와 재반론(Campbell–Thompson 2008 RFS ✔).
  - 소비–부 비율 cay(Lettau–Ludvigson 2001 JF ✔).
  - 채권은 Cochrane–Piazzesi(2005)로 1장과 잇는다.
- *한국.* KRX의 KOSPI 배당수익률과 ECOS로 항등식을 계산한다. 2025년 KOSPI의 +75.6%(EODHD ✔)를 '배당 성장의 기대인가, 할인율 하락인가'로 나누는 쓰기 과제를 둔다. 신설 C의 코리아 디스카운트와 맞물린다.

**6장 → 신 8장. 효율적 시장에서 정보를 모을 이유(긴장)**
- *담아야 할 것.*
  - Grossman–Stiglitz(1980 ✗, Crossref에서 찾지 못했으나 정전), Hellwig(1980), Berk–Green(2004 △), Fama–French(2010 JF ✔)는 설계에 있다.
  - 능동 운용의 사회적 비용(French 2008 JF ✔)은 설계에 있고 서지를 확인했다.
  - 펀드의 주의 배분(Kacperczyk–Van Nieuwerburgh–Veldkamp 2016 Econometrica ✔)을 더한다. 경기에 따라 정보 획득이 바뀐다.
- *판정.* 유지한다.

**7장 → 신 9장. 거래와 유동성: 거래 없음 정리에서 미시구조로**
- *중복.* 행동경제학 7장. 과신이라는 해법과 증거는 그 장에 맡긴다.
- *담아야 할 것.*
  - 거래 없음 정리(Milgrom–Stokey 1982 ✔)는 긴장의 첫 절로 남긴다.
  - 정보 거래와 가격 충격 λ(Kyle 1985 ✔).
  - 역선택이 만드는 호가 스프레드(Glosten–Milgrom 1985 JFE ✔).
  - 비유동성의 측정과 수익률(Amihud 2002 JFM ✔).
  - 고빈도 매매의 군비 경쟁과 빈번 일괄 경매(Budish–Cramton–Shim 2015 QJE ✔).
  - 개인 투자자의 주의 유발 거래(Barber–Huang–Odean–Schwarz 2022 JF ✔, Robinhood).
- *근거.* Campbell FDM 12장(비대칭 정보와 유동성), Yale 252 21강(거래소, 브로커, 딜러, 청산소), BKM의 매매 제도 장.
- *한국.* KRX 투자자별 거래(설계에 있다). 시가·종가 단일가 매매는 Budish–Cramton–Shim의 일괄 경매와 같은 구조라 연결하기 좋다(세부 시간은 ✗). 호가 단위 개편과 대체거래소 출범(넥스트레이드)은 ✗(1차 출처 미확인).
- *판정.* 다시 잡는다. 장 제목은 바꾸되 토대 4절의 긴장 배정은 유지한다.

**8장 → 신 10장. 무차익과 옵션의 가격**
- *담아야 할 것.* 설계(이항 트리, 블랙–숄즈, 변동성 미소)를 유지한다. 분산 위험 프리미엄(Bollerslev–Tauchen–Zhou 2009 △)을 선택 절로 둔다.
- *한국.* KOSPI200 옵션, VKOSPI. 2012년 옵션 승수 인상(개인 거래 감소의 자연 실험 후보)은 ✗.
- *판정.* 유지한다.

**9장 → 신 11장. 자본 구조는 기업 가치와 상관없는가**
- *담아야 할 것.*
  - MM(1958 ✗), Myers–Majluf(1984 ✔), Graham(2000 ✗), 1998년 부채비율 200% 요구의 이중차분은 설계에 있다.
  - 대리인 비용(Jensen–Meckling 1976 JFE ✔)을 더한다.
  - 배당 정책을 더한다. LSE FM215와 Princeton ECO 362/363이 다룬다.
- *판정.* 유지한다. 지배구조는 신설 C로 넘긴다.

**신설 C. 지배주주와 소수주주: 코리아 디스카운트** — 같은 이익을 내는 한국 기업은 왜 낮은 값에 거래되는가?
- *근거.* Princeton ECO 362/363(기업지배구조), LSE FM215(사익을 좇는 경영자, 배당 정책), MIT 14.27(알리바바와 기업지배구조). 한국에서 2025~2026년 가장 큰 금융 정책 사건이다.
- *담을 것.*
  - 대리인 비용(Jensen–Meckling 1976)과 터널링(Johnson et al. 2000 ✔).
  - 한국 재벌 계열사 합병의 터널링(Bae–Kang–Kim 2002 JF ✔).
  - 지배구조 지수와 기업 가치(Black–Jang–Kim 2006 JLEO ✔. 2001년 한국 상장사 자료에서 지배구조 점수가 높을수록 Tobin's q가 높다).
  - 위기 때의 지배구조와 주가(Baek–Kang–Park 2004 JFE ✔).
  - 외환위기 전 지배구조와 수익성(Joh 2003 JFE ✔).
  - 배당과 자사주.
- *한국 사건(✔).* 상법 1차 개정(2025-07-03 통과. 이사 충실의무를 '회사 및 주주'로, 감사위원 3% 룰), 2차(2025-08-25. 집중투표 의무화, 분리선출 감사위원 2명), 3차(2026-02-25. 자사주 소각 의무화)([뉴시스](https://www.newsis.com/view/NISX20260306_0003537715)). KOSPI 2025년 +75.6%(EODHD). 기업 밸류업 프로그램(2024)의 세부는 ✗.
- *쓰기 과제.* '상법 개정이 한국 주식의 할인을 줄였다'는 주장에 대한 반증 계획서. 통과일 사건 연구에서 지배주주 지분율·자사주 보유 비중별로 비교하고, 반도체 주기와 금리 같은 동시 사건을 결합 가설로 먼저 적는다.
- *권 16과의 분담.* 시장구조와 내부 거래는 권 16의 새 장 B가, 소수주주와 가치평가는 이 장이 맡는다.

**10장 → 신 13장. 대표 투자자는 없다(가계 금융)**
- *담아야 할 것.* Campbell(2006 JF ✔), Calvet–Campbell–Sodini(2007 JPE ✔), Mankiw–Zeldes(1991 JFE ✔), Constantinides–Duffie(1996 JPE ✔)는 설계에 있고 서지를 확인했다.
- *한국.*
  - 전세는 한국 고유의 금융 계약이다. 보증금은 세입자가 집주인에게 주는 무이자 대출과 같고, 전세가율은 금리와 집값 기대에 묶인다. 이것을 '나눌 수 없는 큰 자산' 절의 한국 사례로 둔다(2022–23년 역전세의 수치는 ✗).
  - 퇴직연금 사전지정운용(디폴트옵션)은 ✗. 행동경제학 8장과 잇는다.
  - KOSIS 가계금융복지조사의 실물자산 비중(설계에 있다. 수치는 ✗).
- *판정.* 유지한다.

**11장 → 신 14장. 가격이 근본 가치로 가지 않을 때**
- *담아야 할 것.*
  - DSSW(1990 ✔), Shleifer–Vishny(1997 ✔), Smith–Suchanek–Williams(1988 ✔), Harrison–Kreps(1978 ✔), Brock–Hommes(1998 ✔), Beber–Pagano(2013 JF ✔)는 설계에 있다.
  - 차익거래의 한계를 보여 주는 증거를 더한다. 3Com–Palm 분할 상장의 '음의 잔여 가치'(Lamont–Thaler 2003 JPE ✔)와 김치 프리미엄(Makarov–Schoar 2020 JFE ✔. 나라 사이 암호자산 가격 괴리가 크고 오래갔으며, 한국 거래소의 가격이 높았고, 자본 통제가 차익거래를 막았다[기억 △]).
  - 암호자산 절: 암호자산 수익률의 위험 요인(Liu–Tsyvinski 2021 RFS ✔), 균형 비트코인 가격(Biais et al. 2023 JF ✔).
- *한국.* 공매도 금지와 재개 날짜(✔, 3절). 금지 기간 KOSPI +8.9%, KOSDAQ −8.6%(EODHD)는 기술 통계일 뿐이라는 반례로 쓴다. 가상자산이용자보호법 시행일은 ✗.
- *판정.* 유지하고 넓힌다.

**12장 → 신 15장. 중개 기관과 자산 가격**
- *중복.* 화폐금융론 7·8장, 계산경제학 12장. 헐값 매각과 청산 벡터는 요약으로 받는다.
- *담아야 할 것.*
  - 중개 기관의 자본 제약이 위험 프리미엄을 정한다(He–Krishnamurthy 2013 AER ✔).
  - 브로커–딜러 레버리지 요인(Adrian–Etula–Muir 2014 JF ✔).
  - 프라이머리 딜러 자본 비율이 여러 자산군을 설명한다(He–Kelly–Manela 2017 JFE ✔).
  - 수요 체계 자산가격(Koijen–Yogo 2019 JPE ✔).
  - 비탄력 시장 가설(Gabaix–Koijen, NBER w28967 ✔. 출판본과 "1달러 유입이 시가총액을 약 5달러 올린다"는 수치는 △).
  - 헐값 매각의 증거(Coval–Stafford 2007 △; Greenwood–Landier–Thesmar 2015 △; Shleifer–Vishny 1992 JF ✔).
- *근거.* Berkeley Econ 136(금융 중개 기관과 규제), Princeton ECO 362/363(금융기관·시장과의 상호작용), Yale 252(은행, 투자은행, 전문 운용자). 셋 모두 △.
- *한국.* 국민연금 국내주식 433.8조 원(✔)이 비탄력 시장에서 '큰 투자자 하나'의 사례가 된다. KRX 투자자별 거래의 '연기금' 순매수로 수요 충격을 측정한다.
- *판정.* 다시 잡는다. 토대 4절이 배정한 양손잡이(분산 투자는 체계를 안전하게 하는가)는 보유 겹침 절로 유지한다.

#### 2.4 빠진 주제 점검표(과제가 지정한 항목)

| 주제 | 2곳 이상의 강의·교재 | 지금 설계 | 제안 |
|---|---|---|---|
| CAPM과 그 실증 실패 | MIT 15.401, LSE FM214, Campbell 3장 | 3장 | 유지, BAB 추가 |
| 요인 모형(FF 1993, 2015)과 요인 동물원(HLZ 2016) | MIT 15.401(APT), Cochrane 35904, Campbell 3–4장, BKM | 3장 연습 한 줄 | 신설 A |
| SDF와 주식 프리미엄 퍼즐 | Cochrane, Campbell 4·6장, Booth 34901 | 4장 | 유지 |
| 수익률 예측 | Campbell 5장, Cochrane 35904, Yale 252 | 5장에 한 줄 | 신설 B |
| 효율적 시장과 행동재무 | MIT 15.401, LSE FM214, Yale 252 7·11강 | 5·11장, 행동경제학 7·10장 | 유지 |
| 차익거래의 한계 | Yale 252 11–12강, Campbell 11장 | 11장 | 유지, 증거 추가 |
| 시장 미시구조 | Campbell 12장, Yale 252 21강, BKM | 7장에 Kyle 이름만 | 7장 재편 |
| 기업재무 기초(MM) | LSE FM215, Princeton ECO 362/363, MIT 15.401(자본 예산) | 9장 | 유지 |
| 배당과 지배구조 | LSE FM215, Princeton ECO 362/363 | 없음 | 신설 C |
| 가계 금융(Campbell 2006) | Campbell 10장, Yale 252(보험, 부동산) | 10장 | 유지, 전세 추가 |
| 중개 기관 자산가격 | Berkeley Econ 136, Princeton(△), Yale 252 | 12장은 헐값 매각 | 12장 재편 |
| 기계학습 자산가격(GKX 2020) | canon_fields.md/next-series.md 제안, Kelly–Xiu 2023 | 없음 | 신설 A의 절 |
| 기후와 ESG 금융 | 확인한 강의계획서에는 없음 ✗. 문헌은 RFS 2020 특별호, ARFE 2021, JFE 2021 | 없음 | 4장과 신설 A의 절 |
| 암호자산 | 확인한 강의계획서에는 없음 ✗. 문헌은 JFE 2020, RFS 2021, JF 2023 | 없음 | 11장의 절(김치 프리미엄) |
| 기간 구조와 채권 위험 프리미엄 | MIT 15.401, Campbell 8장, Cochrane | 1장 | 유지, Cochrane–Piazzesi 추가 |
| 파생상품 | MIT 15.401, LSE FM322, Yale 252 | 8장 | 유지 |

#### 2.5 서지 검증표(권 19)

| 서지 | 상태 | DOI·출처 |
|---|---|---|
| Campbell, J. & Shiller, R. (1991). Yield spreads and interest rate movements: A bird's eye view. *REStud* 58(3): 495–514 | ✔† | [10.2307/2298008](https://doi.org/10.2307/2298008) |
| Cochrane, J. & Piazzesi, M. (2005). Bond risk premia. *AER* 95(1): 138–160 | ✔ | [10.1257/0002828053828581](https://doi.org/10.1257/0002828053828581) |
| Krishnamurthy, A. & Vissing-Jorgensen, A. (2012). The aggregate demand for Treasury debt. *JPE* 120(2): 233–267 | ✔ | [10.1086/666526](https://doi.org/10.1086/666526) |
| Fama, E. & MacBeth, J. (1973). Risk, return, and equilibrium: Empirical tests. *JPE* 81(3): 607–636 | ✔ | [10.1086/260061](https://doi.org/10.1086/260061) |
| Roll, R. (1977). A critique of the asset pricing theory's tests, Part I. *JFE* 4(2): 129–176 | ✔ | [10.1016/0304-405x(77)90009-5](https://doi.org/10.1016/0304-405x(77)90009-5) |
| Fama, E. & French, K. (1992). The cross-section of expected stock returns. *JF* 47(2): 427–465 | ✔ | [10.1111/j.1540-6261.1992.tb04398.x](https://doi.org/10.1111/j.1540-6261.1992.tb04398.x) |
| Frazzini, A. & Pedersen, L. H. (2014). Betting against beta. *JFE* 111(1): 1–25 | ✔ | [10.1016/j.jfineco.2013.10.005](https://doi.org/10.1016/j.jfineco.2013.10.005) |
| Mehra, R. & Prescott, E. (1985). The equity premium: A puzzle. *JME* 15(2): 145–161 | ✔ | [10.1016/0304-3932(85)90061-3](https://doi.org/10.1016/0304-3932(85)90061-3) |
| Hansen, L. P. & Singleton, K. (1982). Generalized instrumental variables estimation of nonlinear rational expectations models. *Econometrica* 50(5): 1269–1286 | ✔† | [10.2307/1911873](https://doi.org/10.2307/1911873) |
| Hansen, L. P. & Jagannathan, R. (1991). Implications of security market data for models of dynamic economies. *JPE* 99(2): 225–262 | ✔ | [10.1086/261749](https://doi.org/10.1086/261749) |
| Campbell, J. & Cochrane, J. (1999). By force of habit. *JPE* 107(2): 205–251 | △(NBER 원고본만) | [10.3386/w4995](https://doi.org/10.3386/w4995) |
| Bansal, R. & Yaron, A. (2004). Risks for the long run. *JF* 59(4): 1481–1509 | ✔ | [10.1111/j.1540-6261.2004.00670.x](https://doi.org/10.1111/j.1540-6261.2004.00670.x) |
| Barro, R. (2006). Rare disasters and asset markets in the twentieth century. *QJE* 121(3): 823–866 | ✔ | [10.1162/qjec.121.3.823](https://doi.org/10.1162/qjec.121.3.823) |
| Giglio, S., Kelly, B. & Stroebel, J. (2021). Climate finance. *Annu. Rev. Financ. Econ.* 13: 15–36 | ✔ | [10.1146/annurev-financial-102620-103311](https://doi.org/10.1146/annurev-financial-102620-103311) |
| Hong, H., Karolyi, G. A. & Scheinkman, J. (2020). Climate finance. *RFS* 33(3): 1011–1023 | ✔ | [10.1093/rfs/hhz146](https://doi.org/10.1093/rfs/hhz146) |
| Fama, E. & French, K. (1993). Common risk factors in the returns on stocks and bonds. *JFE* 33(1): 3–56 | ✔ | [10.1016/0304-405x(93)90023-5](https://doi.org/10.1016/0304-405x(93)90023-5) |
| Jegadeesh, N. & Titman, S. (1993). Returns to buying winners and selling losers. *JF* 48(1): 65–91 | ✔ | [10.1111/j.1540-6261.1993.tb04702.x](https://doi.org/10.1111/j.1540-6261.1993.tb04702.x) |
| Novy-Marx, R. (2013). The other side of value: The gross profitability premium. *JFE* 108(1): 1–28 | ✔ | [10.1016/j.jfineco.2013.01.003](https://doi.org/10.1016/j.jfineco.2013.01.003) |
| Fama, E. & French, K. (2015). A five-factor asset pricing model. *JFE* 116(1): 1–22 | ✔ | [10.1016/j.jfineco.2014.10.010](https://doi.org/10.1016/j.jfineco.2014.10.010) |
| Hou, K., Xue, C. & Zhang, L. (2015). Digesting anomalies: An investment approach. *RFS* 28(3): 650–705 | △(NBER w18435만) | [10.3386/w18435](https://doi.org/10.3386/w18435) |
| Kelly, B., Pruitt, S. & Su, Y. (2019). Characteristics are covariances. *JFE* 134(3): 501–524 | ✔ | [10.1016/j.jfineco.2019.05.001](https://doi.org/10.1016/j.jfineco.2019.05.001) |
| Harvey, C., Liu, Y. & Zhu, H. (2016). … and the cross-section of expected returns. *RFS* 29(1): 5–68 | ✔ | [10.1093/rfs/hhv059](https://doi.org/10.1093/rfs/hhv059) |
| Hou, K., Xue, C. & Zhang, L. (2020). Replicating anomalies. *RFS* 33(5): 2019–2133 | ✔ | [10.1093/rfs/hhy131](https://doi.org/10.1093/rfs/hhy131) |
| Jensen, T., Kelly, B. & Pedersen, L. H. (2023). Is there a replication crisis in finance? *JF* 78(5): 2465–2518 | △(NBER w28432만) | [10.3386/w28432](https://doi.org/10.3386/w28432) |
| Chen, A. & Zimmermann, T. (2022). Open source cross-sectional asset pricing. *Critical Finance Review* 11(2): 207–264 | ✔ | [10.1561/104.00000112](https://doi.org/10.1561/104.00000112) |
| McLean, R. D. & Pontiff, J. (2016). Does academic research destroy stock return predictability? *JF* 71(1): 5–32 | ✔ | [10.1111/jofi.12365](https://doi.org/10.1111/jofi.12365) |
| Feng, G., Giglio, S. & Xiu, D. (2020). Taming the factor zoo: A test of new factors. *JF* 75(3): 1327–1370 | ✔ | [10.1111/jofi.12883](https://doi.org/10.1111/jofi.12883) |
| Gu, S., Kelly, B. & Xiu, D. (2020). Empirical asset pricing via machine learning. *RFS* 33(5): 2223–2273 | ✔ | [10.1093/rfs/hhaa009](https://doi.org/10.1093/rfs/hhaa009) |
| Bolton, P. & Kacperczyk, M. (2021). Do investors care about carbon risk? *JFE* 142(2): 517–549 | ✔ | [10.1016/j.jfineco.2021.05.008](https://doi.org/10.1016/j.jfineco.2021.05.008) |
| Pástor, Ľ., Stambaugh, R. & Taylor, L. (2021). Sustainable investing in equilibrium. *JFE* 142(2): 550–571 | △(NBER w26549만) | [10.3386/w26549](https://doi.org/10.3386/w26549) |
| Berg, F., Kölbel, J. & Rigobon, R. (2022). Aggregate confusion: The divergence of ESG ratings. *Review of Finance* 26(6): 1315–1344 | ✔ | [10.1093/rof/rfac033](https://doi.org/10.1093/rof/rfac033) |
| Fama, E., Fisher, L., Jensen, M. & Roll, R. (1969). The adjustment of stock prices to new information. *IER* 10(1): 1–21 | ✔† | [10.2307/2525569](https://doi.org/10.2307/2525569) |
| Bernard, V. & Thomas, J. (1989). Post-earnings-announcement drift. *J. Accounting Research* 27(suppl.): 1–36 | ✔† | [10.2307/2491062](https://doi.org/10.2307/2491062) |
| Lo, A. & MacKinlay, A. C. (1988). Stock market prices do not follow random walks. *RFS* 1(1): 41–66 | ✔ | [10.1093/rfs/1.1.41](https://doi.org/10.1093/rfs/1.1.41) |
| Campbell, J. & Shiller, R. (1988). The dividend-price ratio and expectations of future dividends and discount factors. *RFS* 1(3): 195–228 | ✔ | [10.1093/rfs/1.3.195](https://doi.org/10.1093/rfs/1.3.195) |
| Shiller, R. (1981). Do stock prices move too much to be justified by subsequent changes in dividends? *AER* 71(3): 421–436 | △(NBER w0456만) | [10.3386/w0456](https://doi.org/10.3386/w0456) |
| Cochrane, J. (2008). The dog that did not bark: A defense of return predictability. *RFS* 21(4): 1533–1575 | ✔ | [10.1093/rfs/hhm046](https://doi.org/10.1093/rfs/hhm046) |
| Cochrane, J. (2011). Presidential address: Discount rates. *JF* 66(4): 1047–1108 | ✔ | [10.1111/j.1540-6261.2011.01671.x](https://doi.org/10.1111/j.1540-6261.2011.01671.x) |
| Welch, I. & Goyal, A. (2008). A comprehensive look at the empirical performance of equity premium prediction. *RFS* 21(4): 1455–1508 | ✔ | [10.1093/rfs/hhm014](https://doi.org/10.1093/rfs/hhm014) |
| Campbell, J. & Thompson, S. (2008). Predicting excess stock returns out of sample. *RFS* 21(4): 1509–1531 | ✔ | [10.1093/rfs/hhm055](https://doi.org/10.1093/rfs/hhm055) |
| Lettau, M. & Ludvigson, S. (2001). Consumption, aggregate wealth, and expected stock returns. *JF* 56(3): 815–849 | ✔ | [10.1111/0022-1082.00347](https://doi.org/10.1111/0022-1082.00347) |
| Grossman, S. & Stiglitz, J. (1980). On the impossibility of informationally efficient markets. *AER* 70(3): 393–408 | ✗(Crossref에서 찾지 못함, 서지는 기억) | — |
| French, K. (2008). Presidential address: The cost of active investing. *JF* 63(4): 1537–1573 | ✔ | [10.1111/j.1540-6261.2008.01368.x](https://doi.org/10.1111/j.1540-6261.2008.01368.x) |
| Fama, E. & French, K. (2010). Luck versus skill in the cross-section of mutual fund returns. *JF* 65(5): 1915–1947 | ✔ | [10.1111/j.1540-6261.2010.01598.x](https://doi.org/10.1111/j.1540-6261.2010.01598.x) |
| Berk, J. & Green, R. (2004). Mutual fund flows and performance in rational markets. *JPE* 112(6): 1269–1295 | △(NBER w9275만) | [10.3386/w9275](https://doi.org/10.3386/w9275) |
| Kacperczyk, M., Van Nieuwerburgh, S. & Veldkamp, L. (2016). A rational theory of mutual funds' attention allocation. *Econometrica* 84(2): 571–626 | ✔ | [10.3982/ecta11412](https://doi.org/10.3982/ecta11412) |
| Milgrom, P. & Stokey, N. (1982). Information, trade and common knowledge. *JET* 26(1): 17–27 | ✔ | [10.1016/0022-0531(82)90046-1](https://doi.org/10.1016/0022-0531(82)90046-1) |
| Kyle, A. (1985). Continuous auctions and insider trading. *Econometrica* 53(6): 1315–1335 | ✔† | [10.2307/1913210](https://doi.org/10.2307/1913210) |
| Glosten, L. & Milgrom, P. (1985). Bid, ask and transaction prices in a specialist market with heterogeneously informed traders. *JFE* 14(1): 71–100 | ✔ | [10.1016/0304-405x(85)90044-3](https://doi.org/10.1016/0304-405x(85)90044-3) |
| Amihud, Y. (2002). Illiquidity and stock returns: Cross-section and time-series effects. *J. Financial Markets* 5(1): 31–56 | ✔ | [10.1016/s1386-4181(01)00024-6](https://doi.org/10.1016/s1386-4181(01)00024-6) |
| Budish, E., Cramton, P. & Shim, J. (2015). The high-frequency trading arms race. *QJE* 130(4): 1547–1621 | ✔ | [10.1093/qje/qjv027](https://doi.org/10.1093/qje/qjv027) |
| Barber, B., Huang, X., Odean, T. & Schwarz, C. (2022). Attention-induced trading and returns: Evidence from Robinhood users. *JF* 77(6): 3141–3190 | ✔ | [10.1111/jofi.13183](https://doi.org/10.1111/jofi.13183) |
| Barber, B. & Odean, T. (2000). Trading is hazardous to your wealth. *JF* 55(2): 773–806 | ✔ | [10.1111/0022-1082.00226](https://doi.org/10.1111/0022-1082.00226) |
| Odean, T. (1998). Volume, volatility, price, and profit when all traders are above average. *JF* 53(6): 1887–1934 | ✔ | [10.1111/0022-1082.00078](https://doi.org/10.1111/0022-1082.00078) |
| Grinblatt, M. & Keloharju, M. (2009). Sensation seeking, overconfidence, and trading activity. *JF* 64(2): 549–578 | △(NBER w12223만) | [10.3386/w12223](https://doi.org/10.3386/w12223) |
| Modigliani, F. & Miller, M. (1958). The cost of capital, corporation finance and the theory of investment. *AER* 48(3): 261–297 | ✗(Crossref에서 찾지 못함, 서지는 기억) | — |
| Myers, S. & Majluf, N. (1984). Corporate financing and investment decisions when firms have information that investors do not have. *JFE* 13(2): 187–221 | ✔ | [10.1016/0304-405x(84)90023-0](https://doi.org/10.1016/0304-405x(84)90023-0) |
| Jensen, M. & Meckling, W. (1976). Theory of the firm: Managerial behavior, agency costs and ownership structure. *JFE* 3(4): 305–360 | ✔ | [10.1016/0304-405x(76)90026-x](https://doi.org/10.1016/0304-405x(76)90026-x) |
| Black, B., Jang, H. & Kim, W. (2006). Does corporate governance predict firms' market values? Evidence from Korea. *JLEO* 22(2): 366–413 | ✔ | [10.1093/jleo/ewj018](https://doi.org/10.1093/jleo/ewj018) |
| Choe, H., Kho, B.-C. & Stulz, R. (1999). Do foreign investors destabilize stock markets? The Korean experience in 1997. *JFE* 54(2): 227–264 | △(NBER w6661만) | [10.3386/w6661](https://doi.org/10.3386/w6661) |
| Kim, W. & Wei, S.-J. (2002). Foreign portfolio investors before and during a crisis. *J. Int. Econ.* 56(1): 77–96 | ✔ | [10.1016/s0022-1996(01)00109-x](https://doi.org/10.1016/s0022-1996(01)00109-x) |
| Campbell, J. (2006). Household finance. *JF* 61(4): 1553–1604 | ✔ | [10.1111/j.1540-6261.2006.00883.x](https://doi.org/10.1111/j.1540-6261.2006.00883.x) |
| Calvet, L., Campbell, J. & Sodini, P. (2007). Down or out: Assessing the welfare costs of household investment mistakes. *JPE* 115(5): 707–747 | ✔ | [10.1086/524204](https://doi.org/10.1086/524204) |
| Mankiw, N. G. & Zeldes, S. (1991). The consumption of stockholders and nonstockholders. *JFE* 29(1): 97–112 | ✔ | [10.1016/0304-405x(91)90015-c](https://doi.org/10.1016/0304-405x(91)90015-c) |
| Constantinides, G. & Duffie, D. (1996). Asset pricing with heterogeneous consumers. *JPE* 104(2): 219–240 | ✔ | [10.1086/262023](https://doi.org/10.1086/262023) |
| De Long, J. B., Shleifer, A., Summers, L. & Waldmann, R. (1990). Noise trader risk in financial markets. *JPE* 98(4): 703–738 | ✔ | [10.1086/261703](https://doi.org/10.1086/261703) |
| Shleifer, A. & Vishny, R. (1997). The limits of arbitrage. *JF* 52(1): 35–55 | ✔ | [10.1111/j.1540-6261.1997.tb03807.x](https://doi.org/10.1111/j.1540-6261.1997.tb03807.x) |
| Lamont, O. & Thaler, R. (2003). Can the market add and subtract? Mispricing in tech stock carve-outs. *JPE* 111(2): 227–268 | ✔ | [10.1086/367683](https://doi.org/10.1086/367683) |
| Smith, V., Suchanek, G. & Williams, A. (1988). Bubbles, crashes, and endogenous expectations in experimental spot asset markets. *Econometrica* 56(5): 1119–1151 | ✔† | [10.2307/1911361](https://doi.org/10.2307/1911361) |
| Harrison, J. M. & Kreps, D. (1978). Speculative investor behavior in a stock market with heterogeneous expectations. *QJE* 92(2): 323–336 | ✔† | [10.2307/1884166](https://doi.org/10.2307/1884166) |
| Brock, W. & Hommes, C. (1998). Heterogeneous beliefs and routes to chaos in a simple asset pricing model. *JEDC* 22(8–9): 1235–1274 | ✔ | [10.1016/s0165-1889(98)00011-6](https://doi.org/10.1016/s0165-1889(98)00011-6) |
| Beber, A. & Pagano, M. (2013). Short-selling bans around the world: Evidence from the 2007–09 crisis. *JF* 68(1): 343–381 | ✔ | [10.1111/j.1540-6261.2012.01802.x](https://doi.org/10.1111/j.1540-6261.2012.01802.x) |
| Makarov, I. & Schoar, A. (2020). Trading and arbitrage in cryptocurrency markets. *JFE* 135(2): 293–319 | ✔ | [10.1016/j.jfineco.2019.07.001](https://doi.org/10.1016/j.jfineco.2019.07.001) |
| Liu, Y. & Tsyvinski, A. (2021). Risks and returns of cryptocurrency. *RFS* 34(6): 2689–2727 | ✔ | [10.1093/rfs/hhaa113](https://doi.org/10.1093/rfs/hhaa113) |
| Biais, B., Bisière, C., Bouvard, M., Casamatta, C. & Menkveld, A. (2023). Equilibrium bitcoin pricing. *JF* 78(2): 967–1014 | ✔ | [10.1111/jofi.13206](https://doi.org/10.1111/jofi.13206) |
| He, Z. & Krishnamurthy, A. (2013). Intermediary asset pricing. *AER* 103(2): 732–770 | ✔ | [10.1257/aer.103.2.732](https://doi.org/10.1257/aer.103.2.732) |
| Adrian, T., Etula, E. & Muir, T. (2014). Financial intermediaries and the cross-section of asset returns. *JF* 69(6): 2557–2596 | ✔ | [10.1111/jofi.12189](https://doi.org/10.1111/jofi.12189) |
| He, Z., Kelly, B. & Manela, A. (2017). Intermediary asset pricing: New evidence from many asset classes. *JFE* 126(1): 1–35 | ✔ | [10.1016/j.jfineco.2017.08.002](https://doi.org/10.1016/j.jfineco.2017.08.002) |
| Koijen, R. & Yogo, M. (2019). A demand system approach to asset pricing. *JPE* 127(4): 1475–1515 | ✔ | [10.1086/701683](https://doi.org/10.1086/701683) |
| Gabaix, X. & Koijen, R. (2021). In search of the origins of financial fluctuations: The inelastic markets hypothesis. NBER w28967 | △(원고본) | [10.3386/w28967](https://doi.org/10.3386/w28967) |
| Shleifer, A. & Vishny, R. (1992). Liquidation values and debt capacity: A market equilibrium approach. *JF* 47(4): 1343–1366 | ✔ | [10.1111/j.1540-6261.1992.tb04661.x](https://doi.org/10.1111/j.1540-6261.1992.tb04661.x) |
| Coval, J. & Stafford, E. (2007). Asset fire sales (and purchases) in equity markets. *JFE* 86(2): 479–512 | △(NBER w11357만) | [10.3386/w11357](https://doi.org/10.3386/w11357) |
| Greenwood, R., Landier, A. & Thesmar, D. (2015). Vulnerable banks. *JFE* 115(3): 471–485 | △(NBER w18537만) | [10.3386/w18537](https://doi.org/10.3386/w18537) |
| Brunnermeier, M. & Pedersen, L. H. (2009). Market liquidity and funding liquidity. *RFS* 22(6): 2201–2238 | △(NBER w12939만) | [10.3386/w12939](https://doi.org/10.3386/w12939) |
| Eisenberg, L. & Noe, T. (2001). Systemic risk in financial systems. *Management Science* 47(2): 236–249 | ✔ | [10.1287/mnsc.47.2.236.9835](https://doi.org/10.1287/mnsc.47.2.236.9835) |

### Inferences

#### 빠진 주제(권 19)
1. **요인 모형, 요인 동물원, 기계학습.** 투자론과 자산가격의 두 계열이 모두 다루는데 설계에는 장이 없다. next-series.md 4.2의 GKX 복제 제안이 들어갈 자리도 이 장이다.
2. **현재가치 관계와 수익률 예측.** Campbell FDM 5장과 Cochrane 강의의 중심 단원이다. 설계는 '예측 가능하다고 비효율은 아니다'를 근거 한 줄로만 썼다. 한국의 낮은 배당수익률과 2025년 급등을 이 항등식으로 읽을 수 있다.
3. **지배구조와 코리아 디스카운트.** 2025~2026년 상법 개정 세 차례(✔)가 한국 금융의 가장 큰 제도 변화인데, 시리즈에 이를 다루는 장이 없다. 권 16의 새 기업집단 장과 짝을 이룬다.
4. **시장 미시구조와 유동성.** 거래 없음 정리의 긴장은 행동경제학 7장이 같은 증거로 풀고 있으므로, 금융경제학 7장의 본문은 미시구조로 돌리는 것이 맞다.
5. **중개 기관과 수요 체계 자산가격.** 12장의 헐값 매각은 화폐금융론 7장과 겹친다. 국민연금이라는 '큰 투자자'를 둔 한국에서는 수요 체계 관점이 더 쓸모 있다.
6. **기후·ESG와 암호자산.** 확인한 강의계획서에는 없으므로 장이 아니라 절로 넣는다(4장, 신설 A, 11장).

#### 고칠 장(권 19)
- **1장**: '다시 나온다'의 자기 참조 오류를 고친다. Cochrane–Piazzesi와 안전자산 수요를 더한다.
- **3장**: 저베타 이상 현상(BAB)을 더하고, 3요인 연습을 새 요인 장으로 옮긴다.
- **5장**: 실러의 분산 경계를 새 '수익률 예측' 장으로 옮기고, 요인 장 뒤에 둔다.
- **7장**: '거래와 유동성'으로 다시 잡는다. 긴장은 첫 절로 남기고, 과신이라는 해법은 행동경제학 7장에 넘긴다.
- **9장**: 대리인 비용과 배당을 더한다. 지배구조는 새 장으로 넘긴다.
- **10장**: 전세를 한국 사례로 더한다.
- **11장**: Lamont–Thaler, 김치 프리미엄, 암호자산 절을 더한다.
- **12장**: '중개 기관과 자산 가격'으로 다시 잡고, 헐값 매각과 청산은 화폐금융론 7·8장 요약으로 받는다.

#### 목차 제안(권 19)
권장안은 15장이다(+3).

1. 현재가치와 금리의 기간 구조 — 3년 만기 국고채와 10년 만기 국고채의 금리는 왜 다른가?
2. 분산 투자는 상관이다 — 기대수익률이 낮은 자산을 섞으면 왜 위험이 줄어드는가?
3. 시장과 함께 움직이는 위험만 값을 받는다 — 변동이 큰 주식이 왜 반드시 높은 수익을 주지는 않는가?
4. 모든 자산의 가격은 하나의 식이다 — 소비가 부족한 해에 지급하는 자산은 왜 비싼가?
5. **요인과 요인 동물원** — 기대수익률을 설명한다는 수백 개의 변수 가운데 몇 개가 표본 밖에서 남는가?(신설)
6. 가격은 정보를 반영하는가 — 실적 공시가 나온 날 주가는 언제 다 움직이는가?(옛 5장)
7. **수익률은 예측되는가** — 배당수익률이 낮은 해 뒤에는 배당이 오르는가, 주가가 내리는가?(신설)
8. 효율적 시장에서 정보를 모을 이유 — 가격이 모든 정보를 반영한다면 누가 돈을 들여 정보를 모으는가?(옛 6장, 긴장)
9. **거래와 유동성** — 합리적 거래자끼리는 거래하지 않는다면, 호가 스프레드와 거래량은 무엇이 정하는가?(옛 7장 재편, 긴장 유지)
10. 무차익과 옵션의 가격(옛 8장)
11. 자본 구조는 기업 가치와 상관없는가(옛 9장)
12. **지배주주와 소수주주: 코리아 디스카운트** — 같은 이익을 내는 한국 기업은 왜 낮은 값에 거래되고, 상법 개정은 그것을 바꾸었는가?(신설)
13. 대표 투자자는 없다(옛 10장. 전세 추가)
14. 가격이 근본 가치로 가지 않을 때(옛 11장. 김치 프리미엄, 암호자산)
15. **중개 기관과 자산 가격** — 국민연금 같은 큰 투자자가 팔면 가격은 얼마나 움직이는가?(옛 12장 재편)

- 최소안(14장): 신설 5·7장만 넣고, 지배구조는 11장의 절로 둔다.
- 22권과 여덟 작업은 그대로 둔다. 장 번호가 바뀌므로 다른 권의 '금융경제학 N장' 참조(화폐금융론, 환경경제학 8장, 행동경제학 7·10장 등)를 고쳐야 한다.

### Gaps
- 한국 대학(서울대·연세대·고려대)의 금융경제학·투자론 강의계획서를 찾지 못했다. MIT 15.415, Harvard Ec 1723, Princeton ECO 465도 찾지 못했다. MIT 15.401과 Yale 252의 강의 목록, Princeton과 Berkeley의 과목 설명은 검색 요약 수준(△)이다.
- BKM 2026 Release의 장 목록은 이번에 보지 못했다. canon_fields.md에는 판 정보만 있다.
- 정전이지만 Crossref에서 찾지 못한 서지가 있다: Grossman–Stiglitz 1980, Modigliani–Miller 1958, Fama 1970, Ross 1976, Merton 1973, Graham 2000, Aghion–Bolton 1987. 원고본만 확인한 서지도 있다: Campbell–Cochrane 1999, Jensen–Kelly–Pedersen 2023, Pástor–Stambaugh–Taylor 2021, Brunnermeier–Pedersen 2009, Berk–Green 2004, Coval–Stafford 2007, Greenwood et al. 2015, Grinblatt–Keloharju 2009, Choe–Kho–Stulz 1999, Hou–Xue–Zhang 2015. 출판 서지(권, 호, 쪽)는 저널 페이지와 대조해야 한다.
- 다음 수치는 초록이나 기억에 의존한다: Mehra–Prescott의 약 7%·0.8%·6%, Harvey–Liu–Zhu의 t > 3.0, McLean–Pontiff의 26%·58%, Hou–Xue–Zhang의 재현 실패 비율, Berg–Kölbel–Rigobon의 0.38~0.71, Gabaix–Koijen의 약 5배, Makarov–Schoar의 김치 프리미엄 크기.
- 한국 자료의 다음 항목은 ✗이다(3절 Gaps): 밸류업 세부, 개인투자자 비중, 넥스트레이드, 가상자산 법, 2025년 국민연금 수익률, 기준금리 경로, 2012년 KOSPI200 옵션 승수 변경, 전세 관련 수치.

---

## 3. 두 권에 공통인 한국 자료와 사건: 확인한 것과 확인하지 못한 것

### Takeaway
2025~2026년 한국 시장에는 교재가 '설계가 있는 증거'로 쓸 사건이 몰려 있다. 공매도 전면 금지와 재개, 상법 개정 세 차례, KOSPI의 2025년 75.6% 상승, 플랫폼 규제의 입법 정체와 시행령 우회, 배달앱 수수료 합의와 재협상이 그것이다. 날짜와 내용 가운데 1차 또는 준1차 출처로 확인한 것과 확인하지 못한 것을 나누어 적는다.

### Cited Findings
- **공매도.** 2023-11-06 전 종목 금지, 2025-03-31 전면 재개. 금융위는 2025-03-21 임시회의에서 재개 방안을 확정했다. 과열종목 지정 기준을 5월 31일까지 한시적으로 강화했고, 고의적 무차입 공매도의 벌금을 부당이득의 4~6배로 올렸다(부당이득 5억 원 이상은 징역 가중) — [메트로신문 2025-03-21](https://www.metroseoul.co.kr/article/20250321500400); [경향신문 2025-02-24](https://www.khan.co.kr/article/202502241631011); [금융위원회 보도자료 목록](https://www.fsc.go.kr/po010106/84216?curPage=98) △(검색 요약으로 확인). 2020-03-16 금지와 2021-05의 KOSPI200·KOSDAQ150 부분 재개는 설계에 있는 날짜이고, 이번 세션에는 ✗.
- **상법 개정.** 1차: 2025-07-03 본회의 통과(재석 272, 찬성 220, 반대 29, 기권 23). 이사의 충실의무를 '회사 및 주주'로 넓히고 '총주주'의 이익을 보호하며 '전체 주주'를 공평하게 대우하는 문구를 넣었다. 감사위원 선임 시 최대주주와 특수관계인 의결권을 합산 3%로 제한한다. 2025-03-13 가결된 같은 취지의 법안은 재의요구 뒤 폐기되었다 — [파이낸셜뉴스 2025-07-03](https://www.fnnews.com/news/202507031455045524); [법률신문](https://www.lawtimes.co.kr/news/articleView.html?idxno=209502) △(검색 요약). 2차(2025-08-25): 대규모 상장사 집중투표제 의무화, 분리 선출 감사위원을 1명에서 2명으로 확대. 3차(2026-02-25): 자기주식 소각 의무화(신규 취득분은 1년 안에, 기존 보유분은 시행일부터 1년 6개월 안에). 1차 공포일은 2025-07-22이고, 3% 초과 의결권 제한의 시행은 2026년 하반기 예정이다 — [뉴시스 2026-03-08](https://www.newsis.com/view/NISX20260306_0003537715) ✔.
- **주가지수(EODHD 월말 종가 ✔).** KOSPI: 2024년 말 2,399.49 → 2025년 말 4,214.17(+75.6%). 2023년 10월 말 2,277.99 → 2025년 3월 말 2,481.12(공매도 금지 기간을 감싸는 구간, +8.9%). KOSDAQ: 같은 구간 736.10 → 672.85(−8.6%), 2024년 말 678.19 → 2025년 말 925.47(+36.5%). 단, EODHD의 KOSDAQ 2024년 11월과 12월 종가가 같은 값(678.19)이어서 자료 오류일 수 있다 — EODHD `KS11.INDX`, `KQ11.INDX`. **주의:** EODHD는 2026년 KOSPI를 6월 장중 고점 9,385.59, 2026-11-18 종가 5,067.44로 보여 주지만, 2026년 6월부터 거래량 열이 수백만과 수억 사이에서 불규칙하게 바뀐다. KRX 정보데이터시스템 원자료로 확인하기 전에는 교재에 쓰지 않는다.
- **국민연금.** 기금 적립금은 1,684.4조 원(2026년 8월 말 평가액)이다. 금융부문 비중은 국내주식 25.8%(433.8조), 해외주식 36.8%(619.3조), 국내채권 16.8%(282.2조), 해외채권 5.8%(98.5조), 대체투자 14.3%(240.4조)이다. 1988~2025년 말 연평균 누적수익률은 8.04%이다. 2024년 수익금은 159.7조 원이다. 2025년 수익금은 그래프에 231.6조 원으로 표시되지만 목록 표기와 맞지 않는다 — [국민연금 기금운용본부](https://fund.nps.or.kr/) ✔(2025년 연간 수익률 %는 페이지에서 확인하지 못함).
- **플랫폼 규제, 배달앱, 모빌리티, EU DMA.** 1.3절 13장 노트에 출처와 함께 정리했다.
- **공정위 최근 공표(2026-11-16~19).** '2026년 공시대상기업집단 내부거래 현황 분석·공개'(11-19), '최근 3개월간 대규모기업집단 소속회사 변동 현황'(11-18), '한신공영 자회사 행위제한규정 위반 제재'(11-18), '카카오모빌리티·티맵모빌리티·씨엠엔피·와이엘피 동의의결 절차 개시'(11-16) — [공정위 보도자료 목록](https://www.ftc.go.kr/www/selectReportUserList.do?key=10) ✔(제목과 날짜만).

### Inferences
- 공매도 금지(2023-11~2025-03) 기간에 KOSPI는 +8.9%, KOSDAQ은 −8.6%였다. 기술 통계일 뿐 인과가 아니다. 그래도 금융경제학 11장의 반증 계획서에 '지수 사이의 차이는 공매도 효과가 아니다'는 반례로 쓸 수 있다.
- 상법 개정 통과일(2025-07-03, 2025-08-25, 2026-02-25)은 사건 연구의 날짜로 쓸 수 있다. 지배주주 지분율과 내부 지분 구조에 따라 표본을 나누는 설계(금융경제학 새 장 '지배구조와 코리아 디스카운트'의 연습)가 된다. 다만 2025년 KOSPI 상승에는 반도체 주기와 밸류업 같은 동시 사건이 겹친다. 그래서 이 연습은 '결합 가설과 동시 사건' 연습이 된다.
- 국민연금의 국내주식 433.8조 원은 공동 소유(권 16)와 비탄력 시장·대형 투자자(권 19 12장)를 한국 자료로 잇는 연결점이다.

### Gaps(✗, 확인할 1차 출처)
- 기업 밸류업 프로그램: 2024년 발표일, 가이드라인, 코리아 밸류업 지수 발표·산출일, 공시 기업 수. KRX와 금융위 보도자료로 확인해야 한다(value.krx.co.kr은 DNS 조회 실패).
- 대체거래소 넥스트레이드의 출범일(2025-03로 기억한다)과 점유율. 홈페이지가 403을 돌려주었다.
- KOSPI·KOSDAQ의 개인투자자 거래대금 비중(연도별). KRX 정보데이터시스템의 투자자별 거래실적에서 확인해야 한다.
- 가상자산이용자보호법 시행일(2024-07-19로 기억한다), 2026년 디지털자산(스테이블코인) 입법 현황. 법제처와 금융위에서 확인해야 한다.
- MSCI 선진지수 관찰대상국 편입 여부(2025~2026).
- 2026년 공시대상·상호출자제한기업집단 지정 수(5월 발표). 기업집단포털에서 확인해야 한다.
- 2025년 국민연금 연간 수익률(%).
- 한국은행 기준금리의 2024-10 이후 경로.
