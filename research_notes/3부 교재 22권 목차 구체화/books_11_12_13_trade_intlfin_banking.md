# 권 11 국제무역론 · 권 12 국제금융론 · 권 13 화폐금융론: 목차 구체화를 위한 장별 조사 노트 (2026-11-19)

조사 범위와 방법. 설계 파일 `docs/books/11-trade.md`, `12-intlfin.md`, `13-banking.md`의 목차와 장마다의 다섯 줄을 읽고, 그것을 (1) 강의계획서와 표준 교재의 차례, (2) 논문 서지(OpenAlex와 Crossref의 학술지 판 기록으로 확인), (3) 2025~26년 사건의 1차 자료(연준, BIS, 미국 법원 판결을 다룬 법률사무소 자료, 한국 정부·한국은행 발표를 다룬 보도), (4) 한국은행 ECOS OpenAPI(sample 키, 2026-11-19 조회)와 대조했다. 판(edition) 확인은 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_fields.md`의 결과를 그대로 쓰고 다시 하지 않았다.

표기. "[확인]"은 이 조사에서 학술지 판의 저자·연도·권(호)·쪽을 기록으로 대조했다는 뜻이다. "[미확인]"은 이 조사에서 대조하지 못했다는 뜻이다. 설계 파일에 이미 있고 다시 대조하지 못한 인용은 "[설계 인용, 재확인 안 함]"으로 적는다. "(검색 요약)"은 원문을 열지 못하고 검색 결과의 요약만 본 경우다. 조사 도중 이 세션의 웹 검색 한도(200회, 여러 에이전트 공유)와 OpenAlex의 IP 단위 일일 한도가 소진되었다. 그 뒤로는 알려진 URL만 직접 열었다. 그래서 일부 사실은 검색 요약에 머문다. 각 항목에 그렇게 적었다.

CORE(The Economy 2.0)와 Carlin–Soskice는 CC BY-NC-ND이므로 인용하고 링크만 건다(개작 금지).

---

## 0. 공통: 선도 강의와 교재는 무엇을 어떤 순서로 가르치는가

### Takeaway
학부 무역론은 어디서나 "왜 교역하는가(리카도→특정 요소→헥셔–올린→규모의 경제·기업)" 다음에 "정책(관세→정치경제→개발도상국과 산업정책→협정)"의 두 부로 짜이고, 학부 국제금융은 "국제수지 회계→자산으로서의 환율→장기·단기→고정환율과 개입→국제통화제도→금융 세계화와 위기→통화 동맹"의 순서다. 화폐금융론의 표준(Mishkin 13판)은 금융시장·금융기관·위기·중앙은행·통화정책 운용 순이다. 단면의 세 설계는 이 순서의 핵심을 대부분 담지만, 세 권 모두에 표준 교재가 한 장 이상을 쓰는 주제(무역: 다국적 기업·요소 이동, 개발도상국의 무역정책·산업정책. 국제금융: 국제수지 회계, 외환 개입과 자본 통제. 화폐금융: 통화정책 수단)가 빠져 있다.

### Cited Findings
- **Krugman·Obstfeld·Melitz 12판 차례(출판사 페이지).** 1 서론. 1부 무역 이론: 2 세계 무역 개관(중력), 3 리카도, 4 특정 요소와 소득 분배, 5 헥셔–올린, 6 표준 무역 모형, 7 외부 규모의 경제와 생산의 국제 입지, 8 세계 경제 속의 기업: 수출과 해외 조달 결정, 다국적 기업. 2부 무역정책: 9 무역정책 수단, 10 무역정책의 정치경제, 11 개발도상국의 무역정책, 12 무역정책 논쟁. 3부 환율과 개방 거시: 13 국민소득 계정과 국제수지, 14 환율과 외환시장: 자산 접근, 15 화폐·이자율·환율, 16 장기의 물가와 환율, 17 단기의 산출과 환율, 18 고정환율과 외환 개입. 4부 국제 거시정책: 국제통화제도의 역사, 금융 세계화: 기회와 위기, 최적 통화 지역과 유로, 개발도상국: 성장·위기·개혁(출판사 페이지의 4부 장 번호는 13~16으로 잘못 매겨져 있다). — [Pearson KOM 12e](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009)
- **Chinn and Irwin, *International Trade*, Cambridge University Press(2025년판 *International Economics*의 무역 권) 차례.** 1 세계 경제 소개, 2 무역의 이득, 3 무역의 이득 더 보기(교역조건, 정태적 이득과 동태적 이득, "쇼군·금수·운하·봉쇄" 적용, 파레토 검정과 보상), 4 무역과 비교우위(다수 재화 리카도 모형, 나이키 적용), 5 요소 부존과 무역(특정 요소 모형과 이동 요소 모형, "노동은 특정 요소인가 이동 요소인가" 적용), 6 국제 요소 이동(노동·자본·기술 이동, 이민과 임금의 증거, 독일 통일 적용), 7 기업과 무역(독점적 경쟁, 시장 크기 효과, 무역 속의 기업), 8 무역정책 분석, 9 무역 개입의 논거, 10 무역 정치·무역 협정·무역법. — [Cambridge TOC PDF](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)
- 같은 저자의 합본 *International Economics*(Cambridge 2025)의 마지막 장들은 환율 결정, 신흥국 위기, 세계 금융위기, 유로 지역 위기다(소매상 목록). 각 장이 역사 사례로 시작하고, 트럼프 관세, 중국의 산업정책, 세탁기 관세, 2021~22년 미국 인플레이션을 사례로 쓴다고 소개되어 있다. — [Schweitzer 목록](https://www.schweitzer-online.de/en/buch/Chinn/International-Economics/9781009397704/A70912395/); [Econbrowser 소개](https://econbrowser.com/?p=53897)
- **LSE EC338 International Trade (2026/27).** 담당 Isabela Manelici. 내용: 무역 패턴(산업 간·산업 내), 무역의 원인(절대·비교우위, 요소 부존과 집약도, 수확 체증, 불완전 경쟁), 이득과 손실의 분배와 자유화·보호 논쟁. 교재: Feenstra–Taylor 2~4판 1~10장, KOM 12판 1~12장, Chinn–Irwin(2025) 1~10장. 평가: 기말 100%. — [LSE EC338](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC338.htm)
- **LSE EC339 International Macroeconomics (2026/27).** 내용(나열 순): 국제수지, 환율 결정, 재정·통화정책의 효과, 통화 위기, 금융 세계화와 통화 동맹. 교재 KOM 12판. — [LSE EC339](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC339.htm)
- **MIT 14.54 International Trade (Costinot, 2016 가을, 학부).** 주제: 교역의 이유와 승패, 무역 제한의 동기와 후생, 무역과 성장, 무역과 임금 불평등, 다국적 기업과 FDI, 무역 협정, 현재의 무역 분쟁, 세계화 논쟁(노동 기준, 환경, NGO). 교재 KOM 9판. 평가: 중간 35%, 기말 50%, 과제 15%. — [MIT OCW 14.54](https://ocw.mit.edu/courses/14-54-international-trade-fall-2016/pages/syllabus/)
- **MIT 14.581 (Costinot·Donaldson, 2013, 대학원).** 중력, 리카도·HO·리카도–바이너, 기업, 무역 비용, 해외 조달, 정치경제, WTO. 교과서 없음, 심사 보고서와 연구 제안서. — [canon_fields.md가 인용한 OCW](https://ocw.mit.edu/courses/14-581-international-economics-i-spring-2013/pages/syllabus/)
- **MIT 14.454 Economic Crises (Caballero, 2026 봄, 대학원) 강의 순서.** 1 서론, 2 담보와 증폭(Bernanke–Gertler 1989, Kiyotaki–Moore 1997), 3 신용 경색(Holmström–Tirole 1997), 4 인출·공황·전염(Diamond–Dybvig 1983, Allen–Gale 2000. 비필수로 Gorton–Metrick의 repo 인출, Metrick–Schmelzing의 2023년 3월 은행 개입), 5 거품과 신용 호황(Lorenzoni 2008 등), 6 유동성 함정과 레버리지(Eggertsson–Krugman 2012, Korinek–Simsek 2016), 7 자본 흐름과 금융위기(Lorenzoni 2014, Caballero–Krishnamurthy 2006). 통화 스와프와 스테이블코인은 목록에 없다. — [MIT OCW 14.454 readings](https://ocw.mit.edu/courses/14-454-economic-crises-spring-2026/pages/readings/)
- **Uribe and Schmitt-Grohé, *Open Economy Macroeconomics*(PUP 2017) 차례.** 1 세계의 경기변동 사실, 2 개방 부존 경제(경상수지의 시점 간 접근과 그 검정), 3 자본이 있는 개방경제, 4 개방경제 RBC(보정, 정상화 장치), 5 신흥국 경기변동: 생산성 충격 대 금융 마찰, 6 금리 충격, 7 교역조건, 8 비교역재와 실질환율, 9 명목 경직성·환율·실업(하방 명목임금 경직), 10 환율 정책과 자본 통제, 11 정책 신뢰와 국제수지 위기, 12 금융 마찰과 총량 불안정(담보 제약, 디레버리징), 13 국가 부도(이튼–거소비츠 모형). — [PUP TOC PDF](https://assets.press.princeton.edu/chapters/c11032.pdf)
- **Mishkin 13판 차례(출판사 페이지).** 1부 서론(1~3: 왜 배우는가, 금융 체계 개관, 화폐란 무엇인가), 2부 금융시장(4~7: 이자율의 의미·행태·위험구조와 기간구조, 주식시장과 효율적 시장), 3부 금융기관(8 금융 구조의 경제학적 분석, 9 은행과 금융기관 경영, 10 금융 규제의 경제학적 분석, 11 은행 산업의 구조와 경쟁, 12 금융위기), 4부 중앙은행과 통화정책(13 중앙은행과 연준, 14 통화 공급 과정, 15 통화정책 수단, 16 통화정책 운용: 전략과 전술), 5부 국제금융(17 외환시장, 18 국제금융 체계), 6부 화폐 이론(19~25). — [Pearson Mishkin 13e](https://pearson.com/en-us/subject-catalog/p/economics-of-money-banking-and-financial-markets-the/P200000005989/9780136894094)
- **한국 강의계획서.** POSTECH 2025년 1학기 화폐금융론(CMEF402-01)은 과학·공학 계열 학부생 대상이고, 교재는 Mishkin 13판(Pearson 2022)과 번역서 『미쉬킨의 화폐와 금융』 12판(퍼스트북, 2021, ISBN 9789813136885)이며, Mishkin 1~18장을 순서대로 읽는다. 이 기록은 canon_fields.md가 남긴 번역서 출판사 충돌(퍼스트북 대 피어슨에듀케이션)에서 퍼스트북 쪽을 지지한다. — [POSTECH 강의계획서](https://plms.postech.ac.kr/local/ubion/course/syllabusV.php?id=12268)
- 서울대 국제대학원 「국제경제관계의 이해」(2025-08)는 KOM 12판을 쓴다(경제학부 과목이 아니다). — [SNU GSIS PDF](https://gsis.snu.ac.kr/wp-content/uploads/sites/286/2025/08/강의계획서-국제경제관계의-이해-수정.pdf)
- 강원대·국민대 등의 국제경제론 계획서(KOCW)는 무역정책, 표준 무역 모형, 규모의 경제와 불완전 경쟁을 주차별로 두지만 중력 모형과 이질적 기업 모형은 보이지 않는다(검색 요약). — [KOCW 계획서 예](https://www.kocw.net:444/home/common/contents/syllabus/1329436_20190709172847972.pdf)

### Inferences
- 세 표준 교재(KOM, Chinn–Irwin, Feenstra–Taylor)와 LSE·MIT 강의가 모두 이론 다음에 정책을 두므로, 설계 11권의 9장(이질적 기업)이 정책 장(6~8장) 뒤에 있는 것은 표준과 다르다. 9장이 기대는 장은 4장과 5장뿐이므로 앞으로 옮겨도 참조 순서가 깨지지 않는다(아래 권 11 참조).
- 한국 학부 무역론에서 중력과 이질적 기업이 빠져 있다는 관찰(검색 요약 수준)은 단면 11권이 이 두 장을 핵심으로 두는 이유가 된다. 단, 한국 3개 대학 경제학부의 실제 계획서는 여전히 확인되지 않았다.
- Mishkin 13판은 "통화 공급 과정"(14장)과 "통화정책 수단"(15장)을 따로 둔다. 단면은 앞의 것을 중급 거시 12장(대출이 예금을 만든다)으로 대체했지만 뒤의 것(지급준비금 체제, 상설 기구, 공개시장운영, 자산 매입)은 어느 권에도 독립된 장이 없다(권 13 참조).

### Gaps
- Stanford Econ 165/166, Berkeley Econ C181/182, Princeton ECO 352/353, Harvard Ec 1530/1535의 현재 강의계획서는 찾지 못했다. Stanford는 Bulletin의 과목명만, Berkeley는 2005년(Harrison)과 2018년(Fally) 계획서의 존재만, Harvard는 2007년 Ec 1535(무역) 계획서와 Frankel의 국제 거시(HKS BGP-620) 계획서의 존재만 확인했다(Frankel 계획서는 403). 이 강의들의 차례는 이 노트에 쓰지 않았다.
- 서울대·연세대·고려대 경제학부의 국제무역론·국제금융론·화폐금융론 계획서는 이번에도 찾지 못했다.
- Columbia(Mehrling) 강의는 Coursera판만 canon_fields.md에서 확인했다. 현재 Barnard/Columbia 학부 과목의 주차별 차례는 확인하지 않았다.
- Feenstra–Taylor 6판(©2027)의 장별 차례는 확인하지 못했다(출판사가 "최근 미국 관세 반영"만 밝힘. canon_fields.md).
- Freixas–Rochet 2판의 장 차례는 이번에 대조하지 않았다.

---

## 권 11. 국제무역론 (현재 11장)

### Takeaway
설계의 11장은 2026년 교재가 담아야 할 이론의 뼈대(리카도, 특정 요소, HO, 크루그먼, 구조 중력, 관세, 협정, 정치경제, 멜리츠, 동적 조정, 부가가치 무역)를 거의 다 갖췄고, 인용한 핵심 논문의 서지는 확인한 범위에서 모두 맞다. 고칠 곳은 셋이다. (1) 6장의 관세 증거를 2018~19년에서 2025~26년으로 넓혀야 한다. 2025년 9월 미국의 명목 관세율 27.4% 대 실효 14.1%, 국경 전가율 94%, 소매 전가율 약 20%, 2026년 2월 20일 연방대법원의 IEEPA 관세 무효 판결과 그 뒤의 무역법 122조 10% 관세, 한미 15% 합의가 그 재료다. (2) 표준 교재가 한 장 이상 쓰는 두 주제, 곧 다국적 기업과 해외 생산(요소 이동)과 산업정책(한국의 1973년 중화학공업화를 측정한 Lane 2025 QJE가 있다)이 빠졌다. (3) 이질적 기업 장을 정책 장보다 앞으로 옮기면 표준 순서와 맞고 5장의 ACR 공식과 붙는다. 경제 안보와 수출 통제는 한국에 중요하지만 강의계획서에서 되풀이된다는 증거는 찾지 못했으므로 11장(공급망)을 넓혀 담는다. 제안: 11장 → 13장.

### Cited Findings

#### 1장. 비교우위
- 설계: 리카도의 숫자, Bernhofen and Brown 2004의 일본 개항 자연실험, Deardorff 1980의 pᵃ·T ≤ 0, Dornbusch–Fischer–Samuelson 1977 연습, Balassa RCA 연습. [설계 인용, 재확인 안 함]
- 다수 국가 리카도의 기준 모형은 Eaton and Kortum, "Technology, Geography, and Trade," *Econometrica* 70(5):1741–1779 (2002)다. 기술의 프레셰 분포가 양자 무역 몫과 무역 탄력성을 하나의 매개변수로 주므로 1장(리카도)과 5장(중력)을 잇는다. [확인] — [DOI](https://doi.org/10.1111/1468-0262.00352)
- Chinn–Irwin은 리카도 장 안에 "다수 재화 리카도 모형"과 "임금과 생산성: 증거" 절을 두고, 별도 장에서 정태적 이득과 동태적 이득, 역사의 무역 단절 사례(쇼군, 금수, 봉쇄)를 다룬다. — [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)
- 한국 수출의 비중: 한국은행 2024년 산업연관표(연장표, 2026-09-21 발표)에서 최종수요 가운데 수출이 유발한 몫은 생산 35.1%, 부가가치 28.2%, 취업자 22.2%이고 셋 모두 전년보다 늘었다. 수입의존도는 13.3%다. — [KDI 경제정보센터 요약](https://eiec.kdi.re.kr/policy/materialView.do?num=287190)

#### 2장. 특정 요소와 나라 안의 분배
- Kovak, "Regional Effects of Trade Reform: What Is the Correct Measure of Liberalization?" *AER* 103(5):1960–1976 (2013). 설계 인용과 일치. [확인] — [DOI](https://doi.org/10.1257/aer.103.5.1960)
- Chinn–Irwin 5장은 특정 요소 모형과 이동 요소 모형을 한 장에 두고 "노동은 특정 요소인가 이동 요소인가"를 적용 사례로 묻는다. 설계의 2→3→10장(이동 비용 C가 무한대→0→중간)의 구조와 같은 질문이다. — [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)

#### 3장. 요소 부존과 요소 가격
- 설계(Stolper–Samuelson, Jones 1965, Leontief 1953, Trefler 1995, Bowen–Leamer–Sveikauskas 1987, Gale–Nikaido 1965)는 KOM 5장과 Chinn–Irwin 5장("무역과 요소 부존의 증거", "무역과 소득 분배의 증거")이 다루는 범위를 넘는다. [설계 인용, 재확인 안 함] — [Pearson KOM 12e](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)

#### 4장. 수확 체증과 다양성
- KOM은 내부 규모의 경제(8장, 기업)와 별도로 "외부 규모의 경제와 생산의 국제 입지"(7장)를 둔다. 설계는 외부 규모의 경제를 4장의 깨지는 예(Krugman 1991)로만 둔다. — [Pearson KOM 12e](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009)
- Chinn–Irwin 7장의 절: 독점적 경쟁, 시장 크기 효과, 시장 안 효과, 정리 효과(shakeout), 소비자의 다양성 이득, 무역 속의 기업(수출 기업과 수입경쟁 기업). — [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)

#### 5장. 중력과 무역 비용
- 설계 인용 확인: Anderson and van Wincoop, *AER* 93(1):170–192 (2003) [확인] — [DOI](https://doi.org/10.1257/000282803321455214); Santos Silva and Tenreyro, "The Log of Gravity," *REStat* 88(4):641–658 (2006) [확인] — [DOI](https://doi.org/10.1162/rest.88.4.641); Allen, Arkolakis and Takahashi, "Universal Gravity," *JPE* 128(2):393–433 (2020) [확인] — [DOI](https://doi.org/10.1086/704385); Arkolakis, Costinot and Rodríguez-Clare, "New Trade Models, Same Old Gains?" *AER* 102(1):94–130 (2012) [확인] — [DOI](https://doi.org/10.1257/aer.102.1.94).
- 구조 중력의 실무 기준: Head and Mayer, "Gravity Equations: Workhorse, Toolkit, and Cookbook," *Handbook of International Economics* vol. 4, pp. 131–195 (2014). [확인] — [DOI](https://doi.org/10.1016/b978-0-444-54314-1.00003-3)
- 수치 무역 이론: Costinot and Rodríguez-Clare, "Trade Theory with Numbers," *Handbook of International Economics* vol. 4, pp. 197–261 (2014). [canon_fields.md에서 확인] — [DOI](https://doi.org/10.1016/B978-0-444-54314-1.00004-5)
- KOM은 중력을 2장("세계 무역 개관")에서 모형보다 먼저 서술 도구로 소개한다. — [Pearson KOM 12e](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009)

#### 6장. 관세와 교역조건 (2025~26년 자료로 크게 고칠 장)
- 설계 인용 확인: Amiti, Redding and Weinstein, "The Impact of the 2018 Tariffs on Prices and Welfare," *JEP* 33(4):187–210 (2019) [확인] — [DOI](https://doi.org/10.1257/jep.33.4.187); Fajgelbaum, Goldberg, Kennedy and Khandelwal, "The Return to Protectionism," *QJE* 135(1):1–55 (2020) [확인] — [DOI](https://doi.org/10.1093/qje/qjz036).
- 국경 전가와 소매 전가를 나눈 기준 논문: Cavallo, Gopinath, Neiman and Tang, "Tariff Pass-Through at the Border and at the Store: Evidence from US Trade Policy," *AER: Insights* 3(1):19–34 (2021). [확인] — [DOI](https://doi.org/10.1257/aeri.20190536)
- 2018~19년 무역전쟁의 개관: Fajgelbaum and Khandelwal, "The Economic Impacts of the US–China Trade War," *Annual Review of Economics* 14:205–228 (2022). [확인] — [DOI](https://doi.org/10.1146/annurev-economics-051420-110410)
- **2025년 관세의 측정(Gopinath and Neiman, "The Incidence of Tariffs: Rates and Reality," NBER WP 34620, 2025년 12월).** 2025년 9월 무역가중 명목 관세율은 27%(27.4%)로 한 세기 넘게 가장 높았고, 미국 수입의 70% 이상을 차지하는 176개국에 적용되었다. 약 19,000개 품목의 센서스 자료로 잰 실제 납부 관세율은 14.1%였다. 차이는 운송 시차와 '해상 운송 중' 면제, 품목·기업별 면제, USMCA 활용 증가(2024년 50% 미만→2025년 9월 약 90%), 집행의 불균등과 회피에서 왔다. 국경 전가율은 2018~19년 약 80%, 2025년 약 94%로 추정되었고, 외국 수출자는 대체로 가격을 내리지 않았다. 미국 상품 수입에서 중국의 몫은 2017년 말 22%→2024년 말 12%→2025년 9월 8%. 산업연관표로 계산한 제조업의 '생산 관세'는 2025년에 1.06%p 올랐다(대형 트럭 3.9%p). — [NBER Digest 2026-04](https://www.nber.org/digest/202604/pass-through-us-tariffs)
- **소매 전가(Cavallo, Llamas and Vazquez, "Tracking the Short-Run Price Impact of U.S. Tariffs," NBER WP 34496, 2025년 11월).** 소매 전가율 약 20%, 2025년 9월까지 소비자물가 전체에 약 0.7%p 기여, 수입품 가격 상승이 국산품의 약 두 배. — [NBER w34496](https://www.nber.org/papers/w34496). 2026년 1월 개정판은 7개월 뒤 최대 24%라고 보고했다(검색 요약). — [Pricing Lab PDF](https://pricinglab.org/files/TrackingTariffs_Cavallo_Llamas_Vazquez.pdf)
- 리치먼드 연준 WP 26-08(Azzimonti and Titcomb, 2026-04)은 세관 자료에서 실현 관세의 수입 가격 전가가 100%에 가깝고 반응이 즉시 나타난 뒤 빨리 사라진다고 보고했다(검색 요약, 원문 미열람). — [Richmond Fed WP 26-08](https://www.richmondfed.org/-/media/RichmondFedOrg/publications/research/working_papers/2026/wp26-08.pdf)
- **법적 근거의 변화.** 2026년 2월 20일 연방대법원은 *Learning Resources, Inc. v. Trump*(*Trump v. V.O.S. Selections*와 병합)에서 6대 3으로 IEEPA가 관세 부과 권한을 주지 않는다고 판결했다. — [DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/02/us-supreme-court-holds-ieepa-does-not-authorize-tariffs). IEEPA 관세 징수는 2026년 2월 24일 0시에 멈췄고, 같은 날 0시 1분부터 무역법 122조에 따른 10% 전 세계 관세가 150일 기한으로 시행되었다(법정 상한 15%). 승용차와 부품, 232조 관세 대상 품목, USMCA 원산지 충족 품목 등은 면제다. 철강·알루미늄·구리·자동차·목재의 232조 관세는 그대로이고, USTR은 과잉 설비, 강제 노동, 디지털 서비스세 등에 대한 새 301조 조사를 예고했다. — [Wiley 2026-02](https://www.wiley.law/alert-Trump-Imposes-Section-122-Tariffs-After-Halting-IEEPA-Tariffs-Previews-New-Section-301-Investigations). 122조 관세는 2026년 7월 24일 만료되었고, 같은 시각 60개 경제에 대한 301조 관세 10~12.5%가 대체했다는 보도는 단일 2차 출처에만 있다(검색 요약, 미확인). — [gingercontrol](https://gingercontrol.com/es/blog/section-122-tariffs-explained). IEEPA 관세 환급 규모는 최대 1,750억 달러로 추정되었고 절차는 국제무역법원과 CBP에 맡겨졌다(검색 요약). — [Thomson Reuters](https://www.thomsonreuters.com/en-us/posts/international-trade-and-supply-chain/ieepa-tariffs-court-decision)
- **한국.** 한미는 2025년 7월 31일 상호관세 15%에 처음 합의했고(검색 요약), 미국은 2025년 8월 7일부터 한국에 상호관세 15%를 적용했다. 2025년 11월 14일 3,500억 달러 전략투자 MOU(일반 투자 2,000억 달러는 연 200억 달러 한도, 조선 협력 1,500억 달러)에 서명했고, 자동차·부품 관세는 MOU 이행 법안이 국회에 제출되는 달의 1일(11월 1일 유력)부터 15%로 소급 조정되며, 의약품 관세 상한 15%, 반도체는 대만보다 불리하지 않은 조건이다. — [뉴시스 2025-11-14](https://www.newsis.com/view/NISX20251114_0003403546)

#### 7장. 무역 협정
- 설계 인용 확인: Bagwell and Staiger, "An Economic Theory of GATT," *AER* 89(1):215–248 (1999) [확인] — [DOI](https://doi.org/10.1257/aer.89.1.215); Baier and Bergstrand, "Do Free Trade Agreements Actually Increase Members' International Trade?" *JIE* 71(1):72–95 (2007) [확인] — [DOI](https://doi.org/10.1016/j.jinteco.2006.02.005).
- 협정은 관세 수준뿐 아니라 정책 불확실성을 줄인다: Handley and Limão, "Policy Uncertainty, Trade, and Welfare: Theory and Evidence for China and the United States," *AER* 107(9):2731–2783 (2017) [확인] — [DOI](https://doi.org/10.1257/aer.20141419); 개관 Handley and Limão, "Trade Policy Uncertainty," *ARE* 14:363–395 (2022) [확인] — [DOI](https://doi.org/10.1146/annurev-economics-021622-020416).
- 미국의 중국 PNTR(2000년)이라는 불확실성 제거를 자연실험으로 쓴 Pierce and Schott, "The Surprisingly Swift Decline of US Manufacturing Employment," *AER* 106(7):1632–1662 (2016). [확인] — [DOI](https://doi.org/10.1257/aer.20131578)
- KOM 2부는 정책 수단→정치경제→개발도상국→논쟁 순이고 협정은 정치경제 장 안에 있다. Chinn–Irwin 10장은 "무역 정치, 무역 협정, 무역법"을 한 장으로 둔다. — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf)

#### 8장. 보호의 정치경제
- Grossman–Helpman 1994, Bernheim–Whinston 1986, Goldberg–Maggi 1999, Gawande–Bandyopadhyay 2000. [설계 인용, 재확인 안 함]

#### 9장. 이질적 기업
- 설계 인용 확인: Melitz, *Econometrica* 71(6):1695–1725 (2003) [확인] — [DOI](https://doi.org/10.1111/1468-0262.00467); Melitz and Redding, "New Trade Models, New Welfare Implications," *AER* 105(3):1105–1146 (2015) [확인] — [DOI](https://doi.org/10.1257/aer.20130351).
- 기업 단위 무역의 사실 정리: Bernard, Jensen, Redding and Schott, "Global Firms," *JEL* 56(2):565–619 (2018). [확인] — [DOI](https://doi.org/10.1257/jel.20160792)
- KOM 8장 제목은 "세계 경제 속의 기업: 수출과 해외 조달 결정, 다국적 기업"으로, 수출 결정과 해외 조달(offshoring)과 다국적 기업을 한 장에 둔다. — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009)

#### 10장. 조정의 시간
- 설계 인용 확인: Autor, Dorn and Hanson, "The China Syndrome," *AER* 103(6):2121–2168 (2013) [확인] — [DOI](https://doi.org/10.1257/aer.103.6.2121); Dix-Carneiro and Kovak, "Trade Liberalization and Regional Dynamics," *AER* 107(10):2908–2946 (2017) [확인] — [DOI](https://doi.org/10.1257/aer.20161214).
- 개관: Autor, Dorn and Hanson, "The China Shock: Learning from Labor-Market Adjustment to Large Changes in Trade," *ARE* 8:205–240 (2016). [확인] — [DOI](https://doi.org/10.1146/annurev-economics-080315-015041)
- 지역 효과와 나라 전체의 후생을 한 동적 일반균형에서 함께 계산한 Caliendo, Dvorkin and Parro, "Trade and Labor Market Dynamics: General Equilibrium Analysis of the China Trade Shock," *Econometrica* 87(3):741–835 (2019). [확인] — [DOI](https://doi.org/10.3982/ecta13758)

#### 11장. 공급망과 부가가치 무역
- 설계 인용 확인: Hummels, Ishii and Yi, *JIE* 54(1):75–96 (2001) [확인] — [DOI](https://doi.org/10.1016/s0022-1996(00)00093-3); Johnson and Noguera, *JIE* 86(2):224–236 (2012) [확인] — [DOI](https://doi.org/10.1016/j.jinteco.2011.10.003); Koopman, Wang and Wei, *AER* 104(2):459–494 (2014) [확인] — [DOI](https://doi.org/10.1257/aer.104.2.459); Boehm, Flaaen and Pandalai-Nayar, *REStat* 101(1):60–75 (2019) [확인] — [DOI](https://doi.org/10.1162/rest_a_00750).
- GVC의 개념 정리: Antràs, "Conceptual Aspects of Global Value Chains," *World Bank Economic Review* 34(3):551–574 (2020) [확인] — [DOI](https://doi.org/10.1093/wber/lhaa006); 지리와 가치사슬의 정량 모형: Antràs and de Gortari, "On the Geography of Global Value Chains," *Econometrica* 88(4):1553–1598 (2020) [확인] — [DOI](https://doi.org/10.3982/ecta15362).
- **2019년 일본의 대한국 수출 규제(설계 11장의 연습과 반증 조건).** 일본 경제산업성은 2019년 7월 1일 불화 폴리이미드, 포토레지스트, 불화수소의 한국 수출 허가 강화를 발표했고 7월 4일 시행했다. 8월 2일 각의가 한국을 '화이트리스트'에서 빼기로 했고 8월 28일 시행했다. 한국은 9월 WTO 제소를 발표했고 11월 22일 절차를 멈췄다가 2020년 6월 재개했다. 2023년 3월 23일 일본이 한국을 화이트리스트에 되돌렸고 한국은 WTO 제소를 철회했다. 규제 전 한국의 불화수소 수입에서 일본의 몫은 약 44%였다(한국무역협회 자료 인용). — [Wikipedia: Japan–South Korea trade dispute](https://en.wikipedia.org/wiki/Japan–South_Korea_trade_dispute)
- 한국은행 산업연관표: 0과 5로 끝나는 해마다 실측표, 그 사이 해는 연장표를 작성한다. — [한국은행 산업연관표 안내](https://www.bok.or.kr/portal/main/contents.do?menuNo=200672). 2023년 연장표(2025-09-24 발표)는 수입의존도가 14.9%에서 13.6%로 줄었다고 보도되었다(검색 요약). — [뉴시스 2025-09-24](https://www.newsis.com/view/NISX20250924_0003341925). 2024년 연장표의 수입의존도는 13.3%다. — [KDI](https://eiec.kdi.re.kr/policy/materialView.do?num=287190)

#### 설계에 없는 주제의 근거
- **산업정책.** Juhász, Lane and Rodrik, "The New Economics of Industrial Policy," *ARE* 16:213–242 (2024). [확인] — [DOI](https://doi.org/10.1146/annurev-economics-081023-024638). (과제 설명과 canon 노트의 "2023"은 워킹페이퍼 연도이고, 학술지 판은 2024년이다.) 한국 사례를 설계로 측정한 논문: Lane, "Manufacturing Revolutions: Industrial Policy and Industrialization in South Korea," *QJE* 140(3):1683–1741 (2025). [확인] — [DOI](https://doi.org/10.1093/qje/qjaf025). 일시적 보호와 기술 도입의 자연실험: Juhász, "Temporary Protection and Technology Adoption: Evidence from the Napoleonic Blockade," *AER* 108(11):3339–3376 (2018). [확인] — [DOI](https://doi.org/10.1257/aer.20151730). 교재: KOM 11장 "개발도상국의 무역정책", Chinn–Irwin 9장 "무역 개입의 논거". — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf). Chinn–Irwin은 중국의 산업정책을 사례로 쓴다. — [Econbrowser](https://econbrowser.com/?p=53897)
- **다국적 기업, 해외 조달, 국제 요소 이동.** KOM 8장(해외 조달과 다국적 기업), Chinn–Irwin 6장(국제 요소 이동: 노동·자본·기술, 이민과 임금의 증거), MIT 14.54("다국적 기업과 해외직접투자"), MIT 14.581("해외 조달"). — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [Cambridge TOC](https://assets.cambridge.org/97810093/99807/toc/9781009399807_toc.pdf); [MIT 14.54](https://ocw.mit.edu/courses/14-54-international-trade-fall-2016/pages/syllabus/). 한국의 3,500억 달러 대미 투자 약정은 관세와 투자를 한 협정으로 묶은 예다. — [뉴시스](https://www.newsis.com/view/NISX20251114_0003403546)
- **무역과 노동 기준·환경.** MIT 14.54의 "세계화 논쟁"과 KOM 12장 "무역정책 논쟁". — [MIT 14.54](https://ocw.mit.edu/courses/14-54-international-trade-fall-2016/pages/syllabus/); [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009)

#### 한국 자료(장별)
| 장 | 자료 | 확인 상태 |
|---|---|---|
| 1, 4 | UN Comtrade HS 품목별 수출입(RCA, 그루벨–로이드) | 설계 그대로 |
| 3, 11 | 한국은행 산업연관표: 2024년 연장표(2026-09-21), 2020년 실측표가 기준 | KDI 요약으로 발표일·수치 확인. 33부문 분류와 국산·수입 구분표의 공표 형식은 미확인 |
| 5 | CEPII 거리 자료, 산업연관표의 국내 지출 몫 λ | 설계 그대로 |
| 6, 11 | 관세청 수출입무역통계(대미 철강 HS 72~73, 2019년 일본산 규제 품목) | 관세청 통계 URL과 품목 코드 표는 이번에 확인 못 함 |
| 6 | 2025년 대미 자동차 수출 단가와 물량(관세청) | 연습 제안, 미확인 |
| 9 | KOSIS 기업특성별 무역통계 | 설계 그대로 |
| 10 | 전국사업체조사 시군구×산업 종사자, 대중국 수입 증가 | 설계 그대로 |

### Inferences

#### 장별로 2026년 교재가 더해야 할 것
- **1장.** 유지. 본문은 2×2와 DFS 연속체로 충분하다. Eaton–Kortum(2002)은 5장에서 무역 탄력성 θ의 미시적 기초로 쓰고, 1장의 '다시 나온다'에 5장을 적는다. 자급과 무역을 오간 역사 사례(일본 1859년)는 Chinn–Irwin도 같은 방식으로 쓰므로 설계가 표준과 맞는다.
- **2장, 3장.** 유지. 3장의 고용표 연습에는 2024년 연장표(취업자 유발 몫 22.2%)를 기준값으로 적는다.
- **4장.** 유지. 외부 규모의 경제(반도체 클러스터 같은 산업 집적)는 KOM이 한 장을 쓰지만, 단면에서는 4장의 깨지는 예(Krugman 1991, 균형 곡면의 접힘)로 충분하다. 새 장은 필요 없다.
- **5장.** 유지하되 계산을 바꾼다. (a) EK(2002)로 θ의 의미를 세운다. (b) Head–Mayer(2014)의 '요리책' 절차(고정효과, PPML, 국내 교역 포함)를 측정 체크리스트로 쓴다. (c) ACR 공식 다음에 구조 중력의 반사실 계산('hat algebra')을 코드로 둔다. 예를 들어 한미 15% 관세와 2026년 122조 10%가 한국의 국내 지출 몫과 후생을 얼마나 바꾸는가. hat algebra의 원 논문 서지(Dekle–Eaton–Kortum)는 이번에 확인하지 못했다.
- **6장.** 가장 크게 고친다. 질문을 "큰 나라는 관세로 이득을 볼 수 있는가"로 두되, 증거를 2018~19년(ARW 2019, Fajgelbaum et al. 2020, Cavallo et al. 2021)과 2025~26년(Gopinath–Neiman 2025, Cavallo–Llamas–Vazquez 2025)의 비교로 바꾼다. 이 장이 가르칠 '고정한 값'의 예가 둘 생긴다. 첫째, 명목 관세율(27.4%)과 실효 관세율(14.1%)의 차이다. 모형의 t는 실효 관세율이어야 한다. 둘째, 국경 전가율 94%는 교역조건 이득이 거의 없다는 뜻이고, 이것이 6장의 반증 조건("전가가 완전하면 교역조건 이득은 0")을 2025년 자료로 다시 시험한다. 정책 메모 연습은 "122조 10%가 만료되고 301조로 바뀔 때 한국 수출의 실효 관세율"로 바꿀 수 있다. 법적 근거(IEEPA 판결, 122조의 150일)는 시기 칸에 적는다.
- **7장.** 유지하되 두 가지를 더한다. (a) 협정의 두 번째 기능, 곧 불확실성의 제거(Handley–Limão 2017, Pierce–Schott 2016). 반복 게임의 처벌이 믿을 만한가라는 장의 질문에 "협정이 없을 때 생기는 것은 관세만이 아니라 관세의 분산"이라는 답을 더한다. (b) 2025년의 양자 합의(한미 15%와 투자 약정)를 최혜국 대우 바깥의 협정으로 놓고, 상호주의와 최혜국 대우가 교역조건 외부효과를 없앤다는 Bagwell–Staiger의 결론이 무엇을 고정했는지 묻는다. WTO 상소기구의 현재 상태는 이번에 확인하지 못했다(Gaps).
- **8장.** 유지.
- **9장.** 위치를 옮기고(아래 제안), Bernard et al.(2018)의 사실(수출 기업이 곧 수입 기업, 상위 기업 집중)을 상태 칸의 값으로 둔다. 해외 조달은 새 장으로 넘긴다.
- **10장.** 유지하되 Caliendo–Dvorkin–Parro(2019)를 계산 칸의 확장으로 넣는다. 지역의 손실(ADH)과 나라 전체의 이득이 같은 모형에서 함께 나온다는 것이 이 장의 양손잡이 결과("무역과 임금")를 경제 전체로 넓힌다. 한국의 중국 수입 노출은 미국과 방향이 다를 수 있으므로(한국은 대중국 중간재 수출국), 연습에서 수출 노출과 수입 노출을 함께 재게 한다. 한국에 대한 수치는 이번에 확인하지 못했다.
- **11장.** 유지하되 '경제 안보'를 같은 장의 마지막 절로 더한다. 2019년 일본 규제의 날짜(7월 4일, 8월 28일, 2023년 3월 23일)가 사건 연구의 창을 정한다. 반증 조건(대체가 없다면 하류 산출이 투입 몫만큼 준다)은 그대로 쓴다. 미국의 반도체 수출 통제와 232조 조사 대상(로봇·산업 기계, 의약품, 항공기)은 같은 절의 시기 칸에 둔다. 다만 이것을 독립 장으로 세울 근거, 곧 둘 이상의 선도 강의가 경제 안보를 한 단원으로 가르친다는 증거는 찾지 못했다.

#### 새 장 두 개
- **새 장 A. 생산의 이동: 해외 조달과 다국적 기업.** 근거: KOM 8장, Chinn–Irwin 6장, MIT 14.54, MIT 14.581(둘 이상의 교재와 강의에서 되풀이). 바꾸는 한 가지: 설계 전체가 "노동과 자본은 나라 사이를 옮기지 않는다"(바꾸는 한 가지의 정의)로 고정했다. 이 장은 그 고정 가운데 자본과 기술을 움직인다(노동 이민은 노동경제학과 나눈다). 모형 후보: 근접성과 집중의 교환(수출 대 현지 생산), 기업 생산성에 따른 수출·FDI 선택(Melitz의 확장). 이 모형의 원 논문 서지(Helpman–Melitz–Yeaple 2004 등)는 이번에 확인하지 못했다. 한국 사례: 3,500억 달러 대미 투자 약정과 관세의 교환. 자료: 한국수출입은행 해외직접투자 통계(미확인).
- **새 장 B. 산업정책.** 근거: KOM 11장, Chinn–Irwin 9장, Juhász–Lane–Rodrik(2024 ARE). 바꾸는 한 가지: 6장의 정부는 교역조건을 위해, 8장의 정부는 기부를 위해 관세를 골랐다. 이 장의 정부는 동태적 외부효과(학습, 집적)를 위해 산업을 고른다. 증거: Lane(2025 QJE)의 1973년 중화학공업화 설계, Juhász(2018 AER)의 나폴레옹 봉쇄. 양손잡이: 보호는 학습의 경로로 장기 생산성을 올리고, 자원 배분 왜곡과 포획의 경로로 내린다. 정하는 조건은 학습 외부효과의 크기와 정책의 종료 규칙(실적 조건)이다. 한국 자료가 직접 증거가 되는 드문 장이다. 경제사 12장(한국: 어느 모형이 어느 시기에 맞는가)과 개발경제학과의 분업을 6.1절 표에 적어야 한다.

#### 제안 목차 (11장 → 13장)
1. 비교우위 (유지)
2. 특정 요소와 나라 안의 분배 (유지)
3. 요소 부존과 요소 가격 (유지)
4. 수확 체증과 다양성 (유지)
5. 중력과 무역 비용 (유지. EK, Head–Mayer, 구조 중력의 반사실 계산을 더한다)
6. 이질적 기업 (현 9장을 앞당긴다. 기대는 장은 4, 5장뿐이고 현 10, 11장이 이 장을 가리키므로 순서가 깨지지 않는다. 5장의 ACR 공식과 이 장의 긴장(ACR 대 Melitz–Redding)이 붙는다)
7. 생산의 이동: 해외 조달과 다국적 기업 (새 장 A)
8. 관세와 교역조건 (현 6장, 2025~26년 증거로 고친다)
9. 무역 협정 (현 7장, 불확실성과 양자 합의를 더한다)
10. 보호의 정치경제 (현 8장)
11. 산업정책 (새 장 B)
12. 조정의 시간 (현 10장, CDP 2019를 더한다)
13. 공급망, 부가가치 무역, 경제 안보 (현 11장을 넓힌다)

장 수를 늘리지 않는 대안: 새 장 A를 6장(이질적 기업)의 후반으로 접고, 새 장 B만 더해 12장으로 한다. 그 경우 6장의 '바꾸는 한 가지'가 둘이 되어 원칙 2(한 가지만 바꾼다)를 어긴다는 비용이 있다.

### Gaps
- Gopinath–Neiman(2025)의 수치는 NBER Digest의 요약이고, 본문 표는 대조하지 않았다. 한국에 대한 국가별 전가율이 논문에 있는지 확인하지 못했다.
- 122조 관세의 2026년 7월 만료 뒤 301조 관세(10~12.5%, 60개 경제)는 단일 2차 출처뿐이다. 연방 관보(인용된 91 FR 47318)로 확인해야 한다. IEEPA 판결 뒤 한국의 상호관세 15%가 법적으로 어떻게 되었는지(122조 10%로 대체되었는지, 한미 합의의 관세 조항이 어떤 근거로 남는지)는 확인하지 못했다.
- 미국의 2022년 10월 반도체 수출 통제, 한국의 공급망 안정화 기본법, Clayton–Maggiori–Schreger의 지경학 틀은 이번에 서지와 날짜를 확인하지 못했다.
- OECD TiVA의 한국 수치(총수출 대비 국내 부가가치)는 확인하지 못했다.
- 관세청 수출입무역통계의 접근 경로와 HS 코드 표, 한국은행 산업연관표 33부문 분류의 존재는 확인하지 못했다.
- WTO 상소기구의 2019년 12월 이후 기능 정지와 2026년 현재 상태는 확인하지 못했다.
- Grossman–Helpman(1994), Broda–Weinstein(2006), Trefler(1995), Bernhofen–Brown(2004)의 서지는 이번에 다시 대조하지 않았다.

### 빠진 주제 (요약)
- 2025~26년 미국 관세의 실효 관세율·전가율과 IEEPA 판결(6장에 넣는다)
- 다국적 기업·해외 조달·자본과 기술의 이동(새 장)
- 산업정책과 한국의 중화학공업화(새 장)
- 무역 정책 불확실성(7장에 넣는다)
- 경제 안보와 수출 통제(11장을 넓힌다)
- 구조 중력의 반사실 계산과 EK 모형(5장에 넣는다)

### 고칠 장 (요약)
- 6장: 2025~26년 증거와 명목·실효 관세율의 구분, 한국의 15% 합의
- 9장: 6장 자리로 옮긴다
- 5장, 7장, 10장, 11장: 위의 확장
- 장 수: 11 → 13(대안 12)

---

## 권 12. 국제금융론 (현재 12장)

### Takeaway
설계는 표준 학부 교재(KOM 13~22장)의 자산 접근, 장기·단기, 고정환율 위기, 통화 동맹, 금융 세계화를 모형 단위로 다시 짰고, Uribe–Schmitt-Grohé의 금융 마찰(급정지, 담보 제약)과 최근 연구(DCP, 세계 금융 사이클, 환율 단절)를 이미 넣었다. 인용한 2010년대 이후 논문의 서지는 확인한 범위에서 맞다. 빠진 것은 두 가지다. (1) 달러 유동성: 무위험 이자율 평가의 괴리, 외환 스와프 시장, 중앙은행 통화 스와프(한국은 2008년 300억 달러, 2020년 600억 달러). 한국의 외환 위기 경험과 2025~26년의 정책(국민연금 외환 스와프 650억 달러, 한시적 외화지준 부리, 외환건전성부담금 면제)이 모두 이 칸이다. (2) 외환보유액, 외환 개입, 자본 흐름 관리. KOM 18장과 Uribe–Schmitt-Grohé 10장이 한 장씩 쓰는데, 설계는 연습 문제로만 다룬다. 국제수지·국제투자대조표 회계는 1장 앞머리에 넣으면 된다. 2026년의 자료(원/달러 월평균 6월 1,527원→10월 1,338원, 경상수지 월 600억 달러 수준, 기준금리 7~8월 인상, 7월 6일 24시간 외환시장, WGBI 편입)는 장마다 시기 칸을 새로 쓸 재료다. 제안: 12장 → 14장.

### Cited Findings

#### 1장. 경상수지는 시점 간 선택이다
- Uribe–Schmitt-Grohé 2장은 개방 부존 경제에서 정상·비정상 소득 충격과 "경상수지의 시점 간 접근의 검정"을 다루고, 3장에서 자본을, 4장에서 정상화 장치(부채 탄력적 금리 등)를 다룬다. 설계 1장의 근거와 반증(β(1+r*) = 1의 단위근, Schmitt-Grohé–Uribe 2003)이 이 차례와 맞는다. — [PUP TOC](https://assets.press.princeton.edu/chapters/c11032.pdf)
- KOM 13장 "국민소득 계정과 국제수지"와 LSE EC339의 첫 주제 "국제수지"는 회계를 먼저 둔다. — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [LSE EC339](https://www.lse.ac.uk/resources/calendar2026-2027/courseGuides/EC/2026_EC339.htm)
- **한국 경상수지(ECOS 301Y013, 연간, 백만 달러, 2026-11-19 조회).** 2016년 97,923.7, 2019년 59,676.1, 2022년 23,238.4, 2023년 32,530.2, 2024년 99,973.5, 2025년 123,053.8. 2026년 월별(원계열): 1월 13,259.1, 3월 37,928.4, 6월 49,730.4, 9월 61,457.5. 9월의 상품수지는 62,750. 계절조정 계열(301Y017, SA000)의 2025년 월 값은 8,670~11,102였고 2026년 9월은 58,559.8이다. — [ECOS](https://ecos.bok.or.kr/) (OpenAPI 301Y013, 301Y017)
- 국제투자대조표(IIP)는 ECOS 311Y001(분기·연간), 통화별 IIP는 311Y003(연간)이다. — [ECOS](https://ecos.bok.or.kr/) (OpenAPI 항목 목록)

#### 2장. 환율은 자산 가격이다
- 위험 프리미엄의 구조: Engel, "Exchange Rates, Interest Rates, and the Risk Premium," *AER* 106(2):436–474 (2016) [확인] — [DOI](https://doi.org/10.1257/aer.20121365); 캐리 트레이드와 통화 폭락: Brunnermeier, Nagel and Pedersen, *NBER Macroeconomics Annual* 23:313–348 (2008) [확인] — [DOI](https://doi.org/10.1086/593088); 경기 역행적 통화 위험 프리미엄: Lustig, Roussanov and Verdelhan, *JFE* 111(3):527–553 (2014) [확인] — [DOI](https://doi.org/10.1016/j.jfineco.2013.12.005).
- **한국 외환시장 구조의 변화.** 원/달러 거래는 2026년 7월 6일 오전 6시부터 24시간 체제(월요일 6시~토요일 6시)가 되었다. 이전에는 오전 9시부터 다음 날 오전 2시까지였다. 종가와 매매기준율의 기준 시각은 당분간 오후 3시 30분을 유지한다. — [뉴시스 2026-07-16](https://www.newsis.com/view/NISX20260716_0003712703). 역외원화결제시스템은 2027년 1월 본운영 예정이고, 외국 금융기관(RFI)은 지난해 말 71개라는 보도가 있다(검색 요약). — [파이낸셜뉴스 2026-07-05](https://www.fnnews.com/news/202607050652161806)
- 한국 국고채는 2026년 4월부터 11월까지 8개월에 걸쳐 FTSE 세계국채지수(WGBI)에 단계적으로 편입되고 있고(검색 요약), 편입 열흘 만에 6.9조 원이 유입되었다는 보도가 있다. — [뉴시스 2026-04-10](https://www.newsis.com/view/NISX20260410_0003586755)
- **원/달러 월평균(ECOS 731Y004, 매매기준율).** 2022년 9월 1,391.59, 10월 1,426.66, 11월 1,364.10. 2024년 12월 1,434.42. 2025년 1월 1,455.79, 6월 1,366.95, 12월 1,467.40. 2026년 3월 1,486.64, 6월 1,527.30, 8월 1,406.30, 10월 1,337.66. 연평균 2021년 1,144.42, 2022년 1,291.95, 2024년 1,363.98, 2025년 1,422.22. — [ECOS](https://ecos.bok.or.kr/) (OpenAPI 731Y004; 일별은 731Y001)

#### 3장. 장기의 환율과 구매력 평가
- Engel–Rogers 1996, Rogoff 1996, Balassa 1964, Samuelson 1964. [설계 인용, 재확인 안 함] Uribe–Schmitt-Grohé 8장 "비교역재와 실질환율"이 같은 주제를 정량 모형으로 다룬다. — [PUP TOC](https://assets.press.princeton.edu/chapters/c11032.pdf)

#### 4장. 오버슈팅
- Dornbusch 1976, Mussa 1986, Eichenbaum–Evans 1995, Blanchard–Kahn 1980. [설계 인용, 재확인 안 함]

#### 5장. 환율은 예측되는가
- 설계 인용 확인: Meese and Rogoff, *JIE* 14(1–2):3–24 (1983) [확인] — [DOI](https://doi.org/10.1016/0022-1996(83)90017-x); Engel and West, "Exchange Rates and Fundamentals," *JPE* 113(3):485–517 (2005) [확인] — [DOI](https://doi.org/10.1086/429137).
- 환율 단절을 일반균형에서 금융 충격(UIP 편차)으로 설명한 기준 모형: Itskhoki and Mukhin, "Exchange Rate Disconnect in General Equilibrium," *JPE* 129(8):2183–2232 (2021). [확인] — [DOI](https://doi.org/10.1086/714447)

#### 6장. 평가절하와 무역수지
- 설계 인용 확인: Gopinath, Boz, Casas, Díez, Gourinchas and Plagborg-Møller, "Dominant Currency Paradigm," *AER* 110(3):677–719 (2020). [확인] — [DOI](https://doi.org/10.1257/aer.20171201)
- 2026년의 자료: 2026년 6월 원화가 월평균 1,527원으로 약했던 시기와 9월 경상수지 614억 달러가 겹친다(ECOS). 수량·가격의 분해는 이 장의 연습이 맡는다. 원인(반도체 가격, 물량)은 이번에 확인하지 못했다. — [ECOS](https://ecos.bok.or.kr/)

#### 7장. 1997년: 고정환율과 투기적 공격
- Krugman 1979, Flood–Garber 1984, Obstfeld 1996, Morris–Shin 1998, Hellwig 2002, Kraay 2003, Corsetti–Pesenti–Roubini 1999, Radelet–Sachs 1998. [설계 인용, 재확인 안 함] Uribe–Schmitt-Grohé 11장 "정책 신뢰와 국제수지 위기"가 같은 주제다. — [PUP TOC](https://assets.press.princeton.edu/chapters/c11032.pdf)

#### 8장. 트릴레마를 측정한다
- 세계 금융 사이클의 측정: Miranda-Agrippino and Rey, "U.S. Monetary Policy and the Global Financial Cycle," *REStud* 87(6):2754–2776 (2020). [확인] — [DOI](https://doi.org/10.1093/restud/rdaa019). Rey(2013, Jackson Hole)와 Obstfeld–Ostry–Qureshi(2019). [설계 인용, 재확인 안 함]
- **2022년 강달러와 한국.** 원/달러 월평균은 2022년 3월 1,221.03에서 10월 1,426.66으로 올랐다. 외환보유액(월말)은 2021년 12월 4,631억 달러에서 2022년 10월 4,140억 달러로 줄었고, 2022년 12월 4,232억 달러였다. — [ECOS](https://ecos.bok.or.kr/) (731Y004, 732Y001 항목 99 합계)
- **2026년.** 한국은행 기준금리는 2025년 5월부터 2026년 6월까지 2.50%였고, 2026년 7월 2.75%, 8월부터 10월까지 3.00%다. — [ECOS](https://ecos.bok.or.kr/) (722Y001 항목 0101000). 미국 FOMC는 2025년 10월 29일 목표 범위를 3.75~4.00%로 내리고, 보유 증권 축소를 12월 1일에 끝내기로 했다. — [연준 2025-10-29](https://www.federalreserve.gov/newsevents/pressreleases/monetary20251029a.htm). 2025년 12월의 연준 목표 범위는 3.50~3.75%였다는 보도가 있다. — [뉴시스 2025-12-19](https://www.newsis.com/view/NISX20251219_0003448311)

#### 9장. 통화 동맹
- Mundell 1961, Blanchard–Katz 1992, Nakamura–Steinsson 2014, Ilzetzki–Mendoza–Végh 2013. [설계 인용, 재확인 안 함]
- Chinn–Irwin의 마지막 장은 "유로 지역 위기"다. Uribe–Schmitt-Grohé 13장은 국가 부도(이튼–거소비츠 모형)를 다룬다. — [Schweitzer 목록](https://www.schweitzer-online.de/en/buch/Chinn/International-Economics/9781009397704/A70912395/); [PUP TOC](https://assets.press.princeton.edu/chapters/c11032.pdf)

#### 10장. 자본 유입의 급정지
- 설계 인용 확인: Calvo, "Capital Flows and Capital-Market Crises: The Simple Economics of Sudden Stops," *Journal of Applied Economics* 1(1):35–54 (1998) [확인] — [DOI](https://doi.org/10.1080/15140326.1998.12040516); Mendoza, "Sudden Stops, Financial Crises, and Leverage," *AER* 100(5):1941–1966 (2010) [확인] — [DOI](https://doi.org/10.1257/aer.100.5.1941); Bianchi, "Overborrowing and Systemic Externalities in the Business Cycle," *AER* 101(7):3400–3426 (2011) [확인] — [DOI](https://doi.org/10.1257/aer.101.7.3400); Forbes and Warnock, "Capital Flow Waves," *JIE* 88(2):235–251 (2012) [확인] — [DOI](https://doi.org/10.1016/j.jinteco.2012.03.006).
- MIT 14.454 7강의 필수 문헌은 Lorenzoni(2014, 국제 금융위기)와 Caballero–Krishnamurthy(2006)다. — [MIT OCW 14.454](https://ocw.mit.edu/courses/14-454-economic-crises-spring-2026/pages/readings/)

#### 11장. 서로 다른 대차대조표
- Céspedes–Chang–Velasco 2004, Aguiar 2005, Bleakley–Cowan 2008. [설계 인용, 재확인 안 함] 2008년 원/달러는 8월 1,042원에서 11월 1,390원(설계, ECOS).

#### 12장. 나라 사이의 전염
- Eisenberg and Noe, "Systemic Risk in Financial Systems," *Management Science* 47(2):236–249 (2001). [확인] — [DOI](https://doi.org/10.1287/mnsc.47.2.236.9835). Van Rijckeghem–Weder 2001, Kaminsky–Reinhart 2000. [설계 인용, 재확인 안 함]
- 달러 조달과 글로벌 은행의 대출: Ivashina, Scharfstein and Stein, "Dollar Funding and the Lending Behavior of Global Banks," *QJE* 130(3):1241–1281 (2015). [확인] — [DOI](https://doi.org/10.1093/qje/qjv017)

#### 설계에 없는 주제의 근거
- **무위험 이자율 평가(CIP)의 괴리.** Du, Tepper and Verdelhan, "Deviations from Covered Interest Rate Parity," *JF* 73(3):915–957 (2018). [확인] — [DOI](https://doi.org/10.1111/jofi.12620)
- **중앙은행 통화 스와프.** 연준은 2008년 10월 29일 브라질, 멕시코, 한국, 싱가포르 중앙은행과 각 300억 달러 한도의 스와프를 승인했다(2009년 4월 30일 만료). — [연준 2008-10-29](https://www.federalreserve.gov/newsevents/pressreleases/monetary20081029b.htm). 2020년 3월 19일에는 호주, 브라질, 한국, 멕시코, 싱가포르, 스웨덴과 각 600억 달러, 덴마크, 노르웨이, 뉴질랜드와 각 300억 달러 스와프를 최소 6개월 기한으로 열었다. — [연준 2020-03-19](https://www.federalreserve.gov/newsevents/pressreleases/monetary20200319b.htm). 효과의 측정: Bahaj and Reis, "Central Bank Swap Lines: Evidence on the Effects of the Lender of Last Resort," *REStud* 89(4):1654–1693 (2022) [확인] — [DOI](https://doi.org/10.1093/restud/rdab074); 선택의 기준: Aizenman and Pasricha, "Selective Swap Arrangements and the Global Financial Crisis," *IREF* 19(3):353–365 (2010) [확인] — [DOI](https://doi.org/10.1016/j.iref.2009.10.009).
- **국민연금과 한국은행의 외환 스와프.** 2022년 9월 100억 달러로 시작해 2023년 4월 350억, 2024년 6월 500억, 2024년 12월 650억 달러로 늘었고, 2025년 12월 15일 같은 650억 달러로 2026년 말까지 연장되었다. 국민연금이 해외 자산을 살 달러를 외환보유액에서 빌리고 나중에 돌려주는 방식이다(검색 요약). — [파이낸셜뉴스 2025-12-15](https://www.fnnews.com/news/202512151831035437)
- **2025~26년 한국의 외환 조치.** 한국은행은 임시 금융통화위원회에서 '한시적 외화지준 부리'를 의결했다고 2025년 12월 19일 밝혔다. 2026년 1~6월에 금융기관의 외화예금 초과지급준비금에 연준 정책금리 목표 범위를 기준으로 이자를 주며, 해외 운용 자금을 국내로 들여 환율을 진정시키는 것이 목적이다. 같은 때 기획재정부는 비예금성 외화부채에 매기는 외환건전성부담금을 2026년 1~6월 면제했고(한국은행 추정 해외 조달 비용 약 10bp 인하), 선물환포지션 제도의 조정을 예고했다. — [뉴시스 2025-12-19](https://www.newsis.com/view/NISX20251219_0003448311)
- **외환보유액(ECOS 732Y001, 월말, 항목 99 합계).** 2008년 3월 2,642억 달러→11월 2,005억 달러. 2021년 10월 4,692억 달러(조회 구간의 최고). 2022년 10월 4,140억 달러. 2026년 1월 4,259억, 7월 4,279억, 10월 4,432억 달러. — [ECOS](https://ecos.bok.or.kr/)
- **외환보유액과 자본 흐름 관리의 이론과 증거.** Obstfeld, Shambaugh and Taylor, "Financial Stability, the Trilemma, and International Reserves," *AEJ: Macro* 2(2):57–94 (2010) [확인] — [DOI](https://doi.org/10.1257/mac.2.2.57); Bruno and Shin, "Assessing Macroprudential Policies: Case of South Korea," *Scandinavian Journal of Economics* 116(1):128–157 (2014) [확인] — [DOI](https://doi.org/10.1111/sjoe.12037); Farhi and Werning, "A Theory of Macroprudential Policies in the Presence of Nominal Rigidities," *Econometrica* 84(5):1645–1704 (2016) [확인] — [DOI](https://doi.org/10.3982/ecta11883). 교재: KOM 18장 "고정환율과 외환 개입", Uribe–Schmitt-Grohé 10장 "환율 정책과 자본 통제". — [Pearson](https://www.pearson.com/en-us/subject-catalog/p/international-economics-theory-and-policy/P200000005956/9780135767009); [PUP TOC](https://assets.press.princeton.edu/chapters/c11032.pdf)
- **달러의 지배와 스테이블코인.** 스테이블코인의 99% 넘게가 미국 달러 표시이고, 스테이블코인 시가총액 35억 달러 증가가 미 국채 금리 2.5~5bp 하락과 연관된다(환매 때 효과는 최대 세 배). BIS는 스테이블코인이 통화 주권, 자본 도피, 안전자산 시장의 헐값 매각 위험을 낳는다고 본다. — [BIS 연차보고서 2025 III장](https://www.bis.org/publ/arpdf/ar2025e3.htm)

#### 한국 자료(장별, ECOS 코드는 2026-11-19 OpenAPI로 표 이름 확인)
| 장 | 계열 | ECOS 표 코드 |
|---|---|---|
| 1 | 국제수지(연·월) / 경상수지 계절조정(월) / 지역별 경상수지 | 301Y013 / 301Y017 / 301Y015 |
| 1, 11 | 국제투자대조표 / 통화별 국제투자대조표 | 311Y001 / 311Y003 |
| 2~6, 8 | 주요국 통화의 대원화환율(일) / 같은 표(월·분기·연, 매매기준율 0000001) / 원/달러 시가·고가·저가·종가(일, 월) | 731Y001 / 731Y004 / 731Y003, 731Y006 |
| 7, 10, 12(새) | 외환보유액(금, SDR, IMF 포지션, 외환, 합계 99) | 732Y001 |
| 8 | 기준금리(0101000) | 722Y001 |
| 3, 8 | 통화량 M2(평잔·말잔, 2003년 10월 이후) | 161Y005, 161Y006, 161Y008 |
- 출처: [ECOS](https://ecos.bok.or.kr/) (OpenAPI StatisticItemList). 이전 M2 표(101Y001~101Y004)는 2004년 9월에 끝난다.

### Inferences

#### 장별로 2026년 교재가 더해야 할 것
- **1장.** 앞머리에 국제수지표와 국제투자대조표의 회계(경상수지 = 금융계정 + 오차, 저량과 유량, 평가 효과)를 둔다. KOM과 LSE가 첫 주제로 두고, 2026년 한국의 월 600억 달러 경상수지와 원화 강세가 함께 온 것을 읽으려면 그 회계가 필요하다. 연습의 "과잉 저축인가" 단락에 2024~26년 값을 넣는다. 평가 효과의 기준 논문(Gourinchas–Rey 등)은 이번에 확인하지 못했다.
- **2장.** 시기 칸에 한국 외환시장의 구조(2026년 7월 6일 24시간 거래, 종가 기준 15시 30분, WGBI 편입)를 적는다. 위험 프리미엄 ρ를 넣는 결정적 가정의 단락에 Engel(2016)과 캐리 트레이드(Brunnermeier–Nagel–Pedersen 2008)를 둔다. UIP 회귀 연습에서 2026년 상반기의 원화 약세와 7~8월 금리 인상 뒤의 원화 강세를 함께 보게 한다. 원인 판단은 학생의 반증 계획서 몫이다.
- **3, 4장.** 유지.
- **5장.** Itskhoki–Mukhin(2021)을 긴장의 해소로 더한다. Engel–West의 "b가 1에 가깝다"와 Itskhoki–Mukhin의 "UIP 충격이 환율을 움직인다"는 단절의 두 설명이고, 무엇을 고정했는지가 다르다.
- **6장.** 유지. DCP 증거는 이미 있다. 2026년 경상수지 급증을 수량·가격 분해 연습의 새 대상으로 쓴다.
- **7장.** 유지.
- **8장.** Miranda-Agrippino–Rey(2020)를 '딜레마' 쪽 측정의 기준으로 넣는다. 2022년(보유액 4,631억→4,140억 달러)과 2026년(기준금리 2.50→3.00%)을 시기 칸의 한국 사례로 쓴다.
- **9장(통화 동맹).** 유로 위기를 쓰므로 국가 부도와 은행–국가의 악순환을 한 단락으로 넣는다(Chinn–Irwin, USG 13장). 한국과 거리가 멀어 독립 장은 두지 않는다.
- **10~12장.** 유지. 10장 연습의 외환 건전성 조치는 새 장(아래 B)으로 옮긴다.

#### 새 장 두 개
- **새 장 A. 달러 유동성: 무위험 이자율 평가의 괴리와 통화 스와프.** 바꾸는 한 가지: 2장은 같은 통화의 자금을 무한히 빌리고 빌려줄 수 있다고 고정했다(차익거래가 CIP를 맞춘다). 이 장은 달러 조달에 대차대조표 비용이 있다고 완화한다(DTV 2018). 모형: 은행의 대차대조표 제약 아래의 CIP 괴리와 그 괴리가 외국 은행의 달러 대출을 줄이는 경로(Ivashina–Scharfstein–Stein 2015). 정책: 중앙은행 통화 스와프는 나라 단위의 최종 대부자다(Bahaj–Reis 2022). 증거와 한국 사례: 2008년 10월 29일 300억 달러와 2020년 3월 19일 600억 달러 스와프의 발표 효과(사건 연구), 국민연금 외환 스와프(2022~26), 2026년 상반기 외화지준 부리. 외환보유액의 저점(2008년 11월 2,005억 달러)을 함께 놓는다. 화폐금융론 6장(최종 대부자)과 같은 구조가 나라 단위로 다시 나온다. 선도 강의가 이 주제를 독립 단원으로 둔다는 증거는 약하다(MIT 14.454는 다루지 않음). 근거는 한국 관련성이고, 그 점을 설계에 적어야 한다.
- **새 장 B. 외환보유액, 외환 개입, 자본 흐름 관리.** 근거: KOM 18장, Uribe–Schmitt-Grohé 10장(둘 이상의 교재). 바꾸는 한 가지: 10장의 나라는 차입 한도를 바깥에서 받았다. 이 장의 정부는 보유액을 쌓고(자기 보험), 개입하고, 외화부채에 부담금을 매긴다. 모형: 금전적 외부효과에 대한 교정세(Bianchi 2011)와 총수요 외부효과(Farhi–Werning 2016), 보유액의 자기 보험 가치(Obstfeld–Shambaugh–Taylor 2010). 증거: 한국의 2010년대 거시건전성 외환 조치(Bruno–Shin 2014). 시기: 외환건전성부담금의 2026년 상반기 면제처럼 같은 수단이 반대 방향으로 쓰이는 때. 연습: ECOS 732Y001로 보유액을 단기 외채로 나눈 비율.

#### 제안 목차 (12장 → 14장)
1. 경상수지는 시점 간 선택이다 (국제수지·국제투자대조표 회계를 앞머리에 더한다)
2. 환율은 자산 가격이다 (외환시장 구조와 위험 프리미엄을 더한다)
3. 장기의 환율과 구매력 평가
4. 오버슈팅
5. 환율은 예측되는가 (Itskhoki–Mukhin을 더한다)
6. 평가절하와 무역수지
7. 1997년: 고정환율과 투기적 공격
8. 트릴레마를 측정한다
9. 달러 유동성: 무위험 이자율 평가의 괴리와 통화 스와프 (새 장 A)
10. 통화 동맹 (현 9장. 국가 부도와 은행–국가 악순환을 한 단락 더한다)
11. 자본 유입의 급정지 (현 10장)
12. 외환보유액, 외환 개입, 자본 흐름 관리 (새 장 B)
13. 서로 다른 대차대조표 (현 11장)
14. 나라 사이의 전염 (현 12장)

장 수를 늘리지 않는 대안: 새 장 B를 현 10장(급정지)의 후반으로 접고, 새 장 A만 더해 13장으로 한다.

### Gaps
- 2026년 1~9월 경상수지 급증(월 133억→615억 달러)과 원화의 6월 약세·10월 강세의 원인은 확인하지 못했다. ECOS 값만 확인했다.
- Rey(2013, Jackson Hole), Obstfeld–Ostry–Qureshi(2019), Fama(1984), Glick–Rogoff(1995), Morris–Shin(1998), Lustig–Verdelhan(2007 AER 판), Jeanne–Rancière(학술지 판)의 서지는 이번에 대조하지 못했다(Crossref가 워킹페이퍼 판만 돌려주거나 한도에 걸렸다).
- IMF 통합 정책 틀(IPF, 2020)과 자본 흐름에 대한 IMF 제도적 견해(2012, 2022 개정)의 문서는 열지 못했다.
- 한국 선물환포지션 한도(2010)와 외환건전성부담금(2011)의 도입일, 현재 한도 수치는 확인하지 못했다.
- 한일 통화 스와프(2023년 재개)와 한미 스와프의 2021년 종료는 확인하지 못했다.
- 한국은행의 결제통화별 수출입 비중 최신 수치는 확인하지 못했다.
- 역외원화결제시스템 일정과 RFI 71개는 검색 요약뿐이다. WGBI 편입 일정도 검색 요약이다.
- ECOS sample 키는 한 번에 10행만 주므로 2021년 11월~2022년 9월 사이 보유액의 정확한 고점은 조회 구간 안의 값(2021년 10월 4,692억 달러)만 확인했다.

### 빠진 주제 (요약)
- CIP 괴리, 외환 스와프 시장, 중앙은행 통화 스와프, 국민연금 외환 스와프(새 장)
- 외환보유액·외환 개입·자본 흐름 관리(새 장)
- 국제수지·국제투자대조표 회계와 평가 효과(1장에 넣는다)
- 위험 프리미엄과 캐리 트레이드, 환율 단절의 일반균형 설명(2장, 5장에 넣는다)
- 한국 외환시장 구조(24시간 거래, WGBI)(2장 시기 칸)
- 국가 부도와 은행–국가 악순환(통화 동맹 장에 한 단락)

### 고칠 장 (요약)
- 1장, 2장, 5장, 8장: 위의 확장과 2022·2026년 한국 자료
- 10장 연습의 외환 건전성 조치를 새 장 B로 옮긴다
- 장 수: 12 → 14(대안 13)

---

## 권 13. 화폐금융론 (현재 12장)

### Takeaway
설계의 12장(위임된 감시→대차대조표 위험→금리 위험→인출의 다중 균형→전역 게임→예금 보장과 최종 대부자→도매 자금 인출→연결망 전염→서로 다른 차주→자본 규제→위기 예측→거시건전성)은 MIT 14.454와 Mishkin 8~12장의 위기·규제 부분을 넘어서고, 인용한 논문의 서지는 확인한 범위에서 모두 맞다. 빠진 것은 셋이다. (1) 통화정책의 운용 체계: 금리 회랑과 바닥 체제, 충분한 지급준비금, 양적 긴축의 종료(연준 2025년 12월 1일), 한국은행의 상설 기구(자금조정대출·예금은 2023년 이후 기준금리 ±0.5%p, 2022년까지 ±1%p)와 2025년 7월의 정례 RP 매입. Mishkin 15장이 한 장을 쓰고, 중급 거시 12장은 회랑의 개념만 준다. (2) 은행 아닌 화폐 발행자: 스테이블코인과 CBDC. 미국 GENIUS Act(2025-07-18 제정, OCC 최종 규칙 2026-10-21, 2027-01-18 시행), BIS 2025의 세 시험, 한국 디지털자산기본법(2026년 11월 현재 미통과). (3) 유동성 규제(LCR·NSFR)와 바젤 III 최종안의 2026년 미국 재제안. 한국 사례로는 2023년 7월 새마을금고 인출이 보호받는 예금에서 일어난 인출로서 4~6장의 반증 시험이 되고, 2025년 9월 1일 보호 한도 1억 원 상향이 6장의 정책 질문이 된다. 제안: 12장 → 14장.

### Cited Findings

#### 1장. 은행은 왜 있는가
- Diamond, "Financial Intermediation and Delegated Monitoring," *REStud* 51(3):393– (1984). [확인, 끝 쪽은 기록에 없음] — [DOI](https://doi.org/10.2307/2297430)
- MIT 14.454 3강의 필수 문헌은 Holmström–Tirole(1997, 신용 경색)이다. 은행 자본이 감시의 유인을 만든다는 모형으로, 1장(감시)과 10장(자본 규제)을 잇는다. — [MIT OCW 14.454](https://ocw.mit.edu/courses/14-454-economic-crises-spring-2026/pages/readings/). HT 1997의 학술지 서지는 이번에 대조하지 못했다.
- Mishkin 8장 "금융 구조의 경제학적 분석"이 같은 질문(왜 중개기관인가, 비대칭 정보)을 맡는다. — [Pearson Mishkin 13e](https://pearson.com/en-us/subject-catalog/p/economics-of-money-banking-and-financial-markets-the/P200000005989/9780136894094)

#### 2장. 대차대조표의 위험
- Khwaja–Mian 2008. [설계 인용, 재확인 안 함]

#### 3장. 금리 위험
- 설계 인용 확인: Drechsler, Savov and Schnabl, "The Deposits Channel of Monetary Policy," *QJE* 132(4):1819–1876 (2017) [확인] — [DOI](https://doi.org/10.1093/qje/qjx019); Jiang, Matvos, Piskorski and Seru, "Monetary Tightening and U.S. Bank Fragility in 2023: Mark-to-Market Losses and Uninsured Depositor Runs?" *JFE* 159:103899 (2024) [확인] — [DOI](https://doi.org/10.1016/j.jfineco.2024.103899). DSS(2021) "Banking on Deposits"의 학술지 판은 이번에 대조하지 못했다.
- **실리콘밸리은행(연준 검토 보고서, 2023-04-28).** 2022년 말 예금의 약 94%가 보호 한도를 넘었다. 자산은 2019~2021년에 710억 달러에서 2,110억 달러 넘게 늘었다. 2023년 3월 8일 증권 매각과 증자 계획을 발표했고, 3월 9일 400억 달러 넘는 예금이 빠졌으며, 경영진은 다음 날 1,000억 달러가 더 빠질 것으로 예상했다. 캘리포니아 금융보호혁신국이 3월 10일 은행을 폐쇄했다. 보고서의 네 결론은 이사회와 경영진의 위험 관리 실패, 감독 당국의 취약성 과소 평가, 감독 대응의 지연, 2019년 맞춤형 규제(EGRRCPA 후속)의 기준 완화다. — [연준 SVB 검토 PDF](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)
- 사건의 정리: Metrick, "The Failure of Silicon Valley Bank and the Panic of 2023," *JEP* 38(1):133–152 (2024). [확인] — [DOI](https://doi.org/10.1257/jep.38.1.133)

#### 4장. 인출 사태는 균형이다
- 설계 인용 확인: Diamond and Dybvig, *JPE* 91(3):401–419 (1983). [확인] — [DOI](https://doi.org/10.1086/261155). Iyer–Puri 2012의 학술지 판은 이번에 대조하지 못했다(Crossref는 SSRN 판만 돌려줌).
- **2023년 7월 새마을금고.** 행정안전부의 2023년 상반기 영업실적(2023-08-31): 6월 말 총자산 290.7조 원, 총수신 259.4조 원(2022년 말 대비 8.0조 원 증가), 총대출 196.5조 원, 연체율 5.41%(기업대출 8.34%, 가계대출 1.57%), 상반기 순손실 1,236억 원, 순자본비율 8.29%. — [금융위원회 게시 부처합동 보도자료](https://www.fsc.go.kr/no010101/80662?curPage=1). 7월 한 달의 자금 이탈은 보도마다 다르다. 머니투데이는 8월에 10조 원 넘게, 9월에 17조 원이라고 보도했다(검색 요약). 정부 대응단은 7월 6일 오후부터 인출이 둔화했고 7일 인출이 전날보다 약 1조 원 줄었다고 밝혔다(검색 요약). — [머니투데이 2023-09-07](https://www.mt.co.kr/economy/2023/09/07/2023090616123929817); [머니투데이 2023-08-20](https://www.mt.co.kr/finance/2023/08/20/2023081810551717028)

#### 5장. 인출 사태는 언제 일어나는가
- 설계 인용 확인: Goldstein and Pauzner, *JF* 60(3):1293–1327 (2005). [확인] — [DOI](https://doi.org/10.1111/j.1540-6261.2005.00762.x)
- 정보의 확산 속도: Cookson, Fox, Gil-Bazo, Imbet and Schiller, "Social Media as a Bank Run Catalyst," *JFE* 176:104218 (2025). [확인] — [DOI](https://doi.org/10.1016/j.jfineco.2025.104218). 연준 보고서도 SVB의 인출이 "소셜 미디어에 힘입어" 조직적으로 일어났다고 적었다. — [연준 SVB 검토 PDF](https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf)

#### 6장. 예금 보장과 최종 대부자
- **예금자 보호 한도 1억 원.** 2025년 1월 21일 예금자보호법 개정으로 보호 한도를 1억 원 이상의 범위에서 대통령령에 정하게 했고, 6개 시행령 개정안이 2025년 7월 22일 국무회의를 통과해 2025년 9월 1일부터 금융회사별 1인당 원금과 이자 합계 1억 원까지 보호한다. 2001년 이후 24년 만의 상향이다. 상호금융(신협, 농협, 수협, 산림조합, 새마을금고)의 한도도 같이 1억 원이 되었다(검색 요약). — [금융위원회 보도자료 PDF](https://files-scs.pstatic.net/2025/07/30/Em6t0Xer4S/250722(보도자료)%20’25.9.1일부터%20예금을%201억원까지%20보호합니다.pdf); [금융위원회](https://www.fsc.go.kr/edu/news/85077)
- 연준의 SVB 대응(BTFP, 시스템 위험 예외)의 날짜와 내용은 이번에 1차 자료로 확인하지 못했다.
- Bagehot 1873, Merton 1977, Richardson–Troost 2009, Calomiris–Jaremski 2019. [설계 인용, 재확인 안 함]

#### 7장. 도매 자금의 인출과 헐값 매각
- 설계 인용 확인: Brunnermeier and Pedersen, "Market Liquidity and Funding Liquidity," *RFS* 22(6):2201–2238 (2009) [확인] — [DOI](https://doi.org/10.1093/rfs/hhn098); Gorton and Metrick, "Securitized Banking and the Run on Repo," *JFE* 104(3):425–451 (2012) [확인] — [DOI](https://doi.org/10.1016/j.jfineco.2011.03.016).
- **머니마켓펀드 인출.** Schmidt, Timmermann and Wermers, "Runs on Money Market Mutual Funds," *AER* 106(9):2625–2657 (2016) [확인] — [DOI](https://doi.org/10.1257/aer.20140678); 2020년 3월: Li, Li, Macchiavelli and Zhou, "Liquidity Restrictions, Runs, and Central Bank Interventions: Evidence from Money Market Funds," *RFS* 34(11):5402–5437 (2021) [확인] — [DOI](https://doi.org/10.1093/rfs/hhab065).
- 레고랜드: 강원도중도개발공사의 특수목적회사 아이원제일차가 강원도 보증으로 발행한 ABCP가, 김진태 도지사의 개발공사 회생 계획 발표 뒤 부도 처리되었다(위키백과 토막글, 출처 보강 필요). — [위키백과: 레고랜드 사태](https://ko.wikipedia.org/wiki/레고랜드_사태)

#### 8장. 은행 사이의 전염
- 설계 인용 확인: Acemoglu, Ozdaglar and Tahbaz-Salehi, "Systemic Risk and Stability in Financial Networks," *AER* 105(2):564–608 (2015) [확인] — [DOI](https://doi.org/10.1257/aer.20130456); Eisenberg and Noe (2001) [확인] — [DOI](https://doi.org/10.1287/mnsc.47.2.236.9835).

#### 9장. 서로 다른 차주
- Kaplan–Moll–Violante 2018, Auclert 2019, Di Maggio et al. 2017. [설계 인용, 재확인 안 함]
- ECOS: 예금은행 수신금리(신규취급액) 121Y002, 예금은행 대출금리(신규취급액) 121Y006, 예금은행 대출금(말잔) 104Y016, 예금은행 총수신(평잔) 104Y014·(말잔) 104Y013. — [ECOS](https://ecos.bok.or.kr/) (OpenAPI 표 이름 확인)

#### 10장. 은행 자본 규제
- **바젤 III 최종안의 미국 재제안.** 연준, FDIC, OCC가 2026년 3월 19일 2023년 제안을 대체하는 완화된 재제안을 냈고, 의견 마감은 2026년 6월 18일이다. 연준은 범주 I·II 은행의 CET1 요구가 약 1.4% 늘어난다고 추정했고(CRS는 1.6%), 2023년 제안은 범주 I~IV 은행의 요구 자본을 9% 늘리는 안이었다(검색 요약). 최종 규칙이 나왔다는 보도는 찾지 못했다. — [CRS IN12680](https://www.everycrsreport.com/reports/IN12680.html)
- EU는 시장 위험(FRTB) 적용을 2027년 1월로 미루었다(검색 요약). — [European Commission](https://finance.ec.europa.eu/publications/commission-adopts-temporary-adjustments-basel-iii-market-risk-rules-safeguard-eu-banks_en)
- 한국: 금융당국은 2020년 코로나19 대응으로 바젤 III 최종안(신용 위험)을 조기 시행했고, 조기 도입을 신청하지 않은 SC, 씨티, 카카오뱅크, 케이뱅크는 2023년 1월부터 시행하게 되었다(검색 요약). — [뉴스핌 2020-06-26](https://newspim.com/news/view/20200626000793)
- 위기의 산출 손실과 자본: Jordà–Richter–Schularick–Taylor 2021, Laeven–Valencia 2013, Admati et al. 2013, Aiyar–Calomiris–Wieladek 2014, Jiménez et al. 2012. [설계 인용, 재확인 안 함]

#### 11장. 위기는 예측되는가
- 설계 인용 확인: Schularick and Taylor, *AER* 102(2):1029–1061 (2012) [확인] — [DOI](https://doi.org/10.1257/aer.102.2.1029); Greenwood, Hanson, Shleifer and Sørensen, "Predictable Financial Crises," *JF* 77(2):863–921 (2022) [확인] — [DOI](https://doi.org/10.1111/jofi.13105); Baron, Verner and Xiong, "Banking Crises without Panics," *QJE* 136(1):51–113 (2021) [확인] — [DOI](https://doi.org/10.1093/qje/qjaa034).

#### 12장. 거시건전성 규제
- Geanakoplos 2010, Adrian–Shin 2010, Lorenzoni 2008, Jiménez et al. 2017, Igan–Kang 2011. [설계 인용, 재확인 안 함]

#### 설계에 없는 주제의 근거
- **통화정책 운용 체계.** Mishkin 15장 "통화정책 수단", 16장 "통화정책 운용: 전략과 전술". — [Pearson Mishkin 13e](https://pearson.com/en-us/subject-catalog/p/economics-of-money-banking-and-financial-markets-the/P200000005989/9780136894094). 연준 교육 자료와 JEE의 비판(Ihrig–Wolla 2022, "R.I.P. Money Multiplier" 2021)은 충분한 지급준비금 체제로 교과서를 고치라고 요구했다. — [canon_fields.md가 인용한 FEDS 2020-092](https://www.federalreserve.gov/econres/feds/lets-close-the-gap-revising-teaching-materials-to-reflect-how-the-federal-reserve-implements-monetary-policy.htm). FOMC는 2025년 10월 29일 보유 증권 축소(양적 긴축)를 12월 1일에 끝내기로 했다. — [연준 2025-10-29](https://www.federalreserve.gov/newsevents/pressreleases/monetary20251029a.htm)
- **한국은행의 금리 회랑(ECOS 722Y001, 연 값).** 자금조정대출 금리(0104000)와 자금조정예금 금리(0105000)는 2016~2019년, 2021년, 2022년에 기준금리 ±1.0%p였다(예: 2022년 4.25/3.25/2.25). 2020년에는 ±0.5%p(1.00/0.50/0.00)였고, 2023년(4.00/3.50/3.00), 2024년(3.50/3.00/2.50), 2025년(3.00/2.50/2.00)과 2026년 10월(3.50/3.00/2.50)은 ±0.5%p다. — [ECOS](https://ecos.bok.or.kr/) (722Y001 항목 0101000, 0104000, 0105000)
- **한국은행 공개시장운영 개편(2025-06-26 발표).** 2025년 7월 10일부터 매주 화요일 14일 만기 정례 RP 매입을 시작해, 매주 목요일 7일 만기 RP 매각과 함께 양방향 RP 운영을 한다. 대상 증권에 산업금융채권, 중소기업금융채권, 수출입금융채권을 더했다. 이유는 초과 유동성 축소와 수요의 불확실성 증가, 중앙은행 차입의 낙인 효과 완화다. — [아시아경제 영문 2025-06-26](https://www.asiae.co.kr/en/article/2025062610003602074). 장기 RP 매입과 대기성 RP 매입은 2025년 4월 검토 대상으로 언급되었고, 도입 여부는 확인하지 못했다(검색 요약). — [이투데이](https://www.etoday.co.kr/news/view/2466971). 2024년 12월 계엄 직후의 RP 매매 대상 확대 조치는 2025년 2월 28일 종료되었다(기사 제목). — [아시아경제 영문 2025-02-26](https://www.asiae.co.kr/en/article/2025022614183294900)
- **스테이블코인: 미국.** GENIUS Act는 2025년 7월 18일 제정되었다. OCC는 2026년 2월 25일 시행 규칙을 제안했고(의견 마감 5월 1일), 2026년 10월 21일 최종 규칙(Bulletin 2026-50, 12 CFR Part 15 신설; 준비자산, 상환, 위험 관리, 수탁, 자본)을 냈으며 2027년 1월 18일 시행한다. 법의 시행일은 제정 후 18개월(2027-01-18)과 최종 규칙 후 120일 가운데 이른 날이다(검색 요약). — [The Block 2026-10-21](https://theblock.co/news/regulation/2026-10-21-occ-final-rule-implementing-trump-signed-genius-act-421470); [Dechert](https://docs.dechert.com/view/0354334/2/)
- **스테이블코인: BIS의 평가.** BIS 연차보고서 2025 III장 "차세대 통화·금융 체계"(2025-06-29)는 통화 체계의 세 시험으로 단일성(액면 결제, 중앙은행 지급준비금에서의 최종 결제), 탄력성(대규모 지급을 위한 유연한 공급), 무결성(사기·불법 거래 방지)을 두고, 스테이블코인은 세 시험 모두에서 성적이 나쁘다고 결론지었다. 대안으로 토큰화된 지급준비금, 상업은행 예금, 국채를 한 원장에 두는 '통합 원장'과 Project Agorá(7개 관할, 43개 기관)를 제시했다. — [BIS AER 2025 III](https://www.bis.org/publ/arpdf/ar2025e3.htm)
- **스테이블코인: 한국.** 2026년 11월 현재 디지털자산기본법은 국회를 통과하지 못했다. 정부는 2026년 7월 '경제성장전략'에서 하반기 입법을 밝혔고, 9월에 여당 발의안 5건의 통합과 정부안 조율이 보도되었으며, 발행 주체(은행 지분 51% 요건)와 거래소 대주주 지분 제한이 쟁점이었다(검색 요약). — [다음/연합 2026-07-18](https://v.daum.net/v/20260718090003105); [파이낸셜뉴스 2026-06-11](https://www.fnnews.com/news/202606111638150741). 2026년 11월 2일 금융위원회 가상자산과장은 법제화를 "최대한 신속히" 추진하고, 스테이블코인 유통과 지급결제는 전자금융거래법 등의 개정을 함께 검토하며, '2단계 법' 논의가 시작되었다고 말했다. — [비즈워치 2026-11-02](https://news.bizwatch.co.kr/article/finance/2026/11/02/0050)
- **CBDC의 이론.** Keister and Sanches, "Should Central Banks Issue Digital Currency?" *REStud* 90(1):404–431 (2023) [확인] — [DOI](https://doi.org/10.1093/restud/rdac017); Andolfatto, "Assessing the Impact of Central Bank Digital Currency on Private Banks," *Economic Journal* 131(634):525–540 (2021) [확인] — [DOI](https://doi.org/10.1093/ej/ueaa073); Fernández-Villaverde, Sanches, Schilling and Uhlig, "Central Bank Digital Currency: Central Banking for All?" *Review of Economic Dynamics* 41:225–242 (2021) [확인] — [DOI](https://doi.org/10.1016/j.red.2020.12.004).

#### 한국 자료(장별)
| 장 | 자료 | 상태 |
|---|---|---|
| 1, 2 | ECOS 자금순환표, 금융감독원 FISIS(자기자본비율, 예대율) | 설계 그대로. 자금순환표 표 코드 미확인 |
| 3, 9 | ECOS 121Y002(수신금리 신규), 121Y006(대출금리 신규), 722Y001(기준금리) | 표 이름 확인 |
| 4~6 | 행안부 새마을금고 영업실적(2023-08-31), 예금보험공사 연차보고서, ECOS 상호저축은행 수신 | 새마을금고 수치 확인, 나머지 설계 그대로 |
| 6 | 보호 한도 1억 원(2025-09-01) | 확인 |
| 7(새) | ECOS 722Y001 자금조정대출·예금 금리, 한국은행 공개시장운영 자료 | 금리 확인, 지급준비금 잔액 표 코드 미확인 |
| 7 | ECOS CP 91일, 회사채 AA−, 국고채 3년 | 설계 그대로, 코드 미확인 |
| 9 | ECOS M2 161Y005·161Y006·161Y008, 예금은행 총수신 104Y013·104Y014, 대출금 104Y016 | 표 이름 확인. '예금은행 대차대조표' 단일 표의 코드는 찾지 못함 |
| 11 | BIS 신용 대 GDP 갭 | 설계 그대로 |

- 2026년 9월 M2(말잔, 원계열, 161Y008 항목 BBGA00)의 값은 4,258,975.1이다(단위는 십억 원으로 보이나 API 응답의 단위 필드를 확인하지 않았다). — [ECOS](https://ecos.bok.or.kr/)

### Inferences

#### 장별로 2026년 교재가 더해야 할 것
- **1장.** Holmström–Tirole(1997)을 '다시 나온다'가 아니라 본문의 두 번째 모형으로 둔다. Diamond(1984)는 은행이 왜 감시하는지를, HT는 은행 자본이 왜 감시의 담보인지를 말하고, 이것이 10장의 자본 규제와 이어진다. MIT 14.454가 HT를 필수로 둔다.
- **2장.** 유지.
- **3장.** SVB 수치(94%, 710억→2,110억 달러, 3월 9일 400억+, 3월 10일 예상 1,000억)를 상태 칸의 값으로 쓴다. Metrick(2024 JEP)을 학생이 먼저 읽을 사건 정리로 둔다.
- **4장.** 2023년 7월 새마을금고를 한국 사례의 두 번째로 더한다. 이 사례는 반증 시험으로 쓸모가 크다. 새마을금고 예금은 예금보험공사가 아니라 중앙회가 5천만 원까지 보장했는데도 인출이 일어났다. 보장이 있으면 인출 균형이 없어진다는 6장의 결론은 "보장의 신뢰"를 고정했다는 것을 이 사례가 드러낸다. 연체율 5.41%는 기초 여건(5장의 θ)이 나빴다는 증거이기도 하므로, 흑점인가 기초 여건인가의 조건문 단락 연습에 2011년 저축은행보다 나은 재료다. 인출 규모는 10~17조 원으로 보도가 엇갈리므로, 연습에서 그 차이를 측정의 문제로 다루게 한다.
- **5장.** Cookson et al.(2025)을 증거에 더한다. 사적 신호의 정밀도(σ)뿐 아니라 신호가 퍼지는 속도가 결정적 가정이라는 것을 보여 준다.
- **6장.** 2025년 9월 1일 한도 1억 원을 정책 질문의 중심에 둔다(설계의 정책 메모 연습과 같다). 상호금융에도 같이 적용된 사실이 새마을금고 사례(4장)와 이어진다. 연준의 2023년 대응(BTFP, 시스템 위험 예외)을 최종 대부자의 현대판으로 넣되, 날짜와 내용은 1차 자료로 확인한 뒤 쓴다.
- **7장(현).** 머니마켓펀드 인출(Schmidt–Timmermann–Wermers 2016; Li et al. 2021)과 2020년 3월을 더한다. 레고랜드는 2022년 9~12월의 신용 스프레드로 그대로 쓰되, 날짜(강원도 발표, ABCP 부도, 정부의 '50조 원+α' 대책)는 1차 자료로 확인해야 한다. 금융경제학 12장(같은 자산을 든 기관들)과 헐값 매각이 겹치므로 공통 규약 6.1절 표에 "헐값 매각" 행을 더해 증명(화폐금융론 7장)과 측정(금융경제학 12장)의 몫을 나눈다.
- **8, 9, 11, 12장.** 유지. 11장의 연습에 2023~24년 부동산 PF를 '신용 증가 없이 온 손실'의 후보로 더할 수 있다(태영건설 워크아웃의 날짜와 규모는 미확인).
- **10장.** 유동성 규제(LCR, NSFR)를 자본 규제와 나란히 둔다. SVB 보고서가 맞춤형 규제의 완화를 결론의 하나로 들었으므로 '시기' 칸이 생긴다. 바젤 III 최종안은 "2023년 미국 제안(요구 자본 +9%)→2026년 3월 재제안(+1.4~1.6%)"을 규제의 숨은 축(k)이 정치적으로 움직인 예로 쓴다.

#### 새 장 두 개
- **새 장 A. 중앙은행의 대차대조표: 금리 회랑, 바닥 체제, 양적 긴축.** 바꾸는 한 가지: 중급 거시 12장은 "지급준비금 시장은 즉시 청산되고(A7) 중앙은행은 정책금리에서 지급준비금 수요를 맞춘다"고 고정했다. 이 장은 지급준비금 수요곡선의 모양(희소 구간과 풍부 구간)을 드러내고, 회랑 체제와 바닥 체제를 같은 그림의 두 구간으로 보인다. 근거: Mishkin 15장, 연준 교육 자료와 JEE의 교과서 비판(canon_fields.md). 한국 자료: 자금조정대출·예금 금리의 폭이 ±1%p에서 ±0.5%p로 좁아진 것(ECOS 722Y001), 2025년 7월 10일 정례 RP 매입. 미국 자료: 2025년 12월 1일 양적 긴축 종료. 양손잡이: 지급준비금을 많이 공급하면 금리 통제와 결제의 안정이라는 경로로 위기를 줄이고, 중앙은행 대차대조표의 금리 위험과 시장 기능의 약화라는 경로로 비용을 낸다. 위치는 6장(최종 대부자) 바로 뒤다. 최종 대부자의 대출이 지급준비금을 늘리는 순간이 이 장의 출발점이기 때문이다. 지급준비금 수요곡선을 추정한 연준 논문(Afonso et al., Lopez-Salido–Vissing-Jorgensen)의 서지는 이번에 확인하지 못했다.
- **새 장 B. 은행 아닌 화폐: 스테이블코인과 중앙은행 디지털 화폐.** 바꾸는 한 가지: 이 책의 화폐는 은행 예금이었다(중급 거시 12장). 이 장은 은행이 아닌 발행자가 단기 국채를 담보로 화폐를 만드는 경우를 더한다. 모형: 담보가 안전해도 상환 약속이 순차 지급이면 인출이 균형일 수 있다(4장의 구조). 상환을 위해 국채를 팔면 7장의 헐값 매각이 국채 시장에서 다시 나온다(BIS의 경고). 액면에서 벗어나는 것이 BIS의 '단일성' 실패다. CBDC 쪽은 예금이 중앙은행으로 옮겨 갈 때 은행 대출이 줄어드는가(Keister–Sanches 2023; Andolfatto 2021; Fernández-Villaverde et al. 2021). 제도: GENIUS Act(2025)와 OCC 최종 규칙(2026, 2027년 시행), 한국 디지털자산기본법(미통과)과 발행 주체 쟁점. 정책 메모 연습: "원화 스테이블코인의 발행을 은행에 한정하는 조건과 그렇지 않을 때의 권고". 위치는 현 7장(도매 자금과 헐값 매각) 뒤다. 머니마켓펀드와 같은 인출 구조이기 때문이다. 선도 강의계획서에서 이 주제를 독립 단원으로 두는 증거는 찾지 못했고(MIT 14.454에는 없음), Mishkin 13판(2021)에도 독립 장이 없다. 근거는 2025~26년 제도 변화와 BIS의 체계적 평가다.

#### 제안 목차 (12장 → 14장)
1. 은행은 왜 있는가 (Holmström–Tirole을 더한다)
2. 대차대조표의 위험
3. 금리 위험 (SVB 수치를 값으로 쓴다)
4. 인출 사태는 균형이다 (2023년 새마을금고를 더한다)
5. 인출 사태는 언제 일어나는가 (정보의 확산 속도를 더한다)
6. 예금 보장과 최종 대부자 (2025년 1억 원 한도)
7. 중앙은행의 대차대조표: 금리 회랑, 바닥 체제, 양적 긴축 (새 장 A)
8. 도매 자금의 인출과 헐값 매각 (현 7장, 머니마켓펀드와 2020년 3월을 더한다)
9. 은행 아닌 화폐: 스테이블코인과 중앙은행 디지털 화폐 (새 장 B)
10. 은행 사이의 전염 (현 8장)
11. 서로 다른 차주 (현 9장)
12. 은행 자본 규제와 유동성 규제 (현 10장, LCR·NSFR와 바젤 III 재제안을 더한다)
13. 위기는 예측되는가 (현 11장)
14. 거시건전성 규제 (현 12장)

장 수를 늘리지 않는 대안: 4장과 5장을 한 장(인출의 다중 균형과 그 선택)으로 합치고 새 장 B만 더한다. 다만 4·5장의 분리는 공통 규약의 긴장 '그' 균형을 맡기 위한 의도된 설계이므로(13-banking.md, 첫 판과 달라진 점), 합치면 그 긴장의 장이 약해진다.

### Gaps
- 한국은행 자금조정 금리 폭이 ±1%p에서 ±0.5%p로 좁아진 정확한 날짜는 확인하지 못했다(ECOS 연 값으로는 2022년 말과 2023년 말 사이). 2020년의 ±0.5%p가 언제 ±1%p로 돌아갔는지도 확인하지 못했다.
- 한국은행 Project 한강(예금 토큰 실거래 시험, 2025)의 일정과 2단계 보류 여부는 웹 검색 한도 때문에 확인하지 못했다.
- 2011년 저축은행 영업정지의 날짜와 대상, 2022년 레고랜드의 날짜(강원도 발표, ABCP 부도, 정부 대책), 2023년 12월 태영건설 워크아웃은 이번에 1차 자료로 확인하지 못했다.
- 새마을금고 2023년 7월 인출 규모는 10조~17조 원으로 보도가 엇갈리고 공식 수치를 찾지 못했다.
- 바젤 III 재제안과 GENIUS Act 시행 규칙의 세부는 법률사무소 자료와 보도의 검색 요약이다. 연방 관보 원문은 열지 않았다. 연준(Fed)의 GENIUS 시행 규칙 제안 여부도 확인하지 못했다.
- 한국의 FRTB 시행 일정, LCR·NSFR 현재 규제 비율은 확인하지 못했다.
- Holmström–Tirole(1997), DSS(2021), Iyer–Puri(2012), Gorton–Zhang("Taming Wildcat Stablecoins"), 지급준비금 수요곡선 논문들의 학술지 서지는 대조하지 못했다.
- 2023년 미국 BTFP와 시스템 위험 예외의 1차 자료(연준·FDIC 공동 발표)는 열지 않았다.

### 빠진 주제 (요약)
- 통화정책 운용 체계: 회랑 대 바닥, 충분한 지급준비금, 양적 긴축, 한국은행 상설 기구와 정례 RP(새 장)
- 스테이블코인과 CBDC, GENIUS Act, 한국 디지털자산기본법(새 장)
- 유동성 규제(LCR·NSFR)와 바젤 III 최종안의 2026년 미국 재제안(10장에 넣는다)
- 머니마켓펀드 인출과 2020년 3월(7장에 넣는다)
- 2023년 새마을금고 인출(4~6장의 한국 사례)
- 2025년 예금자 보호 한도 1억 원(6장의 정책 질문)
- 은행 자본과 감시의 모형(Holmström–Tirole, 1장)

### 고칠 장 (요약)
- 1장, 3장, 4장, 5장, 6장, 7장, 10장: 위의 확장
- 공통 규약 6.1절 표에 "헐값 매각" 행(화폐금융론 7장 대 금융경제학 12장)과 "스테이블코인·CBDC" 행을 더한다
- 장 수: 12 → 14(대안 13)

---

## 세 권을 합친 판단

### Takeaway
세 권의 제안을 모두 받으면 각론 세 권이 35장에서 41장이 되고, 전체는 22권 301장에서 22권 307장이 된다(작업과 권의 구조는 그대로). 대안만 받으면 +3장(304장)이다. 새 장 여섯 가운데 넷(무역의 다국적 기업과 산업정책, 국제금융의 외환 개입·자본 흐름 관리, 화폐금융의 통화정책 운용)은 둘 이상의 표준 교재나 강의가 한 장 이상을 쓴다는 근거가 있고, 둘(국제금융의 달러 유동성, 화폐금융의 스테이블코인)은 한국 관련성과 2025~26년 제도 변화가 근거다.

### Cited Findings
- 각론 교재의 장 수 규칙은 10~14장이다. — `docs/books/00-common.md` 3절(로컬 파일)
- 전체 22권 301장, 핵심 152장, 각론과 방법과 철학 149장. — `docs/books/00-common.md` 6.2절(로컬 파일)

### Inferences
- 세 권 모두 14장 상한 안에 든다(무역 13, 국제금융 14, 화폐금융 14).
- 새 장들은 모두 작업 7(심사와 답변)의 산출물에 맞는 정책 질문을 가진다. 관세의 실효율(무역 8장), 산업정책의 종료 규칙(무역 11장), 외화지준 부리와 부담금 면제(국제금융 9·12장), 바닥 체제의 비용(화폐금융 7장), 원화 스테이블코인의 발행 주체(화폐금융 9장).
- 권 사이의 참조가 새로 생기므로(국제금융 9장 ↔ 화폐금융 6·7장, 화폐금융 9장 ↔ 국제금융의 달러 지배와 BIS의 통화 주권 논점, 무역 11장 ↔ 경제사 12장·개발경제학) `tools/check_works.py`의 참조 검사를 다시 돌려야 한다. 세 권 모두 작업 7에 있고 기대는 장이 작업 4·5 안이므로 새 어긋남은 생기지 않을 것으로 보이지만, 확인은 하지 않았다.

### Gaps
- 제안한 장 수 변경이 `docs/textbook-plan.md`와 사이트 자료(`books.js`, `curriculum.js`)에 주는 영향은 검토하지 않았다.
