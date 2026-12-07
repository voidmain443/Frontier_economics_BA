# 3부 교재 권 6·7·20 목차 구체화: 중급 미시경제학, 게임이론, 행동경제학 (2026-11-19 조사)

조사 범위: `docs/books/06-micro.md`, `07-games.md`, `20-behavioral.md`의 목차와 장별 다섯 항목을 읽고, 주요 강의계획서·교재 목차·원 논문과 대조했다. 판(edition) 검증은 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_core.md`, `canon_fields.md`의 결과를 그대로 쓰고 다시 하지 않았다. 논문 서지(저자, 연도, 학술지, 권(호), 쪽)는 Crossref API(api.crossref.org)로 2026-11-19에 대조했고, 대조한 항목에는 DOI를 붙였다. DOI가 없는 항목은 "미확인"으로 표시했다. 조사 도중 이 세션의 웹 검색 한도(에이전트 공유 200회)가 소진되어, 그 뒤의 사실은 이미 연 페이지, 알려진 주소의 직접 열람, Crossref 대조로만 확인했다. 그 때문에 비어 있는 곳은 각 절의 Gaps에 적었다. Bowles–Halliday와 OBP 책(CC BY-NC-ND)은 인용과 링크만 한다. 장 번호는 설계안의 현재 번호로 쓰고, 이 노트가 제안하는 새 번호는 "(제안 n장)"으로 덧붙인다. 각 권의 Cited Findings에서 "아래 인용 검증표"라고 적은 논문은 그 권 끝의 표에 Crossref 결과가 있다.

## 0. 세 권 공통: 주요 강의와 교재는 무엇을, 어떤 순서로 가르치는가

### Takeaway
확인한 강의(MIT 14.04, 14.12, 14.13, LSE EC2A1, EC310, Stanford Econ 136·160)는 설계안이 이미 가진 핵심(선택, 비용, 경쟁, 일반균형, 내시·부분게임·베이즈 균형, 현재 편향·기준점·사회적 선호)을 거의 같은 순서로 가르친다. 설계안에 없고 둘 이상의 강의·교재에 되풀이되는 것은 계약과 메커니즘 설계(MIT 14.04, MIT 14.12, Tadelis), 합리화 가능성(MIT 14.12 두 해, Osborne 12장), 값싼 말(MIT 14.12 2025, Tadelis), 짝짓기와 시장 설계(Stanford Econ 136, Osborne 8.7절, Maschler–Solan–Zamir 2판), 위험 분담(MIT 14.04), 투영 편향·행복·행동 후생(LSE EC310, MIT 14.13)이다.

### Cited Findings
- **MIT 14.04 Intermediate Microeconomic Theory (Robert Townsend, Fall 2020)**. 강의 21개의 순서: Introduction; Preferences; Income and Substitution Effects; Production and Profit Maximization; Uncertainty; Dynamic Optimization; Pareto Optimality; Risk-Sharing Application I·II; Financial Modeling; Contracts and Mechanism Design I·II; Walrasian Equilibrium and International Trade; Trade Application I·II; Welfare Theorems; Existence of Equilibria; Gorman Aggregation; Identification; Failure of Welfare Theorems; Monetary Theory — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/). 강의 소개는 "contract theory and mechanism design", "the content of theory for data", 분산원장(Bitcoin)이 가능하게 한 시장을 주제로 든다 — [MIT OCW 14.04 syllabus](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/syllabus/).
- **MIT 14.12 Economic Applications of Game Theory (Ian Ball, Fall 2025)**. 강의 25개: Individual Decision-Making; Representation of Games; Dominance; Rationalizability; Nash Equilibrium; Imperfect Competition; Zero-Sum Games; Backward Induction; Negotiation; Subgame-Perfect Nash Equilibrium; One-Shot Deviation Principle and Bargaining; Finitely Repeated Games; Infinitely Repeated Games; Folk Theorem; Implicit Cartels; Bayesian Games; BNE Applications; Auctions; Revenue Equivalence; Ad Auctions; Perfect Bayesian Equilibrium; Signaling; Bargaining with Incomplete Information; Cheap Talk; Common Knowledge — [MIT OCW 14.12 F2025 calendar](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/pages/calendar/). 교재를 지정하지 않고, 선수 과목은 14.01과 14.04 또는 확률 과목 하나이며, 강조점은 "conceptual rather than technical"이다 — [MIT OCW 14.12 F2025 syllabus](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/pages/syllabus/).
- **MIT 14.12 (Muhamet Yildiz, Fall 2012)**. 강의 노트의 장: Decision Theory, Representation of Games, Dominance, Rationalizability, Nash Equilibrium, Imperfect Competition, Backward Induction, Negotiation, SPE, Repeated Games, Implicit Cartels, Static/Dynamic Games with Incomplete Information, Bargaining with Incomplete Information. 공식 교재는 Gibbons, *Game Theory for Applied Economists* — [MIT OCW 14.12 F2012 lecture notes](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2012/pages/lecture-notes); [표목차 PDF](https://www.ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2012/61572392501c282ac81968a9fdd897ec_MIT14_12F12_tableofcontnts.pdf). 두 해 모두 합리화 가능성과 불완비 정보 흥정을 둔다.
- **LSE EC2A1 Microeconomics II (Daniel Sturm, Matthew Levy, 2026/27)**. 1부: 시장 체계의 일반균형; 세금·할당 같은 정부 개입; 시장 실패(시장지배력, 외부효과, 공공재, 비대칭 정보); 실패에 대한 개입; 불평등과 사회후생함수. 2부(게임이론): 전개형과 전략형; 순수·혼합 내시 균형; 역진 귀납과 부분게임 완전성; 반복 게임; 불완비 정보 게임과 믿음의 정련. 겨울 학기 교재는 Watson, *Strategy* 3판(Norton 2013). 시험 70%, 연속 평가 30% — [LSE EC2A1 2026/27](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2A1.htm).
- **LSE EC310 Behavioural Economics (2026/27)**. 순서: Reference Dependent Preferences and Loss Aversion; Social Preferences; Hyperbolic Discounting; Naiveté and Self-Control; Projection Bias; Happiness and Adaptation; Heuristics and Biases; Inattention and Shrouding; Nudging and Framing; Behavioural Welfare Analysis. 읽을거리: Congdon, Kling and Mullainathan, Rabin, DellaVigna(2009), Fehr and Gächter, Laibson(1997), Camerer et al.(택시 기사), Gabaix and Laibson(감춰진 속성), Benartzi and Thaler(SMarT), Kahneman and Tversky(1979). 평가는 시험 100% — [LSE EC310 2026/27](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC310.htm).
- **MIT 14.13 Psychology and Economics (Frank Schilbach, Spring 2020)**. 교재 없이 논문과 문제 세트로 가르치고, 시간·위험·기준점·사회적 선호, 제한된 주의, 믿음, 정체성, 기본값과 넛지, 빈곤, 행복과 정신 건강, 정책을 다룬다(이전 조사 결과) — [canon_fields.md의 MIT 14.13 항목](https://ocw.mit.edu/courses/14-13-psychology-and-economics-spring-2020/pages/syllabus/).
- **Harvard Ec 1030 Psychology and Economics (Laibson and Strzalecki, 2014–15)**. 강의 소개가 포트폴리오 선택, 저축, 미루기, 중독, 자산 가격, 경매 입찰, 노동 공급, 협력, 설득을 든다. 강의 순서는 확인하지 못했다 — [Harvard Canvas Ec 1030](https://canvas.harvard.edu/courses/2048/assignments/syllabus).
- **Berkeley Econ 119 Psychology and Economics**. 학과 강의 목록은 합리성·이기심에서 벗어난 실험 결과와 그것을 경제학에서 쓸 수 있는 형식 가정으로 옮기는 일을 중심에 둔다고 적는다. 강사는 학기마다 바뀐다(2022 가을 Acland, 2023 가을 Taubinsky, 2026 봄 Khubulashvili) — [Berkeley Econ 119 2022 Fall](https://classes.berkeley.edu/node/163989); [2026 Spring](https://econ.berkeley.edu/course/2026-spring-econ-119-001-lec-001).
- **Stanford Econ 136 Market Design (Jonathan Levin, Spring 2014)**. 세 부분: 짝짓기(일대일 짝짓기와 지연 수락 알고리즘, Roth and Peranson 1999, 학교 선택, 주택 배정, 신장 교환), 경매(경매 이론과 설계, 공통 가치, 다수 단위·국채 경매, 검색 광고 경매, FCC 주파수 경매), 플랫폼. Econ 51을 선수로 권한다 — [Stanford Econ 136 syllabus](https://web.stanford.edu/~jdlevin/Econ%20136/Econ%20136%20Syllabus.pdf) (검색 요약으로 확인, PDF 직접 열람은 인증서 오류로 실패); [Stanford Bulletin](https://bulletin.stanford.edu/courses/2041841).
- **Stanford Econ 160 Game Theory and Economic Applications**. 요람(Bulletin)은 반복 게임, 과점, 경매, 흥정을 주제로 든다. Matthew Jackson의 2013 봄 강의계획서는 Harrington 교재를 쓰고 협조 게임, 섀플리 값, 핵, 사회적 선택을 뒤쪽에 둔다 — [Stanford Bulletin Econ 160](https://bulletin.stanford.edu/courses/1133621); [Jackson 160 syllabus](https://web.stanford.edu/~jacksonm/160syllabus.pdf) (검색 요약으로 확인).
- **Berkeley Econ 104 Advanced Microeconomic Theory**. 2021 봄 강의 소개는 정보경제학과 전략적 상호작용 모형을 중심에 둔다. 2012 봄 강의계획서(비공식 사본)는 Osborne의 게임이론 교재와 Wolfstetter의 IO·경매·유인 교재를 쓰고 불완전 경쟁, 경매, 계약, 가격 차별을 다룬다 — [Berkeley Econ 104 2021 Spring](https://classes.berkeley.edu/content/2021-spring-econ-104-001-lec-001); [Kariv 104 outline](https://eml.berkeley.edu/~kariv/104_outline.pdf).
- **Osborne, An Introduction to Game Theory (OUP 2004) 목차**. 1 Introduction; 2–3 Nash Equilibrium(3.5절 경매); 4 Mixed Strategy Equilibrium; 5–7 Extensive Games with Perfect Information; 8 Coalitional Games and the Core(8.5 이질적 주택 교환, 8.7 matching); 9 Bayesian Games(9.6 경매, 9.7 배심원); 10 Extensive Games with Imperfect Information; 11 Strictly Competitive Games and Maxminimization; 12 Rationalizability; 13 Evolutionary Equilibrium; 14–15 Repeated Games; 16 Bargaining — [Osborne IGT contents](https://www.economics.utoronto.ca/osborne/igt/toc.html).
- **Tadelis, Game Theory: An Introduction (Princeton 2013)**. 합리적 결정, 완비 정보의 전략형·전개형, 다단계·반복 게임, 흥정, 베이즈 게임, 경매, 지대 추구, 메커니즘 설계, 신호, 평판, 정보 전달 게임 — [Tadelis 책 페이지](https://faculty.haas.berkeley.edu/stadelis/gametheory1.htm).
- **Maschler, Solan and Zamir 2판(CUP 2020)**은 확률 게임, 합리화 가능성, 균형 집합의 연속성, 안정 짝짓기, 흥정 집합을 더했다(이전 조사) — [CUP](https://www.cambridge.org/9781108493451).
- **Nicholson and Snyder 13판**의 확인된 앞부분: 3 선호와 효용, 4 효용 극대화, 5 소득·대체효과, 6 재화 사이의 수요 관계, 7 불확실성, 8 게임이론, 9 생산함수, 10 비용함수, 11 이윤 극대화, 12 부분균형 경쟁 모형 — [Cengage AU](https://au.cengage.com/c/new-edition/9780357929384). 13장 이후의 제목은 확인하지 못했다.
- **Angner 3판(Red Globe 2021)**의 확인된 구조: 3장 확실성 아래의 결정(기회비용, 매몰비용, 메뉴 의존과 미끼 효과, 손실 회피와 보유 효과, 닻 내림), 5장 판단(도박사의 오류, 결합·분리 오류, 대표성, 가용성), 7장 틀 짓기, 10장 분석적 게임이론, 11장 행동 게임이론, 12장 행동 정책, 13장 일반 토론 — [Angner 3판 읽을거리 PDF](https://res.cloudinary.com/bloomsbury-online-resources/image/upload/v1633622574/RGP/A/Angner-3e/Be_3ndEd_Readings.pdf); 12·13장 제목은 도서관 목록의 검색 요약으로 확인.
- 한국 강의: KOCW의 한 미시경제학 강의계획서(14주)는 소비자, 생산·비용, 완전경쟁, 독점, 과점, 요소시장, 일반균형, 시장 실패 순이고 게임이론 주가 없다 — [KOCW 미시경제학 계획서](https://www.kocw.net:444/home/common/contents/syllabus/1109077_20161214144818989.pdf). 서울대·연세대·고려대의 미시경제학·게임이론·행동경제학 강의계획서는 공개본을 찾지 못했다.

### Inferences
- 세 권 모두 핵심 해 개념의 순서는 이미 주요 강의와 같다. 고칠 곳은 순서가 아니라 빠진 덩어리 넷(계약과 메커니즘, 짝짓기, 정보 전달, 행동 후생과 증거의 질)과 권 사이의 겹침이다.
- MIT 14.12(2025)가 "Revenue Equivalence"와 "Ad Auctions"를 한 강의씩 따로 두고, Stanford Econ 136이 시장 설계를 한 과목으로 가르친다는 것은 학부 수준에서 경매 이론과 시장 설계의 실무가 분리되어 있다는 뜻이다. 권 7(이론)과 권 16 산업조직론 9장(경매의 실무)의 나눔이 같은 선을 따라야 한다.
- 권 7은 권 16과 네 장(4, 7, 9, 10장), 권 6과 한 장(5장과 권 6 13장), 권 20과 세 장(권 20의 4, 9, 11장)이 겹친다(아래 각 권의 "고칠 장"). 겹침을 줄이면 빠진 주제를 넣을 자리가 생긴다.
- 요청받은 점검 주제의 판정(근거는 각 권의 Cited Findings):

| 주제 | 둘 이상의 강의·교재에 있는가 | 설계안의 현재 | 제안 |
|---|---|---|---|
| 짝짓기와 시장 설계(Gale–Shapley, 학교 선택, 신장 교환) | 예: Stanford Econ 136, Osborne 8.7절, MSZ 2판 | 없음 | 권 7 새 장(제안 11장) |
| 경매와 수입 동등 정리 | 예: MIT 14.12(2025), Osborne 3.5·9.6절, Stanford 136 | 권 7 10장과 권 16 9장에 중복 | 권 7은 이론, 권 16은 실무로 나눔 |
| 학부 수준 메커니즘 설계 | 예: MIT 14.04, MIT 14.12, Tadelis | 없음 | 권 7 새 장(제안 12장, 작업 3) |
| 정보 설계와 베이즈 설득 | 값싼 말은 예(MIT 14.12 2025, Tadelis); 베이즈 설득은 학부 계획서에서 확인 못 함 | 없음 | 권 7 새 장(제안 10장)에 값싼 말과 함께 |
| 연결망 | MIT 14.12에는 없음; 시리즈는 권 7 15장 | 있음(권 20 11장과 중복) | 권 7이 주인 |
| 학습과 균형 선택 | Osborne 13장(진화) | 있음(권 7 12·14장) | 상관 균형·후회 학습 추가 |
| 수준 k와 인지 위계 | 학부 계획서에서 확인 못 함(전문서) | 권 7 13장과 권 20 9장에 중복 | 권 7이 주인, 권 20 9장 교체 |
| 단조 비교정학 | 학부 계획서에서 확인 못 함 | 없음 | 권 6 3·7·9장의 단락 |
| 드러난 선호 검정 | 설계안이 이미 앞섬 | 권 6 1장과 권 20 1장에 중복 | 권 6이 정리, 권 20이 측정 |
| 행동 주체의 후생(Bernheim–Rangel) | 예: LSE EC310, MIT 14.13 | 있음(권 20 12장) | 경험 효용·넛지의 후생 손실 추가 |
| 현재 편향과 약정 | 예: LSE EC310, MIT 14.13 | 있음(권 20 2장) | 순진함·투영 편향·유혹 선호 추가 |
| 기준점 의존 | 예: LSE EC310, MIT 14.13, Angner | 있음(권 20 3장) | 메타 분석(λ = 1.955)으로 근거 교체 |
| 부주의와 현저성 | 예: LSE EC310(감춤 포함), MIT 14.13 | 있음(권 20 5장) | 감춰진 속성·현저성 이론 추가 |
| 믿음과 동기화된 추론 | 예: MIT 14.13(믿음, 정체성), LSE EC310 후반부 | 인지 오류(6장)만 있음 | 권 20 새 9장 |
| 사회적 선호 | 예: LSE EC310, MIT 14.13 | 있음(권 20 4장) | 현장 증거 추가, 권 7과 주인 정리 |
| 넛지와 측정된 효과 크기(DellaVigna–Linos 2022) | `docs/next-series.md`가 지정 | 장 본문에 없음 | 권 20 8장과 새 12장 |
| 행동경제학의 재현 실패 | `docs/next-series.md`가 지정 | 장 본문에 없음 | 권 20 새 12장 |
| 계약(숨은 행동)과 위험 분담 | 예: MIT 14.04(둘 다), Berkeley 104(계약) | 시리즈 어디에도 장으로 없음 | 권 6 새 13장·16장 |

### Gaps
- Harvard Ec 1010a, Ec 1052, Stanford Econ 50/51, Berkeley Econ 100A/101A, Chicago ECON 20100/20200, Princeton ECO 310/418의 주차별 계획서는 공개본을 찾지 못했다(Harvard Melitz 페이지는 403, Princeton은 검색에 나오지 않음). LSE EC3A1이라는 과목은 2026/27 요람에서 확인하지 못했다. LSE의 게임이론 과목은 EC319 Games and Economic Behaviour로 보인다 — [LSE BSc Econometrics and Mathematical Economics 규정](https://www.lse.ac.uk/resources/calendar2026-2027/programmeRegulations/undergraduate/2024/BScEconometricsAndMathematicalEconomics.htm). 그 내용은 열지 못했다.
- Varian–Melitz 10판, Goolsbee–Levitt–Syverson 4판, Nicholson–Snyder 13판 뒷부분의 장 제목은 출판사 페이지에 나오지 않아 확인하지 못했다. Varian 앞 판들이 경매, 행동경제학, 정보 기술, 비대칭 정보 장을 두었다는 것은 기억에 따른 것이므로 인용하지 않는다.
- 한국 대학의 강의계획서는 학내 시스템에만 있어 확인하지 못했다.

## 1. 권 6 중급 미시경제학: 장마다 무엇이 들어가야 하는가

### Takeaway
설계안 16장은 소비자–생산자–경쟁–독점–과점–일반균형–시장 실패의 표준 순서를 따르고, 근거와 반증·안정성·SMD를 더한 점에서 어떤 검증된 중급 교재보다 앞선다. 2026년 교재로 모자란 것은 셋이다. (1) 숨은 행동과 계약(주인–대리인, 유인 제약)이 시리즈 어느 권에도 모형으로 없다. (2) 상태조건부 시장과 위험 분담이 없어 완전 시장(A5)을 자료로 시험하는 장이 없다. (3) 단조 비교정학(Milgrom–Shannon 1994)이 없어 9장의 "깨지는 예"가 부호 결론까지 잃는 것처럼 읽힌다. 또 11장의 증거 Egger et al.(2022)에 2026년 11월 정정(correction)이 실렸으므로 그 수치를 쓰기 전에 정정을 읽어야 한다.

### Cited Findings

#### 강의와 교재의 대조 (권 6에 해당하는 것)
- MIT 14.04(2020)은 불확실성 뒤에 동태 최적화, 파레토 최적, 위험 분담 응용 둘, 금융 모형, 계약과 메커니즘 설계 둘을 두고, 그다음 왈라스 균형·무역, 후생 정리, 존재, 고먼 집계, 식별(identification), 후생 정리의 실패, 화폐 이론으로 끝낸다 — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/).
- LSE EC2A1(2026/27) 1부는 일반균형, 정부 개입, 시장 실패(시장지배력, 외부효과, 공공재, 비대칭 정보), 개입, "Inequality and social welfare functions"를 다룬다 — [LSE EC2A1](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2A1.htm).
- Berkeley Econ 104(2012 봄, 비공식 사본)는 계약과 가격 차별을 경매·불완전 경쟁과 함께 다룬다 — [Kariv 104 outline](https://eml.berkeley.edu/~kariv/104_outline.pdf); [Berkeley Econ 104](https://classes.berkeley.edu/content/2021-spring-econ-104-001-lec-001).
- 시리즈 안에서: 권 14 공공경제학 7장이 애로의 불가능성과 사회후생함수의 정보 기반을 맡고(`docs/books/14-public.md` 목차 7장), 권 16 산업조직론 13장이 플랫폼·양면 시장을, 3장이 쿠르노·베르트랑(n개 기업 가격 (12 + 2n)/(n + 1) 포함)을 맡는다(`docs/books/16-io.md`). 주인–대리인 모형(Holmström 1979)과 상태조건부 증권(Arrow 1964)·위험 분담 검정(Townsend 1994)은 22권 설계 어디에도 장이나 절로 없다(`docs/books/*.md` 전문 검색, "도덕적 해이"는 권 6 14장, 권 13 은행, 권 14 실업보험에서 용어로만 나온다).

#### 1장. 선호와 효용
- 담아야 할 것: 선호 공리, 서수 효용, 표현 정리(Debreu 1954), 드러난 선호(WARP/SARP/GARP), 아프리아트 정리(Afriat 1967), 위반의 크기(Afriat 효율 지수, 돈 펌프 지수), 검정력(Bronars 1987).
- Harbaugh, Krause and Berry(2001), "GARP for Kids", *AER* 91(5): 1539–1545 — [doi:10.1257/aer.91.5.1539](https://doi.org/10.1257/aer.91.5.1539).
- Choi, Kariv, Müller and Silverman(2014), "Who Is (More) Rational?", *AER* 104(6) — [doi:10.1257/aer.104.6.1518](https://doi.org/10.1257/aer.104.6.1518). 네덜란드 CentERpanel 표본에서 무작위 예산선 과제로 일관성 지수를 재고 인구 특성·부와 연결했다(권 20 1장도 같은 논문을 쓴다).
- Echenique, Lee and Shum(2011), "The Money Pump as a Measure of Revealed Preference Violations", *JPE* 119(6): 1201–1223 — [doi:10.1086/665011](https://doi.org/10.1086/665011). 위반을 "돈 펌프로 뽑아낼 수 있는 금액"으로 잰다. 설계안 1장의 돈 펌프 서술에 바로 붙는다.
- Varian(1982), "The Nonparametric Approach to Demand Analysis", *Econometrica* 50(4) — [doi:10.2307/1912771](https://doi.org/10.2307/1912771); Afriat(1967), *IER* 8(1) — [doi:10.2307/2525382](https://doi.org/10.2307/2525382). 위반의 크기를 예산을 몇 % 줄여야 위반이 사라지는가로 재는 효율 지수는 Afriat(1972), "Efficiency Estimation of Production Functions", *IER* 13(3) — [doi:10.2307/2525845](https://doi.org/10.2307/2525845)에서 왔다.
- Bronars(1987), "The Power of Nonparametric Tests of Preference Maximization", *Econometrica* 55(3) (아래 인용 검증표). 예산선이 거의 교차하지 않는 총량 자료에서는 무작위 선택도 GARP를 통과하므로, 연습의 "KOSIS 평균 가계 GARP 검사"에는 Bronars 기준을 함께 계산해야 한다.

#### 2장. 예산과 최적 선택
- Saez(2010), "Do Taxpayers Bunch at Kink Points?", *AEJ: Economic Policy* 2(3): 180–212 — [doi:10.1257/pol.2.3.180](https://doi.org/10.1257/pol.2.3.180).
- 한국 사례: 근로장려금(EITC)의 점증·평탄·점감 구간은 설계안 연습에 이미 있다. 한국 자료로 몰림을 측정한 연구는 이번 조사에서 확인하지 못했다(Gaps).

#### 3장. 수요: 대체효과와 소득효과
- Jensen and Miller(2008), "Giffen Behavior and Subsistence Consumption", *AER* 98(4): 1553–1577 — [doi:10.1257/aer.98.4.1553](https://doi.org/10.1257/aer.98.4.1553).
- Battalio, Kagel and Kogut(1991)의 쥐 실험, Deaton and Muellbauer(1980)의 AIDS는 아래 인용 검증표.
- 단조 비교정학: Milgrom and Shannon(1994), "Monotone Comparative Statics", *Econometrica* 62(1): 157–180 — [doi:10.2307/2951479](https://doi.org/10.2307/2951479). 목적함수가 (선택, 매개변수)에서 단일 교차 조건을 만족하면 최적 선택은 미분 가능성·오목성 없이 매개변수에 대해 단조라는 정리다. Topkis(1978)는 아래 인용 검증표.

#### 4장. 시장 수요와 후생
- Willig(1976), Gorman(1953): 아래 인용 검증표.
- Cohen, Hahn, Hall, Levitt and Metcalfe(2016), "Using Big Data to Estimate Consumer Surplus: The Case of Uber", NBER WP 22627 — 학술지 게재본은 이번 Crossref 대조에서 찾지 못했다(Gaps). 교재가 수치를 인용한다면 WP 판임을 밝혀야 한다.

#### 5장. 시점 간 선택
- Hall(1988)과 Johnson, Parker and Souleles(2006): 아래 인용 검증표.
- 한국의 자연 실험 후보: 2020년 긴급재난지원금(전 국민 지급, 지역화폐·카드 포인트, 사용 기한). 지급 시기·형태가 정해진 이전이라 차입 제약과 소비 반응을 보는 설계가 된다. 한국 연구의 서지는 이번에 확인하지 못했다(Gaps).

#### 6장. 불확실성과 보험
- Sydnor(2010), "(Over)insuring Modest Risks", *AEJ: Applied* 2(4): 177–199 — [doi:10.1257/app.2.4.177](https://doi.org/10.1257/app.2.4.177).
- Rabin(2000) 보정 정리, Mossin(1968), Allais(1953): 아래 인용 검증표.
- MIT 14.04는 불확실성 다음에 위험 분담을 두 강의로 다룬다 — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/). 위험 분담의 고전 검정은 Townsend(1994), "Risk and Insurance in Village India", *Econometrica* 62(3) (아래 인용 검증표): 파레토 효율적 위험 분담 아래에서는 가계 소비가 마을 전체 소비와만 함께 움직이고 가계 고유의 소득 충격에는 반응하지 않아야 한다. 상태조건부 증권의 출발점은 Arrow(1964), *REStud* 31(2) (아래 인용 검증표). 같은 검정을 미국 가계 자료로 한 것이 Mace(1991), "Full Insurance in the Presence of Aggregate Uncertainty", *JPE* 99(5): 928–956 — [doi:10.1086/261784](https://doi.org/10.1086/261784)와 Cochrane(1991), "A Simple Test of Consumption Insurance", *JPE* 99(5): 957–976 — [doi:10.1086/261785](https://doi.org/10.1086/261785)이다.

#### 7장. 기술과 비용
- Hornbeck and Naidu(2014), "When the Levee Breaks", *AER* 104(3): 963–990 — [doi:10.1257/aer.104.3.963](https://doi.org/10.1257/aer.104.3.963).
- 한국 자료: 설계안이 2018년 최저임금 인상과 무인 주문기를 연습으로 둔다. 이 장이 Milgrom–Shannon을 쓰면 "요소 가격이 오를 때 조건부 요소 수요가 줄어든다"를 생산함수의 미분 없이(초모듈성으로) 보일 수 있다.

#### 8장. 경쟁시장과 진입
- Syverson(2004), "Market Structure and Productivity: A Concrete Example", *JPE* 112(6): 1181–1222 — [doi:10.1086/424743](https://doi.org/10.1086/424743).
- Starr(1969) 근사 균형: 아래 인용 검증표.

#### 9장. 독점과 가격 차별
- Graddy(1995), "Testing for Imperfect Competition at the Fulton Fish Market", *RAND J. Econ.* 26(1): 75–92 — [doi:10.2307/2556036](https://doi.org/10.2307/2556036).
- 전가율의 일반 이론: Weyl and Fabinger(2013), "Pass-Through as an Economic Tool", *JPE* 121(3) (아래 인용 검증표). 2급 가격 차별(품질·수량 메뉴)의 표준 모형은 Mussa and Rosen(1978), *JET* 18(2) (아래 인용 검증표)이고, 그 구조는 14장의 선별과 같다.
- 설계안 9장의 "깨지는 예"(이윤이 오목하지 않아 최적 산출이 뛴다)에 대해, Topkis(1978)·Milgrom–Shannon(1994)의 정리는 이윤 (P(q) − c)q가 (q, c)에서 감소 차분을 가지므로 최적 산출이 c에 대해 늘지 않는다는 것을 오목성 없이 준다 — [doi:10.2307/2951479](https://doi.org/10.2307/2951479). 뛰는 것은 크기이고 방향은 아니다.

#### 10장. 과점: 쿠르노 경쟁과 가격 수용의 극한
- Genesove and Mullin(1998), "Testing Static Oligopoly Models: Conduct and Cost in the Sugar Industry, 1890–1914", *RAND J. Econ.* 29(2): 355–377 — [doi:10.2307/2555893](https://doi.org/10.2307/2555893).
- "기업 수가 늘면 가격이 경쟁 가격에 다가간다"의 고전 실증은 Bresnahan and Reiss(1991), "Entry and Competition in Concentrated Markets", *JPE* 99(5) (아래 인용 검증표): 고립된 소도시 시장에서 기업 수별 진입 문턱(인구)을 추정해, 경쟁의 효과 대부분이 둘째·셋째 진입자에서 끝남을 보였다.
- 권 16 산업조직론 3장이 같은 그림 4.1과 같은 공식 (12 + 2n)/(n + 1), 마크업 1/(n|ε|)을 다시 유도한다(`docs/books/16-io.md` 3장).
- 한국 사례: 공정위는 2026년 2월 12일 CJ제일제당, 삼양사, 대한제당의 2021–2025년 설탕 가격 담합에 과징금 4,083억 원(각 1,507억, 1,303억, 1,274억)을 의결했고, 2026년 7월 7일 전분·전분당 담합 4개사에 7,476억 원을 부과했으며, 2026년 2월 20일 밀가루 7개사에 심사보고서를 보냈다(관련 매출 5.8조 원) — [서울신문 2026-02-12](https://m.seoul.co.kr/news/2026/02/12/20260212500165); [뉴시스 2026-07-07](https://www.newsis.com/view/NISX20260707_0003699438); [서울신문 2026-02-20](https://m.seoul.co.kr/news/2026/02/20/20260220500126). 설탕은 Genesove–Mullin과 같은 재화이므로 "추정한 행동 모수와 실제 담합"을 비교하는 연습이 된다(담합 자체는 권 7 9장·권 16 8장).

#### 11장. 교환 경제의 일반균형
- Egger, Haushofer, Miguel, Niehaus and Walker(2022), "General Equilibrium Effects of Cash Transfers: Experimental Evidence from Kenya", *Econometrica* 90(6): 2603–2643 — [doi:10.3982/ecta17945](https://doi.org/10.3982/ecta17945). **같은 저자들의 정정 "Correction to 'General Equilibrium Effects of Cash Transfers: Experimental Evidence From Kenya'"가 *Econometrica* 94(6), 2026년 11월호, O1–O16쪽에 실렸다** — [doi:10.3982/ECTA22886](https://www.econometricsociety.org/doi/10.3982/ECTA22886); Crossref에도 2026년 정정으로 등재되어 있다. 정정이 어느 추정값(지역 승수, 물가 효과, 비수혜 가계의 소비)을 바꾸었는지는 페이지에 요약이 없어 확인하지 못했다.
- 설계안의 계산(뉴턴법과 Scarf 1967 단체 알고리즘)은 MIT 14.04의 "Existence of Equilibria" 강의와 같은 자리다 — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/).

#### 12장. 생산과 후생정리
- Jensen(2007), "The Digital Provide", *QJE* 122(3): 879–924 — [doi:10.1162/qjec.122.3.879](https://doi.org/10.1162/qjec.122.3.879).
- LSE EC2A1은 후생 정리 뒤에 불평등과 사회후생함수를 둔다 — [LSE EC2A1](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC2A1.htm). 시리즈에서는 권 14 7장(애로의 불가능성)이 이것을 맡는다.

#### 13장. 외부효과와 공공재
- Fowlie, Holland and Mansur(2012), "What Do Emissions Markets Deliver and to Whom?", *AER* 102(2): 965–993 — [doi:10.1257/aer.102.2.965](https://doi.org/10.1257/aer.102.2.965).
- Bergstrom, Blume and Varian(1986), "On the Private Provision of Public Goods", *J. Public Econ.* 29(1): 25–49 — [doi:10.1016/0047-2727(86)90024-1](https://doi.org/10.1016/0047-2727(86)90024-1).
- 권 7 5장(공공재 게임과 공유지)이 같은 수치(10 − G, n(10 − G) = 6, G = 4, 효율량 4·7·8·9.5)와 같은 Bergstrom–Blume–Varian 정리를 다시 쓴다(`docs/books/07-games.md` 5장).

#### 14장. 숨은 정보
- Einav, Finkelstein and Cullen(2010), "Estimating Welfare in Insurance Markets Using Variation in Prices", *QJE* 125(3): 877–921 — [doi:10.1162/qjec.2010.125.3.877](https://doi.org/10.1162/qjec.2010.125.3.877).
- 그림으로 가르치는 표준: Einav and Finkelstein(2011), "Selection in Insurance Markets: Theory and Empirics in Pictures", *JEP* 25(1) (아래 인용 검증표). 수요곡선·평균비용곡선·한계비용곡선 세 개로 역선택의 후생 손실을 삼각형으로 보이므로 1부 그림 5.3과 같은 그림 언어다.
- 계약의 고전: Holmström(1979), "Moral Hazard and Observability", *Bell J. Econ.* 10(1) — [doi:10.2307/3003320](https://doi.org/10.2307/3003320). Akerlof(1970), Rothschild–Stiglitz(1976) (아래 인용 검증표). 역선택과 도덕적 해이를 한 자료에서 가른 연구: Einav, Finkelstein, Ryan, Schrimpf and Cullen(2013), "Selection on Moral Hazard in Health Insurance", *AER* 103(1): 178–219 — [doi:10.1257/aer.103.1.178](https://doi.org/10.1257/aer.103.1.178). 보험 거절 자체를 사적 정보의 증거로 쓴 Hendren(2013), *Econometrica* 81(5): 1713–1762 — [doi:10.3982/ecta10931](https://doi.org/10.3982/ecta10931). 설계안 연습의 "한국 실손보험에서 역선택과 도덕적 해이를 가를 설계"가 바로 이 두 논문의 질문이다.
- MIT 14.04는 "Contracts and Mechanism Design" 두 강의를 둔다 — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/). Tadelis는 메커니즘 설계를 한 장으로 둔다 — [Tadelis](https://faculty.haas.berkeley.edu/stadelis/gametheory1.htm).
- 행동과 정보의 교차: Handel(2013), "Adverse Selection and Inertia in Health Insurance Markets: When Nudging Hurts", *AER* 103(7) (아래 인용 검증표). 관성을 줄이는 넛지가 역선택을 키워 후생을 낮출 수 있음을 보인 연구로, 14장과 권 20 8장을 잇는다.

#### 15장. 누가 가격을 바꾸는가: 조정과 안정성
- Smith(1962), "An Experimental Study of Competitive Market Behavior", *JPE* 70(2): 111–137 — [doi:10.1086/258609](https://doi.org/10.1086/258609), Gode and Sunder(1993), *JPE* 101(1): 119–137 — [doi:10.1086/261868](https://doi.org/10.1086/261868).
- Scarf(1960), Arrow and Hurwicz(1958), Anderson, Plott, Shimomura and Granat(2004)의 스카프 경제 실험: 아래 인용 검증표.
- 가격이 흩어진 정보를 모은다는 Hayek(1945), "The Use of Knowledge in Society", *AER* 35(4) (아래 인용 검증표)는 Arrow(1959)의 긴장에 대한 넷째 답으로 쓸 수 있다.

#### 16장. 대표 주체와 소넨샤인–만텔–드브뢰 정리
- Härdle, Hildenbrand and Jerison(1991), "Empirical Evidence on the Law of Demand", *Econometrica* 59(6): 1525–1549 — [doi:10.2307/2938277](https://doi.org/10.2307/2938277).
- Brown and Matzkin(1996), "Testable Restrictions on the Equilibrium Manifold", *Econometrica* 64(6): 1249–1262 — [doi:10.2307/2171830](https://doi.org/10.2307/2171830).
- MIT 14.04에 "Gorman Aggregation"과 "Identification"이 연달아 있다 — [MIT OCW 14.04 calendar](https://ocw.mit.edu/courses/14-04-intermediate-microeconomic-theory-fall-2020/pages/calendar/). 설계안 4장·16장과 같은 배치다.

#### 인용 검증표 (권 6, Crossref 2026-11-19)
Crossref가 끝 쪽을 주지 않은 항목은 첫 쪽만 적었다. "일치"는 저자·연도·학술지·권(호)·첫 쪽이 설계안 또는 이 노트의 서지와 맞는다는 뜻이다.

| 논문 | Crossref 서지 | DOI | 판정 |
|---|---|---|---|
| Afriat 1967 | *IER* 8(1): 67– | [10.2307/2525382](https://doi.org/10.2307/2525382) | 일치 |
| Varian 1982 | *Econometrica* 50(4): 945– | [10.2307/1912771](https://doi.org/10.2307/1912771) | 일치 |
| Harbaugh, Krause, Berry 2001 | *AER* 91(5): 1539–1545 | [10.1257/aer.91.5.1539](https://doi.org/10.1257/aer.91.5.1539) | 일치 |
| Choi, Kariv, Müller, Silverman 2014 | *AER* 104(6): 1518–1550 | [10.1257/aer.104.6.1518](https://doi.org/10.1257/aer.104.6.1518) | 일치 |
| Echenique, Lee, Shum 2011 | *JPE* 119(6): 1201–1223 | [10.1086/665011](https://doi.org/10.1086/665011) | 일치 |
| Dean, Martin 2016 | *REStat* 98(3): 524–534 | [10.1162/rest_a_00542](https://doi.org/10.1162/rest_a_00542) | 일치 |
| Blundell, Browning, Crawford 2003 | *Econometrica* 71(1): 205–240 | [10.1111/1468-0262.00394](https://doi.org/10.1111/1468-0262.00394) | 일치 |
| Saez 2010 | *AEJ: Policy* 2(3): 180–212 | [10.1257/pol.2.3.180](https://doi.org/10.1257/pol.2.3.180) | 일치 |
| Jensen, Miller 2008 | *AER* 98(4): 1553–1577 | [10.1257/aer.98.4.1553](https://doi.org/10.1257/aer.98.4.1553) | 일치 |
| Milgrom, Shannon 1994 | *Econometrica* 62(1): 157– | [10.2307/2951479](https://doi.org/10.2307/2951479) | 일치 |
| Topkis 1978 | *Operations Research* 26(2): 305–321 | [10.1287/opre.26.2.305](https://doi.org/10.1287/opre.26.2.305) | 일치 |
| Gorman 1953 | *Econometrica* 21(1): 63– | [10.2307/1906943](https://doi.org/10.2307/1906943) | 일치 |
| Hall 1988 | *JPE* 96(2): 339–357 | [10.1086/261539](https://doi.org/10.1086/261539) | 일치 |
| Johnson, Parker, Souleles 2006 | *AER* 96(5): 1589–1610 | [10.1257/aer.96.5.1589](https://doi.org/10.1257/aer.96.5.1589) | 일치 |
| Sydnor 2010 | *AEJ: Applied* 2(4): 177–199 | [10.1257/app.2.4.177](https://doi.org/10.1257/app.2.4.177) | 일치 |
| Mossin 1968 | *JPE* 76(4, Part 1): 553–568 | [10.1086/259427](https://doi.org/10.1086/259427) | 일치 |
| Rabin 2000 | *Econometrica* 68(5): 1281–1292 | [10.1111/1468-0262.00158](https://doi.org/10.1111/1468-0262.00158) | 일치 |
| Townsend 1994 | *Econometrica* 62(3): 539– | [10.2307/2951659](https://doi.org/10.2307/2951659) | 일치 |
| Arrow 1964 | *REStud* 31(2): 91– | [10.2307/2296188](https://doi.org/10.2307/2296188) | 일치 |
| Hornbeck, Naidu 2014 | *AER* 104(3): 963–990 | [10.1257/aer.104.3.963](https://doi.org/10.1257/aer.104.3.963) | 일치 |
| Syverson 2004 | *JPE* 112(6): 1181–1222 | [10.1086/424743](https://doi.org/10.1086/424743) | 일치 |
| Starr 1969 | *Econometrica* 37(1): 25– | [10.2307/1909201](https://doi.org/10.2307/1909201) | 일치 |
| Graddy 1995 | *RAND J. Econ.* 26(1): 75– | [10.2307/2556036](https://doi.org/10.2307/2556036) | 일치 |
| Mussa, Rosen 1978 | *JET* 18(2): 301–317 | [10.1016/0022-0531(78)90085-6](https://doi.org/10.1016/0022-0531(78)90085-6) | 일치 |
| Genesove, Mullin 1998 | *RAND J. Econ.* 29(2): 355– | [10.2307/2555893](https://doi.org/10.2307/2555893) | 일치 |
| Bresnahan, Reiss 1991 | *JPE* 99(5): 977–1009 | [10.1086/261786](https://doi.org/10.1086/261786) | 일치 |
| Theocharis 1960 | *REStud* 27(2): 133– | [10.2307/2296135](https://doi.org/10.2307/2296135) | 일치 |
| Egger et al. 2026 정정 | *Econometrica* 94(6): O1–O16 (Crossref에는 2026년 정정으로 등재) | [10.3982/ECTA22886](https://doi.org/10.3982/ECTA22886) | 확인 (원 논문 2022는 아래 별도 행) |
| Jensen 2007 | *QJE* 122(3): 879–924 | [10.1162/qjec.122.3.879](https://doi.org/10.1162/qjec.122.3.879) | 일치 |
| Fowlie, Holland, Mansur 2012 | *AER* 102(2): 965–993 | [10.1257/aer.102.2.965](https://doi.org/10.1257/aer.102.2.965) | 일치 |
| Bergstrom, Blume, Varian 1986 | *J. Public Econ.* 29(1): 25–49 | [10.1016/0047-2727(86)90024-1](https://doi.org/10.1016/0047-2727(86)90024-1) | 일치 |
| Einav, Finkelstein, Cullen 2010 | *QJE* 125(3): 877–921 | [10.1162/qjec.2010.125.3.877](https://doi.org/10.1162/qjec.2010.125.3.877) | 일치 |
| Einav, Finkelstein 2011 | *JEP* 25(1): 115–138 | [10.1257/jep.25.1.115](https://doi.org/10.1257/jep.25.1.115) | 일치 |
| Akerlof 1970 | *QJE* 84(3): 488– | [10.2307/1879431](https://doi.org/10.2307/1879431) | 일치 |
| Rothschild, Stiglitz 1976 | *QJE* 90(4): 629– | [10.2307/1885326](https://doi.org/10.2307/1885326) | 일치 |
| Holmström 1979 | *Bell J. Econ.* 10(1): 74– | [10.2307/3003320](https://doi.org/10.2307/3003320) | 일치 |
| Hendren 2013 | *Econometrica* 81(5): 1713–1762 | [10.3982/ecta10931](https://doi.org/10.3982/ecta10931) | 일치 |
| Handel 2013 | *AER* 103(7): 2643–2682 | [10.1257/aer.103.7.2643](https://doi.org/10.1257/aer.103.7.2643) | 일치 |
| Gode, Sunder 1993 | *JPE* 101(1): 119–137 | [10.1086/261868](https://doi.org/10.1086/261868) | 일치 |
| Scarf 1960 | *IER* 1(3): 157– | [10.2307/2556215](https://doi.org/10.2307/2556215) | 일치 |
| Arrow, Hurwicz 1958 | *Econometrica* 26(4): 522– | [10.2307/1907515](https://doi.org/10.2307/1907515) | 일치 |
| Anderson, Plott, Shimomura, Granat 2004 | *JET* 115(2): 209–249 | [10.1016/s0022-0531(03)00185-6](https://doi.org/10.1016/s0022-0531(03)00185-6) | 일치 |
| Sonnenschein 1972 | *Econometrica* 40(3): 549– | [10.2307/1913184](https://doi.org/10.2307/1913184) | 일치 |
| Hildenbrand 1983 | *Econometrica* 51(4): 997– | [10.2307/1912048](https://doi.org/10.2307/1912048) | 일치 |
| Kirman 1992 | *JEP* 6(2): 117–136 | [10.1257/jep.6.2.117](https://doi.org/10.1257/jep.6.2.117) | 일치 |
| Härdle, Hildenbrand, Jerison 1991 | *Econometrica* 59(6): 1525– | [10.2307/2938277](https://doi.org/10.2307/2938277) | 일치 |
| Brown, Matzkin 1996 | *Econometrica* 64(6): 1249– | [10.2307/2171830](https://doi.org/10.2307/2171830) | 일치 |
| Bronars 1987 | *Econometrica* 55(3): 693– | [10.2307/1913608](https://doi.org/10.2307/1913608) | 일치 |
| Allais 1953 | *Econometrica* 21(4): 503– | [10.2307/1907921](https://doi.org/10.2307/1907921) | 일치 |
| Afriat 1972 (효율 지수) | *IER* 13(3): 568– | [10.2307/2525845](https://doi.org/10.2307/2525845) | 일치 |
| Mace 1991 | *JPE* 99(5): 928–956 | [10.1086/261784](https://doi.org/10.1086/261784) | 일치 |
| Cochrane 1991 | *JPE* 99(5): 957–976 | [10.1086/261785](https://doi.org/10.1086/261785) | 일치 |
| Egger, Haushofer, Miguel, Niehaus, Walker 2022 | *Econometrica* 90(6): 2603–2643 | [10.3982/ecta17945](https://doi.org/10.3982/ecta17945) | 일치(2026년 정정 있음, 위 행) |
| Einav, Finkelstein, Ryan, Schrimpf, Cullen 2013 | *AER* 103(1): 178–219 | [10.1257/aer.103.1.178](https://doi.org/10.1257/aer.103.1.178) | 일치 |
| Smith 1962 | *JPE* 70(2): 111–137 | [10.1086/258609](https://doi.org/10.1086/258609) | 일치(첫 검색은 같은 권 3호 322–323쪽의 다른 항목을 돌려주었다) |
| Battalio, Kagel, Kogut 1991 | Crossref 검색이 다른 논문(MacDonald, Kagel, Battalio 1991, *EJ*)을 돌려줌 | — | 미확인 |
| Deaton, Muellbauer 1980 | 검색이 다른 논문을 돌려줌 | — | 미확인 |
| Willig 1976 | 검색이 다른 논문을 돌려줌 | — | 미확인 |
| Weyl, Fabinger 2013 | 검색이 2009 SSRN 부록만 돌려줌 | — | 미확인 |
| Hayek 1945 | 검색이 2021년 포르투갈어 번역본을 돌려줌 | — | 미확인 |
| Cohen, Hahn, Hall, Levitt, Metcalfe 2016 | NBER WP 22627, 학술지 게재본 대조 안 함 | — | 미확인 |
| Debreu 1954, Arrow 1959, Debreu 1970·1974, Mantel 1974, Sonnenschein 1973, Arrow–Block–Hurwicz 1959, Starrett 1972, Foley 1970 | 설계안의 인용, 이번에 대조하지 않음(책의 장 포함) | — | 미대조 |

### Inferences

#### 장별 판단 (설계안과의 비교)
- **1장 선호와 효용.** 유지. 위반의 크기를 재는 두 지표(Afriat 효율 지수, Echenique–Lee–Shum의 돈 펌프 지수)와 Bronars 검정력을 근거와 반증에 넣는다. 아프리아트 정리의 진술과 "GARP 성립" 증명 연습이 권 20 1장에도 그대로 있으므로, 정리의 진술과 쉬운 방향의 증명은 이 장이 맡고 권 20 1장은 효율 지수를 실제 선택 자료(수강생의 예산선 25개)에 쓰는 측정으로 좁힌다.
- **2장 예산과 최적 선택.** 유지. 한국 근로장려금의 꺾인 점 몰림은 국세통계로 시험할 수 있는지부터 연습에 적는다.
- **3장 수요.** 유지. 근거와 반증에 "부호만 필요하면 미분은 필요 없다"는 한 단락(단일 교차와 단조 비교정학)을 더한다. 이것은 7장(요소 수요)과 9장(독점의 비용 반응)이 다시 쓴다.
- **4장 시장 수요와 후생.** 유지. 우버 연구는 NBER WP라는 점을 밝힌다. 사회후생함수는 이 장이 아니라 12장 끝에서 권 14 7장을 가리키는 한 단락으로 둔다.
- **5장 시점 간 선택.** 유지. 2020년 긴급재난지원금을 한국의 차입 제약 증거 후보로 연습에 넣는다(서지 확인 뒤).
- **6장 불확실성과 보험.** 유지하되 끝에 "상태조건부 재화" 한 절을 더해 새 장(아래)으로 넘어가는 다리를 놓는다.
- **7장 기술과 비용.** 유지. 3장의 단조 비교정학을 조건부 요소 수요에 쓴다.
- **8장 경쟁시장과 진입.** 유지.
- **9장 독점과 가격 차별.** 유지. "깨지는 예"를 고쳐 쓴다. 오목성이 깨지면 크기의 연속성은 잃지만 방향(비용이 오르면 산출이 늘지 않는다)은 Topkis 정리로 남는다고 적어야 정확하다. 2급 차별은 메뉴의 설계이므로 14장(선별)을 가리킨다.
- **10장 과점.** 유지. 증거에 Bresnahan–Reiss(1991)의 진입 문턱을 더하면 "가격 수용은 n이 클 때의 극한"을 실제 시장 크기로 시험하는 설계가 된다. 권 16 3장과 같은 공식이 두 번 유도되므로 권 16 쪽이 이 장을 가리키게 조정한다. 2026년 설탕·전분당 담합은 Genesove–Mullin과 같은 재화의 한국 사례다.
- **11장 교환 경제의 일반균형.** 유지. 증거로 쓴 Egger et al.(2022)는 2026년 11월 정정을 읽은 뒤 수치를 다시 적는다. 정정이 결론을 바꾸었다면 그것 자체가 이 장 "반증 조건"의 좋은 예가 된다.
- **12장 생산과 후생정리.** 유지. 끝에 "효용 가능 경계 위의 어느 점인가는 사회후생함수가 정하고, 그 함수의 존재는 권 14 7장이 묻는다"를 적는다(LSE EC2A1의 순서).
- **13장 외부효과와 공공재.** 유지하되 자발적 기여의 내시 균형은 권 7 5장(제안 4장)으로 넘기고 이 장은 효율 조건(새뮤얼슨, 린달), 피구세·배출권·코즈의 비교, K-ETS에 집중한다. 같은 수치가 두 권에 두 번 나오는 것을 없앤다.
- **14장 숨은 정보.** 둘로 나눈다. 14장은 역선택과 선별(레몬, Rothschild–Stiglitz, Einav–Finkelstein 그림), 새 장은 숨은 행동(아래).
- **15장, 16장.** 유지. 15장에 Hayek(1945)를 넷째 답으로 한 단락 더한다.

#### 빠진 주제
- **숨은 행동과 계약(주인–대리인).** MIT 14.04의 두 강의, Tadelis의 메커니즘 설계 장, Berkeley 104의 계약이 다룬다. 시리즈 어디에도 유인 제약(IC)과 참여 제약(IR)을 푸는 장이 없다. 위험 중립 대리인에게는 기업을 파는 계약이 최선이고, 위험 회피 대리인에게는 보험과 유인의 상충이 생긴다(Holmström 1979의 충분 통계량 원리). 한국 사례 후보: 실손의료보험의 자기부담률 개편, 성과급 계약.
- **상태조건부 시장과 위험 분담.** MIT 14.04의 세 강의(위험 분담 둘, 금융 모형). 완전 시장(A5)의 결론 "개인 소비는 총소비에만 달린다"를 Townsend(1994)식으로 한국노동패널(KLIPS)이나 재정패널의 소비·소득 자료로 시험할 수 있다. 권 19 금융경제학의 확률적 할인인자 장이 완전 위험 분담을 조건으로만 언급하므로 그 앞에 둘 자리다.
- **단조 비교정학.** 대학원 과목의 표준이지만 학부 강의계획서에서는 확인하지 못했다. 장이 아니라 3·7·9장의 근거와 반증 단락으로 둔다.
- **사회후생함수.** 권 14 7장이 맡으므로 12장에서 가리키기만 한다.
- **플랫폼·정보 기술.** 권 16 13장이 맡는다.

#### 고칠 장 (제안, 16장 → 18장)
| 제안 | 이유 | 작업 |
|---|---|---|
| 새 13장 "불확실성 아래의 일반균형: 위험 분담" (12장 뒤) | 6장의 보험과 11~12장의 일반균형을 잇고 A5를 자료로 시험한다. 위험 분담 규칙(가계 사이 한계효용의 비가 상태와 무관)의 증명이 한 쪽이다 | 작업 3 |
| 기존 13장 "외부효과와 공공재"는 14장이 된다 | 자발적 기여의 내시 균형을 권 7 5장(제안 4장)으로 넘기고 효율 조건과 세 가지 교정 수단에 집중한다 | 작업 2 |
| 기존 14장을 15장 "숨은 정보: 역선택과 선별"로 좁힌다 | 레몬, 선별, 보험 수요곡선과 비용곡선만으로 한 장 분량이다 | 작업 2 |
| 새 16장 "숨은 행동: 유인과 계약" | MIT 14.04, Tadelis, Berkeley 104에 되풀이되고 시리즈에 없다. 1부 그림 5.3의 다음 칸(숨은 행동)이다 | 작업 2 (풀이: IC·IR이 묶인 최적화) |
| 기존 15·16장은 17·18장이 된다 | 순서: 일반균형(11) → 생산·후생(12) → 위험 분담(13) → 외부효과(14) → 숨은 정보(15) → 숨은 행동(16) → 조정(17) → SMD(18) | 작업 3 그대로 |
| 장 수를 늘리지 않는 대안 | 위험 분담을 12장의 마지막 절로, 계약을 14장의 후반으로 넣는다. 이 경우 14장이 두 장 분량이 되고, `00-common.md` 2절의 장 짜임 3번(장마다 바꾸는 한 가지)이 둘이 된다 | — |

### Gaps
- Egger et al.(2022)의 2026년 정정 내용(어느 수치가 얼마나 바뀌었는지)은 정정 PDF를 열지 못해 확인하지 못했다. 집필 전에 반드시 읽어야 한다.
- 한국 자료로 한 연구의 서지: 근로장려금 몰림, 2020년 긴급재난지원금의 소비 반응, 유류세 인하(2021년 11월 이후)의 전가율, 한국 가계의 소비 보험 검정, 실손보험의 역선택·도덕적 해이 분리, 2023년 이후 완성차 업체 인증중고차 진입과 레몬 시장. 검색 한도 소진으로 확인하지 못했다.
- Cohen et al.(2016) 우버 연구의 학술지 게재 여부와 수치.
- Varian–Melitz 10판, Nicholson–Snyder 13판, Goolsbee 4판이 계약·위험 분담·단조 비교정학을 장으로 두는지는 목차를 열지 못해 확인하지 못했다.
- Stanford Econ 51, Berkeley Econ 101A, Harvard Ec 1010a, Princeton ECO 310, Chicago의 중급 미시 주차별 순서.

## 2. 권 7 게임이론: 장마다 무엇이 들어가야 하는가

### Takeaway
설계안 15장은 MIT 14.12(2012, 2025)와 LSE EC2A1의 해 개념 순서(지배–내시–혼합–역진 귀납–반복–베이즈–신호)를 갖추고, 균형 선택·추론 수준·학습·연결망을 증명 작업으로 더한 점이 강점이다. 모자란 것은 넷이다. 짝짓기와 시장 설계(Gale–Shapley, 학교 선택, 신장 교환), 메커니즘 설계(계시 원리, VCG, Myerson–Satterthwaite), 값싼 말과 베이즈 설득(Crawford–Sobel 1982, Kamenica–Gentzkow 2011), 합리화 가능성과 공통 지식이다. 동시에 4장(가격 경쟁과 용량), 7장(혁신), 9장(반복과 담합), 10장(경매)이 권 16 산업조직론의 3, 7, 8, 9장과 같은 식·같은 증거로 겹친다. 겹침을 정리하면 장 수를 크게 늘리지 않고(15 → 16) 빠진 주제를 넣을 수 있다.

### Cited Findings

#### 강의·교재와 권 16의 겹침
- MIT 14.12(2025)는 Dominance 다음에 Rationalizability를, Bayesian Games 다음에 Auctions, Revenue Equivalence, Ad Auctions를, Signaling 다음에 Bargaining with Incomplete Information, Cheap Talk, Common Knowledge를 둔다 — [MIT OCW 14.12 F2025 calendar](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/pages/calendar/). 2012년판도 Rationalizability와 불완비 정보 흥정을 둔다 — [MIT OCW 14.12 F2012](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2012/pages/lecture-notes).
- Osborne IGT는 8장(Coalitional Games and the Core)에 주택 교환(8.5)과 matching(8.7)을, 12장에 Rationalizability를, 13장에 Evolutionary Equilibrium을 둔다 — [Osborne IGT contents](https://www.economics.utoronto.ca/osborne/igt/toc.html). Tadelis는 메커니즘 설계, 평판, 정보 전달 게임을 둔다 — [Tadelis](https://faculty.haas.berkeley.edu/stadelis/gametheory1.htm). Maschler–Solan–Zamir 2판은 안정 짝짓기와 합리화 가능성을 더했다 — [CUP](https://www.cambridge.org/9781108493451).
- Stanford Econ 136은 짝짓기(DA, NRMP, 학교 선택, 주택 배정, 신장 교환)와 경매(공통 가치, 다수 단위, 검색 광고, FCC 주파수)를 한 과목으로 가르친다 — [Stanford Econ 136 syllabus](https://web.stanford.edu/~jdlevin/Econ%20136/Econ%20136%20Syllabus.pdf).
- 권 16 산업조직론의 3장(쿠르노와 베르트랑: Kreps–Scheinkman 1983), 7장(시장지배력과 혁신: Arrow 1962, Gilbert–Newbery 1982, Aghion et al. 2005), 8장(담합: 방아쇠 전략 δ* ≈ 0.53, Green–Porter 1984), 9장(경매: b(v) = (n − 1)v/n, 비크리, 수입 동등성, 마이어슨, Lucking-Reiley 1999, 나라장터)은 권 7의 4, 7, 9, 10장과 같은 유도와 같은 증거를 쓴다(`docs/books/16-io.md` 3·7·8·9장의 "다루는 법"과 `docs/books/07-games.md`의 같은 장 비교).

#### 1장. 게임으로 쓴다: 경기자, 전략, 보수
- Cooper, DeJong, Forsythe and Ross(1996), *GEB* 12(2) (아래 인용 검증표).
- 합리화 가능성: Bernheim(1984), "Rationalizable Strategic Behavior", *Econometrica* 52(4)와 Pearce(1984), *Econometrica* 52(4) (아래 인용 검증표). 2인 게임에서 합리화 가능한 전략은 엄격 지배의 반복 제거에서 살아남는 전략과 같다. 13장(추론 수준)의 "몇 단계까지 생각하는가"는 이 계단을 몇 칸 오르는가로 읽힌다.

#### 2장. 내시 균형과 조정
- Van Huyck, Battalio and Beil(1990), "Tacit Coordination Games, Strategic Uncertainty, and Coordination Failure", *AER* 80(1) (아래 인용 검증표; Crossref 첫 검색은 같은 저자들의 2002 *GEB* 논문을 돌려주었다).
- 상관 균형: Aumann(1974), *J. Math. Econ.* 1(1) (아래 인용 검증표). 신호등처럼 공통의 무작위 신호가 조정 게임의 균형 집합을 넓힌다. 14장의 후회 학습이 상관 균형으로 간다(Hart and Mas-Colell 2000, *Econometrica* 68(5), 아래 인용 검증표).

#### 3장. 혼합 전략과 균형의 존재
- Palacios-Huerta(2003), "Professionals Play Minimax", *REStud* 70(2): 395–415 — [doi:10.1111/1467-937x.00249](https://doi.org/10.1111/1467-937x.00249).
- Walker and Wooders(2001), "Minimax Play at Wimbledon", *AER* 91(5): 1521–1538 — [doi:10.1257/aer.91.5.1521](https://doi.org/10.1257/aer.91.5.1521).
- Chiappori, Levitt and Groseclose(2002), Harsanyi(1973), Dasgupta and Maskin(1986): 아래 인용 검증표.

#### 4장. 가격 경쟁과 용량
- Kreps and Scheinkman(1983), "Quantity Precommitment and Bertrand Competition Yield Cournot Outcomes", *Bell J. Econ.* 14(2): 326–337 — [doi:10.2307/3003636](https://doi.org/10.2307/3003636).
- Dufwenberg and Gneezy(2000), "Price Competition and Market Concentration: An Experimental Study", *IJIO* 18(1): 7–22 — [doi:10.1016/s0167-7187(99)00031-4](https://doi.org/10.1016/s0167-7187(99)00031-4).
- 권 16 3장이 같은 Kreps–Scheinkman 결론과 에지워스 순환(Maskin–Tirole 1988), Noel(2007)의 토론토 휘발유 순환을 쓴다(`docs/books/16-io.md` 3장).

#### 5장. 공공재 게임과 공유지
- Fehr and Gächter(2000), "Cooperation and Punishment in Public Goods Experiments", *AER* 90(4): 980–994 — [doi:10.1257/aer.90.4.980](https://doi.org/10.1257/aer.90.4.980). 권 20 4장도 같은 실험을 증거로 쓴다.
- Andreoni(1990), "Impure Altruism and Donations to Public Goods: A Theory of Warm-Glow Giving", *Economic Journal* 100(401): 464–477 — [doi:10.2307/2234133](https://doi.org/10.2307/2234133).
- Bergstrom, Blume and Varian(1986) — [doi:10.1016/0047-2727(86)90024-1](https://doi.org/10.1016/0047-2727(86)90024-1). 권 6 13장이 같은 정리와 같은 수치를 쓴다.

#### 6장. 순서가 있는 게임
- McKelvey and Palfrey(1992), "An Experimental Study of the Centipede Game", *Econometrica* 60(4): 803–836 — [doi:10.2307/2951567](https://doi.org/10.2307/2951567).
- Selten(1978) 체인스토어 역설과 그 해소인 평판 모형 Kreps and Wilson(1982), Milgrom and Roberts(1982)(*JET* 27(2)): 아래 인용 검증표. 기존 기업의 "싸우는 유형"에 대한 작은 사전 확률이 앞 시장들에서의 싸움을 균형으로 만든다. Tadelis가 평판을 장으로 둔다 — [Tadelis](https://faculty.haas.berkeley.edu/stadelis/gametheory1.htm).

#### 7장. 혁신 경쟁: 대체 효과와 선점 효과
- Gilbert and Newbery(1982), Reinganum(1983), Aghion, Bloom, Blundell, Griffith and Howitt(2005), Blundell, Griffith and Van Reenen(1999): 아래 인용 검증표. 권 16 7장이 같은 세 결과(애로, 슘페터, 길버트–뉴버리)와 아기옹 등의 역U자를 유도한다(`docs/books/16-io.md` 7장).

#### 8장. 흥정
- Rubinstein(1982), Binmore, Rubinstein and Wolinsky(1986), Güth, Schmittberger and Schwarze(1982): 아래 인용 검증표.
- MIT 14.12는 두 해 모두 불완비 정보 흥정을 따로 둔다 — [MIT OCW 14.12 F2025](https://ocw.mit.edu/courses/14-12-economic-applications-of-game-theory-fall-2025/pages/calendar/). 그 학부 수준 핵심 결과는 Myerson and Satterthwaite(1983), "Efficient Mechanisms for Bilateral Trading", *JET* 29(2)(아래 인용 검증표)의 불가능성이다: 가치 분포가 겹치면 유인 양립, 개별 합리성, 예산 균형을 지키면서 효율적인 거래를 보장하는 규칙은 없다.
- 최후통첩 게임의 실험 결과는 권 20 4장이 다시 쓴다.

#### 9장. 반복 게임과 담합
- Dal Bó(2005), "Cooperation under the Shadow of the Future", *AER* 95(5): 1591–1604 — [doi:10.1257/000282805775014434](https://doi.org/10.1257/000282805775014434).
- Dal Bó and Fréchette(2018), "On the Determinants of Cooperation in Infinitely Repeated Games: A Survey", *JEL* 56(1) (아래 인용 검증표). 여러 실험을 모아 협력이 균형으로 유지될 수 있다는 조건만으로는 협력이 많아지지 않고, 위험 우월에 가까운 조건(협력이 "덜 위험한" 선택일 때)에서 협력이 늘어난다고 정리했다.
- Green and Porter(1984), Fudenberg and Maskin(1986): 아래 인용 검증표.
- 한국 담합 사례(설탕 2026년 2월 4,083억 원, 전분당 2026년 7월 7,476억 원)는 권 6 10장 항목의 출처 — [서울신문 2026-02-12](https://m.seoul.co.kr/news/2026/02/12/20260212500165); [뉴시스 2026-07-07](https://www.newsis.com/view/NISX20260707_0003699438).

#### 10장. 숨은 가치와 경매
- Vickrey(1961), *J. Finance* 16(1): 8–37 — [doi:10.1111/j.1540-6261.1961.tb02789.x](https://doi.org/10.1111/j.1540-6261.1961.tb02789.x). Myerson(1981), "Optimal Auction Design", *Math. Oper. Res.* 6(1): 58–73 — [doi:10.1287/moor.6.1.58](https://doi.org/10.1287/moor.6.1.58). Milgrom and Weber(1982), "A Theory of Auctions and Competitive Bidding", *Econometrica* 50(5): 1089–1122 — [doi:10.2307/1911865](https://doi.org/10.2307/1911865). Lucking-Reiley(1999), *AER* 89(5): 1063–1080 — [doi:10.1257/aer.89.5.1063](https://doi.org/10.1257/aer.89.5.1063).
- 시장 설계의 경매: Milgrom(2000), "Putting Auction Theory to Work: The Simultaneous Ascending Auction", *JPE* 108(2): 245–272 — [doi:10.1086/262118](https://doi.org/10.1086/262118); Milgrom and Segal(2020), "Clock Auctions and Radio Spectrum Reallocation", *JPE* 128(1): 1–31 — [doi:10.1086/704074](https://doi.org/10.1086/704074); Edelman, Ostrovsky and Schwarz(2007), "Internet Advertising and the Generalized Second-Price Auction", *AER* 97(1): 242–259 — [doi:10.1257/000282807780323523](https://doi.org/10.1257/000282807780323523); Klemperer(2002), "What Really Matters in Auction Design", *JEP* 16(1): 169–189 — [doi:10.1257/0895330027166](https://doi.org/10.1257/0895330027166).
- 입찰 담합 적발: Porter and Zona(1993), "Detection of Bid Rigging in Procurement Auctions", *JPE* 101(3): 518–538 — [doi:10.1086/261885](https://doi.org/10.1086/261885); Chassang, Kawai, Nakabayashi and Ortner(2022), "Robust Screens for Noncompetitive Bidding in Procurement Auctions", *Econometrica* 90(1): 315–346 — [doi:10.3982/ecta17155](https://doi.org/10.3982/ecta17155). 같은 저자 일부의 Kawai and Nakabayashi(2022), "Detecting Large-Scale Collusion in Procurement Auctions", *JPE* 130(5): 1364–1411 — [doi:10.1086/718913](https://doi.org/10.1086/718913)과 함께 일본 공공 조달 자료로, 경쟁 입찰이라면 낙찰 바로 위아래의 입찰 분포가 매끈해야 한다는 점을 검사 통계로 쓴다. 한국 나라장터와 구조가 같다.
- **한국 주파수 경매.** 2011·2013·2016년 경매는 동시오름입찰과 밀봉입찰의 혼합 방식이었고 입찰 증분은 2011년 1%, 2013·2016년 0.75%였다. 검색 요약에 따르면 낙찰가 합계는 2011년 1조 6,615억 원, 2013년 2조 4,289억 원이고, 2016년은 기사에 따라 2조 1,056억 원과 1조 1,265억 원으로 기준이 다르다 — [inews24 3차 LTE 경매](https://www.inews24.com/view/1130426); [비즈워치 2018-03-28](https://news.bizwatch.co.kr/article/mobile/2018/03/28/0022); [뉴스핌 2016](https://newspim.com/news/view/20160429000046). 2018년 5G 경매는 1단계(여러 라운드로 블록 수량 결정)와 2단계(위치를 정하는 1회 밀봉입찰)로 나뉘었고, 최저경쟁가격 합계 3조 2,760억 원에서 3조 6,183억 원으로 끝났다. 3.5GHz에서 SK텔레콤 100MHz 1조 2,185억, KT 100MHz 9,680억, LG유플러스 80MHz 8,095억 원; 28GHz는 1라운드에 블록당 259억 원, 합계 6,216억 원 — [newdaily 2018-06-18](https://biz.newdaily.co.kr/site/data/html/2018/06/18/2018061800184.html); [MTN 2018-06-19](https://news.mtn.co.kr/news-detail/2018061910152133732); [데일리안](https://www.dailian.co.kr/news/view/720330/). 2024년 28GHz 신규 사업자 경매에서 스테이지엑스가 4,301억 원에 낙찰받았으나, 과기정통부는 2024년 6월 주요 주주의 자본금 미납(신청서의 2,050억 원에 크게 미달)을 이유로 할당 대상 법인 선정 취소 절차를 밟았다 — [뉴시스 2024-06-14](https://www.newsis.com/view/NISX20240614_0002772957); [세계일보 2024-06-14](https://www.segye.com/newsView/20240614509160).
- **나라장터 전자입찰.** 적격심사제 아래 낙찰하한가 근처 투찰을 게임으로 푼 김도영의 「공공조달 적격심사제의 투찰균형」(『재정학연구』 13권 3호)은 낙찰 확률을 최대화하는 입찰자의 균형이 혼합 전략뿐임을 보인다 — [목록 레코드](https://vufind-test.katalog.k.utb.cz/SummonRecord/FETCH-LOGICAL-k641-8553097c8fccce3d515b09bc88a9596ff6c5360fc66b56a70e9156fc705185093). 복수예비가격(예비가격 15개 가운데 4개 추첨) 방식을 모의실험한 연구가 있다 — [Kang and Riew 2015, 한국건축시공학회지](https://koreascience.kr/article/JAKO201507158234262.do). 권 16 9장의 연습이 나라장터 개찰 결과를 쓴다(`docs/books/16-io.md` 9장).

#### 11장. 신호
- Tyler, Murnane and Willett(2000), "Estimating the Labor Market Signaling Value of the GED", *QJE* 115(2): 431–468 — [doi:10.1162/003355300554818](https://doi.org/10.1162/003355300554818).
- Spence(1973), Cho and Kreps(1987), Kreps and Wilson(1982 순차 균형): 아래 인용 검증표.
- 값싼 말: Crawford and Sobel(1982), "Strategic Information Transmission", *Econometrica* 50(6) (아래 인용 검증표). 이해가 어긋난 송신자의 말은 구간 분할 균형으로만 정보를 전하고, 어긋남이 클수록 구간이 거칠어진다. MIT 14.12(2025)의 24강이다.
- 베이즈 설득: Kamenica and Gentzkow(2011), "Bayesian Persuasion", *AER* 101(6): 2590–2615 — [doi:10.1257/aer.101.6.2590](https://doi.org/10.1257/aer.101.6.2590); [AEA 페이지](https://www.aeaweb.org/articles?id=10.1257/aer.101.6.2590). 송신자가 정보 구조를 미리 약속하면 송신자의 최적은 사후 믿음 위 가치 함수의 오목 껍질(concavification)로 구해지고, 검사·로비·판매에 적용된다. 정리 논문: Kamenica(2019), *Annual Review of Economics* 11; Bergemann and Morris(2019), "Information Design: A Unified Perspective", *JEL* 57(1): 44–95 — [doi:10.1257/jel.20181489](https://doi.org/10.1257/jel.20181489). 짝짓기 시장의 정보 공개(성적 부풀리기)는 Ostrovsky and Schwarz(2010), *AEJ: Micro* 2(2) (아래 인용 검증표).

#### 12장. 인출 사태와 균형 선택
- Goldstein and Pauzner(2005), "Demand–Deposit Contracts and the Probability of Bank Runs", *J. Finance* 60(3): 1293–1327 — [doi:10.1111/j.1540-6261.2005.00762.x](https://doi.org/10.1111/j.1540-6261.2005.00762.x).
- Heinemann, Nagel and Ockenfels(2004), "The Theory of Global Games on Test", *Econometrica* 72(5): 1583–1599 — [doi:10.1111/j.1468-0262.2004.00544.x](https://doi.org/10.1111/j.1468-0262.2004.00544.x).
- Diamond and Dybvig(1983), Carlsson and van Damme(1993), Morris and Shin(1998): 아래 인용 검증표.
- 공통 지식: Aumann(1976), "Agreeing to Disagree", *Ann. Stat.* 4(6), Rubinstein(1989), "The Electronic Mail Game", *AER* 79(3) (아래 인용 검증표). 메시지가 몇 번 오가도 "거의 공통 지식"은 공통 지식과 다른 행동을 낳는다. 글로벌 게임의 유일성과 같은 뿌리이고 MIT 14.12(2025) 마지막 강의다.

#### 13장. 추론 수준
- Crawford, Costa-Gomes and Iriberri(2013), "Structural Models of Nonequilibrium Strategic Thinking", *JEL* 51(1): 5–62 — [doi:10.1257/jel.51.1.5](https://doi.org/10.1257/jel.51.1.5).
- Nagel(1995), Stahl and Wilson(1995), Camerer, Ho and Chong(2004), McKelvey and Palfrey(1995), Bosch-Domènech et al.(2002), Costa-Gomes and Crawford(2006), Crawford and Iriberri(2007, 수준 k로 사적 가치 경매의 과다 입찰과 승자의 저주를 설명): 아래 인용 검증표.
- 권 20 9장(추론의 깊이가 다른 사람들)이 같은 미인 대회, 같은 수준 k 계산(33, 22, 15), 같은 Nagel(1995)과 Camerer–Ho–Chong(2004)을 쓴다(`docs/books/20-behavioral.md` 9장).

#### 14장. 학습과 진화
- Kandori, Mailath and Rob(1993), "Learning, Mutation, and Long Run Equilibria in Games", *Econometrica* 61(1): 29–56 — [doi:10.2307/2951777](https://doi.org/10.2307/2951777). Young(1993), "The Evolution of Conventions", *Econometrica* 61(1) (아래 인용 검증표).
- Cason, Friedman and Hopkins(2014), "Cycles and Instability in a Rock-Paper-Scissors Population Game: A Continuous Time Experiment", *REStud* 81(1): 112–136 (온라인 2013) — [doi:10.1093/restud/rdt023](https://doi.org/10.1093/restud/rdt023).
- Robinson(1951), Maynard Smith and Price(1973), Hart and Mas-Colell(2000), Erev and Roth(1998), Camerer and Ho(1999): 아래 인용 검증표.

#### 15장. 연결망 위의 게임
- Centola(2010), "The Spread of Behavior in an Online Social Network Experiment", *Science* 329(5996): 1194–1197 — [doi:10.1126/science.1185231](https://doi.org/10.1126/science.1185231). Banerjee, Chandrasekhar, Duflo and Jackson(2013), "The Diffusion of Microfinance", *Science* 341(6144): 1236498 — [doi:10.1126/science.1236498](https://doi.org/10.1126/science.1236498).
- Ballester, Calvó-Armengol and Zenou(2006), Granovetter(1978), Morris(2000), Jackson and Wolinsky(1996), Golub and Jackson(2010), Acemoglu, Carvalho, Ozdaglar and Tahbaz-Salehi(2012), Elliott, Golub and Jackson(2014): 아래 인용 검증표.
- 권 20 11장이 같은 문턱 모형(Granovetter 1978)과 2부 그림 2.6의 80명 고리를 쓴다(`docs/books/20-behavioral.md` 11장).

#### 빠진 장의 재료: 짝짓기와 시장 설계
- Gale and Shapley(1962), "College Admissions and the Stability of Marriage", *American Mathematical Monthly* 69(1): 9–15 (아래 인용 검증표; Crossref 첫 검색은 2013년 재수록본 120(5): 386–391을 돌려주었다 — [doi:10.4169/amer.math.monthly.120.05.386](https://doi.org/10.4169/amer.math.monthly.120.05.386)).
- Roth(1984), "The Evolution of the Labor Market for Medical Interns and Residents", *JPE* 92(6): 991–1016 — [doi:10.1086/261272](https://doi.org/10.1086/261272). Roth and Peranson(1999), "The Redesign of the Matching Market for American Physicians", *AER* 89(4): 748–780 — [doi:10.1257/aer.89.4.748](https://doi.org/10.1257/aer.89.4.748). Roth(2002), "The Economist as Engineer", *Econometrica* 70(4): 1341–1378 — [doi:10.1111/1468-0262.00335](https://doi.org/10.1111/1468-0262.00335).
- 학교 선택: Abdulkadiroğlu and Sönmez(2003), "School Choice: A Mechanism Design Approach", *AER* 93(3) (아래 인용 검증표); Pathak and Sönmez(2008), "Leveling the Playing Field: Sincere and Sophisticated Players in the Boston Mechanism", *AER* 98(4): 1636–1652 — [doi:10.1257/aer.98.4.1636](https://doi.org/10.1257/aer.98.4.1636); Abdulkadiroğlu, Pathak and Roth(2009), "Strategy-Proofness versus Efficiency in Matching with Indifferences: Redesigning the NYC High School Match", *AER* 99(5): 1954–1978 — [doi:10.1257/aer.99.5.1954](https://doi.org/10.1257/aer.99.5.1954).
- 신장 교환: Roth, Sönmez and Ünver(2004), "Kidney Exchange", *QJE* 119(2): 457–488 — [doi:10.1162/0033553041382157](https://doi.org/10.1162/0033553041382157). 주택 배정의 핵과 최상위 거래 순환(TTC): Shapley and Scarf(1974), *J. Math. Econ.* 1(1) (아래 인용 검증표). 양쪽 모두에게 전략 증명인 안정 메커니즘은 없다: Roth(1982), *Math. Oper. Res.* 7(4) (아래 인용 검증표).
- **한국 사례.** 서울시 고교선택제(2010학년도~)는 1단계 서울 전역 2개교 지원(정원의 20% 추첨 배정), 2단계 거주지 학교군 2개교(40%), 3단계 나머지 배정(40%)이었다 — [한국경제 생글생글 2008](https://sgsg.hankyung.com/article/2008090479251). 첫해 1단계 평균 경쟁률은 4.3 대 1이었고, 가장 높은 학교는 1단계 17.1 대 1, 1·2단계 모두 미달인 학교가 7곳이었다 — [서울신문 2010-01-15](https://m.seoul.co.kr/news/2010/01/15/20100115800043). 같은 추첨을 자연 실험으로 쓴 연구: Hahn, Wang and Yang(2018), "Does Greater School Autonomy Make a Difference? Evidence from a Randomized Natural Experiment in South Korea" (아래 인용 검증표). 대학 입시: Avery, Lee and Roth(2014), "College Admissions as Non-Price Competition: The Case of South Korea", NBER WP 20774는 1994년 한국 대입 개편(조기 지원 도입)이 배정의 효율을 두 경로로 높였다고 보고한다 — [NBER w20774](https://www.nber.org/papers/w20774). 같은 검색에서 한국의 지원 횟수 상한을 다룬 Eom의 후속 연구가 AEA 2025·2026 학회 프로그램에 있다는 요약이 나왔으나 어느 발표인지는 확인하지 못했다(Gaps).
#### 빠진 장의 재료: 메커니즘 설계
- 계시 원리: Myerson(1979), "Incentive Compatibility and the Bargaining Problem", *Econometrica* 47(1) — [doi:10.2307/1912346](https://doi.org/10.2307/1912346). VCG: Vickrey(1961), Clarke(1971), "Multipart Pricing of Public Goods", *Public Choice* 11(1): 17–33 — [doi:10.1007/bf01726210](https://doi.org/10.1007/bf01726210); Groves(1973), "Incentives in Teams", *Econometrica* 41(4) — [doi:10.2307/1914085](https://doi.org/10.2307/1914085). 최적 경매: Myerson(1981) — [doi:10.1287/moor.6.1.58](https://doi.org/10.1287/moor.6.1.58). 양자 거래의 불가능성: Myerson and Satterthwaite(1983) — [doi:10.1016/0022-0531(83)90048-0](https://doi.org/10.1016/0022-0531(83)90048-0). 투표 규칙의 불가능성: Gibbard(1973), *Econometrica* 41(4) — [doi:10.2307/1914083](https://doi.org/10.2307/1914083); Satterthwaite(1975), *JET* 10(2): 187–217 — [doi:10.1016/0022-0531(75)90050-2](https://doi.org/10.1016/0022-0531(75)90050-2). 권 14 7장(애로의 불가능성)과 같은 계열의 정리다.
- MIT 14.04의 "Contracts and Mechanism Design I·II", MIT 14.12(2025)의 "Revenue Equivalence", Tadelis의 메커니즘 설계 장이 학부 수준의 근거다(위 0절).

- 2012년 노벨상(Roth, Shapley)과 2020년 노벨상(Milgrom, Wilson)의 과학적 배경 문서는 nobelprize.org가 403을 돌려주어 열지 못했다(Gaps).

#### 인용 검증표 (권 7, Crossref 2026-11-19)

| 논문 | Crossref 서지 | DOI | 판정 |
|---|---|---|---|
| Bernheim 1984 | *Econometrica* 52(4): 1007– | [10.2307/1911196](https://doi.org/10.2307/1911196) | 일치 |
| Cooper, DeJong, Forsythe, Ross 1996 | *GEB* 12(2): 187–218 | [10.1006/game.1996.0013](https://doi.org/10.1006/game.1996.0013) | 일치 |
| Aumann 1974 | *J. Math. Econ.* 1(1): 67–96 | [10.1016/0304-4068(74)90037-8](https://doi.org/10.1016/0304-4068(74)90037-8) | 일치 |
| Palacios-Huerta 2003 | *REStud* 70(2): 395–415 | [10.1111/1467-937x.00249](https://doi.org/10.1111/1467-937x.00249) | 일치 |
| Walker, Wooders 2001 | *AER* 91(5): 1521–1538 | [10.1257/aer.91.5.1521](https://doi.org/10.1257/aer.91.5.1521) | 일치 |
| Chiappori, Levitt, Groseclose 2002 | *AER* 92(4): 1138–1151 | [10.1257/00028280260344678](https://doi.org/10.1257/00028280260344678) | 일치 |
| Kreps, Scheinkman 1983 | *Bell J. Econ.* 14(2): 326– | [10.2307/3003636](https://doi.org/10.2307/3003636) | 일치 |
| Dufwenberg, Gneezy 2000 | *IJIO* 18(1): 7–22 | [10.1016/s0167-7187(99)00031-4](https://doi.org/10.1016/s0167-7187(99)00031-4) | 일치 |
| Fehr, Gächter 2000 | *AER* 90(4): 980–994 | [10.1257/aer.90.4.980](https://doi.org/10.1257/aer.90.4.980) | 일치 |
| Andreoni 1990 | *Economic Journal* 100(401): 464– | [10.2307/2234133](https://doi.org/10.2307/2234133) | 일치 |
| McKelvey, Palfrey 1992 | *Econometrica* 60(4): 803– | [10.2307/2951567](https://doi.org/10.2307/2951567) | 일치 |
| Selten 1978 | *Theory and Decision* 9(2): 127–159 | [10.1007/bf00131770](https://doi.org/10.1007/bf00131770) | 일치 |
| Kreps, Wilson 1982 (평판) | *JET* 27(2): 253–279 | [10.1016/0022-0531(82)90030-8](https://doi.org/10.1016/0022-0531(82)90030-8) | 일치 |
| Milgrom, Roberts 1982 | *JET* 27(2): 280–312 | [10.1016/0022-0531(82)90031-x](https://doi.org/10.1016/0022-0531(82)90031-x) | 일치 |
| Rubinstein 1982 | *Econometrica* 50(1): 97– | [10.2307/1912531](https://doi.org/10.2307/1912531) | 일치 |
| Binmore, Rubinstein, Wolinsky 1986 | *RAND J. Econ.* 17(2): 176– | [10.2307/2555382](https://doi.org/10.2307/2555382) | 일치 |
| Güth, Schmittberger, Schwarze 1982 | *JEBO* 3(4): 367–388 | [10.1016/0167-2681(82)90011-7](https://doi.org/10.1016/0167-2681(82)90011-7) | 일치 |
| Myerson, Satterthwaite 1983 | *JET* 29(2): 265–281 | [10.1016/0022-0531(83)90048-0](https://doi.org/10.1016/0022-0531(83)90048-0) | 일치 |
| Dal Bó 2005 | *AER* 95(5): 1591–1604 | [10.1257/000282805775014434](https://doi.org/10.1257/000282805775014434) | 일치 |
| Dal Bó, Fréchette 2018 | *JEL* 56(1): 60–114 | [10.1257/jel.20160980](https://doi.org/10.1257/jel.20160980) | 일치 |
| Vickrey 1961 | *J. Finance* 16(1): 8–37 | [10.1111/j.1540-6261.1961.tb02789.x](https://doi.org/10.1111/j.1540-6261.1961.tb02789.x) | 일치 |
| Myerson 1981 | *Math. Oper. Res.* 6(1): 58–73 | [10.1287/moor.6.1.58](https://doi.org/10.1287/moor.6.1.58) | 일치 |
| Milgrom, Weber 1982 | *Econometrica* 50(5): 1089– | [10.2307/1911865](https://doi.org/10.2307/1911865) | 일치 |
| Lucking-Reiley 1999 | *AER* 89(5): 1063–1080 | [10.1257/aer.89.5.1063](https://doi.org/10.1257/aer.89.5.1063) | 일치 |
| Bazerman, Samuelson 1983 | *J. Conflict Resolution* 27(4): 618–634 | [10.1177/0022002783027004003](https://doi.org/10.1177/0022002783027004003) | 일치 |
| Milgrom 2000 | *JPE* 108(2): 245–272 | [10.1086/262118](https://doi.org/10.1086/262118) | 일치 |
| Milgrom, Segal 2020 | *JPE* 128(1): 1–31 | [10.1086/704074](https://doi.org/10.1086/704074) | 일치 |
| Edelman, Ostrovsky, Schwarz 2007 | *AER* 97(1): 242–259 | [10.1257/000282807780323523](https://doi.org/10.1257/000282807780323523) | 일치 |
| Varian 2007 (위치 경매) | *IJIO* 25(6): 1163–1178 | [10.1016/j.ijindorg.2006.10.002](https://doi.org/10.1016/j.ijindorg.2006.10.002) | 일치 |
| Klemperer 2002 | *JEP* 16(1): 169–189 | [10.1257/0895330027166](https://doi.org/10.1257/0895330027166) | 일치 |
| Porter, Zona 1993 | *JPE* 101(3): 518–538 | [10.1086/261885](https://doi.org/10.1086/261885) | 일치 |
| Chassang, Kawai, Nakabayashi, Ortner 2022 | *Econometrica* 90(1): 315–346 | [10.3982/ecta17155](https://doi.org/10.3982/ecta17155) | 일치 |
| Tyler, Murnane, Willett 2000 | *QJE* 115(2): 431–468 | [10.1162/003355300554818](https://doi.org/10.1162/003355300554818) | 일치 |
| Crawford, Sobel 1982 | *Econometrica* 50(6): 1431– | [10.2307/1913390](https://doi.org/10.2307/1913390) | 일치 |
| Kamenica, Gentzkow 2011 | *AER* 101(6): 2590–2615 | [10.1257/aer.101.6.2590](https://doi.org/10.1257/aer.101.6.2590) | 일치(AEA 페이지로도 확인) |
| Kamenica 2019 | *Annual Rev. Econ.* 11: 249–272 | [10.1146/annurev-economics-080218-025739](https://doi.org/10.1146/annurev-economics-080218-025739) | 일치 |
| Goldstein, Pauzner 2005 | *J. Finance* 60(3): 1293–1327 | [10.1111/j.1540-6261.2005.00762.x](https://doi.org/10.1111/j.1540-6261.2005.00762.x) | 일치 |
| Heinemann, Nagel, Ockenfels 2004 | *Econometrica* 72(5): 1583–1599 | [10.1111/j.1468-0262.2004.00544.x](https://doi.org/10.1111/j.1468-0262.2004.00544.x) | 일치 |
| Aumann 1976 | *Ann. Stat.* 4(6): 1236–1239 | [10.1214/aos/1176343654](https://doi.org/10.1214/aos/1176343654) | 일치 |
| Crawford, Costa-Gomes, Iriberri 2013 | *JEL* 51(1): 5–62 | [10.1257/jel.51.1.5](https://doi.org/10.1257/jel.51.1.5) | 일치 |
| Stahl, Wilson 1995 | *GEB* 10(1): 218–254 | [10.1006/game.1995.1031](https://doi.org/10.1006/game.1995.1031) | 일치 |
| McKelvey, Palfrey 1995 (QRE) | *GEB* 10(1): 6–38 | [10.1006/game.1995.1023](https://doi.org/10.1006/game.1995.1023) | 일치 |
| Bosch-Domènech, Montalvo, Nagel, Satorra 2002 | *AER* 92(5): 1687–1701 | [10.1257/000282802762024737](https://doi.org/10.1257/000282802762024737) | 일치 |
| Costa-Gomes, Crawford 2006 | *AER* 96(5): 1737–1768 | [10.1257/aer.96.5.1737](https://doi.org/10.1257/aer.96.5.1737) | 일치 |
| Crawford, Iriberri 2007 | *Econometrica* 75(6): 1721–1770 | [10.1111/j.1468-0262.2007.00810.x](https://doi.org/10.1111/j.1468-0262.2007.00810.x) | 일치 |
| Robinson 1951 | *Annals of Mathematics* 54(2): 296– | [10.2307/1969530](https://doi.org/10.2307/1969530) | 일치 |
| Maynard Smith, Price 1973 | *Nature* 246(5427): 15–18 | [10.1038/246015a0](https://doi.org/10.1038/246015a0) | 일치 |
| Kandori, Mailath, Rob 1993 | *Econometrica* 61(1): 29– | [10.2307/2951777](https://doi.org/10.2307/2951777) | 일치 |
| Young 1993 | *Econometrica* 61(1): 57– | [10.2307/2951778](https://doi.org/10.2307/2951778) | 일치 |
| Hart, Mas-Colell 2000 | *Econometrica* 68(5): 1127–1150 | [10.1111/1468-0262.00153](https://doi.org/10.1111/1468-0262.00153) | 일치 |
| Camerer, Ho 1999 (EWA) | *Econometrica* 67(4): 827–874 | [10.1111/1468-0262.00054](https://doi.org/10.1111/1468-0262.00054) | 일치 |
| Cason, Friedman, Hopkins 2014 | *REStud* 81(1): 112–136 (Crossref 발행 연도 2013, 온라인) | [10.1093/restud/rdt023](https://doi.org/10.1093/restud/rdt023) | 일치 |
| Granovetter 1978 | *AJS* 83(6): 1420–1443 | [10.1086/226707](https://doi.org/10.1086/226707) | 일치 |
| Ballester, Calvó-Armengol, Zenou 2006 | *Econometrica* 74(5): 1403–1417 | [10.1111/j.1468-0262.2006.00709.x](https://doi.org/10.1111/j.1468-0262.2006.00709.x) | 일치 |
| Jackson, Wolinsky 1996 | *JET* 71(1): 44–74 | [10.1006/jeth.1996.0108](https://doi.org/10.1006/jeth.1996.0108) | 일치 |
| Golub, Jackson 2010 | *AEJ: Micro* 2(1): 112–149 | [10.1257/mic.2.1.112](https://doi.org/10.1257/mic.2.1.112) | 일치 |
| Centola 2010 | *Science* 329(5996): 1194–1197 | [10.1126/science.1185231](https://doi.org/10.1126/science.1185231) | 일치 |
| Banerjee, Chandrasekhar, Duflo, Jackson 2013 | *Science* 341(6144): 1236498 | [10.1126/science.1236498](https://doi.org/10.1126/science.1236498) | 일치 |
| Roth 1982 | *Math. Oper. Res.* 7(4): 617–628 | [10.1287/moor.7.4.617](https://doi.org/10.1287/moor.7.4.617) | 일치 |
| Roth 1984 | *JPE* 92(6): 991–1016 | [10.1086/261272](https://doi.org/10.1086/261272) | 일치 |
| Roth, Peranson 1999 | *AER* 89(4): 748–780 | [10.1257/aer.89.4.748](https://doi.org/10.1257/aer.89.4.748) | 일치 |
| Roth 2002 | *Econometrica* 70(4): 1341–1378 | [10.1111/1468-0262.00335](https://doi.org/10.1111/1468-0262.00335) | 일치 |
| Shapley, Scarf 1974 | *J. Math. Econ.* 1(1): 23–37 | [10.1016/0304-4068(74)90033-0](https://doi.org/10.1016/0304-4068(74)90033-0) | 일치 |
| Roth, Sönmez, Ünver 2004 | *QJE* 119(2): 457–488 | [10.1162/0033553041382157](https://doi.org/10.1162/0033553041382157) | 일치 |
| Pathak, Sönmez 2008 | *AER* 98(4): 1636–1652 | [10.1257/aer.98.4.1636](https://doi.org/10.1257/aer.98.4.1636) | 일치 |
| Abdulkadiroğlu, Pathak, Roth 2009 | *AER* 99(5): 1954–1978 | [10.1257/aer.99.5.1954](https://doi.org/10.1257/aer.99.5.1954) | 일치 |
| Hahn, Wang, Yang 2018 | *J. Public Econ.* 161: 15–30 | [10.1016/j.jpubeco.2018.03.004](https://doi.org/10.1016/j.jpubeco.2018.03.004) | 일치 |
| Avery, Lee, Roth 2014 | NBER WP 20774 (Crossref 학술지 게재본 찾지 못함) | [NBER](https://www.nber.org/papers/w20774) | WP로 확인 |
| Green, Porter 1984 | *Econometrica* 52(1): 87– | [10.2307/1911462](https://doi.org/10.2307/1911462) | 일치 |
| Fudenberg, Maskin 1986 | *Econometrica* 54(3): 533– | [10.2307/1911307](https://doi.org/10.2307/1911307) | 일치 |
| Carlsson, van Damme 1993 | *Econometrica* 61(5): 989– | [10.2307/2951491](https://doi.org/10.2307/2951491) | 일치 |
| Spence 1973 | *QJE* 87(3): 355– | [10.2307/1882010](https://doi.org/10.2307/1882010) | 일치 |
| Cho, Kreps 1987 | *QJE* 102(2): 179– | [10.2307/1885060](https://doi.org/10.2307/1885060) | 일치 |
| Kreps, Wilson 1982 (순차 균형) | *Econometrica* 50(4): 863– | [10.2307/1912767](https://doi.org/10.2307/1912767) | 일치 |
| Harsanyi 1973 | *IJGT* 2(1): 1–23 | [10.1007/bf01737554](https://doi.org/10.1007/bf01737554) | 일치 |
| Aghion, Bloom, Blundell, Griffith, Howitt 2005 | *QJE* 120(2): 701–728 | [10.1162/0033553053970214](https://doi.org/10.1162/0033553053970214) | 일치 |
| Blundell, Griffith, Van Reenen 1999 | *REStud* 66(3): 529–554 | [10.1111/1467-937x.00097](https://doi.org/10.1111/1467-937x.00097) | 일치 |
| Davidson, Deneckere 1986 | *RAND J. Econ.* 17(3): 404– | [10.2307/2555720](https://doi.org/10.2307/2555720) | 일치 |
| Dasgupta, Maskin 1986 | *REStud* 53(1): 1– | [10.2307/2297588](https://doi.org/10.2307/2297588) | 일치 |
| Bulow, Geanakoplos, Klemperer 1985 | *JPE* 93(3): 488–511 | [10.1086/261312](https://doi.org/10.1086/261312) | 일치 |
| Centola, Macy 2007 | *AJS* 113(3): 702–734 | [10.1086/521848](https://doi.org/10.1086/521848) | 일치 |
| Gale, Shapley 1962 | *Amer. Math. Monthly* 69(1): 9–15 | [10.1080/00029890.1962.11989827](https://doi.org/10.1080/00029890.1962.11989827) | 일치 |
| Abdulkadiroğlu, Sönmez 2003 | *AER* 93(3): 729–747 | [10.1257/000282803322157061](https://doi.org/10.1257/000282803322157061) | 일치 |
| Camerer, Ho, Chong 2004 | *QJE* 119(3): 861–898 | [10.1162/0033553041502225](https://doi.org/10.1162/0033553041502225) | 일치 |
| Kawai, Nakabayashi 2022 | *JPE* 130(5): 1364–1411 | [10.1086/718913](https://doi.org/10.1086/718913) | 일치 |
| Pearce 1984 | *Econometrica* 52(4): 1029– | [10.2307/1911197](https://doi.org/10.2307/1911197) | 일치 |
| Myerson 1979 | *Econometrica* 47(1): 61– | [10.2307/1912346](https://doi.org/10.2307/1912346) | 일치 |
| Clarke 1971 | *Public Choice* 11(1): 17–33 | [10.1007/bf01726210](https://doi.org/10.1007/bf01726210) | 일치 |
| Groves 1973 | *Econometrica* 41(4): 617– | [10.2307/1914085](https://doi.org/10.2307/1914085) | 일치 |
| Gibbard 1973 | *Econometrica* 41(4): 587– | [10.2307/1914083](https://doi.org/10.2307/1914083) | 일치 |
| Satterthwaite 1975 | *JET* 10(2): 187–217 | [10.1016/0022-0531(75)90050-2](https://doi.org/10.1016/0022-0531(75)90050-2) | 일치 |
| Diamond, Dybvig 1983 | *JPE* 91(3): 401–419 | [10.1086/261155](https://doi.org/10.1086/261155) | 일치 |
| Bergemann, Morris 2019 | *JEL* 57(1): 44–95 | [10.1257/jel.20181489](https://doi.org/10.1257/jel.20181489) | 일치 |
| Riley, Samuelson 1981 | 검색이 다른 논문을 돌려줌 | — | 미확인 |
| Nagel 1995 | 검색이 다른 논문을 돌려줌 | — | 미확인 |
| Morris, Shin 1998 | Crossref는 같은 제목에 대한 Heinemann(2000, *AER* 90(1): 316–318)의 논평만 돌려줌 | [10.1257/aer.90.1.316](https://doi.org/10.1257/aer.90.1.316) | 원 논문 미확인(논평이 원 논문의 존재를 보여 준다) |
| Van Huyck, Battalio, Beil 1990 | 검색이 같은 저자들의 2002 *GEB* 논문을 돌려줌 | — | 미확인 |
| Kagel, Levin 1986 | Crossref는 1999년 *AER* 89(1): 325–334의 답글만 돌려줌 | [10.1257/aer.89.1.325](https://doi.org/10.1257/aer.89.1.325) | 원 논문 미확인 |
| Rubinstein 1989, Erev–Roth 1998, Acemoglu et al. 2012, Elliott–Golub–Jackson 2014, Ostrovsky–Schwarz 2010, Bulow–Klemperer 1996, Gilbert–Newbery 1982, Reinganum 1983, Morris 2000 | 검색이 다른 논문, 논평, SSRN 판을 돌려줌 | — | 미확인 |
| Wilson 1971, Kuhn 1953, Arrow 1962, Schelling 1960, Nash 1950·1951, Kakutani 1941, Brown 1951, Shapley 1964 | 설계안의 인용, 이번에 대조하지 않음(책의 장 포함) | — | 미대조 |

### Inferences

#### 장별 판단 (설계안과의 비교)
- **1장 게임으로 쓴다.** 유지하고 합리화 가능성을 한 절로 더한다(MIT 14.12 두 해, Osborne 12장, MSZ 2판). 약한 지배의 순서 의존성(설계안의 깨지는 예)과 짝을 이룬다.
- **2장 내시 균형과 조정.** 유지. 상관 균형을 한 단락 더하면 "균형을 고르는 공통 신호"라는 12장의 질문이 여기서 미리 열린다.
- **3장 혼합 전략과 균형의 존재.** 유지하고 기존 4장의 "보수 불연속 때문에 순수 전략 균형이 없다"(용량 제약 베르트랑, Dasgupta–Maskin 1986)를 이 장의 깨지는 예로 흡수한다.
- **4장 가격 경쟁과 용량.** 권 16 3장과 겹친다(같은 Kreps–Scheinkman, 같은 베르트랑 역설). 장을 없애고 존재 정리의 반례 부분은 3장으로, 산업 응용(크렙스–샤인크먼, 에지워스 순환, 실험)은 권 16 3장으로 보낸다.
- **5장 공공재 게임과 공유지.** 유지하되 권 6 13장과 권 20 4장과의 나눔을 정한다. 자발적 기여의 내시 균형·중립성·공유지·오스트롬은 이 장, 효율 조건과 교정 수단은 권 6 13장, 처벌 실험(Fehr–Gächter 2000)과 사회적 선호의 추정은 권 20 4장이 주인이다.
- **6장 순서가 있는 게임.** 유지하고 끝에 평판(Kreps–Wilson 1982, Milgrom–Roberts 1982)으로 체인스토어 역설을 푸는 절을 더한다. 6장의 진입 게임이 1부 그림 4.2의 "실행되지 않을 위협"이므로 평판은 그 위협이 언제 믿을 만해지는지를 답한다.
- **7장 혁신 경쟁.** 권 16 7장과 결과·증거가 같다. 권 16으로 넘기고, 이 책에서는 6장의 연습 하나(길버트–뉴버리의 특허 경매를 역진 귀납으로 푼다)로 남긴다. 양손잡이 결과의 주인은 권 16이 된다.
- **8장 흥정.** 유지. 불완비 정보 흥정은 새 메커니즘 설계 장의 Myerson–Satterthwaite로 넘긴다. 최후통첩 실험은 권 20 4장이 주인이고 이 장은 한 단락만 둔다.
- **9장 반복 게임과 담합.** "반복 게임과 협력"으로 이름을 바꾸고 단일 이탈 원리, 민간 정리, 불완전 감시(Green–Porter)의 이론, 실험(Dal Bó 2005, Dal Bó–Fréchette 2018)을 맡는다. 카르텔 실증과 자진신고 감면, 한국 설탕·전분당 담합은 권 16 8장이 주인이다.
- **10장 숨은 가치와 경매.** "베이즈 게임과 경매"로 좁힌다. 하사니 유형, 베이즈 내시 균형, 1가격 균형의 유도, 공통 가치와 승자의 저주(Kagel–Levin 1986 실험), 정화. 수입 동등성의 증명과 최적 경매는 새 메커니즘 장으로, 나라장터·주파수·검색 광고의 실무는 권 16 9장으로 보낸다. 다만 2018년 5G 경매(수량 단계와 위치 단계의 2단계 설계)와 2024년 28GHz 낙찰 뒤 취소는 "규칙이 결과를 정한다"는 이 책의 문장을 한국 수치로 보여 주므로, 이론 장의 도입 사례로 쓰고 분석은 권 16에 맡긴다.
- **11장 신호.** 유지. 끝에 "말로 전할 수 있는가"로 이어지는 다리를 놓는다.
- **12장 인출 사태와 균형 선택.** 유지하고 공통 지식(Aumann 1976, 전자우편 게임)을 근거와 반증에 더한다. 글로벌 게임의 유일성이 "거의 공통 지식"에서 나온다는 것을 같은 장에서 보이면 MIT 14.12(2025)의 마지막 두 강의(값싼 말, 공통 지식)와 짝이 맞는다.
- **13장 추론 수준.** 유지. 수준 k가 경매의 과다 입찰을 설명하는 응용(Crawford–Iriberri 2007)을 더한다. 권 20 9장과 겹치므로 이론(수준 k, 인지 위계, QRE, 수준 0의 가정)의 주인은 이 장이다.
- **14장 학습과 진화.** 유지하고 후회 학습과 상관 균형(Hart–Mas-Colell 2000)을 더한다. "학습이 어디로 가는가"의 답이 내시가 아니라 상관 균형일 수 있다는 것은 이 장의 "존재는 도달을 말하지 않는다"를 보강한다.
- **15장 연결망 위의 게임.** 유지. 문턱 확산과 2부 그림 2.6의 고리는 이 장이 주인이고 권 20 11장은 동료 효과의 식별로 좁힌다.

#### 빠진 주제
- **짝짓기와 시장 설계.** Stanford Econ 136, Osborne 8.7절, MSZ 2판, 2012년 노벨상. 지연 수락(DA)의 안정성·제안 측 최적성·제안 측 전략 증명성, 양쪽 전략 증명 불가능성(Roth 1982), 보스턴 메커니즘의 조작 유인(Pathak–Sönmez 2008), TTC와 핵(Shapley–Scarf 1974), 신장 교환. 한국 사례가 풍부하다(서울 고교선택제의 단계별 추첨, 대입의 지원 횟수 제한, Avery–Lee–Roth의 1994년 개편). 가격이 없는 배분이므로 권 6의 가격 수용(A3)과 짝을 이루는 장이다.
- **메커니즘 설계.** MIT 14.04(계약과 메커니즘 설계), MIT 14.12(수입 동등성), Tadelis. 계시 원리, 유인 양립과 개별 합리성, VCG, 마이어슨 최적 경매와 유보 가격, Bulow–Klemperer(입찰자 하나 더하기가 최적 유보 가격보다 낫다), Myerson–Satterthwaite의 불가능성. 작업 3(증명과 증명이 성립하지 않는 경우)에 맞는 정리가 모여 있다.
- **값싼 말과 베이즈 설득.** MIT 14.12(2025) 24강, Tadelis의 정보 전달. Crawford–Sobel의 구간 균형, Kamenica–Gentzkow의 오목 껍질. 한국 사례 후보: 고교 내신 등급제 개편(성적표가 얼마나 거친가를 정하는 정보 설계), 신용평가, 금융당국의 스트레스 테스트 공개(서지는 Gaps).
- **합리화 가능성과 공통 지식.** 장이 아니라 1장과 12장의 절.
- **협조 게임(핵, 섀플리 값).** Osborne 8장, Stanford Econ 160(2013). 짝짓기 장에서 "안정 짝짓기는 핵"이라는 한 단락으로 다루고, 섀플리 값은 연습(공동 시설 비용 분담)으로 둔다.

#### 고칠 장 (제안, 15장 → 16장)
| 새 번호 | 장 | 출처 | 작업 |
|---|---|---|---|
| 1 | 게임으로 쓴다(+합리화 가능성) | 기존 1 | 2 |
| 2 | 내시 균형과 조정(+상관 균형) | 기존 2 | 2 |
| 3 | 혼합 전략과 균형의 존재(+보수 불연속의 반례) | 기존 3 + 기존 4의 반례 | 2 |
| 4 | 공공재 게임과 공유지 | 기존 5 | 2 |
| 5 | 순서가 있는 게임(+평판) | 기존 6 | 2 |
| 6 | 흥정 | 기존 8 | 2 |
| 7 | 반복 게임과 협력 | 기존 9 | 2 |
| 8 | 베이즈 게임과 경매 | 기존 10 | 2 |
| 9 | 신호 | 기존 11 | 2 |
| 10 | 값싼 말과 베이즈 설득 | 새 장 | 2 |
| 11 | 짝짓기: 가격 없이 나누기 | 새 장 | 2 (DA의 안정성 증명은 한 쪽 유도) |
| 12 | 메커니즘 설계와 불가능성 | 새 장 (기존 10의 수입 동등성 증명, 기존 8의 불완비 정보 흥정) | 3 |
| 13 | 인출 사태와 균형 선택(+공통 지식) | 기존 12 | 3 |
| 14 | 추론 수준 | 기존 13 | 3 |
| 15 | 학습과 진화(+후회 학습) | 기존 14 | 3 |
| 16 | 연결망 위의 게임 | 기존 15 | 3 |
- 빠지는 장: 기존 4(가격 경쟁과 용량 → 3장과 권 16 3장), 기존 7(혁신 경쟁 → 권 16 7장). 이 책의 양손잡이 결과(시장지배력과 혁신)는 권 16으로 옮겨지므로, 이 책에는 양손잡이 단락의 본보기가 새로 필요하다. 후보는 10장(정보 공개는 수신자를 돕는가: 정보가 결정을 개선하는 경로와 송신자가 정보 구조를 자기 쪽으로 기울이는 경로, 정하는 조건은 이해의 어긋남)이다.
- 가정 축의 이동: A4(완전 정보)는 8장에서 풀리고, 9~10장이 정보의 전달을, 11장이 가격 없는 배분을, 12장이 정보 아래의 설계를 맡는다. A3은 1장, A1·A6은 14장, A7은 15장, A2는 16장.

### Gaps
- 2012년(Roth, Shapley)·2020년(Milgrom, Wilson) 노벨 경제학상 과학적 배경 문서는 nobelprize.org가 403을 돌려주어 열지 못했다.
- 한국 신장 교환 이식(장기기증 교환 프로그램)의 제도와 건수, 전공의 모집이 중앙 배정이 아닌 점의 근거, 대입 수시 지원 횟수 제한의 도입 연도, 고교 내신 5등급제 개편의 시행 연도와 내용, Eom의 한국 지원 상한 연구의 서지는 검색 한도 소진으로 확인하지 못했다.
- 2011년 주파수 경매 낙찰가 합계(검색 요약 1조 6,615억 원)는 과기정통부(당시 방통위) 원자료와 대조하지 못했다. 2016년 합계는 두 기사의 기준이 다르다. 2024년 28GHz 경매의 최저경쟁가격과 라운드 수, 선정 취소의 최종 처분과 소송 여부도 확인하지 못했다.
- Harvard Ec 1052, Stanford Econ 160/180의 현재 계획서, Princeton ECO 418, Berkeley Econ 104의 최근 계획서는 공개본을 찾지 못했다.
- Dal Bó–Fréchette(2018)의 정량 결론(협력률과 위험 우월 기준의 관계 수치)은 원문을 열지 못해 정성적으로만 적었다.

## 3. 권 20 행동경제학: 장마다 무엇이 들어가야 하는가

### Takeaway
설계안 12장은 LSE EC310과 MIT 14.13의 주제(현재 편향, 기준점, 사회적 선호, 주의, 믿음, 기본값, 후생)를 거의 다 덮고, 장마다 버리는 공리와 반증 조건을 둔 점이 강점이다. 2026년 교재로 모자란 것은 셋이다. (1) 작업 7(심사와 답변)의 책인데 증거의 강도를 심사하는 장이 없다. `docs/next-series.md` 4.2절이 빌리라고 적은 DellaVigna–Linos(2022), Maier et al.(2022), DellaVigna–Pope–Vivalt(2019)가 장 본문에 아직 없다. (2) LSE EC310의 투영 편향, 행복과 적응, 감춰진 속성(shrouding)과 MIT 14.13의 동기화된 믿음·정보 회피가 빠져 있다. (3) 9장(추론의 깊이)과 11장(남이 하는 것을 따른다)이 권 7의 13장, 15장과 같은 모형·같은 증거를 쓴다. 9장을 동기화된 믿음으로 바꾸고 증거 심사 장을 더하면 12장 → 13장이 된다.

### Cited Findings

#### 강의·교재와의 대조
- LSE EC310(2026/27)의 열 주제: 기준점과 손실 회피, 사회적 선호, 쌍곡 할인, 순진함과 자기 통제, 투영 편향, 행복과 적응, 휴리스틱과 편향, 부주의와 감춤(shrouding), 넛지와 틀 짓기, 행동 후생 분석. 읽을거리에 Gabaix and Laibson(감춰진 속성)과 Camerer et al.(택시 기사)이 있다 — [LSE EC310](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC310.htm).
- MIT 14.13(2020)은 믿음, 정체성, 빈곤, 행복과 정신 건강을 주제로 둔다 — [MIT OCW 14.13 syllabus](https://ocw.mit.edu/courses/14-13-psychology-and-economics-spring-2020/pages/syllabus/).
- Harvard Ec 1030은 중독, 자산 가격, 경매 입찰, 노동 공급, 설득을 든다 — [Harvard Canvas Ec 1030](https://canvas.harvard.edu/courses/2048/assignments/syllabus).
- Angner 3판은 3장에 매몰비용, 메뉴 의존과 미끼 효과(Huber, Payne and Puto 1982), 보유 효과, 닻 내림을, 12장에 행동 정책을 둔다 — [Angner 3판 읽을거리](https://res.cloudinary.com/bloomsbury-online-resources/image/upload/v1633622574/RGP/A/Angner-3e/Be_3ndEd_Readings.pdf).
- `docs/next-series.md` 4.2절(권 20 행)은 결과를 보기 전에 효과 크기를 예측하게 하고(DellaVigna, Pope and Vivalt 2019) 학술 넛지 실험을 DellaVigna–Linos(2022)와 Maier et al.(2022)의 출판 편의 보정 결과와 대조하라고 적는다. `docs/books/20-behavioral.md`의 장 본문에는 세 논문이 없다(전문 검색).
- 권 7과의 겹침: 권 20 9장은 권 7 13장과 같은 미인 대회, 같은 수준 k 값(33, 22, 15), 같은 Nagel(1995), Stahl–Wilson(1995), Camerer–Ho–Chong(2004)을 쓰고, 권 20 11장은 권 7 15장과 같은 Granovetter(1978) 문턱 모형과 2부 그림 2.6의 고리를 쓴다. 권 20 4장의 Fehr–Gächter(2000)와 최후통첩 실험은 권 7 5장, 8장에도 증거로 나온다(`docs/books/07-games.md`, `docs/books/20-behavioral.md`).

#### 1장. 선택은 일관된가
- Choi, Kariv, Müller and Silverman(2014), *AER* 104(6): 1518–1550 — [doi:10.1257/aer.104.6.1518](https://doi.org/10.1257/aer.104.6.1518).
- Dean and Martin(2016), "Measuring Rationality with the Minimum Cost of Revealed Preference Violations", *REStat* 98(3): 524–534 — [doi:10.1162/rest_a_00542](https://doi.org/10.1162/rest_a_00542). Afriat 지수 말고도 위반을 없애는 최소 비용으로 재는 지표가 있다.
- 심적 회계는 대체 가능성(돈은 어디서 왔든 같다)이라는 일관성 공리의 위반이다: Thaler(1980), *JEBO* 1(1): 39–60 — [doi:10.1016/0167-2681(80)90051-7](https://doi.org/10.1016/0167-2681(80)90051-7); Thaler(1999), "Mental Accounting Matters", *JBDM* 12(3): 183–206 — [doi:10.1002/(sici)1099-0771(199909)12:3<183::aid-bdm318>3.0.co;2-f](https://doi.org/10.1002/(sici)1099-0771(199909)12:3%3C183::aid-bdm318%3E3.0.co;2-f). 현장 증거: Hastings and Shapiro(2013), "Fungibility and Consumer Choice: Evidence from Commodity Price Shocks", *QJE* 128(4): 1449–1498 — [doi:10.1093/qje/qjt018](https://doi.org/10.1093/qje/qjt018). 휘발유 값이 오르면 가계가 소득 효과로 예측되는 것보다 훨씬 크게 저급 휘발유로 옮겨 갔다.
- 권 6 1장이 아프리아트 정리의 진술과 증명 연습을 이미 가진다(`docs/books/06-micro.md` 1장).

#### 2장. 현재 편향
- Laibson(1997), *QJE* 112(2): 443–478 — [doi:10.1162/003355397555253](https://doi.org/10.1162/003355397555253). O'Donoghue and Rabin(1999), *AER* 89(1): 103–124 — [doi:10.1257/aer.89.1.103](https://doi.org/10.1257/aer.89.1.103). Ashraf, Karlan and Yin(2006), *QJE* 121(2): 635–672 — [doi:10.1162/qjec.2006.121.2.635](https://doi.org/10.1162/qjec.2006.121.2.635). Augenblick, Niederle and Sprenger(2015), *QJE* 130(3): 1067–1115 — [doi:10.1093/qje/qjv020](https://doi.org/10.1093/qje/qjv020). Andreoni and Sprenger(2012), *AER* 102(7): 3333–3356 — [doi:10.1257/aer.102.7.3333](https://doi.org/10.1257/aer.102.7.3333).
- 순진함의 현장 증거: DellaVigna and Malmendier(2006), "Paying Not to Go to the Gym", *AER* 96(3): 694–719 — [doi:10.1257/aer.96.3.694](https://doi.org/10.1257/aer.96.3.694). 월정액을 고른 회원의 실제 방문 빈도로는 회당 요금이 더 쌌다.
- 약정 수요의 다른 설명: Gul and Pesendorfer(2001), "Temptation and Self-Control", *Econometrica* 69(6): 1403–1435 — [doi:10.1111/1468-0262.00252](https://doi.org/10.1111/1468-0262.00252). 유혹 비용이 있으면 시간 일관적인 사람도 선택지를 줄이는 데 값을 치른다. 따라서 설계안 2장의 반증 조건("β = 1이면 아무도 선택지를 줄이는 데 돈을 내지 않는다")은 지수 할인과 유혹 선호를 가르지 못한다.
- 정리 논문: Ericson and Laibson(2019), "Intertemporal Choice", *Handbook of Behavioral Economics: Applications and Foundations 1*(Elsevier, 2019년 권), pp. 1–67 — [doi:10.1016/bs.hesbe.2018.12.001](https://doi.org/10.1016/bs.hesbe.2018.12.001). 볼록 시간 예산 추정의 메타 분석: Imai, Rutter and Camerer(2021), "Meta-Analysis of Present-Bias Estimation using Convex Time Budgets", *Economic Journal* 131(636): 1788–1814 — [doi:10.1093/ej/ueaa115](https://doi.org/10.1093/ej/ueaa115).
- 투영 편향(LSE EC310 주제): Loewenstein, O'Donoghue and Rabin(2003), Conlin, O'Donoghue and Vogelsang(2007), Busse, Pope, Pope and Silva-Risso(2015) (아래 인용 검증표).

#### 3장. 기준점과 손실 회피
- Kahneman and Tversky(1979), *Econometrica* 47(2): 263–291 — [doi:10.2307/1914185](https://doi.org/10.2307/1914185). Tversky and Kahneman(1992), *JRU* 5(4): 297–323 — [doi:10.1007/bf00122574](https://doi.org/10.1007/bf00122574). Kőszegi and Rabin(2006), *QJE* 121(4): 1133–1165 — [doi:10.1093/qje/121.4.1133](https://doi.org/10.1093/qje/121.4.1133).
- Genesove and Mayer(2001), *QJE* 116(4): 1233–1260 — [doi:10.1162/003355301753265561](https://doi.org/10.1162/003355301753265561). Allen, Dechow, Pope and Wu(2017), *Management Science* 63(6): 1657–1672 — [doi:10.1287/mnsc.2015.2417](https://doi.org/10.1287/mnsc.2015.2417). **Rees-Jones, "Quantifying Loss-Averse Tax Manipulation", *REStud* 85(2): 1251–1278(2018년 호, 온라인 2017)** — [doi:10.1093/restud/rdx038](https://doi.org/10.1093/restud/rdx038).
- 손실 회피 계수의 메타 분석: Brown, Imai, Vieider and Camerer(2024), "Meta-analysis of Empirical Estimates of Loss Aversion", *JEL* 62(2): 485–516 — [doi:10.1257/jel.20221698](https://doi.org/10.1257/jel.20221698). 게재본의 평균 추정은 1.955, 95% 구간 [1.820, 2.102]이고, 2021년 WP는 150편 논문의 607개 추정치를 모았다 — [RePEc JEL 62(2)](https://econpapers.repec.org/RePEc:aea:jeclit:v:62:y:2024:i:2:p:485-516); [LMU WP](https://epub.ub.uni-muenchen.de/75121/1/275.pdf). 설계안의 "약 2(Tversky and Kahneman 1992)"를 이 메타 분석으로 바꿀 수 있다.
- 보유 효과와 그 절차 의존성: Kahneman, Knetsch and Thaler(1990), *JPE* 98(6): 1325–1348 — [doi:10.1086/261737](https://doi.org/10.1086/261737); Plott and Zeiler(2005), *AER* 95(3): 530–545 — [doi:10.1257/0002828054201387](https://doi.org/10.1257/0002828054201387). 설계안 연습(머그컵)이 KKT 설계를 쓰므로 Plott–Zeiler의 절차(익명, 연습 라운드, 유도 방법 설명)를 처치로 더하면 반증 연습이 된다.
- 경쟁적 고수의 손실 회피: Pope and Schweitzer(2011), *AER* 101(1): 129–157 — [doi:10.1257/aer.101.1.129](https://doi.org/10.1257/aer.101.1.129). 기대 기반 기준점의 실험: Abeler, Falk, Goette and Huffman(2011) (아래 인용 검증표). 택시 기사 논쟁: Farber(2015), *QJE* 130(4): 1975–2026 — [doi:10.1093/qje/qjv026](https://doi.org/10.1093/qje/qjv026)(LSE EC310 읽을거리인 Camerer et al. 1997의 일일 목표 소득 해석에 대한 반론).
- 한국 연말정산: 2015년 7월 1일 이후 지급분부터 근로자는 매달 원천징수액을 간이세액표의 80%, 100%, 120% 가운데 고를 수 있고, 고르지 않으면 100%가 적용되며, 고른 비율은 그 과세기간 동안 유지된다. 기획재정부는 연말정산의 환급·추가 납부 규모를 줄이는 것을 목적으로 들었다(2015-06-04 보도) — [국세청 근로자 신고 안내(2024)](https://jincci.korcham.net/file/dext5uploaddata/2025/[국세청] 2024년 근로자를 위한 신고 안내(리플릿).pdf); [정책브리핑](https://www.korea.kr/news/policyNewsView.do?newsId=148796098). 기준점(환급 0)의 위치를 납세자가 스스로 옮길 수 있는 제도라서, Rees-Jones(2018)의 "추가 납부 0 근처 몰림" 설계를 한국에 옮길 때 비율 선택 자체가 결과 변수가 된다.

#### 4장. 공정성과 호혜
- Fehr and Schmidt(1999), *QJE* 114(3): 817–868 — [doi:10.1162/003355399556151](https://doi.org/10.1162/003355399556151). Charness and Rabin(2002), *QJE* 117(3): 817–869 — [doi:10.1162/003355302760193904](https://doi.org/10.1162/003355302760193904). Fehr and Gächter(2000) — [doi:10.1257/aer.90.4.980](https://doi.org/10.1257/aer.90.4.980).
- 현장의 사회적 압력: DellaVigna, List and Malmendier(2012), "Testing for Altruism and Social Pressure in Charitable Giving", *QJE* 127(1): 1–56 — [doi:10.1093/qje/qjr050](https://doi.org/10.1093/qje/qjr050). 방문 모금 전에 안내문을 돌려 피할 기회를 준 설계로 이타심과 거절의 사회적 비용을 분리했다. 따뜻한 빛: Andreoni(1990) — [doi:10.2307/2234133](https://doi.org/10.2307/2234133). 노동시장의 선물 교환: Gneezy and List(2006) (아래 인용 검증표).
- Gneezy and Rustichini(2000), "A Fine Is a Price", *J. Legal Stud.* 29(1): 1–17 — [doi:10.1086/468061](https://doi.org/10.1086/468061). 벌금이 사회 규범을 가격으로 바꾼 사례로 호혜와 동기 구축(crowding out)의 고전이다.

#### 5장. 보이는 가격만 산다
- Chetty, Looney and Kroft(2009), "Salience and Taxation: Theory and Evidence", *AER* 99(4): 1145–1177 — [doi:10.1257/aer.99.4.1145](https://doi.org/10.1257/aer.99.4.1145).
- Gabaix(2019), "Behavioral Inattention", *Handbook of Behavioral Economics: Applications and Foundations 1*, pp. 261–343 — [doi:10.1016/bs.hesbe.2018.11.001](https://doi.org/10.1016/bs.hesbe.2018.11.001).
- 현저성 이론: Bordalo, Gennaioli and Shleifer(2012), "Salience Theory of Choice Under Risk", *QJE* 127(3): 1243–1285 — [doi:10.1093/qje/qjs018](https://doi.org/10.1093/qje/qjs018); (2013), "Salience and Consumer Choice", *JPE* 121(5): 803–843 — [doi:10.1086/673885](https://doi.org/10.1086/673885).
- 감춰진 속성의 시장 균형(LSE EC310 읽을거리): Gabaix and Laibson(2006), *QJE* 121(2) (아래 인용 검증표). 순진한 소비자가 있으면 경쟁 기업도 부가 요금을 감추는 균형이 있고, 한 기업이 공개해도 이득이 없다.
- 메디케어 약제 보험 선택의 비교 마찰: Kling, Mullainathan, Shafir, Vermeulen and Wrobel(2012), *QJE* 127(1): 199–235 — [doi:10.1093/qje/qjr055](https://doi.org/10.1093/qje/qjr055). 개인화된 비용 비교 정보를 무작위로 보낸 집단에서 더 싼 보험으로 옮긴 비율이 높았다.

#### 6장. 믿음은 베이즈 규칙을 따르는가
- Benjamin(2019), "Errors in Probabilistic Reasoning and Judgment Biases", *Handbook of Behavioral Economics: Applications and Foundations 1*, pp. 69–186 — [doi:10.1016/bs.hesbe.2018.11.002](https://doi.org/10.1016/bs.hesbe.2018.11.002). 기저율 무시, 보수적 갱신, 작은 수의 법칙을 실험 증거와 함께 정리한 표준 문헌이다.
- Tversky and Kahneman(1974), Kahneman and Tversky(1973), Gigerenzer and Hoffrage(1995), Enke(2020), Bordalo, Gennaioli and Shleifer(2018, 진단적 기대): 아래 인용 검증표.
- 한국 기대 자료: 한국은행 소비자동향조사의 기대인플레이션율과 주택가격전망 CSI가 ECOS에 월별로 있다 — [ECOS](https://ecos.bok.or.kr/). 실현값과 비교하면 외삽(extrapolation)과 진단적 기대의 예측을 시험할 수 있다.

#### 7장. 과신과 거래
- Grinblatt and Keloharju(2009), "Sensation Seeking, Overconfidence, and Trading Activity", *J. Finance* 64(2): 549–578 — [doi:10.1111/j.1540-6261.2009.01443.x](https://doi.org/10.1111/j.1540-6261.2009.01443.x).
- Odean(1998), Barber and Odean(2000, 2001), Milgrom and Stokey(1982): 아래 인용 검증표.

#### 8장. 기본값을 정한다
- Madrian and Shea(2001), *QJE* 116(4): 1149–1187 — [doi:10.1162/003355301753265543](https://doi.org/10.1162/003355301753265543). Carroll, Choi, Laibson, Madrian and Metrick(2009), *QJE* 124(4): 1639–1674 — [doi:10.1162/qjec.2009.124.4.1639](https://doi.org/10.1162/qjec.2009.124.4.1639). Chetty, Friedman, Leth-Petersen, Nielsen and Olsen(2014), *QJE* 129(3): 1141–1219 — [doi:10.1093/qje/qju013](https://doi.org/10.1093/qje/qju013).
- 기본값의 후생: **Bernheim, Fradkin and Popov(2015), "The Welfare Economics of Default Options in 401(k) Plans", *AER* 105(9): 2798–2837** — [doi:10.1257/aer.20130907](https://doi.org/10.1257/aer.20130907). 스웨덴 연금의 기본 펀드: Cronqvist and Thaler(2004), *AER P&P* 94(2): 424–428 — [doi:10.1257/0002828041301632](https://doi.org/10.1257/0002828041301632).
- 넛지 효과의 크기: DellaVigna and Linos(2022), "RCTs to Scale: Comprehensive Evidence From Two Nudge Units", *Econometrica* 90(1): 81–116 — [doi:10.3982/ecta18709](https://doi.org/10.3982/ecta18709). 미국 두 넛지 조직의 RCT 126건(2,300만 명)에서 평균 효과는 1.4%p(통제군 대비 8.0%)였고, 학술지에 실린 넛지는 8.7%p(33.4%)였으며, 차이의 약 70%를 낮은 검정력과 겹친 선택적 출판이 설명한다 — [Econometric Society 초록](https://www.econometricsociety.org/publications/econometrica/2022/01/01/rcts-scale-comprehensive-evidence-two-nudge-units).
- 메타 분석과 그 반론: Mertens, Herberz, Hahnel and Brosch(2022), *PNAS* 119(1): e2107346118 — [doi:10.1073/pnas.2107346118](https://doi.org/10.1073/pnas.2107346118); Maier, Bartoš, Stanley, Shanks, Harris and Wagenmakers(2022), "No Evidence for Nudging after Adjusting for Publication Bias", *PNAS* 119(31): e2200300119 — [doi:10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119); Hummel and Maedche(2019), *J. Behav. Exp. Econ.* 80: 47–58 — [doi:10.1016/j.socec.2019.03.005](https://doi.org/10.1016/j.socec.2019.03.005).
- **한국 퇴직연금 디폴트옵션.** 2023년 7월 전면 시행. 고용노동부·금융감독원 집계(2025년 말): 41개 기관 319개 승인 상품의 연간 수익률 평균 3.7%(전년 4.1%), 운용 적립금 53조 3,000억 원(2023년 말 12조 6,000억, 2024년 말 40조 1,000억), 가입자 약 734만 명. 적립금의 85.4%와 가입자의 79.4%가 안정형(원리금보장형 중심)에 있고, 유형별 연간 수익률은 안정형 2.63%(같은 해 소비자물가 상승률 2.1%), 안정투자형 7.47%, 중립투자형 10.81%, 적극투자형 14.93%였다 — [뉴시스 2026-02-27](https://www.newsis.com/view/NISX20260227_0003529780). 2026년 3월 고용노동부는 수익률이 미흡한 디폴트옵션 상품의 가입 중지·퇴출을 추진한다고 보고했다 — [헤럴드경제 2026-03-17](https://www.heraldk.com/article/2026031719122534959); [뉴시스 2026-03-18](https://www.newsis.com/view/NISX20260318_0003553850).
- **한국 원천징수 비율 선택(2015년 7월~).** 기본값 100%, 선택지 80%·120% — [정책브리핑 2015-06-04](https://www.korea.kr/news/policyNewsView.do?newsId=148796098); [국세청 리플릿](https://jincci.korcham.net/file/dext5uploaddata/2025/[국세청] 2024년 근로자를 위한 신고 안내(리플릿).pdf). 연간 세액은 같고 현금 흐름의 시점만 바뀌므로, 기본값에 머무는 비율과 120%를 고르는 비율은 3장의 기준점(환급)과 2장의 현재 편향을 함께 시험하는 자료가 된다.

#### 9장. 추론의 깊이가 다른 사람들
- Crawford, Costa-Gomes and Iriberri(2013) — [doi:10.1257/jel.51.1.5](https://doi.org/10.1257/jel.51.1.5). 이 장의 모형과 증거는 권 7 13장과 같다(위 "강의·교재와의 대조").
- 대체 후보(동기화된 믿음과 정보 회피): Bénabou and Tirole(2016), "Mindful Economics: The Production, Consumption, and Value of Beliefs", *JEP* 30(3): 141–164 — [doi:10.1257/jep.30.3.141](https://doi.org/10.1257/jep.30.3.141); Zimmermann(2020), "The Dynamics of Motivated Beliefs", *AER* 110(2): 337–363 — [doi:10.1257/aer.20180728](https://doi.org/10.1257/aer.20180728); Golman, Hagmann and Loewenstein(2017), "Information Avoidance", *JEL* 55(1): 96–135 — [doi:10.1257/jel.20151245](https://doi.org/10.1257/jel.20151245). Eil and Rao(2011), Möbius, Niederle, Niehaus and Rosenblat(2022), Oster, Shoulson and Dorsey(2013): 아래 인용 검증표.

#### 10장. 편향은 시장에서 상쇄되는가
- Fehr and Tyran(2001), "Does Money Illusion Matter?", *AER* 91(5): 1239–1262 — [doi:10.1257/aer.91.5.1239](https://doi.org/10.1257/aer.91.5.1239). Gode and Sunder(1993) — [doi:10.1086/261868](https://doi.org/10.1086/261868).
- Haltiwanger and Waldman(1985), Fehr and Tyran(2008), Becker(1962): 아래 인용 검증표(Haltiwanger–Waldman의 Crossref 첫 검색은 같은 저자들의 1989년 *Economic Inquiry* 논문을 돌려주었다).
- 기업이 편향을 이용하는 경로: DellaVigna and Malmendier(2004), "Contract Design and Self-Control", *QJE* 119(2), Gabaix and Laibson(2006) (아래 인용 검증표). "시장이 편향을 키운다"의 둘째 경로(전략적 보완이 아니라 계약 설계)다.

#### 11장. 남이 하는 것을 따른다
- Duflo and Saez(2003), *QJE* 118(3): 815–842 — [doi:10.1162/00335530360698432](https://doi.org/10.1162/00335530360698432).
- 동료 정보의 역효과: Beshears, Choi, Laibson, Madrian and Milkman(2015), "The Effect of Providing Peer Information on Retirement Savings Decisions", *J. Finance* 70(3): 1161–1201 — [doi:10.1111/jofi.12258](https://doi.org/10.1111/jofi.12258). 동료의 저축 정보를 무작위로 보낸 실험이 일부 집단에서 가입을 줄였다는 결과로, "남을 따른다"의 부호가 정해져 있지 않음을 보인다.
- 정보 폭포: Banerjee(1992), Bikhchandani, Hirshleifer and Welch(1992); 식별: Manski(1993) (아래 인용 검증표).

#### 12장. 어느 선택이 그 사람의 후생인가
- Bernheim and Rangel(2009), *QJE* 124(1): 51–104 — [doi:10.1162/qjec.2009.124.1.51](https://doi.org/10.1162/qjec.2009.124.1.51). Allcott and Kessler(2019), *AEJ: Applied* 11(1): 236–276 — [doi:10.1257/app.20170328](https://doi.org/10.1257/app.20170328). Thaler and Benartzi(2004), *JPE* 112(S1): S164–S187 — [doi:10.1086/380085](https://doi.org/10.1086/380085).
- 넛지가 후생을 낮추는 경우: Handel(2013), *AER* 103(7): 2643–2682 — [doi:10.1257/aer.103.7.2643](https://doi.org/10.1257/aer.103.7.2643)(관성을 줄이면 역선택이 커진다); Bhargava, Loewenstein and Sydnor(2017), "Choose to Lose", *QJE* 132(3): 1319–1372 — [doi:10.1093/qje/qjx011](https://doi.org/10.1093/qje/qjx011)(지배되는 건강보험 선택지를 고르는 직원이 많았다).
- 행동 공공경제학의 후생 공식: Allcott, Lockwood and Taubinsky(2019), "Regressive Sin Taxes, with an Application to the Optimal Soda Tax", *QJE* 134(3): 1557–1626 — [doi:10.1093/qje/qjz017](https://doi.org/10.1093/qje/qjz017); Mullainathan, Schwartzstein and Congdon(2012), *Annual Review of Economics* 4: 511–540 — [doi:10.1146/annurev-economics-111809-125033](https://doi.org/10.1146/annurev-economics-111809-125033); Chetty(2015), "Behavioral Economics and Public Policy: A Pragmatic Perspective", *AER P&P* 105(5): 1–33 — [doi:10.1257/aer.p20151108](https://doi.org/10.1257/aer.p20151108); Bernheim and Taubinsky(2018), "Behavioral Public Economics", *Handbook of Behavioral Economics* vol. 1 (Crossref에서는 NBER WP 24828로 확인 — [doi:10.3386/w24828](https://doi.org/10.3386/w24828); 핸드북 쪽수 미확인).
- 경험 효용과 행복(LSE EC310, MIT 14.13): Kahneman, Wakker and Sarin(1997), Benjamin, Heffetz, Kimball and Rees-Jones(2012) (아래 인용 검증표).

#### 빠진 장의 재료: 행동 증거는 얼마나 단단한가
- Camerer et al.(2016), "Evaluating Replicability of Laboratory Experiments in Economics", *Science* 351(6280): 1433–1436 — [doi:10.1126/science.aaf0918](https://doi.org/10.1126/science.aaf0918). *AER*와 *QJE*의 2011–2014년 실험실 논문 18편을 재현해 11편(61%)이 같은 방향으로 유의했고, 재현 효과 크기는 평균 원 효과의 66%였다 — [Caltech authors](https://authors.library.caltech.edu/records/gr9cr-qjb08); [Retraction Watch 2016-03-03](https://retractionwatch.com/2016/03/03/more-than-half-of-top-tier-economics-papers-are-replicable-study-finds/).
- Camerer et al.(2018), "Evaluating the Replicability of Social Science Experiments in *Nature* and *Science* between 2010 and 2015", *Nature Human Behaviour* 2(9): 637–644 — [doi:10.1038/s41562-018-0399-z](https://doi.org/10.1038/s41562-018-0399-z). Open Science Collaboration(2015), "Estimating the Reproducibility of Psychological Science", *Science* 349(6251): aac4716 — [doi:10.1126/science.aac4716](https://doi.org/10.1126/science.aac4716).
- 경제학 전체의 p값 분포에서 유의 수준 바로 아래가 부풀어 있음: Brodeur, Lé, Sangnier and Zylberberg(2016), "Star Wars: The Empirics Strike Back", *AEJ: Applied* 8(1): 1–32 — [doi:10.1257/app.20150044](https://doi.org/10.1257/app.20150044). 전문가 예측과 실험 결과의 비교: DellaVigna and Pope(2018), "What Motivates Effort? Evidence and Expert Forecasts", *REStud* 85(2): 1029–1069 — [doi:10.1093/restud/rdx033](https://doi.org/10.1093/restud/rdx033).
- 출판 편의의 식별과 보정: Andrews and Kasy(2019), *AER* 109(8): 2766–2794 — [doi:10.1257/aer.20180310](https://doi.org/10.1257/aer.20180310). 예측으로 과학을 검사한다: DellaVigna, Pope and Vivalt(2019), "Predict Science to Improve Science", *Science* 366(6464): 428–429 — [doi:10.1126/science.aaz1704](https://doi.org/10.1126/science.aaz1704).
- 철회와 재현 실패의 대표 사례: Shu, Mazar, Gino, Ariely and Bazerman(2012), "Signing at the Beginning Makes Ethics Salient and Decreases Dishonest Self-Reports", *PNAS* 109(38): 15197–15200은 Crossref에 "RETRACTED"로 표시되어 있다 — [doi:10.1073/pnas.1209746109](https://doi.org/10.1073/pnas.1209746109). 같은 저자들이 포함된 Kristal et al.(2020), "Signing at the Beginning versus at the End Does Not Decrease Dishonesty", *PNAS* 117(13): 7103–7107이 재현 실패를 보고했다 — [doi:10.1073/pnas.1911695117](https://doi.org/10.1073/pnas.1911695117). `docs/next-series.md`의 "피할 것"과 같은 사례다.
- 재현이 다툼이 된 다른 예: 빈곤과 인지(Mani, Mullainathan, Shafir and Zhao 2013 대 Carvalho, Meier and Wang 2016), 자아 고갈(Hagger et al. 2016의 다기관 사전등록 재현) — 아래 인용 검증표.
- 메타 분석이 결과를 지지한 예: 손실 회피(Brown et al. 2024, 평균 1.955)와 넛지 조직의 작지만 유의한 효과(DellaVigna–Linos 2022, 1.4%p).

#### 인용 검증표 (권 20, Crossref 2026-11-19)

| 논문 | Crossref 서지 | DOI | 판정 |
|---|---|---|---|
| Choi, Kariv, Müller, Silverman 2014 | *AER* 104(6): 1518–1550 | [10.1257/aer.104.6.1518](https://doi.org/10.1257/aer.104.6.1518) | 일치 |
| Dean, Martin 2016 | *REStat* 98(3): 524–534 | [10.1162/rest_a_00542](https://doi.org/10.1162/rest_a_00542) | 일치 |
| Thaler 1980 | *JEBO* 1(1): 39–60 | [10.1016/0167-2681(80)90051-7](https://doi.org/10.1016/0167-2681(80)90051-7) | 일치 |
| Thaler 1999 | *JBDM* 12(3): 183–206 | [10.1002/(sici)1099-0771(199909)12:3<183::aid-bdm318>3.0.co;2-f](https://doi.org/10.1002/(sici)1099-0771(199909)12:3%3C183::aid-bdm318%3E3.0.co;2-f) | 일치 |
| Hastings, Shapiro 2013 | *QJE* 128(4): 1449–1498 | [10.1093/qje/qjt018](https://doi.org/10.1093/qje/qjt018) | 일치(이 노트의 첫 초안이 *AER*로 잘못 적었던 것을 고쳤다) |
| Laibson 1997 | *QJE* 112(2): 443–478 | [10.1162/003355397555253](https://doi.org/10.1162/003355397555253) | 일치 |
| O'Donoghue, Rabin 1999 | *AER* 89(1): 103–124 | [10.1257/aer.89.1.103](https://doi.org/10.1257/aer.89.1.103) | 일치 |
| Ashraf, Karlan, Yin 2006 | *QJE* 121(2): 635–672 | [10.1162/qjec.2006.121.2.635](https://doi.org/10.1162/qjec.2006.121.2.635) | 일치 |
| Augenblick, Niederle, Sprenger 2015 | *QJE* 130(3): 1067–1115 | [10.1093/qje/qjv020](https://doi.org/10.1093/qje/qjv020) | 일치 |
| Andreoni, Sprenger 2012 | *AER* 102(7): 3333–3356 | [10.1257/aer.102.7.3333](https://doi.org/10.1257/aer.102.7.3333) | 일치 |
| DellaVigna, Malmendier 2006 | *AER* 96(3): 694–719 | [10.1257/aer.96.3.694](https://doi.org/10.1257/aer.96.3.694) | 일치 |
| DellaVigna, Malmendier 2004 | *QJE* 119(2): 353–402 | [10.1162/0033553041382111](https://doi.org/10.1162/0033553041382111) | 일치 |
| Gul, Pesendorfer 2001 | *Econometrica* 69(6): 1403–1435 | [10.1111/1468-0262.00252](https://doi.org/10.1111/1468-0262.00252) | 일치 |
| Ericson, Laibson 2019 | *Handbook of Behavioral Economics: Applications and Foundations 1*, pp. 1–67 | [10.1016/bs.hesbe.2018.12.001](https://doi.org/10.1016/bs.hesbe.2018.12.001) | 일치(핸드북의 2019년 권) |
| Loewenstein, O'Donoghue, Rabin 2003 | *QJE* 118(4): 1209–1248 | [10.1162/003355303322552784](https://doi.org/10.1162/003355303322552784) | 일치 |
| Conlin, O'Donoghue, Vogelsang 2007 | *AER* 97(4): 1217–1249 | [10.1257/aer.97.4.1217](https://doi.org/10.1257/aer.97.4.1217) | 일치 |
| Busse, Pope, Pope, Silva-Risso 2015 | *QJE* 130(1): 371–414 | [10.1093/qje/qju033](https://doi.org/10.1093/qje/qju033) | 일치 |
| Kahneman, Tversky 1979 | *Econometrica* 47(2): 263– | [10.2307/1914185](https://doi.org/10.2307/1914185) | 일치 |
| Tversky, Kahneman 1992 | *JRU* 5(4): 297–323 | [10.1007/bf00122574](https://doi.org/10.1007/bf00122574) | 일치 |
| Kőszegi, Rabin 2006 | *QJE* 121(4): 1133–1165 | [10.1093/qje/121.4.1133](https://doi.org/10.1093/qje/121.4.1133) | 일치 |
| Genesove, Mayer 2001 | *QJE* 116(4): 1233–1260 | [10.1162/003355301753265561](https://doi.org/10.1162/003355301753265561) | 일치 |
| Allen, Dechow, Pope, Wu 2017 | *Management Science* 63(6): 1657–1672 | [10.1287/mnsc.2015.2417](https://doi.org/10.1287/mnsc.2015.2417) | 일치 |
| Rees-Jones 2018 | *REStud* 85(2): 1251–1278 (Crossref 발행 연도 2017, 온라인) | [10.1093/restud/rdx038](https://doi.org/10.1093/restud/rdx038) | 일치 |
| Brown, Imai, Vieider, Camerer 2024 | *JEL* 62(2): 485–516 | [10.1257/jel.20221698](https://doi.org/10.1257/jel.20221698) | 일치 |
| Kahneman, Knetsch, Thaler 1990 | *JPE* 98(6): 1325–1348 | [10.1086/261737](https://doi.org/10.1086/261737) | 일치 |
| Plott, Zeiler 2005 | *AER* 95(3): 530–545 | [10.1257/0002828054201387](https://doi.org/10.1257/0002828054201387) | 일치 |
| Pope, Schweitzer 2011 | *AER* 101(1): 129–157 | [10.1257/aer.101.1.129](https://doi.org/10.1257/aer.101.1.129) | 일치 |
| Farber 2015 | *QJE* 130(4): 1975–2026 | [10.1093/qje/qjv026](https://doi.org/10.1093/qje/qjv026) | 일치 |
| Gal, Rucker 2018 | *J. Consumer Psychology* 28(3): 497–516 | [10.1002/jcpy.1047](https://doi.org/10.1002/jcpy.1047) | 일치 |
| Fehr, Schmidt 1999 | *QJE* 114(3): 817–868 | [10.1162/003355399556151](https://doi.org/10.1162/003355399556151) | 일치 |
| Charness, Rabin 2002 | *QJE* 117(3): 817–869 | [10.1162/003355302760193904](https://doi.org/10.1162/003355302760193904) | 일치 |
| DellaVigna, List, Malmendier 2012 | *QJE* 127(1): 1–56 | [10.1093/qje/qjr050](https://doi.org/10.1093/qje/qjr050) | 일치 |
| Gneezy, List 2006 | *Econometrica* 74(5): 1365–1384 | [10.1111/j.1468-0262.2006.00707.x](https://doi.org/10.1111/j.1468-0262.2006.00707.x) | 일치 |
| Gneezy, Rustichini 2000 | *J. Legal Stud.* 29(1): 1–17 | [10.1086/468061](https://doi.org/10.1086/468061) | 일치 |
| Gabaix 2019 | *Handbook of Behavioral Economics: Applications and Foundations 1*, pp. 261–343 | [10.1016/bs.hesbe.2018.11.001](https://doi.org/10.1016/bs.hesbe.2018.11.001) | 일치 |
| Bordalo, Gennaioli, Shleifer 2012 | *QJE* 127(3): 1243–1285 | [10.1093/qje/qjs018](https://doi.org/10.1093/qje/qjs018) | 일치 |
| Bordalo, Gennaioli, Shleifer 2013 | *JPE* 121(5): 803–843 | [10.1086/673885](https://doi.org/10.1086/673885) | 일치 |
| Gabaix, Laibson 2006 | *QJE* 121(2): 505–540 | [10.1162/qjec.2006.121.2.505](https://doi.org/10.1162/qjec.2006.121.2.505) | 일치 |
| Kling et al. 2012 | *QJE* 127(1): 199–235 | [10.1093/qje/qjr055](https://doi.org/10.1093/qje/qjr055) | 일치 |
| Benjamin 2019 | *Handbook of Behavioral Economics: Applications and Foundations 1*, pp. 69–186 | [10.1016/bs.hesbe.2018.11.002](https://doi.org/10.1016/bs.hesbe.2018.11.002) | 일치 |
| Bordalo, Gennaioli, Shleifer 2018 | *J. Finance* 73(1): 199–227 | [10.1111/jofi.12586](https://doi.org/10.1111/jofi.12586) | 일치 |
| Grinblatt, Keloharju 2009 | *J. Finance* 64(2): 549–578 | [10.1111/j.1540-6261.2009.01443.x](https://doi.org/10.1111/j.1540-6261.2009.01443.x) | 일치 |
| Madrian, Shea 2001 | *QJE* 116(4): 1149–1187 | [10.1162/003355301753265543](https://doi.org/10.1162/003355301753265543) | 일치 |
| Carroll, Choi, Laibson, Madrian, Metrick 2009 | *QJE* 124(4): 1639–1674 | [10.1162/qjec.2009.124.4.1639](https://doi.org/10.1162/qjec.2009.124.4.1639) | 일치 |
| Chetty, Friedman, Leth-Petersen, Nielsen, Olsen 2014 | *QJE* 129(3): 1141–1219 | [10.1093/qje/qju013](https://doi.org/10.1093/qje/qju013) | 일치 |
| Bernheim, Fradkin, Popov 2015 | *AER* 105(9): 2798–2837 | [10.1257/aer.20130907](https://doi.org/10.1257/aer.20130907) | 일치(*AEJ: Policy*가 아니다) |
| Cronqvist, Thaler 2004 | *AER P&P* 94(2): 424–428 | [10.1257/0002828041301632](https://doi.org/10.1257/0002828041301632) | 일치 |
| DellaVigna, Linos 2022 | *Econometrica* 90(1): 81–116 | [10.3982/ecta18709](https://doi.org/10.3982/ecta18709) | 일치 |
| Mertens, Herberz, Hahnel, Brosch 2022 | *PNAS* 119(1): e2107346118 (Crossref 발행 연도 2021, 온라인) | [10.1073/pnas.2107346118](https://doi.org/10.1073/pnas.2107346118) | 일치 |
| Maier et al. 2022 | *PNAS* 119(31): e2200300119 | [10.1073/pnas.2200300119](https://doi.org/10.1073/pnas.2200300119) | 일치 |
| Szaszi et al. 2022 | *PNAS* 119(31): e2200732119 | [10.1073/pnas.2200732119](https://doi.org/10.1073/pnas.2200732119) | 일치 |
| Jachimowicz, Duncan, Weber, Johnson 2019 | *Behavioural Public Policy* 3(2): 159–186 | [10.1017/bpp.2018.43](https://doi.org/10.1017/bpp.2018.43) | 일치 |
| Hummel, Maedche 2019 | *J. Behav. Exp. Econ.* 80: 47–58 | [10.1016/j.socec.2019.03.005](https://doi.org/10.1016/j.socec.2019.03.005) | 일치 |
| Bénabou, Tirole 2016 | *JEP* 30(3): 141–164 | [10.1257/jep.30.3.141](https://doi.org/10.1257/jep.30.3.141) | 일치 |
| Zimmermann 2020 | *AER* 110(2): 337–363 | [10.1257/aer.20180728](https://doi.org/10.1257/aer.20180728) | 일치 |
| Golman, Hagmann, Loewenstein 2017 | *JEL* 55(1): 96–135 | [10.1257/jel.20151245](https://doi.org/10.1257/jel.20151245) | 일치 |
| Eil, Rao 2011 | *AEJ: Micro* 3(2): 114–138 | [10.1257/mic.3.2.114](https://doi.org/10.1257/mic.3.2.114) | 일치 |
| Möbius, Niederle, Niehaus, Rosenblat 2022 | *Management Science* 68(11): 7793–7817 | [10.1287/mnsc.2021.4294](https://doi.org/10.1287/mnsc.2021.4294) | 일치 |
| Oster, Shoulson, Dorsey 2013 | *AER* 103(2): 804–830 | [10.1257/aer.103.2.804](https://doi.org/10.1257/aer.103.2.804) | 일치 |
| Fehr, Tyran 2001 | *AER* 91(5): 1239–1262 | [10.1257/aer.91.5.1239](https://doi.org/10.1257/aer.91.5.1239) | 일치 |
| Duflo, Saez 2003 | *QJE* 118(3): 815–842 | [10.1162/00335530360698432](https://doi.org/10.1162/00335530360698432) | 일치 |
| Beshears, Choi, Laibson, Madrian, Milkman 2015 | *J. Finance* 70(3): 1161–1201 | [10.1111/jofi.12258](https://doi.org/10.1111/jofi.12258) | 일치 |
| Banerjee 1992 | *QJE* 107(3): 797–817 | [10.2307/2118364](https://doi.org/10.2307/2118364) | 일치 |
| Bikhchandani, Hirshleifer, Welch 1992 | *JPE* 100(5): 992–1026 | [10.1086/261849](https://doi.org/10.1086/261849) | 일치 |
| Bernheim, Rangel 2009 | *QJE* 124(1): 51–104 | [10.1162/qjec.2009.124.1.51](https://doi.org/10.1162/qjec.2009.124.1.51) | 일치 |
| Allcott, Kessler 2019 | *AEJ: Applied* 11(1): 236–276 | [10.1257/app.20170328](https://doi.org/10.1257/app.20170328) | 일치 |
| Thaler, Benartzi 2004 | *JPE* 112(S1): S164–S187 | [10.1086/380085](https://doi.org/10.1086/380085) | 일치 |
| Handel 2013 | *AER* 103(7): 2643–2682 | [10.1257/aer.103.7.2643](https://doi.org/10.1257/aer.103.7.2643) | 일치 |
| Bhargava, Loewenstein, Sydnor 2017 | *QJE* 132(3): 1319–1372 | [10.1093/qje/qjx011](https://doi.org/10.1093/qje/qjx011) | 일치 |
| Allcott, Lockwood, Taubinsky 2019 | *QJE* 134(3): 1557–1626 | [10.1093/qje/qjz017](https://doi.org/10.1093/qje/qjz017) | 일치 |
| Mullainathan, Schwartzstein, Congdon 2012 | *Annual Rev. Econ.* 4: 511–540 | [10.1146/annurev-economics-111809-125033](https://doi.org/10.1146/annurev-economics-111809-125033) | 일치 |
| Chetty 2015 | *AER P&P* 105(5): 1–33 | [10.1257/aer.p20151108](https://doi.org/10.1257/aer.p20151108) | 일치 |
| Kahneman, Wakker, Sarin 1997 | *QJE* 112(2): 375–406 | [10.1162/003355397555235](https://doi.org/10.1162/003355397555235) | 일치 |
| Benjamin, Heffetz, Kimball, Rees-Jones 2012 | *AER* 102(5): 2083–2110 | [10.1257/aer.102.5.2083](https://doi.org/10.1257/aer.102.5.2083) | 일치 |
| Camerer et al. 2016 | *Science* 351(6280): 1433–1436 | [10.1126/science.aaf0918](https://doi.org/10.1126/science.aaf0918) | 일치(한 검색 요약의 "351(6277)"은 틀림) |
| Camerer et al. 2018 | *Nature Human Behaviour* 2(9): 637–644 | [10.1038/s41562-018-0399-z](https://doi.org/10.1038/s41562-018-0399-z) | 일치 |
| Open Science Collaboration 2015 | *Science* 349(6251): aac4716 | [10.1126/science.aac4716](https://doi.org/10.1126/science.aac4716) | 일치 |
| Andrews, Kasy 2019 | *AER* 109(8): 2766–2794 | [10.1257/aer.20180310](https://doi.org/10.1257/aer.20180310) | 일치 |
| DellaVigna, Pope, Vivalt 2019 | *Science* 366(6464): 428–429 | [10.1126/science.aaz1704](https://doi.org/10.1126/science.aaz1704) | 일치 |
| Shu, Mazar, Gino, Ariely, Bazerman 2012 | *PNAS* 109(38): 15197–15200, 제목에 "RETRACTED" | [10.1073/pnas.1209746109](https://doi.org/10.1073/pnas.1209746109) | 철회 확인 |
| Kristal et al. 2020 | *PNAS* 117(13): 7103–7107 | [10.1073/pnas.1911695117](https://doi.org/10.1073/pnas.1911695117) | 일치 |
| Mani, Mullainathan, Shafir, Zhao 2013 | *Science* 341(6149): 976–980 | [10.1126/science.1238041](https://doi.org/10.1126/science.1238041) | 일치 |
| Carvalho, Meier, Wang 2016 | *AER* 106(2): 260–284 | [10.1257/aer.20140481](https://doi.org/10.1257/aer.20140481) | 일치 |
| Bronars 1987 | *Econometrica* 55(3): 693– | [10.2307/1913608](https://doi.org/10.2307/1913608) | 일치 |
| Allais 1953 | *Econometrica* 21(4): 503– | [10.2307/1907921](https://doi.org/10.2307/1907921) | 일치 |
| Tversky, Kahneman 1981 | *Science* 211(4481): 453–458 | [10.1126/science.7455683](https://doi.org/10.1126/science.7455683) | 일치 |
| Tversky, Kahneman 1974 | *Science* 185(4157): 1124–1131 | [10.1126/science.185.4157.1124](https://doi.org/10.1126/science.185.4157.1124) | 일치 |
| Kahneman, Tversky 1973 | *Psychological Review* 80(4): 237–251 | [10.1037/h0034747](https://doi.org/10.1037/h0034747) | 일치 |
| Gigerenzer, Hoffrage 1995 | *Psychological Review* 102(4): 684–704 | [10.1037/0033-295x.102.4.684](https://doi.org/10.1037/0033-295x.102.4.684) | 일치 |
| Krusell, Smith 2003 | *Econometrica* 71(1): 365–375 | [10.1111/1468-0262.00400](https://doi.org/10.1111/1468-0262.00400) | 일치 |
| Segal, Spivak 1990 | *JET* 51(1): 111–125 | [10.1016/0022-0531(90)90053-m](https://doi.org/10.1016/0022-0531(90)90053-m) | 일치 |
| Henrich et al. 2001 | *AER P&P* 91(2): 73–78 | [10.1257/aer.91.2.73](https://doi.org/10.1257/aer.91.2.73) | 일치 |
| Geanakoplos, Pearce, Stacchetti 1989 | *GEB* 1(1): 60–79 | [10.1016/0899-8256(89)90005-5](https://doi.org/10.1016/0899-8256(89)90005-5) | 일치 |
| Lacetera, Pope, Sydnor 2012 | *AER* 102(5): 2206–2236 | [10.1257/aer.102.5.2206](https://doi.org/10.1257/aer.102.5.2206) | 일치 |
| Sims 2003 | *J. Monetary Econ.* 50(3): 665–690 | [10.1016/s0304-3932(03)00029-1](https://doi.org/10.1016/s0304-3932(03)00029-1) | 일치 |
| Milgrom, Stokey 1982 | *JET* 26(1): 17–27 | [10.1016/0022-0531(82)90046-1](https://doi.org/10.1016/0022-0531(82)90046-1) | 일치 |
| Odean 1998 | *J. Finance* 53(6): 1887–1934 | [10.1111/0022-1082.00078](https://doi.org/10.1111/0022-1082.00078) | 일치 |
| Barber, Odean 2000 | *J. Finance* 55(2): 773–806 | [10.1111/0022-1082.00226](https://doi.org/10.1111/0022-1082.00226) | 일치 |
| Barber, Odean 2001 | *QJE* 116(1): 261–292 | [10.1162/003355301556400](https://doi.org/10.1162/003355301556400) | 일치 |
| Fehr, Tyran 2008 | *Econometrica* 76(2): 353–394 | [10.1111/j.1468-0262.2008.00836.x](https://doi.org/10.1111/j.1468-0262.2008.00836.x) | 일치 |
| Becker 1962 | *JPE* 70(1): 1–13 | [10.1086/258584](https://doi.org/10.1086/258584) | 일치 |
| Granovetter 1978 | *AJS* 83(6): 1420–1443 | [10.1086/226707](https://doi.org/10.1086/226707) | 일치 |
| Centola, Macy 2007 | *AJS* 113(3): 702–734 | [10.1086/521848](https://doi.org/10.1086/521848) | 일치 |
| Manski 1993 | *REStud* 60(3): 531– | [10.2307/2298123](https://doi.org/10.2307/2298123) | 일치 |
| Imai, Rutter, Camerer 2021 | *Economic Journal* 131(636): 1788–1814 (Crossref 발행 연도 2020, 온라인) | [10.1093/ej/ueaa115](https://doi.org/10.1093/ej/ueaa115) | 일치 |
| Enke 2020 | *QJE* 135(3): 1363–1398 | [10.1093/qje/qjaa012](https://doi.org/10.1093/qje/qjaa012) | 일치 |
| Chetty, Looney, Kroft 2009 | *AER* 99(4): 1145–1177 | [10.1257/aer.99.4.1145](https://doi.org/10.1257/aer.99.4.1145) | 일치 |
| Brodeur, Lé, Sangnier, Zylberberg 2016 | *AEJ: Applied* 8(1): 1–32 | [10.1257/app.20150044](https://doi.org/10.1257/app.20150044) | 일치 |
| DellaVigna, Pope 2018 | *REStud* 85(2): 1029–1069 (Crossref 발행 연도 2017, 온라인) | [10.1093/restud/rdx033](https://doi.org/10.1093/restud/rdx033) | 일치 |
| Hagger et al. 2016 | Crossref는 같은 제목에 대한 논평(Dang 2016)만 돌려줌 | — | 미확인 |
| Haltiwanger, Waldman 1985 | 검색이 같은 저자들의 1989 *Economic Inquiry* 논문을 돌려줌 | — | 미확인 |
| Rabin 1993 | Crossref는 그 논문에 대한 2001년 논평만 돌려줌 | — | 원 논문 미확인 |
| Abeler, Falk, Goette, Huffman 2011 | 2009 SSRN 판만 나옴 | — | 게재본 미확인 |
| Kaur, Kremer, Mullainathan 2015 | 2010 *AER P&P*의 다른 논문만 나옴 | — | 미확인 |
| Akerlof, Kranton 2000 | 검색이 다른 글을 돌려줌 | — | 미확인 |
| Bernheim, Taubinsky 2018 | NBER WP 24828로만 확인, 핸드북 쪽수 미확인 | [10.3386/w24828](https://doi.org/10.3386/w24828) | 부분 확인 |
| Huber, Payne, Puto 1982 | Angner 3판 읽을거리 PDF의 서지(*JCR* 9(1): 90–98)로만 확인 | — | Crossref 미대조 |

### Inferences

#### 장별 판단 (설계안과의 비교)
- **1장 선택은 일관된가.** 유지. 아프리아트 정리의 진술·증명은 권 6 1장이 맡고, 이 장은 위반의 크기(Afriat 지수, Dean–Martin 최소 비용)를 수강생 자료로 재는 측정과 무작위 기준선(Bronars)에 집중한다. 메뉴 의존(미끼 효과)과 심적 회계(대체 가능성의 위반)를 "어느 공리가 깨졌는가"의 목록에 더한다. 한국 사례 후보는 2020년 긴급재난지원금(사용처와 기한이 정해진 돈의 소비, 서지는 Gaps).
- **2장 현재 편향.** 유지. 순진함의 현장 증거(헬스장)와 투영 편향 한 절을 더한다. 반증 조건을 고친다. 약정 수요는 β < 1과 유혹 선호(Gul–Pesendorfer) 둘 다와 맞으므로, 둘을 가르려면 "약정이 없을 때 계획과 실행이 어긋나는가"(선호 역전)를 따로 관찰해야 한다.
- **3장 기준점과 손실 회피.** 유지. λ의 근거를 Brown et al.(2024) 메타 분석으로 바꾸고, Plott–Zeiler의 절차 처치를 머그컵 연습에 더한다. 한국 연말정산 연습은 원천징수 비율 선택제가 기준점을 내생적으로 만든다는 점을 적어야 정확하다.
- **4장 공정성과 호혜.** 유지하고 최후통첩·처벌 실험의 주인이 된다(권 7 5장·8장은 한 단락만). 현장 증거로 사회적 압력(DellaVigna–List–Malmendier 2012)과 선물 교환의 감쇠(Gneezy–List 2006)를 더한다.
- **5장 보이는 가격만 산다.** 유지. 감춰진 속성의 시장 균형(Gabaix–Laibson 2006)과 현저성 이론(Bordalo–Gennaioli–Shleifer)을 더한다. 한국 사례 후보: 온라인 거래의 순차 공개 가격(drip pricing)·다크 패턴 규제(서지는 Gaps), 부가가치세 포함 표시.
- **6장 믿음은 베이즈 규칙을 따르는가.** 유지. Benjamin(2019)을 표준 정리로 삼고, ECOS 소비자동향조사의 기대인플레이션과 주택가격전망을 실현값과 맞대는 연습을 더한다.
- **7장 과신과 거래.** 유지(권 19 7장과의 나눔이 이미 설계되어 있다).
- **8장 기본값을 정한다.** 유지하고 효과 크기를 숫자로 적는다(넛지 조직 1.4%p 대 학술지 8.7%p). 한국 디폴트옵션의 2025년 결과(가입자 79.4%·적립금 85.4%가 안정형, 평균 3.7%, 안정형 2.63% 대 적극투자형 14.93%)와 2026년 퇴출 방안은 "기본값이 정한 것은 가입 여부가 아니라 위험 수준"이라는 양손잡이 단락의 한국 수치가 된다. 원천징수 비율 선택제는 돈이 거의 걸리지 않은 기본값의 한국 사례다.
- **9장 추론의 깊이가 다른 사람들.** 권 7 13장(제안 14장)과 중복이므로 바꾼다. 새 9장 "믿고 싶은 것을 믿는다: 동기화된 믿음과 정보 회피"(MIT 14.13의 믿음, Bénabou–Tirole, Zimmermann, Golman et al., Eil–Rao, Oster et al.). 6장(인지 오류)과 달리 믿음에서 효용을 얻는다는 가정 하나를 바꾸는 장이다. 수준 k는 10장에서 "합리적 다수와 순진한 소수"의 한 예로 권 7 13장(제안 14장)을 가리킨다.
- **10장 편향은 시장에서 상쇄되는가.** 유지하고 "키우는" 쪽에 계약 설계와 감춤(DellaVigna–Malmendier 2004, Gabaix–Laibson 2006)을 둘째 경로로 더한다.
- **11장 남이 하는 것을 따른다.** 문턱 확산과 고리 연결망은 권 7 15장(제안 16장)으로 넘기고, 동료 효과의 식별(반사 문제, 무작위 동료 정보)과 정보 폭포로 좁힌다. Beshears et al.(2015)의 역효과는 이 장의 양손잡이 단락(따라 하기 대 실망) 재료다.
- **12장 어느 선택이 그 사람의 후생인가.** 새 장 뒤의 마지막 장(13장)으로 옮기고, 경험 효용과 행복(LSE EC310, MIT 14.13), 넛지가 후생을 낮추는 사례(Handel 2013, Bhargava et al. 2017), 죄악세의 행동 후생 공식(Allcott–Lockwood–Taubinsky 2019)을 더한다.

#### 빠진 주제
- **증거의 강도: 재현, 출판 편의, 효과 크기의 예측.** 작업 7(심사와 답변)의 책인데 심사의 기준을 가르치는 장이 없다. `docs/next-series.md` 4.2절이 이미 빌릴 문헌과 피할 사례를 정해 두었다. DellaVigna–Linos의 1.4%p 대 8.7%p, Camerer et al.(2016)의 61%, Maier et al.(2022)의 보정 결과, 철회된 서명 위치 실험(Shu et al. 2012)과 그 재현 실패(Kristal et al. 2020)가 한 장의 재료다.
- **투영 편향.** LSE EC310 주제. 2장의 한 절.
- **행복과 적응, 경험 효용.** LSE EC310, MIT 14.13, Angner 3판의 새 절. 13장(후생)의 한 절.
- **감춰진 속성(shrouding).** LSE EC310 주제와 읽을거리. 5장과 10장의 절.
- **동기화된 믿음, 정보 회피, 정체성.** MIT 14.13. 새 9장.
- **빈곤과 인지.** MIT 14.13 주제이나 재현 논쟁이 있으므로 새 증거 장의 사례로 둔다.

#### 고칠 장 (제안, 12장 → 13장)
| 새 번호 | 장 | 설계안과의 관계 |
|---|---|---|
| 1 | 선택은 일관된가 | 기존 1(측정 쪽으로 좁힘, 심적 회계·미끼 효과 추가) |
| 2 | 현재 편향 | 기존 2(+순진함, 투영 편향) |
| 3 | 기준점과 손실 회피 | 기존 3(+메타 분석, 절차 처치) |
| 4 | 공정성과 호혜 | 기존 4(+현장의 사회적 압력) |
| 5 | 보이는 가격만 산다 | 기존 5(+현저성, 감춤) |
| 6 | 믿음은 베이즈 규칙을 따르는가 | 기존 6 |
| 7 | 과신과 거래 | 기존 7 |
| 8 | 기본값을 정한다 | 기존 8(+효과 크기, 한국 디폴트옵션 결과) |
| 9 | 믿고 싶은 것을 믿는다: 동기화된 믿음 | 새 장(기존 9의 수준 k는 권 7 13장(제안 14장)으로) |
| 10 | 편향은 시장에서 상쇄되는가 | 기존 10(+계약 설계와 감춤) |
| 11 | 남이 하는 것을 따른다: 동료 효과의 식별 | 기존 11(문턱 확산은 권 7 15장(제안 16장)으로) |
| 12 | 행동 증거는 얼마나 단단한가 | 새 장 |
| 13 | 어느 선택이 그 사람의 후생인가 | 기존 12(+경험 효용, 넛지의 후생 손실) |
- 새 12장을 후생 장 앞에 두는 이유: 정책 메모(13장의 산출물)는 효과 크기의 믿을 만함을 먼저 판정한 뒤에 쓴다. 12장의 연습은 이 책 앞 장들의 대표 증거 하나씩을 골라 재현 여부와 효과 크기 보정을 적는 심사 보고서다.
- 가정 축의 이동: 기존 9장이 맡던 A1(대표 주체)의 완화는 10장(합리적 다수와 순진한 소수)이 이어받는다.

### Gaps
- Mertens et al.(2022)의 전체 효과 크기(Cohen's d)와 범주별 크기, Jachimowicz et al.(2019) 기본값 메타 분석의 크기, Imai–Rutter–Camerer 메타 분석의 β 추정치는 원문을 열지 못해(PNAS 403, 검색 한도 소진) 수치를 적지 않았다.
- 한국의 행동경제학 실험실·현장 실험(국세청·지자체·공공기관의 문자·고지서 RCT 등)은 이번 조사에서 하나도 확인하지 못했다. 영어 검색에서는 한국 사례가 나오지 않았다. KDI, 조세재정연구원, 한국행동경제학회 학술지를 따로 조사해야 한다.
- 한국 디폴트옵션 수치는 뉴시스 보도(고용노동부·금융감독원 집계 인용)로 확인했고 원 보도자료·통합연금포털 공시와는 대조하지 못했다.
- 원천징수 비율 선택제(2015년 7월 시행)에서 근로자가 실제로 80%·120%를 고른 비율(국세통계)은 확인하지 못했다.
- 전자상거래법의 다크 패턴(순차 공개 가격 등) 규제의 시행일과 조문, 설탕부담금 논의의 현황, 자본시장연구원의 개인 투자자 성과 보고서, 2020년 긴급재난지원금의 소비 효과 연구는 서지를 확인하지 못했다.
- Harvard Ec 1030과 Berkeley Econ 119의 현재 주차별 순서는 확인하지 못했다.
