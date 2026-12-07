# 권 1·2·22 목차 구체화: 경제학적 사고, 경제원론, 경제학의 방법과 철학 (조사 시점 2026-11-19)

범위와 한계. 세 권의 설계 파일(`docs/books/01-reasoning.md`, `02-principles.md`, `22-method.md`)의 목차와 장마다의 다섯 항목을 먼저 읽고, 선도 강의·교재의 목차, 방법론 강의, 한국 자료와 비교했다. 판과 연도는 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_core.md`의 검증을 그대로 따르고 다시 확인하지 않았다. 조사 도중 세션의 웹 검색 한도가 다 찼다. 그 뒤에는 이미 알고 있던 1차 출처 페이지(ECOS 공개 API, KOSIS 통계표 페이지, RePEc 서지 페이지, AEA·LSE·OCW 페이지)만 직접 열었다. 그래서 2026년 노벨 경제학상, 한국 대학 강의계획서, 2022 개정 교육과정 '경제' 과목의 성취기준, 한국 최저임금 실증 연구는 확인하지 못했다(각 절의 Gaps).

인용 표기. 논문 서지 가운데 RePEc 페이지에서 제목·권·호·쪽을 대조한 것은 IDEAS 링크를 붙였다. "(서지 미대조)"는 이번에 대조하지 못한 표준 문헌이다. ECOS 수치는 2026-11-19에 한국은행 ECOS 공개 API(`sample` 키)로 직접 받은 값이다. KOSIS 표 이름은 같은 날 통계표 페이지의 `tblNm` 값으로 확인했다.

---

## 0. 선도 강의와 교재는 무엇을, 어떤 순서로 가르치는가

### Takeaway
2024–26년 원론의 표준 목차는 여전히 수요·공급 → 탄력성·정책 → 후생·세금 → 외부효과·공공재 → 소비자·기업·시장구조 → 요소시장·분배 → (정보·위험) → 측정 → 성장 → 금융·화폐 → 개방경제 → 단기 변동과 정책의 순서다. 다섯 대표 교재·강의 가운데 넷이 분배·불평등을, 셋 이상이 노동시장의 임금 결정과 정보·위험을 독립 단원으로 둔다. CORE 2.0과 Bowles–Carlin(2020)은 여기에 기후와 금융 불안정을 더한다. 방법론 강의(LSE PH311·PH434)는 효용 측정, 행동경제학의 도전, 이상화된 모형, 인플레이션 측정, 개발 개입의 효과 판별, 미시적 기초, 금융위기 예측 실패를 묻는다. 규범 쪽은 후생 측정, 불평등, 사회후생함수와 비용편익, 미래 세대, 시장과 도덕을 다룬다.

### Cited Findings
**원론 교재의 목차**
- Mankiw, *Principles of Economics* 11e(Cengage)는 38장이다. 1 Ten Principles, 2 Thinking Like an Economist, 3 Interdependence and the Gains from Trade, 4–6 수요·공급·탄력성·정부 정책, 7–9 소비자·생산자 잉여, 세금의 비용, 국제무역, 10 Externalities, 11 Public Goods and Common Resources, 12 **The Economics of Healthcare**, 13 The Design of the Tax System, 14–18 비용·경쟁·독점·독점적 경쟁·과점, 19 The Markets for the Factors of Production, 20 **Earnings and Discrimination**, 21 **Income Inequality and Poverty**, 22 The Theory of Consumer Choice, 23 Frontiers in Microeconomics, 24–25 국민소득과 생계비 측정, 26 Production and Growth, 27 Saving, Investment, and the Financial System, 28 The Basic Tools of Finance, 29 Unemployment, 30–31 화폐와 인플레이션, 32–33 개방경제, 34 AD–AS, 35 통화·재정정책, 36 **The Keynesian Cross**, 37 인플레이션과 실업의 단기 상충, 38 Five Debates over Macroeconomic Policy, 부록 **How Economists Use Data** — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/)
- Krugman–Wells, *Economics* 7e는 33장이다. 1 First Principles, 2 **Economic Models: Trade-offs and Trade**(부록 Graphs in Economics), 3–6 수요·공급, 잉여, Price Controls and Quotas, 탄력성, 7 Taxes, 8 International Trade, 9 Decision Making by Individuals and Firms, 10 Externalities, 11 Public Goods and Common Resources, 12 **The Economics of the Welfare State**, 13 The Rational Consumer, 14–15 비용과 완전경쟁, 16–18 독점·과점·독점적 경쟁, 19 **Factor Markets and the Distribution of Income**, 20 **Uncertainty, Risk, and Private Information**, 21–23 거시의 큰 그림·GDP와 CPI·실업과 인플레이션, 24 성장, 25 Savings, Investment Spending, and the Financial System, 26 **Income and Expenditure**, 27 AD–AS, 28 Fiscal Policy, 29 Money, Banking, and the Federal Reserve System, 30 Monetary Policy, 31 Inflation, Disinflation, and Deflation, 32 **Macroeconomics: Events and Ideas**, 33 International Macroeconomics — [Macmillan Learning](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)
- Acemoglu–Laibson–List, *Economics* 3e(Global)는 29장이다. 1 The Principles and Practice of Economics, 2 **Economic Science: Using Data and Models to Understand the World**, 3 Optimization, 4 Demand, Supply, and Equilibrium, 5–11 소비자, 판매자, 완전경쟁, 무역, 외부효과와 공공재, 조세와 규제, 요소시장, 12–14 독점, 게임이론, 과점, 15 시간과 위험의 상충, 16 정보의 경제학, 17 경매와 협상, 18 사회경제학, 19–20 거시 집계와 소득, 21 성장, 22 **Why Isn't the Whole World Developed?**, 23 고용과 실업, 24 신용시장, 25 통화제도, 26–27 단기 변동과 경기대응 정책, 28–29 무역과 개방거시 — [Pearson](https://pearson.com/en-au/subject-catalog/p/economics-global-edition/P200000002096/9781292411019). 장마다 실증 질문으로 열고 'Evidence-Based Economics'로 답한다 — [canon_core.md의 Pearson 확인](https://www.pearson.com/en-gb/subject-catalog/p/economics-global-edition/P200000002096/9781292411019)
- CORE *The Economy 2.0: Microeconomics* 10단원이다. Unit 1은 "Prosperity, inequality, and planetary limits"이다. 3 제약된 선택(노동 시간), 4 사회적 상호작용과 게임이론, 5 제도(환경 협상 문제 포함), 6 고용 관계와 임금 결정, 7 기업과 소수 기업의 가격 설정, 8 진입과 장기 균형, 9 대부와 차입, 10 외부효과·공공재·정보 문제가 이어진다. *Macroeconomics* 10단원은 1–2 공급 쪽(WS–PS) 모형, 3 수요 쪽(승수) 모형, 4 인플레이션이 있는 경기변동 모형, 5 재정·통화정책, 6 화폐·은행·금융, 7 환율제도와 통화 금융, 8 **금융위기와 환경위기**, 9 장기 성장과 지속 가능한 성장, 10 경제 주체로서의 정부다. 주제마다 질문과 실제 증거로 시작해 모형을 세우고 그 모형을 비판적으로 평가한다고 밝힌다 — [CORE, A note to instructors](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)
- Bowles and Carlin(2020)은 사뮤엘슨 1948년 교재가 틀을 정한 Econ 101을 바꿀 때가 되었다고 주장한다. 근거로 커지는 경제적 격차, 기후변화, 일의 미래, 금융 불안정을 든다. 새 도구도 하나의 기준 모형에 넣으면 1학년에게 가르칠 수 있다고 본다. Samuel Bowles and Wendy Carlin, "What Students Learn in Economics 101: Time for a Change," *JEL* 58(1): 176–214 — [AEA](https://www.aeaweb.org/doi/10.1257/jel.20191585)
- 학부 경제학 교수법 연구의 개관: Allgood, Walstad and Siegfried, "Research on Teaching Economics to Undergraduates," *JEL* 53(2): 285–325 (2015) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v53y2015i2p285-325.html)

**대학 강의**
- MIT 14.01(Gruber, 2023년 가을)은 26강이다. 1 도입과 수요·공급, 2 선호와 효용, 3 예산과 제약된 선택, 4 수요곡선과 소득·대체효과, 5 생산, 6 비용, 7–8 경쟁, 9 잉여, 10 후생경제학, 11–12 독점, 13–14 과점, 15–16 요소시장(노동, 자본), 17 시점 간 선택, 18–19 무역, 20 불확실성, 21 **사회보험**, 22 **효율과 형평**, 23 **정부의 재분배와 조세**, 24 외부효과, 25 행동경제학, 26 보건경제학 — [MIT OCW](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/calendar)
- MIT 14.02(2023년 봄)의 주제 순서는 Blanchard 8판을 읽는다. 경제의 측정, 재화·금융시장, IS–LM, 노동시장, 필립스 곡선과 AS–AD, 환율과 개방경제, 성장, 기대와 금리, 기간 구조와 주식시장, 소비와 투자, 기대와 정책, 재정정책 순이다 — [MIT OCW](https://live.ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/pages/topics-and-readings/)
- LSE EC1A3(Microeconomics I, 2026/27): 합리성과 개인 의사결정의 기초, 전략적 상호작용과 균형(게임이론), 소비자·기업의 전략적 선택·경매, 행동 모형, 개인 후생의 평가. 교재는 Acemoglu–Laibson–List *Microeconomics*(선택)이고, 시험 90% — [LSE](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1A3.htm)
- LSE EC1B3(Macroeconomics I, 2026/27): 장기 성과, 성장과 발전, 노동시장과 실업, 소비와 투자, 정책, **장기 재정 과제**, 거시경제학자의 개념과 도구. 지정 교재가 없고 Mankiw·Jones·Williamson과 국제기구 보고서, 연구 논문을 읽는다 — [LSE](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1B3.htm)
- Stanford Econ 1(2026년 여름) 교재는 Taylor and Weerapana, *Principles of Economics* Version 10.0(FlatWorld 2024)이다. 8주를 기본 핵심, 경쟁 균형 모형, 시간에 따른 산업 변화와 경쟁 이탈, 노동시장과 정책 쟁점, 금융·자본시장과 거시의 큰 그림, 장기 거시, 단기 거시, 거시 정책과 국제무역 순으로 나눈다. 개요에 "불평등, 위기, 실업", 인공지능·빅데이터를 명시한다 — [Stanford Summer syllabus PDF](https://edit-summer.stanford.edu/sites/summer/files/media/file/econ_1_syllabus_summer_2026.pdf). 2026년 겨울 학기 담당은 Mark Duggan이다 — [Stanford Economics](https://economics.stanford.edu/undergraduate/econ-1-introductory-economics-center-iec)
- Berkeley Econ 1(2025년 가을, James Campbell)은 "경제학 전반의 개관"으로 소개되지만 주차별 주제는 공개 페이지에 없다 — [Berkeley Classes](https://classes.berkeley.edu/node/444762)
- Harvard Ec 10a(2025년 가을)는 Laibson의 교수 페이지에 개설이 올라 있으나 페이지가 HTTP 403으로 열리지 않았다 — [Laibson page](https://laibson.scholars.harvard.edu/class/ec10a-principles-economics-microeconomics)

**방법론 강의와 교재**
- LSE PH311(Philosophy of Economics, 2026/27, BSc 철학과 경제학 필수)의 방법 쪽 주제: 효용이란 무엇이고 어떻게 측정하는가, 행동경제학의 '비합리성' 증거가 표준 미시이론을 무너뜨리는가, 이상화된 모형이 현실에 대해 무엇을 말하는가, 인플레이션 같은 변수를 어떻게 측정하는가, 어떤 개발 개입이 효과가 있는지 어떻게 아는가, 거시경제학에 미시적 기초가 필요한가, 경제학계가 금융위기를 예측하지 못한 책임이 있는가. 규범 쪽 주제: 후생의 정의와 측정·비교, 후생의 불평등은 부정의한가, 사회후생함수와 비용편익분석, 두통 여럿과 생명 하나의 상충, 미래 세대의 가중치, 조세·재산·시장의 윤리(무엇을 시장에서 팔면 안 되는가). 읽을거리: Hausman 선집, Bermudez, Cohen and Easterly, Hausman and McPherson, Adler, Satz — [LSE PH311](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH311.htm)
- LSE PH434(석사, 반 단위)는 PH311의 방법 쪽 일곱 질문과 같다. 읽을거리: Coyle *The Soulful Science*(2010), Hausman 선집 3판(2008), Bermudez(2009), Caplin and Schotter(2010), Hoover *The Methodology of Empirical Macroeconomics*(2001) — [LSE PH434](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH434.htm)
- Rodrik, *Economics Rules*(Norton 2015)의 장: Introduction(The Use and Misuse of Economic Ideas), 1 What Models Do, 2 The Science of Economic Modeling, 3 Navigating among Models, 4 Models and Theories, 5 When Economists Go Wrong, 6 Economics and Its Critics, Epilogue: The Twenty Commandments — [서점 목차(단일 출처)](https://bookcurl.com/products/economics-rules-9780198736905); 여섯 장 구성은 [Norton](https://wwnorton.co.uk/books/9780393246414-economics-rules)
- Morgan, *The World in the Model*(CUP 2012)은 모형화를 "증명의 방법이 아니라 탐구의 방법"으로 본다. 경제학자는 모형을 만들고, 질문하고, 모형 내부의 움직임으로 답을 보이고, 그 답을 바깥 세계와 잇는 서사를 짓는다. 장마다 사례가 하나씩이다. 케네의 경제표, 리카도의 '모형 농장', 에지워스 상자, 합리적 주체, 필립스의 수력 기계, 프리슈와 틴베르헌의 경기변동, 수요·공급 모형과 모형 실험, 시뮬레이션, 죄수의 딜레마 — [Wikipedia](https://en.wikipedia.org/wiki/The_World_in_the_Model:_How_Economists_Work_and_Think); 7장 "Model Experiments?"와 마지막 장 "From the World in the Model to the Model in the World"는 [CUP 목차](https://www.cambridge.org/core/books/world-in-the-model/contents/E9CE68D40928BC2A4F34F5D8A492E438)
- Reiss, *Philosophy of Economics*(Routledge 2013)의 목차: 1 Why, What and How. Part I 해석: 2 Explaining Economic Phenomena, 3 Rational-Choice Theory, 4 Game Theory, 5 Causation and Causal Tendencies, 6 Mechanisms, 7 Models, Idealization, Explanation. Part II 방법론: 8 **Measurement**, 9 Econometrics, 10 Experiments, 11 Evidence-Based Policy. Part III 윤리: 12 Welfare and Well-Being, 13 Markets and Morals, 14 Inequality and Distributive Justice, 15 Behavioral Economics and Nudge — [도서관 목차](https://www.prometeus.nsc.ru/acquisitions/16-05-31/cont16f.ssi). Reiss는 '이상화의 역설'(모형은 거짓이다, 그런데 설명한다, 참인 것만 설명한다)로 모형론을 짠다 — [Economics and Philosophy 서평](https://www.cambridge.org/core/journals/economics-and-philosophy/article/philosophy-of-economics-a-contemporary-introduction-julian-reiss-routledge-2013-xvi-331-pages/B37EE83C3B69522DB20EA7253250F00B)
- Boumans and Davis, *Economic Methodology* 2판(2015/16)의 장: 1 The Received View of Science, 2 Methodologies of Positive Economics, 3 Popper's Logic of Discovery, 4 **Kuhn and Lakatos**, 5 **The Sociology of Scientific Knowledge**, 6 **Rhetoric, Postmodernism, and Pluralism**, 7 Value Judgments in Economics — [서점 목차](https://bookcurl.com/products/economic-methodology-understanding-economics-as-a-science-9781137545558); [CiNii](https://ci.nii.ac.jp/ncid/BB21753256)

**한국 대학의 강의계획서**
- 서울대·연세대·고려대의 경제원론·경제학방법론 주차별 강의계획서는 공개 웹에서 찾지 못했다. 찾은 것은 다른 대학의 것이다. 경희대 경제학개론은 이준구·이창용 『경제학원론』 5판(2015)을 주교재로 쓰고 1주차에 '경제학의 성격'을 둔다 — [경희대 PDF](https://com.khu.ac.kr/resources/user/download/ice/경영학/경제학개론.pdf). 포스텍 경제학원론(2022년 2학기)도 공개되어 있다 — [POSTECH](https://plms.postech.ac.kr/local/ubion/course/syllabusV.php?id=5669)

### Inferences
- 권 2의 장 순서(수요·공급 → 존재 → 탄력성 → 세금 → 가계 → 기업 → 진입 → 독점 → 교환 → 공공재 → 측정 → 성장 → 승수 → IS–LM → 개방 → 필립스 → 자료)는 표준 순서와 대체로 맞는다. 표준에서 벗어나는 곳은 세 군데다. (1) 노동시장·분배 단원이 없다. (2) 정보·위험·신용 단원이 없다. (3) 교환과 특화가 Mankiw 3장·Krugman 2장처럼 앞이 아니라 9장에 있다. (3)은 9장이 13장의 일반균형 조정을 준비하므로 설계상 근거가 있다.
- 방법론 쪽에서 LSE의 일곱 질문 가운데 세 권의 설계에 장으로 없는 것은 '인플레이션 같은 변수의 측정'과 '금융위기 예측 실패의 책임'이다. 효용 측정과 후생 비교는 권 1 11장이 일부 다룬다.
- 한국의 경제학부 1학년은 고교에서 '경제'를 택하지 않았을 수 있다(2절 Gaps). 그러면 권 2는 고교 경제를 전제로 할 수 없다.

### Gaps
- Harvard Ec 10a/10b(Furman·Laibson), Berkeley Econ 1의 주차별 주제는 공개 페이지에서 확인하지 못했다(403 또는 비공개).
- 서울대·연세대·고려대의 경제원론과 경제학방법론 강의계획서를 찾지 못했다. 학교 수강편람 시스템은 로그인이 필요한 것으로 보인다.
- Mankiw 11판에서 새로 생긴 장(예: 12장 보건경제학이 11판 신설인지)은 출판사 페이지에 "new to this edition"이 없어 확인하지 못했다.
- 2026년 노벨 경제학상(2026년 10월 발표)은 nobelprize.org가 403을 돌려주고 검색 한도가 끝나 확인하지 못했다. 장의 '시기'나 '증거' 항에 최근 수상을 쓰려면 따로 확인해야 한다.

---

## 1. 권 1 경제학적 사고: 모형, 조건, 증거 (12장)

### Takeaway
설계는 장마다 1차 문헌과 한국 연습이 붙어 있어 단단하다. 빠진 것은 다섯 갈래다. 측정(지표는 무엇을 고정하는가), 쿤과 강건성 분석(반증만으로는 모형 선택을 설명하지 못한다), 통계적 유의성과 재현의 기초, 분배·후생·미래 세대의 규범 질문, 생성형 AI를 연구와 글쓰기에 쓰고 밝히는 규칙이다. 권고는 측정 장 하나를 더해 13장으로 하는 것이다. 나머지는 기존 장 안에 넣는다.

### Cited Findings

#### 1장. 주장과 조건문
- 설계는 경제학 문장을 정의·항등식·조건부 예측·경향·규범의 다섯 종류로 나눈다. (C ∧ A) → B와 후건 긍정의 오류, 가격·수량 부호 규칙, Shapiro(2022)의 품목별 수요·공급 분류를 다룬다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- 한국 수치: ECOS 소비자물가지수(901Y009)의 배추(항목 A01701, 월, 1975.01~) 지수는 2021년 9월 108.11, 2022년 9월 210.56(전년 같은 달보다 약 95% 상승), 2024년 9월 210.00이었다(2020=100) — [ECOS API 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009)
- 수량 쪽 자료: KOSIS 「재별 및 상품군별 소매판매액지수(2020=100.0)」 DT_1K41012, 「품목별 소비자물가지수(품목성질별: 2020=100)」 DT_1J22112 — [KOSIS DT_1K41012](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1K41012); [KOSIS DT_1J22112](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1J22112)
- 모형을 예측이 아니라 '우화'로 보는 Rubinstein의 입장. Ariel Rubinstein, "Dilemmas of an Economic Theorist," *Econometrica* 74(4): 865–883 (2006) — [IDEAS](https://ideas.repec.org/a/ecm/emetrp/v74y2006i4p865-883.html)
- Acemoglu–Laibson–List 2장과 Krugman–Wells 2장은 '모형'과 '자료'를 원론 맨 앞에 둔다 — [Pearson](https://pearson.com/en-au/subject-catalog/p/economics-global-edition/P200000002096/9781292411019); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

#### 2장. 고정한다: 마셜의 우리와 숨은 축
- 설계: 마셜의 우리, 음함수 정리, 자료에서 고정하는 네 방법, LaLonde(1986)의 실험 대 비실험 비교가 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md). LaLonde, "Evaluating the Econometric Evaluations of Training Programs with Experimental Data," *AER* 76(4): 604–620 (1986) (서지 미대조)
- 고정하는 일을 그래프로 적는 법(DAG)과 잠재적 결과의 관계: Guido Imbens, "Potential Outcome and Directed Acyclic Graph Approaches to Causality," *JEL* 58(4): 1129–1179 (2020) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v58y2020i4p1129-79.html)
- 연습의 자료: 고용노동부 조사는 KOSIS에 「고용형태별 임금 및 근로시간」(orgId 118, DT_118N_LCE0001)과 「직종, 학력, 연령계층, 성별 임금 및 근로조건」(DT_118N_PAYM32)으로 올라 있다 — [KOSIS LCE0001](https://kosis.kr/statHtml/statHtml.do?orgId=118&tblId=DT_118N_LCE0001); [KOSIS PAYM32](https://kosis.kr/statHtml/statHtml.do?orgId=118&tblId=DT_118N_PAYM32)

#### 3장. 모형은 세계다: 법칙적 기계와 나이트의 바퀴
- 설계: Gibbard–Varian(1978), Sugden(2000), Cartwright(1999), Morgan(2012)의 네 견해와 레몬 시장, Bond(1982)의 트럭 시장 시험이 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Akerlof, "The Market for 'Lemons'," *QJE* 84(3): 488–500 (1970) — [IDEAS](https://ideas.repec.org/a/oup/qjecon/v84y1970i3p488-500..html); Bond, "A Direct Test of the 'Lemons' Model: The Market for Used Pickup Trucks," *AER* 72(4): 836–840 (1982) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v72y1982i4p836-40.html)
- Gibbard and Varian, "Economic Models," *Journal of Philosophy* 75(11): 664–677 (1978); Sugden, "Credible Worlds," *Journal of Economic Methodology* 7(1): 1–31 (2000) (둘 다 서지 미대조)
- Morgan의 네 단계(만들기, 묻기, 보이기, 서사)와 '모형 실험'은 세계와 "공유하는 물질이 없다"는 점에서 실험과 다르다 — [Wikipedia](https://en.wikipedia.org/wiki/The_World_in_the_Model:_How_Economists_Work_and_Think)
- Reiss의 '이상화의 역설'(거짓인 모형이 어떻게 설명하는가)은 이 장의 질문("그림 한 장짜리 모형은 무엇에 대해 참인가")을 그대로 정식화한다 — [서평](https://www.cambridge.org/core/journals/economics-and-philosophy/article/philosophy-of-economics-a-contemporary-introduction-julian-reiss-routledge-2013-xvi-331-pages/B37EE83C3B69522DB20EA7253250F00B)
- Rodrik 1장 "What Models Do"와 3장 "Navigating among Models"는 모형을 조건부 우화로 읽는다 — [서점 목차](https://bookcurl.com/products/economics-rules-9780198736905)
- 강건성 분석: Kuorikoski, Lehtinen and Marchionni, "Economic Modelling as Robustness Analysis," *British Journal for the Philosophy of Science* 61(3): 541–567 (2010) (서지 미대조). 같은 결론이 서로 다른 비현실적 가정에서 나오면 그 결론은 가정의 특정 형태에 기대지 않는다는 논증이다.

#### 4장. 양손잡이: 두 경로와 결정적 조건
- 설계: 경쟁 노동수요와 수요독점의 두 경로, Card–Krueger(1994), Cengiz 외(2019), Kwak(2017), 한국의 2018년 16.4% 인상(6,470원 → 7,530원)이 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Card and Krueger, *AER* 84(4): 772–793 (1994) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v84y1994i4p772-93.html); Cengiz, Dube, Lindner and Zipperer, "The Effect of Minimum Wages on Low-Wage Jobs," *QJE* 134(3): 1405–1454 (2019) — [IDEAS](https://ideas.repec.org/a/oup/qjecon/v134y2019i3p1405-1454..html)
- 한국 수치: 2018년 시급 7,530원(16.4% 인상), 2019년 8,350원(10.9%, 820원 인상, 월 환산 174만 5,150원, 2018년 7월 14일 의결) — [뉴시스](https://mobile.newsis.com/view/NISX20180714_0000363608)
- 국내 보도는 2019년 5월에 "고용은 줄었지만 임금격차는 완화"를 정리했다. 원 연구의 서지는 확인하지 못했다 — [서울신문](https://www.seoul.co.kr/news/society/2019/05/21/20190521500092)

#### 5장. 반증 가능성: 포퍼, 뒤엠–콰인, 라카토슈
- 설계: Popper(1934), Duhem(1906), Quine(1951), Lakatos(1970), Samuelson–Solow(1960), Phelps(1967), Friedman(1968)이 있다. 쿤은 이 권, 권 2, 권 22 어디에도 없다(키워드 검색 0회) — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Boumans–Davis는 4장을 "Kuhn and Lakatos"로 묶는다 — [서점 목차](https://bookcurl.com/products/economic-methodology-understanding-economics-as-a-science-9781137545558)
- 한국 수치: ECOS 경제활동인구(901Y027, 실업률 I61BC)는 2022년 2.9%, 2023년 2.7%다. 소비자물가는 2022년 연평균 5.1% 올랐다(901Y009 총지수 102.50 → 107.72) — [ECOS 901Y027](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y027); [ECOS 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009)

#### 6장. 가정의 현실성: 프리드먼과 새뮤얼슨, 로드릭의 결정적 가정
- 설계: Friedman(1953), Samuelson(1963), Musgrave(1981), Machlup·Lester 논쟁, Alchian(1950), Gode–Sunder(1993), Smith–Suchanek–Williams(1988), Cliff–Bruten(1997), Becker(1962), Rodrik(2015)가 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Gode and Sunder, "Allocative Efficiency of Markets with Zero-Intelligence Traders," *JPE* 101(1): 119–137 (1993) — [IDEAS](https://ideas.repec.org/a/ucp/jpolec/v101y1993i1p119-37.html)
- Rodrik의 에필로그 "The Twenty Commandments"(경제학자와 비경제학자에게 각각 열 가지)는 장 끝의 단원 카드에 쓸 만한 규칙 목록이다 — [서점 목차](https://bookcurl.com/products/economics-rules-9780198736905); [Norton](https://wwnorton.co.uk/books/9780393246414-economics-rules)

#### 7장. 경향의 법칙: 밀과 하우스먼
- 설계: Mill, Hausman(1992), Jensen–Miller(2008)의 기펜재가 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Reiss는 5장 "Causation and Causal Tendencies"와 6장 "Mechanisms"를 따로 둔다 — [목차](https://www.prometeus.nsc.ru/acquisitions/16-05-31/cont16f.ssi)
- 연습 자료: ECOS 901Y009의 쌀(항목 A01101, 월, 1975.01~) — [ECOS 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009)

#### 8장. 인과: 상관에서 설계로(하벨모, 무작위 실험)
- 설계: Neyman(1923), Fisher(1935), Rubin(1974), Holland(1986), Haavelmo(1944), Krueger(1999)의 STAR, Angrist–Lavy(1999), Jepsen–Rivkin(2009)이 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- 크기 대신 유의성만 보고하는 관행을 비판한 글: McCloskey and Ziliak, "The Standard Error of Regressions," *JEL* 34(1): 97–114 (1996) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v34y1996i1p97-114.html)
- 신뢰성 혁명의 표준 서술: Angrist and Pischke, *JEP* 24(2): 3–30 (2010) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v24y2010i2p3-30.html)
- 출판된 연구의 재현 규모: I4R가 경제학 79편과 정치학 31편, 모두 110편을 다시 계산했다. 85%를 넘는 주장이 계산상 재현되었고, 유의한 추정치의 72%가 재분석에서도 같은 방향으로 유의했다. Brodeur et al., "Reproducibility and Robustness of Economics and Political Science Research," *Nature* 652: 151–156 (온라인 2026-04-01, doi 10.1038/s41586-026-10251-x) — [PDF](https://alexandercoppock.com/brodeur_etal_2026.pdf); [Miguel 페이지](https://emiguel.econ.berkeley.edu/research/reproducibility-and-robustness-of-economics-and-political-science-research/)

#### 9장. 불변성: 루카스 비판
- 설계: Lucas(1976), Goodhart(1975), Sargent(1982)와 1998년 물가안정목표제 도입 전후의 한국 필립스 곡선 연습이 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- 한국의 기대: ECOS 「기대인플레이션율(전국, 월)」 511Y003의 향후 1년 기대인플레이션율(FMB, 2002.02~)은 2021년 1월 1.8%에서 2022년 7월 4.7%로 올랐고 2023년 12월 3.2%였다 — [ECOS 511Y003](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/511Y003)

#### 10장. 모형을 고른다: 케인스가 해러드에게 쓴 편지와 로드릭
- 설계: Keynes–Harrod 편지(1938), Hausmann–Rodrik–Velasco(2005)의 성장 진단, Meese–Rogoff(1983)가 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- 2022년 한국의 수치(ECOS에서 계산): CPI 전년동월비는 2022년 7월 6.3%(108.73/102.26)다. 원/달러(731Y004, 항목 0000001)의 월 값은 2022년 10월 1,426.66원이다. 기준금리(722Y001, 0101000)는 2021년 12월 1.00%에서 2022년 11월 3.25%, 2023년 1월 3.50%가 되었다. 향후 1년 기대인플레이션은 2022년 7월 4.7%다 — [ECOS 722Y001](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/722Y001); [ECOS 731Y004](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/731Y004)
- Rodrik 3장 "Navigating among Models"와 5장 "When Economists Go Wrong"이 이 장의 짝이다 — [서점 목차](https://bookcurl.com/products/economics-rules-9780198736905)

#### 11장. 실증과 규범: 흄, 로빈스, 애로
- 설계: Hume, Robbins(1932), Kaldor–Hicks–Scitovsky 보상 원리, Condorcet, Black(1948), Arrow(1951), Kuziemko 외(2015)가 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- Kuziemko, Norton, Saez and Stantcheva, "How Elastic Are Preferences for Redistribution?," *AER* 105(4): 1478–1508 (2015) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v105y2015i4p1478-1508.html)
- LSE PH311의 규범 쪽 주제(후생의 측정과 비교, 불평등의 부정의, 사회후생함수와 비용편익, 미래 세대의 가중치, 시장과 도덕)는 설계의 11장보다 넓다 — [LSE PH311](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH311.htm)
- Reiss Part III(후생과 웰빙, 시장과 도덕, 불평등과 분배 정의, 넛지)와 Boumans–Davis 7장(가치판단) — [Reiss 목차](https://www.prometeus.nsc.ru/acquisitions/16-05-31/cont16f.ssi); [Boumans–Davis 목차](https://bookcurl.com/products/economic-methodology-understanding-economics-as-a-science-9781137545558)
- 미래 세대의 할인을 다루는 기후의 표준 문헌: Nordhaus, "Climate Change: The Ultimate Challenge for Economics," *AER* 109(6): 1991–2014 (2019) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v109y2019i6p1991-2014.html)
- 한국 분배 자료: KOSIS 가계금융복지조사의 「순자산 지니계수 현황」 DT_1HDAAD04, 「순자산 10분위별 가구의 순자산 점유율」 DT_1HDAAD03, 「소득분위별 자산, 부채, 순자산 점유율」 DT_1HDAAD02 — [KOSIS DT_1HDAAD04](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1HDAAD04)

#### 12장. 쓰기: 맥클로스키와 조건문 단락
- 설계: McCloskey(1983), Romer(2015)의 'mathiness', Casey–Glennerster–Miguel(2012)의 사전 분석 계획이 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- McCloskey, "The Rhetoric of Economics," *JEL* 21(2): 481–517 (1983) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v21y1983i2p481-517.html); Romer, "Mathiness in the Theory of Economic Growth," *AER* 105(5): 89–93 (2015) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v105y2015i5p89-93.html)
- 사전 분석 계획의 득과 실: Olken, "Promises and Perils of Pre-analysis Plans," *JEP* 29(3): 61–80 (2015) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v29y2015i3p61-80.html)
- 생성형 AI의 연구 활용: Korinek, "Generative AI for Economic Research: Use Cases and Implications for Economists," *JEL* 61(4): 1281–1317 (2023)은 착상과 피드백, 글쓰기, 배경 조사, 자료 분석, 코딩, 수학 유도의 여섯 영역을 든다. 2024년 가을판은 연구 홍보를 일곱째 영역으로 더했고, 2025년 8월판은 AI 에이전트를 다룬다 — [AEA](https://www.aeaweb.org/doi/10.1257/jel.20231736); [NBER w30957](https://www.nber.org/papers/w30957)
- AEA 학술지의 규칙: AI 소프트웨어는 저자가 될 수 없다. 원고 작성에 AI를 썼으면 투고 때 간단히 밝혀야 하고, 저자는 AI 산출물을 전적으로 책임지며 사실을 확인해야 한다. 심사자도 AI 사용을 밝혀야 하고, 원고를 학습에 쓰지 않는다고 보장하는 도구만 쓸 수 있다 — [AER Editorial Policy](https://www.aeaweb.org/journals/aer/editorial-policy)
- 그림 읽기와 자료 쓰기를 원론 부록으로 둔 예: Mankiw 11e 부록 "How Economists Use Data", Krugman–Wells 7e 부록 2 "Graphs in Economics" — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

### Inferences
- **장마다 덧붙일 것.**
  - 1장: Rubinstein(2006)의 '우화' 정의를 다섯 문장 종류 옆에 한 단락으로 둔다. next-series.md 4절이 이미 Rubinstein·O–R의 정의를 빌릴 것으로 정했다. 수량 쪽 연습 자료의 KOSIS 표 ID를 적는다(DT_1K41012).
  - 3장: Reiss의 이상화의 역설을 장 머리의 긴장으로 쓴다. 강건성 분석(Kuorikoski 외 2010)을 반증과 대비하는 한 절을 둔다. 이 절은 '반증 vs 강건성'의 자리이고, 5장이 다시 받는다.
  - 5장: 쿤의 패러다임과 정상과학을 라카토슈 앞에 한 절로 넣는다. 필립스 곡선의 1970년대는 '반증'으로도, '패러다임 전환'으로도, '퇴행하는 연구 프로그램'으로도 읽힌다. 세 독법을 표로 비교하는 연습이 Boumans–Davis 4장의 구성과 맞는다.
  - 8장: '유의성과 크기'(McCloskey–Ziliak 1996), '한 결과가 재현되는가'(I4R 2026의 85%와 72%)를 증거 항에 넣는다. 권 22 7장이 메타과학 전체를 맡고, 이 장은 독자가 논문 한 편을 읽을 때 물을 두 질문만 맡는다.
  - 11장: 분배와 미래 세대를 넣는다. 사회후생함수 하나(공리주의 대 롤스)와 할인율 하나(Nordhaus 2019)로, 같은 효율 판단이 가중치에 따라 뒤집히는 양손잡이 예를 만든다. 한국 자료는 KOSIS 순자산 지니(DT_1HDAAD04)다.
  - 12장: AI 사용 규칙을 쓰기 규율의 일부로 가르친다. AI가 쓴 문장도 저자가 사실을 확인하고, 투고 때 밝힌다(AER). 그림 하나를 조건문 단락으로 읽는 연습(원론 부록의 역할)을 더한다.
- **측정 장을 더할 근거.** LSE PH311과 PH434가 모두 "인플레이션 같은 변수를 어떻게 측정하는가"를 묻는다. Reiss도 8장을 측정에 쓴다. 설계에는 이 질문을 맡은 장이 없다. 권 2 11장은 정의를 가르치지만 '지수가 무엇을 고정하는가'(기준년 바구니가 숨은 축이라는 것)는 이 권의 일이다. 이 권의 '고정한다' 규율이 가장 직접 적용되는 대상이기도 하다.

#### 빠진 주제 (권 1)
1. 측정: 지수·지표가 고정한 것(바구니, 기준년, 경제활동인구의 정의). LSE 두 강의와 Reiss 8장
2. 쿤의 패러다임과 정상과학. Boumans–Davis 4장
3. 강건성 분석과 반증의 관계. Kuorikoski 외 2010
4. 통계적 유의성과 경제적 크기, 재현 가능성의 기초. McCloskey–Ziliak 1996, Brodeur 외 2026
5. 분배 정의, 후생 측정, 미래 세대 할인. LSE PH311 규범 쪽, Reiss Part III, Nordhaus 2019
6. 생성형 AI를 연구와 글에 쓰는 법과 밝히는 법. Korinek 2023과 AER 정책
7. 그림과 자료를 읽는 기초. Mankiw 부록, Krugman 부록 2, ALL 2장

#### 고칠 장 (권 1)
- **추가(12 → 13장).** 새 3장 "측정한다: 지수는 무엇을 고정하는가"를 2장(고정한다) 바로 뒤에 둔다. 질문 예: "2022년 소비자물가 5.1%는 누구의 생계비가 5.1% 올랐다는 말인가?" 기존 3~12장은 4~13장이 된다. 근거: LSE PH311·PH434, Reiss 8장. 2장의 '숨은 축' 규율이 자료의 정의에도 적용된다는 것을 보이는 자리다.
- **보강.** 5장에 쿤 한 절, 3장에 강건성 한 절, 8장에 유의성과 재현, 11장에 분배와 할인, 12장에 AI 사용 규칙과 그림 읽기를 넣는다. 장 수는 바뀌지 않는다.
- **대안(12장 유지).** 측정을 2장의 증거 면에 한 절로 넣고, 연습 하나(CPI 바구니 가중치 바꾸기)를 더한다. 측정의 철학(구성 타당성)은 권 22에서 다룬다(권 22의 고칠 장 참조).

### Gaps
- Shapiro(2022) FRBSF Economic Letter의 번호(2022-15)와 날짜는 이번에 대조하지 못했다. 한국은행이 같은 분해를 한국 CPI에 적용한 보고서가 있는지도 확인하지 못했다(검색 한도).
- 한국 학급 규모의 자연실험(8장)처럼 이 권의 증거를 한국 사례로 바꿀 국내 연구는 찾지 못했다.
- 2018~19년 최저임금 인상의 고용 효과에 관한 국내 실증 연구(KDI, 한국노동연구원 등)의 서지는 검색 한도로 확인하지 못했다.

---

## 2. 권 2 경제원론 (17장)

### Takeaway
설계의 17장은 원론의 표준 범위 가운데 세 덩어리를 뺀다. (1) 노동시장과 분배: 임금은 누가 정하는가, 최저임금, 불평등. (2) 위험·정보·신용: 보험, 비대칭 정보, 시점 간 선택과 은행. (3) 기후다. (1)은 다섯 대표 교재·강의 모두가 독립 단원으로 둔다. 권 1의 4장(최저임금의 양손잡이)이 권 2에 없는 수요독점 노동시장을 전제하므로 가장 급하다. 권고는 "노동시장과 분배" 한 장을 더해 18장으로 하는 것이다. 정보 문제는 CORE처럼 10장에 합치고, 기후는 10장의 둘째 사례로 넣는다. 17장을 지켜야 한다면 6장과 7장을 합쳐 자리를 만든다. 한국 자료는 아래 표에 ECOS 통계표 코드와 항목 코드, KOSIS 표 ID를 직접 확인해 적었다.

### Cited Findings

#### 한국 자료: 확인한 코드와 수치 (2026-11-19 ECOS API, KOSIS 페이지)
| 쓰는 장 | 계열 | 코드 | 확인한 수치 |
|---|---|---|---|
| 1, 17 | 소비자물가지수(월, 2020=100), 배추 | ECOS 901Y009 / A01701 | 2022.09 210.56, 2021.09 108.11, 2024.09 210.00 |
| 3 | 소비자물가지수, 휘발유 | ECOS 901Y009 / G02101 (1990.01~) | — |
| 7(권 1) | 소비자물가지수, 쌀 | ECOS 901Y009 / A01101 | — |
| 11 | 국내총생산에 대한 지출(계절조정, 실질, 분기) | ECOS 200Y108 | — |
| 11 | 국내총생산에 대한 지출(원계열, 실질) / 지출 디플레이터 | ECOS 200Y110 / 200Y112 | — |
| 11, 12 | 주요지표(연간): 실질성장률 | ECOS 200Y101 / 20101 | 1998 −4.9, 2009 0.8, 2020 −0.7, 2021 4.7, 2022 2.9, 2023 1.5, 2024 2.2, 2025 1.1(%) |
| 12 | 1인당 GNI(명목, 달러) | ECOS 200Y101 / 1010601 | — |
| 13 | 가계순저축률 | ECOS 200Y101 / 8010400 | 2018 4.8, 2019 6.2, 2020 11.9, 2021 9.5, 2022 7.1, 2023 7.0, 2024 8.5, 2025 8.6(%) |
| 11, 16 | 경제활동인구: 실업률 / 고용률 / 참가율 | ECOS 901Y027 / I61BC, I61E, I61D | 실업률 2000 4.4, 2020 4.0, 2022 2.9, 2023 2.7, 2025 2.8(%) |
| 11, 16 | 소비자물가 총지수(연) | ECOS 901Y009 / 0 | 1997 56.977 → 1998 61.258(+7.5%), 2007 78.01 → 2008 81.656(+4.7%), 2021 102.50 → 2022 107.72(+5.1%) |
| 14 | 한국은행 기준금리 | ECOS 722Y001 / 0101000 | 2020.05 0.50, 2021.08 0.75, 2022.11 3.25, 2023.01 3.50, 2024.10.11 3.25, 2024.11.28 3.00, 2025.02.25 2.75, 2025.05.29 2.50, 2026.07.16 2.75, 2026.08.27 3.00(%) |
| 14 | 본원통화(평잔, 계절조정) / M2 상품별(평잔, 계절조정) | ECOS 102Y004 / 101Y003 | — |
| 15 | 원/미국달러 매매기준율(월) | ECOS 731Y004 / 0000001 | 1997.06 889.49, 1997.12 1,484.08, 1998.01 1,706.80, 2008.09 1,130.40, 2008.11 1,390.09, 2009.02 1,429.46, 2022.10 1,426.66 |
| 15 | 수입물가지수(기본분류): 원화기준 W / 계약통화기준 C | ECOS 401Y015 | — |
| 15 | 국제수지 / 경상수지(계절조정) | ECOS 301Y013 / 301Y017 | — |
| 16 | 향후 1년 기대인플레이션율 | ECOS 511Y003 / FMB (2002.02~) | 2021.01 1.8, 2022.07 4.7, 2023.12 3.2(%) |
| 16 | 소비자동향조사(CSI) | ECOS 511Y002 | 물가수준전망 FMFA, 주택가격전망 FMFB 등 |
| 2, 부동산 | 주택매매가격지수(KB): 아파트(서울) | ECOS 901Y062 / P63ACA (2026.01=100) | 2017.01 58.9, 2019.12 72.4, 2021.12 95.3, 2022.12 92.5 |
| 부동산 | 가계신용(업권별, 분기) | ECOS 151Y001 | — |
| 9 | 성질별 수출입 | ECOS 901Y092 | — |

출처: [ECOS 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009) · [200Y101](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/200Y101) · [200Y108](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/200Y108) · [901Y027](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y027) · [722Y001](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/722Y001) · [731Y004](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/731Y004) · [401Y015](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/401Y015) · [511Y003](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/511Y003) · [901Y062](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y062). 731Y004의 월 자료는 달마다 두 값을 돌려준다. 표에는 첫 값을 적었다. 이 값이 설계 15장의 수치(889원, 1,707원, 1,427원)와 맞으므로 월평균으로 보인다.

| 쓰는 장 | KOSIS 표 이름 | orgId / tblId |
|---|---|---|
| 11, 16 | 소비자물가지수(2020=100) | 101 / DT_1J22003 |
| 11, 16 | 월별 소비자물가 등락률 | 101 / DT_1J22042 |
| 1(권 1), 11 | 품목별 소비자물가지수(품목성질별: 2020=100) | 101 / DT_1J22112 |
| 1(권 1) | 재별 및 상품군별 소매판매액지수(2020=100.0) | 101 / DT_1K41012 |
| 11, 16 | 성별 경제활동인구 총괄 / 연령별 경제활동인구 총괄 | 101 / DT_1DA7001S, DT_1DA7002S |
| 16 | 성/연령별 실업률 | 101 / DT_1DA7102S |
| 5 | 가구당 월평균 가계수지(전국, 1인이상) | 101 / DT_1L9U001 |
| 5 | 소득구간별 가구당 월평균 가계수지(전국, 1인이상, 실질) | 101 / DT_1L9U021 |
| 분배 | 순자산 지니계수 현황 / 순자산 10분위별 점유율 / 소득분위별 자산·부채·순자산 점유율 | 101 / DT_1HDAAD04, DT_1HDAAD03, DT_1HDAAD02 |
| 노동 | 고용형태별 임금 및 근로시간 / 직종·학력·연령계층·성별 임금 및 근로조건 | 118 / DT_118N_LCE0001, DT_118N_PAYM32 |
| 저출생 | 시도/합계출산율, 모의 연령별 출산율 | 101 / DT_1B81A21 |
| 저출생 | 인구동태건수 및 동태율 추이 / 주요 인구지표(추계) | 101 / DT_1B8000F, DT_1BPA002 |
| 지역 | 시도별 경제활동별 지역내총생산 | 101 / DT_1C81 |

출처: [KOSIS DT_1J22003](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1J22003) · [DT_1J22042](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1J22042) · [DT_1DA7001S](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1DA7001S) · [DT_1L9U001](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1L9U001) · [DT_1HDAAD04](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1HDAAD04) · [DT_118N_LCE0001](https://kosis.kr/statHtml/statHtml.do?orgId=118&tblId=DT_118N_LCE0001) · [DT_1B81A21](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1B81A21)

**한국의 사건 수치(ECOS 밖)**
- 최저임금: 2018년 7,530원(+16.4%), 2019년 8,350원(+10.9%) — [뉴시스](https://mobile.newsis.com/view/NISX20180714_0000363608)
- 합계출산율: 2023년 0.72명(역대 최저), 2024년 0.75명, 2025년 0.80명(확정치, 2026-08-26 발표, 출생아 25만 4,300명, +6.7%) — [KDI 경제교육·정보센터](https://eiec.kdi.re.kr/policy/materialView.do?num=285815); [노컷뉴스](https://nocutnews.co.kr/news/6568252); [뉴시스(잠정치)](https://www.newsis.com/view/NISX20260225_0003525439)

**한국의 경제교육 자료**
- 한국은행 경제교육은 「한은금요강좌」, 「한국은행 경제특강」, 「일반 경제강좌」, 「청소년 경제강좌」, 「교사 직무연수」를 운영하고, 대학생 「통화정책 경시대회」를 해마다 연다 — [한국은행 경제교육](https://www.bok.or.kr/portal/submain/submain/ecEdu.do?menuNo=201254)
- KDI 경제교육·정보센터(경제배움)는 한국은행과 정부 발간 자료, 통계 해설을 모아 둔다 — [KDI EIEC](https://eiec.kdi.re.kr/policy/materialView.do?num=285815)
- 2022 개정 교육과정은 고등학교 사회과에 '금융과 경제생활'을 융합 선택 과목으로 새로 두었다. 내용은 개인 금융, 디지털 금융, 금융사기 예방이다 — [KB Think](https://kbthink.com/savings/moneyclass/highschool-finance-economics.html); [교과서 비교 연구 초록](https://db.koreascholar.com/Article/Detail/442428)

#### 장마다

##### 1장. 수요와 공급
- 설계: 그림 1.1의 수요 P = 10I − Q와 공급 P = 1 + Q로 균형을 풀고, 기회비용을 정의하며, 소득 축 위의 곡면으로 '곡선 이동'을 가르친다. 결정적 가정은 A2(누구나 누구와도 거래)이고, 증거는 Vernon Smith(1962)의 실험이다. 자료는 KAMIS 배추 도매가격과 가락시장 반입량이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 대표 교재: Mankiw 4장, Krugman 3장, ALL 4장, MIT 14.01 1강 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903); [MIT OCW](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/calendar)
- ECOS 배추 지수: 2022년 9월 210.56(전년 같은 달 108.11), 2024년 9월 210.00 — [ECOS 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009)

##### 2장. 균형은 있는가: 조건문과 중간값 정리
- 설계: 명제·대우·필요충분조건, 초과수요 z(P), 중간값 정리, 가격 조정 P_{t+1} = P_t + k·z(P_t), Walras(1874), Arrow(1959), Plott–George(1992) — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 이 장에 해당하는 장은 다섯 대표 교재·강의 어디에도 없다(위 0절 목차들). 이 권의 고유한 장이다.
- 연습 자료(미분양과 아파트 가격)는 ECOS 901Y062(KB) 서울 아파트 지수로 대신하거나 보탤 수 있다. 이 지수는 2017년 1월 58.9에서 2021년 12월 95.3으로 약 62% 올랐다(2026.01=100) — [ECOS 901Y062](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y062)

##### 3장. 탄력성과 시간
- 설계: ε의 정의, 수입 전환점, 르샤틀리에 원리, 1979년 이란 혁명, Goodwin–Dargay–Hanly(2004), Mian–Sufi(2012). 자료는 오피넷 휘발유 가격과 소비량이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 대표 교재: Mankiw 5장, Krugman 6장 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/)
- ECOS 휘발유 CPI 항목 G02101(1990.01~)을 오피넷과 함께 쓸 수 있다 — [ECOS 901Y009](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y009)

##### 4장. 세금과 잉여
- 설계: 계단식 잉여, 세금 6의 자중손실 9, 귀착의 양손잡이(두 탄력성의 비), Dupuit(1844), Harberger(1964), Doyle–Samphantharak(2008). 자료는 2021년 11월 유류세 인하 전후의 휘발유 가격이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- Mankiw 6장(Supply, Demand, and Government Policies)과 Krugman 5장(Price Controls and Quotas)은 가격 상한·하한을 따로 다룬다. 설계의 4장 요약에는 가격 통제가 없다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

##### 5장. 가계의 선택과 수요
- 설계: u = √(xy), 한계효용 균등, 대체·소득효과, 대체 가능성(fungibility), Hoynes–Schanzenbach(2009). 자료는 KOSIS 가계동향조사의 분위별 식료품 비중이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- CORE Micro Unit 3은 같은 제약된 선택을 노동 시간 선택으로 가르친다 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)
- KOSIS 가계수지 표: DT_1L9U001(전국, 1인이상), DT_1L9U021(소득구간별, 실질). 소득 5분위별 표의 ID는 확인하지 못했다 — [KOSIS DT_1L9U001](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1L9U001)

##### 6장. 기업과 비용
- 설계: P = MC, 조업 중단, 매몰비용, 장기 평균비용 포락선, 바이너–웡 일화, Anderson–Kellogg–Salant(2018). 자료는 EPSIS 계통한계가격이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 대표 교재는 비용(Mankiw 14, Krugman 14)과 경쟁 기업·장기 공급(Mankiw 15, Krugman 15)을 두 장에 나눈다. 진입과 장기 균형은 둘째 장에 들어간다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

##### 7장. 진입과 장기 균형
- 설계: 기업 수 N을 축으로 한 장기 공급, 대표 기업(A1), Bresnahan–Reiss(1991). 자료는 LOCALDATA 일반음식점 개업·폐업이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- CORE Micro Unit 8(진입과 장기 균형)은 이 장과 같은 단위다 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)

##### 8장. 독점과 소수의 기업
- 설계: 마크업 1/|ε|, 쿠르노 복점과 내시 균형, 베르트랑, Edgeworth(1897), Reiffen–Ward(2005)의 복제약 진입. 자료는 공정위 시장구조 조사다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- ALL은 독점(12), 게임이론(13), 과점(14)을 세 장으로 나누고, LSE EC1A3은 게임이론을 미시 I의 두 축 가운데 하나로 둔다 — [Pearson](https://pearson.com/en-au/subject-catalog/p/economics-global-edition/P200000002096/9781292411019); [LSE EC1A3](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC1A3.htm)

##### 9장. 교환과 특화
- 설계: 생산가능곡선, 비교우위, 에지워스 상자와 계약곡선, 일본 개항(Bernhofen–Brown 2004), Ricardo(1817). 자료는 K-stat 품목별 수출이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- Mankiw 3장, Krugman 2장은 이 내용을 책 맨 앞에 둔다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)
- ECOS 「성질별 수출입」 901Y092 — [ECOS](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/901Y092)

##### 10장. 공공재와 외부효과
- 설계: 가로등 공공재(수직 합), 자발적 기부, 피구세, 다수결의 순환, Pigou(1920), Fehr–Gächter(2000). 자료는 1995년 쓰레기 종량제 전후의 1인당 생활폐기물이다. '기후'는 설계 전체에서 1회 나온다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- CORE는 Micro Unit 10에 외부효과, 공공재, 정보 문제를 함께 둔다. 기후는 Micro Unit 1, 4(게임이론과 기후변화)와 Macro Unit 8(환경위기)에 나온다 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)
- 기후를 원론 개편의 이유로 드는 글: Bowles and Carlin(2020) — [AEA](https://www.aeaweb.org/doi/10.1257/jel.20191585). 기후 경제학의 표준: Nordhaus(2019) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v109y2019i6p1991-2014.html)
- 비대칭 정보(Akerlof 1970)는 권 1 3장에만 있다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)

##### 11장. 경제 전체를 측정한다
- 설계: GDP의 세 방법, 명목과 실질, 디플레이터와 CPI, 실업률, 연쇄가중, Henderson–Storeygard–Weil(2012)의 야간 불빛. 자료는 ECOS 지출항목별 GDP다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- ECOS 코드: 지출 GDP(계절조정, 실질, 분기) 200Y108, 지출 디플레이터 200Y112, 경제활동인구 901Y027. KOSIS: 소비자물가지수 DT_1J22003, 월별 등락률 DT_1J22042 — 위 표
- Mankiw는 24장(국민소득)과 25장(생계비)을 둔다. Krugman 22장은 "GDP and the CPI"다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

##### 12장. 자본의 축적과 성장
- 설계: 솔로 모형(f(k) = k^0.35, s = 0.3, 손익분기 0.08k), 반감기 약 13년, 스프레드시트 계산, Solow(1956), Young(1995). 자료는 ECOS 총고정자본형성 비율과 PWT 자본 스톡이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- ALL 22장 "Why Isn't the Whole World Developed?"와 CORE Macro Unit 9(장기·지속 가능 성장)는 제도와 환경 한계를 성장 단원에 넣는다 — [Pearson](https://pearson.com/en-au/subject-catalog/p/economics-global-edition/P200000002096/9781292411019); [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)
- 한국 성장률: 1998년 −4.9%, 2009년 0.8%, 2020년 −0.7%, 2025년 1.1%(ECOS 200Y101/20101). 인구: 합계출산율 2023년 0.72, 2025년 0.80 — 위 표; [KDI EIEC](https://eiec.kdi.re.kr/policy/materialView.do?num=285815)

##### 13장. 소득과 지출: 절약의 역설
- 설계: 케인지언 크로스, 승수 2.5, 절약의 역설, 구성의 오류, Keynes(1936) 19장, Johnson–Parker–Souleles(2006). 자료는 ECOS 가계순저축률이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 한국 수치: 가계순저축률 2019년 6.2% → 2020년 11.9% → 2021년 9.5%. 실질성장률 2020년 −0.7%, 기준금리 2020년 5월부터 0.50% — 위 표
- Mankiw 11e는 36장으로 "The Keynesian Cross"를 둔다. Krugman 26장은 "Income and Expenditure"다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903)

##### 14장. 화폐, 금리, 총수요
- 설계: 대출이 예금을 만든다, IS–LM에서 총수요를 유도한다, 재정 승수의 양손잡이(M 고정이면 약 1.14, r 고정이면 2.5), Hicks(1937), Romer–Romer(2004). 자료는 ECOS 기준금리와 분기 성장률이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 기준금리 경로(ECOS 722Y001/0101000, 일별 변경일): 2024-10-11 3.25%, 2024-11-28 3.00%, 2025-02-25 2.75%, 2025-05-29 2.50%, **2026-07-16 2.75%, 2026-08-27 3.00%** — [ECOS 722Y001](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/722Y001)
- CORE Macro Unit 6(화폐·은행·금융)과 8(금융위기), Krugman 29장(Money, Banking, and the Federal Reserve System), Mankiw 27–28장(저축·투자·금융제도, 금융의 기초 도구)은 은행과 금융을 원론에 넣는다 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903); [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/)

##### 15장. 개방경제: 환율과 순수출
- 설계: 개방경제 승수 1/(1 − c + m), 수입물가의 환율 몫, 이자율 평형, 먼델–플레밍, 1997년 자유변동환율제, Ilzetzki–Mendoza–Végh(2013). 자료는 ECOS 수입물가지수의 원화·계약통화 기준이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 원/달러(ECOS 731Y004 월): 1997.06 889.49, 1997.12 1,484.08, 1998.01 1,706.80, 2008.09 1,130.40, 2008.11 1,390.09, 2022.10 1,426.66. 수입물가 401Y015의 통화계약구분 W(원화기준)와 C(계약통화기준)는 1971년부터 있다 — [ECOS 731Y004](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/731Y004); [ECOS 401Y015](https://ecos.bok.or.kr/api/StatisticTableList/sample/json/kr/1/5/401Y015)

##### 16장. 인플레이션, 실업, 기대
- 설계: 기대 부가 필립스 곡선 π = π^e − 1.2(u − 5), 기대 축의 곡면, MV = PY, Phillips(1958), Coibion–Gorodnichenko–Weber(2022). 자료는 KOSIS CPI, 실업률, ECOS 기대인플레이션이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 한국 수치: CPI 전년동월비 2022년 7월 6.3%, 연간 5.1%. 실업률 2022년 2.9%. 향후 1년 기대인플레이션 2022년 7월 4.7% — 위 표
- 실업을 따로 다루는 장: Mankiw 29장 "Unemployment", Krugman 23장, ALL 23장, MIT 14.02의 노동시장(Blanchard 7장). CORE Macro Units 1–2는 노동시장의 임금 설정(WS)과 가격 설정(PS)으로 공급 쪽을 세운다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [MIT OCW 14.02](https://live.ocw.mit.edu/courses/14-02-principles-of-macroeconomics-spring-2023/pages/topics-and-readings/); [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)

##### 17장. 데이터에 관계가 드러나는가
- 설계: 최소제곱, 그림 7.2의 동시성 편의(기울기 약 0 대 참값 −1), 날씨 도구변수, 누락변수 편의, Working(1927), Wright(1928), Angrist–Graddy–Imbens(2000). 자료는 KAMIS 배추에 산지 기상을 붙인 것이다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- Mankiw 11e의 부록 "How Economists Use Data"와 ALL 2장은 같은 내용을 책 앞쪽에 둔다 — [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Pearson](https://pearson.com/en-au/subject-catalog/p/economics-global-edition/P200000002096/9781292411019)

#### 설계에 없는 원론의 단원(둘 이상의 대표 교재·강의에 있음)
- **노동시장과 임금 결정**: CORE Micro 6(고용 관계와 임금 결정)과 Macro 1–2(WS–PS), Mankiw 19(요소시장)·20(소득과 차별), Krugman 19(요소시장과 소득 분배), ALL 11(요소시장)·23(고용과 실업), MIT 14.01 15–16강 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html); [Cengage](https://www.cengage.com/c/principles-of-economics-11e-mankiw/9798214050348/); [Macmillan](https://store.macmillanlearning.com/ca/product/Economics/p/1319415903); [MIT OCW](https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2023/pages/calendar)
- **불평등·빈곤·재분배**: CORE Micro 1 제목에 불평등이 있다. Mankiw 21(Income Inequality and Poverty), Krugman 12(Welfare State), MIT 14.01 21–23강(사회보험, 효율과 형평, 재분배와 조세), Bowles–Carlin(2020). Stanford Econ 1 개요도 불평등을 목표로 든다 — 위 출처; [Stanford PDF](https://edit-summer.stanford.edu/sites/summer/files/media/file/econ_1_syllabus_summer_2026.pdf)
- **위험·불확실성·정보**: Krugman 20, ALL 15–16, MIT 14.01 20–21강, CORE Micro 10 — 위 출처
- **시점 간 선택·신용·금융**: CORE Micro 9, Mankiw 27–28, Krugman 25, ALL 24, MIT 14.01 17강 — 위 출처
- **기후와 환경**: CORE Micro 1·4, Macro 8–9, Bowles–Carlin(2020) — 위 출처
- **정부 예산과 재정의 장기 과제**: CORE Macro 10, LSE EC1B3, Mankiw 38(정책 논쟁) — 위 출처
- **행동경제학**: MIT 14.01 25강, Mankiw 23(Frontiers), ALL 18(사회경제학), LSE EC1A3(행동 모형) — 위 출처
- **보건**: Mankiw 12, MIT 14.01 26강 — 위 출처
- **경제사상과 논쟁**: Krugman 32(Events and Ideas), Mankiw 38(Five Debates) — 위 출처

### Inferences
- **가장 급한 결함은 노동시장이다.** 권 1 4장은 "경쟁시장의 노동수요곡선과 수요독점의 노동공급곡선"을 두 경로로 쓴다. 그런데 권 2는 두 곡선을 어디서도 유도하지 않는다. 권 2 9장의 상태 줄은 "1~8장이 고정한 소득과 임금을 드러낸다"고 적지만, 다루는 법은 교환과 특화이고 임금 결정 모형이 아니다. 2018~19년 최저임금(16.4%, 10.9%)은 한국 원론의 가장 좋은 양손잡이 사례인데, 권 2에는 그 자리가 없다.
- **분배는 장 하나로 묶을 수 있다.** 노동시장 장의 숨은 축을 '임금을 정하는 쪽의 힘'(수요독점의 정도)으로 두면 분배가 같은 장에서 나온다. 기능적 분배(임금 몫)와 개인 분배(로렌츠, 지니, KOSIS DT_1HDAAD04)가 그것이다. MIT 14.01 22강(효율과 형평)의 내용이 여기에 들어간다.
- **정보 문제는 CORE처럼 10장에 합친다.** CORE Micro 10은 외부효과, 공공재, 정보 문제를 '시장이 없는 것'으로 함께 묶는다. 설계 10장의 상태 줄은 A5(완전 시장) 완화이므로 같은 축이다. 레몬 시장의 정리는 권 1 3장이 맡고, 권 2 10장은 보험과 역선택을 한 절로 둔다.
- **기후는 10장의 둘째 사례로 넣는다.** 쓰레기 종량제(1995)는 국지적 외부효과다. 기후는 세대를 넘는 외부효과이고, 할인율이 결론을 바꾸는 양손잡이다. 설계가 원론에서 뺀 '대기의 긴 시간 지평'은 환경경제학(권 18)의 바꾸는 한 가지이므로, 원론은 피구세의 논리를 한국 배출권거래제에 적용하는 연습까지만 둔다.
- **신용과 은행은 14장의 범위 안에서 보강한다.** 설계 14장은 "은행이 대출하면서 예금을 만든다"를 이미 가르친다. 시점 간 선택(이자율은 현재와 미래의 상대가격)은 5장의 예산선을 두 기간으로 바꾸는 연습 하나로 넣을 수 있다. 위기는 권 13(화폐금융론)이 맡는다.
- **4장에 가격 통제 한 절.** Mankiw 6장, Krugman 5장의 가격 상한과 하한은 세금과 같은 잉여 계산으로 풀린다. 최저임금을 가격 하한으로 미리 보이면 새 노동시장 장과 권 1 4장에 다리가 놓인다.
- **2026년의 금리 경로를 14·16장의 시기 항에 적는다.** ECOS는 2026년 7월 16일과 8월 27일에 기준금리가 2.50%에서 3.00%로 오른 것을 보여 준다. 설계가 쓰는 "2022년 이후"의 경로는 2026년에 한 번 더 꺾였다.
- **한국 독자의 출발선.** 2022 개정 교육과정에서 금융 과목('금융과 경제생활')이 새로 생겼다. 1학년이 고교에서 거시경제를 배우지 않았을 수 있으므로, 11장(측정)은 정의를 처음부터 세워야 한다.

#### 빠진 주제 (권 2)
1. 노동시장과 임금 결정(경쟁, 수요독점, 최저임금): 다섯 대표 교재·강의 모두
2. 분배와 불평등(기능적·개인적 분배, 지니, 재분배): 넷 이상
3. 위험·정보·보험: 넷
4. 시점 간 선택과 신용: 넷
5. 기후: CORE, Bowles–Carlin
6. 가격 통제(상한·하한): Mankiw, Krugman
7. 행동경제학(원론 수준): MIT, Mankiw, ALL, LSE
8. 정부 예산과 국가채무: CORE, LSE, Mankiw

#### 고칠 장 (권 2)
- **권고안(17 → 18장).** 새 10장 "노동시장과 분배: 임금은 누가 정하는가"를 9장(교환과 특화) 뒤에 둔다. 상태: 노동을 움직이고, 고용주의 임금 설정력을 숨은 축으로 세운다. 바꾸는 한 가지: 9장이 드러낸 임금을, 가격을 받아들이는 시장과 임금을 정하는 고용주의 두 경우로 푼다. 양손잡이: 최저임금 인상 → 고용(경쟁이면 감소, 수요독점이면 일정 범위에서 증가). 증거: 2018년 한국 최저임금 16.4% 인상과 Cengiz 외(2019)의 bunching 설계. 자료: KOSIS DT_118N_LCE0001, DT_1DA7002S, DT_1HDAAD04. 기존 10~17장은 11~18장이 된다.
- **보강(장 수 불변).** 4장에 가격 통제, 5장에 두 기간 예산선, 10장(새 11장)에 정보와 보험 한 절과 기후 사례, 11장(새 12장)에 지니와 로렌츠, 12장(새 13장)에 제도와 저출생(합계출산율 0.72 → 0.80), 14장(새 15장)에 2026년 금리 경로를 넣는다.
- **17장 유지안.** next-series.md는 "17장 안에서 주제를 고른다"고 정했다. 이 원칙을 지키려면 6장(기업과 비용)과 7장(진입과 장기 균형)을 "기업: 비용, 공급, 진입"으로 합친다. Mankiw 14–15장과 Krugman 14–15장도 이 범위를 두 장으로 다룬다. 그렇게 생긴 자리에 노동시장과 분배를 넣는다. 대가는 그림 3.1(포락선)과 3.2(N 축)를 한 장에 담아야 하는 분량이다.
- **두지 않을 것.** 보건(Mankiw 12)은 정보·보험 절의 사례(건강보험의 역선택)로 충분하다. 금융위기, 정책 규칙, 국가채무의 동학은 권 8·13·14에 남긴다.

### Gaps
- KOSIS 가계동향조사의 소득 5분위별 표, 가계금융복지조사의 처분가능소득 지니계수 표의 ID는 확인하지 못했다. DT_1HDLF01·04·05는 존재하지 않는 표로 나왔다.
- 한국 배출권거래제(2015년 시행)의 시행 연도와 가격 자료의 출처 페이지는 검색 한도로 확인하지 못했다. 연도는 쓰기 전에 환경부나 온실가스종합정보센터에서 확인해야 한다.
- 2026년 7월과 8월의 기준금리 인상 배경(물가, 환율, 가계부채 가운데 무엇인지)은 조사하지 못했다. ECOS 수치만 확인했다.
- 2022 개정 교육과정에서 '경제' 과목의 분류(일반선택인가 진로선택인가)와 성취기준은 고시문 원문을 열지 못해 확인하지 못했다. 국가교육과정정보센터(ncic.re.kr)의 교육부 고시 제2022-33호 [별책 7]을 봐야 한다.
- 한국은행의 대학생용 원론 수준 교재(예: 『알기 쉬운 경제지표해설』)의 최신판과 발행처는 확인하지 못했다.
- 2020년 긴급재난지원금의 한계소비성향을 추정한 국내 연구(13장 증거 후보)는 찾지 못했다.

---

## 3. 권 22 경제학의 방법과 철학 (12장)

### Takeaway
설계는 '고정한다'의 세 얼굴(수학, 증거, 철학)로 존재 정리, SMD, 안정성, 자본 논쟁, 루카스 비판, 거시계량, 신뢰성 혁명, 실험, ABM, 연결망, 역사를 다시 읽는다. 1차 문헌은 두껍다. 반면 2026년의 방법론 강의와 연구 현장이 묻는 네 가지가 비어 있다. 측정(물가와 국민소득의 숫자), 2008년 위기 예측 실패, 메타과학(재현, 사전 등록, 출판 편향, AEA 자료·코드 정책), 기계 학습과 생성형 AI다. next-series.md 4절은 Card–DellaVigna, Hamermesh, Chang–Li를 자료 연습으로 쓰겠다고 했지만 장 본문에는 셋 다 없다. 권고는 1장과 3장을 합치고, 7장을 둘로 나누고, 측정과 AI 장을 더해 14장으로 하는 것이다.

### Cited Findings

#### 1장. 존재 증명은 무엇을 증명했는가
- 설계: Arrow–Debreu(1954), McKenzie(1954), Debreu(1952, 1959), Hahn(1973), Hart(1975), Scarf(1967, 1973). 상태마다의 조건부 재화 시장(A5)이 결정적 가정이다 — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- LSE PH311·PH434의 "이상화된 모형은 현실에 대해 무엇을 가르치는가"가 이 장의 질문과 같다 — [LSE PH434](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH434.htm)
- Morgan 3장은 에지워스 상자를, 탐구의 대상이자 도구인 모형의 사례로 쓴다 — [Wikipedia](https://en.wikipedia.org/wiki/The_World_in_the_Model:_How_Economists_Work_and_Think)

#### 2장. 소넨샤인–만텔–드브뢰 정리와 대표 주체
- 설계: Sonnenschein(1972, 1973), Mantel(1974), Debreu(1974), Gorman(1953), Hildenbrand, Kirman(1992), Brown–Matzkin(1996), Krusell–Smith(1998), Kaplan–Moll–Violante(2018), Attanasio–Weber(1993) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- LSE의 "거시경제학에 미시적 기초가 필요한가"가 이 장과 5장에 걸친다. Hoover(2001)가 PH434의 읽을거리다 — [LSE PH434](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH434.htm)

#### 3장. 스카프의 경제와 안정성
- 설계: Samuelson(1941, 1947), Arrow–Hurwicz(1958), Arrow–Block–Hurwicz(1959), Scarf(1960), Arrow(1959), Hayek(1945), Fisher(1983), Saari–Simon(1978), Smith(1962), Anderson–Plott–Shimomura–Granat(2004) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 같은 질문(가격이 균형으로 가는가)을 권 2 2장이 중간값 정리와 가격 조정 규칙으로 먼저 세운다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)

#### 4장. 케임브리지 자본 논쟁
- 설계: Samuelson(1966), Fisher(1969), Shaikh(1974), Solow(1957), Cohen–Harcourt(2003), Han–Schefold(2006), Young(1995) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 이 장은 '총자본 K를 측정할 수 있는가'라는 측정의 질문이기도 하다. 권 22에서 측정을 다루는 유일한 장이다(키워드 검색).

#### 5장. 합리적 기대와 루카스 비판
- 설계: Muth(1961), Lucas(1976), Sargent–Wallace(1975), Kydland–Prescott(1977), Marschak(1953), Haavelmo(1944), Engle–Hendry–Richard(1983), Manski(2004), Coibion–Gorodnichenko(2015), Blanchard–Kahn(1980) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 권 1 9장(불변성: 루카스 비판)과 주제가 같다. 권 1은 논리 형식을, 권 22는 계량과 역사를 맡는다고 권 1 설계가 정한다 — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)

#### 6장. 거시계량의 세 길: 구조 모형, VAR, 설계
- 설계: Haavelmo(1944), Klein–Goldberger(1955), Sims(1980, 1992), Blanchard–Quah(1989), Christiano–Eichenbaum–Evans(1999), Uhlig(2005), Romer–Romer(2004), Ramey(2016), Gertler–Karadi(2015), Nakamura–Steinsson(2014, 2018a, 2018b), Smets–Wouters(2007), Leeper–Walker–Yang(2013). 2008년 이전의 기준 DSGE에 은행이 없었다는 점을 적는다 — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- LSE PH311·PH434는 "경제학계가 금융위기를 예측하지 못한 책임이 있는가"를 독립 질문으로 둔다. 설계에는 이 질문을 맡은 장이 없다(9장의 Farmer–Foley 2009가 동기로만 나온다) — [LSE PH311](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH311.htm)
- CORE Macro Unit 8은 금융위기와 환경위기를 한 단원으로 묶는다 — [CORE](https://books.core-econ.org/the-economy/microeconomics/0-5-note-to-instructors.html)
- 한국의 두 위기를 숫자로 보이면(ECOS) 1998년 실질성장률 −4.9%와 원/달러 1,706.80원(1998.01), 2009년 0.8%와 1,429.46원(2009.02)이다 — 위 2절 표

#### 7장. 신뢰성 혁명과 그 한계
- 설계: Leamer(1983), LaLonde(1986), Angrist–Pischke(2010), Imbens–Angrist(1994), Deaton(2010), Imbens(2010), Heckman–Urzua(2010), Cartwright–Hardie(2012), Allcott(2015), Brodeur 외(2016), Brodeur–Cook–Heyes(2020), Camerer 외(2016), Egger 외(2022), Goodman-Bacon(2021), de Chaisemartin–D'Haultfœuille(2020), Hahn–Todd–van der Klaauw(2001), Roth(2022) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 서지 대조: Leamer, "Let's Take the Con Out of Econometrics," *AER* 73(1): 31–43 (1983) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v73y1983i1p31-43.html); Deaton, "Instruments, Randomization, and Learning about Development," *JEL* 48(2): 424–455 (2010) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v48y2010i2p424-55.html); Imbens, "Better LATE Than Nothing," *JEL* 48(2): 399–423 (2010) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v48y2010i2p399-423.html); Brodeur, Lé, Sangnier and Zylberberg, "Star Wars: The Empirics Strike Back," *AEJ: Applied* 8(1): 1–32 (2016) — [IDEAS](https://ideas.repec.org/a/aea/aejapp/v8y2016i1p1-32.html); Brodeur, Cook and Heyes, "Methods Matter: p-Hacking and Publication Bias in Causal Analysis in Economics," *AER* 110(11): 3634–3660 (2020) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v110y2020i11p3634-60.html)
- 설계에 없는 메타과학 문헌:
  - Christensen and Miguel, "Transparency, Reproducibility, and the Credibility of Economics Research," *JEL* 56(3): 920–980 (2018) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v56y2018i3p920-80.html)
  - Olken, "Promises and Perils of Pre-analysis Plans," *JEP* 29(3): 61–80 (2015) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v29y2015i3p61-80.html)
  - Andrews and Kasy, "Identification of and Correction for Publication Bias," *AER* 109(8): 2766–2794 (2019) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v109y2019i8p2766-94.html)
  - Ioannidis, Stanley and Doucouliagos, "The Power of Bias in Economics Research," *Economic Journal* 127(605): F236–F265 (2017) (서지 미대조)
  - Chang and Li, "Is Economics Research Replicable? Sixty Published Papers from Thirteen Journals Say 'Often Not'," *Critical Finance Review* 11(1): 185–206 (2022) (서지 미대조. next-series.md가 이미 넣기로 정함)
  - Brodeur et al., *Nature* 652: 151–156 (2026): 110편, 계산 재현 85% 이상, 유의한 추정치의 72%가 같은 방향으로 유의, 재현된 효과 크기의 중앙값은 원래와 거의 같고, 경험 많은 연구팀일수록 강건성을 낮게 판정했다. 2024년 IZA 판("Mass Reproducibility and Replicability: A New Hope")은 사소한 문제를 빼고 약 25%의 연구에서 코딩 오류를, 재분석 추정치의 52%가 원래보다 작음을 보고했다 — [PDF](https://alexandercoppock.com/brodeur_etal_2026.pdf); [IZA 판](https://research.birmingham.ac.uk/en/publications/mass-reproducibility-and-replicability-a-new-hope/)
- 방법의 이동을 측정한 글: Currie, Kleven and Zwiers, "Technology and Big Data Are Changing Economics: Mining Text to Track Methods," *AEA P&P* 110: 42–48 (2020) — [IDEAS](https://ideas.repec.org/a/aea/apandp/v110y2020p42-48.html); Angrist, Azoulay, Ellison, Hill and Lu, "Economic Research Evolves: Fields and Styles," *AER P&P* 107(5): 293–297 (2017) — [IDEAS](https://ideas.repec.org/a/aea/aecrev/v107y2017i5p293-97.html)
- AEA 자료·코드 공개 정책(2026년 2월판, 이전 정책 모두 대체): 실증·시뮬레이션·실험 논문은 게재 승인 전에 복제에 충분한 자료, 코드, 계산 세부를 공개 저장소에 내야 한다. 최상위 디렉터리의 README(PDF)에는 자료 가용성 진술, 소프트웨어와 하드웨어, 실행 시간, 단계별 실행법, 프로그램과 표·그림의 대응을 적는다. 자료 편집인(Data Editor)이 재현 점검을 한다. 비공개 자료는 5년 이상 보존하고 코드는 공개해야 한다. 무작위 대조 실험은 AEA RCT Registry에 등록해야 한다. 이 정책 페이지에 생성형 AI 언급은 없다 — [AEA Data and Code Availability Policy](https://www.aeaweb.org/journals/data/data-code-policy)

#### 8장. 실험경제학과 행동경제학이 가정을 시험한 방법
- 설계: Smith(1962, 1982), Allais(1953), Becker(1962), Friedman(1953), Samuelson(1963), Afriat(1967), Gode–Sunder(1993), Grether–Plott(1979), Plott–Zeiler(2005), List(2003), Levitt–List(2007), Guala(2005), Gul–Pesendorfer(2008), Camerer(2015), Bronars(1987) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- LSE의 두 질문 "효용은 무엇이고 어떻게 측정하는가"와 "행동 증거는 표준 미시이론을 무너뜨리는가"가 이 장에 해당한다. 읽을거리는 Caplin and Schotter(2010), Bermudez(2009)다 — [LSE PH434](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH434.htm)
- Reiss 15장은 행동경제학을 넛지(규범)와 묶는다 — [목차](https://www.prometeus.nsc.ru/acquisitions/16-05-31/cont16f.ssi)

#### 9장. 복잡계와 행위자 기반 모형: 2부의 길
- 설계: Schelling(1971), Arthur(1989), Kirman(1993), Epstein(1999), Lux–Marchesi(1999), Axtell(2001), Farmer–Foley(2009), Card–Mas–Rothstein(2008), Poledna–Miess–Hommes–Rabitsch(2023) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 대형 언어 모형을 '시뮬레이션된 경제 주체'로 쓰는 제안: Horton, "Large Language Models as Simulated Economic Agents: What Can We Learn from Homo Silicus?," NBER WP 31122 (2023) — [IDEAS](https://ideas.repec.org/p/nbr/nberwo/31122.html)

#### 10장. 연결망 경제학
- 설계: Jackson–Wolinsky(1996), Ballester–Calvó-Armengol–Zenou(2006), Manski(1993), Bramoullé–Djebbari–Fortin(2009), Hulten(1978), Gabaix(2011), Acemoglu 외(2012), Baqaee–Farhi(2019), Carvalho 외(2021), Boehm–Flaaen–Pandalai-Nayar(2019) — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)

#### 11장. 경제학과 역사: 모형이 맞는 시기
- 설계: Menger(1883) 방법 논쟁, Hicks(1969), Fogel(1964), McCloskey(1976), David(1985), Arthur(1989), Solow(1985), Chow(1960), Bai–Perron(1998), Nunn(2009), Dell(2010), Kelly(2019), Conley–Kelly(2025), Rodrik(2015). 연습 자료에 KOSIS 합계출산율이 있다 — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 합계출산율 KOSIS 표는 DT_1B81A21(시도/합계출산율, 모의 연령별 출산율)이다. 2023년 0.72에서 2025년 0.80으로 올랐다 — [KOSIS DT_1B81A21](https://kosis.kr/statHtml/statHtml.do?orgId=101&tblId=DT_1B81A21); [KDI EIEC](https://eiec.kdi.re.kr/policy/materialView.do?num=285815)

#### 12장. 첫 논문 발표와 심사
- 설계: 15쪽 일곱 절, 제안서(4장 뒤), 초고(9장 뒤), 완성 원고, 동료 심사 둘(각 세 쪽), 답변서. 읽을 것은 McCloskey(2000) *Economical Writing* 2판, Thomson(2011), Varian(1997), Berk–Harvey–Hirshleifer(2017)다 — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md)
- 같은 권의 참고 서가는 McCloskey 3판(Chicago 2019)을 적는다. 12장의 '2판(2000)'과 어긋난다 — [22-method.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/22-method.md); 3판 확인은 [canon_core.md의 RePEc](https://ideas.repec.org/b/ucp/bkecon/9780226448077.html)
- Berk, Harvey and Hirshleifer, "How to Write an Effective Referee Report and Improve the Scientific Review Process," *JEP* 31(1): 231–244 (2017) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v31y2017i1p231-44.html)
- 출판 과정 자체의 자료(next-series.md가 자료 연습으로 쓰겠다고 한 것): Card and DellaVigna, "Nine Facts about Top Journals in Economics," *JEL* 51(1): 144–161 (2013) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v51y2013i1p144-61.html); Hamermesh, "Six Decades of Top Economics Publishing: Who and How?," *JEL* 51(1): 162–172 (2013) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v51y2013i1p162-72.html); Card, DellaVigna, Funk and Iriberri, "Are Referees and Editors in Economics Gender Neutral?," *QJE* 135(1): 269–327 (2020) — [IDEAS](https://ideas.repec.org/a/oup/qjecon/v135y2020i1p269-327..html); Heckman and Moktan, "Publishing and Promotion in Economics: The Tyranny of the Top Five," *JEL* 58(2): 419–470 (2020) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v58y2020i2p419-70.html); Lundberg and Stearns, "Women in Economics: Stalled Progress," *JEP* 33(1): 3–22 (2019) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v33y2019i1p3-22.html); Angrist, Azoulay, Ellison, Hill and Lu, "Inside Job or Deep Impact? Extramural Citations and the Influence of Economic Scholarship," *JEL* 58(1): 3–52 (2020) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v58y2020i1p3-52.html)
- '어려운 것만 세는' 경제학의 누락: Akerlof, "Sins of Omission and the Practice of Economics," *JEL* 58(2): 405–418 (2020) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v58y2020i2p405-18.html)
- AI 사용 규칙(AEA): 저자 자격 없음, 투고 때 사용을 밝힘, 저자가 사실을 확인함. 심사자는 커버레터에 밝히고, 원고를 학습에 쓰지 않는 도구만 쓴다 — [AER Editorial Policy](https://www.aeaweb.org/journals/aer/editorial-policy)

#### 설계에 없는 방법론의 주제
- **기계 학습과 생성형 AI(2017–26).** Mullainathan and Spiess, "Machine Learning: An Applied Econometric Approach," *JEP* 31(2): 87–106 (2017) — [IDEAS](https://ideas.repec.org/a/aea/jecper/v31y2017i2p87-106.html); Athey and Imbens, "Machine Learning Methods That Economists Should Know About," *Annual Review of Economics* 11: 685–725 (2019) — [IDEAS](https://ideas.repec.org/a/anr/reveco/v11y2019p685-725.html); Ludwig and Mullainathan, "Machine Learning as a Tool for Hypothesis Generation," *QJE* 139(2): 751–827 (2024) — [IDEAS](https://ideas.repec.org/a/oup/qjecon/v139y2024i2p751-827..html); Dell, "Deep Learning for Economists," *JEL* 63(1): 5–58 (2025) — [IDEAS](https://ideas.repec.org/a/aea/jeclit/v63y2025i1p5-58.html); Korinek(2023, 2024·2025 개정) — [AEA](https://www.aeaweb.org/doi/10.1257/jel.20231736); Horton(2023) — [IDEAS](https://ideas.repec.org/p/nbr/nberwo/31122.html)
- **측정.** LSE PH311·PH434의 "인플레이션 같은 변수를 어떻게 측정하는가", Reiss 8장 — [LSE PH311](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/PH/2026_PH311.htm); [Reiss 목차](https://www.prometeus.nsc.ru/acquisitions/16-05-31/cont16f.ssi)
- **지식사회학, 수사, 다원주의, 가치판단.** Boumans–Davis 5–7장 — [목차](https://bookcurl.com/products/economic-methodology-understanding-economics-as-a-science-9781137545558)
- **한국어 방법론 문헌.** 홍태희, 『경제철학과 경제학방법론』(박영사 2024)이 현재 참고서다 — [next-series.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/next-series.md)

### Inferences
- **7장은 둘로 나눌 만큼 무겁다.** 지금의 7장은 설계(LATE, RD, DiD의 새 추정량, 외적 타당성, 일반균형 확대)와 메타과학(p-해킹, 복제)을 한 장에 담는다. 2020–26년에 메타과학은 독립 영역이 되었다. Christensen–Miguel(2018)의 개관, AEA의 2026년 2월 정책, I4R의 *Nature* 2026 논문이 있다. 이 권의 작업은 8(질문과 논문)이고, 선행 작업이 7(심사와 답변)이므로, '결과가 살아남는가'를 장으로 세우면 12장의 복제 패키지와 심사 보고서가 그 장의 연습이 된다.
- **측정의 장이 이 시리즈에 하나도 없다.** 권 1(고정한다)과 권 22(세 얼굴) 모두 '고정'을 말하지만, 숫자 하나가 무엇을 고정했는지(CPI 바구니와 대체 편의, 연쇄가중, 경제활동인구의 정의, 가계생산의 누락)를 묻는 장은 없다. 4장(자본 논쟁)이 측정을 다루는 유일한 장이다. 권 1에 측정 장을 넣으면 권 22는 그 철학적 판(구성 타당성, 지수 이론, 권 2 11장의 정의를 다시 읽기)으로 받는다. 권 1에 넣지 않으면 권 22에 장으로 둔다.
- **2008년의 예측 실패는 6장과 9장 사이에 걸려 있다.** 6장은 "2008년 이전의 기준 모형에 은행이 없었다"를, 9장은 Farmer–Foley(2009)를 쓴다. LSE의 질문을 6장의 증거 면에 '예측 대 조건부 설명'(Rodrik 5장 "When Economists Go Wrong")으로 넣으면 장을 새로 만들지 않아도 된다.
- **AI 장이 필요한 이유.** 2023–26년에 연구의 도구가 바뀌었다. 텍스트가 자료가 되고(Dell 2025), 가설이 생성되고(Ludwig–Mullainathan 2024), 실험 대상이 시뮬레이션된다(Horton 2023). 학술지 규칙(AER의 AI 공개 의무)도 생겼다. 이 권의 질문 "각 방법이 무엇을 보장하고 무엇을 보장하지 못하는가"를 그대로 적용할 수 있는 새 방법이다. 다만 9장(ABM)의 '생성으로 얻는 해'와 겹치므로, 장을 따로 두지 않고 9장을 "계산으로 얻는 설명: 행위자 기반 모형에서 언어 모형까지"로 넓히는 대안도 있다.
- **1장과 3장은 합칠 수 있다.** 둘 다 '수학의 얼굴'에서 일반균형의 존재와 안정성을 다시 읽고, 같은 1차 문헌(Arrow 1959, Scarf)을 쓴다. 권 2 2장과 권 6이 안정성을 이미 한 번씩 다룬다.
- **12장의 형식을 2026년 규범에 맞춘다.** 첫 논문 원고에 다섯 부속물을 요구하면 현재 학술지의 실제 요구와 같아진다. (1) 자료 가용성 진술과 README가 있는 복제 패키지(AEA 2026년 2월판의 항목), (2) 증거 절이 미완이면 사전 분석 계획 형식(Olken 2015), (3) AI 사용 진술(AER), (4) 심사 보고서(Berk 외 2017), (5) 답변서. 읽을 것의 McCloskey 판을 3판(2019)으로 고친다.

#### 빠진 주제 (권 22)
1. 측정: 물가·국민소득·실업의 숫자. LSE 두 강의, Reiss 8장
2. 2008년 위기와 예측의 책임. LSE 두 강의, CORE Macro 8
3. 메타과학: 재현, 복제, 사전 등록, 출판 편향, AEA 자료·코드 정책. Christensen–Miguel 2018, Olken 2015, Andrews–Kasy 2019, Brodeur 외 2026, AEA 2026
4. 기계 학습과 생성형 AI. Mullainathan–Spiess 2017, Athey–Imbens 2019, Ludwig–Mullainathan 2024, Dell 2025, Korinek 2023, Horton 2023, AER의 AI 정책
5. 출판과 직업의 사회학: 상위 5개 학술지, 성별, 인용. Card–DellaVigna 2013, Hamermesh 2013, Heckman–Moktan 2020, Card 외 2020, Lundberg–Stearns 2019. next-series.md에서 약속했지만 본문에 없다
6. 효용 측정과 후생의 규범. LSE PH311 규범 쪽, Reiss Part III. 권 1 11장과 나눈다
7. 쿤, 지식사회학, 수사, 다원주의. Boumans–Davis 4–6장

#### 고칠 장 (권 22)
- **권고안(12 → 14장).**
  1. 존재와 안정성: 증명은 무엇을 보장했는가(현 1장과 3장을 합친다)
  2. 소넨샤인–만텔–드브뢰 정리와 대표 주체
  3. 케임브리지 자본 논쟁
  4. **측정한다: 물가지수와 국민소득은 무엇을 고정하는가**(새 장. 권 1에 측정 장을 넣으면 그 장을 다시 읽는 장)
  5. 합리적 기대와 루카스 비판
  6. 거시계량의 세 길(+ 2008년 예측 실패를 증거 면에)
  7. 신뢰성 혁명과 그 한계(설계와 외적 타당성)
  8. **결과는 살아남는가: 재현, 복제, 사전 등록, 출판**(새 장. 현 7장의 메타과학 부분, AEA 정책, I4R 2026, Card–DellaVigna와 Hamermesh 자료 연습)
  9. 실험경제학과 행동경제학(+ 효용의 측정)
  10. 복잡계와 행위자 기반 모형
  11. 연결망 경제학
  12. 경제학과 역사: 모형이 맞는 시기
  13. **기계 학습과 언어 모형: 새 도구는 무엇을 보장하는가**(새 장)
  14. 첫 논문 발표와 심사(부속물 다섯을 요구한다)
- **이유.** 넷 가운데 셋(측정, 메타과학, AI)은 LSE 강의나 2020–26년의 JEL·AEA 문헌이 독립 주제로 다룬다. 이 권의 작업 8(첫 논문)의 산출물이 현재 학술지 규칙을 따르게 하는 데 필요하다. 1장과 3장의 통합은 권 2 2장과 권 6이 이미 안정성을 다루므로 중복을 줄인다.
- **12장 유지안.** 1장과 3장을 합치고 7장을 나눈다(12장 유지). 측정은 권 1로 보내고, AI는 9장에 넣는다(9장 제목을 "계산으로 얻는 설명"으로).
- **문서 고침.** 12장 읽을 것의 McCloskey를 2판(2000)에서 3판(2019)으로 고친다.

### Gaps
- Ioannidis–Stanley–Doucouliagos(2017), Chang–Li(2022), Kuorikoski 외(2010), Sugden(2000), Gibbard–Varian(1978)의 권·쪽은 이번에 RePEc에서 대조하지 못했다. 표준 문헌이지만 쓰기 전에 확인해야 한다.
- I4R의 *Nature* 2026 논문은 공저자가 많다. 저자 목록 전체와 최종 수치는 PDF 1차본(위 링크)으로 확인해야 한다. 검색 요약의 수치만 옮겼다.
- 한국 경제학계의 자료·코드 공개 정책(예: 『경제학연구』, *Korean Economic Review*)과 한국 대학의 경제학방법론 강의계획서는 조사하지 못했다.
- 한국은행이나 KDI가 2008년 위기 이후 DSGE의 은행 부문을 어떻게 보강했는지(6장의 한국 사례 후보)는 조사하지 못했다.

---

## 4. 세 권 사이: 같은 주제를 누가 맡는가

### Takeaway
세 권은 루카스 비판, 신뢰성 혁명, 쓰기, 규범을 나누어 맡는다. 새로 넣을 측정, 재현, AI, 분배에 대해서도 같은 분업 규칙을 미리 정해야 한다. 원칙은 설계가 이미 쓰는 것을 따른다. 권 1은 논리 형식과 독자가 논문 한 편에 물을 질문을, 권 2는 모형과 한국 자료를, 권 22는 역사, 계량, 직업의 규칙을 맡는다.

### Cited Findings
- 권 1 설계는 "이 책은 두 긴장의 논리 형식을 맡고, 그 권들은 모형과 자료를 맡는다"고 정한다(루카스 비판과 사회의 선호) — [01-reasoning.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/01-reasoning.md)
- 권 2 설계는 애로 정리의 진술과 철학을 권 1 11장에 넘긴다 — [02-principles.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/books/02-principles.md)
- 권 22는 첫 논문 작업에서 Head의 서론 공식, McCloskey 3판, Thomson 2판, Berk–Harvey–Hirshleifer, AEA 정책에 맞춘 모의 복제 패키지를 쓰기로 했고, Card–DellaVigna, Card 외, Hamermesh, Chang–Li, Brodeur 외를 자료 연습으로 쓰기로 했다 — [next-series.md](https://github.com/voidmain443/Frontier_economics_BA/blob/main/docs/next-series.md)
- CORE *The Economy 2.0*은 CC BY-NC-ND 4.0이고, Carlin–Soskice 2판과 Bowles–Halliday의 무료 PDF도 같은 이용허락이다(canon_core.md의 확인). 인용과 링크는 되지만 번역과 각색은 안 된다 — [CORE books](https://books.core-econ.org/the-economy/); [CORE](https://www.core-econ.org/)

### Inferences
| 주제 | 권 1(읽기) | 권 2(원론) | 권 22(방법과 철학) |
|---|---|---|---|
| 측정 | 지수가 고정한 것(새 3장) | 정의와 한국 계열(11장) | 구성 타당성과 지수 이론(새 4장, 또는 권 1에 맡김) |
| 노동과 분배 | 최저임금의 양손잡이 형식(4장) | 두 노동시장 모형과 한국 2018–19(새 10장) | — |
| 규범 | 실증과 규범, 애로, 분배와 할인(11장) | 효율과 형평의 계산(새 10장, 4장) | 후생 측정(9장에 한 절) |
| 재현과 사전 등록 | 논문 한 편에 묻는 두 질문(8장) | — | 메타과학 전체와 AEA 정책(새 8장) |
| AI | 쓰고 밝히는 규칙(12장) | — | 도구가 보장하는 것(새 13장) |
| 기후 | 할인율의 규범(11장) | 피구세와 배출권(10장의 사례) | — |
| 2008과 1997 | 모형 선택의 사례(10장) | 환율과 수요의 숫자(13–15장) | 예측의 책임(6장) |
- 어떤 권도 CORE의 그림이나 문장을 옮기지 않는다. CORE 2.0의 단원 구조(질문 → 증거 → 모형 → 평가)는 이 시리즈의 14부 장 형식과 이미 같은 생각이므로, 단원 순서와 주제 선택의 근거로만 인용한다.

### Gaps
- 권 6(중급 미시), 권 8(중급 거시), 권 13(화폐금융론), 권 15(노동), 권 18(환경)의 설계는 이번 범위 밖이라 읽지 않았다. 새 장이 그 권들과 겹치는지는 그 권의 담당 노트와 맞춰 봐야 한다.
