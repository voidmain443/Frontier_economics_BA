# 권 8 중급 거시경제학과 권 10 계산경제학: 장마다 담아야 할 것과 목차 고칠 점 (조사 노트, 2026-11-19)

이 노트는 `docs/books/08-macro.md`(18장)와 `docs/books/10-computation.md`(13장)의 목차와 장별 다섯 항목을 2026년 11월 기준의 강의, 교재, 논문, 한국 자료와 맞대어 본 것이다. 조사는 네 갈래로 나누어 했다. (가) 거시 강의계획서와 교재 목차, (나) 2021년 이후 거시의 새 주제와 그 논문, (다) 계산경제학의 강의, 교재, 논문, (라) 한국 자료의 통계 코드, 한국은행 모형, 사건의 수치다. 교재의 판과 연도는 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_core.md`의 확인을 그대로 따르고 다시 확인하지 않았다.

**표지.**
- **[확인]** 이번 조사에서 링크한 원 자료(학술지·DOI 기록, NBER/IDEAS, 강의 페이지, ECOS·KOSIS 응답, 한국은행·국가데이터처 문서)로 대조했다.
- **[언론]** 한국은행 원문이 아니라 언론 보도로만 대조했다.
- **[미확인]** 기억이나 검색 요약에만 기댄다. 인쇄 전에 원 자료로 확인해야 한다.

조사 도중 세션 전체가 함께 쓰는 웹 검색 한도가 바닥났다. 그 뒤에는 알려진 URL을 직접 가져오는 방식으로만 확인했고, 빈칸은 각 절의 Gaps에 적었다.

**이용허락.**
- Carlin–Soskice 2판과 CORE *The Economy 2.0*은 CC BY-NC-ND이므로 인용하고 링크만 한다([Carlin](https://sites.google.com/site/wendycarlinucl/new-book), [CORE](https://books.core-econ.org/the-economy/)).
- QuantEcon 강의는 CC BY-SA이다. 강의의 글이나 코드를 고쳐 실으면 그 부분은 같은 조건으로 공개해야 하므로, 교재의 코드는 새로 쓰고 QuantEcon은 인용한다.

---

## 1. 권 8 중급 거시경제학: 2026년의 교재는 장마다 무엇을 담아야 하고, 지금 설계와 무엇이 다른가

### Takeaway

지금 설계는 고전적 장기 → 성장 → 단기의 순서를 따르고, 개방경제를 두 단계(3장, 11장)로 다룬다. 이 순서는 Mankiw와 한국어 교재의 순서다. 미국과 영국의 선도 학부 강의(MIT 14.05 2025 가을, LSE EC2B1, Princeton ECO 311, Berkeley 101B)는 개방경제를 거의 다루지 않고, 미시적 기초 위의 폐쇄경제(성장 → 소비·투자 → RBC·뉴케인지언)로 간다. 한국 강의와 교재는 개방경제를 중심에 둔다. 설계가 개방경제를 핵심에 두는 것은 '뒤집힘의 규칙'으로 정당하다.

반면 거의 모든 강의와 교재에 있는데 설계에 장이 없는 주제가 셋 있다. **투자(q 이론)와 금융 마찰·위기**, **금리 하한(ZLB)과 양적완화·선제 지침**, **세대 중첩(OLG)과 고령화·중립금리**다. 셋째는 한국에서 특히 무겁다. 합계출산율은 2023년 0.72였고, 65세 이상 인구 비중은 2050년 40.1%로 추계된다. 장 수 상한(18장)을 지키는 안은 6장(케임브리지 자본 논쟁)을 5장의 긴장 절로 줄이고 권 22 4장에 넘기는 것이다. 그렇게 생긴 자리에 '투자와 금융 마찰'을 넣고, 나머지 두 주제는 기존 장의 절로 넣는다. 상한을 넘겨도 된다면 20장 안이 뒤집힘의 규칙에 더 맞는다.

### Cited Findings

#### 1.0 선도 강의와 교재가 가르치는 것과 그 순서

**미국·영국 강의**

- **MIT 14.05 (2025 가을, Christian Wolf).** 필수 교재 없이 Jones와 Romer를 권한다. 순서는 이렇다.
  1. 정형화된 사실, 로빈슨 크루소 일반균형
  2. 솔로(성장회계, 황금률)
  3. 램지 3회
  4. 내생적 기술진보, 기술변화와 불평등(AI)
  5. 경기변동 개관, RBC 2회
  6. 항상소득 소비, 하루살이(hand-to-mouth) 소비, 투자(q 이론, 차입 제약)
  7. 뉴케인지언 모형, 재정정책, 최적 통화정책
  8. 끝 블록 '최근의 거시: 재정정책과 인플레이션, 관세, 중앙은행 독립성'

  개방경제, IS–LM, 은행 강의는 없다. [확인] [OCW 개요](https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/pages/course-outline/), [강의 노트 목록](https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/resources/lecture-notes/)
- **MIT 14.06.** 지금 이름은 'Advanced Macroeconomics'이고, 카탈로그에 '정기 개설 안 함'으로 되어 있다. [확인] [MIT 카탈로그](http://student.mit.edu/catalog/m14a.html)
- **LSE EC2B1 (2026/27 과정 안내).** 코드는 그대로이고, 담당은 Den Haan과 Moll이다. 평가는 시험 70%, 프로그래밍·자료 분석 과제 30%다. [확인] [LSE 과정 안내](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2B1.htm)
  - 가을 학기는 장기 발전, 경제 위기의 원인과 제도를 다룬다.
  - 겨울 학기(Moll, 2025–26)의 순서는 다음과 같다. [확인] [Moll 강의계획서](https://benjaminmoll.com/Syllabus_EC2B1_Moll)
    1. 노동 수요와 공급
    2. 간단한 거시 모형과 후생 정리
    3. 자동화와 AI, 러시아 가스 없는 독일
    4. 소비·저축·이자율
    5. 투자와 자본 축적
    6. 경기변동 거시와 루카스 비판
    7. 뉴케인지언 모형 2회
    8. 금융위기와 자산 거품
    9. 실업(Pissarides)과 거시의 불평등
- **Princeton.** 거시 핵심은 ECO 311(수리적 접근)이고, ECO 312는 계량경제학이다. [확인] [학과 페이지](https://economics.princeton.edu/undergraduate-program/concentration-requirements/)
  - ECO 311 (2025 봄, Violante)의 순서. [확인] [강의계획서](https://violante.economics.princeton.edu/sites/g/files/toruqf5621/files/documents/ECO311_syllabus25.pdf)
    1. 정태 경쟁균형과 후생 정리
    2. 시점 간 최적화
    3. 소비·저축(차입 제약)
    4. 2기 생산경제
    5. 재정정책(리카도 동등성, 인구구조, 부과식과 적립식 연금, OLG)
    6. 투자(q 이론)
    7. 자산 가격(확률적 할인 인자, 주식 프리미엄, 거품, 금융위기)
    8. 노동시장(탐색·매칭)
    9. 성장
    10. 시간이 남으면: 화폐와 비전통적 통화정책, 유동성 함정
- **Berkeley 101B (Steinsson, 2025 가을로 추정).** 강의 슬라이드 18개의 순서는 이렇다. [확인] [강의 목록](https://jonsteinsson.com/teaching/)
  1. 생산, 일과 여가, 시장 효율, 소비와 저축
  2. 맬서스, 산업혁명, 솔로, 혁신, 부의 장벽
  3. 화폐, 화폐와 은행
  4. 경기변동, LM, IS, 대공황
  5. 필립스 곡선, 통화정책, 재정정책
  - 11강(화폐와 은행)은 부분지준과 통화승수, 다이아몬드–디빅 인출 사태, 최종 대부자를 다룬다. [확인] [11강](https://eml.berkeley.edu/~jsteinsson/teaching/Lecture11MoneyBanking.pdf)
  - 17강(통화정책)은 금리 하한의 MP 곡선과 선제 지침을 다룬다. [확인] [17강](https://eml.berkeley.edu/~jsteinsson/teaching/Lecture17MonetaryPolicy.pdf)
  - 18강(재정정책)은 금리 하한의 승수를 다룬다. [확인] [18강](https://eml.berkeley.edu/~jsteinsson/teaching/Lecture18FiscalPolicy.pdf)

**공개 강의계획서가 없는 곳**

- **Harvard Ec 1010b·1011b.** 카탈로그 설명만 있다(1011b는 '같은 주제를 더 수리적으로'). 강의계획서는 HarvardKey 로그인이 필요하다. [확인] [1010b](https://my.harvard.edu/course/ECON1010B/2026-Fall/Full-Term/001), [1011b](https://my.harvard.edu/course/ECON1011B/2027-Spring/Full-Term/001)
- **Stanford Econ 52.** 카탈로그도 로그인이 필요하다. [확인] [ExploreCourses](https://explorecourses.stanford.edu/search?view=catalog&q=ECON+52)
- **Berkeley 100B.** 카탈로그만 있다. [확인] [Berkeley](https://classes.berkeley.edu/node/444790)
- **Chicago.** ECON 20200/20210이 거시이고, 화폐와 은행은 따로 ECON 20300에서 가르친다. 2026-06 Wayback 스냅숏으로 확인했다. [확인] [Wayback](https://web.archive.org/web/20260610151156/https://collegecatalog.uchicago.edu/thecollege/economics/)

**한국 강의**

- **서울대 212.202 거시경제이론 (2025-2).** 분반 넷의 강의계획서가 공개되어 있다. [확인] [수강편람](https://sugang.snu.ac.kr/sugang/cc/cc100InterfaceSrch.action), [김영식 분반 계획서](https://shine.snu.ac.kr/com/download/noflt/downloadWebFile.action?cscLocale=ko_KR&attcFileNo=4943d1f6-d090-4ef7-a8c5-b0e4fde6b98f&attcFileDetaNo=0)
  - 김영식 분반(정운찬·김영식·이재원 13판)의 순서는 다음과 같다.
    1. 성장
    2. 미시적 기초: 소비·노동공급·투자
    3. 경기변동 사실
    4. 새고전학파, 새케인즈학파
    5. 필립스 곡선
    6. **제로금리 하한과 유동성 함정**
    7. 개방경제
    8. **금융과 경기변동**
  - 이철인 분반의 특수 주제는 1997년 외환위기, 2008년 이후 정책의 한계, 인플레이션과 고금리다.
  - 최재원 분반은 IS–LM과 부분지준 대신 RBC·NK를 가르친다.
- **연세대 ECO2101.** 설명에 '뉴케인지언 이론과 실물경기변동 이론의 비교'와 '개방경제 모형을 중점적으로'가 있다. [확인] [연세대 교과과정](https://economics.yonsei.ac.kr/economics/department/curriculum.do)
- **고려대 ECON202.** 2026-1 분반 목록만 있고 강의계획서는 공개되지 않았다. [확인] [고려대](https://econ2.korea.ac.kr/econ/intro/lecture_under.do?mode=view&articleNo=804857)

**교재 목차**

- **Mankiw 12판.**
  - 은행과 화폐 창조를 20장으로 옮기며 '고급 주제'라고 적었다.
  - 8장에 매칭 함수를 더했다.
  - 2026년 12월 디지털 갱신에는 관세(7장), 팬데믹 뒤 인플레이션(16장), 대통령의 연준 비판(18장), 장기 재정 전망(19장)이 들어간다.

  [확인] [Macmillan](https://www.macmillanlearning.com/college/us/product/Macroeconomics-Digital-Update/p/1319473474)
- **Blanchard 9판(한국어판).** 단기(3–6) → 중기(7–9, IS-LM-PC) → 장기(10–13) → 기대(14–16) → 개방(17–20) → 정책(21–24)의 순서다. [확인] [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=383291223)
- **Romer 5판.** 솔로, 무한기·OLG, 내생적 성장, 나라 간 소득, RBC, 명목 경직성, DSGE, 소비, 투자, 금융시장과 금융위기, 실업, 통화정책, 재정적자의 순서다. [확인] [McGraw Hill](https://www.mheducation.com/highered/product/advanced-macroeconomics-romer.html)
- **Garín–Lester–Sims (3.0.1판).** OLG(8장), 탐색·매칭(17장), 개방경제 신고전(23장), **금리 하한(29장)**, 개방 NK(30장)를 담는다. 은행 기초, **화폐 창조 과정(32장)**, 인출 사태(33장), **금융위기와 대침체(37장, 비전통적 통화정책)**도 있다. [확인] [PDF](https://juliogarin.com/files/textbook/GLS_Intermediate_Macro.pdf)
- **Carlin–Soskice 2판.** 부 단위로만 확인했다: 화폐·은행·통화·재정정책, 금융 불안정, 개방경제, 공급 측·성장, **불평등과 거시(6부)**. 장 목록은 확인하지 못했다. [확인] [Google Books](https://books.google.com/books?id=eJjrEAAAQBAJ)
- **Campante–Sturzenegger–Velasco.** 성장 7장 → OLG(연금, 통합 성장론) → 소비·투자 → RBC·NK·실업 → 재정·통화정책 6장(규칙과 재량, 최근 논쟁, 새 전개)의 순서다. 장 번호는 DOI 순서로 추정했다. [확인] [LSE Press DOI](https://doi.org/10.31389/lsepress.ame)
- **CORE Macro 2.0.** 열 단원을 확인했다. 2.8은 수입 원자재와 WS–PS, 4.9는 유가·원자재 충격, 4.11은 팬데믹 뒤 인플레이션의 귀환, 5.9는 물가안정목표제, 5.14는 통화정책과 환율, 6.8은 현대 경제의 화폐 창조, 8단원은 금융·환경 위기다. [확인] [CORE 목차](https://books.core-econ.org/the-economy/macroeconomics/0-3-contents.html)
- **이종화·신관호 4판.** 7장에 AI·로봇이 성장과 고용에 미치는 영향을 더했다. 소비·투자·재정은 6부 '총수요의 미시적 기초'에, 최근 경기변동이론과 금융·통화정책은 7부에 있다. [확인] [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=331163729)
- **이종화·김진일 2판(2026).** 4.2(인구: 출산과 인구 변천), 4.3(OLG), 5.4(자동화·AI와 성장), 9장(NK-DSGE와 블랜차드–칸, 재량과 준칙)을 담는다. 10장에는 금융 마찰(10.2), **이질적 경제주체(10.3)**, 기대 형성(10.4), **금리 하한(10.5)**, **평균물가목표제(10.6)**가 있다. 이 장들의 한국어 근거로 쓸 수 있다. [확인] [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=400909727)
- **김경수·박대근 7판.** 6장을 IS-LM-BP에서 IS-LM-FX로 바꾸었고, 4.5에 IS-MP 모형이 있다. 16장은 물가안정목표제, 양적완화, 테일러 준칙 아래의 AD–AS를, 17장은 금융위기·시스템 위험을 다룬다. 코로나와 SVB 사례를 더했다. [확인] [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=359339572)

**설계에만 있는 장**

- **케임브리지 자본 논쟁(6장), 생산 연결망과 입자성(18장).** 확인한 어느 강의와 교재 목차에도 없다.
- **HANK.** 학부 수준에서는 Carlin–Soskice 6부와 이종화·김진일 10.3이 가장 가깝다.

출처: 위의 강의·교재 링크 전부(가 조사 노트의 대조표).

**순서에 관한 관찰**

- **성장.** MIT, LSE, Steinsson, 서울대 김영식 분반, Mankiw, GLS, Romer는 성장을 단기보다 먼저 둔다. Blanchard, 김경수·박대근, CORE는 뒤에 둔다. 설계(2–6장 장기, 10장 이후 단기)는 앞의 무리에 든다.
- **미시적 기초.** 근래 강의는 소비·투자를 경기변동 모형 앞에 둔다. 설계의 7장(소비)은 이 흐름에 맞는다. 다만 투자 장이 없다.
- **개방경제.** 장기와 단기 두 단계로 나누어 다루는 것은 Mankiw(7, 15장)와 GLS(23, 30장)와 같다.
- **은행.** 단기 블록 안, AD–AS 앞에 두는 설계는 Steinsson의 배치와 가장 가깝다. Mankiw 12판은 은행을 뒤로 미루었다.

#### 1.1 장별: 지금 설계와 2026년의 교재가 담아야 할 것

장 제목은 설계 파일을 따른다. 각 장에 대해 '지금 설계', '더할 것(모형·결과·논문·수치)', '한국 자료', '판정'을 적는다. 통계 코드는 3절의 표에 모았다.

##### 1장. 국민계정

- **지금 설계.** 세 방식의 측정, GNI, S − I = NX, 디플레이터와 CPI의 차이, 수입물가(원화·계약통화), 연쇄 가중, 밤의 불빛을 다룬다.
- **더할 것.**
  - **경기변동의 정형화된 사실.** MIT 1강, 서울대 장민수·김영식 분반, 이종화·김진일 1.3, Mankiw 12장이 다룬다. 변동성, 동행성, 투자의 변동성이 소비의 몇 배인가를 HP 필터나 성장률로 측정하는 절이다. 설계에는 이 사실을 측정하는 곳이 없다. 출처는 1.0의 링크다.
  - 인용 확인: Henderson, Storeygard and Weil (2012), "Measuring Economic Growth from Outer Space", *AER* 102(2): 994–1028. [확인] [DOI](https://doi.org/10.1257/aer.102.2.994)
- **한국 자료.**
  - 국민계정은 2020년 기준년이다(ECOS 200Y108 지출 실질 계절조정 분기, 200Y112 지출 디플레이터). [확인] [ECOS API 형식](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/10/200Y108)
  - **CPI는 2026-12-18에 2020=100에서 2025=100으로 개편된다.** 2025년 1월 이후 값이 바뀔 수 있으므로, 연습에 '자료의 판(vintage)'을 기록하는 단계를 넣는다. [확인] [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=445795)
- **판정.** 유지한다. '경기변동의 사실' 절은 10장 첫머리에 두는 것이 낫다(1.3 참고).

##### 2장. 장기의 폐쇄경제

- **지금 설계.** 요소 가격, 오일러 정리, 대부자금, 구축, Karabarbounis–Neiman을 다룬다.
- **더할 것.**
  - 노동공급(노동–여가 선택)을 짧은 상자로 둔다. Steinsson 3강, LSE 1회, Princeton, GLS 12장이 다룬다. 출처는 1.0의 링크다. 본격적인 내용은 권 15 1장으로 넘긴다.
  - 불평등을 본문의 분배 측면으로 올린다. Mankiw 12판은 3–4장에서 그렇게 했다. [확인] [Macmillan](https://www.macmillanlearning.com/college/us/product/Macroeconomics-Digital-Update/p/1319473474)
  - 인용 확인: Karabarbounis and Neiman (2014), "The Global Decline of the Labor Share", *QJE* 129(1): 61–103. [확인] [DOI](https://doi.org/10.1093/qje/qjt032)
- **한국 자료.**
  - **ECOS의 2020년 기준 표에서 '노동소득분배율'은 '피용자보수비율'(200Y101, 항목 7010200)로 이름이 바뀌었다.** 값은 2023년 68.8%, 2025년 66.8%다. 연습 문구를 고쳐야 한다. [확인] [ECOS 200Y101](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/200Y101)
  - 이름이 바뀐 시점은 [미확인]이다.
- **판정.** 유지하고, 연습의 자료 이름을 고친다.

##### 3장. 장기의 소규모 개방경제

- **지금 설계.** NX = S − I, 실질환율, 관세가 q만 움직인다는 결론, Feldstein–Horioka를 다룬다.
- **더할 것.**
  - 2025–26년 관세 국면을 이 장의 결론("관세는 S − I를 바꾸지 않으므로 순수출을 바꾸지 않는다")의 시험 사례로 쓴다. MIT 14.05의 끝 블록과 Mankiw 12판의 2026-12 갱신(7장)이 관세를 다룬다. [확인] [MIT 개요](https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/pages/course-outline/), [Macmillan](https://www.macmillanlearning.com/college/us/product/Macroeconomics-Digital-Update/p/1319473474)
- **한국 자료.**
  - 경상수지(301Y013)는 1996년 −244.6억 달러, 1997년 −108.1억 달러, 1998년 +401.1억 달러였다. [확인] [ECOS 301Y013](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/301Y013)
  - 2025년 총저축률은 35.1%, 국내총투자율은 28.6%다(200Y101). [확인] [ECOS 200Y101](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/200Y101)
  - **ECOS에는 실질실효환율 표가 없다.** BIS WS_EER의 M.R.B.KR(2020=100)을 쓴다. 값은 2026-06에 83.04(저점), 2026-10에 95.05였다. [확인] [BIS](https://stats.bis.org/api/v1/data/WS_EER/M.R.B.KR/all?startPeriod=2025-06&format=csv)
- **판정.** 유지한다. 연습의 'BIS 실질실효환율'에는 위의 키를 적는다.

##### 4장. 솔로 모형

- **지금 설계.** 정상상태, 수렴 속도, 황금률, 폭격의 자연실험(Miguel–Roland, Davis–Weinstein)을 다룬다.
- **더할 것.**
  - **램지–캐스–쿠프만스.** MIT 8–10강, Princeton, Romer 2장, CSV 3장, 이종화·김진일 3장이 다룬다. 저축률을 내생화하는 모형이다. 설계는 7장에서 무한기 오일러 방정식을 쓰지만 성장 모형으로 닫지 않는다. 7장 끝에 '경제 전체로 닫기' 절을 두는 것이 원칙 1(장 하나는 모형 하나)을 덜 해친다.
  - **나라 간 소득 차이와 근본 원인.** MIT 5강, Steinsson 9강, Romer 4장, CSV 7장, GLS 7장이 다룬다. 권 17 1–4장과 이어지므로 '다시 나오는 곳'에 적고 본문에서는 짧게 다룬다.
  - 출처는 1.0의 링크다.
- **인용 정정.** Miguel and Roland (2011), "The Long-Run Impact of Bombing Vietnam", *JDE* 96(1): 1–15. **DOI는 10.1016/j.jdeveco.2010.07.004이다.** 끝자리가 .001이 아니다. [확인] [DOI](https://doi.org/10.1016/j.jdeveco.2010.07.004)
- **인용 확인.** Davis and Weinstein (2002), *AER* 92(5): 1269–1289. [확인] [DOI](https://doi.org/10.1257/000282802762024502)
- **판정.** 유지한다.

##### 5장. 기술과 내생적 성장

- **지금 설계.** 성장회계, Romer 1990, Jones 1995, Moser–Voena, Bloom 외 2020을 다룬다.
- **더할 것.**
  - **인구 감소와 아이디어 성장.** Jones (2022), "The End of Economic Growth? Unintended Consequences of a Declining Population", *AER* 112(11): 3489–3527. [확인] [DOI](https://doi.org/10.1257/aer.20201605)
    - 출산율이 대체 수준 아래이면 아이디어 기반 모형에서 생활수준이 정체한다('빈 행성').
    - 설계의 φ 논의와 이어지고, 한국의 출산율이 바로 이 장의 숨은 축(인구 증가율)이다.
  - **자동화·AI와 성장.** 네 곳이 새로 다루는 주제다. MIT 12강, LSE 3회, 이종화·신관호 4판 7장, 이종화·김진일 2판 5.4(과업 기반 모형). 출처는 1.0의 링크다. 과업 기반 모형의 원 논문(Acemoglu and Restrepo 2018, *AER* 108(6))은 [미확인]이다.
  - **케임브리지 자본 논쟁.** 6장을 줄이면 이 장 끝의 '긴장' 절로 받는다(1.3).
  - 인용 확인: Moser and Voena (2012), *AER* 102(1): 396–427. [확인] [DOI](https://doi.org/10.1257/aer.102.1.396)
- **한국 자료.**
  - **한국은행 이슈노트 제2024-33호(이은경·천동민, 2024-12-19).** 잠재성장률은 2001–05년 5.0%, 2021–23년 2.1%, 2024–26년 2.0%다. 기준 전망은 2040년대 후반 약 0.6%이고, 낙관 시나리오는 1.3%, 비관 시나리오는 0.4%다. 방법은 생산함수와 다변량 필터를 함께 쓴다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10088713&menuNo=200433), [PDF](https://www.bok.or.kr/fileSrc/portal/0a3bacef1a4d45068619e6bb286787a3/1/f71197321f034822b68aad62c9eec9b4.pdf)
    - 언론 보도는 2025–29년 1.8%라는 수치와 TFP 기여가 2.1에서 0.7%p로 줄었다는 수치를 함께 전한다. [언론] [아시아경제](https://view.asiae.co.kr/article/2024121910311425555)
  - **KDI(2025-05-08).** 2025년 1%대 후반, 2030년 1%대 초반, 2040년대 0% 내외다. [확인] [KDI](https://www.kdi.re.kr/research/analysisView?art_no=3671)
  - 연습 '한국의 성장회계를 10년 단위로'는 이 이슈노트의 분해를 맞출 대상으로 삼는다.
- **판정.** 보강한다(인구 감소, AI).

##### 6장. 총자본은 하나의 양인가: 케임브리지 자본 논쟁

- **지금 설계.** 재전환의 수치 예, Fisher 1971의 시뮬레이션을 다룬다.
- **비교.** 확인한 강의·교재 어디에도 없다(1.0). **권 22(방법과 철학) 4장이 같은 제목과 질문을 가진다**(`docs/books/22-method.md` 목차). 같은 긴장을 두 권이 장 단위로 다룬다.
- **판정.** 줄인다. 5장 끝의 긴장 절(재전환 예 하나와 임금–이윤 곡선)로 남기고, 장 전체는 권 22 4장에 맡긴다. 이렇게 생긴 자리에 투자 장을 넣는다(1.3).

##### 7장. 소비와 저축

- **지금 설계.** 오일러 방정식, 홀 1978, 양손잡이(이자율과 저축), Parker 외 2013을 다룬다.
- **더할 것.**
  - **경제 전체로 닫기(램지).** 4장을 보라.
  - **하루살이 가계와 차입 제약.** MIT 17강, Princeton, 서울대 장민수 분반이 다룬다. 17장의 예고로 둔다.
  - Kaplan and Violante (2014), "A Model of the Consumption Response to Fiscal Stimulus Payments", *Econometrica* 82(4): 1199–1239. 유동자산은 적고 비유동자산은 큰 '부유한 하루살이' 가계가 큰 한계소비성향을 낸다. 모형에서 환급의 약 25%가 그 분기 안에 비내구재 지출로 나간다. [확인] [DOI](https://doi.org/10.3982/ECTA10528)
  - 인용 확인: Parker, Souleles, Johnson and McClelland (2013), *AER* 103(6): 2530–2553. [확인] [DOI](https://doi.org/10.1257/aer.103.6.2530)
- **한국 자료.**
  - **송상윤, 한국은행 경제연구 제2018-21호.** 유동자산이 소득의 약 2개월치보다 적거나 레버리지가 0.6 이상이면 한계소비성향이 높고, 음의 충격에 더 크게 반응한다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10046291&menuNo=200431)
  - 가계순저축률은 200Y101(8010400)과 200Y102(40103)에 있다. [확인] [ECOS 200Y101](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/200Y101)
- **판정.** 유지하고, 램지 닫기 절을 더한다.

##### 8장. 화폐와 인플레이션

- **지금 설계.** 수량방정식, 피셔 방정식, Cagan, 주조차익, Sargent 1982, McCandless–Weber를 다룬다.
- **더할 것.**
  - **'불쾌한 통화주의 산술'(Sargent–Wallace 1981).** 16장의 재정과 물가로 가는 다리다. QuantEcon First Course 9부가 이 주제의 강의 일곱 개를 둔다. [확인] [QuantEcon](https://intro.quantecon.org/intro.html). 원 논문의 서지는 [미확인]이다.
- **한국 자료.** M2 평잔(161Y005/161Y006)과 말잔(161Y007/161Y008)은 신지표로 2003년 10월부터 있다. 그 앞은 구지표 표(101Y001–101Y004)를 이어 붙여야 한다. [확인] [ECOS 161Y006](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/161Y006)
- **판정.** 유지한다.

##### 9장. 실업과 노동시장

- **지금 설계.** u* = s/(s + f), DMP, 베버리지 곡선, Card–Chetty–Weber를 다룬다.
- **더할 것.**
  - **긴장도 θ = v/u를 2021–23년 인플레이션 설명의 변수로 예고한다.**
    - Bernanke–Blanchard는 목표 인플레이션과 맞는 미국의 v/u를 1.2로 둔다. 2023년 초에는 약 1.8이었다. [확인] [AEJ: Macro DOI](https://doi.org/10.1257/mac.20230195)
    - Benigno–Eggertsson은 θ > 1을 노동 부족으로 정의하고, 그 영역에서 필립스 곡선이 가팔라진다고 본다. [확인] [NBER w31197](https://www.nber.org/papers/w31197)
  - Mankiw 12판도 8장에 매칭 함수를 더했다. [확인] [Macmillan](https://www.macmillanlearning.com/college/us/product/Macroeconomics-Digital-Update/p/1319473474)
  - 인용 확인: Card, Chetty and Weber (2007), *QJE* 122(4): 1511–1560. [확인] [DOI](https://doi.org/10.1162/qjec.2007.122.4.1511)
- **한국 자료.** 실업률은 KOSIS DT_1DA7001S다. 2026년 10월 실업률은 2.0%, 계절조정 2.5%였다. [확인] [국가데이터처 10월 고용동향](https://mods.go.kr/board.es?mid=a10301010000&bid=210&act=view&list_no=447893)
- **판정.** 유지하고, 14장과 잇는다. 권 15 8장(탐색과 실업의 흐름)과 겹치니 '다시 나오는 곳'에 적는다.

##### 10장. 단기: IS–LM

- **지금 설계.** 케인지언 크로스, IS–LM, 절약의 역설, Mian–Sufi 2014, Ramey 2011을 다룬다.
- **더할 것.**
  - **첫머리에 '경기변동의 사실'**을 둔다(1장 참고). Mankiw 12장도 IS–LM 앞에 변동의 개관을 둔다. [확인] [Macmillan](https://www.macmillanlearning.com/college/us/product/Macroeconomics-Digital-Update/p/1319473474)
  - 인용 확인: Mian and Sufi (2014), "What Explains the 2007–2009 Drop in Employment?", *Econometrica* 82(6): 2197–2223. 수요 경로가 2007–09년 일자리 감소 약 400만 개, 곧 그들 자료의 약 65%를 설명한다. [확인] [DOI](https://doi.org/10.3982/ECTA10451)
- **한국 자료.** 1998년 실질 성장률은 2020년 기준 연쇄 계열로 −4.9%(1997년 6.3%, 1999년 11.6%)다. 2009년은 0.8%, 2020년은 −0.7%다. [확인] [ECOS 200Y101](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/200Y101)
- **판정.** 유지한다.

##### 11장. 먼델–플레밍

- **지금 설계.** 변동·고정 환율의 비교정학, 트릴레마, Krugman 1979, 1997년 외환보유액, Ilzetzki–Mendoza–Végh, Nakamura–Steinsson, Shambaugh를 다룬다.
- **더할 것.**
  - **금리 평형(UIP)과 위험 프리미엄을 명시한다.** 김경수·박대근 7판은 6장을 IS-LM-FX(이자율평가, 외환시장)로 바꾸었다. [확인] [알라딘](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=359339572)
  - **고정 가격은 '고정한 조건'으로 적는다**(next-series 4절의 지시).
  - **글로벌 금융 사이클을 이 장 결론의 반증으로 둔다.**
    - Rey (2013), "Dilemma not Trilemma", Jackson Hole 회의록: 중심국 통화정책이 위험자산 가격과 자본 흐름의 세계 공통 요인을 움직이므로, 자본 이동이 자유로우면 변동환율만으로는 통화정책이 독립하지 못한다. [확인] [IDEAS](https://ideas.repec.org/a/fip/fedkpr/y2013x9.html). 쪽수 285–333은 [미확인]이다.
    - Miranda-Agrippino and Rey (2020), "U.S. Monetary Policy and the Global Financial Cycle", *REStud* 87(6): 2754–2776. 미국 긴축 뒤 세계 신용이 줄고, **변동환율 나라도 영향을 받는다.** [확인] [DOI](https://doi.org/10.1093/restud/rdaa019)
    - 한국 증거: 이지은·김정민·신종국, 한국은행 경제연구원 WP 2016-21. 예상하지 못한 미국 긴축이 한국 주식형 펀드의 유출과 이어졌다. [확인] [IDEAS](https://ideas.repec.org/p/bok/wpaper/1621.html)
  - 국제금융론(권 12) 7장(1997년 투기적 공격)과 8장(트릴레마를 측정한다)이 이어받는다.
- **한국 자료**(1997년과 2008년은 반증 사례로 쓴다).
  - **1997년.**
    - 원/달러 종가는 1997-12-23에 1,962.0원, 장중 고가는 1,995.0원이었다. 월평균은 1998년 1월 1,706.80원이 최고다(731Y003, 731Y004). [확인] [ECOS 731Y003](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/731Y003)
    - 콜금리 월평균은 1998년 1월 25.34%였고, 일별 최고는 1997-12-30의 27.15%다. [확인] [ECOS 721Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/721Y001)
    - IMF는 1997-12-04 SDR 155억(약 210억 달러)의 대기성 차관을 승인했다. 세계은행 100억 달러, ADB 40억 달러, 양자 '2선' 200억 달러 이상이 함께 언급되었다. [확인] [IMF 보도자료](https://www.imf.org/en/News/Articles/2015/09/14/01/49/pr9755)
    - 설계의 '6월 889원 → 1998년 1월 1,707원'은 월평균 기준과 맞는다.
  - **2008년.**
    - 기준금리는 2008-10-09에서 2009-02-12 사이에 5.25%에서 2.00%로 내렸다.
    - 원/달러 종가는 2008-11-24에 1,513.0원, 2009-03-02에 1,570.3원이었다. [확인] [ECOS 722Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/722Y001)
    - 연준은 2008-10-29(미국 시각) 한국은행과 300억 달러 통화스왑을 발표했다. [확인] [연준](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm)
  - **2022–26년.**
    - 원/달러 종가는 2022-09-28에 1,439.9원으로 그해 최고였고, 2022년 10월 월평균은 1,426.66원이었다.
    - 2024-12-30에 1,472.5원(계엄 충격 뒤), 2025-04-09에 1,484.1원(관세 충격)이었다.
    - 2026-07-02 종가 1,555.8원으로 확인한 구간의 최고였다가, 2026-11-19에는 1,330.0원이 되었다. [확인] [ECOS 731Y003](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/731Y003)
    - 한국은행 이슈노트 제2026-30호 「원화절상의 경제적 영향: 부문별 파급 차별화와 양극화 완화 가능성」(2026-11-19)이 있다. 제목만 확인했다. [확인] [한국은행 목록](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=11066803&menuNo=200433)
- **판정.** 보강한다(UIP, 글로벌 금융 사이클).

##### 12장. 은행의 화폐와 금리를 정하는 중앙은행

- **지금 설계.** 대차대조표, McLeay–Radia–Thomas, 통화승수는 특수한 경우, MP 곡선, Poole, Jiménez 외를 다룬다.
- **비교.** 은행을 핵심 거시에 두는 것은 Steinsson 11강, GLS 32장, CORE 6.8, 김경수·박대근 15장과 같다. Mankiw 12판은 고급 주제로 뒤에 미루었다. Steinsson 11강은 통화승수로 가르친다. 설계의 금리를 정하는 체제 서술과 김경수·박대근 4.5의 IS-MP가 한국어 근거다. 출처는 1.0의 링크다.
- **더할 것: 대차대조표 정책(양적완화).** 이 장의 T계정으로 자연스럽게 설명된다. 자산 매입이 지급준비금을 만든다.
  - Bernanke (2020), "The New Tools of Monetary Policy", *AER* 110(4): 943–983. 명목 중립금리가 2–3%이면 양적완화와 선제 지침이 '약 3%p의 정책 여력'을 더한다. [확인] [DOI](https://doi.org/10.1257/aer.110.4.943)
  - Gagnon, Raskin, Remache and Sack (2011), *IJCB* 7(1): 3–43. 10년 기간 프리미엄이 30–100bp 내렸다. [확인] [IJCB PDF](https://www.ijcb.org/sites/default/files/journal/v7n1/ijcb-v7n1-financial-market-effects-federal-reserves-large-scale-asset-purchases.pdf)
  - Krishnamurthy and Vissing-Jorgensen (2011), *BPEA* 2011(2): 215–287(토론 포함). 무엇을 사는가가 어느 금리를 움직이는가를 정한다. [확인] [IDEAS](https://ideas.repec.org/a/bin/bpeajo/v42y2011i2011-02p215-287.html)
  - 이 장의 반증 조건(2008년 뒤 본원통화가 몇 배로 늘었는데 M2는 늘지 않았다)이 바로 양적완화 시기의 자료다.
- **한국 자료.**
  - **2020-03-26 한국은행 전액공급방식 RP 매입.** 2020년 4–6월 매주 91일 RP를 '유동성 수요 전액을 제한없이' 공급했다. 금리 상한은 기준금리 +10bp였고, 비은행 대상기관을 5곳에서 16곳으로 늘렸다. [확인] [한국은행 보도자료](https://www.bok.or.kr/portal/bbs/B0000502/view.do?nttId=10057197&menuNo=201263)
  - **국고채 단순매입.** 2020년 9월까지 네 차례 약 6조 원을 샀고, 연말까지 약 5조 원을 더 사겠다고 했다. [언론] [뉴스핌](https://newspim.com/news/view/20200908001038)
  - 연준–한국은행 스왑은 2020-03-19에 600억 달러였다. [확인] [연준](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200319b.htm)
  - 본원통화는 102Y004/102Y002, 가계대출은 151Y002(예금은행 1111000)다. [확인] [ECOS 151Y002](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/151Y002)
  - '한국은행은 2008년 3월부터 기준금리를 정책금리로 쓴다'는 서술에 대한 주의: 722Y001의 2008년 3월 이전 값은 콜금리 목표다. 전환 시점 자체는 이번에 원문으로 확인하지 못했다. [확인] [ECOS 722Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/722Y001)
- **인용 확인.** McLeay, Radia and Thomas (2014), "Money Creation in the Modern Economy", *BoE Quarterly Bulletin* 2014 Q1: 14–27. 권 번호 '54(1)'은 [미확인]이다. [확인] [BoE](https://www.bankofengland.co.uk/quarterly-bulletin/2014/q1/money-creation-in-the-modern-economy)
- **판정.** 보강한다(대차대조표 정책 절).

##### 13장. 총수요와 총공급: 수입 원가와 환율

- **지금 설계.** 수입 원자재가 들어간 총공급, 2022년 한국의 세 항 분해, 임금 인하의 긴장, Kilian 2009, 반증 계획서를 다룬다.
- **더할 것: 2021–23년 인플레이션의 표준 분해 틀.**
  - **Bernanke and Blanchard (2025), "What Caused the US Pandemic-Era Inflation?", *AEJ: Macroeconomics* 17(3): 1–35.** [확인] [DOI](https://doi.org/10.1257/mac.20230195)
    - 2021–22년 상승의 대부분은 임금이 주어졌을 때의 가격 충격에서 왔다. 에너지·식료품 가격과 부문별 부족이다.
    - 노동시장 긴장(v/u)의 기여는 처음에 작았지만 더 오래 간다.
    - 기대는 고정되어 임금–물가 악순환이 없었다.
  - **Blanchard and Bernanke (2024), "An Analysis of Pandemic-Era Inflation in 11 Economies", NBER WP 32532.** 같은 틀로 11개 경제를 보았다. **한국은 표본에 없다**(미국과 참여 중앙은행 10곳의 경제). [확인] [NBER](https://www.nber.org/papers/w32532)
    - 그러므로 이 장의 연습은 그 틀을 한국에 처음 적용하는 연습이 될 수 있다. 공개 코드가 있는지는 [미확인]이다.
  - **Ball, Leigh and Mishra (2022), *BPEA* Fall 2022: 1–54.** 미국 근원물가 상승의 약 4분의 3을 v/u로 설명한다. American Rescue Plan이 없었다면 2022년 7월 근원물가(연율)는 6.5%가 아니라 3.7%였다. [확인] [Brookings](https://www.brookings.edu/articles/understanding-u-s-inflation-during-the-covid-era/)
  - **di Giovanni, Kalemli-Özcan, Silva and Yıldırım (2023), *AEA P&P* 113: 76–80.** 2019년 12월–2022년 6월 미국 인플레이션의 약 3분의 2가 수요 충격이고, 재정이 그 절반 이상이다. 유로 지역에서는 해외 충격과 공급 병목의 몫이 컸다. [확인] [DOI](https://doi.org/10.1257/pandp.20231028)
  - CORE 4.9·4.11과 Mankiw 12판(16장 갱신)이 같은 사례를 다룬다(1.0).
- **한국 자료**(반증 계획서의 재료).
  - CPI 상승률은 2022년 7월 6.3%로 최고였다. 2022년 1–11월은 5.1%로 1998년 이후 최고였다. 근원물가(식료품·에너지 제외)는 2%대 중반에서 4%대 중반으로 올랐다. 이창용 총재의 2022-12 물가안정목표 운영 점검. [확인] [BIS 게시](https://www.bis.org/review/r230110g.htm)
  - 농산물및석유류제외 지수(901Y010 QB)의 정점은 약 4.8%로 계산되고, 기대인플레이션(511Y003 FMB)의 정점은 2022년 7월 4.7%다. [확인] [ECOS 511Y003](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/511Y003)
  - **같은 기관의 문서들이 원인을 다르게 적는다.**
    - 한국은행 연차보고서(2022)는 국제 원자재 가격을 주된 원인으로 적은 것으로 보도되었다. [언론]
    - 한국은행 이슈분석(2026-08, 정원석·장태윤·김상효)은 2022Q1–2024Q1을 '수요주도 高근원물가기'로 분류하고, GDP 갭 1%p가 근원물가를 약 0.1–0.4%p 올린다고 추정한다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=11064292&menuNo=201140)
    - KDI(황선주, 2024-11-11)의 부호 제약 SVAR은 확장 재정이 2022년 하반기 물가를 +0.7%p 올렸고, 금리 인상이 2024년 물가를 −0.8%p 낮췄다고 본다. [확인] [KDI](https://www.kdi.re.kr/research/analysisView?art_no=3626)
    - 헤드라인과 근원, 시기 구분이 서로 다르기 때문이다. 이 장의 '분해의 각 항을 장 하나가 맡는다'를 시험하기 좋은 재료다.
  - 수입물가는 401Y015(원화 W, 계약통화 C)다. [확인] [ECOS 401Y015](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/401Y015)
- **판정.** 보강한다. Bernanke–Blanchard 틀과 한국 문서들의 대조를 넣는다.

##### 14장. 기대와 필립스 곡선

- **지금 설계.** 가속론, 합리적 기대, 루카스 비판의 세 대응, Coibion–Gorodnichenko–Weber 2022를 다룬다.
- **더할 것.**
  - **칼보 가격에서 뉴케인지언 필립스 곡선을 유도한다.** 이종화·김진일 8장, GLS 25장이 다룬다(1.0). 15장의 블랜차드–칸 결정성이 그 곡선에 기댄다.
  - **비선형 필립스 곡선.** Benigno and Eggertsson, "It's Baaack", NBER WP 31197(2023, 학술지판 없음)과 그 짧은 학술지판 "The Slanted-L Phillips Curve", *AEA P&P* 114: 84–89(2024). θ = v/u > 1에서 기울기가 가팔라진다. 그래서 실업이 크게 늘지 않고도 빈 일자리가 줄면서 디스인플레이션이 될 수 있다. [확인] [NBER](https://www.nber.org/papers/w31197), [IDEAS](https://ideas.repec.org/a/aea/apandp/v114y2024p84-89.html)
  - **RBC를 '즉시 균형(A7)을 지킨 변동 모형'으로 짧게 맞세운다.** MIT, LSE, Princeton, 서울대, 연세대, Romer, CSV, 이종화·김진일이 모두 다룬다(1.0). LSE는 루카스 비판과 RBC를 함께 가르친다. 설계의 루카스 비판 대응 중 첫째(구조 모수)가 RBC와 DSGE 전통이다.
  - 인용 확인: Coibion, Gorodnichenko and Weber (2022), *JPE* 130(6): 1537–1584. [확인] [DOI](https://doi.org/10.1086/718982)
- **한국 자료.** 기대인플레이션 511Y003(FMB, 2002년 2월부터)은 2022년 7월 4.7%, 2025년 6월 2.4%, 2026년 9–10월 2.7%다. [확인] [ECOS 511Y003](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/511Y003)
- **판정.** 보강한다(NKPC, 비선형, RBC 절).

##### 15장. 통화정책 규칙

- **지금 설계.** MR 곡선(Carlin–Soskice), 테일러 준칙, 테일러 원칙과 결정성, 약속과 재량, 개방경제 절, Romer–Romer 2004, 금리 하한에서 결정성이 깨지는 예(Benhabib 외 2001)를 다룬다.
- **더할 것 (1) 중립금리 r\*.**
  - Laubach and Williams (2003), *REStat* 85(4): 1063–1070. [확인] [DOI](https://doi.org/10.1162/003465303772815934)
  - Holston, Laubach and Williams (2017), *JIE* 108(S1): S59–S75. [확인] [DOI](https://doi.org/10.1016/j.jinteco.2017.01.004)
  - **뉴욕 연준 최신 추정(자료 끝 2026Q2):** HLW 미국 r\* 1.01%, 캐나다 1.76%, 유로 지역 0.09%, LW 미국 1.65%. HLW 미국 r\*의 표본 평균 표준오차는 1.17%p로, 추정의 불확실성을 가르칠 수다. 다음 발표는 2026-11-27이다. [확인] [뉴욕 연준 자료](https://www.newyorkfed.org/medialibrary/media/research/economists/williams/data/Holston_Laubach_Williams_current_estimates.xlsx)
  - Summers (2014), *Business Economics* 49(2): 65–73. [확인] [DOI](https://doi.org/10.1057/be.2014.13)
  - Rachel and Summers (2019), *BPEA* 2019(1): 1–76. 선진국 중립 실질금리가 한 세대 동안 300bp 이상 내렸고, 민간 부문만 보면 700bp까지 내렸다. [확인] [DOI](https://doi.org/10.1353/eca.2019.0000)
  - **한국.**
    - 한국은행 경제연구 제2024-13호 "Exploring the Natural Interest Rate in Korea: A Multi-Model Approach"(도경탁·안주현·정혜리, 2024-11-03). 실질 r\*는 2000Q1 1.4–3.1%, 2020Q1 −1.1–0.5%, 2024Q1 −0.2–1.3%다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10087782&menuNo=200431)
    - 명목으로는 1.8–3.3%. [언론] [블록미디어](https://www.blockmedia.co.kr/archives/758537)
    - Kang and Do (2024), *J. Asian Economics* 92: 101732. 지난 20년의 하락 대부분을 고령화와 미국 중립금리가 설명한다. [확인] [DOI](https://doi.org/10.1016/j.asieco.2024.101732)
    - 2026년 9월 부총재는 3.00%가 기존 범위의 '상단 부근'이라고 말했고, 한국은행은 잠재성장률과 r\*를 다시 추정하고 있다. [언론] [메트로서울](https://www.metroseoul.co.kr/article/20260910500256)
- **더할 것 (2) 물가안정목표제의 틀과 소통.**
  - **연준.**
    - 2020-08-27 개정은 '시간에 걸쳐 평균 2%'와 최대 고용으로부터의 '부족분'(shortfalls)을 넣었다(평균물가목표제). [확인] [연준](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200827a.htm)
    - **2025-08-22 개정은 평균과 '부족분'을 지웠다.** 유효 하한을 전략의 전제에서 특수한 경우로 바꾸었고, '장기 기대를 고정하기 위해 강하게 행동할 준비'를 더했다. 약 5년마다 점검한다. [확인] [연준](https://www.federalreserve.gov/newsevents/pressreleases/monetary20250822a.htm), [현행 성명](https://www.federalreserve.gov/monetarypolicy/files/FOMC_LongerRunGoals.pdf)
    - 같은 기관이 5년 만에 틀을 뒤집은 사례이므로 '규칙도 고정한 값'이라는 단원 카드의 재료다.
  - **ECB.**
    - 2021 전략은 대칭 2%다. [확인] [ECB 2021](https://www.ecb.europa.eu/press/pr/date/2021/html/ecb.pr210708~dc78cc4b0d.en.html)
    - 2025-06-30 점검은 양방향의 큰 이탈에 '적절히 강하거나 지속적인' 대응을 하고 시나리오 분석을 쓰기로 했다. 다음 점검은 2030년이다. [확인] [ECB 2025](https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.pr250630~aabf988af8.en.html)
  - **잉글랜드은행.** Bernanke (2024)의 점검은 권고 12개를 냈다. 팬 차트를 없애고, 대안 시나리오를 공표하고, 예측 오차를 강조하라는 것이다. [확인] [BoE](https://www.bankofengland.co.uk/independent-evaluation-office/forecasting-for-monetary-policy-making-and-communication-at-the-bank-of-england-a-review)
  - **한국은행.**
    - 2019년 이후 목표는 CPI 2%로 중기적이고 대칭적이며, 정부와 2년마다 점검한다. 목표의 역사: 2000년 근원 2.5±1%, 2007–09년 CPI 3±0.5%, 2016년부터 2% 점목표. [확인] [한국은행 영문](https://www.bok.or.kr/eng/main/contents.do?menuNo=400015)
    - 설계의 '1998년 도입'은 이 쪽의 도표에 없어 이번에 확인하지 못했다. [미확인]
    - 2022년 10월부터 금통위원의 3개월 조건부 금리 전망을 공개한다(11월이라는 자료도 있다). [언론]
    - **2026-02-26부터 6개월 '점도표'**를 공개한다. 위원 7명이 익명 점을 최대 3개씩 찍는다. 첫 결과는 2.50%에 16개, 2.25%에 4개, 2.75%에 1개였다. [언론] [헤럴드경제](https://www.heraldk.com/article/2026022517431625116)
- **더할 것 (3) 금리 하한과 선제 지침.** 20장 안에서는 따로 장을 세운다(1.3).
  - Krugman (1998), *BPEA* 1998(2): 137–206. [확인] [IDEAS](https://ideas.repec.org/a/bin/bpeajo/v29y1998i1998-2p137-206.html). '무책임하겠다고 믿을 만하게 약속하라'는 문구는 [미확인]이다.
  - Eggertsson and Woodford (2003), *BPEA* 2003(1): 139–233. 미래 정책이 순전히 앞만 보면 공개시장조작은 무력하다. 과거에 의존하는 약속(시변 물가수준 목표)이 하한을 대부분 상쇄한다. [확인] [DOI](https://doi.org/10.1353/eca.2003.0010)
  - 이 주제를 다루는 교재와 강의: GLS 29장, Steinsson 17–18강, 서울대 김영식 분반 15장, 이종화·김진일 10.5–10.6(1.0).
- **한국 자료: 기준금리의 경로**(722Y001, 효력일). [확인] [ECOS 722Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/722Y001)
  - 0.50%는 2020-05-28부터 2021-08-26까지의 하한이다. 영에 닿은 적은 없다.
  - 인상: 2021-08-26 0.75%, 11-25 1.00%, 2022-01-14 1.25%, 04-14 1.50%, 05-26 1.75%, 07-13 2.25%(첫 50bp), 08-25 2.50%, 10-12 3.00%, 11-24 3.25%, 2023-01-13 3.50%(정점).
  - 인하: 2024-10-11 3.25%, 11-28 3.00%, 2025-02-25 2.75%, 05-29 2.50%.
  - **2026년 재인상:** 07-16 2.75%(만장일치, 신현송 총재), 08-27 3.00%. 10-22 동결.
  - **현재 3.00%(2026-11-19).** [확인] [7월 결정문](https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11062952&menuNo=201154), [8월 결정문](https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11064199&menuNo=201154), [10월 결정문](https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11065830&menuNo=201154)
  - 설계의 '시기' 문장('2023년 1월 3.5%에 이르렀다')을 2026년까지 늘린다. 2024–25년 인하와 2026년 재인상은 연습의 테일러 준칙 추정을 시험할 표본 밖 구간이 된다.
- **판정.** 18장 안에서는 크게 보강하고, 20장 안에서는 금리 하한을 따로 장으로 세운다.

##### 16장. 재정정책과 국가채무

- **지금 설계.** Δb = (r − g)b − s, Bohn 1998, 리카도 동등성, Agarwal–Liu–Souleles, Blanchard 2019를 다룬다.
- **더할 것 (1) 승수의 증거.**
  - Ramey (2019), "Ten Years After the Financial Crisis", *JEP* 33(2): 89–114. 추정의 대부분이 정부지출 승수를 0.6–1, 세금 승수를 −2에서 −3에 둔다. [확인] [DOI](https://doi.org/10.1257/jep.33.2.89)
  - Nakamura and Steinsson (2014), *AER* 104(3): 753–792. 지역 상대 승수는 약 1.5다. [확인] [DOI](https://doi.org/10.1257/aer.104.3.753)
  - Chodorow-Reich (2019), *AEJ: Policy* 11(2): 1–34. 횡단면 승수는 1.8이고, 통화정책이 반응하지 않을 때의 전국 승수는 1.7 이상이다. [확인] [DOI](https://doi.org/10.1257/pol.20160465)
  - 지역 승수(1.5–1.8)와 중앙은행이 반응하는 전국 승수(0.6–1)의 차이는 10–12장의 '중앙은행이 M을 고정하는가, 금리를 고정하는가'를 그대로 적용한 것이다.
  - Christiano, Eichenbaum and Rebelo (2011), *JPE* 119(1): 78–121. 금리 하한에서는 승수가 1보다 훨씬 크다. [확인] [DOI](https://doi.org/10.1086/659312)
- **더할 것 (2) 물가 수준의 재정 이론(FTPL).**
  - 15장의 테일러 원칙 결정성을 뒤집는 짝이다. 소극적 통화와 적극적 재정에서도 물가가 하나로 정해진다.
  - Leeper (1991), *JME* 27(1): 129–147. [확인] [DOI](https://doi.org/10.1016/0304-3932(91)90007-B)
  - Sims (1994), *Economic Theory* 4(3): 381–399. [확인] [DOI](https://doi.org/10.1007/BF01215378)
  - Woodford (1995), *Carnegie-Rochester* 43: 1–46. 명목 부채의 실질 가치가 기대 기초흑자의 현재가치와 같아지는 물가 수준이 정해진다. [확인] [DOI](https://doi.org/10.1016/0167-2231(95)90033-0)
  - Cochrane (2023), *The Fiscal Theory of the Price Level*, Princeton UP. [확인] [Princeton UP](https://press.princeton.edu/books/hardcover/9780691242248/the-fiscal-theory-of-the-price-level)
  - MIT 14.05의 끝 블록이 '재정정책과 인플레이션'을 다룬다. [확인] [MIT 개요](https://ocw.mit.edu/courses/14-05-intermediate-macroeconomics-fall-2025/pages/course-outline/)
  - Leeper의 '적극/소극' 분류의 표준 해석은 이번에 초록으로 확인하지 못했다. [미확인]
- **더할 것 (3) 세대 중첩.**
  - 설계의 연습이 이미 '세대가 겹치는 가계로 바꿔 감세의 효과를 다시 구한다'를 요구하지만, 책 어디에서도 OLG를 가르치지 않는다. 18장 안에서는 이 장의 절로 넣고, 20장 안에서는 장으로 세운다(1.3).
  - Blanchard (2019)의 r < g는 OLG의 동태적 비효율과 이어진다. [확인] [DOI](https://doi.org/10.1257/aer.109.4.1197)
- **한국 자료.**
  - 국가채무는 KOSIS에서 쓴다. 국고채 3년은 721Y001(5020000)이나 817Y002(010200000)다. [확인] [ECOS 721Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/721Y001)
  - 한국의 재정 승수 추정(KDI, 한국은행)은 이번에 찾지 못했다(Gaps).
- **판정.** 보강한다(승수 증거, FTPL, OLG 절).

##### 17장. 서로 다른 가계

- **지금 설계.** Aiyagari, Huggett, KMV 2018, SMD의 거시 판, 2025년 가계동향의 분위별 평균소비성향, Fagereng–Holm–Natvik, Jappelli–Pistaferri, 가치함수 반복 코드를 다룬다.
- **더할 것: 수치와 경로.**
  - **Kaplan, Moll and Violante (2018), "Monetary Policy According to HANK", *AER* 108(3): 697–743.** [확인] [DOI](https://doi.org/10.1257/aer.20160042)
    - 대표 가계 모형에서는 금리 인하에 대한 소비 반응의 약 99%가 직접(시점 간 대체) 효과다. HANK에서는 간접(노동소득) 효과가 약 80%, 직접 효과가 약 20%다.
    - 미국 가계의 4분의 1에서 3분의 1이 유동자산이 거의 없다.
  - **Auclert (2019), "Monetary Policy and the Redistribution Channel", *AER* 109(6): 2333–2367.** 소득 이질성, 피셔 경로, 금리 노출 세 경로가 모두 통화정책을 키운다. [확인] [DOI](https://doi.org/10.1257/aer.20160137)
  - **Auclert, Rognlie and Straub (2024), "The Intertemporal Keynesian Cross", *JPE* 132(12): 4068–4121.** 시점 간 MPC가 재정정책의 충분통계량이고, 적자 재정의 누적 승수가 1을 넘는다. [확인] [DOI](https://doi.org/10.1086/732531)
  - **Mian, Straub and Sufi (2021), "Indebted Demand", *QJE* 136(4): 2243–2307.** 높은 가계·정부 부채가 총수요와 중립금리를 낮추고, 부채가 이끄는 유동성 함정이 생길 수 있다. 15장 r\*와 한국 가계부채를 잇는다. [확인] [DOI](https://doi.org/10.1093/qje/qjab007)
  - Auclert and Rognlie, "Inequality and Aggregate Demand", NBER WP 24280(2018). 학술지판은 찾지 못했다. [확인] [NBER](https://www.nber.org/papers/w24280)
  - 인용 확인: Fagereng, Holm and Natvik (2021), *AEJ: Macro* 13(4): 1–54. [확인] [DOI](https://doi.org/10.1257/mac.20190211)
  - 학부 교재 가운데 HANK를 다루는 것은 Carlin–Soskice 2판 6부(인용과 링크만)와 이종화·김진일 10.3이다(1.0).
- **한국 자료**(Auclert의 금리 노출 경로가 한국에서 크다).
  - **한국은행 핵심이슈(2024-02-25, 정동재 외).** Auclert의 비헤지 금리 노출로 계산하면 재분배 경로가 시점 간 대체 경로의 약 23%다. 한국의 변동금리 주택담보대출 비중은 65.1%(2022Q4 잔액)로, 미국 6.1%, 영국 13.1%와 대비된다. 부유한 하루살이 가구는 약 25–30%다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10082637&menuNo=201140)
  - **한국은행 이슈노트 제2022-45호.** DSR이 1%p 오르면 소비가 연 0.37% 준다. 고부채·저소득 가구에서 크다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10074253&menuNo=200433)
  - **한국은행 핵심이슈(2025-11-30).** 부동산발 가계부채 누증이 2013년 이후 소비를 연 0.40–0.44% 낮추었다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10094842&menuNo=201140)
  - **한국은행 경제연구 제2019-9호 TANK 모형(정용승·송승주).** 가계부채 제약 아래의 2주체 모형이다. 확인한 한국은행 문서 가운데 이질적 주체 모형으로 가장 가깝다. 한국은행 HANK 논문은 찾지 못했다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002455/view.do?nttId=10050130&menuNo=200431)
  - 가계동향 소득5분위는 DT_1L9U003, 가계금융복지조사는 DT_1HDAAD01·DT_1HDAAD02다(3절).
- **판정.** 보강한다. 금리 노출 절은 화폐금융론(권 13) 9장 '서로 다른 차주'와 겹치므로, 여기서는 총소비의 크기만 다루고 대차대조표는 권 13으로 넘긴다.

##### 18장. 연결된 기업

- **지금 설계.** 레온티에프 역행렬, 운송장비 2.36, Lucas 1977, Hulten, Acemoglu 외 2012, Gabaix 2011을 다룬다.
- **비교.** 이 장에 해당하는 학부 거시 강의는 없다. 가장 가까운 것은 MIT 14.15 'Networks'(2022 봄, Wolitzky)의 고유벡터 중심성, 생산 연결망, 확산이다. [확인] [OCW 14.15](https://ocw.mit.edu/courses/14-15-networks-spring-2022/pages/calendar/)
- **더할 것.** 설계가 결정적 가정으로 꼽은 '투입 사이의 대체 탄력성'의 표준 문헌은 Baqaee and Farhi (2019), *Econometrica* 87(4)('Hulten 정리 너머')다. 서지는 [미확인]이다.
- **인용 확인.**
  - Acemoglu, Carvalho, Ozdaglar and Tahbaz-Salehi (2012), *Econometrica* 80(5): 1977–2016. [확인] [DOI](https://doi.org/10.3982/ECTA9623)
  - Gabaix (2011), *Econometrica* 79(3): 733–772. [확인] [DOI](https://doi.org/10.3982/ECTA8769)
- **판정.** 유지한다. 계산경제학 16장(산업연관)과 짝이다.

#### 1.2 설계에 장이 없는 주제의 근거(둘 이상의 강의·교재)

(가) 조사의 대조표를 줄여 옮긴다. 출처는 모두 1.0의 링크다.

- **투자(q 이론, 사용자 비용).** MIT 18강, LSE 5회, Princeton, Romer 9장, CSV 13장, GLS 12장, Mankiw 22장, Blanchard 15장, 김경수·박대근 13장, 이종화·신관호 16장, 서울대 김영식 분반, CORE 3.11. **장이 없다.**
- **금융위기·금융 마찰·거품.** LSE 9회와 가을 학기, Princeton, Romer 10장, GLS 33–37장, CORE 8단원, Carlin–Soskice 3부, Mankiw 21장, 김경수·박대근 17.4, 이종화·신관호 19장, 이종화·김진일 10.2, Steinsson 15강, 서울대 김영식·이철인 분반. **장이 없다.** 인출 사태와 위기 예측은 화폐금융론(권 13) 4–5장과 11장에 있다.
  - 거시 쪽 문헌 [확인]:
    - Bernanke, Gertler and Gilchrist (1999), *Handbook of Macroeconomics* 1C: 1341–1393 [DOI](https://doi.org/10.1016/S1574-0048(99)10034-X)
    - Gertler and Kiyotaki (2010), *Handbook of Monetary Economics* 3: 547–599 [DOI](https://doi.org/10.1016/B978-0-444-53238-1.00011-9)
    - Jordà, Schularick and Taylor (2013), "When Credit Bites Back", *JMCB* 45(s2): 3–28. 신용 집약적인 확장 뒤에는 위기가 없어도 침체가 더 깊다. [DOI](https://doi.org/10.1111/jmcb.12069)
    - Reinhart and Rogoff (2009), *This Time Is Different*, Princeton UP
- **금리 하한·유동성 함정.** GLS 29장, Steinsson 17–18강, 서울대 김영식 분반 15장, 이종화·김진일 10.5, Princeton(시간이 남으면). 설계에는 10, 13, 15장의 '깨지는 예'로만 있다.
- **양적완화·비전통적 통화정책·선제 지침.** 김경수·박대근 16.4, GLS 37.4.3, Steinsson 17강, Princeton. **장도 절도 없다.**
- **RBC·경기변동의 사실.** MIT, LSE, Princeton, Romer, CSV, 이종화·김진일, 김경수·박대근, 이종화·신관호, 서울대, 연세대. **없다.**
- **램지·OLG.** MIT, Princeton, Romer 2장, GLS 8장, CSV 3장과 8–9장, 이종화·김진일 3장과 4.3. **없다.** 16장 연습이 OLG를 요구한다.
- **인구 변천·고령화.** Steinsson 6A–B강, CSV 10장, 이종화·김진일 4.2(2판에 새로 들어감). **없다.** 경제사(권 21) 4장이 인구 변천을 다룬다.
- **AI·자동화와 성장.** MIT 12강, LSE 3회, 이종화·신관호 4판 7장, 이종화·김진일 2판 5.4. **없다.**
- **재정–통화 상호작용(FTPL류).** MIT 끝 블록, CORE 5.4. **없다.**
- **중앙은행 독립성과 정치.** MIT 끝 블록, Mankiw 12판 2026-12 갱신(18장).
- **기후.** CORE 8–9단원. 거시 강의에는 한 곳뿐이고, 환경경제학(권 18) 9–10장이 탄소의 사회적 비용을 맡는다.
  - 거시 수치 [확인]:
    - Bilal and Känzig (2026), *QJE* 141(2): 889–944. 지구 평균 1°C 상승이 세계 GDP를 장기에 20% 넘게 낮추고, 탄소의 사회적 비용은 톤당 1,200달러를 넘는다. [DOI](https://doi.org/10.1093/qje/qjag011)
    - Golosov, Hassler, Krusell and Tsyvinski (2014), *Econometrica* 82(1): 41–88. 최적 탄소세는 현재 GDP에 비례한다. [DOI](https://doi.org/10.3982/ECTA10217)
    - Nordhaus (2017), *PNAS* 114(7): 1518–1523. 2015년 SCC는 톤당 약 31달러(2010년 달러)다. [DOI](https://doi.org/10.1073/pnas.1609244114)
  - 한국은행 기후 스트레스 테스트(2025-03): 금융회사 14곳의 2100년까지 누적 손실은 1.5°C 시나리오에서 약 27조 원, 대응하지 않을 때 45.7조 원이다. [언론] [뉴시스](https://www.newsis.com/view/NISX20250317_0003102117)

#### 1.3 고령화와 중립금리: 한국에서 이 주제가 무거운 이유

- **출산율.** 합계출산율은 2023년 0.72, 2024년 0.75, 2025년 0.80(확정, 2026-08-26 발표)이다. 2026년 분기 값은 1분기 0.95, 2분기 0.88이고, 2026년 1–8월 출생아는 14.5% 늘었다. [확인] [2025년 출생통계](https://mods.go.kr/board.es?mid=a10301010000&bid=204&act=view&list_no=446625), [2026년 8월 인구동향](https://mods.go.kr/board.es?mid=a10301010000&bid=204&act=view&list_no=447664)
- **장래인구추계(2022년 기준, 2023-12 발표, 아직 최신).** 중위 추계로 2050년 총인구는 4,711만 명, 생산연령 비중 51.9%, 65세 이상 비중 40.1%다. 2072년에는 각각 3,622만 명, 45.8%, 47.7%다. [확인] [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=207&act=view&list_no=428476)
  - **추계가 가정한 TFR이 이미 반증되었다.** 중위 가정은 2024년 0.68, 2025년 0.65(저점)이었고 고위 가정도 2025년 0.75였다. 실제는 0.75와 0.80으로 고위 가정보다 높다. 고정한 값이 자료로 반증된 예로 쓸 수 있다.
- **고령화와 금리.**
  - 한국은행 중장기 심층연구(2025-05, 이재원 외): 출산율과 기대수명을 1991년 수준에 두면 2024년 균형 실질금리가 약 1.4%p 높았을 것이다. 고령화는 2025–2070년에 연 약 −0.15%p의 물가 하방 압력을 준다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10091747&menuNo=201140)
  - 같은 연구에 대해 장기 실질금리가 약 0.1%로 수렴한다는 수치도 보도되었다. [언론] [한국경제](https://www.hankyung.com/article/2025060455841)
  - 해외: Carvalho, Ferrero and Nechio (2016), *EER* 88: 208–226. 인구 변천이 선진국 균형 실질금리를 1990–2014년에 최소 1.5%p 낮추었다. [확인] [DOI](https://doi.org/10.1016/j.euroecorev.2016.04.002)
  - Aksoy, Basso, Smith and Grasl (2019), *AEJ: Macro* 11(1): 193–222. [확인] [DOI](https://doi.org/10.1257/mac.20170114)
- **고령화와 성장.** 한국은행 연구(2023-11, 황인도 외)는 효과적인 정책이 없으면 2050년대 성장률이 0% 이하일 확률을 68%로 본다. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10081530&menuNo=201140)

### Inferences

#### 빠진 주제 (권 8)

우선순위는 출처 빈도, 뒤집힘의 규칙, 한국의 무게로 매겼다.

1. **투자와 금융 마찰(신용 사이클, 가계부채와 주택).** 확인한 출처 거의 전부에 있다. q 이론은 기업의 오일러 방정식이므로 7장과 같은 구조가 기업에 다시 나오는 장이 된다(원칙 2의 다섯째 방식). 금융 마찰은 마찰 없는 경제의 '자금 조달 방식은 투자와 무관하다'를 뒤집는다(순자산이 투자를 정한다). 한국의 가계부채가 사례다. 가계신용은 2026Q3 2,030.5조 원이고, BIS 기준 가계부채/GDP는 2021Q3 99.1%를 정점으로 2026Q1 85.1%다.
2. **금리 하한과 대차대조표 정책.** 지금은 세 장(10, 13, 15)의 '깨지는 예'에 흩어져 있다. 이 주제가 뒤집는 결론은 셋이다.
   - 통화정책이 산출을 움직인다(10장).
   - 임금 인하의 부호(13장).
   - 테일러 원칙의 결정성(15장).

   여기에 재정 승수의 크기(16장, CER 2011)도 바뀐다. 원칙 6에 따르면 장이 될 자격이 있다. 한국은 하한(0.50%)에서 영에 닿지 않았지만 2020년에 양적완화에 가까운 조작을 했다. 연준은 2025년 틀에서 하한을 전제가 아닌 특수 경우로 바꾸었다.
3. **세대 중첩과 고령화·중립금리.** 무한기 대표 가계(7장)의 결론 셋을 뒤집는다.
   - 리카도 동등성.
   - r = ρ + σg.
   - 경쟁균형의 효율성(동태적 비효율).

   한국의 인구추계와 한국은행의 고령화–금리 연구가 바로 쓸 수 있는 자료다. 16장 연습은 이미 OLG를 요구한다.
4. **2021–23년 인플레이션의 표준 분해(Bernanke–Blanchard)와 비선형 필립스 곡선.** 13장과 14장의 절로 충분하다.
5. **r\*, 물가안정목표제의 틀(연준 2020→2025, ECB 2021→2025, 한국은행 2016/2019, 점도표 2026), 소통.** 15장의 절.
6. **재정 승수의 증거와 FTPL.** 16장의 절.
7. **글로벌 금융 사이클과 UIP.** 11장의 절.
8. **경기변동의 사실과 RBC.** 10장 첫머리와 14장의 절. 거시계량의 세 길은 권 22 6장에 있다.
9. **AI·자동화, 인구 감소와 성장.** 5장의 절.
10. **기후.** 권 18로 넘기고, 13장(공급 충격)과 5장에서 '다시 나오는 곳'으로만 둔다.

#### 고칠 장 (권 8 목차 제안)

**안 A: 18장 유지(핵심 상한 안).**

1. 국민계정 — 그대로. CPI 개편(2025=100)과 자료의 판을 연습에 넣는다.
2. 장기의 폐쇄경제 — 그대로. 피용자보수비율로 이름을 고친다.
3. 장기의 소규모 개방경제 — 그대로. 관세 사례, BIS 실질실효환율 키.
4. 솔로 모형 — 그대로. DOI를 정정한다.
5. 기술과 내생적 성장 — **보강.** 인구 감소(Jones 2022), AI·자동화, 그리고 케임브리지 자본 논쟁을 긴장 절로 받는다.
6. 소비와 저축 — 지금의 7장. 램지로 경제 전체를 닫는 절을 더한다.
7. **투자와 금융 마찰 — 신설**(지금의 6장 자리). 질문의 예: "금리가 내리면 투자는 늘어나는가, 그리고 담보의 값이 내리면 무엇이 일어나는가?"
8. 화폐와 인플레이션 — 그대로.
9. 실업과 노동시장 — 그대로. θ = v/u를 14장으로 넘긴다.
10. 단기: IS–LM — 경기변동의 사실로 연다.
11. 먼델–플레밍 — UIP, 위험 프리미엄, 글로벌 금융 사이클(반증), 1997·2008·2022·2026.
12. 은행의 화폐와 금리를 정하는 중앙은행 — 대차대조표 정책(양적완화), 2020년 한국은행.
13. 총수요와 총공급: 수입 원가와 환율 — Bernanke–Blanchard 분해, 한국 문서들의 대조.
14. 기대와 필립스 곡선 — NKPC 유도, 비선형 곡선, RBC 절.
15. 통화정책 규칙 — r\*(HLW, 한국은행 2024), 금리 하한과 선제 지침, 물가안정목표제의 틀과 소통, 2021–26 금리 경로.
16. 재정정책과 국가채무 — 승수 증거, FTPL, OLG 절.
17. 서로 다른 가계 — KMV·Auclert·ARS·MSS의 수치, 한국의 금리 노출(변동금리 65.1%).
18. 연결된 기업 — 그대로. 대체 탄력성 문헌.

- 이유:
  - 6장의 질문은 권 22 4장이 같은 제목으로 다룬다.
  - 확인한 출처 어디에도 장이 없다.
  - 투자는 출처 거의 전부에 장이 있다.
- 비용: 15장과 16장이 무거워진다. 원칙 1(장 하나는 모형 하나)이 OLG를 16장의 절로 넣는 데서 약해진다.

**안 B: 20장(핵심 상한을 이 권에서 넘기는 안).** 안 A에 두 장을 더한다.

- 7장 뒤에 **'세대가 겹치는 경제: 고령화와 장기 금리'**를 둔다. OLG(동태적 비효율, r < g, 연금), 고령화와 r\*, 한국 인구추계를 다룬다. 16장의 OLG 절은 이 장을 가리키게 된다.
- 15장 뒤에 **'금리 하한과 대차대조표 정책'**을 둔다. 유동성 함정, 약속과 선제 지침, 양적완화, 평균물가목표제와 그 철회, 하한에서의 재정 승수, 2020년 한국은행을 다룬다. 12장의 양적완화 절은 이 장으로 옮긴다.
- 이유:
  - 원칙 6(뒤집힘의 규칙)에 따라 두 주제는 각각 핵심의 결론 셋을 뒤집는다.
  - 원칙 1에 따라 OLG는 따로 하나의 모형이다.
  - 한국의 장기 문제(인구)와 2020년의 정책 경험을 장 단위로 쓸 수 있다.
  - 같은 주제를 장으로 둔 출처: OLG는 Romer 2장, GLS 8장, CSV 8–9장, 이종화·김진일 4.3. 금리 하한은 GLS 29장, 서울대 김영식 분반 15장, 이종화·김진일 10.5.
- 비용: 공통 규약 3절의 '핵심 교재는 12~18장'을 이 권에서 어긴다. 작업 4의 분량이 20장이 된다.

**순서.**

- 지금의 장기 → 성장 → 단기 순서는 유지한다. 근래 강의의 흐름(소비·투자를 경기변동 앞에)과도 맞는다.
- 투자 장은 소비 장 바로 뒤가 맞다. MIT 16–18강, LSE 4–5회, Princeton 5–8의 순서가 그렇다.
- 12장(은행)을 10장 앞으로 당기는 안은 권하지 않는다. 10–11장이 M을 고정하고 12장이 그것을 드러내는 뒤집힘의 차례가 설계의 핵심이기 때문이다.

**나누거나 합치는 일.**

- 안 A에서는 6장을 5장에 합친다.
- 안 B에서는 15장에서 금리 하한을 떼어 낸다.
- 13장은 분해 틀이 더해져도 모형이 하나(수입 원가가 들어간 AS)이므로 나누지 않는다.

**인용과 자료 정정.**

- Miguel–Roland DOI.
- 노동소득분배율 → 피용자보수비율.
- 실질실효환율은 BIS(M.R.B.KR).
- 15장 '시기'의 금리 경로를 2026년까지 늘린다.
- '1998년 물가안정목표제 도입'을 한국은행 원문으로 확인한다.

### Gaps

- **강의계획서.**
  - Harvard 1010b/1011b(HarvardKey), Stanford Econ 52(로그인), Berkeley 100B, Chicago의 현재 강의 순서, LSE 가을 학기 강의별 목록은 공개되지 않았거나 닿지 못했다.
  - 연세대와 고려대 강의계획서는 LearnUs와 KUPID 뒤에 있다.
  - 서울대 김소영 분반 계획서는 HWP라 읽지 못했다.
- **교재 목차.**
  - Jones 6판 목차를 얻지 못했다. Norton 페이지가 없고, 5판의 장 사용만 확인했다.
  - Carlin–Soskice 2판은 부 단위까지만 확인했다(OUP 페이지 차단).
  - Blanchard 9판의 영문 장 제목은 한국어판으로만 확인했다.
  - CSV 21–22장이 금리 하한·양적완화·FTPL을 다루는지 확인하지 못했다.
  - 목차 수준에서는 Mankiw, Blanchard, 김경수·박대근, 이종화·신관호 안의 주조차익·Cagan·Poole·FTPL 절을 확인할 수 없었다.
- **한국 분석.**
  - 한국은행의 2022년 물가 공급·수요 %p 분해는 경제전망보고서의 상자 안에 있을 수 있다.
  - 한국의 재정 승수 추정(KDI, 한국은행).
  - 한국은행 HANK 논문은 없을 가능성이 크지만 단정하지 못한다.
  - 한국은행의 '1998년 물가안정목표제 도입'과 1998–99년 목표값.
  - 2026년 11월 금통위 날짜와 결과.
  - 2020년 전 국민 긴급재난지원금 총액(약 14.3조 원)과 지급일은 행정안전부 원문으로 확인하지 못했다.
- **서지가 확인되지 않은 것.**
  - Rey (2013)의 쪽수.
  - Krishnamurthy–Vissing-Jorgensen 논문 본문의 쪽수(215–265).
  - Hutchins Center 판 Bernanke–Blanchard의 WP 번호(86으로 추정).
  - Krugman (1998)의 문구.
  - Acemoglu–Restrepo (2018), Baqaee–Farhi (2019), Sargent–Wallace (1981), Diamond (1965), Kiyotaki–Moore (1997), Tobin (1969), Hayashi (1982)는 이번에 확인하지 않았다. 새 장에 쓰기 전에 확인한다.
- **Bernanke–Blanchard 모형의 공개 코드.** 한국에 적용하는 연습을 하려면 있는지 확인해야 한다.

---

## 2. 권 10 계산경제학: 2026년의 교재는 장마다 무엇을 담아야 하고, 지금 설계와 무엇이 다른가

### Takeaway

`docs/next-series.md` 4절은 장의 순서를 해 개념으로 정하라고 했다. 그 순서는 고정점과 축약 → 사영과 섭동 → 이질적 주체 → 딥러닝 → 강화학습 → 행위자 기반 모형이다. 지금 13장에는 이 여섯 단계 가운데 셋만 있다. 고정점과 축약(4–6장), 이질적 주체(7–8장, 일부), 행위자 기반 모형(9장)이다. **사영과 섭동(Dynare 포함), 딥러닝, 강화학습은 장이 없다.**

거의 모든 강의와 교재가 가르치는데 설계에 없는 수치 도구도 있다. 최적화, 함수 근사·보간, 수치 적분·자동 미분, 마르코프 연쇄의 기초다. 모형으로는 OLG·생애주기와, 총충격이 있는 이질적 경제(MIT 충격, 수열 공간 야코비)가 없다.

반대로 스카프의 알고리즘과 나선(4–5장), 은행 사이 청산의 계산(12장)은 확인한 어느 강의에도 없는 이 책만의 장이다.

새 장 다섯을 넣으면 18장(핵심 상한)이 되고, 순서를 해 개념에 맞출 수 있다. 다섯은 최적화, 사영과 섭동, 전이 경로와 총충격, 신경망, 강화학습이다. 셸링, LLM 행위자, 고유벡터 중심성, 재현 패키지는 기존 장의 절로 넣는다.

### Cited Findings

#### 2.0 강의와 교재가 가르치는 것과 그 순서

**QuantEcon** [확인]

- **First Course**는 학부 수준에 가장 가깝다. 다루는 것: 두꺼운 꼬리, 마르코프 연쇄, 몬테카를로, 선형계획, 최단 경로, 페론–프로베니우스, 산업연관, 연결망, 셸링의 분리 모형, OLG, 화폐·인플레이션·재정의 강의 7개. [First Course](https://intro.quantecon.org/intro.html)
- **Intermediate**는 묶음 단위로 이렇게 짜여 있다. [Intermediate](https://python.quantecon.org/intro.html)
  - 뉴턴법
  - 인공신경망 입문
  - 유한 마르코프 연쇄, 케스텐 과정과 기업 동학, 부의 분포 동학
  - 직업 탐색 I–IX(적합 VFI 포함)
  - **강화학습 묶음**(Q-학습으로 재고 관리, 직업 탐색 X)
  - 최적 저축(시간 반복, EGM)
  - 소득 변동 문제 I–V(낙관적 정책 반복, EGM)
  - 아이야가리, OLG 전이
  - 선형 합리적 기대 모형의 안정성, 마르코프 완전 균형
  - 최대우도
- **JAX**가 다루는 것: JAX 입문, 자동 미분, JAX 뉴턴법, GPU 가치함수 반복과 EGM, 아이야가리, 호펜하인 진입–퇴출, 신경망 회귀, **정책 경사 최적 저축(강화학습)**, 셸링 5강. [JAX](https://jax.quantecon.org/intro.html)
- **Sargent–Stachurski *Dynamic Programming* 1권(CUP 2025, DOI 10.1017/9781009540780).** 장 순서는 작용소와 고정점, 마르코프 동학, 최적 정지, 마르코프 결정 과정, 확률적 할인, (비선형) 가치평가, 재귀적 결정 과정, 추상 동적계획, 연속시간이다. 2권은 2027년 예정이다. [dp.quantecon.org](https://dp.quantecon.org/)

**대학원과 연구자 과정** [확인]

- **Fernández-Villaverde(Penn) 'Computational Methods for Economists'.** 1년 과정이고, 순서는 다음과 같다. 과정 번호는 페이지에 없다. 저장소 이름은 Econ714지만 README는 Econ 712라고 적는다. [강의 페이지](https://www.sas.upenn.edu/~jesusfv/teaching.html)
  1. 1–12강: HPC, 소프트웨어 공학, 병렬화
  2. 수치 미분과 적분
  3. 최적화
  4. 동적계획
  5. 계산 복잡도
  6. 비선형 방법
  7. **사영**
  8. **섭동 I–V**(가지치기 포함)
  9. **이질적 주체 I–IV**

  같은 페이지의 자매 과정이 다루는 것: 경제학자를 위한 기계학습(딥러닝 해법, 강화학습, LLM), 연속시간 방법(딥러닝과 강화학습, 이질적 주체).
- **Penn ECON 8210(2023 봄, Scheidegger) 강의계획서 제목 'Computational Economics'.** 주차별 순서는 다음과 같다. [확인] [PDF](https://economics.sas.upenn.edu/sites/default/files/penncourse/Econ%208210-001%20-%20Quantitative%20Macroeconomic%20Theory.pdf)
  1. VFI와 시간 반복, 보간, 자동 미분
  2. 희소 격자
  3. 기계학습 입문
  4. **Deep Equilibrium Nets, 딥러닝으로 푸는 크루셀–스미스**
  5. PDE와 연속시간
  6. 기후 통합평가 모형
  7. 가우스 과정
  8. C++, OpenMP, MPI, **JAX**
  9. 재현 과제
- **Scheidegger의 2026년 강의록 *Deep Learning for Solving and Estimating Dynamic Models in Economics and Finance*.** 12장으로, DEQN, OLG, 이질적 주체와 Young 방법, 물리 정보 신경망, 연속시간 HA, 가우스 과정, 구조 추정, 기후를 다룬다. 부록에 축약 사상과 벨먼 작용소, 재현 정보가 있다. [확인] [arXiv:2605.14493](https://arxiv.org/abs/2605.14493)
- **Scheidegger의 2026년 학교들** [확인]
  - Torino(8월): DeepHAM, 구조적 강화학습, 에이전트형 LLM. [GitHub](https://github.com/sischei/summer-school-AI-for-economics-and-finance-2026)
  - Padova(9월): 모든 방법을 답이 알려진 기준 문제로 검증한다. [GitHub](https://github.com/sischei/deep_learning_padova_0926)
  - Munich(2026-11-17): AI 코딩 에이전트로 신경망 성장 모형 풀이를 만들고, 매 단계를 닫힌 해와 대조한다. '손실은 낮아졌는데 정책은 틀린' 조용한 실패를 시연한다. [GitHub](https://github.com/sischei/agentic_programming_munich_1126)
- **Stanford.** 계산 과목은 **ECON 288**이다(Judd, 2002–03). 순서는 Judd (1998)의 장을 따른다. [확인] [강의계획서](https://web.stanford.edu/~judd/econ288/Econ288Aut02.pdf)
  1. 오차와 조건수
  2. 최적화
  3. 비선형 방정식(이분법, 뉴턴, 브로이든, 연속법과 호모토피, GE·내시 응용)
  4. 근사
  5. 구적과 몬테카를로
  6. ODE
  7. 수치 DP
  8. 섭동과 분기
  9. 완전 예견
  10. 합리적 기대
  - ECON 289는 검색 요약에서 게임이론 과목으로 나온다. [미확인]
- **MIT.**
  - 14.15는 'Networks'다. 고유벡터 중심성, 생산 연결망, 무작위 그래프, 확산을 다룬다. [확인] [OCW](https://ocw.mit.edu/courses/14-15-networks-spring-2022/pages/calendar/)
  - 14.384는 시계열 분석이다. 둘 다 계산경제학 과목이 아니다. MIT에 전용 과목이 없다는 판단은 카탈로그에 닿지 못해 [미확인]이다.
- **Chicago·BYU.**
  - OSM Lab Boot Camp 2018(Evans): QR·SVD, PageRank, HPC, 수치 미분·적분, 심플렉스, 준뉴턴, DP, OLG, DSGE, MLE·GMM·SMM, 이질적 주체, CGE. [확인] [GitHub](https://github.com/OpenSourceEcon/BootCamp2018)
  - Evans *Computational Methods for Economists using Python*: 단위 시험, Git, 신경망, 구조 추정. [확인] [교재](https://opensourceecon.github.io/CompMethods/)
- **NYU.** 검색 요약뿐이다. [미확인]
- **한국.** 서울대 대학원 212.761 계산경제학연구는 베이즈 기법과 MCMC를 강조하고, 교재는 Judd와 Miranda–Fackler다. 주차별 계획서는 공개되지 않았다. 학부 과목, KAIST·연세대·고려대 과목은 찾지 못했다. [확인] [서울대 대학원 요람 p.131](https://en.snu.ac.kr/webdata/uploads/eng/file/2020/02/Economics_grad.pdf)

**교재 목차**

- **Judd (1998).** 다섯 부로 되어 있다. [확인] [IDEAS](https://ideas.repec.org/b/mtp/titles/0262100711.html)
  - 수치해석, Rⁿ의 문제(선형, 최적화, 비선형, 근사, 적분, 몬테카를로)
  - 동태 문제(유한 차분, **사영**, 수치 DP)
  - **섭동**(13–15장)
  - 동태 균형
  - 장 제목은 [미확인]이다.
- **Miranda–Fackler (2002).** 근 찾기와 상보성, 최적화, 적분, 근사·배치법, 이산·연속 DP를 다룬다. 장 제목은 [미확인]이다. [확인] [CompEcon](https://pfackler.wordpress.ncsu.edu/compecon/)
- **Heer–Maußner 3판(Springer 2024).** [확인] [DOI](https://doi.org/10.1007/978-3-031-51681-8)
  - **섭동 2–4장, 가중 잔차(사영) 5장**, 시뮬레이션 기반 방법 6장, 이산 VFI 7장
  - **정상 분포 8장, 분포의 동학 9장, OLG 10–11장**
  - 도구 12–16장
- **Fehr–Kindermann (OUP 2018).** 11장 가운데 정태 일반균형, 생애주기, **OLG 셋**, DP 입문, 무한기 동태 거시, 확률적 OLG가 있다. [확인] [DOI](https://doi.org/10.1093/oso/9780198804390.001.0001)

#### 2.1 장별: 지금 설계와 2026년의 교재가 담아야 할 것

장 제목은 설계 파일을 따른다. (다) 조사의 대조표에서 둘 이상의 출처가 가르치는 주제를 각 장에 배치했다.

##### 1장. 기계 위의 수: 부동소수점과 조건수

- **지금 설계.** IEEE 754, 기계 엡실론, 상쇄, 조건수와 후방 오차, McCullough–Vinod, Longley(QR)를 다룬다.
- **비교.** Judd 2–3장, Miranda–Fackler 2장(반데르몽드 행렬의 나쁜 조건), Heer–Maußner 12장, Stanford ECON 288 1–2부와 같은 내용이다(2.0).
- **더할 것.** 연립방정식의 LU/QR와 반복법(가우스–자이델)을 한 절로 둔다. 11장(산업연관)의 LU 풀이가 여기에 기댄다.
- **판정.** 유지한다.

##### 2장. 근 찾기: 이분법과 뉴턴법

- **지금 설계.** 이분법, 뉴턴법의 2차 수렴, 칸토로비치, 브렌트, 브로이든, 세 재화 일반균형을 다룬다.
- **비교.** 출처 8곳이 같은 주제를 다룬다(Judd 5장, Miranda–Fackler 3장, HM 15장, QuantEcon Intermediate·JAX, Fehr–Kindermann 2장, OSM, Evans).
- **더할 것.** JAX의 자동 미분으로 야코비를 얻는 절. QuantEcon JAX의 'Newton's Method via JAX'가 있다. [확인] [JAX](https://jax.quantecon.org/intro.html)
- **판정.** 유지한다.

##### 3장. 균형 곡면 따라가기: 연속법

- **지금 설계.** 자연 매개변수 연속법, 의사 호길이, 호모토피, 지수 정리 점검, 인출 사태의 이력을 다룬다.
- **인용 확인.** Eaves and Schmedders (1999), "General equilibrium models and homotopy methods", *JEDC* 23(9–10): 1249–1279. [확인] [DOI](https://doi.org/10.1016/S0165-1889(98)00073-6)
  - 이 논문은 호모토피 경로 추적의 입문서다. **'모든 균형을 찾는다'는 서술의 출처로 맞는지는 확인해야 한다.** 그 주제는 보통 뒤의 전체 해 호모토피 연구(Kubler and Schmedders 등)로 인용된다. [미확인]
- **판정.** 유지한다. 인용 범위를 점검한다.

##### 4장. 고정점의 계산: 스카프의 알고리즘

- **지금 설계.** 단체 알고리즘, 렘케–하우슨, PPAD, CGE, Kehoe 2005(NAFTA)를 다룬다.
- **인용 확인** [확인].
  - Scarf (1967), *SIAM J. Applied Math.* 15(5): 1328–1343. [DOI](https://doi.org/10.1137/0115116)
  - Lemke and Howson (1964), *J. SIAM* 12(2): 413–423. [DOI](https://doi.org/10.1137/0112033)
  - Daskalakis, Goldberg and Papadimitriou (2009), *SIAM J. Computing* 39(1): 195–259. [DOI](https://doi.org/10.1137/070699652)
  - Kehoe (2005), in *Frontiers in Applied General Equilibrium Modeling*, CUP: 341–377. [DOI](https://doi.org/10.1017/CBO9780511614330.014)
  - Shoven–Whalley (1984, *JEL*)의 서지는 [미확인]이다.
- **더할 것.** 렘케–하우슨의 보완 피벗 앞에 선형계획과 심플렉스, 쌍대성을 둔다. QuantEcon First Course·Intermediate와 OSM이 가르친다(2.0). 신설 3장(최적화)이 이를 맡으면 이 장은 그것을 받는다.
- **판정.** 유지한다(이 책만의 장).

##### 5장. 상미분방정식과 스카프의 나선

- **지금 설계.** 오일러법과 RK4, 왈라스 법칙에서 오일러법이 |p|²를 늘린다는 것, 보존량 점검, Anderson 외 2004 실험을 다룬다.
- **인용 확인.** Scarf (1960), "Some Examples of Global Instability of the Competitive Equilibrium", *IER* 1(3): 157–. [확인] [DOI](https://doi.org/10.2307/2556215) 끝쪽 172는 [미확인]이다.
- **판정.** 유지한다(이 책만의 장).

##### 6장. 가치함수 반복

- **지금 설계.** 바나흐의 멈춤 규칙, 하워드 정책 반복, 오목성을 지키는 보간, 브록–미르만 닫힌 해, 오일러 잔차, 타우첸, 차원의 저주, Aruoba–Fernández-Villaverde–Rubio-Ramírez 2006을 다룬다.
- **더할 것.**
  - **최적 정지(맥콜 직업 탐색)를 첫 예로 둔다.** 축약 사상이 가장 깨끗하게 보이는 예다. DP 1권 4장, QuantEcon 직업 탐색 I–IX가 쓴다. 권 15(노동경제학)가 같은 모형을 한국 실업급여로 돌리므로 이어진다.
  - **유한 마르코프 연쇄의 기초**(정상 분포, 에르고딕성). 설계는 타우첸과 루웬호르스트를 쓰지만 연쇄의 이론을 세우지 않는다. QuantEcon First Course·Intermediate, Stachurski EDTC 4–5장, DP 1권 3장이 다룬다.
  - **연속 상태의 보간을 쓰는 '적합 VFI'와 낙관적 정책 반복**(QuantEcon Intermediate).
  - 위 항목의 출처는 2.0의 링크다.
  - **GPU에서 도는 VFI**(QuantEcon JAX)를 계산 시간 비교의 절로 둔다.
- **인용 확인** [확인].
  - Tauchen (1986), *Economics Letters* 20(2): 177–181. [DOI](https://doi.org/10.1016/0165-1765(86)90168-0)
  - Aruoba, Fernández-Villaverde and Rubio-Ramírez (2006), *JEDC* 30(12): 2477–2508. [DOI](https://doi.org/10.1016/j.jedc.2005.07.008)
  - Judd (1992), *JET* 58(2): 410–452. [DOI](https://doi.org/10.1016/0022-0531(92)90061-L)
- **한국 자료.** 설계의 보정(α, δ, β)에 쓰는 노동소득 몫은 ECOS 200Y101의 '피용자보수비율'(7010200)이다. [확인] [ECOS 200Y101](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/200Y101)
- **판정.** 보강한다.

##### 7장. 몬테카를로: 서로 다른 기업

- **지금 설계.** 의사난수와 씨앗, 역변환 파레토, σ/√S, 분산 감소, 그림 2.3의 72%와 9.5배 재계산, 입자 가설의 N^{−(1−1/ζ)}, Axtell 2001을 다룬다.
- **더할 것.** 케스텐 과정으로 기업 동학을 만든다(QuantEcon Intermediate·JAX). 지브라 법칙과 반사 장벽의 대안이 하나 더 생긴다. [확인] [Intermediate](https://python.quantecon.org/intro.html)
- **판정.** 유지한다.

##### 8장. 서로 다른 가계: 분포의 균형

- **지금 설계.** 허깃·아이야가리, 타우첸·루웬호르스트(Kopecky–Suen), VFI·EGM(Carroll 2006), 정상 분포, 이분법으로 찾는 r, 한계소비성향, 크루셀–스미스 소개, 2부 그림 2.4와의 대조를 다룬다.
- **더할 것.**
  - **Young (2010)의 히스토그램(비확률적 시뮬레이션).** 몬테카를로 잡음 없이 분포를 밀어 보내므로 13장(재현)의 주제와 맞는다. *JEDC* 34(1): 36–41. [확인] [DOI](https://doi.org/10.1016/j.jedc.2008.11.010)
  - 크루셀–스미스와 총충격은 신설 '전이 경로' 장으로 옮긴다.
- **인용 확인** [확인].
  - Aiyagari (1994), *QJE* 109(3): 659–684. [DOI](https://doi.org/10.2307/2118417)
  - Huggett (1993), *JEDC* 17(5–6): 953–969. [DOI](https://doi.org/10.1016/0165-1889(93)90024-M)
  - Carroll (2006), *Economics Letters* 91(3): 312–320. [DOI](https://doi.org/10.1016/j.econlet.2005.09.013)
  - Kopecky and Suen (2010), *RED* 13(3): 701–714. [DOI](https://doi.org/10.1016/j.red.2010.02.002)
  - Rouwenhorst (1995), in Cooley (ed.), *Frontiers of Business Cycle Research*: 294–330. [DOI](https://doi.org/10.1515/9780691218052-014)
- **한국 자료.**
  - 가계금융복지조사 '소득분위별 자산, 부채, 순자산 점유율'은 KOSIS DT_1HDAAD02다(2025년 판이 최신이고 2026년 판은 12월 예정). [확인] [KOSIS](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1HDAAD02)
  - 모형의 한계소비성향과 맞댈 한국 문턱: 송상윤(2018), 유동자산이 소득의 약 2개월치 미만이거나 레버리지 0.6 이상. [확인] [한국은행](https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10046291&menuNo=200431)
- **판정.** 나눈다. 정상 상태는 이 장에 남기고, 총충격은 새 장으로 옮긴다.

##### 9장. 행위자 기반 모형: 제로 지능 이중경매

- **지금 설계.** 네 부분의 명세, Gode–Sunder 1993, 배분 효율의 분포, Smith 1962, Cliff–Bruten 1997, Arrow 1959 긴장을 다룬다.
- **더할 것.**
  - **셸링의 분리 모형.** 가장 많이 가르치는 행위자 기반 모형이다. QuantEcon First Course와 JAX 5강이 다룬다. [확인] [JAX](https://jax.quantecon.org/intro.html) 원 논문 Schelling (1971)의 서지는 [미확인]이다.
  - **LLM을 시뮬레이션의 행위자로 쓰는 절**(검증의 단서와 함께).
    - Horton, Filippas and Manning, "Large Language Models as Simulated Economic Agents: What Can We Learn from Homo Silicus?", NBER WP 31122(2023, **2026년 2월 개정, 저자 셋**, 학술지판 없음). [확인] [NBER](https://www.nber.org/papers/w31122)
    - Manning, Zhu and Horton (2024), "Automated Social Science", NBER WP 32381. LLM 행위자 시뮬레이션이 효과의 부호는 맞히지만 크기는 맞히지 못한다. [확인] [NBER](https://www.nber.org/papers/w32381)
    - Li 외, "EconAgent", ACL 2024. LLM 가계를 거시 ABM 안에 둔다. [확인] [arXiv](https://arxiv.org/abs/2310.10436)
    - Korinek (2023), "Generative AI for Economic Research", *JEL* 61(4): 1281–1317. [확인] [DOI](https://doi.org/10.1257/jel.20231736)
    - 2025–26년 학술지에 실린 LLM 거시 시뮬레이션 논문은 찾지 못했다(Gaps).
  - **ABM의 예측 성능 증거.** Poledna, Miess, Hommes and Rabitsch (2023), *EER* 151: 104306. 오스트리아 ABM의 표본 밖 예측이 VAR·DSGE와 겨룰 만했다. [확인] [DOI](https://doi.org/10.1016/j.euroecorev.2022.104306)
- **인용 확인** [확인].
  - Gode and Sunder (1993), *JPE* 101(1): 119–137. [DOI](https://doi.org/10.1086/261868)
  - Axtell and Farmer (2025), *JEL* 63(1): 197–287. [DOI](https://doi.org/10.1257/jel.20221319)
  - Epstein and Axtell (1996), *Growing Artificial Societies*. [DOI](https://doi.org/10.7551/mitpress/3374.001.0001)
- **판정.** 보강한다(셸링, LLM 행위자).

##### 10장. 연결망의 계산: 작은 세상과 사슬

- **지금 설계.** 인접 목록, BFS, 군집 계수, 와츠–스트로가츠, 다리(Tarjan), 문턱·감염 확산, Bearman 외, Banerjee 외를 다룬다.
- **더할 것.**
  - **고유벡터 중심성과 페론–프로베니우스(PageRank).** QuantEcon First Course, MIT 14.15, OSM이 다룬다. 경제수학 II 15장과 18장(도마 가중치)으로 이어진다. [확인] [OCW 14.15](https://ocw.mit.edu/courses/14-15-networks-spring-2022/pages/calendar/)
  - **최단 경로를 동적계획으로 푼다.** QuantEcon First Course·JAX가 다루고, 6장과 이어진다.
- **판정.** 보강한다.

##### 11장. 산업연관의 계산: 한국은행 표에서 승수까지

- **지금 설계.** 투입계수, LU 풀이, 노이만 급수의 오차 상한, 회차 분해, 공표 생산유발계수와의 대조, 집계 편의, 가격 모형, Carvalho 외 2021을 다룬다.
- **비교.** QuantEcon First Course에 'Input–Output Models' 강의가 있다. [확인] [First Course](https://intro.quantecon.org/intro.html)
- **판정.** 유지한다.

##### 12장. 은행 사이의 전염: 청산의 계산

- **지금 설계.** 회차 알고리즘, Eisenberg–Noe 가상 파산 알고리즘, 타르스키, Acemoglu–Ozdaglar–Tahbaz-Salehi 2015, 최대 엔트로피 행렬의 편의를 다룬다.
- **인용 확인.** Eisenberg and Noe (2001), *Management Science* 47(2): 236–249. [확인] [DOI](https://doi.org/10.1287/mnsc.47.2.236.9835)
- **비교.** 확인한 어느 강의에도 없다. 이 책만의 장이다.
- **판정.** 유지한다.

##### 13장. 검증과 재현: 시뮬레이션은 언제 논증이 되는가

- **지금 설계.** 검증·타당성 확인·재현·반복의 구분, 도킹, ODD, Herndon–Ash–Pollin을 다룬다.
- **더할 것.**
  - **미국경제학회 자료·코드 공개 정책.** 현행판은 2026년 2월이다. README(PDF), 신뢰할 저장소 기탁, 채택 전 Data Editor의 재현 점검을 요구한다. [확인] [AEA](https://www.aeaweb.org/journals/data/data-code-policy)
  - **재현 패키지 README 서식 v1.1**(Vilhuber 외 2022, Zenodo DOI 10.5281/zenodo.7293838). 자료 이용 진술, 계산 요구 사항(소프트웨어 판, 하드웨어, 실행 시간), 실행 지시, 프로그램과 산출물의 대응표로 되어 있다. 이 장의 연습 '계산 보고서'의 서식으로 쓴다. [확인] [서식](https://social-science-data-editors.github.io/template_README/)
  - Vilhuber (2020), "Reproducibility and Replicability in Economics", *HDSR* 2(4). [확인] [DOI](https://doi.org/10.1162/99608f92.4f6b9e67)
  - Chang and Li (2022), "Is Economics Research Replicable? Sixty Published Papers From Thirteen Journals Say 'Often Not'", *CFR* 11(1): 185–206. [확인] [DOI](https://doi.org/10.1561/104.00000053)
  - **계산 환경과 성능의 절.**
    - Aldrich, Fernández-Villaverde, Gallant and Rubio-Ramírez (2011), *JEDC* 35(3): 386–393(GPU). [확인] [DOI](https://doi.org/10.1016/j.jedc.2010.10.001)
    - Aruoba and Fernández-Villaverde (2015), *JEDC* 58: 265–273(언어 비교). [확인] [DOI](https://doi.org/10.1016/j.jedc.2015.05.009)
    - JAX의 인용 형식(Bradbury 외 2018, 쓴 판을 적는다). [확인] [JAX](https://github.com/jax-ml/jax)
  - **'손실은 낮아졌는데 정책은 틀린' 조용한 실패**(Scheidegger, Munich 2026). 신경망 장의 검증과 이어진다. [확인] [GitHub](https://github.com/sischei/agentic_programming_munich_1126)
  - **자료의 판.** 한국 자료는 기준 시점이 바뀌며 통계 코드가 바뀐다. CPI는 2026-12-18에 2025=100으로 개편되고, KB 지수는 2026.01=100이며, 부동산원 지수는 개편마다 새 코드(901Y093 → 901Y113 → 901Y144 → 901Y149)를 받는다. 코드는 표 이름으로 코드를 찾아야 재현된다. [확인] [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=445795), [ECOS 901Y149](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/901Y149)
- **인용 확인** [확인].
  - Herndon, Ash and Pollin (2014), *CJE* 38(2): 257–279. [DOI](https://doi.org/10.1093/cje/bet075)
  - ODD: Grimm 외 (2006) *Ecological Modelling* 198(1–2): 115–126 [DOI](https://doi.org/10.1016/j.ecolmodel.2006.04.023)
  - ODD: Grimm 외 (2020) *JASSS* 23(2): 7 [DOI](https://doi.org/10.18564/jasss.4259)
- **판정.** 보강한다.

#### 2.2 설계에 없는 장의 내용과 근거

- **최적화(뉴턴, 준뉴턴·BFGS, 넬더–미드, KKT, 선형계획).** 출처 7곳이 다룬다: Judd 4장, Miranda–Fackler 4장, HM 15장, Fernández-Villaverde 14강, Penn 8210 2주, OSM, Evans(2.0). 계량경제학(권 9)의 최대우도와 15장(SMM)도 수치 최적화에 기댄다.
- **사영과 섭동(Dynare 포함).**
  - 다루는 곳: Judd 11장과 13–15장, HM 2–5장, Fernández-Villaverde 18–24강, Stanford ECON 288 IX(2.0).
  - 학부판의 최소 경로는 다음과 같다.
    1. 체비쇼프 다항식 배치법으로 성장 모형을 풀고 오일러 오차로 확인한다(Judd 1992; Aruoba 외 2006).
    2. 가우스–에르미트 구적으로 기댓값을 계산한다.
    3. 로그 선형화와 블랜차드–칸 조건(권 8 14–15장의 결정성과 같은 조건)을 다룬다.
    4. 2차 섭동을 다룬다. Schmitt-Grohé and Uribe (2004), *JEDC* 28(4): 755–775. [확인] [DOI](https://doi.org/10.1016/S0165-1889(03)00043-5)
    5. Dynare를 한 번 돌린다.
  - **Dynare 최신 매뉴얼.** Adjemian, Juillard, Karamé, Mutschler, Pfeifer, Ratto, Rion and Villemot (2026), "Dynare: Reference Manual, Version 7", Dynare Working Papers 87(7.2판, 2026-09-11). 예전 인용(WP 1)은 4판 매뉴얼이다. [확인] [WP 87](https://www.dynare.org/wp-repo/dynarewp087.pdf), [WP 1](https://www.dynare.org/wp-repo/dynarewp001.pdf)
  - 개관: Fernández-Villaverde, Rubio-Ramírez and Schorfheide (2016), *Handbook of Macroeconomics* vol. 2: 527–724. [확인] [DOI](https://doi.org/10.1016/bs.hesmac.2016.03.006)
  - 관련 장에 쓰일 도구, 곧 함수 근사(체비쇼프, 스플라인)와 수치 적분은 출처 5–8곳이 가르친다. Judd 6–7장, MF 5–6장, HM 13–14장, Penn 8210, Fernández-Villaverde 13강이다. 이 장 안에 두면 따로 장을 세우지 않아도 된다.
- **전이 경로와 총충격이 있는 이질적 경제.**
  - Krusell and Smith (1998), *JPE* 106(5): 867–896. [확인] [DOI](https://doi.org/10.1086/250034)
  - Reiter (2009), *JEDC* 33(3): 649–665. [확인] [DOI](https://doi.org/10.1016/j.jedc.2008.08.010)
  - Boppart, Krusell and Mitman (2018), *JEDC* 89: 68–92. 한 번의 예상하지 못한 충격(MIT 충격) 뒤의 완전 예견 전이가 1차 해의 충격반응이 된다. [확인] [DOI](https://doi.org/10.1016/j.jedc.2018.01.002)
  - **Auclert, Bardóczy, Rognlie and Straub (2021), "Using the Sequence-Space Jacobian to Solve and Estimate Heterogeneous-Agent Models", *Econometrica* 89(5): 2375–2408.** 모형을 블록의 그래프로 쓰고, 입력 수열에 대한 블록별 야코비('가짜 뉴스' 알고리즘)로 선형화한 HA 일반균형을 몇 초에 푼다. [확인] [DOI](https://doi.org/10.3982/ECTA17434)
  - **Dynare 7이 수열 공간 야코비로 HA 모형을 1차까지 푼다.** Rion (2026), "Rich Heterogeneity in Dynare 7", Dynare WP 88. [확인] [Dynare WP 88](https://www.dynare.org/wp-repo/dynarewp088.pdf)
  - Achdou, Han, Lasry, Lions and Moll (2022), *REStud* 89(1): 45–86(연속시간 HA). 선택 절로 둔다. [확인] [DOI](https://doi.org/10.1093/restud/rdab002)
  - **OLG·생애주기.** 이 모형으로 한 장의 대부분을 채우는 교재가 있다. Fehr–Kindermann은 11장 가운데 5장, Heer–Maußner는 2장이다. QuantEcon(OLG 전이)과 OSM에도 있다(2.0). 한국 인구추계를 넣은 OLG 전이가 이 장의 한국 응용이 된다.
- **신경망으로 푸는 동태 모형.**
  - Maliar, Maliar and Winant (2021), "Deep learning for solving dynamic economic models", *JME* 122: 76–101. [확인] [DOI](https://doi.org/10.1016/j.jmoneco.2021.07.004)
  - Azinovic, Gaegauf and Scheidegger (2022), "Deep Equilibrium Nets", *IER* 63(4): 1471–1525. [확인] [DOI](https://doi.org/10.1111/iere.12575)
  - Han, Yang and E, "DeepHAM", **학술지판이 나왔다: *Quantitative Economics* 17(2): 297–341(2026).** [확인] [DOI](https://doi.org/10.3982/QE2190)
  - Ebrahimi Kahou, Fernández-Villaverde, Perla and Sood (2021), NBER WP 28981. 첫 저자의 성은 'Ebrahimi Kahou'이고 학술지판은 없다. [확인] [DOI](https://doi.org/10.3386/w28981)
  - 학부용 경로: 신경망 회귀(QuantEcon JAX) → 자동 미분 → 답이 알려진 브록–미르만에서 잔차 손실로 DEQN을 학습 → 오일러 오차와 닫힌 해로 검증한다. 마지막 단계는 Padova와 Munich 2026의 방식이다(2.0).
  - next-series 4절의 '수렴과 안정성의 단서 없이 딥러닝을 소개하지 않는다'는 이 검증 단계로 지킨다.
- **강화학습.**
  - Sutton and Barto (2018), *Reinforcement Learning: An Introduction*, 2nd ed., MIT Press(전문 무료). [확인] [책](http://incompleteideas.net/book/the-book-2nd.html)
  - **Calvano, Calzolari, Denicolò and Pastorello (2020), "Artificial Intelligence, Algorithmic Pricing, and Collusion", *AER* 110(10): 3267–3297.** Q-학습 가격 결정자들이 소통 없이 처벌 전략으로 경쟁가 위의 가격을 배운다. 게임이론(권 7)과 산업조직론(권 16)으로 이어진다. [확인] [DOI](https://doi.org/10.1257/aer.20190623)
  - Charpentier, Élie and Remlinger (2023), *Computational Economics* 62(1): 425–462(개관). [확인] [DOI](https://doi.org/10.1007/s10614-021-10119-4)
  - 거시의 전선 [확인]:
    - Yang, Wang, Schaab and Moll (2025), "Structural Reinforcement Learning for Heterogeneous Agent Macroeconomics", arXiv:2512.18892. [arXiv](https://arxiv.org/abs/2512.18892)
    - Hill, Bardoscia and Turrell (2021), arXiv:2103.16977. [arXiv](https://arxiv.org/abs/2103.16977)
    - Chen, Joseph, Kumhof, Pan and Zhou (2021/2023), arXiv:2104.09368. [arXiv](https://arxiv.org/abs/2104.09368)
  - 학부용 재료: QuantEcon Intermediate의 Q-학습 직업 탐색(6장의 맥콜 모형을 시행착오로 다시 푼다), QuantEcon JAX의 정책 경사 최적 저축. [확인] [Intermediate](https://python.quantecon.org/intro.html), [JAX](https://jax.quantecon.org/intro.html)
- **GPU·JAX·병렬 계산.** Fernández-Villaverde 1–12강, Penn 8210 10–13주, QuantEcon JAX, OSM이 다룬다(2.0). 장으로 세우기보다 2장(자동 미분), 6장(GPU VFI), 13장(계산 환경)에 나누어 넣는다.
- **추정(MLE, GMM, SMM, MCMC).** QuantEcon, Evans, OSM, Fernández-Villaverde 추정 과정, 서울대 212.761이 다룬다. 설계는 SMM을 계량경제학 15장에 남겼다. 이 분업은 유지하되, 사영·섭동 장의 '보정' 절에서 계량경제학 15장을 가리킨다.

#### 2.3 한국 자료와 한국은행 모형(계산경제학의 응용)

- **한국은행의 공개 모형 문서** [확인].
  - **BOK-LOOK**: 한국 개방경제와 통화정책 분석을 위한 준구조 모형. FRB/US를 본떴고, 완전 베이즈 추정을 하며, 가계부채와 주택가격을 명시한다. 경제연구 제2025-3호(정승렬·강석일·윤진운·조형배·이동재, 2025-02-03). [한국은행](https://www.bok.or.kr/portal/bbs/P0002456/view.do?nttId=10089589&menuNo=200431)
  - **BOK-GPM**: 다국가 글로벌 전망 모형 재구축. 이슈노트 제2025-7호(2025-04-01). [한국은행](https://www.bok.or.kr/portal/bbs/P0002353/view.do?nttId=10090654&menuNo=200433)
  - 거시금융연계 DSGE: 경제연구 제2013-30호(배병호). [한국은행](https://www.bok.or.kr/portal/bbs/P0002455/view.do?nttId=196015&menuNo=200431)
  - TANK: 제2019-9호. [한국은행](https://www.bok.or.kr/portal/bbs/P0002455/view.do?nttId=10050130&menuNo=200431)
  - 녹색 전환 DSGE: 제2026-10호, 제목만 확인했다.
  - **찾지 못한 것:** 과제 설명에 나온 BOKDPM, 최초의 'BOK-DSGE' 모형 문서, BOK20의 공개 문서는 2008년 이후 경제연구·경제분석·이슈노트 목록에 없었다. 어느 모형이 공식 경제전망을 내는지 밝힌 쪽도 없다. [미확인]
- **응용 연습의 재료** [확인].
  - **사영·섭동 장.** 작은 개방경제 NK 모형의 금리 충격반응을 계산해 KDI의 SVAR 결과(금리 1%p 인하가 약 3분기 뒤 물가를 최대 0.2%p 올린다)와 맞댄다. BOK-LOOK 문서의 모형 구조를 '고정한 값'의 목록으로 읽는다. [KDI](https://www.kdi.re.kr/research/analysisView?art_no=3626)
  - **전이 경로 장.** 2022년 기준 장래인구추계(KOSIS DT_1BPA001·DT_1BPA003)를 OLG에 넣어 금리와 임금의 경로를 계산하고, 한국은행 2025-05 연구의 '1991년 인구구조라면 2024년 균형 실질금리가 약 1.4%p 높았다'와 맞댄다. 또 추계의 TFR 가정이 실제(2024년 0.75, 2025년 0.80)로 반증된 것을 민감도 분석으로 다룬다. [KOSIS](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1BPA003), [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10091747&menuNo=201140)
  - **같은 장의 HANK 절.** 변동금리 비중 65.1%와 재분배 경로 23%(한국은행 2024-02)를 모형의 보정 목표로 쓴다. [한국은행](https://www.bok.or.kr/portal/bbs/B0000368/view.do?nttId=10082637&menuNo=201140)
  - **ECOS API.** 공개 sample 키는 한 번에 10행까지만 준다. 교재 코드는 개인 키(https://ecos.bok.or.kr/api/)를 전제로 하고, URL 형식은 3절 표의 머리에 적는다. [ECOS API](https://ecos.bok.or.kr/api/)

### Inferences

#### 빠진 주제 (권 10)

1. **사영과 섭동, 그리고 Dynare.** 프로젝트 지침의 둘째 단계이고, 대학원 출처 전부가 가르친다. 권 8의 블랜차드–칸 결정성(14–15장)을 계산으로 확인하는 곳이기도 하다.
2. **총충격이 있는 이질적 경제(MIT 충격, 수열 공간 야코비, 크루셀–스미스)와 OLG 전이.** 권 8 17장(HANK)의 계산이 여기서 처음 완결된다. 2026년에는 Dynare 7이 수열 공간 야코비를 품었으므로 학부에서 다룰 수 있는 도구가 되었다.
3. **신경망 해법.** 지침의 넷째 단계. 답이 알려진 문제로 검증하는 2026년의 교수 방식이 이 책의 13장 정신과 같다.
4. **강화학습.** 지침의 다섯째 단계. 맥콜 모형을 Q-학습으로 다시 풀고, 알고리즘 담합(Calvano 외)을 다룬다.
5. **최적화와 선형계획.** 거의 모든 출처가 가르치고, 4장(렘케–하우슨)과 권 9(최대우도)가 기댄다.
6. **수치 도구**(보간, 구적, 자동 미분, 마르코프 연쇄). 새 장 없이 2, 6, 사영·섭동 장에 나누어 넣는다.
7. **셸링, LLM 행위자, 고유벡터 중심성, 최단 경로, 재현 패키지 서식, GPU.** 기존 장의 절로 넣는다.
8. **추정.** 권 9 15장과의 분업을 유지한다.

#### 고칠 장 (권 10 목차 제안: 13장 → 18장)

해 개념의 순서는 고정점과 축약 → 사영과 섭동 → 이질적 주체 → 딥러닝 → 강화학습 → 행위자 기반 모형이다. 그 앞에 수치의 기초를, 뒤에 연결망과 검증을 둔다.

1. 기계 위의 수: 부동소수점과 조건수 — 지금의 1장. LU/QR 절을 더한다.
2. 근 찾기: 이분법과 뉴턴법 — 지금의 2장. 자동 미분 야코비 절을 더한다.
3. **최적화와 선형계획 — 신설.** 뉴턴·준뉴턴·넬더–미드, KKT, 심플렉스와 쌍대성을 다룬다. 질문의 예: "제약이 있는 가계의 문제를 기계는 어떻게 풀고, 언제 지역 최적에 갇히는가?"
4. 균형 곡면 따라가기: 연속법 — 지금의 3장. 인용 범위를 점검한다.
5. 고정점의 계산: 스카프의 알고리즘 — 지금의 4장. 3장의 피벗에서 출발한다.
6. 상미분방정식과 스카프의 나선 — 지금의 5장.
7. 가치함수 반복 — 지금의 6장. 최적 정지, 마르코프 연쇄, 적합 VFI, GPU를 더한다.
8. **사영과 섭동: 오일러 방정식을 푸는 두 길 — 신설.** 체비쇼프 배치, 구적, 시간 반복·EGM, 선형화와 블랜차드–칸, 2차 섭동, Dynare 7, 정확도 비교를 다룬다.
9. 몬테카를로: 서로 다른 기업 — 지금의 7장. 케스텐 과정을 더한다.
10. 서로 다른 가계: 분포의 균형 — 지금의 8장. 정상 상태만 남기고 Young 히스토그램을 더한다.
11. **전이 경로: 고령화와 총충격 — 신설**(지금 8장에서 나눈다). 완전 예견 전이, 한국 인구추계로 OLG 전이, MIT 충격, 수열 공간 야코비, 크루셀–스미스를 다룬다.
12. **신경망으로 푸는 동태 모형 — 신설.** 자동 미분, 확률적 경사, DEQN, 답이 알려진 문제로 검증한다. '조용한 실패'를 다룬다.
13. **강화학습: 시행착오로 배우는 주체 — 신설.** Q-학습 직업 탐색, 정책 경사 저축, 알고리즘 담합을 다룬다. 함수 근사와 결합하면 수렴이 깨지는 곳도 적는다.
14. 행위자 기반 모형: 제로 지능 이중경매 — 지금의 9장. 셸링과 LLM 행위자 절을 더한다.
15. 연결망의 계산: 작은 세상과 사슬 — 지금의 10장. 고유벡터 중심성과 최단 경로를 더한다.
16. 산업연관의 계산: 한국은행 표에서 승수까지 — 지금의 11장.
17. 은행 사이의 전염: 청산의 계산 — 지금의 12장.
18. 검증과 재현: 시뮬레이션은 언제 논증이 되는가 — 지금의 13장. AEA 정책, README 서식, 계산 환경, 자료의 판을 더한다.

- **이유.**
  - next-series 4절이 정한 해 개념의 순서를 처음으로 다 채운다.
  - 새 다섯 장은 각각 둘 이상의 강의나 교재가 장 단위로 가르친다(2.2).
  - 18장은 공통 규약의 핵심 상한 안이다.
- **줄이는 안(17장).** 3장(최적화)을 2장에 합쳐 '근 찾기와 최적화'로 쓴다. Judd와 Miranda–Fackler는 둘을 따로 두지만, 원칙 1(장 하나는 모형 하나)에서 두 장 모두 같은 경제(세 재화 일반균형과 그 가계)를 쓰면 하나로 묶을 수 있다.
- **선행 작업의 점검.** 새 8장과 11장은 권 8의 14–15장(결정성)과 17장(HANK)에 기댄다. 작업 6이 작업 4를 기다리는 지금의 지도(공통 규약 4.1)와 맞는다. 13장(강화학습)의 담합 예는 권 7(게임이론)을 쓰며, 작업 2에서 이미 읽었다.

### Gaps

- **강의.** MIT 카탈로그(전용 과목이 없다는 판단), NYU 과목, Chicago 경제학과 과목, Stanford ECON 289의 제목, Fernández-Villaverde 과정의 번호, ZICE 프로그램은 확인하지 못했다. KAIST·연세대·고려대에서 공개된 계산경제학 과목도 찾지 못했다.
- **교재.** Judd와 Miranda–Fackler의 정확한 장 제목은 기억에 기댄다.
- **논문.**
  - 2025–26년 학술지에 실린 LLM 행위자 거시 시뮬레이션 논문(EconAgent 밖).
  - Brand, Israeli and Ngwe의 원래 제목과 HBS WP 번호. SSRN의 지금 제목은 "Using LLMs for Market Research"다.
  - Shoven–Whalley (1984)의 서지.
  - Eaves–Schmedders (1999)가 '모든 균형'의 출처로 맞는지.
- **이용허락.** Dynare(GPL로 알고 있음)와 JAX(Apache 2.0으로 알고 있음)의 이용허락은 이번에 확인하지 않았다. [미확인]
- **한국은행 모형.** BOKDPM, 최초의 BOK-DSGE, BOK20의 문서는 찾지 못했다. 조사통계월보나 내부 매뉴얼에만 있을 수 있다.
- **한국어 교재.** 계산경제학 한국어 교재는 여전히 없다(next-series 4절과 같은 판단). 이번에 새로 찾은 것도 없다.

---

## 3. 두 권이 쓰는 한국 자료: 통계 코드, 사건의 수치, 모형 문서

### Takeaway

ECOS 코드는 ECOS Open API를 실제로 호출해 확인했다. 국민계정은 2020년 기준년이다. 설계가 쓰는 자료 가운데 이름이나 위치가 바뀐 것이 셋 있다.
- '노동소득분배율'이 '피용자보수비율'이 되었다.
- 실질실효환율은 ECOS에 없다(BIS를 쓴다).
- CPI가 2026-12-18에 2025=100으로 개편된다.

통계청은 '국가데이터처'(mods.go.kr)로 이름이 바뀌었다. 한국은행은 2026년 7월과 8월에 기준금리를 올려 지금 3.00%다. 이 사실은 두 권의 '시기' 문장과 연습의 표본을 바꾼다.

### Cited Findings

**ECOS 통계표 코드** [확인]

- URL 형식은 `https://ecos.bok.or.kr/api/StatisticSearch/{키}/json/kr/1/10/{코드}/{주기}/{시작}/{끝}/{항목}`이다. 공개 sample 키는 10행까지만 준다. [ECOS API](https://ecos.bok.or.kr/api/)
- 출처는 모두 ECOS API 응답(2026-11-19)이다.

| 개념 | 코드 | 핵심 항목 코드 |
|---|---|---|
| GDP 지출(실질, 계절조정, 분기, 2020년 기준) | 200Y108 | 10601 GDP; 1010110 민간소비; 1020110 총고정자본형성; 1020112 설비투자 |
| 주요지표(분기) | 200Y102 | 10111 실질 GDP 전기비; 40101 총저축률; 40102 국내총투자율 |
| 주요지표(연간) | 200Y101 | 20101 실질성장률; 7010200 피용자보수비율; 8010400 가계순저축률 |
| GDP 디플레이터(지출) | 200Y112 | 10601 |
| 소비자물가 | 901Y009 | 0 총지수(2020=100, 2026-12-18 개편 예정) |
| 근원물가 | 901Y010 | QB 농산물및석유류제외; DB 식료품 및 에너지제외 |
| 수입물가 | 401Y015 | 총지수 *AA × W 원화기준 / C 계약통화기준 / D 달러기준 |
| 기준금리 | 722Y001 | 0101000(2008년 3월 이전은 콜금리 목표) |
| 콜금리·국고채(일) | 817Y002 | 010101000 콜(1일); 010200000 국고채 3년 |
| 콜금리·국고채(월) | 721Y001 | 1010000 무담보콜(1일); 5020000 국고채 3년; 5050000 10년 |
| 원/달러 | 731Y001(일, 매매기준율) / 731Y003(시가·고가·저가·종가) / 731Y004(월평균·말일) | 0000001; 0000003 종가 |
| 본원통화(신지표) | 102Y004(평잔, SA) / 102Y002(평잔, 원계열) | ABA1 |
| M2 | 161Y005·161Y006(평잔) / 161Y007·161Y008(말잔) | 2003년 10월부터; 그 앞은 101Y001–101Y004 |
| 가계신용(분기) | 151Y001 | 1000000 가계신용; 1100000 가계대출 |
| 예금취급기관 가계대출(월) | 151Y002 | 1111000 예금은행 |
| 주택매매가격 | 901Y062(KB, 2026.01=100) / 901Y149(한국부동산원, 기준 2026.06) | P63A 총지수; P63ACA 서울 아파트 |
| 국제수지 | 301Y013 | 000000 경상수지 |
| 기대인플레이션율 | 511Y003 | FMB 향후 1년 |
| 실질실효환율 | ECOS에 없음 | BIS WS_EER M.R.B.KR [BIS](https://stats.bis.org/api/v1/data/WS_EER/M.R.B.KR/all?startPeriod=2025-06&format=csv) |

**KOSIS·국가데이터처 표** [확인]

- 표 ID는 `https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId={ID}`로 가져와 표 이름으로 확인했다.
- 장래인구추계: DT_1BPA001(성·연령별), DT_1BPA002(주요 인구지표), DT_1BPA003(생산연령·고령 인구), DT_1BPA401(시나리오별). [KOSIS](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1BPA003)
- 합계출산율: DT_1B81A21. 월·분기 인구동향: DT_1B8000G.
- 가계동향조사: DT_1L9U003(소득5분위), DT_1L9U004(10분위), DT_1L9U022(5분위 실질).
- 가계금융복지조사: DT_1HDAAA01, DT_1HDAAD01, DT_1HDAAD02(분위별 순자산 점유율).
- 경제활동인구조사: DT_1DA7001S(총괄), DT_1DA7102S(성·연령별 실업률).
- 통계청은 국가데이터처로 이름이 바뀌었고, kostat.go.kr는 mods.go.kr로 넘어간다. [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=207&act=list)
- 장래인구추계의 최신판은 여전히 2022년 기준(2023-12-14)이다. 2026년 하반기 새 추계 예정이라는 보도가 있었으나 11월 19일까지 나오지 않았다. [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=207&act=view&list_no=428476)

**사건의 수치.** 1.1의 11장, 12장, 15장에 날짜와 함께 적었다(1997, 2008, 2020, 2021–26).

**가계부채와 주택** [확인]

- 가계신용은 2021Q4 1,861.7조, 2023Q1 1,851.1조(저점), 2026Q2 2,020.8조(처음으로 2,000조 돌파), 2026Q3 2,030.5조 원이다. [ECOS 151Y001](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/151Y001)
- BIS 가계부채/GDP는 2021Q3 99.1%가 정점이고 2026Q1 85.1%다. [BIS](https://stats.bis.org/api/v1/data/WS_TC/Q.KR.H.A.M.770.A/all?startPeriod=2020-Q1&format=csv)
- KB 전국 주택매매가격은 2022년 6–7월에 정점, 2024년 6월에 저점이었다. 2026년 10월 전년 대비 +3.2%, 서울 아파트는 +14.1%로 최고치다. [ECOS 901Y062](https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/901Y062)

**최근 물가와 고용** [확인]

- 2026년 10월 CPI는 2.8%, 농산물및석유류제외 2.8%다. [국가데이터처](https://mods.go.kr/board.es?mid=a10301010000&bid=213&act=view&list_no=447801)
- 한국은행 8월 전망은 2026년 성장률 3.3%, 2027년 2.9%다. [한국은행 8월 결정문](https://www.bok.or.kr/portal/bbs/P0000093/view.do?nttId=11064199&menuNo=201154)

### Inferences

- 두 권의 연습 코드는 통계 코드를 하드코딩하지 말고 표 이름으로 찾아야 한다. 부동산원 지수와 CPI의 기준 개편이 코드나 값을 바꾸기 때문이다. 이것 자체가 계산경제학 18장(지금 13장)의 '자료의 판' 절의 사례다.
- 2026년의 재인상(7월, 8월)과 원화의 급변(7월 1,555.8원에서 11월 1,330원)은 권 8의 11장(해외 금리와 환율)과 15장(규칙)의 표본 밖 시험이 된다. 설계의 '시기' 문장은 2026년 11월 기준으로 새로 쓴다.

### Gaps

- 2020년 전 국민 긴급재난지원금의 총액(약 14.3조 원)과 지급 일정은 행정안전부 원문으로 확인하지 못했다.
- 1997년 IMF 주도 지원의 총액(흔히 570–580억 달러)은 구성 항목만 확인했다.
- IIF 가계부채 비율은 가져오지 못했다.
- 2026년 11월 금통위 날짜는 확인하지 못했다.
- 1998년 2월 이후 콜금리의 일별 최고값은 훑지 않았다.
- '노동소득분배율'에서 '피용자보수비율'로 이름이 바뀐 시점(2024년 6월 기준년 개편으로 추정)은 확인하지 못했다.
- 언론으로만 확인한 항목이 있다. 2020년 국고채 단순매입 규모, 한국은행 명목 중립금리 범위(1.8–3.3%), 점도표의 첫 결과, 2022년 10월 조건부 금리 전망 시작, 신현송 총재 취임일(2026-04-21), 기후 스트레스 테스트 손실액이다. 인쇄 전에 한국은행 원문으로 바꾼다.
