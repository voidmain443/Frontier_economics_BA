# 권 5 확률과 통계와 권 9 계량경제학: 2026년 교재가 장마다 담아야 할 것

조사일 2026-11-19. 대상은 `docs/books/05-probability.md`(16장)와 `docs/books/09-metrics.md`(15장)이다. 판과 연도의 확인은 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_core.md`와 `docs/next-series.md` 4절을 따르고 다시 하지 않았다.

표기. [CR]은 Crossref API(api.crossref.org)로 저자, 연도, 학술지, 권(호), 쪽, DOI를 대조했다는 뜻이다. Crossref가 첫 쪽만 주는 JSTOR DOI는 '끝 쪽은 Crossref에 없어 통상 인용을 따름'으로 적었다. 연도는 권호의 연도를 쓴다(Crossref의 온라인 게재 연도가 한 해 앞서는 경우가 많다: 예컨대 AAIW의 *QJE* 138(1)은 Crossref에 2022, 권호는 2023). [초록]은 출판사(AEA)나 RePEc(IDEAS, EconPapers)의 초록을 읽고 수치를 옮겼다는 뜻이다. '미확인'은 이번 조사에서 일차 출처를 찾지 못했다는 뜻이다. '(추론)'은 확인한 사실에서 이 보고서가 끌어낸 판단이다. 이번 세션은 공유 웹 검색 한도가 중간에 소진되어, 뒤쪽 확인은 알려진 주소의 직접 조회와 Crossref로 했다.

## 1. 주요 강좌와 교재는 무엇을 어떤 순서로 가르치는가

### Takeaway
경제학자를 위한 확률·통계는 어디서나 같은 순서다(확률 → 확률 변수와 분포족 → 다변량·조건부 → 정규와 파생 분포 → 표본 → 큰 수의 법칙 → 중심극한정리 → 추정(최대우도, 적률법) → 구간과 검정). 권 5 설계는 이 뼈대를 따르되 분포족, 정규 파생 분포, 표본, 비모수 밀도의 장이 없고, 대신 두꺼운 꼬리와 입자 가설에 세 장을 쓴다. 학부 계량경제학은 두 순서로 갈린다. 교과서 순서(Stock–Watson, Wooldridge, 한치록, 연세대 교과목 개요, Berkeley, Stanford 102B)는 회귀의 가정과 그 위반(이분산, 자기상관)에서 출발해 패널, 이항 결과, 도구변수, 준실험, 시계열로 간다. 설계 우선 순서(MIT 14.32의 Angrist 강의계획서, LSE EC2C3, Harvard Ec 1126의 Kasy 강의계획서, *Mastering 'Metrics*)는 무작위 실험과 잠재적 결과에서 출발해 회귀를 통제로 읽고, 도구변수, 패널·고정효과, 이중차분, 회귀불연속으로 간다. 권 9 설계는 설계 우선 순서이고 이 점에서 앞선 강좌들과 같다. 2015년 이후의 방법(시차 도입 이중차분, 사전 추세의 정직한 추론, 이동–점유 도구, tF, rdrobust, 합성 통제, 설계 기반 군집, DML)은 새 교재(*The Effect*, *The Remix*, CausalML 책, Wooldridge 8판 19장)에는 들어왔으나, 읽을 수 있었던 강좌 페이지 어디에도 이름으로 나오지 않았다.

### Cited Findings
**확률·통계 강좌**
- MIT 14.30 (Spring 2009, Konrad Menzel, OCW 강의별 일정): 집합과 사건, 셈, 조건부 확률과 독립 → 베이즈, 이산·연속 확률 변수, 결합·주변 분포 → 확률 변수의 함수 → 순서 통계량, 기댓값, 분위수, 분산, 공분산, 조건부 기대 → 특수 분포 → 큰 수의 법칙 → 중심극한정리, 추정량, 편의, 일치성 → 신뢰구간 → 가설 검정(3강). 교재 Larsen–Marx 4판 — https://ocw.mit.edu/courses/14-30-introduction-to-statistical-methods-in-economics-spring-2009/pages/calendar/ . 최신 강의계획서는 찾지 못했다(등록처 404).
- MIT 14.310x Data Analysis for Social Scientists (Spring 2023, Duflo and Ellison, 주별 일정): R → 확률과 결합 분포 → 자료 기술과 커널 밀도(3주) → 확률 변수의 함수와 적률, 회귀 기초 → 특수 분포, 표본 평균, 중심극한정리 → 추정량, 신뢰구간, 검정 → 인과와 무작위 실험, 비모수 회귀 → 선형 모형 → 누락 변수, 고정효과, 회귀불연속 입문 → 도구변수와 실험 설계 → 예측의 기계학습(11주) — https://ocw.mit.edu/courses/14-310x-data-analysis-for-social-scientists-spring-2023/pages/calendar/ .
- Stanford Econ 102A (2026–27 과목 설명): 확률 나무, 조건부 확률, 이산·연속 분포, 상관, 중심극한정리, 점추정, 한 모집단과 두 모집단의 검정과 구간 — https://explorecourses.stanford.edu/search?view=xml-20140630&q=ECON102A&filter-departmentcode-ECON=on .
- LSE ST109 → ST110 (2026/27 과목 안내, James Abdey): 기술 통계, 확률, 확률 변수, 일반·다변량 분포 → 표본 분포, 점·구간 추정, 검정, 분산 분석, 선형 회귀. 교재 Larsen–Marx 6판 — https://www.lse.ac.uk/resources/calendar/courseGuides/ST/2026_ST109.htm ; https://www.lse.ac.uk/resources/calendar/courseGuides/ST/2026_ST110.htm .
- Hansen, *Probability and Statistics for Economists* (Princeton 2022) 목차 18장: 1 기초 확률, 2 확률 변수, 3 모수적 분포, 4 다변량 분포, 5 정규 분포와 관련 분포, 6 표본, 7 큰 수의 법칙, 8 중심극한 이론, 9 고급 점근 이론, 10 최대우도, 11 적률법, 12 수치 최적화, 13 가설 검정, 14 신뢰구간, 15 축소 추정, 16 베이즈 방법, 17 비모수 밀도 추정, 18 경험 과정 이론 — https://press.princeton.edu/books/hardcover/9780691235943/probability-and-statistics-for-economists .
- Blitzstein and Hwang, *Introduction to Probability* 2판: 확률과 셈, 조건부 확률, 확률 변수와 분포, 기댓값, 연속 확률 변수, 적률, 결합 분포, 변환, 조건부 기대, 부등식과 극한 정리, 마르코프 연쇄, MCMC, 포아송 과정 — https://www.routledge.com/Introduction-to-Probability-Second-Edition/Blitzstein-Hwang/p/book/9781138369917 .

**계량경제학 강좌**
- MIT 14.32 Econometric Data Science (Spring 2022, Josh Angrist, 강의 노트 목록): 기댓값과 적률 → 표집 분포와 추론 → 신뢰구간 → 인과와 잠재적 결과(무작위 실험) → 다중회귀 → 통제와 누락 변수 공식 → 회귀 추론 → 잔차와 적합 → 모형화 → 'Standard Standard Error Issues' → 도구변수와 2SLS → 패널, 고정효과, 측정 오차의 도구 → 이중차분(카드–크루거, 마리엘) → (시간이 되면) 회귀불연속, 연립방정식. 교재 *Mastering 'Metrics*, MHE — https://economics.mit.edu/sites/default/files/inline-files/Syl32SP22r3_0.pdf . 2025년 가을 과목 설명은 "analysis of randomized experiments, instrumental variables methods and regression discontinuity designs, differences-in-differences estimation, and regression with time series data" — https://stuff.mit.edu/afs/sipb/project/course-search/web_scripts/search/urls-fa25/cat/14.32.html .
- Harvard Ec 1126 (Fall 2017, Maximilian Kasy 강의계획서): 선형 예측과 최소제곱, 조건부 기대, 잔차 회귀와 누락 변수, 패널 → 검정과 구간, 점근 → 인과와 반사실, 무작위 실험, 매칭과 회귀, 이중차분, 도구변수, 회귀불연속, 분포 효과. 오리건 실험과 군집 무작위 실험 논문을 읽는다 — https://maxkasy.github.io/home/files/teaching/AppliedEconometrics/1126SyllabusKasyfall2017.pdf . 현재 과목 설명(Davide Viviano) — https://qrd.college.harvard.edu/directory/econ-1126-quantitative-methods-in-economics . Ec 1123은 과목 설명만 확인 — https://qrd.college.harvard.edu/directory/econ-1123 .
- Stanford 102B(검정, 단순·다중 회귀, 누락 변수, 다중공선성, F, 더미, 연립방정식과 도구변수)와 102C(점근, 회귀, 인과 추론, 패널과 이중차분, 도구변수, 회귀불연속): 과목 설명만 — https://explorecourses.stanford.edu/ (위 XML 질의).
- UC Berkeley Econ 140/141: "linear regression model and its estimator, Ordinary Least Squares, as well as extensions such as Instrumental Variables models, panel data models, and time series models", 141은 더 엄밀한 판 — https://classes.berkeley.edu/content/2026-fall-econ-140-001-lec-001 ; https://classes.berkeley.edu/content/2026-fall-econ-141-001-lec-001 .
- LSE: EC2C3은 Econometrics I(무작위 실험, 단순·다중 회귀, 추론, 누락 변수, 함수 형태, 측정 오차, 결측, 역인과, 도구변수, 이중차분, 회귀불연속; *Mastering 'Metrics*) — https://www.lse.ac.uk/resources/calendar/courseGuides/EC/2026_EC2C3.htm . EC2C1은 Econometrics II(Pischke, Schafgans: 최소제곱·도구변수·최대우도의 이론, 이항 선택, 시계열 → 이중차분, 패널 회귀불연속, 도구변수, 개인 실증 과제) — https://www.lse.ac.uk/resources/calendar/courseGuides/EC/2026_EC2C1.htm .
- Chicago와 Princeton은 과목 페이지 접속이 막혀(연결 거부, 403) 내용을 확인하지 못했다. Princeton은 핵심 과목이 "Econometrics (ECO 302 or ECO 312)"라는 것만 확인 — https://economics.princeton.edu/undergraduate-program/concentration-requirements/ .
- 서울대 경제학부: 경제통계학(212.204)이 전공필수이고 2학년 2학기, 계량경제학(212.301)이 3학년 1학기에 놓인다. 그 밖에 고급계량경제학, 응용계량경제학, 경제예측 및 시계열 분석, 경제학을 위한 머신러닝, 경제분석을 위한 머신러닝, 경제 분석을 위한 데이터 사이언스가 있다(과목 목록만, 강의계획서는 없음) — https://econ.snu.ac.kr/undergraduate/academic-information .
- 연세대 경제학부: 계량경제학 I(ECO3104) 개요는 "회귀분석법, 계량모형의 설정, 상관계수, 다공선성, 식별, 자기상관 등"이다. 금융계량경제학은 시계열, GMM, ARCH, 단위근, 공적분 — https://economics.yonsei.ac.kr/economics/department/curriculum.do .
- 고려대 경제학과(2026년 1학기 개설 목록): 경제의통계분석(ECON174, 전공필수, 박상수), 계량경제학I(ECON301), 실증미시경제학(ECON380), 중급계량경제학(ECON463, 한치록) — https://econ2.korea.ac.kr/econ/intro/lecture_under.do?mode=view&articleNo=804857 .
- Angrist and Pischke (2017), "Undergraduate Econometrics Instruction: Through Our Classes, Darkly," *JEP* 31(2): 125–144 [CR] — https://doi.org/10.1257/jep.31.2.125 . 초록: 실증 연구는 특정한 인과 효과의 추정으로 옮겨 갔는데 계량경제학 교육은 "remains mostly abstract, focusing on the search for 'true models'"이고 연구 설계와 인과는 "still take a back seat in the classroom" [초록] — https://www.aeaweb.org/articles?id=10.1257/jep.31.2.125 .

**교재의 목차(요지)**
- Wooldridge 8판: 1~9장 횡단면(7장에 선형확률모형과 정책 평가), 10~12장 시계열, 13~14장 패널, 15장 도구변수, 16장 연립방정식, 17장 제한 종속변수와 표본 선택, 18장 고급 시계열, 19장 '인과 추론의 고급 방법'(잠재적 결과, 회귀 보정, IPW, IPW와 회귀 보정의 결합, 도구변수와 LATE, 회귀불연속, 통제 함수)이 8판에 새로 들어왔다. 삼중차분과 사건 연구의 절이 새로 들어왔고 시차 도입 추정량은 확인되지 않았다 — https://www.stata.com/bookstore/introductory-econometrics/ .
- Stock and Watson 4판: 2~3장 확률·통계 복습, 4~9장 회귀, 10장 패널, 11장 이항 종속변수, 12장 도구변수, 13장 실험과 준실험, 14장 많은 설명변수의 예측과 빅데이터, 15~17장 시계열(16장 동적 인과 효과) — https://www.stata.com/bookstore/introduction-econometrics/ .
- Hansen, *Econometrics*: 17장 패널, 18장 이중차분, 21장 회귀불연속, 24장 분위 회귀, 25장 이항 선택, 28장 모형 선택과 축소, 29장 기계학습 — https://press.princeton.edu/books/hardcover/9780691235899/econometrics .
- *The Effect*(웹판, 2025-10-17 빌드): 1부 설계(연구 질문, 변수와 관계의 기술, 식별, 인과 그래프, 처치 효과) → 2부 도구(회귀, 매칭, 시뮬레이션(검정력 분석, 부트스트랩), 고정효과, 사건 연구, 이중차분(18.2.6 단계 도입 설계, 18.3.1 여러 처치 시기를 바르게), 도구변수(19.3.1 약한 도구를 검정만 하지 말고 고쳐라), 회귀불연속(밀도 검정, 대역폭), 21장 부분 식별, 22장 합성 통제·DML·인과 숲 등) — https://theeffectbook.net/ .
- *The Remix*(웹판 목차): 3장 잠재적 결과와 무작위화(3.7 무작위화 추론), 4장 DAG, 5장 무교란성(매칭, 성향점수), 6장 회귀불연속, 7장 도구변수(7.4 약한 도구, 7.7 다섯 가지 도구 설계: Bartik, 판사 등), 8장 인과 패널 설계, 9장 이중차분 기초, 10장 복잡한 이중차분(삼중차분, IPW, 이중 강건, 굿맨-베이컨 분해, 캘러웨이–산탄나, 선–에이브러햄, 드셰즈마르탱–돌트푀유, 대체 이중차분, 사건 연구의 견고성), 11장 합성 통제(보강, 행렬 완성, 합성 이중차분) — https://mixtape.scunning.com/ .
- Chernozhukov et al., *Applied Causal Inference Powered by ML and AI*: 1~10장 핵심(고차원 회귀의 예측 추론, 무작위 실험, 조건부 무시 가능성, DAG, 비선형 회귀), 11~17장 고급(좋은 통제와 나쁜 통제, 도구변수와 대리 통제, 약한 식별 아래의 DML, 이질적 처치 효과, 이중차분, 회귀불연속) — https://causalml-book.org/ .
- Békés and Kézdi: 1부 자료의 기원, 준비, 탐색, 비교, 일반화, 검정 → 2부 회귀(11장 확률의 모형화, 12장 시계열) → 3부 예측(13~18장: 예측의 틀, 모형 구축, 나무, 숲과 부스팅, 분류, 시계열 예측) → 4부 인과(19~24장: 실험, 관찰 자료의 회귀와 매칭, 이중차분, 패널, 패널의 대조군) — https://gabors-data-analysis.com/chapters/ .
- 한치록 『계량경제학강의』 5판(박영사 2024): 1장 준비, 1부 단순회귀(2~7장: 모형과 해석, 추정, 추정값과 참값, 검정의 기초, 최소제곱의 검정, 큰 표본), 2부 다중회귀(8~11장), 3부 가정의 현실화(12장 정규분포 문제, 13장 이분산, 14장 오차의 자기상관), 4부 내생적인 설명변수(15장 확률적 설명변수, 16장 도구변수), 5부 특수주제(17장 이항반응모형, 18장 검열된 자료와 표본선택, 19장 머신러닝과 예측) — https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=335268633 .
- *Mastering 'Metrics*: 무작위 실험, 회귀, 도구변수, 회귀불연속, 이중차분, 교육의 수익 — https://press.princeton.edu/books/paperback/9780691152844/mastering-metrics .
- Gelman, Hill and Vehtari, *Regression and Other Stories*: 16장 설계와 표본 크기, 17장 사후 층화와 결측 대체, 18~21장 인과 추론 — https://www.cambridge.org/core/books/regression-and-other-stories/DD20DD6C9057118581076E54E40C372C .

### Inferences
- 권 9의 설계 우선 순서는 MIT 14.32(Angrist), LSE EC2C3, Kasy의 Ec 1126과 같은 계열이다. 그 계열과 비교하면 권 9 설계에 빠진 것은 패널·고정효과의 독립된 절(세 강좌 모두 따로 둔다)과 매칭(Kasy의 '매칭과 회귀')이다.
- 교과서 순서의 강좌가 공통으로 다루고 권 9 설계에 없는 것은 이항 결과 변수(Stock–Watson 11장, Wooldridge 17장, 한치록 17장, LSE EC2C1·EC2C4의 이항 선택), 시계열 회귀의 표준오차와 단위근(Wooldridge 10~12, 18장, 한치록 14장, 연세대 금융계량의 단위근·공적분), 예측과 기계학습(Stock–Watson 14장, 한치록 19장, Békés–Kézdi 3부, 서울대의 머신러닝 선택 과목)이다.
- 권 5에 대해서는 Hansen의 3장(모수적 분포), 5장(정규와 관련 분포), 6장(표본), 9장(고급 점근), 17장(비모수 밀도)에 해당하는 장이 설계에 없다. 14.310x는 3주차에 커널 밀도를 둔다. 반대로 권 5의 12장(다중 검정)은 읽은 강좌 어디에도 없어 이 시리즈가 앞서는 자리다.
- 한국 학부 과정은 '경제통계학 → 계량경제학' 두 과목이 표준이다(서울대 2학년 2학기 → 3학년 1학기, 고려대 ECON174 → ECON301). 권 5와 권 9의 분업이 이 두 과목과 대응하므로, 한국 독자는 권 5를 경제통계학의 대체 교재로 읽게 된다. 이 경우 권 5에 표본조사와 두 표본 검정이 없다는 점이 가장 눈에 띈다.

### Gaps
- MIT 14.30, Harvard 1123/1126, Stanford 102A~C, Berkeley 140/141의 현재 주별 강의계획서는 찾지 못했다(웹 검색 한도 소진, Canvas 로그인, 등록처 404).
- Chicago(학부 과목 번호 21010/21020/21030은 미확인)와 Princeton(ECO 202, 302, 312의 내용)은 접속이 막혀 확인하지 못했다.
- 서울대, 연세대, 고려대의 강의계획서(주차별)는 공개된 것을 찾지 못했다. 과목 목록과 교과목 개요까지만 확인했다.
- *The Remix*의 인쇄판 목차가 웹판과 같은지, Stock–Watson 16장에 국소 투영이 있는지는 확인하지 못했다.

## 2. 권 5 확률과 통계: 장마다 무엇이 들어가야 하는가

### Takeaway
설계의 1~6장(작업 2)은 표준 과정(확률 공간 → 확률 변수 → 조건부 기대 → 큰 수의 법칙 → 중심극한정리)과 순서가 같고, 장마다 경제 모형에 묶은 점이 강점이다. 빠진 것은 계량경제학이 곧바로 쓰는 도구다. 정규 분포족(χ², t, F), 이변량 정규와 선형 조건부 기대, 전체 분산의 법칙, 연속 사상 정리, 슬러츠키 정리, 델타 방법이 어느 장에도 이름으로 나오지 않는다. 7~16장(작업 5)은 두꺼운 꼬리에 세 장(7~9장)을 쓰면서 표본조사(층화, 집락, 가중치, 설계 효과), 분포의 비모수 추정(히스토그램, 커널 밀도), 예측과 과적합(표본 분할, 교차검증)을 다루지 않는다. 한국 독자가 쓰는 공공 미시자료(경제활동인구조사, 가계금융복지조사, 지역별고용조사)가 모두 복합 표본조사이므로 표본조사의 장이 가장 큰 빈칸이다.

### Cited Findings
아래 각 장의 '설계'는 `docs/books/05-probability.md`의 '다루는 법'을 줄인 것이고, '더할 것'은 1절의 강좌·교재 비교(특히 Hansen, *Probability and Statistics for Economists*의 18장 목차)와 확인한 문헌에 근거한 제안이다. 한국 자료의 접근 조건과 식별자는 5절에 모았다.

#### 1장. 확률 공간: 상태의 목록
- 설계: 콜모고로프 공리, 두 해석, 애로 증권, 엘스버그, 강수확률 보정. 판정: 유지.
- 더할 것. 셈의 규칙(순열, 조합)을 이 장의 끝에 둔다. 5장의 이항 분포와 14장의 순열 검정이 C(n, k)를 쓰는데 설계 어디에도 셈의 절이 없다(추론). 보정 검사에는 점수 규칙 하나(브라이어 점수)를 붙이면 '틀렸다고 말할 수 있는가'에 수치로 답한다. 브라이어(Brier 1950, Monthly Weather Review)는 이번에 Crossref로 대조하지 않았다(미확인).
- 경제학의 확률 측정: 주관적 확률을 설문으로 재는 문헌(Manski 2004, Econometrica 72(5))이 이 장의 둘째 해석을 자료로 옮긴다. 서지는 이번에 대조하지 않았다(미확인).
- 한국 자료: 기상자료개방포털의 예보와 관측. 단기예보 파일이 2010년 6월부터 5km 격자로 있고 모든 판에 강수확률이 들어 있으며, 관측은 ASOS 105개 지점이다(로그인 필요, 5절). 예보는 격자이고 관측은 지점이므로 지점이 속한 격자 칸을 맞추는 절차를 연습에 적는다(추론).

#### 2장. 베이즈 갱신과 정보 폭포
- 설계: 베이즈 정리, 로그 오즈, BHW 폭포, 앤더슨–홀트 실험, 기저율 무시. 판정: 유지.
- 서지. Bikhchandani, Hirshleifer and Welch (1992), "A Theory of Fads, Fashion, Custom, and Cultural Change as Informational Cascades," *JPE* 100(5): 992–1026 [CR] — https://doi.org/10.1086/261849 . 수업용 판은 Anderson and Holt (1996), "Classroom Games: Information Cascades," *JEP* 10(4): 187–193 [CR] — https://doi.org/10.1257/jep.10.4.187 . 설계가 쓰는 실험실 논문 Anderson and Holt (1997, *AER* 87(5))는 Crossref 검색에서 나오지 않았다(JSTOR DOI만 있는 경우로 보이며 미확인).
- 더할 것(추론). 진단 검사의 양성 예측도(유병률이 낮으면 양성의 대부분이 거짓 양성)를 기저율 무시의 두 번째 예로 둔다. 15장의 '연구자의 베이즈'와 12장의 '유의한 결과 가운데 참의 비율'이 같은 계산이다.

#### 3장. 확률 변수, 기댓값, 분산
- 설계: 분포 함수, 기댓값, 분산, 공분산, 코시–슈바르츠, 옌센, 코시 분포, 마코위츠. 판정: 유지하되 분포족을 더한다.
- 더할 것(추론). (a) 모수적 분포족의 표: 베르누이, 이항, 포아송, 균등, 지수, 정규. Hansen의 *Probability and Statistics for Economists*는 분포족에 장 하나를 따로 두고, 정규와 그 파생 분포(χ², t, F)에 또 한 장을 둔다(TOC는 1절). 설계에서는 이항(5장), 로그정규(7장), 파레토(8장)만 나온다. (b) 확률 변수의 변환(변수 변환 공식): 7장의 로그정규 유도가 이것을 쓴다. (c) 분위수와 분위 함수: 16장의 분위, 권 9 11장의 분위 처치 효과, 금융경제학의 VaR가 쓴다. (d) 공분산 행렬과 w′Σw: 연습에만 있는 것을 본문으로 올린다. 권 9 2장의 (XᵀX)⁻¹와 권 9 13장의 VAR이 쓴다.
- 한국 자료: ECOS의 KOSPI와 국고채 수익률. KOSPI는 ECOS 802Y001(항목 0001000, 일별), 국고채 3년은 817Y002(항목 010200000, 일별)와 721Y001(항목 5020000, 월별)이다(5절). 공개 키 `sample`은 10행까지만 주므로 연습에는 독자의 인증키가 필요하다.

#### 4장. 조건부 기대: 숨은 품질과 합리적 기대
- 설계: 결합·조건부 분포, 레몬 시장, 반복 기대의 법칙, 조건부 기대의 최적 예측, 무스, 기대 인플레이션 예측 오차 회귀. 판정: 유지하되 두 정리를 더한다.
- 더할 것(추론). (a) 전체 분산의 법칙 Var(Y) = E[Var(Y | X)] + Var(E[Y | X]). 권 9 1장의 R², 5장의 공통 충격, 15장의 τ²가 모두 이 분해다. (b) 이변량 정규에서 E[Y | X]가 선형이고 기울기가 ρσ_Y/σ_X라는 결과(골턴의 '평균으로의 회귀'). 권 9 1장은 '조건부 기대가 선형이면 회귀선과 같다'에서 출발하므로, 그것이 언제 선형인지를 이 장이 보여야 다리가 이어진다. (c) 최량 선형 예측의 계수 Cov(X, Y)/Var(X): 설계는 권 9 1장에 넘겼다. 어느 권에서 증명할지 한 곳으로 정한다.
- 근거 논문. Mankiw, Reis and Wolfers (2003), "Disagreement about Inflation Expectations," *NBER Macroeconomics Annual* 18: 209–248 [CR] — https://doi.org/10.1086/ma.18.3585256 . 합리적 기대의 현대적 검정은 예측 오차를 예측 수정에 회귀하는 Coibion and Gorodnichenko (2015, *AER* 105(8))의 방법이다(서지 미확인). 설계의 '직전 물가 상승률로 오차를 예측하는' 회귀와 같은 반증 조건이고, 정보 경직성의 크기를 숫자 하나로 준다.
- 한국 자료: 소비자동향조사 기대인플레이션. ECOS 511Y003의 FMB(향후 1년, 2002-02~)와 소비자물가지수 901Y009(항목 0)로 설계의 예측 오차 회귀를 할 수 있다(5절). 같은 표의 응답 구간 비율(FMBHA~FMBHI, 2013~)은 구간 자료에서 분포의 평균과 분산을 추정하는 연습이 된다(추론).

#### 5장. 큰 수의 법칙
- 설계: 체비쇼프, 약·강 법칙, 이항, 공통 충격 Var = σ²(ρ + (1 − ρ)/n), 보험 손해율. 판정: 유지.
- 더할 것(추론). 포아송 근사(희귀 사건의 수, 예: 하루의 대형 인출 건수)를 이항의 극한으로 둔다. 큰 수의 법칙이 상관된 표본에서 '유효 표본 크기' n_eff = n/(1 + (n − 1)ρ)로 바뀐다는 식을 여기서 적어 두면, 13장(군집 표본)과 권 9 3장(군집 표준오차)의 설계 효과가 같은 식으로 읽힌다.
- 한국 자료: FISIS 손해보험사 손해율. 'SDSI114V 경영효율지표'의 경과손해율이 1999.03~2022.12 분기로 있고, 2023년부터(IFRS17) 손해율 행이 없다(5절). 연습 기간을 2022년까지로 고정한다.

#### 6장. 중심극한정리와 분산의 논리
- 설계: 분포 수렴, 린데베리–레비(적률생성함수), 린데베리 조건, 루카스의 분산 논증, 콘트의 집계 정규성, 캐닝 등의 기울기. 판정: 유지하되 점근 도구를 더한다.
- 더할 것. (a) 연속 사상 정리, 슬러츠키 정리, 델타 방법. 권 9의 모든 표준오차(탄력성, 비율, 왈드 추정량의 표준오차)가 이 셋에 기댄다. Hansen의 확률·통계 교재는 큰 수의 법칙과 중심극한정리 장 안에서 이 도구를 증명하고 계량경제학 교재로 넘긴다(TOC는 1절). (b) 베리–에센 부등식의 진술: 비대칭이 크면 정규 근사에 더 큰 n이 필요하다는 것을 수치로 준다. 8장의 두꺼운 꼬리로 가는 다리다. (c) 정규 분포족 χ², t, F를 정규 변수의 함수로 정의한다. 11장의 t 검정과 권 9 3장의 F 검정이 쓴다. 고셋(Gosset)의 t 분포는 Student (1908), "The Probable Error of a Mean," *Biometrika* 6(1): 1–25이다 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/2331554 .
- 서지. Cont (2001), "Empirical Properties of Asset Returns: Stylized Facts and Statistical Issues," *Quantitative Finance* 1(2): 223–236 [CR] — https://doi.org/10.1080/713665670 . Canning, Amaral, Lee, Meyer and Stanley (1998), "Scaling the Volatility of GDP Growth Rates," *Economics Letters* 60(3): 335–341 [CR] — https://doi.org/10.1016/s0165-1765(98)00121-9 .

#### 7장. 지브라의 법칙과 로그정규 분포
- 설계: 곱셈 성장, 로그정규, 정상 분포 없음, 에번스와 홀, 서튼. 판정: 8장과 합친다(아래 '고칠 장').
- 서지. Evans (1987), "Tests of Alternative Theories of Firm Growth," *JPE* 95(4): 657–674 [CR] — https://doi.org/10.1086/261480 . Hall (1987), "The Relationship Between Firm Size and Firm Growth in the US Manufacturing Sector," *Journal of Industrial Economics* 35(4): 583– [CR; 끝 쪽은 Crossref에 없고 이번에 확인하지 않음] — https://doi.org/10.2307/2098589 . Sutton (1997, "Gibrat's Legacy," *JEL* 35(1))는 Crossref 검색에서 나오지 않았다(미확인). 한국 제조업에서 같은 검정을 한 논문이 있다. Kang and Eum, "Relationship between Firm Size and Firm Growth: Evidence from Korean Manufacturing," *Singapore Economic Review* 70(07): 2075–2098 [CR, 온라인 2022, 권호 2025] — https://doi.org/10.1142/s0217590822500424 . 이 장의 '한국에서는 같은 회귀를 할 수 있다'를 실제 선행 연구로 바꿀 수 있다.
- 더할 것(추론). 분포를 그리는 비모수 도구(히스토그램, 커널 밀도, Q–Q 그림)를 이 장에 둔다. 권 9 10장의 국소 선형 회귀와 밀도 검정이 커널을 쓰는데 설계에는 커널의 정의가 없다. Hansen의 확률·통계 교재는 비모수 밀도 추정에 장 하나를 둔다(TOC는 1절).

#### 8장. 거듭제곱 법칙과 두꺼운 꼬리
- 설계: 파레토, 적률 조건, 순위–크기, 챔퍼나운, 케스텐, 우선적 연결, 클라우셋 절차, 액스텔. 판정: 7장과 합친다.
- 서지. Clauset, Shalizi and Newman (2009), "Power-Law Distributions in Empirical Data," *SIAM Review* 51(4): 661–703 [CR] — https://doi.org/10.1137/070710111 . Axtell (2001), "Zipf Distribution of U.S. Firm Sizes," *Science* 293(5536): 1818–1820 [CR] — https://doi.org/10.1126/science.1062081 . Gabaix (1999), "Zipf's Law for Cities: An Explanation," *QJE* 114(3): 739–767 [CR] — https://doi.org/10.1162/003355399556133 . 교과서식 개관: Gabaix (2016), "Power Laws in Economics: An Introduction," *JEP* 30(1): 185–206 [CR] — https://doi.org/10.1257/jep.30.1.185 ; Gabaix (2009), "Power Laws in Economics and Finance," *Annual Review of Economics* 1: 255–294 [CR] — https://doi.org/10.1146/annurev.economics.050708.142940 .
- 한국 자료: KOSIS 주민등록인구의 시군구 인구. DT_1B040A3(시군구별·성별 인구수, 1992~2026)과 DT_1B04006(시군구·1세별)이다(5절). 한국 도시 크기의 지프 법칙을 다룬 학술지 논문은 Crossref 검색에서 찾지 못했다.

#### 9장. 평균이 실패할 때: 입자 가설
- 설계: Σsᵢgᵢ, 허핀달, 가베의 속도, 일반화된 중심극한정리, 입자 잔차, 디조반니 등. 판정: 유지(긴장의 장).
- 서지. Gabaix (2011), "The Granular Origins of Aggregate Fluctuations," *Econometrica* 79(3): 733–772 [CR] — https://doi.org/10.3982/ecta8769 . 설계가 인용한 di Giovanni, Levchenko and Méjean (2014, *Econometrica* 82(4))는 Crossref 검색에서 같은 저자의 2017 *AER P&P*와 2020 SSRN 논문만 나왔다(2014년 서지는 미확인으로 남긴다).
- 한국 자료: OpenDART 상장사 매출. `fnlttSinglAcntAll.json`(단일회사 전체 재무제표)은 2015년부터이고 개인 키는 하루 2만 건이다(5절). 해마다의 h와 입자 잔차는 2015년 이후로만 만들 수 있다. 한국의 입자 가설을 다룬 학술지 논문은 Crossref 검색에서 찾지 못했다.

#### 10장. 추정: 꼬리 지수를 표본에서 측정한다
- 설계: 하벨모, 추정량의 성질, 적률법, 최대우도(힐), 왈드 일치성, 피셔 정보, 크라메르–라오, 순위−½. 판정: 유지하되 일반 추정의 절을 앞에 둔다.
- 더할 것(추론). (a) 표본 평균과 표본 분산(n − 1)의 불편성, 표준오차의 정의, 플러그인 원리. 지금은 첫 추정량이 파레토의 ζ여서 가장 흔한 추정(평균, 비율, 분산)이 장의 본보기가 아니다. (b) 베르누이 표본의 최대우도와 로짓 한 줄. 권 13(화폐금융론)의 위기 예측과 권 16(산업조직론)의 로짓 수요가 로짓을 쓰는데 권 9에는 이항 결과 변수의 장이 없다(아래 권 9 참조). (c) 델타 방법으로 ζ̂의 함수(예: 평균 ζx_min/(ζ − 1))의 표준오차를 구한다.
- 서지. Gabaix and Ibragimov (2011), "Rank − 1/2: A Simple Way to Improve the OLS Estimation of Tail Exponents," *JBES* 29(1): 24–39 [CR] — https://doi.org/10.1198/jbes.2009.06157 . Hill (1975), "A Simple General Approach to Inference About the Tail of a Distribution," *Annals of Statistics* 3(5): 1163–1174 [CR] — https://doi.org/10.1214/aos/1176343247 .

#### 11장. 신뢰구간과 검정: 주가는 마구걸음을 걷는가
- 설계: 가설, 오류, 검정력, p값, 네이만–피어슨, 쌍대성, 자기상관 검정, 분산비 검정, 포퍼. 판정: 유지하되 두 표본 비교를 본보기로 앞에 둔다.
- 더할 것(추론). (a) 두 집단 평균의 차(웰치 t)와 비율의 검정. 권 9 6장의 무작위 실험은 이 검정에서 출발하는데 설계는 첫 검정을 자기상관 검정으로 둔다. (b) 검정력 함수와 최소 검출 효과 MDE = (z₁₋α/₂ + z₁₋β)·SE. 권 9 3장과 6장의 검정력 계산이 이 식을 쓴다. (c) 왈드, 우도비, 점수 검정의 세 가지. (d) 변동성 군집 아래의 이분산 강건 분산비(로–매킨레이의 z*)와 HAC 분산(뉴이–웨스트)의 첫 등장. (e) p값 해석에 관한 두 문서: Wasserstein and Lazar (2016), "The ASA Statement on p-Values: Context, Process, and Purpose," *American Statistician* 70(2): 129–133 [CR] — https://doi.org/10.1080/00031305.2016.1154108 ; Imbens (2021), "Statistical Significance, p-Values, and the Reporting of Uncertainty," *JEP* 35(3): 157–174 [CR] — https://doi.org/10.1257/jep.35.3.157 . 유의하지 않은 결과의 정보는 Abadie (2020), "Statistical Nonsignificance in Empirical Economics," *AER: Insights* 2(2): 193–208 [CR] — https://doi.org/10.1257/aeri.20190252 .
- 서지. Fama (1970), "Efficient Capital Markets: A Review of Theory and Empirical Work," *Journal of Finance* 25(2): 383–417 [CR] — https://doi.org/10.1111/j.1540-6261.1970.tb00518.x . Newey and West (1987), *Econometrica* 55(3): 703–708 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/1913610 . Lo and MacKinlay (1988), "Stock Market Prices Do Not Follow Random Walks: Evidence from a Simple Specification Test," *RFS* 1(1): 41–66 [CR] — https://doi.org/10.1093/rfs/1.1.41 .
- 한국 자료: KRX 정보데이터시스템의 KOSPI 일별 지수. KRX Open API는 무료 가입과 관리자 승인이 필요하다(키당 하루 1만 건). 승인 없이 쓰려면 ECOS 802Y001의 일별 KOSPI를 쓴다(5절).

#### 12장. 여러 번 검정하면: 다중 검정과 출판 편의
- 설계: 1 − (1 − α)^m, 본페로니, BH 정리, 출판 편의 모형, 리머, 사전 등록, 하비–류–주, 브로되르 등. 판정: 유지하되 표본 분할과 교차검증을 더한다.
- 수치로 쓸 것. Harvey, Liu and Zhu (2016), "… and the Cross-Section of Expected Returns," *RFS* 29(1): 5–68 [CR] — https://doi.org/10.1093/rfs/hhv059 . 초록: "A new factor needs to clear a much higher hurdle, with a t-statistic greater than 3.0" [초록] — https://ideas.repec.org/a/oup/rfinst/v29y2016i1p5-68..html . Brodeur, Lé, Sangnier and Zylberberg (2016), "Star Wars: The Empirics Strike Back," *AEJ: Applied* 8(1): 1–32 [CR] — https://doi.org/10.1257/app.20150044 . AER, JPE, QJE의 검정 5만 개에서 p값 0.25~0.10 구간이 비고, 그 몫이 문턱을 겨우 넘은 검정의 10~20%라고 추정했다 [초록] — https://www.aeaweb.org/articles?id=10.1257/app.20150044 . Brodeur, Cook and Heyes (2020), "Methods Matter: p-Hacking and Publication Bias in Causal Analysis in Economics," *AER* 110(11): 3634–3660 [CR] — https://doi.org/10.1257/aer.20190687 . 초록은 p 해킹의 정도가 방법마다 크게 다르고 "IV (and to a lesser extent DID) are particularly problematic"이라고 쓴다 [초록] — https://www.aeaweb.org/articles?id=10.1257/aer.20190687 . Ioannidis, Stanley and Doucouliagos (2017), "The Power of Bias in Economics Research," *Economic Journal* 127(605): F236–F265 [CR] — https://doi.org/10.1111/ecoj.12461 . 초록: 검정력의 중앙값이 18% 이하이고, 적절한 검정력의 결과로 가중 평균하면 보고된 효과의 약 80%가 과장되었으며 대개 두 배, 3분의 1은 네 배 이상이다 [초록] — https://ideas.repec.org/a/wly/econjl/v127y2017i605pf236-f265.html . DellaVigna and Linos (2022), "RCTs to Scale: Comprehensive Evidence From Two Nudge Units," *Econometrica* 90(1): 81–116 [CR] — https://doi.org/10.3982/ecta18709 — 무작위 실험 126개, 2,300만 명. 학술지의 넛지 효과는 평균 8.7%p, 넛지 조직의 실험은 1.4%p이고, 선택적 출판이 그 차이의 약 70%를 설명한다 [초록] — https://ideas.repec.org/a/wly/emetrp/v90y2022i1p81-116.html .
- 금융 이상 현상의 재현: Hou, Xue and Zhang (2020), "Replicating Anomalies," *RFS* 33(5): 2019–2133 [CR] — https://doi.org/10.1093/rfs/hhy131 . 이 장의 OpenDART·KRX 요인 연습의 직접 선행 연구다.
- 교정과 절차. Andrews and Kasy (2019), "Identification of and Correction for Publication Bias," *AER* 109(8): 2766–2794 [CR] — https://doi.org/10.1257/aer.20180310 . Romano and Wolf (2005), "Stepwise Multiple Testing as Formalized Data Snooping," *Econometrica* 73(4): 1237–1282 [CR] — https://doi.org/10.1111/j.1468-0262.2005.00615.x . List, Shaikh and Xu (2019), "Multiple Hypothesis Testing in Experimental Economics," *Experimental Economics* 22(4): 773–793 [CR] — https://doi.org/10.1007/s10683-018-09597-5 . Anderson (2008), "Multiple Inference and Gender Differences in the Effects of Early Intervention," *JASA* 103(484): 1481–1495 [CR] — https://doi.org/10.1198/016214508000000841 (지수화와 FDR q값). Benjamini and Hochberg (1995), *JRSS B* 57(1): 289–300 [CR] — https://doi.org/10.1111/j.2517-6161.1995.tb02031.x . 개관은 Christensen and Miguel (2018), "Transparency, Reproducibility, and the Credibility of Economics Research," *JEL* 56(3): 920–980 [CR] — https://doi.org/10.1257/jel.20171350 ; Kasy (2021), "Of Forking Paths and Tied Hands," *JEP* 35(3): 175–192 [CR] — https://doi.org/10.1257/jep.35.3.175 ; Olken (2015), "Promises and Perils of Pre-Analysis Plans," *JEP* 29(3): 61–80 [CR] — https://doi.org/10.1257/jep.29.3.61 . 재현: Camerer et al. (2016), "Evaluating Replicability of Laboratory Experiments in Economics," *Science* 351(6280): 1433–1436 [CR] — https://doi.org/10.1126/science.aaf0918 (AER와 QJE의 실험 18개를 다시 했다는 것까지 초록으로 확인했고, 재현 비율은 이번에 확인하지 못했다). 검정력 대신 부호와 크기의 오류: Gelman and Carlin (2014), "Beyond Power Calculations: Assessing Type S (Sign) and Type M (Magnitude) Errors," *Perspectives on Psychological Science* 9(6): 641–651 [CR] — https://doi.org/10.1177/1745691614551642 .
- 더할 것(추론). 과적합과 표본 분할: 같은 자료로 모형을 고르고 평가하면 다중 검정과 같은 일이 예측에서 일어난다. 학습·검증·시험 분할과 k겹 교차검증을 이 장에 둔다. 권 9의 이중/탈편향 기계학습(교차 적합)이 이것을 쓴다. 참고 서가의 ISL이 이 장에서만 쓰일 수 있다. 사전 분석 계획과 기계학습의 결합: Ludwig, Mullainathan and Spiess (2019), "Augmenting Pre-Analysis Plans with Machine Learning," *AEA P&P* 109: 71–76 [CR] — https://doi.org/10.1257/pandp.20191070 . 사전 분석 계획의 범위에 관한 반론: Duflo, Banerjee, Finkelstein, Katz, Olken and Sautmann (2020), "In Praise of Moderation: Suggestions for the Scope and Use of Pre-Analysis Plans" (SSRN 작업 논문) [CR] — https://doi.org/10.2139/ssrn.3580551 .

#### 13장. 부트스트랩: 공식이 없을 때의 표준오차
- 설계: 경험 분포, 글리벤코–칸텔리, 에프론, 비켈–프리드먼, 실패 셋(아트레야, 최댓값, 의존), 블록 부트스트랩, 조사 설계. 판정: 유지하되 군집 부트스트랩을 더한다.
- 서지. Efron (1979), "Bootstrap Methods: Another Look at the Jackknife," *Annals of Statistics* 7(1): 1–26 [CR] — https://doi.org/10.1214/aos/1176344552 . Bickel and Freedman (1981), *Annals of Statistics* 9(6): 1196–1217 [CR] — https://doi.org/10.1214/aos/1176345637 . Athreya (1987), *Annals of Statistics* 15(2): 724–731 [CR] — https://doi.org/10.1214/aos/1176350371 . Künsch (1989), *Annals of Statistics* 17(3): 1217–1241 [CR] — https://doi.org/10.1214/aos/1176347265 . 층화 표본의 부트스트랩은 Bickel and Freedman (1984), *Annals of Statistics* 12(2): 470–482 [CR] — https://doi.org/10.1214/aos/1176346500 .
- 더할 것. 군집 부트스트랩과 와일드 군집 부트스트랩. Cameron, Gelbach and Miller (2008), "Bootstrap-Based Improvements for Inference with Clustered Errors," *REStat* 90(3): 414–427 [CR] — https://doi.org/10.1162/rest.90.3.414 . MacKinnon, Nielsen and Webb (2023), "Cluster-Robust Inference: A Guide to Empirical Practice," *Journal of Econometrics* 232(2): 272–299 [CR] — https://doi.org/10.1016/j.jeconom.2022.04.001 . 권 9 3장과 9장이 군집 수가 적을 때 이것을 쓴다. 소프트웨어: Roodman, Nielsen, MacKinnon and Webb (2019), "Fast and Wild: Bootstrap Inference in Stata Using boottest," *Stata Journal* 19(1): 4–60 [CR] — https://doi.org/10.1177/1536867X19830877 . 백분위 구간과 백분위-t 구간의 차이(점근적 정밀화)도 한 절로 둔다(추론).
- 한국 자료: MDIS의 가계금융복지조사. MDIS 공공용 가계금융복지조사(2017~2025)는 가구마스터 160항목과 가구원 13항목이고 자산·부채 세부는 인가용이다(5절). 조사구 식별자가 공공용 파일에 있는지는 확인하지 못했다. KOSIS DT_1HDALF05가 지니계수의 상대표준오차를 함께 공표하므로, 가구 단위 부트스트랩 표준오차를 공표값과 비교하는 연습으로 설계의 반증 조건을 세울 수 있다(추론).

#### 14장. 순열 검정: 추첨이 만든 분포
- 설계: 피셔의 정확 검정, 몬테카를로 근사, t 검정과의 관계, 날카로운 귀무가설과 네이만의 귀무가설, 나겔 실험, 영(Young 2019). 판정: 유지하되 설계 기반 분산을 더한다.
- 수치. Young (2019), "Channeling Fisher: Randomization Tests and the Statistical Insignificance of Seemingly Significant Experimental Results," *QJE* 134(2): 557–598 [CR] — https://doi.org/10.1093/qje/qjy029 . 미국경제학회 학술지의 실험 논문 53편에서 개별 처치 효과의 무작위화 검정은 저자의 방법보다 유의한 결과가 13~22% 적고, 여러 처치 효과의 결합 검정에서는 33~49% 적다 [초록] — https://ideas.repec.org/a/oup/qjecon/v134y2019i2p557-598..html .
- 더할 것. 네이만의 보수적 분산 추정량(처치군 분산/n₁ + 대조군 분산/n₀)과 '표본이 모집단 전체일 때의 불확실성'. Abadie, Athey, Imbens and Wooldridge (2020), "Sampling-Based versus Design-Based Uncertainty in Regression Analysis," *Econometrica* 88(1): 265–296 [CR] — https://doi.org/10.3982/ecta12675 . 권 9 3장의 군집 판단(같은 저자들의 2023 QJE)이 이 구분에 선다. 나겔(1995, *AER* 85(5))은 Crossref 검색에서 나오지 않았다(서지 미확인). 잠재적 결과의 출발점: Rubin (1974), *Journal of Educational Psychology* 66(5): 688–701 [CR] — https://doi.org/10.1037/h0037350 .
- 한국 자료와 실험: 서울 고교 추첨 배정을 쓴 Park, Behrman and Choi (2013, *Demography* 50(2): 447–469)가 한국의 무작위 배정 사례다(5절). 자료가 공개되지 않으므로 순열 검정의 한국 연습은 설계대로 수업 실험으로 둔다.

#### 15장. 베이즈 추론과 부분 합동
- 설계: 사전·우도·사후, 정규–정규 축소, 제임스–스타인, 경험적 베이즈, 베른슈타인–폰 미제스, 체티–헨드렌, 지역별고용조사. 판정: 유지하되 2018년 이후의 경험적 베이즈 실무를 더한다.
- 서지. Efron and Morris (1975), "Data Analysis Using Stein's Estimator and its Generalizations," *JASA* 70(350): 311–319 [CR] — https://doi.org/10.1080/01621459.1975.10479864 . Chetty and Hendren (2018), "The Impacts of Neighborhoods on Intergenerational Mobility II: County-Level Estimates," *QJE* 133(3): 1163–1228 [CR] — https://doi.org/10.1093/qje/qjy006 .
- 더할 것. (a) 축소한 추정치의 신뢰구간: Armstrong, Kolesár and Plagborg-Møller (2022), "Robust Empirical Bayes Confidence Intervals," *Econometrica* 90(6): 2567–2602 [CR] — https://doi.org/10.3982/ecta18597 . (b) 순위의 추론: '어느 시군구가 가장 나은가'에는 순위의 신뢰집합이 필요하다. Mogstad, Romano, Shaikh and Wilhelm (2024), "Inference for Ranks with Applications to Mobility across Neighbourhoods and Academic Achievement across Countries," *RES* 91(1): 476–518 [CR] — https://doi.org/10.1093/restud/rdad006 . (c) 승자의 저주: 가장 큰 추정치를 고르면 그 값은 위로 치우친다. Andrews, Kitagawa and McCloskey (2024), "Inference on Winners," *QJE* 139(1): 305–358 [CR] — https://doi.org/10.1093/qje/qjad043 . (d) 경제학의 경험적 베이즈 응용 둘: Chetty, Friedman and Rockoff (2014), "Measuring the Impacts of Teachers I," *AER* 104(9): 2593–2632 [CR] — https://doi.org/10.1257/aer.104.9.2593 ; Kline, Rose and Walters (2022), "Systemic Discrimination Among Large U.S. Employers," *QJE* 137(4): 1963–2036 [CR] — https://doi.org/10.1093/qje/qjac024 . (e) 축소 추정량 사이의 선택: Abadie and Kasy (2019), "Choosing among Regularized Estimators in Empirical Economics: The Risk of Machine Learning," *REStat* 101(5): 743–762 [CR] — https://doi.org/10.1162/rest_a_00812 . 제임스–스타인과 라쏘, 릿지를 하나의 위험 비교로 묶으므로 12장의 과적합과 이 장을 잇는다. (f) 여러 실험의 위계 모형: Meager (2019), "Understanding the Average Impact of Microcredit Expansions: A Bayesian Hierarchical Analysis of Seven Randomized Experiments," *AEJ: Applied* 11(1): 57–91 [CR] — https://doi.org/10.1257/app.20170299 — 가계 사업과 소비에 대한 효과는 "unlikely to be transformative and may be negligible"이고, 관찰된 변이의 약 60%가 표집 잡음이다 [초록] — https://ideas.repec.org/a/aea/aejapp/v11y2019i1p57-91.html . 권 9 6장의 배너지–칼런–진먼(2015) 여섯 실험과 같은 자료를 이 장의 방법으로 다시 읽는다. 장 사이의 가장 좋은 다리다.
- 한국 자료: 지역별고용조사 시군구 고용률. KOSIS DT_1ES3A03_A01S가 시군구 고용률과 상대표준오차를 함께 준다(2013~2026, 5절). 상대표준오차로 각 시군구의 표집 분산을 바로 얻으므로 미시자료 없이 경험적 베이즈 축소를 할 수 있다(추론).

#### 16장. 마르코프 연쇄와 소득 이동
- 설계: 전이 행렬, 정상 분포, 에르고드, 둘째 고윳값, 분위 행렬의 정상 분포가 균등이라는 점, 숄록스, KLIPS, 소득이동통계, CHKS. 판정: 유지하되 추정의 절을 더한다.
- 서지. Shorrocks (1978), "The Measurement of Mobility," *Econometrica* 46(5): 1013–1024 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/1911433 . Chetty, Hendren, Kline and Saez (2014), "Where is the Land of Opportunity? The Geography of Intergenerational Mobility in the United States," *QJE* 129(4): 1553–1623 [CR] — https://doi.org/10.1093/qje/qju022 .
- 더할 것(추론). 전이 확률의 최대우도(칸의 수를 행의 합으로 나눈 것)와 그 표준오차(다항 분포), 측정 오차와 일시 소득이 이동성을 부풀린다는 점(권 9 4장의 감쇠와 같은 구조). 이 장이 작업 5에 있으므로 '추정한 전이 행렬은 얼마나 정확한가'가 측정의 질문이 되어야 한다.
- 한국 자료: KLIPS, 소득이동통계. KLIPS 1~27차(2024년 조사까지, 무료 가입, 98·09·18 표본, 가구 가중치 `w**h`)로 5분위 전이 행렬을 추정한다. 소득이동통계 미시자료는 인가용만이고 2024년 파일은 이용센터 전용이다. KOSIS 집계표 DT_IMEMIA001(소득분위 이동 분포)과 DT_IMEMID001·002(하위·상위 20% 이동성)를 KLIPS 추정치와 견주는 연습으로 바꾼다(5절). 설계의 '통계청은 … 공표한다'는 '국가데이터처는 … 공표한다'로 고친다.
### Inferences
- 1~6장(작업 2)은 뼈대를 바꿀 필요가 없다. 더할 정리는 모두 '한 쪽 분량의 유도'로 쓸 수 있는 크기다(셈, 변환, 전체 분산, 이변량 정규의 조건부 기대, 슬러츠키, 델타 방법). 이 정리들은 권 9의 첫 세 장이 증명 없이 쓰게 될 것들이므로, 권 5가 맡지 않으면 시리즈 어디에서도 증명되지 않는다.
- 7~16장(작업 5)은 '측정의 기초'라는 몫에 비해 꼬리와 입자에 기울었다. 그 장들은 2부(서로 다르고 연결된)와 이어지는 이 시리즈만의 내용이므로 지우지 않고 압축한다(7·8장 병합). 대신 경제통계학 과목이 기본으로 가르치는 표본조사와 두 표본 검정을 넣는다. 한국 독자가 이 책을 경제통계학의 대체 교재로 읽게 된다는 점(1절)에서 이 둘이 빠지면 대체가 되지 않는다.
- 12장(다중 검정과 출판 편의)은 읽은 강좌와 교재 어디에도 없는 내용이다(1절). 이 시리즈가 앞서는 자리이므로 2016~2022년의 수치(하비–류–주의 t > 3, 브로되르 등의 10~20%, 이오아니디스 등의 검정력 18%, 델라비냐–리노스의 8.7%p 대 1.4%p)를 넣어 장을 강하게 만든다.

#### 빠진 주제
1. 모수적 분포족(베르누이, 이항, 포아송, 균등, 지수, 정규)과 정규 파생 분포(χ², t, F).
2. 연속 사상 정리, 슬러츠키 정리, 델타 방법, 베리–에센.
3. 전체 분산의 법칙과 이변량 정규의 선형 조건부 기대.
4. 표본조사: 층화, 집락, 가중치, 설계 효과, 무응답.
5. 분포의 비모수 추정: 히스토그램, 커널 밀도, Q–Q 그림.
6. 두 표본 평균·비율의 검정, 검정력 함수와 최소 검출 효과.
7. 과적합, 표본 분할, 교차검증(권 9 DML의 전제).
8. 군집·와일드 부트스트랩(권 9 3·9장의 전제).
9. 설계 기반 불확실성과 네이만 분산.
10. 경험적 베이즈의 구간, 순위의 추론, 승자의 저주.
11. (선택) 기계학습 예측을 측정치로 쓸 때의 추론: Angelopoulos, Bates, Fannjiang, Jordan and Zrnic (2023), "Prediction-Powered Inference," *Science* 382(6671): 669–674 [CR] — https://doi.org/10.1126/science.adi6000 . 2026년 학부생이 대형 언어 모형으로 만든 분류값을 회귀에 넣는 일이 흔해졌다는 판단에서 넣는 후보이며, 학부 교재에 들어왔다는 근거는 찾지 못했다.

#### 고칠 장
- 3장: 분포족의 표, 변환, 분위수, 공분산 행렬을 본문으로.
- 4장: 전체 분산의 법칙, 이변량 정규. 최량 선형 예측의 증명을 권 5와 권 9 1장 가운데 한 곳으로.
- 6장: 슬러츠키, 델타 방법, χ²·t·F.
- 7장 + 8장: 합친다(A안). 커널 밀도와 Q–Q 그림을 더한다. 한국 선행 연구(Kang and Eum, *Singapore Economic Review* 70(07))를 증거에 넣는다.
- 새 장(9장 자리): 표본조사.
- 10장: 평균·비율·분산의 추정과 베르누이 최대우도를 앞에.
- 11장: 두 표본 검정과 MDE를 앞에. p값 해석의 세 문헌(ASA 2016, 임번스 2021, 아바디 2020).
- 12장: 2016~2022년의 수치, 표본 분할과 교차검증. 브로되르 등(2016)의 서술을 '문턱 바로 아래의 빈 곳'에서 'p값 0.10~0.25 구간의 빈 곳'으로 고친다(초록 기준).
- 13장: 군집·와일드 부트스트랩.
- 14장: 네이만 분산, 설계 기반 불확실성.
- 15장: 축소 구간, 순위 추론, 승자의 저주, 위계 모형(미거 2019).
- 16장: 전이 행렬의 추정과 표준오차, 측정 오차.
- 참조 오류: 10장의 '다시 나온다'에 '확률과 통계 11장(표본과 추정)'이 있는데 그런 장은 없다(`docs/books/05-probability.md` 149행). 같은 문구가 `docs/books/08-macro.md` 78행에도 있다. 표본조사 장을 넣으면 그 장을 가리키도록 고치고, 넣지 않으면 10장(추정)으로 고친다.

### Gaps
- 경제학과 학부의 경제통계학 강의계획서(서울대 212.204, 고려대 ECON174)를 구하지 못해, 한국 학부 과정이 표본조사와 두 표본 검정을 실제로 가르치는지는 과목 개요로만 추정했다.
- 브라이어(1950), 맨스키(2004), 코이비온–고로드니첸코(2015), 서튼(1997), 디조반니–레브첸코–메장(2014), 앤더슨–홀트(1997), 나겔(1995)은 이번 Crossref 검색에서 원 논문을 찾지 못했거나 대조하지 않았다.
- 카메러 등(2016)의 재현 비율은 초록 전문을 열지 못해 확인하지 못했다.

## 3. 권 9 계량경제학: 장마다 무엇이 들어가야 하는가

### Takeaway
권 9 설계는 설계 우선 순서이고, 장마다 고전 논문과 한국 자료를 짝지은 점에서 2026년 교재로서 뼈대가 맞다. 부족한 것은 2018년 이후 실무의 기준이다. 시차 도입 이중차분과 사건 연구, 약한 도구의 tF와 앤더슨–루빈, 회귀불연속의 편의 보정 구간, 군집의 판단 규칙이 각 장에 들어가야 하고, 무교란성 아래의 방법(매칭, 성향점수, DML)과 합성 통제는 장이 필요하다. 교과서 순서의 강좌가 공통으로 다루는 이항 결과 변수, 패널의 기초, 시계열 회귀의 HAC와 단위근, 예측 평가도 설계에 집이 없다. 제안은 15장을 17장으로 늘리는 것이다(6절).

### Cited Findings
아래 각 장의 '설계'는 `docs/books/09-metrics.md`의 '다루는 법'을 줄인 것이고, '더할 것'은 확인한 문헌에 근거한 제안이다. [CR]은 Crossref 대조, [초록]은 초록 확인이다.

#### 1장. 회귀는 조건부 평균이다
- 설계: 최소제곱 기울기, 조건부 기대의 최량 근사, 잔차와 R², E[ε | x] = 0, 하우스호퍼–샤피로의 추첨된 이전 금액, 가계동향조사의 소비 회귀. 판정: 유지.
- 서지. Haushofer and Shapiro (2016), "The Short-Term Impact of Unconditional Cash Transfers to the Poor: Experimental Evidence from Kenya," *QJE* 131(4): 1973–2042 [CR] — https://doi.org/10.1093/qje/qjw025 . 정오표가 *QJE* 132(4): 2057–2060 (2017)에 있다 [CR] — https://doi.org/10.1093/qje/qjx039 . 이 장이 수치를 쓰면 정오표 뒤의 값을 쓴다.
- 더할 것(추론). 회귀 결과를 읽는 법을 먼저 쓴다(계수, 표준오차, 산점도와 이분 산점도 binned scatter). Békés–Kézdi는 회귀 전에 자료 정리와 기술 통계에 여러 장을 쓴다(1절 TOC). 권 5가 기술 통계를 다루지 않으므로 이 장의 첫 절이 그 몫을 진다.

#### 2장. 다중회귀: 다른 원인을 고정한다
- 설계: (XᵀX)⁻¹Xᵀy, 사영, FWL, 로그, 더미, 상호작용, 젠슨–밀러. 판정: 유지하되 이항 결과 변수를 더한다.
- 서지. Jensen and Miller (2008), "Giffen Behavior and Subsistence Consumption," *AER* 98(4): 1553–1577 [CR] — https://doi.org/10.1257/aer.98.4.1553 .
- 더할 것. 이항 결과 변수: 선형확률모형, 로짓과 프로빗, 한계 효과. Stock–Watson 4판과 Wooldridge 8판은 이항 결과 변수에 장을 둔다(1절 TOC). 설계에서 로짓은 권 13(화폐금융론, 위기 예측)과 권 16(산업조직론, 로짓 수요)에 처음 나오며 권 9에는 없다(`docs/books/13-banking.md`, `16-io.md`를 grep으로 확인). 다중회귀의 함수 형태 절에 선형확률모형을 두고, 로짓의 최대우도는 권 5 10장에 맡긴다(추론).

#### 3장. 표준오차와 추론
- 설계: 구형 오차의 분산, 가우스–마르코프, t와 F, 화이트, 군집, 순열 검정, 오리건 실험, 검정력. 판정: 유지하되 군집의 판단 규칙을 바꾼다.
- 서지. Finkelstein et al. (2012), "The Oregon Health Insurance Experiment: Evidence from the First Year," *QJE* 127(3): 1057–1106 [CR] — https://doi.org/10.1093/qje/qjs020 . Baicker et al. (2013), "The Oregon Experiment — Effects of Medicaid on Clinical Outcomes," *NEJM* 368(18): 1713–1722 [CR] — https://doi.org/10.1056/NEJMsa1212321 .
- 더할 것. (a) 오차의 정규성 없이 큰 표본에서 성립하는 최소제곱의 일치성과 점근 정규성(권 5 6장의 슬러츠키와 델타 방법을 쓴다). (b) 언제 군집하는가: 표본이 군집으로 뽑혔거나 처치가 군집으로 배정되었을 때 군집하고, 그렇지 않으면 군집 표준오차는 지나치게 보수적일 수 있다. Abadie, Athey, Imbens and Wooldridge (2023), "When Should You Adjust Standard Errors for Clustering?," *QJE* 138(1): 1–35 [CR] — https://doi.org/10.1093/qje/qjac038 . (c) 군집이 적을 때: 와일드 군집 부트스트랩(Cameron, Gelbach and Miller 2008, *REStat* 90(3): 414–427 [CR] — https://doi.org/10.1162/rest.90.3.414 ; MacKinnon, Nielsen and Webb 2023, *J. Econometrics* 232(2): 272–299 [CR] — https://doi.org/10.1016/j.jeconom.2022.04.001). (d) 이중차분의 계열 상관: Bertrand, Duflo and Mullainathan (2004), "How Much Should We Trust Differences-in-Differences Estimates?," *QJE* 119(1): 249–275 [CR] — https://doi.org/10.1162/003355304772839588 . 무작위로 만든 가짜 법에서 5% 수준으로 유의한 '효과'가 최대 45%의 경우에 나왔다 [초록] — https://ideas.repec.org/a/oup/qjecon/v119y2004i1p249-275..html . 이 수치는 9장의 연습으로 재현할 수 있다. (e) '유의하지 않다'의 읽기: 오리건 임상 지표는 Abadie (2020, *AER: Insights* 2(2): 193–208 [CR])의 틀로 읽는다.

#### 4장. 누락 변수와 측정 오차
- 설계: β₁ + β₂δ, 그림 7.1, 감쇠, 고정효과의 첫 정의, 양손잡이 λ(β₁ + β₂δ), 애셴펠터–크루거. 판정: 유지하되 나쁜 통제와 패널의 기초를 더한다.
- 서지. Ashenfelter and Krueger (1994, "Estimates of the Economic Return to Schooling from a New Sample of Twins," *AER* 84(5))는 이번 Crossref 검색에서 나오지 않았다(JSTOR DOI만 있는 경우로 보인다. 서지 미확인).
- 더할 것. (a) 나쁜 통제: 처치 뒤에 정해지는 변수와 충돌 변수(collider)를 통제하면 편의가 생긴다. 권 1의 인과 그래프 장과 같은 언어로 쓴다(*The Effect*의 인과 그래프 장들, 1절 TOC). (b) 패널 자료의 기초: 개체 내 변환(within)과 1차 차분, 둘의 동치 조건(T = 2), 개체 단위 군집 표준오차, 고정효과가 측정 오차의 감쇠를 키운다는 점(그릴리커스). 한국에 한치록 『패널데이터강의』 4판(박영사 2024)이 따로 있을 만큼 패널은 표준 과정의 한 덩어리인데, 설계에는 패널의 장이 없다. KLIPS가 패널이므로 이 장의 한국 자료 연습을 개인 내 변화로 바꿀 수 있다.
- 한국 자료: KLIPS. KLIPS 1~27차. 1998년 표본은 2단계 층화 집락 계통 추출(조사구 1,000개, 조사구마다 5가구)이므로 군집 표준오차의 단위를 정할 수 있는지(조사구 식별자 공개 여부)는 이용자 안내서로 확인한다(5절). 해마다 전 차수가 다시 정리되므로 `version` 변수를 확인하고 결합한다.

#### 5장. 동시성
- 설계: 축약형, 기울기의 위치, 그림 7.2, 하벨모, 풀턴 어시장, 워킹과 라이트. 판정: 유지.
- 서지. Angrist, Graddy and Imbens (2000), "The Interpretation of Instrumental Variables Estimators in Simultaneous Equations Models with an Application to the Demand for Fish," *RES* 67(3): 499–527 [CR] — https://doi.org/10.1111/1467-937x.00141 .
- 한국 자료: 가락시장 반입량과 경락가격. KAMIS Open API(도·소매 가격)와 서울시농수산식품공사의 반입 물량 파일(공공데이터포털, 일별 CSV)이 있다. 배추의 반입량 파일이 따로 있는지와 가락시장 유통정보의 회원 전용 범위는 확인하지 못했다(5절).

#### 6장. 무작위 실험
- 설계: 잠재적 결과, 선택 편의, 균형표, 층화, 검정력, 외적 타당성, 데 멜 등, 배너지–칼런–진먼. 판정: 유지하되 실무의 다섯 가지를 더한다.
- 서지. de Mel, McKenzie and Woodruff (2008), "Returns to Capital in Microenterprises: Evidence from a Field Experiment," *QJE* 123(4): 1329–1372 [CR] — https://doi.org/10.1162/qjec.2008.123.4.1329 . Banerjee, Karlan and Zinman (2015), "Six Randomized Evaluations of Microcredit: Introduction and Further Steps," *AEJ: Applied* 7(1): 1–21 [CR] — https://doi.org/10.1257/app.20140287 .
- 더할 것. (a) 층화와 재무작위화: Bruhn and McKenzie (2009), "In Pursuit of Balance: Randomization in Practice in Development Field Experiments," *AEJ: Applied* 1(4): 200–232 [CR] — https://doi.org/10.1257/app.1.4.200 . (b) 기준선을 통제한 ANCOVA가 차분보다 검정력이 높다: McKenzie (2012), "Beyond Baseline and Follow-Up: The Case for More T in Experiments," *JDE* 99(2): 210–221 [CR] — https://doi.org/10.1016/j.jdeveco.2012.01.002 . (c) 탈락과 리의 한계: Lee (2009), "Training, Wages, and Sample Selection: Estimating Sharp Bounds on Treatment Effects," *RES* 76(3): 1071–1102 [CR] — https://doi.org/10.1111/j.1467-937x.2009.00536.x . (d) 여러 결과 변수: 권 5 12장의 앤더슨(2008) 지수와 FDR. (e) 사전 등록: Olken (2015, *JEP* 29(3): 61–80 [CR]). (f) 요인 설계에서 상호작용을 빼고 짧은 모형을 보고하면 추론이 틀린다: Muralidharan, Romero and Wüthrich (2025), "Factorial Designs, Model Selection, and (Incorrect) Inference in Randomized Experiments," *REStat* 107(3): 589–604 [CR] — https://doi.org/10.1162/rest_a_01317 . (g) 외적 타당성의 수치: DellaVigna and Linos (2022, *Econometrica* 90(1): 81–116)의 학술지 넛지 8.7%p와 넛지 조직 1.4%p [초록]. 위계 모형으로 여러 실험을 합치는 Meager (2019)는 권 5 15장과 잇는다.
- 한국 실험: 공개된 한국 무작위 실험 자료는 찾지 못했다. 서울 안심소득은 지원 500가구와 비교 1,000가구(2022), 지원 1,100가구와 비교 약 2,200가구(2023)로 설계되었으나 안내 페이지가 무작위라고 쓰지 않고 자료도 비공개다(5절). 이 장의 한국 연습은 '안심소득의 비교 집단이 무작위가 아니라면 무엇이 달라지는가'를 쓰는 반증 계획서로 둔다(추론).

#### 7장. 결론은 설정에 얼마나 민감한가
- 설계: 리머의 극단 한계, 랄론드, 오스터, 브로되르, 신뢰성 혁명, 사전 분석 계획. 판정: 유지하되 '관찰된 변수로 고정하는' 방법을 따로 세운다(아래 새 장).
- 서지. Leamer (1983, "Let's Take the Con Out of Econometrics," *AER* 73(1))와 LaLonde (1986, *AER* 76(4))는 Crossref 검색에서 원 논문이 나오지 않았다(JSTOR DOI, 미확인). Angrist and Pischke (2010), "The Credibility Revolution in Empirical Economics," *JEP* 24(2): 3–30 [CR] — https://doi.org/10.1257/jep.24.2.3 . Oster (2019), "Unobservable Selection and Coefficient Stability: Theory and Evidence," *JBES* 37(2): 187–204 [CR] — https://doi.org/10.1080/07350015.2016.1227711 . Hamermesh (2013), "Six Decades of Top Economics Publishing: Who and How?," *JEL* 51(1): 162–172 [CR] — https://doi.org/10.1257/jel.51.1.162 . 방법의 비율이 어떻게 바뀌었는지는 Currie, Kleven and Zwiers (2020), "Technology and Big Data Are Changing Economics: Mining Text to Track Methods," *AEA P&P* 110: 42–48 [CR] — https://doi.org/10.1257/pandp.20201058 이 NBER 논문의 문장을 세어 보인다.
- 더할 것. (a) 오스터를 넓힌 민감도 분석: Cinelli and Hazlett (2020), "Making Sense of Sensitivity: Extending Omitted Variable Bias," *JRSS B* 82(1): 39–67 [CR] — https://doi.org/10.1111/rssb.12348 . 견고성 값(robustness value) 하나로 '어떤 크기의 누락 변수가 결론을 뒤집는가'를 쓴다. 반증 조건의 문장과 형식이 같다. (b) 같은 연구 질문과 자료를 여러 연구자에게 준 실험: Huntington-Klein et al. (2021), "The Influence of Hidden Researcher Decisions in Applied Microeconomics," *Economic Inquiry* 59(3): 944–960 [CR] — https://doi.org/10.1111/ecin.12992 . 명세 곡선: Simonsohn, Simmons and Nelson (2020), "Specification Curve Analysis," *Nature Human Behaviour* 4(11): 1208–1214 [CR] — https://doi.org/10.1038/s41562-020-0912-z . 금융의 '비표준 오차'(Menkveld et al.)는 Crossref에 SSRN판만 나와 학술지판은 미확인. 극단 한계 분석을 현재의 도구로 바꾼 것이 명세 곡선이다(추론). (c) 부분 식별: 맨스키 한계(Manski 1990, *AER P&P* 80(2)은 Crossref 검색에서 나오지 않아 서지 미확인)와 리의 한계(Lee 2009 [CR], 6장). *The Effect* 2판이 부분 식별에 새 장을 두었다(canon_core.md, https://www.routledge.com/The-Effect-An-Introduction-to-Research-Design-and-Causality/Huntington-Klein/p/book/9781032580227). `next-series.md` 4.1절은 이 장을 빌린다고 적었으나 설계의 목차에는 부분 식별이 없다.

#### (새) 관찰된 변수로 고정한다: 매칭, 성향점수, 이중 기계학습
- 왜. 설계에는 선택이 관찰된 변수로만 일어난다는 가정(무교란성) 아래의 방법이 없다. 회귀(2장)는 있으나 공통 지지(overlap), 매칭, 성향점수 가중, 이중 강건 추정이 없고, 랄론드 자료를 다시 쓴 드헤지아–와바와 그 비판이 빠졌다. *The Effect*(매칭 장), *Mixtape*(매칭과 하위 분류 장), *Applied Causal Inference Powered by ML and AI*(DML 장들)는 모두 이것을 한 장 이상으로 다룬다(1절 TOC).
- 담을 것. 무교란성과 공통 지지, 성향점수 정리(로젠바움–루빈), 최근접 매칭과 그 편의, 역확률 가중, 이중 강건, 공통 지지가 얇을 때의 절단(Crump, Hotz, Imbens and Mitnik 2009, "Dealing with Limited Overlap in Estimation of Average Treatment Effects," *Biometrika* 96(1): 187–199 [CR] — https://doi.org/10.1093/biomet/asn055), 실무의 세 예(Imbens 2015, "Matching Methods in Practice: Three Examples," *JHR* 50(2): 373–419 [CR] — https://doi.org/10.3368/jhr.50.2.373), 고차원 통제의 선택: 이중 선택 라쏘(Belloni, Chernozhukov and Hansen 2014a, "Inference on Treatment Effects after Selection among High-Dimensional Controls," *RES* 81(2): 608–650 [CR] — https://doi.org/10.1093/restud/rdt044 ; 개관 2014b, *JEP* 28(2): 29–50 [CR] — https://doi.org/10.1257/jep.28.2.29), 이중/탈편향 기계학습과 교차 적합(Chernozhukov et al. 2018, "Double/Debiased Machine Learning for Treatment and Structural Parameters," *Econometrics Journal* 21(1): C1–C68 [CR] — https://doi.org/10.1111/ectj.12097). 예측과 인과의 구분은 Mullainathan and Spiess (2017), "Machine Learning: An Applied Econometric Approach," *JEP* 31(2): 87–106 [CR] — https://doi.org/10.1257/jep.31.2.87 .
- 증거. 랄론드 자료의 비실험 추정치를 성향점수로 실험 값에 가깝게 만든 Dehejia and Wahba (1999), "Causal Effects in Nonexperimental Studies: Reevaluating the Evaluation of Training Programs," *JASA* 94(448): 1053–1062 [CR] — https://doi.org/10.1080/01621459.1999.10473858 ; 후속 Dehejia and Wahba (2002), *REStat* 84(1): 151–161 [CR] — https://doi.org/10.1162/003465302317331982 . 그 결과가 표본의 선택에 민감하다는 Smith and Todd (2005), "Does Matching Overcome LaLonde's Critique of Nonexperimental Estimators?," *J. Econometrics* 125(1–2): 305–353 [CR] — https://doi.org/10.1016/j.jeconom.2004.04.011 . 예측 문제와 인과 문제의 구분: Kleinberg, Ludwig, Mullainathan and Obermeyer (2015), "Prediction Policy Problems," *AER P&P* 105(5): 491–495 [CR] — https://doi.org/10.1257/aer.p20151023 ; 개관 Athey and Imbens (2019), "Machine Learning Methods That Economists Should Know About," *Annual Review of Economics* 11: 685–725 [CR] — https://doi.org/10.1146/annurev-economics-080217-053433 . 7장의 '실험이 답을 알려 준 자리에서 관찰 자료의 방법을 채점한다'를 그대로 잇는다.
- 한국 자료(추론). KLIPS의 직업훈련 참여와 임금, 또는 청년패널의 취업 프로그램 참여. 한국 선행 연구로 서울시 청년수당의 이중 강건 이중차분 평가(고혜진·변금선·박민진 2024, 『한국사회복지학』 76(1): 231–257)가 있다(5절). 학생 연습은 KLIPS나 청년패널(YP2021 1~4차)의 직업훈련 참여와 임금으로 성향점수 매칭을 하고 공통 지지를 그리는 것이다(추론).

#### 8장. 도구변수
- 설계: 왈드 추정량, 2SLS, 비순응, 약한 도구(바운드 등, 스타이거–스톡), 배제 제약, 프랭클–로머와 로드리게스–로드릭. 판정: 유지하되 2022년 이후의 약한 도구 실무와 두 설계(이동–점유, 판사 배정)를 더한다.
- 서지. Frankel and Romer (1999), "Does Trade Cause Growth?," *AER* 89(3): 379–399 [CR] — https://doi.org/10.1257/aer.89.3.379 .
- 더할 것. (a) 약한 도구의 현재 기준: F > 10 규칙을 대신하는 tF 절차. Lee, McCrary, Moreira and Porter (2022), "Valid t-Ratio Inference for IV," *AER* 112(10): 3260–3290 [CR] — https://doi.org/10.1257/aer.20211063 . 초록: AER 논문 61편의 명세 4분의 1에서 보정한 표준오차가 통상의 2SLS 표준오차보다 5% 수준에서 최소 49%, 1% 수준에서 136% 크다 [초록] — https://www.aeaweb.org/articles?id=10.1257/aer.20211063 . 흔히 인용되는 '통상의 t 검정이 5% 크기를 지키려면 F > 104.7'이라는 문턱은 이 논문의 본문 수치로 알려져 있으나 이번에는 초록에서 확인하지 못했다(미확인). 이분산 아래의 유효 F: Montiel Olea and Pflueger (2013), "A Robust Test for Weak Instruments," *JBES* 31(3): 358–369 [CR] — https://doi.org/10.1080/00401706.2013.806694 . 앤더슨–루빈 구간과 실무 개관: Andrews, Stock and Sun (2019), "Weak Instruments in Instrumental Variables Regression: Theory and Practice," *Annual Review of Economics* 11: 727–753 [CR] — https://doi.org/10.1146/annurev-economics-080218-025643 . 하나의 도구의 편의와 포함률: Angrist and Kolesár (2024), "One Instrument to Rule Them All: The Bias and Coverage of Just-ID IV," *J. Econometrics* 240(2): 105398 [CR] — https://doi.org/10.1016/j.jeconom.2022.12.012 . 실무 지침: Keane and Neal (2023), "Instrument Strength in IV Estimation and Inference: A Guide to Theory and Practice," *J. Econometrics* 235(2): 1625–1653 [CR] — https://doi.org/10.1016/j.jeconom.2022.12.009 . (b) 이동–점유(Bartik) 도구: Goldsmith-Pinkham, Sorkin and Swift (2020), "Bartik Instruments: What, When, Why, and How," *AER* 110(8): 2586–2624 [CR] — https://doi.org/10.1257/aer.20181047 (점유가 외생이라는 해석); Borusyak, Hull and Jaravel (2022), "Quasi-Experimental Shift-Share Research Designs," *RES* 89(1): 181–213 [CR] — https://doi.org/10.1093/restud/rdab030 (충격이 외생이라는 해석); 표준오차는 Adão, Kolesár and Morales (2019), "Shift-Share Designs: Theory and Inference," *QJE* 134(4): 1949–2010 [CR] — https://doi.org/10.1093/qje/qjz025 ; 학부 수준의 안내는 Borusyak, Hull and Jaravel (2025), "A Practical Guide to Shift-Share Instruments," *JEP* 39(1): 181–204 [CR] — https://doi.org/10.1257/jep.20231370 . 본보기 응용: Autor, Dorn and Hanson (2013), "The China Syndrome," *AER* 103(6): 2121–2168 [CR] — https://doi.org/10.1257/aer.103.6.2121 . 권 15(노동경제학)가 이 도구를 쓰므로 정의와 식별 가정은 이 장이 맡는다. (c) 판사(심사관) 배정 설계: Frandsen, Lefgren and Leslie (2023), "Judging Judge Fixed Effects," *AER* 113(1): 253–277 [CR] — https://doi.org/10.1257/aer.20201860 . 판사 배정의 본보기 응용: Dobbie, Goldin and Yang (2018), "The Effects of Pretrial Detention on Conviction, Future Crime, and Employment: Evidence from Randomly Assigned Judges," *AER* 108(2): 201–240 [CR] — https://doi.org/10.1257/aer.20161503 . 초기 약한 도구 문헌: Bound, Jaeger and Baker (1995), *JASA* 90(430): 443–450 [CR] — https://doi.org/10.1080/01621459.1995.10476536 ; Staiger and Stock (1997), *Econometrica* 65(3): 557– [CR] — https://doi.org/10.2307/2171753 . 지리 도구 비판: Rodríguez and Rodrik (2000), *NBER Macroeconomics Annual* 15: 261–325 [CR] — https://doi.org/10.1086/654419 . (d) 도구가 여럿일 때 2SLS가 무엇을 재는가: Mogstad, Torgovitsky and Walters (2021), *AER* 111(11): 3663–3698 [CR] — https://doi.org/10.1257/aer.20190221 .
- 한국 자료: 관세청 수출입무역통계. 관세청 수출입무역통계의 접근 조건은 이번에 확인하지 못했다.

#### 9장. 이중차분
- 설계: 2×2, 양방향 고정효과, 사건 연구 한 문장, 굿맨-베이컨과 드셰즈마르탱–돌트푀유의 음의 가중치 한 문장, 평행 추세, 카드–크루거, 쳉기즈 등, 2018년 최저임금. 판정: 두 장으로 나눈다(아래 새 장).
- 서지. Card and Krueger (1994, *AER* 84(4))의 원 논문은 Crossref 검색에서 나오지 않았고(JSTOR DOI로 보임, 서지 미확인), 2000년 답글 Card and Krueger (2000), *AER* 90(5): 1397–1420 [CR] — https://doi.org/10.1257/aer.90.5.1397 과 뉴마크–와셔의 반론 *AER* 90(5): 1362–1396 [CR] — https://doi.org/10.1257/aer.90.5.1362 이 나왔다. 반론과 답글을 같은 장에서 읽히면 '같은 자료(급여 기록 대 전화 조사)가 다른 결론을 낸다'는 7·8장의 주제가 최저임금으로 이어진다(추론). Cengiz, Dube, Lindner and Zipperer (2019), "The Effect of Minimum Wages on Low-Wage Jobs," *QJE* 134(3): 1405–1454 [CR] — https://doi.org/10.1093/qje/qjz014 . 1979~2016년 주 최저임금 인상 138건에서 인상 뒤 5년 동안 저임금 일자리의 총수는 "remained essentially unchanged" [초록] — https://ideas.repec.org/a/oup/qjecon/v134y2019i3p1405-1454..html .
- 이 장에 남길 것. 2×2의 식별, 평행 추세의 함수 형태 의존(Roth and Sant'Anna 2023, "When Is Parallel Trends Sensitive to Functional Form?," *Econometrica* 91(2): 737–747 [CR] — https://doi.org/10.3982/ecta19402), 공변량이 있는 이중 강건 이중차분(Sant'Anna and Zhao 2020, *J. Econometrics* 219(1): 101–122 [CR] — https://doi.org/10.1016/j.jeconom.2020.06.003), 처치 강도가 연속인 노출도 설계(한국 2018년 최저임금의 지역·업종별 영향률). 연속 처치의 해석 문제는 Callaway, Goodman-Bacon and Sant'Anna (2024), "Event Studies with a Continuous Treatment," *AEA P&P* 114: 601–605 [CR] — https://doi.org/10.1257/pandp.20241047 . 같은 저자들의 긴 논문 'Difference-in-Differences with a Continuous Treatment'의 학술지 게재 여부는 이번에 확인하지 못했다(미확인). 양방향 고정효과를 문두크 회귀로 다시 쓴 Wooldridge (2025), "Two-Way Fixed Effects, the Two-Way Mundlak Regression, and Difference-in-Differences Estimators," *Empirical Economics* 69(5): 2545–2587 [CR] — https://doi.org/10.1007/s00181-025-02807-z 는 9장과 새 장 사이의 다리다(한치록의 패널 용어와 맞추기 쉽다, 추론). 처치 집단이 적을 때의 추론: Conley and Taber (2011), *REStat* 93(1): 113–125 [CR] — https://doi.org/10.1162/rest_a_00049 ; Ferman and Pinto (2019), *REStat* 101(3): 452–467 [CR] — https://doi.org/10.1162/rest_a_00759 . 실무 안내서: Baker, Callaway, Cunningham, Goodman-Bacon and Sant'Anna (2026), "Difference-in-Differences Designs: A Practitioner's Guide," *JEL* 64(2): 498–557, DOI 10.1257/jel.20251650 — https://econpapers.repec.org/RePEc:aea:jeclit:v:64:y:2026:i:2:p:498-557 ; arXiv 2503.13323 — https://arxiv.org/abs/2503.13323v3 ; 자료와 코드 — https://psantanna.com/JEL-DiD/ . 이 안내서는 메디케이드 확대와 사망률을 하나의 예로 끝까지 끌고 간다. 권 9의 장 안 예제 구성의 본보기가 된다.
- 한국 자료와 정책: 2017년 6,470원, 2018년 7,530원(+16.4%), 2019년 8,350원(+10.9%), 2020년 8,590원(+2.87%)(최저임금위원회). 국내 연구는 설계에 따라 갈린다. 홍민기(2019)는 평행 추세 모형에서 고용 감소, 집단별 추세를 허용한 요인 모형에서 효과 없음을 보였고, 황선웅(2019)은 김대일·이정민(2019)의 코호트 셀 노출도 설계에서 20~24세를 넣고 연령으로 묶으면 음의 효과가 유의하지 않음을 보였다. Ahn (2024, *Labour Economics* 88)은 산업별 영향률로 고용주 자영업자의 퇴출률 상승을 추정했다(서지는 5절). 경제활동인구조사 공공용 파일에는 지역이 없으므로 지역 노출도는 지역별고용조사 A형으로 만들거나 코호트 셀로 만든다. 설계가 쓰는 '고용형태별근로실태조사'는 2026-06-16에 '고용형태별노동실태조사'로 이름이 바뀌었고 공공용은 29항목 총괄 파일이다.

#### (새) 시차 도입과 사건 연구: 처치 시점이 단위마다 다를 때
- 왜. 처치 시점이 다른 정책(규모별 단계 도입, 지역별 도입)이 한국 정책 평가의 흔한 형태이고, 2021년 이후 이 경우의 양방향 고정효과가 무엇을 재는지에 관한 결과가 학부 교재(*The Remix*, *The Effect* 2판)와 실무 안내서(Baker et al. 2026)로 들어왔다. 설계는 이것을 9장의 한 문장으로만 둔다.
- 담을 것. (a) 분해: Goodman-Bacon (2021), "Difference-in-Differences with Variation in Treatment Timing," *J. Econometrics* 225(2): 254–277 [CR] — https://doi.org/10.1016/j.jeconom.2021.03.014 ; de Chaisemartin and D'Haultfœuille (2020), "Two-Way Fixed Effects Estimators with Heterogeneous Treatment Effects," *AER* 110(9): 2964–2996 [CR] — https://doi.org/10.1257/aer.20181169 (초록: 양방향 고정효과는 집단·시기별 처치 효과의 가중 합이고 가중치가 음일 수 있으며, 그래서 모든 효과가 양이어도 계수가 음일 수 있다 [초록] — https://www.aeaweb.org/articles?id=10.1257/aer.20181169). (b) 대안 추정량: Callaway and Sant'Anna (2021), "Difference-in-Differences with Multiple Time Periods," *J. Econometrics* 225(2): 200–230 [CR] — https://doi.org/10.1016/j.jeconom.2020.12.001 ; Sun and Abraham (2021), "Estimating Dynamic Treatment Effects in Event Studies with Heterogeneous Treatment Effects," *J. Econometrics* 225(2): 175–199 [CR] — https://doi.org/10.1016/j.jeconom.2020.09.006 ; Borusyak, Jaravel and Spiess (2024), "Revisiting Event-Study Designs: Robust and Efficient Estimation," *RES* 91(6): 3253–3285 [CR] — https://doi.org/10.1093/restud/rdae007 ; 국소 투영 이중차분: Dube, Girardi, Jordà and Taylor (2025), "A Local Projections Approach to Difference-in-Differences," *J. Applied Econometrics* 40(7): 741–758 [CR] — https://doi.org/10.1002/jae.70000 . (c) 사건 연구 그림과 사전 추세: Freyaldenhoven, Hansen and Shapiro (2019), "Pre-Event Trends in the Panel Event-Study Design," *AER* 109(9): 3307–3338 [CR] — https://doi.org/10.1257/aer.20180609 ; 사전 검정 뒤의 추정치가 치우친다는 Roth (2022), "Pretest with Caution: Event-Study Estimates after Testing for Parallel Trends," *AER: Insights* 4(3): 305–322 [CR] — https://doi.org/10.1257/aeri.20210236 ; 평행 추세가 어느 정도 깨져도 결론이 남는지 묻는 Rambachan and Roth (2023), "A More Credible Approach to Parallel Trends," *RES* 90(5): 2555–2591 [CR] — https://doi.org/10.1093/restud/rdad018 . 이것이 이 책의 '반증 조건'을 수치로 바꾸는 가장 직접적인 도구다(추론). (d) 개관: Roth, Sant'Anna, Bilinski and Poe (2023), "What's Trending in Difference-in-Differences? A Synthesis of the Recent Econometrics Literature," *J. Econometrics* 235(2): 2218–2244 [CR] — https://doi.org/10.1016/j.jeconom.2023.03.008 ; de Chaisemartin and D'Haultfœuille (2023), "Two-Way Fixed Effects and Differences-in-Differences with Heterogeneous Treatment Effects: A Survey," *Econometrics Journal* 26(3): C1–C30 [CR] — https://doi.org/10.1093/ectj/utac017 ; 실무 논문들이 얼마나 바뀌는지: Baker, Larcker and Wang (2022), "How Much Should We Trust Staggered Difference-in-Differences Estimates?," *JFE* 144(2): 370–395 [CR] — https://doi.org/10.1016/j.jfineco.2022.01.004 . (e) 비교할 단위가 하나뿐일 때: 합성 통제(Abadie and Gardeazabal 2003, "The Economic Costs of Conflict: A Case Study of the Basque Country," *AER* 93(1): 113–132 [CR] — https://doi.org/10.1257/000282803321455188 ; 독일 통일의 예 Abadie, Diamond and Hainmueller 2015, *AJPS* 59(2): 495–510 [CR] — https://doi.org/10.1111/ajps.12116 ; Abadie, Diamond and Hainmueller 2010, "Synthetic Control Methods for Comparative Case Studies: Estimating the Effect of California's Tobacco Control Program," *JASA* 105(490): 493–505 [CR] — https://doi.org/10.1198/jasa.2009.ap08746 ; 실무 조건은 Abadie 2021, "Using Synthetic Controls: Feasibility, Data Requirements, and Methodological Aspects," *JEL* 59(2): 391–425 [CR] — https://doi.org/10.1257/jel.20191450), 합성 이중차분(Arkhangelsky, Athey, Hirshberg, Imbens and Wager 2021, "Synthetic Difference-in-Differences," *AER* 111(12): 4088–4118 [CR] — https://doi.org/10.1257/aer.20190159), 보강 합성 통제(Ben-Michael, Feller and Rothstein 2021, *JASA* 116(536): 1789–1803 [CR] — https://doi.org/10.1080/01621459.2021.1929245), 추론(Chernozhukov, Wüthrich and Zhu 2021, *JASA* 116(536): 1849–1864 [CR] — https://doi.org/10.1080/01621459.2021.1920957 ; Cattaneo, Feng and Titiunik 2021, *JASA* 116(536): 1865–1880 [CR] — https://doi.org/10.1080/01621459.2021.1979561). 합성 통제는 내용이 많아 이 새 장의 절로 둘지 독립 장으로 둘지 정해야 한다(아래 '고칠 장').
- 한국 정책: 주 40시간(2004-07-01부터 1,000인 이상에서 단계 적용; Hamermesh, Kawaguchi and Lee 2017, *JJIE* 44: 1–12는 KLIPS로 재현 가능), 주 52시간(2018-07-01에 300인 이상부터; 이준민·홍지훈 2021, 『한국경제연구』 39(3): 35–65), 정년 60세(최형재 2024, 『산업관계연구』 34(2): 83–107), 아동수당(2018년 9월 도입; 이래혁·남재현 2020, 『한국아동복지학』 69(3): 27–56, 가계동향조사로 재현 가능). 서지와 확인 범위는 5절. 50~299인과 5~49인의 적용일은 법령 원문으로 확인하지 못했다. 규모별 시차 도입은 기업이 규모를 조정해 적용을 늦출 수 있으므로 문턱 아래의 집적을 회귀불연속 장과 함께 점검한다(추론).

#### 10장. 회귀불연속
- 설계: 날카로운·퍼지, 국소 선형, IK 대역폭, 매크래리, 마이모니데스 규칙과 그 재연구. 판정: 유지하되 추론의 기준을 2014년 이후로 바꾼다.
- 서지. Angrist and Lavy (1999), *QJE* 114(2): 533–575 [CR] — https://doi.org/10.1162/003355399556061 . Angrist, Lavy, Leder-Luis and Shany (2019), "Maimonides' Rule Redux," *AER: Insights* 1(3): 309–324 [CR] — https://doi.org/10.1257/aeri.20180120 . Hahn, Todd and van der Klaauw (2001), *Econometrica* 69(1): 201–209 [CR] — https://doi.org/10.1111/1468-0262.00183 . Imbens and Kalyanaraman (2012), *RES* 79(3): 933–959 [CR] — https://doi.org/10.1093/restud/rdr043 . McCrary (2008), *J. Econometrics* 142(2): 698–714 [CR] — https://doi.org/10.1016/j.jeconom.2007.05.005 . 선거의 근소한 승리를 쓰는 고전: Lee (2008), "Randomized Experiments from Non-Random Selection in U.S. House Elections," *J. Econometrics* 142(2): 675–697 [CR] — https://doi.org/10.1016/j.jeconom.2007.05.004 .
- 고칠 것. (a) 대역폭을 MSE 최적으로 고른 점추정에 통상의 구간을 붙이면 포함률이 낮다. 편의를 보정하고 그 분산까지 반영한 견고한 구간이 현재 기준이다: Calonico, Cattaneo and Titiunik (2014), "Robust Nonparametric Confidence Intervals for Regression-Discontinuity Designs," *Econometrica* 82(6): 2295–2326 [CR] — https://doi.org/10.3982/ecta11757 ; 소프트웨어 rdrobust, *R Journal* 7(1) (2015) [CR] — https://doi.org/10.32614/rj-2015-004 . (b) 고차 다항식을 쓰지 않는다: Gelman and Imbens (2019), "Why High-Order Polynomials Should Not Be Used in Regression Discontinuity Designs," *JBES* 37(3): 447–456 [CR] — https://doi.org/10.1080/07350015.2017.1366909 . (c) 밀도 검정은 국소 다항 밀도 추정으로: Cattaneo, Jansson and Ma (2020), "Simple Local Polynomial Density Estimators," *JASA* 115(531): 1449–1455 [CR] — https://doi.org/10.1080/01621459.2019.1635480 . (d) 달리는 변수가 이산일 때(나이, 학생 수): Kolesár and Rothe (2018), *AER* 108(8): 2277–2304 [CR] — https://doi.org/10.1257/aer.20160945 . 마이모니데스 규칙의 등록 학생 수가 바로 이산 변수다. (e) 공변량: Calonico, Cattaneo, Farrell and Titiunik (2019), *REStat* 101(3): 442–451 [CR] — https://doi.org/10.1162/rest_a_00760 . (f) 개관: Cattaneo and Titiunik (2022), "Regression Discontinuity Designs," *Annual Review of Economics* 14: 821–851 [CR] — https://doi.org/10.1146/annurev-economics-051520-021409 ; Lee and Lemieux (2010), *JEL* 48(2): 281–355 [CR] — https://doi.org/10.1257/jel.48.2.281 ; Imbens and Lemieux (2008), *J. Econometrics* 142(2): 615–635 [CR] — https://doi.org/10.1016/j.jeconom.2007.05.001 . 캐타네오–이드로보–티티우닉의 케임브리지 엘리먼츠 두 권(기초 2020, 확장 2024)은 이번 세션에서 웹 검색 한도 때문에 서지를 확인하지 못했다(미확인). (g) 문턱의 이웃: 기울기만 꺾이는 회귀 굴절(Card, Lee, Pei and Weber 2015, "Inference on Causal Effects in a Generalized Regression Kink Design," *Econometrica* 83(6): 2453–2483 [CR] — https://doi.org/10.3982/ecta11224)과 세율 굴절점의 집적(bunching). MSE 최적 대역폭과 견고한 구간에 맞는 대역폭의 구분은 Calonico, Cattaneo and Farrell (2020), *Econometrics Journal* 23(2): 192–210 [CR] — https://doi.org/10.1093/ectj/utz022 . Kleven (2016), "Bunching," *Annual Review of Economics* 8: 435–464 [CR] — https://doi.org/10.1146/annurev-economics-080315-015234 ; Saez (2010), "Do Taxpayers Bunch at Kink Points?," *AEJ: Policy* 2(3): 180–212 [CR] — https://doi.org/10.1257/pol.2.3.180 . 권 14(공공경제학)의 미를리스 장이 사에즈를 쓰므로(`14-public.md` 177행), 집적의 측정은 이 장이 맡는다.
- 한국 문턱: 기초연금 65세 문턱의 국소 무작위화 회귀불연속(오종석 2023, KLoSA 7차, 학생이 재현 가능), 장애인 고용의무의 50인·100인 문턱(임예직 2026, 『한국사회복지학』 78(2): 65–92), 근로장려세제의 점증·평탄·점감 구간(신우리·송헌재 2018, 『시장경제연구』 47(1): 61–89; 굴절과 집적의 후보). 학급 규모의 문턱은 학교알리미의 학년별·학급별 학생 수(OpenAPI, 요청 제한 없음)로 그릴 수 있고, 설계가 쓰는 KESS는 접속되지 않아 확인하지 못했다(5절). 연령(개월)과 학생 수는 이산 달리는 변수이므로 콜레사르–로테(2018)의 추론이 필요하다(추론).

#### 11장. 서로 다른 효과
- 설계: LATE, 문턱의 효과, 분위 처치 효과, 로이, 세 설계의 비교, 비틀러–겔바크–호인스. 판정: 유지하되 회귀의 가중치와 기계학습의 이질성을 더한다.
- 서지. Imbens and Angrist (1994), *Econometrica* 62(2): 467–475 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/2951620 . Angrist, Imbens and Rubin (1996), *JASA* 91(434): 444–455 [CR] — https://doi.org/10.1080/01621459.1996.10476902 . Bitler, Gelbach and Hoynes (2006), *AER* 96(4): 988–1012 [CR] — https://doi.org/10.1257/aer.96.4.988 .
- 더할 것. (a) 효과가 다를 때 최소제곱 계수의 가중치: Słoczyński (2022), "Interpreting OLS Estimands When Treatment Effects Are Heterogeneous: Smaller Groups Get Larger Weights," *REStat* 104(3): 501–509 [CR] — https://doi.org/10.1162/rest_a_00953 ; 여러 처치를 한 회귀에 넣을 때의 오염 편의: Goldsmith-Pinkham, Hull and Kolesár (2024), "Contamination Bias in Linear Regressions," *AER* 114(12): 4015–4051 [CR] — https://doi.org/10.1257/aer.20221116 . (b) 한계 처치 효과와 외삽: Heckman and Vytlacil (2005), *Econometrica* 73(3): 669–738 [CR] — https://doi.org/10.1111/j.1468-0262.2005.00594.x ; Mogstad and Torgovitsky (2018), *Annual Review of Economics* 10: 577–613 [CR] — https://doi.org/10.1146/annurev-economics-101617-041813 . (c) 기계학습으로 이질성 찾기: Wager and Athey (2018), "Estimation and Inference of Heterogeneous Treatment Effects using Random Forests," *JASA* 113(523): 1228–1242 [CR] — https://doi.org/10.1080/01621459.2017.1319839 ; Chernozhukov, Demirer, Duflo and Fernández-Val (2025), "Fisher–Schultz Lecture: Generic Machine Learning Inference on Heterogeneous Treatment Effects in Randomized Experiments," *Econometrica* 93(4): 1121–1164 [CR] — https://doi.org/10.3982/ecta19303 . (d) 누구를 처치할 것인가: Kitagawa and Tetenov (2018), "Who Should Be Treated? Empirical Welfare Maximization Methods for Treatment Choice," *Econometrica* 86(2): 591–616 [CR] — https://doi.org/10.3982/ecta13288 . (e) 분위 회귀와 분포 효과: Koenker and Bassett (1978), "Regression Quantiles," *Econometrica* 46(1): 33– [CR] — https://doi.org/10.2307/1913643 ; 여러 실험의 분포 효과를 위계 모형으로 합친 Meager (2022), *AER* 112(6): 1818–1847 [CR] — https://doi.org/10.1257/aer.20181811 . (f) 설계 논쟁: Deaton (2010), *JEL* 48(2): 424–455 [CR] — https://doi.org/10.1257/jel.48.2.424 ; Imbens (2010), "Better LATE Than Nothing," *JEL* 48(2): 399–423 [CR] — https://doi.org/10.1257/jel.48.2.399 . 이 장의 긴장('하나가 틀렸다'와 '셋 다 맞다')을 학계의 실제 논쟁으로 보인다.

#### 12장. 연결된 단위
- 설계: 간섭, 2단계 배정, 반사 문제, 연결망 측도, 정확 검정, 미겔–크레머와 재분석, BCDJ. 판정: 유지.
- 서지. Miguel and Kremer (2004), *Econometrica* 72(1): 159–217 [CR] — https://doi.org/10.1111/j.1468-0262.2004.00481.x . Manski (1993), *RES* 60(3): 531–542 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/2298123 . Athey, Eckles and Imbens (2018), "Exact p-Values for Network Interference," *JASA* 113(521): 230–240 [CR] — https://doi.org/10.1080/01621459.2016.1241178 . Banerjee, Chandrasekhar, Duflo and Jackson (2013), "The Diffusion of Microfinance," *Science* 341(6144): 1236498 [CR] — https://doi.org/10.1126/science.1236498 . 장기 추적: Baird, Hicks, Kremer and Miguel (2016), "Worms at Work," *QJE* 131(4): 1637–1680 [CR] — https://doi.org/10.1093/qje/qjw022 .
- 더할 것. 처치 비율을 마을마다 추첨하는 설계로 시장 전체의 효과를 잰 실험: Egger, Haushofer, Miguel, Niehaus and Walker (2022), "General Equilibrium Effects of Cash Transfers: Experimental Evidence From Kenya," *Econometrica* 90(6): 2603–2643 [CR] — https://doi.org/10.3982/ecta17945 (정정: *Econometrica* 94(6), 2026 [CR] — https://doi.org/10.3982/ecta22886). 1장의 하우스호퍼–샤피로와 같은 지역의 후속 실험이므로 1장과 12장을 잇는다. 무작위 포화도 설계의 이론(Baird, Bohren, McIntosh and Özler)은 Crossref에 SSRN판(2014)만 나왔다(학술지판 미확인). 공간 상관 아래의 표준오차: Conley (1999), "GMM Estimation with Cross Sectional Dependence," *J. Econometrics* 92(1): 1–45 [CR] — https://doi.org/10.1016/s0304-4076(98)00084-0 .

#### 13장. 시계열과 정책 충격
- 설계: AR(1), 정상성, 허구적 회귀, VAR, 충격반응, 재귀적 식별, 로머–로머, 거틀러–카라디, 국소 투영, 정보 효과. 판정: 두 장으로 나누는 것을 검토한다(기초와 식별).
- 서지. Romer and Romer (2004), "A New Measure of Monetary Shocks: Derivation and Implications," *AER* 94(4): 1055–1084 [CR] — https://doi.org/10.1257/0002828042002651 . Jordà (2005), "Estimation and Inference of Impulse Responses by Local Projections," *AER* 95(1): 161–182 [CR] — https://doi.org/10.1257/0002828053828518 . Nakamura and Steinsson (2018a), "High-Frequency Identification of Monetary Non-Neutrality: The Information Effect," *QJE* 133(3): 1283–1330 [CR] — https://doi.org/10.1093/qje/qjy004 ; (2018b), "Identification in Macroeconomics," *JEP* 32(3): 59–86 [CR] — https://doi.org/10.1257/jep.32.3.59 . Gertler and Karadi (2015), "Monetary Policy Surprises, Credit Costs, and Economic Activity," *AEJ: Macro* 7(1): 44–76 [CR] — https://doi.org/10.1257/mac.20130329 . Granger and Newbold (1974), "Spurious Regressions in Econometrics," *J. Econometrics* 2(2): 111–120 [CR] — https://doi.org/10.1016/0304-4076(74)90034-7 . HAC: Newey and West (1987), *Econometrica* 55(3): 703–708 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/1913610 . 단위근: Dickey and Fuller (1979), *JASA* 74(366a): 427–431 [CR] — https://doi.org/10.1080/01621459.1979.10482531 . 공적분: Engle and Granger (1987), *Econometrica* 55(2): 251–276 [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/1913236 . 예측 비교: Diebold and Mariano의 원 논문(1995, *JBES* 13(3))은 Crossref에서 나오지 않았고 *JBES* 20(1): 134–144 (2002) 재수록판만 나왔다 [CR] — https://doi.org/10.1198/073500102753410444 .
- 더할 것. (a) 시계열 회귀의 표준오차: HAC(뉴이–웨스트). (b) 단위근 검정(디키–풀러)과 공적분(엥글–그레인저): 허구적 회귀의 처방이 없으면 학생은 '차분하면 된다'만 배운다. Stock–Watson과 Wooldridge 모두 이것을 다룬다(1절 TOC). (c) 국소 투영과 VAR: 모집단에서 같은 충격반응을 잰다는 Plagborg-Møller and Wolf (2021), "Local Projections and VARs Estimate the Same Impulse Responses," *Econometrica* 89(2): 955–980 [CR] — https://doi.org/10.3982/ecta17813 ; 표본에서는 국소 투영의 편의가 작고 분산이 크다는 Li, Plagborg-Møller and Wolf (2024), "Local Projections vs. VARs: Lessons from Thousands of DGPs," *J. Econometrics* 244(2): 105722 [CR] — https://doi.org/10.1016/j.jeconom.2024.105722 ; 국소 투영의 추론: Montiel Olea and Plagborg-Møller (2021), *Econometrica* 89(4): 1789–1823 [CR] — https://doi.org/10.3982/ecta18756 ; 국소 투영의 작은 표본 편의: Herbst and Johannsen (2024), *J. Econometrics* 240(1): 105655 [CR] — https://doi.org/10.1016/j.jeconom.2024.105655 ; 개관: Jordà and Taylor (2025), "Local Projections," *JEL* 63(1): 59–110 [CR] — https://doi.org/10.1257/jel.20241521 . (d) 외부 도구(LP-IV, SVAR-IV): Stock and Watson (2018), *Economic Journal* 128(610): 917–948 [CR] — https://doi.org/10.1111/ecoj.12593 . (e) 고빈도 충격의 정보 효과: Jarociński and Karadi (2020), "Deconstructing Monetary Policy Surprises — The Role of Information Shocks," *AEJ: Macro* 12(2): 1–43 [CR] — https://doi.org/10.1257/mac.20180090 . Bauer and Swanson의 재평가는 Crossref에 SSRN판만 나왔다(학술지판 미확인). (f) 예측과 그 평가(표본 밖 오차, 디볼드–마리아노): 참고 서가의 *Forecasting: Principles and Practice*를 쓰는 곳이 이 장밖에 없는데 설계에 예측의 절이 없다.
- 한국 자료: ECOS 기준금리, CPI, 산업생산, 국고채. 기준금리 722Y001(항목 0101000), 소비자물가지수 901Y009(항목 0), 전산업생산지수 901Y033(항목 A00), 국고채 3년 817Y002(일별)·721Y001(월별)(5절). 한국의 로머–로머식 충격: Lee and Park (2022), *Economic Modelling* 111: 105803 [CR] — https://doi.org/10.1016/j.econmod.2022.105803 . 금융통화위원회 결정일 목록의 출처는 확인하지 못했다.

#### 14장. 루카스 비판
- 설계: 하벨모의 자율성, 루카스, 기대 필립스 곡선의 φ, 사전트(1971), 토드–월핀, 1998년 물가안정목표제. 판정: 유지(긴장의 장)하되 2023년의 답 하나를 더한다.
- 서지. Todd and Wolpin (2006), *AER* 96(5): 1384–1417 [CR] — https://doi.org/10.1257/aer.96.5.1384 .
- 더할 것. (a) 정책 충격의 인과 효과(13장의 국소 투영)만으로 다른 정책 규칙의 반사실을 만들 수 있는 조건: McKay and Wolf (2023), "What Can Time-Series Regressions Tell Us About Policy Counterfactuals?," *Econometrica* 91(5): 1695–1725 [CR] — https://doi.org/10.3982/ecta21045 . 초록은 이 반사실이 루카스 비판에 견고하다고 주장한다 [초록] — https://ideas.repec.org/a/wly/emetrp/v91y2023i5p1695-1725.html . 이 장의 긴장을 '구조 모형 대 축약형'에서 '어떤 축약형이 충분한가'로 옮기는 2020년대의 결과다(추론). (b) 실험과 구조 모형을 함께 쓰는 미시의 예: Kline and Walters (2016), "Evaluating Public Programs with Close Substitutes: The Case of Head Start," *QJE* 131(4): 1795–1848 [CR] — https://doi.org/10.1093/qje/qjw027 . (c) 구조 모형과 축약형 사이의 다리: Chetty (2009), "Sufficient Statistics for Welfare Analysis: A Bridge Between Structural and Reduced-Form Methods," *Annual Review of Economics* 1: 451–488 [CR] — https://doi.org/10.1146/annurev.economics.050708.142910 . 프로그레사 실험과 구조 모형을 함께 쓴 또 하나의 예: Attanasio, Meghir and Santiago (2012), "Education Choices in Mexico: Using a Structural Model and a Randomized Experiment to Evaluate PROGRESA," *RES* 79(1): 37–66 [CR] — https://doi.org/10.1093/restud/rdr015 . 하벨모·루카스·사전트는 대조하지 않았고, 사전트(1971)는 *JMCB* 3(3): 721– [CR; 끝 쪽은 Crossref에 없어 통상 인용을 따름] — https://doi.org/10.2307/1991369 .

#### 15장. 시뮬레이션으로 측정한다
- 설계: 시뮬레이션 적률법, 간접 추론, 모수 복원, 미인 대회, 인지 위계, BLP. 판정: 유지하되 식별의 투명성을 더한다.
- 서지. Camerer, Ho and Chong (2004), "A Cognitive Hierarchy Model of Games," *QJE* 119(3): 861–898 [CR] — https://doi.org/10.1162/0033553041502225 . Bosch-Domènech, Montalvo, Nagel and Satorra (2002), *AER* 92(5): 1687–1701 [CR] — https://doi.org/10.1257/000282802762024737 . McFadden (1989), *Econometrica* 57(5): 995– [CR] — https://doi.org/10.2307/1913621 ; Pakes and Pollard (1989), *Econometrica* 57(5): 1027– [CR] — https://doi.org/10.2307/1913622 ; Gouriéroux, Monfort and Renault (1993), "Indirect Inference," *J. Applied Econometrics* 8(S1): S85–S118 [CR] — https://doi.org/10.1002/jae.3950080507 ; Berry, Levinsohn and Pakes (1995), *Econometrica* 63(4): 841– [CR] — https://doi.org/10.2307/2171802 (끝 쪽은 Crossref에 없음).
- 더할 것. 어떤 모멘트가 어떤 모수를 정하는가를 수치로 보이는 민감도 행렬: Andrews, Gentzkow and Shapiro (2017), "Measuring the Sensitivity of Parameter Estimates to Estimation Moments," *QJE* 132(4): 1553–1592 [CR] — https://doi.org/10.1093/qje/qjx023 . 이 장의 결정적 가정('고른 모멘트가 θ를 식별하는가')을 반증 계획서의 형식으로 바꾸는 도구다.
### Inferences
- 설계의 순서(회귀 → 표준오차 → 누락 변수 → 동시성 → 실험 → 민감도 → 도구변수 → 이중차분 → 회귀불연속 → 이질성 → 연결 → 시계열 → 루카스 → 시뮬레이션)는 MIT 14.32와 LSE EC2C3의 설계 우선 순서와 같고, 앵그리스트–피슈케(2017)의 처방과도 맞는다(1절). 고칠 것은 순서가 아니라 각 장이 2018년 이후의 실무 기준에 못 미친다는 점이다. 9장(시차 도입), 8장(tF), 10장(편의 보정 구간), 3장(군집의 판단)이 가장 크다.
- 설계의 '근거와 반증'을 식별 가정과 추정량의 성질로 쓴다는 원칙(설계의 '첫 판과 달라진 점')은 라만바흐–로스의 정직한 사전 추세, 시넬리–해즐릿의 견고성 값, 리의 한계, 앤더슨–루빈 구간과 형식이 같다. 모두 '가정이 이만큼 깨지면 결론이 바뀐다'를 수치로 준다. 이 넷을 권 9의 반증 계획서 양식의 표준 도구로 지정하면 원칙과 최신 방법이 한 번에 맞물린다(추론).
- 한국 자료 쪽에서는 KLIPS, KLoSA 같은 패널과 규모·지역별 시차 도입 정책이 주된 재료다(5절). 그래서 패널과 시차 도입 이중차분을 약하게 두면 한국 연습이 서지 않는다.

#### 빠진 주제
1. 무교란성 아래의 방법: 공통 지지, 매칭, 성향점수, 이중 강건, 이중 선택 라쏘, DML.
2. 시차 도입 이중차분과 사건 연구: 분해, CS·SA·BJS·dCDH, 사전 검정의 함정, 정직한 사전 추세.
3. 합성 통제와 합성 이중차분.
4. 약한 도구의 tF와 앤더슨–루빈, 유효 F; 이동–점유 도구; 판사 배정 설계.
5. 회귀불연속의 견고한 편의 보정 구간, 이산 달리는 변수, 회귀 굴절, 집적.
6. 군집의 판단 규칙(표집 설계와 배정 설계), 와일드 군집 부트스트랩, 이중차분의 계열 상관.
7. 이항 결과 변수: 선형확률모형, 로짓·프로빗, 한계 효과.
8. 패널의 기초: 개체 내 변환, 1차 차분, 개체 군집.
9. 시계열 회귀의 HAC, 단위근과 공적분, 예측 평가; 국소 투영과 VAR의 관계.
10. 부분 식별: 맨스키 한계, 리의 한계.
11. 이질성의 기계학습(인과 숲, GATES)과 처치 배정 규칙.
12. 정책 반사실의 2023년 답(매케이–울프).
13. (선택) 텍스트와 딥러닝으로 만든 측정치: Gentzkow, Kelly and Taddy (2019), "Text as Data," *JEL* 57(3): 535–574 [CR] — https://doi.org/10.1257/jel.20181020 ; Dell (2025), "Deep Learning for Economists," *JEL* 63(1): 5–58 [CR] — https://doi.org/10.1257/jel.20241733 .

#### 고칠 장
- 2장: 선형확률모형과 로짓의 한계 효과.
- 3장: 점근 이론, 군집의 판단(AAIW 2023), 와일드 군집 부트스트랩, BDM의 45%.
- 4장: 나쁜 통제, 패널의 기초. 애셴펠터–크루거의 서지 확인.
- 6장: 층화, ANCOVA, 리의 한계, 여러 결과 변수, 사전 등록, 요인 설계.
- 새 7장: 관찰된 변수로 고정한다(랄론드를 옛 7장에서 옮긴다).
- 옛 7장(새 8장): 시넬리–해즐릿, 명세 곡선, 여러 분석가, 부분 식별.
- 옛 8장(새 9장): tF, AR, 유효 F, 이동–점유, 판사 배정, 여러 도구의 2SLS.
- 옛 9장(새 10장): 2×2만 남기고 함수 형태, 이중 강건, 연속 처치, 적은 처치 집단의 추론. 카드–크루거와 뉴마크–와셔의 2000년 논쟁을 붙인다.
- 새 11장: 시차 도입과 사건 연구, 합성 통제.
- 옛 10장(새 12장): CCT 2014, 겔먼–임번스, 국소 다항 밀도 검정, 이산 달리는 변수, 회귀 굴절, 집적. 마이모니데스 규칙의 등록 학생 수가 이산 변수라는 점을 연습으로.
- 옛 11장(새 13장): 최소제곱의 가중치, 오염 편의, MTE, 인과 숲, 처치 배정, 디턴–임번스 논쟁.
- 옛 12장(새 14장): 에거 등(2022)의 일반균형 실험, 콘리 표준오차.
- 옛 13장(새 15장): HAC, 단위근, 공적분, 국소 투영 대 VAR, 정보 효과, 예측 평가.
- 옛 14장(새 16장): 매케이–울프(2023), 체티(2009), 클라인–월터스(2016).
- 옛 15장(새 17장): 앤드루스–겐츠코–샤피로(2017)의 민감도.
- 1장: 하우스호퍼–샤피로(2016)의 정오표(*QJE* 132(4): 2057–2060) 뒤의 수치를 쓴다.

### Gaps
- 리머(1983), 랄론드(1986), 카드–크루거(1994), 애셴펠터–크루거(1994), 맨스키(1990), 하벨모(1943, 1944), 루카스(1976)는 Crossref 검색에서 원 논문이 나오지 않았거나 대조하지 않았다. 고전이라 서지는 널리 알려져 있으나 이 보고서에서는 미확인으로 둔다.
- Walters의 경험적 베이즈 장(Handbook of Labor Economics), 배어드 등의 무작위 포화도 설계, 멘크벨트 등의 비표준 오차, 암스트롱–콜레사르의 최적 추론의 학술지판은 서지를 확인하지 못했다.
- 권 9의 기본 소프트웨어(R, Stata, Python 가운데 무엇인가)는 설계에 정해져 있지 않다. 위 방법들의 패키지 선택이 여기에 달려 있다.

## 4. 2015–2026년의 방법: 학부 교육에 들어왔는가, 설계에 있는가

### Takeaway
과제가 든 방법 가운데 설계에 이름이 있는 것은 이질적 효과 아래의 양방향 고정효과(권 9 9장, 한 문장), 국소 투영(권 9 13장), 순열 검정(권 5 14장, 권 9 3장), 사전 분석 계획(권 5 12장, 권 9 7장)뿐이다. 나머지는 모두 2026년 현재 서지가 확정된 학술지 논문인데 설계에 없다. 학부 수준에서 이 방법들이 실제로 들어온 곳은 강좌가 아니라 교재다(*The Remix* 7·10·11장, *The Effect* 17~22장, Wooldridge 8판 19장, CausalML 책). 읽을 수 있었던 강좌 페이지에는 이름으로 나오지 않는다(1절). 따라서 권 9가 이것을 담으면 한국어 교재로서 처음이 되고, 영어권 학부 교재의 최신 판과는 같은 수준이 된다.

### Cited Findings
[CR]은 Crossref API로 저자, 연도, 학술지, 권(호), 쪽, DOI를 대조했다는 뜻이다(2026-11-19). [초록]은 출판사나 RePEc의 초록에서 수치를 옮겼다는 뜻이다.

| 방법 | 확인한 대표 문헌 | 학부 교재·강좌에 있는가 | 설계에 있는가 | 넣을 곳(제안) |
|---|---|---|---|---|
| 시차 도입 이중차분 | Goodman-Bacon 2021 *J. Econometrics* 225(2): 254–277; Callaway–Sant'Anna 2021 같은 호 200–230; Sun–Abraham 2021 같은 호 175–199; de Chaisemartin–D'Haultfœuille 2020 *AER* 110(9): 2964–2996; Borusyak–Jaravel–Spiess 2024 *RES* 91(6): 3253–3285 [모두 CR] | *Remix* 10장(분해, CS, SA, dCDH, 대체 추정량), *The Effect* 18.2.6·18.3.1; Wooldridge 8판은 사건 연구와 삼중차분의 절만 확인 | 9장에 한 문장(분해와 음의 가중치만) | 권 9 새 장 '시차 도입과 사건 연구' |
| 개관과 실무 안내 | Roth–Sant'Anna–Bilinski–Poe 2023 *J. Econometrics* 235(2): 2218–2244 [CR]; dCDH 2023 *Econometrics Journal* 26(3): C1–C30 [CR]; Baker–Callaway–Cunningham–Goodman-Bacon–Sant'Anna 2026 *JEL* 64(2): 498–557 (RePEc 서지) | 교재가 이 개관들을 읽기 자료로 든다(*Remix*) | 없음 | 같은 장의 참고 문헌 |
| 사건 연구와 사전 추세 | Freyaldenhoven–Hansen–Shapiro 2019 *AER* 109(9): 3307–3338; Roth 2022 *AER: Insights* 4(3): 305–322; Rambachan–Roth 2023 *RES* 90(5): 2555–2591 [모두 CR] | *Remix* 10.13, *The Effect* 17장·18.2.3 | 9장에 '사건 연구로 처치 전 추세를 본다'만 | 같은 장. 반증 조건을 '평행 추세가 M만큼 깨져도 남는가'로 쓴다 |
| 평행 추세의 함수 형태 | Roth–Sant'Anna 2023 *Econometrica* 91(2): 737–747 [CR] | 확인 못 함 | 없음 | 권 9 9장 |
| 연속 처치(노출도) 이중차분 | Callaway–Goodman-Bacon–Sant'Anna 2024 *AEA P&P* 114: 601–605 [CR]; 긴 논문의 게재 여부 미확인 | 확인 못 함 | 9장의 한국 최저임금 '영향률' 연습이 이 설계인데 해석 문제가 없다 | 권 9 9장 |
| 이동–점유(Bartik) 도구 | Goldsmith-Pinkham–Sorkin–Swift 2020 *AER* 110(8): 2586–2624; Borusyak–Hull–Jaravel 2022 *RES* 89(1): 181–213; Adão–Kolesár–Morales 2019 *QJE* 134(4): 1949–2010; BHJ 2025 *JEP* 39(1): 181–204 [모두 CR] | *Remix* 7.7 | 없음(권 15 노동경제학이 씀) | 권 9 8장 |
| 약한 도구와 tF | Lee–McCrary–Moreira–Porter 2022 *AER* 112(10): 3260–3290 [CR, 초록]; Montiel Olea–Pflueger 2013 *JBES* 31(3): 358–369; Andrews–Stock–Sun 2019 *ARE* 11: 727–753; Angrist–Kolesár 2024 *J. Econometrics* 240(2): 105398; Keane–Neal 2023 *J. Econometrics* 235(2): 1625–1653 [모두 CR] | *Remix* 7.4(AR, 유효 F, Lee et al.), *The Effect* 19.3.1 | 1단계 F와 스타이거–스톡까지 | 권 9 8장 |
| 회귀불연속의 현재 실무 | Calonico–Cattaneo–Titiunik 2014 *Econometrica* 82(6): 2295–2326; Calonico–Cattaneo–Farrell 2020 *Econometrics Journal* 23(2): 192–210; Gelman–Imbens 2019 *JBES* 37(3): 447–456; Cattaneo–Jansson–Ma 2020 *JASA* 115(531): 1449–1455; Kolesár–Rothe 2018 *AER* 108(8): 2277–2304; Cattaneo–Titiunik 2022 *ARE* 14: 821–851 [모두 CR]. Cattaneo–Idrobo–Titiunik 케임브리지 엘리먼츠 두 권은 이번에 확인 못 함 | *The Effect* 20장(rdrobust), *Remix* 6장 | IK 2012와 매크래리 2008까지 | 권 9 10장 |
| 회귀 굴절과 집적 | Card–Lee–Pei–Weber 2015 *Econometrica* 83(6): 2453–2483; Kleven 2016 *ARE* 8: 435–464; Saez 2010 *AEJ: Policy* 2(3): 180–212 [모두 CR] | 확인 못 함 | 없음(권 14가 사에즈를 씀) | 권 9 10장 |
| 합성 통제와 합성 이중차분 | Abadie–Diamond–Hainmueller 2010 *JASA* 105(490): 493–505; Abadie 2021 *JEL* 59(2): 391–425; Arkhangelsky et al. 2021 *AER* 111(12): 4088–4118; Ben-Michael–Feller–Rothstein 2021 *JASA* 116(536): 1789–1803; Chernozhukov–Wüthrich–Zhu 2021 *JASA* 116(536): 1849–1864; Cattaneo–Feng–Titiunik 2021 *JASA* 116(536): 1865–1880 [모두 CR] | *Remix* 11장, *The Effect* 22장, Békés–Kézdi 4부 | 없음 | 권 9 새 장의 절 또는 독립 장 |
| 군집과 설계 기반 추론 | Abadie–Athey–Imbens–Wooldridge 2020 *Econometrica* 88(1): 265–296; 2023 *QJE* 138(1): 1–35; Cameron–Gelbach–Miller 2008 *REStat* 90(3): 414–427; MacKinnon–Nielsen–Webb 2023 *J. Econometrics* 232(2): 272–299; Bertrand–Duflo–Mullainathan 2004 *QJE* 119(1): 249–275 [모두 CR; BDM은 초록] | 군집은 *The Effect*, *Remix*에서 다룬다. 설계 기반 추론은 읽은 교재·강좌 어디에도 없음 | '같은 가구나 지역 안에서 상관되면 군집'까지 | 권 9 3장, 권 5 14장 |
| DML과 고차원 통제 | Chernozhukov et al. 2018 *Econometrics Journal* 21(1): C1–C68; Belloni–Chernozhukov–Hansen 2014 *RES* 81(2): 608–650와 *JEP* 28(2): 29–50; Mullainathan–Spiess 2017 *JEP* 31(2): 87–106 [모두 CR] | CausalML 책 전체, *The Effect* 22장, Hansen *Econometrics* 29장 | 없음. `next-series.md`는 '식별과 이어지지 않는 예측용 기계학습 장'을 피한다고만 적었다 | 권 9 새 장 '관찰된 변수로 고정한다' |
| 이질적 효과의 기계학습 | Wager–Athey 2018 *JASA* 113(523): 1228–1242; Chernozhukov–Demirer–Duflo–Fernández-Val 2025 *Econometrica* 93(4): 1121–1164; Kitagawa–Tetenov 2018 *Econometrica* 86(2): 591–616 [모두 CR] | CausalML 14~15장, *The Effect* 22장 | 없음 | 권 9 11장 |
| 국소 투영 대 VAR | Jordà 2005 *AER* 95(1): 161–182; Plagborg-Møller–Wolf 2021 *Econometrica* 89(2): 955–980; Li–Plagborg-Møller–Wolf 2024 *J. Econometrics* 244(2): 105722; Montiel Olea–Plagborg-Møller 2021 *Econometrica* 89(4): 1789–1823; Jordà–Taylor 2025 *JEL* 63(1): 59–110 [모두 CR] | 읽은 교재·강좌에서 확인 못 함(Stock–Watson 16장의 절은 미확인) | 국소 투영의 정의까지(VAR과의 관계 없음) | 권 9 13장 |
| 무작위화 추론 | Young 2019 *QJE* 134(2): 557–598 [CR, 초록]; Athey–Eckles–Imbens 2018 *JASA* 113(521): 230–240 [CR] | *Remix* 3.7 | 있음(권 5 14장, 권 9 3장) | 유지 |
| 검정력과 사전 등록 | Olken 2015 *JEP* 29(3): 61–80; Gelman–Carlin 2014 *PPS* 9(6): 641–651; Ioannidis–Stanley–Doucouliagos 2017 *EJ* 127(605): F236–F265 [모두 CR, 뒤 둘은 초록]; Muralidharan–Romero–Wüthrich 2025 *REStat* 107(3): 589–604 [CR] | 검정력: *The Effect* 15.4, *Regression and Other Stories* 16장. 사전 등록: 어디에도 없음 | 있음(권 5 12·14장, 권 9 3·6·7장) | 권 5 11장에 MDE 식, 권 9 6장에 등록 실무 |
| 다중 검정 | Romano–Wolf 2005; List–Shaikh–Xu 2019; Anderson 2008; Andrews–Kasy 2019; Brodeur–Cook–Heyes 2020 [모두 CR] | 읽은 강좌·교재 어디에도 없음 | 있음(권 5 12장) | 유지. 시리즈가 앞서는 자리 |
| 정책 반사실과 루카스 비판 | McKay–Wolf 2023 *Econometrica* 91(5): 1695–1725 [CR, 초록] | 확인 못 함 | 없음 | 권 9 14장 |

### Inferences
- 우선순위(추론): (1) 시차 도입·사건 연구·정직한 사전 추세, (2) 약한 도구의 tF와 앤더슨–루빈, (3) rdrobust식 추론, (4) 군집의 판단 규칙(AAIW 2023), (5) 매칭과 DML, (6) 합성 통제, (7) 국소 투영과 VAR의 관계. 앞의 넷은 장을 새로 만들지 않고 기존 장(권 9 3, 8, 9, 10장)의 '다루는 법'과 '근거와 반증'을 고치면 들어간다. 다섯째와 여섯째가 장 수를 바꾼다.
- 이 방법들은 모두 공개 소프트웨어가 있다(rdrobust는 *R Journal* 2015 [CR]; 합성 통제의 scpi는 *J. Statistical Software* 113(1) 2025 [CR] — https://doi.org/10.18637/jss.v113.i01 ; 사건 연구의 xtevent는 *Stata Journal* 25(1): 97–135 2025 [CR]). 권 10(계산경제학)의 코드 규약(Python)과 맞출지 정해야 한다.

### Gaps
- Cattaneo–Idrobo–Titiunik의 엘리먼츠 두 권(2020, 2024), Callaway–Goodman-Bacon–Sant'Anna의 긴 논문, Bauer–Swanson 재평가의 학술지판, Armstrong–Kolesár의 회귀불연속 정직한 구간의 학술지판은 이번 세션에서 서지를 확인하지 못했다.
- Lee et al. (2022)의 'F > 104.7' 문턱은 초록에 없어 확인하지 못했다.
- 학부 강좌가 이 방법들을 실제로 가르치는지는 강의계획서가 대부분 비공개여서 판정하지 못했다.

## 5. 한국 자료와 자연실험

### Takeaway
두 권의 연습에 쓸 공개 자료는 충분하다. KLIPS(1~27차, 2024년 조사까지), KLoSA(1~10차), 재정패널(1~17차), 한국복지패널(1~20차)은 무료 가입으로 내려받고, MDIS의 공공용 파일(경제활동인구조사, 지역별고용조사, 가계동향조사, 가계금융복지조사, 고용형태별노동실태조사)은 무료이며, KOSIS와 ECOS의 표는 식별자까지 확인했다. 다만 설계의 연습 몇 개는 자료의 조건과 맞지 않는다. FISIS의 손해율은 2022년 12월에서 끊기고(IFRS17), 경제활동인구조사 공공용 파일에는 지역이 동부·읍면부뿐이며, 소득이동통계 미시자료는 인가용(유료, 승인)만 있고, 고용형태별근로실태조사는 2026년 6월에 이름이 바뀌었다. 한국의 자연실험은 규모별 시차 도입(주 40시간, 주 52시간, 정년 60세), 노출도 설계(2018년 최저임금), 연령 문턱(기초연금 65세), 사업체 규모 문턱(장애인 고용의무 50인·100인), 추첨 배정(서울 고교)이 학술지 논문과 함께 확인되었다. 공개된 무작위 실험 자료는 찾지 못했다.

### Cited Findings
**패널 자료(무료 가입)**
- KLIPS(한국노동연구원): '한국노동패널 1~27차년도 자료 공개'(2025-12-23). 27차가 2024년 조사다. SAS, SPSS, Stata, Excel과 통합 설문지, 코드북. 영문 1~27차(2026-01-21), 무응답 대체 자료(2026-08-12). 공개용 자료는 로그인 뒤에 쓴다. 해마다 전 차수를 다시 정리하므로 1~27차를 함께 내려받고 `version` 변수가 27인지 확인한 뒤 결합하라는 공지가 있다. 표본: 98표본(1~27차), 09통합표본(1,415가구 추가), 18통합표본(5,044가구 추가, 합계 약 12,000가구). 설계: 1998년 표본은 1995년 인구주택총조사 10% 표본 조사구 가운데 도시 조사구 19,025개(제주와 군부 제외)를 틀로, 서울·광역시·도를 층으로 한 2단계 층화 집락 계통 추출(조사구 1,000개, 조사구마다 5가구). 가중치 변수: 가구 `w**h`, 개인 횡단 `w**p_c`, 개인 종단 `w**p_l` — https://www.kli.re.kr/klips ; 개요 PDF https://www.kli.re.kr/klips/file/KLIPS%20overview(1-25).pdf ; 이용자 안내서 https://www.data.go.kr/data/15148643/fileData.do .
- KLoSA(한국고용정보원): 1~10차(짝수 해 기본조사, 10차가 2024년), 원자료와 라이트판, "사용자 등록 후 무료 다운로드". 45세 이상(제주 제외) 약 1만 명. 2005년 인구주택총조사 조사구 틀, 조사구 1,000개, 15개 시도 × 동/읍면 × 아파트/일반 층화 — https://survey.keis.or.kr/klosa/klosadownload/List.jsp ; https://survey.keis.or.kr/klosa/klosa03.jsp .
- 재정패널(한국조세재정연구원): 1~17차(17차가 2024년 조사, 2025-12-05 공개, 2026-06-05 수정). 18차(2025년 조사)는 2026-12-04 공개 예정. 무료, 내려받을 때 이용 목적을 적는다. 조사구를 1차 추출 단위로 한 2단계 집락 표본, 고소득·저소득 과대표집, 2021년 표본 4,035가구 추가, 합계 9,318가구 — https://www.kipf.re.kr/panel/data/AllList/paData/list.do ; https://www.kipf.re.kr/panel/intro_Design.do .
- 한국복지패널: 1~20차(2026-03-31 공개, 20차가 2025년), 로그인과 이용 목적 입력 뒤 무료 — https://www.koweps.re.kr:442/data/data/list.do . 청년패널: YP2021 1~4차, YP2007 1~14차 — https://survey.keis.or.kr/yp/ypdownload/List.jsp .

**MDIS(국가데이터처)**
- 공공용 내려받기는 무료이고, 원격접근(RAS)과 이용센터(SDC)의 인가용 파일은 유료이며 결과 반출에 승인이 필요하다 — https://mdis.mods.go.kr/pageLink.do?link=content/SISMN091002 . 통계청은 2025-10-01에 국가데이터처가 되었고 KOSIS의 기관 코드(orgId)는 101 그대로다.
- 경제활동인구조사(1981~2026 월별): 공공용에 월별 본조사, 5월 고령층·청년층 부가조사, 8월 근로형태별 부가조사, 연간 파일. 산업·직업은 대분류, 지역은 동부/읍면부뿐 — https://mdis.mods.go.kr/ofrData/selectOfrDataDetail.do?survId=47&itmDiv=1&curMenuNo=UI_POR_P9220 .
- 지역별고용조사(2013~, 반기): A형(시군구 + 산업·직업 대분류), B형(전국, 소분류), D형(시군구, 약 두 달 일찍 공개) — `survId=1003790`.
- 가계동향조사(2019~, 분기): 공공용 273항목(인가용 676항목). 월별 파일은 인가용만 — `survId=1006281`.
- 가계금융복지조사(2017~2025): 공공용은 가구마스터 160항목과 가구원 13항목. 자산·부채 세부 파일은 인가용만 — `survId=1004061`.
- 고용형태별노동실태조사(2008~2025): 고용노동부가 MDIS로 공급. 공공용 '총괄' 파일 29항목. 2026-06-16에 고용형태별근로실태조사에서 이름이 바뀌었다 — `survId=1003650&itmDiv=2`.
- 소득이동통계(2018~2024): 인가용만. 2024년 파일은 2026-11-16부터 이용센터 전용(유료, 승인) — `survId=1006422`.

**KOSIS 통계표(orgId=101, statHtml 페이지와 목록에서 확인)**
- 주민등록인구 시군구: DT_1B040A3 '행정구역(시군구)별, 성별 인구수'(1992~2026), DT_1B04006(시군구·1세별, 2008~2026).
- 경제활동인구 총괄: DT_1DA7001S(1999~2026, 실업률과 고용률), DT_1DA7002S(연령별), DT_1DA7004S(시도별), DT_1DA9001S(계절조정).
- 가계동향 소득5분위: DT_1L9U103(2019~2026, 현행), 표본오차 표 DT_1L9U102.
- 소득분배지표(가계금융복지조사): DT_1HDALF05(2011~2024, 지니계수, 5분위배율, 팔마비율, 상대표준오차), DT_1HDALF06(연령별), DT_1HDALF07(성별).
- 지역별고용조사 시군구 고용률: DT_1ES3A03_A01S(2013~2026, 상대표준오차 포함), 남녀별 A02S, A03S.
- 소득이동통계: DT_IMEMIA001(성별·연령대별 소득분위 이동 분포, 2018~2024), DT_IMEMIB001(이동 비율), DT_IMEMID001·002(하위·상위 20% 이동성), DT_IMEMIC001(절대적 소득 이동성).
- 주소 형식: https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1HDALF05 .

**ECOS 통계표 코드(Open API StatisticItemList로 확인)**
- 기준금리 722Y001, 항목 0101000. 소비자물가지수 901Y009, 항목 0(2020=100, 1965~). 전산업생산지수 901Y033, 항목 A00. 국고채 3년: 일별 817Y002 항목 010200000(1998-11-13~), 월별 721Y001 항목 5020000. KOSPI 802Y001 항목 0001000. 기대인플레이션율 511Y003, 항목 FMB(향후 1년, 2002-02~)와 FMC(3년 후, 2023-07~), 응답 구간 비율 FMBHA~FMBHI(2013~). 공개 키 `sample`은 최대 10행만 준다 — https://ecos.bok.or.kr/api/StatisticItemList/sample/json/kr/1/10/722Y001 .

**그 밖의 자료**
- 기상자료개방포털: 단기예보 파일이 2010년 6월부터 전날까지 5km 격자로 있고 모든 판에 강수확률(POP)이 들어 있다. 2021-06-29 이전 파일은 '(구)단기예보'. 로그인 필요 — https://data.kma.go.kr/data/rmt/rmtList.do?code=420&pgmNo=572 . 관측은 ASOS(1904~, 105개 지점) — https://data.kma.go.kr/data/grnd/selectAsosRltmList.do?pgmNo=36 . 중기예보 강수확률은 2019-05-01부터 — https://data.kma.go.kr/data/weatherReport/mrfList.do?pgmNo=646 .
- FISIS: 'SDSI114V 경영효율지표'의 경과손해율(1999.03~2022.12, 분기), 'SDSI136V 보험종류별 경과손해율'(자동차·일반·장기, 2009.03~2022.12). 2023년부터(IFRS17) 손해율 행이 없다. Open API 키는 무료이나 발급에 승인이 필요하다 — https://fisis.fss.or.kr/page/api-guide.jsp .
- OpenDART: 단일회사 전체 재무제표 `fnlttSinglAcntAll.json`은 2015년부터. 개인 키는 하루 2만 건 — https://opendart.fss.or.kr/guide/detail.do?apiGrpCd=DS003&apiId=2019020 .
- KRX Open API: 무료 가입과 관리자 승인, 키당 하루 1만 건, 키 유효 1년(약관 2025-12-26 시행) — https://openapi.krx.co.kr/contents/OPP/INFO/OPPINFO002.jsp .
- 학교알리미: 학년별·학급별 학생 수를 공개용 자료와 OpenAPI로 제공하고 요청 제한이 없다 — https://www.schoolinfo.go.kr/ng/go/pnnggo_a01_l2.do . KESS는 접속되지 않아 확인하지 못했다.
- 농산물 가격과 반입량: KAMIS Open API(도·소매 가격) — https://www.kamis.or.kr/customer/reference/openapi_list.do ; 서울시농수산식품공사의 반입 물량 파일(예: 고구마, 일별 CSV) — https://www.data.go.kr/data/15124252/fileData.do ; 가락시장 유통정보 — https://www.garak.co.kr/youtong/index.do (일부는 회원 전용).

**자연실험과 정책 문턱(논문은 DOI 해석과 학술지 페이지로 확인)**
- 2018년 최저임금: 2017년 6,470원(+7.3%), 2018년 7,530원(+16.4%, 2017-07-15 의결), 2019년 8,350원(+10.9%), 2020년 8,590원(+2.87%) — https://www.minimumwage.go.kr/minWage/policy/decisionMain.do . 논문: 홍민기 (2019), 「2018년 최저임금 인상의 효과 추정」, 『경제발전연구』 25(2): 1–28 — https://doi.org/10.20464/kdea.2019.25.2.1 (평행 추세 모형에서는 고용이 유의하게 줄고, 집단별 추세를 허용한 요인 모형에서는 효과가 없다). 황선웅 (2019), 「2018년 최저임금 인상이 고용감소를 초래했는가?」, 『경제발전연구』 25(2): 29–55 — https://doi.org/10.20464/kdea.2019.25.2.2 (김대일·이정민(2019)의 성·출생 코호트 셀 노출도 설계를 다시 추정, 20~24세를 넣고 연령으로 묶으면 음의 효과가 유의하지 않다). Ahn (2024), "Minimum Wage and Self-Employed Business Owners: Evidence from South Korea," *Labour Economics* 88: 102539 — https://doi.org/10.1016/j.labeco.2024.102539 (산업별 영향률, 최저임금 10% 인상이 고용주 자영업자의 퇴출률을 2.6%p 올린다). Doh, Kim, Kim, Lee and Song (2022, 2025 개정), 캔자스시티 연준 작업 논문 RWP 22-13 — https://doi.org/10.18651/rwp2022-13 (제조업 10인 이상, 고용 약 −3%). 도입 자체의 효과: Baek and Park (2016), *Economics Letters* 139: 18–21 — https://doi.org/10.1016/j.econlet.2015.12.014 .
- 주 52시간: 근로기준법 법률 제15513호(2018-03-20), 2018-07-01 시행, 300인 이상 사업장이 먼저 적용. 이준민·홍지훈 (2021), 「주 52시간 근로제의 도입이 임금, 고용 및 고용형태에 미치는 영향에 관한 연구」, 『한국경제연구』 39(3): 35–65 — https://doi.org/10.46665/jkes.2021.09.39.3.35 (고용형태별근로실태조사 2016~2020, 규모별 이중차분과 도입 전 52시간 초과 비율의 노출도. 단순 이중차분은 유의하지 않고, 노출이 큰 사업체에서 시간 감소, 시간당 임금 상승, 고용 감소).
- 주 40시간(주 5일): 근로기준법 법률 제6974호(2003-09-15), 2004-07-01 시행, 1,000인 이상부터 단계 적용. Hamermesh, Kawaguchi and Lee (2017), "Does Labor Legislation Benefit Workers? Well-Being after an Hours Reduction," *JJIE* 44: 1–12 — https://doi.org/10.1016/j.jjie.2017.02.003 (KLIPS 1999 대 2009, 기준 연도의 초과 근로를 처치로, 영향받은 노동자의 생활 만족이 올랐다). Kawaguchi, Lee and Hamermesh (2013), "A Gift of Time," *Labour Economics* 24: 205–216 — https://doi.org/10.1016/j.labeco.2013.09.003 . Lee, Kawaguchi and Hamermesh (2012), "Aggregate Impacts of a Gift of Time," *AER* 102(3): 612–616 — https://doi.org/10.1257/aer.102.3.612 . 김유선 (2008), 『산업노동연구』 14(2): 1–21 — https://doi.org/10.17005/kals.2008.14.2.1 (법정 근로시간 10% 단축이 실근로시간을 약 8.0% 줄였다).
- 정년 60세: 고령자고용법 법률 제11791호(2013-05-22). 최형재 (2024), 「60세 이상 정년 의무화제도의 시행이 고용에 미치는 효과: 사업체 수준의 분석」, 『산업관계연구』 34(2): 83–107 — https://doi.org/10.37926/kjir.2024.6.34.2.83 (사업체패널 2015·2017, 이중차분, 55세 이상 고용 감소). 박건현·심승규·홍지훈 (2026), 『한국경제연구』 44(3): 105–130 — https://doi.org/10.46665/jkes.2026.9.44.3.105 (KLIPS 직업력).
- 아동수당: 2018년 9월 0~5세로 도입. 이래혁·남재현 (2020), 「한국의 아동수당제도 도입이 아동가구의 소비에 미친 영향」, 『한국아동복지학』 69(3): 27–56 — https://doi.org/10.24300/jkscw.2020.9.69.3.27 (가계동향조사 2017 대 2019, 이중차분, 한 자녀 가구에서만 주류·담배·보건 지출 감소, 교육 지출 증가). Kwon and Nam (2022), *Social Science & Medicine* 306: 115117 — https://doi.org/10.1016/j.socscimed.2022.115117 .
- 서울 고교 추첨 배정: Park, Behrman and Choi (2013), "Causal Effects of Single-Sex Schools on College Entrance Exams and College Attendance: Random Assignment in Seoul High Schools," *Demography* 50(2): 447–469 — https://doi.org/10.1007/s13524-012-0157-1 ; 같은 저자들 (2018), *Economics of Education Review* 62: 35–47 — https://doi.org/10.1016/j.econedurev.2017.10.007 . Kang (2007), "Classroom Peer Effects and Academic Achievement: Quasi-Randomization Evidence from South Korea," *Journal of Urban Economics* 61(3): 458–495 — https://doi.org/10.1016/j.jue.2006.07.006 . Hong and Lee (2017), *Quantitative Economics* 8(1): 239–275 — https://doi.org/10.3982/qe434 (대학의 고정 좌석).
- 2020 긴급재난지원금: Kim, Koh and Lyou (2023), "Spend as You Were Told: Evidence from Labeled COVID-19 Stimulus Payments in South Korea," *J. Public Economics* 221: 104867 — https://doi.org/10.1016/j.jpubeco.2023.104867 (서울 카드 자료, 비서울 거주자를 대조군으로, 허용 업종의 지출이 더 늘었다). 카드 자료는 공개되지 않는다.
- 서울 안심소득(현 디딤돌소득): 1단계(2022) 기준 중위소득 50% 이하에서 지원 500가구와 비교 1,000가구, 2단계(2023) 85% 이하에서 지원 1,100가구와 비교 약 2,200가구. 안내 페이지는 '과학적이고 공정한 절차'로 뽑았다고 쓸 뿐 무작위라고 쓰지 않으며 자료는 공개되지 않았다 — https://ssi.welfare.seoul.kr/web/contents/bizguide.do .
- 서울시 청년수당: 고혜진·변금선·박민진 (2024), 『한국사회복지학』 76(1): 231–257 — https://doi.org/10.20970/kasw.2024.76.1.009 (이중 강건 이중차분과 군집).
- 연령 문턱: 오종석 (2023), 「기초연금 수급효과는 존재하는가?」, 『사회과학연구』(인천대) 16(1): 259–300 — https://doi.org/10.54540/jss16.1.9 (65세(780개월) 문턱의 국소 무작위화 회귀불연속, KLoSA 7차(2018), 소득과 소비에 효과 없음).
- 사업체 규모 문턱: 임예직 (2026), 「장애인 고용의무제도의 고용 창출 효과」, 『한국사회복지학』 78(2): 65–92 — https://doi.org/10.20970/kasw.2026.78.2.003 (기업체장애인고용실태조사 2021~23, 50인(의무)과 100인(부담금) 문턱의 회귀불연속, +0.514%p와 +0.337%p).
- 근로장려세제: 신우리·송헌재 (2018), 『시장경제연구』 47(1): 61–89 — https://doi.org/10.38162/jome.47.1.3 (한국복지패널, 점증 구간 가구의 참여 증가, 평탄·점감 구간 부부의 노동 감소. 방법은 초록에 없음).
- 한국 통화정책 충격: Lee and Park (2022), "Identifying Monetary Policy Shocks Using Economic Forecasts in Korea," *Economic Modelling* 111: 105803 [CR] — https://doi.org/10.1016/j.econmod.2022.105803 (저자의 이름은 Crossref 성만 확인). 로머–로머식 충격의 한국판으로 권 9 13장(새 15장)의 증거 후보다.
- 한국 제조업의 지브라 검정: Kang and Eum, *Singapore Economic Review* 70(07): 2075–2098 [CR] — https://doi.org/10.1142/s0217590822500424 (권 5 7장).

### Inferences
- 설계의 연습 가운데 자료의 조건 때문에 고쳐야 하는 것:
  - 권 5 5장의 FISIS 손해율 연습은 2022년 12월까지로 기간을 정한다(IFRS17 이후 손해율 행 없음).
  - 권 5 13장의 '조사구 단위 부트스트랩'은 공공용 가계금융복지조사에 조사구(1차 추출 단위) 식별자와 층 변수가 있어야 한다. 이번에 확인하지 못했으므로 MDIS 설계서로 확인하고, 없으면 KOSIS DT_1HDALF05의 공표 상대표준오차와 가구 단위 부트스트랩 표준오차를 비교하는 연습으로 바꾼다. 이 비교만으로도 '설계를 무시하면 정밀도를 과장한다'는 반증 조건이 선다.
  - 권 5 15장의 지역별고용조사 연습은 KOSIS DT_1ES3A03_A01S가 시군구 고용률과 상대표준오차를 함께 주므로 미시자료 없이 할 수 있다. 상대표준오차가 정규–정규 모형의 σⱼ²/nⱼ 자리에 그대로 들어간다.
  - 권 5 16장의 소득이동통계는 KOSIS의 집계표(DT_IMEMIA001 등)만 쓸 수 있다. 전이 행렬을 직접 추정하는 연습은 KLIPS로 하고 공표 이동 비율과 견주게 한다.
  - 권 9 9장의 '고용형태별근로실태조사와 지역별고용조사로 지역별 영향률' 연습: 고용형태별노동실태조사(2026-06-16 개명)의 공공용 파일은 29항목 '총괄'이어서 지역별 임금 분포를 만들 수 있는지 확인하지 못했다. 경제활동인구조사 공공용 파일에는 지역이 없다. 지역 노출도는 지역별고용조사 A형(시군구)의 임금 구간으로 만들거나, 황선웅(2019)처럼 성·출생 코호트 셀로 노출도를 만드는 쪽이 확실하다.
  - 권 9 9장의 '2018년 인상의 고용 효과'는 국내 문헌이 '평행 추세를 가정하면 음, 집단별 추세를 허용하면 0'(홍민기 2019), '연령 구성을 바꾸면 유의하지 않다'(황선웅 2019)로 갈린다. 이 장의 긴장 문단과 라만바흐–로스의 정직한 사전 추세 연습에 그대로 쓸 수 있는 한국의 사례다.
  - 같은 조사명은 권 15(노동경제학)의 연습 다섯 곳에도 나오고(`docs/textbook-plan.md` 1824, 1831, 1845, 1852, 1894행), 그 가운데 '원자료로 민서 방정식'처럼 공공용 29항목 총괄 파일로 되는지 확인이 필요한 연습이 있다. 이 보고서의 범위 밖이므로 표시만 한다.
  - 문서의 기관명: 설계의 '통계청은 가계금융복지조사로 지니계수를 공표한다'(권 5 13장)와 '통계청은 행정 자료로 소득이동통계를 공표한다'(권 5 16장)는 2025-10-01 이후 '국가데이터처'로 고친다. '고용형태별근로실태조사'(권 9 9장)는 '고용형태별노동실태조사'로 고친다.
- 새 장들의 한국 재료(추론): 시차 도입 장은 주 40시간(2004~)과 주 52시간(2018~)의 규모별 단계 도입, 정년 60세의 규모별 시행이 본보기다. 규모 문턱은 기업이 규모를 조정해 피할 수 있으므로(집적), 회귀불연속 장의 집적 절과 짝을 이룬다. 회귀불연속 장은 기초연금 65세(KLoSA, 학생이 재현 가능)와 장애인 고용의무 50인·100인이 한국의 본보기다. 매칭 장은 서울시 청년수당의 이중 강건 평가(고혜진 등 2024)가 한국 선행 연구가 된다.
- 무작위 실험 장(권 9 6장)의 한국 자료(추론): 공개된 한국 무작위 실험 자료를 찾지 못했다. 서울 안심소득은 비교 집단이 있으나 무작위라는 기술이 없고 자료가 비공개다. 따라서 이 장의 한국 연습은 서울 고교 추첨 배정(파크–베어먼–최 2013, 자료 비공개)의 설계를 읽는 연습과 수업 실험(권 5 14장의 미인 대회)으로 둔다.

### Gaps
- 경제활동인구조사, 가계동향조사, 가계금융복지조사, 지역별고용조사의 표본 크기와 층·조사구 변수의 공개 여부는 MDIS 메타 페이지가 동적으로 불러와 확인하지 못했다. 각 조사의 설계서 파일로 확인해야 한다.
- 주 52시간의 50~299인(2020-01)과 5~49인(2021-07) 적용일, 주 40시간의 중간 단계와 5~19인 적용(2011), 정년 60세의 2016/2017 구분, 아동수당의 소득 기준과 보편 확대·연령 확대, 재난지원금 금액, 고교 무상교육(2019~2021), 무상보육(2013), 고교 평준화의 시작 연도는 법령 원문으로 확인하지 못했다.
- KDI와 한국노동연구원 보고서(정년 60세, 최저임금)는 Crossref가 색인하지 않아 확인하지 못했다. 김대일·이정민(2019)의 학술지, 권, 쪽도 찾지 못했다.
- 관세청 수출입무역통계(권 9 8장)와 KESS(권 9 10장)의 접근 조건, 가락시장 배추 반입량 파일의 존재는 확인하지 못했다.
- 한국의 세대 간 소득 이동, 도시 크기의 지프 법칙, 입자 가설을 다룬 학술지 논문은 Crossref 검색에서 찾지 못했다.

## 6. 장을 나누고, 합치고, 옮기고, 더하는 제안

### Takeaway
22권과 여덟 작업의 구조는 그대로 둔다. 바뀌는 것은 모두 작업 5(측정) 안이다. 권 5는 장 수를 16으로 지키고 7장과 8장을 합쳐 표본조사의 장을 넣는 안(A)과, 합치지 않고 17장으로 늘리는 안(B)이 있다. 권 9는 매칭·DML의 장과 시차 도입·합성 통제의 장을 더해 15장에서 17장으로 늘리는 안을 권한다. 시리즈 전체는 301장에서 303장(권 5 A안)이나 304장(권 5 B안)이 된다. 장 수를 늘리지 않는 대안도 아래에 적었으나 각각 대가가 있다.

### Cited Findings
- 설계의 제약: 작업 5는 '확률과 통계 7~16장, 계량경제학 1~15장(25장)'이다 — `docs/books/00-common.md` 4.1절 표. 분량은 '22권, 301장'으로 정해졌고 장 수를 줄이지 않기로 했다 — 같은 문서 6.2절 1항. 장의 참조를 고치면 `python3 tools/check_works.py`를 다시 돌린다 — 같은 문서 4.5절.
- 권별 설계 파일은 `docs/textbook-plan.md` 5절에서 `tools/split_plan.py`로 떼어 낸 것이다(각 파일 첫머리). 목차를 고치려면 `textbook-plan.md`를 고치고 `split_plan.py`와 `check_works.py`를 다시 돌린다.
- 장 번호의 참조: 다른 권의 설계 파일 19개가 '계량경제학 N장'을, 10개가 '확률과 통계 N장'을 가리킨다(`docs/books/*.md` grep). 권 9의 7장 이후를 가리키는 참조는 약 41곳(8장 8, 9장 3, 10장 6, 11장 3, 12장 3, 13장 9, 14장 4, 15장 5), 권 5의 8장 이후를 가리키는 참조는 약 9곳(8장 1, 9장 1, 11장 3, 12장 1, 16장 4)이다(`docs/*.md`를 함께 세면 `textbook-plan.md`와 겹쳐 두 배로 나오므로 반으로 셌다). 장을 끼워 넣는 위치가 뒤일수록 고칠 참조가 줄어든다.
- 6.1절의 분업표가 권 9의 장 번호를 직접 쓴다: '루카스 비판 … 측정하는 곳: 계량경제학 14장', '최저임금 … 계량경제학 9장', '시뮬레이션으로 측정한다 … 계량경제학 15장(추정)' — `docs/books/00-common.md` 6.1절. 장을 더하면 이 표와 다른 권의 '다시 나온다' 목록을 함께 고친다.
- Hansen의 확률·통계 교재는 '표본'(6장)과 '비모수 밀도 추정'(17장)을 독립 장으로 둔다(1절). *The Effect*와 *The Remix*는 매칭(무교란성)과 시차 도입 이중차분을 각각 독립 장으로 둔다(*The Effect* 14장, 18장; *The Remix* 5장, 10장). *The Remix*는 합성 통제를 독립 장(11장)으로 둔다(1절).

### Inferences
**권 5 확률과 통계: 제안 목차(A안, 16장 유지)**
1. 확률 공간: 상태의 목록 (셈의 규칙을 더한다)
2. 베이즈 갱신과 정보 폭포
3. 확률 변수, 기댓값, 분산 (분포족, 변환, 분위수, 공분산 행렬을 더한다)
4. 조건부 기대: 숨은 품질과 합리적 기대 (전체 분산의 법칙, 이변량 정규를 더한다)
5. 큰 수의 법칙 (유효 표본 크기를 더한다)
6. 중심극한정리와 분산의 논리 (연속 사상, 슬러츠키, 델타 방법, χ²·t·F를 더한다)
7. 곱셈 성장과 두꺼운 꼬리: 지브라에서 지프까지 — 기업이 자기 크기에 비례해 자라면 크기의 분포는 어떤 모양이 되고, 왜 전형적인 값이 없는가? (옛 7장과 8장을 합친다. 분포를 그리는 비모수 도구를 더한다)
8. 평균이 실패할 때: 입자 가설 (옛 9장)
9. **(새) 표본조사: 실업률 한 자릿수의 오차** — 경제활동인구조사의 실업률은 얼마나 정확하며, 가중치를 무시하면 무엇이 틀리는가? (유한 모집단, 비복원 추출과 유한 모집단 보정, 층화, 집락, 설계 효과, 가중치와 호르비츠–톰프슨, 무응답. 권 9 3장의 군집과 권 5 13장의 조사구 부트스트랩이 이 장에 기댄다)
10. 추정: 꼬리 지수를 표본에서 측정한다 (평균·비율·분산의 추정과 베르누이 최대우도를 앞에 둔다)
11. 신뢰구간과 검정: 주가는 마구걸음을 걷는가 (두 표본 검정, 검정력과 MDE, 세 검정을 더한다)
12. 여러 번 검정하면: 다중 검정, 출판 편의, 과적합 (표본 분할과 교차검증을 더한다)
13. 부트스트랩: 공식이 없을 때의 표준오차 (군집·와일드 부트스트랩을 더한다)
14. 순열 검정: 추첨이 만든 분포 (네이만의 분산과 설계 기반 불확실성을 더한다)
15. 베이즈 추론과 부분 합동 (축소 구간, 순위 추론, 승자의 저주, 위계 모형을 더한다)
16. 마르코프 연쇄와 소득 이동 (전이 행렬의 추정과 표준오차를 더한다)

- A안의 대가: 옛 8장(거듭제곱 법칙)의 '다시 나온다'가 가리키는 장들(산업조직론 11장, 노동경제학 13장, 계산경제학 7장, 2부 2.3)의 역참조와, 옛 9~16장을 가리키는 약 9곳의 번호를 고쳐야 한다. 7장과 8장을 합친 장은 분량이 커지므로 케스텐과 우선적 연결은 진술로만 둔다(추론).
- B안(17장): 7장과 8장을 그대로 두고 표본조사를 9장 뒤(새 10장)에 넣는다. 번호 변경은 10장 이후만 생긴다. 시리즈 304장.
- 표본조사를 장으로 세워야 하는 이유(추론): 한국 독자가 이 시리즈에서 쓰는 공공 미시자료(경제활동인구조사, 가계금융복지조사, 지역별고용조사, 가계동향조사)가 모두 층화 집락 표본이고(5절), 설계의 13장 증거 문장('조사구 단위와 가구 단위로 각각 구하면 설계를 무시할 때 정밀도를 얼마나 과장하는지')과 15장 증거(시군구 고용률과 표본 크기)가 이미 표본 설계의 개념을 전제한다. 그 개념을 정의하는 장이 없다.

**권 9 계량경제학: 제안 목차(17장)**
1. 회귀는 조건부 평균이다
2. 다중회귀: 다른 원인을 고정한다 (선형확률모형, 로짓·프로빗과 한계 효과를 더한다)
3. 표준오차와 추론 (점근 이론, AAIW 2023의 군집 판단, 와일드 군집 부트스트랩, BDM의 가짜 법을 더한다)
4. 누락 변수와 측정 오차 (나쁜 통제와 충돌 변수, 패널의 개체 내 변환과 1차 차분을 더한다)
5. 동시성
6. 무작위 실험 (층화와 재무작위화, ANCOVA, 탈락과 리의 한계, 여러 결과 변수, 사전 등록, 요인 설계를 더한다)
7. **(새) 관찰된 변수로 고정한다: 매칭, 성향점수, 이중 기계학습** — 직업훈련은 참가자의 소득을 올렸는가? (랄론드 자료를 여기로 옮겨 채점 장치로 쓴다)
8. 결론은 설정에 얼마나 민감한가 (옛 7장. 시넬리–해즐릿, 명세 곡선, 여러 분석가 실험, 부분 식별을 더한다)
9. 도구변수 (옛 8장. tF, AR, 이동–점유, 판사 배정을 더한다)
10. 이중차분 (옛 9장. 2×2, 함수 형태, 이중 강건, 연속 처치, 처치 집단이 적을 때)
11. **(새) 시차 도입과 사건 연구, 그리고 합성 통제** — 규모별로 다른 해에 시작된 주 52시간제의 효과는 어떻게 재는가? (분해, CS·SA·BJS·dCDH, 사건 연구 그림, 사전 검정의 함정, 정직한 사전 추세, 합성 통제와 합성 이중차분)
12. 회귀불연속 (옛 10장. 견고한 편의 보정 구간, 이산 달리는 변수, 회귀 굴절과 집적을 더한다)
13. 서로 다른 효과 (옛 11장. 최소제곱의 가중치, 오염 편의, MTE, 인과 숲과 GATES, 처치 배정 규칙을 더한다)
14. 연결된 단위 (옛 12장)
15. 시계열과 정책 충격 (옛 13장. HAC, 단위근과 공적분, 국소 투영과 VAR의 관계, 예측 평가를 더한다)
16. 루카스 비판 (옛 14장. 매케이–울프 2023을 더한다)
17. 시뮬레이션으로 측정한다 (옛 15장. 앤드루스–겐츠코–샤피로 민감도를 더한다)

- 새 7장을 옛 7장(민감도) 앞에 두는 이유(추론): 옛 7장의 랄론드 비교는 '관찰 자료의 방법을 실험으로 채점한다'인데, 채점 대상인 방법(매칭, 성향점수)이 책 어디에도 정의되지 않았다. 방법을 먼저 세우고(새 7장) 그 방법이 기대는 무교란성이 얼마나 깨질 수 있는지 묻는(새 8장) 순서가 설계의 '고정한 것 → 반증 조건' 형식과 맞는다.
- 새 11장의 범위(추론): 합성 통제까지 한 장에 넣으면 분량이 크다. 합성 통제를 독립 장으로 세우면 권 9는 18장, 시리즈는 304~305장이 된다. 한국 정책은 '규모별·지역별 시차 도입'이 흔하고 '한 지역만 처치'(예: 한 광역시의 시범 사업)는 상대적으로 적으므로, 시차 도입을 장의 중심에 두고 합성 통제를 한 절로 두는 것을 권한다.
- 15장을 둘로 나누는 안(선택): 시계열 회귀의 기초(자기상관, HAC, 단위근, 공적분, 예측)와 정책 충격의 식별(VAR, 국소 투영, 고빈도 충격)을 나누면 권 9는 18장이 된다. 권 22 6장(거시계량의 세 길)과 권 8(중급 거시)이 VAR을 다시 쓰므로, 기초를 빼면 권 9 안에 단위근과 예측의 집이 없어진다. 표본 밖 예측은 권 1(경제학적 사고)의 '표본 밖 시험', 권 12(국제금융론)의 미스–로고프 비교, 권 13(화폐금융론)의 위기 예측이 쓰지만, 예측의 평가 방법(표본 밖 오차, 디볼드–마리아노)을 가르치는 장은 `docs/books/*.md`에서 찾지 못했다. 단위근, 공적분, HAC도 권 9 13장의 '허구적 회귀' 한 줄 밖에는 나오지 않는다(같은 grep).
- 패널을 독립 장으로 세우는 안(선택): MIT 14.32와 Kasy의 Ec 1126, Wooldridge(13~14장), Stock–Watson(10장), Hansen(17장), *Mixtape*(패널 장)가 모두 패널을 따로 둔다(1절). 이 보고서는 4장(개체 내 변환과 1차 차분)과 10장(양방향 고정효과)에 절로 넣는 것을 권하지만, 한국 독자가 KLIPS와 KLoSA 같은 패널을 가장 많이 쓴다는 점(5절)에서 독립 장의 근거도 있다.

**장 수를 늘리지 않는 대안과 그 대가**
- 권 9 옛 14장(루카스 비판)과 옛 15장(시뮬레이션)을 '구조 모형: 정책이 바뀔 때의 측정'으로 합친다(−1). 대가: 긴장의 장이 독립 장이 아니게 되고, 6.1절 분업표의 두 줄을 고친다.
- 권 9 옛 5장(동시성)을 도구변수 장의 첫 절로 합친다(−1). *Mastering 'Metrics*와 Stock–Watson은 연립방정식을 도구변수의 동기로 다룬다(1절 TOC). 대가: 5장은 가정 축 A8의 장(1부 그림 7.2)이므로 가정 축의 표를 고친다.
- 권 9 옛 15장(시뮬레이션으로 측정한다)을 권 10(계산경제학, 작업 6)으로 옮긴다(권 9 −1, 권 10 +1). 대가: 작업 배정이 5에서 6으로 바뀌고 6.1절 분업표를 고친다. 시뮬레이션 추정은 계산 없이는 할 수 없으므로 작업의 순서로는 오히려 자연스럽다.
- 위 셋 가운데 둘을 쓰면 권 9는 15장으로 남는다. 이 보고서는 셋 모두 권하지 않는다. 덜어 낼 장이 모두 이 설계가 긴장이나 가정 축으로 지정한 장이기 때문이다.

### Gaps
- `tools/check_works.py`를 제안 목차로 돌려 보지는 않았다(이 작업의 범위는 조사이고 설계 파일을 고치지 않았다).
- 장 수 변경이 사이트의 과목 페이지(`course.html?c=metrics`, 주차별)에 주는 영향은 보지 않았다.
