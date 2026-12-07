# 권 17 개발경제학 · 권 18 환경경제학 · 권 21 경제사: 장마다 담아야 할 것과 목차 수정안 (2026-11-19 기준)

**조사 방법과 검증 수준.** 세 권의 설계 파일(`docs/books/17-development.md`, `18-environmental.md`, `21-history.md`)의 목차와 장별 다섯 항목을 먼저 읽었다. 판(edition) 확인은 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_fields.md`와 `docs/next-series.md` 4.2절을 그대로 따랐고 다시 하지 않았다. 논문 서지(저자, 연도, 학술지, 권(호), 쪽, DOI)는 2026-11-19에 Crossref API로 하나씩 대조했다. 아래에서 DOI 링크가 붙은 서지는 그 대조를 통과한 것이다. **[서지 미검증]**은 Crossref에서 학술지판을 찾지 못한 것, **[내용 미검증]**은 서지는 맞지만 그 수치나 결론을 이번에 원문으로 다시 읽지 못한 것이다(대개 초록 수준의 표준 요약). 조사 도중 세션 전체의 웹 검색 한도(200회, 모든 에이전트 공유)가 소진되었다. 그래서 Stanford·Berkeley·Harvard·Yale·UC Davis·Northwestern 강의계획서와 한국 대학 강의계획서는 열지 못했다(각 Gaps 참조). 열어 본 강의계획서와 목차는 MIT OCW 14.73·14.74·14.771·14.42, LSE EC307·EH101, 출판사의 목차 페이지(Todaro–Smith 13판, de Janvry–Sadoulet 2판, Ashraf–Weil 4판, Tietenberg–Lewis 12판), Reed College의 Kolstad–Netusil 3판 장별 읽기 목록이다.

---

## 0. 선도 강좌와 교재는 무엇을 어떤 순서로 가르치는가

### Takeaway
개발경제학 강좌는 MIT 14.73·14.74·14.771과 LSE EC307 모두 빈곤 함정에서 출발한다. 그 뒤 인적자본(교육·건강), 가계와 성별, 토지, 저축·보험·신용, 그리고 국가(조세·부패·거버넌스) 순으로 간다. 설계에 없는 '가계 안의 배분과 성별'과 '국가의 능력·조세·부패'는 열어 본 네 강좌 모두에 있다. 환경경제학 교재(Kolstad–Netusil 3판, Tietenberg–Lewis 12판)는 외부효과, 비용편익분석과 가치 측정, 규제 수단, 기후 순서로 간다. 설계에 없는 '대기오염의 피해', '에너지 정책', '적응', '국경 조정과 경쟁력', '환경 정의'가 두 교재 모두에 장으로 있다. 경제사 강좌(LSE EH101)는 선도국(영국, 미국), 따라잡기(대륙 유럽), 따라잡기의 실패(라틴아메리카), 충격과 국제 제도(금본위제, IMF) 순으로 짠다. '따라잡기'는 설계에 장으로 없다.

### Cited Findings

#### 개발경제학
- **MIT 14.73 The Challenge of World Poverty (2011 봄, Banerjee·Duflo).** 주제 순서: Introduction, Consumption, Education, Health, Family, Insurance, Credit, Savings, Entrepreneurship, Political economy. 교재는 *Poor Economics*(2011)이다. — [MIT OCW 14.73 syllabus](https://ocw.mit.edu/courses/14-73-the-challenge-of-world-poverty-spring-2011/pages/syllabus/)
- **MIT 14.74 Foundations of Development Policy (2009 봄).** 순서: 빈곤의 악순환(1–2강), 영양과 생산성(3–4), 교육(5–8), 건강(라자스탄 사례, 9–12), 중간고사, 성차별(13), 가족 안의 협상(14), 발표, 토지(17–18), 저축(19–20), 보험(21), 신용시장(22–23), 공식·비공식 제도(24), 사회정책의 한계: 부패(25). — [MIT OCW 14.74 calendar](https://ocw.mit.edu/courses/14-74-foundations-of-development-policy-spring-2009/pages/calendar/)
- **MIT 14.771 Development Economics (대학원, 2021 가을, Duflo·Olken).** 순서: 서론, 빈곤 함정 이론, 졸업 프로그램(graduation programs), 행동 개발경제학(2회), 인적자본 이론, 교육 수요, 교육의 사적·사회적 수익, 교육 공급, 저축, 건강 수요(2회), 가족, 성별과 가족, 성별과 노동시장, 토지시장(2회), 공공재정(조세), 공공재정(3회), 노동(2회), 신용(2회). 복제 과제(replication)/연구 제안이 성적의 25%다(canon_fields). — [MIT OCW 14.771 calendar](https://ocw.mit.edu/courses/14-771-development-economics-fall-2021/pages/calendar/); [syllabus](https://ocw.mit.edu/courses/14-771-development-economics-fall-2021/pages/syllabus)
- **LSE EC307 Development Economics (Robin Burgess).** 순서: 성장, 불평등, 빈곤 함정, 노동시장, 자본시장, 교육, 건강, 성별, 공공서비스 전달, 조세, 국가의 역할, 거버넌스와 책임성, 분쟁, 금융 접근, 인프라, 무역, 기업과 시장, 에너지, 환경과 기후변화. 배경 교재는 *Poor Economics*와 Ray(1998)이다. 수업은 주로 학술지 논문으로 하고, 평가는 시험 100%다. — [LSE EC307 course guide 2026](https://www.lse.ac.uk/resources/calendar/courseGuides/EC/2026_EC307.htm)
- **Todaro–Smith 13판 15장.** 1 세계적 관점, 2 비교 개발, 3 고전 성장·개발 이론, 4 현대 모형, 5 빈곤·불평등, 6 인구, 7 도시화와 농촌–도시 이주, 8 인적자본, 9 농업 전환, 10 환경과 개발, 11 시장·국가·시민사회, 12 국제무역과 개발 전략, 13 국제수지·부채·금융위기, 14 해외 금융·투자·원조·분쟁, 15 개발 재정. — [Pearson UK](https://www.pearson.com/en-gb/subject-catalog/p/economic-development/P200000005609/9781292291192)
- **de Janvry–Sadoulet 2판 21장.** 1 지표, 2 개발의 현황, 3 사상사, **4 정책·사업의 영향 평가(부록: 영향 분석의 계량경제학)**, 5 빈곤과 취약성, 6 불평등, **7 국제무역과 공업화 전략**, 8 성장(거시), 9 환율 정책, 10 농가 경제, 11 인구, 12 노동과 이주, 13 빈곤층 금융, **14 사회 프로그램과 표적화**, 15 지속가능 개발과 환경, 16 공유자원과 협력, 17 인적자본, 18 농업, **19 원조와 그 효과**, 20 제도 혁신, **21 정치경제와 국가의 역할**. 2판이 새로 강조한 것: SDG, 불평등의 확대, 공공재로서의 건강, 사회보장으로서의 현금 이전, 탄소 거래. — [Routledge](https://www.routledge.com/Development-Economics-Theory-and-Practice/Janvry-Sadoulet/p/book/9780367456474)
- **Ashraf–Weil 4판 17장.** 1 설명할 사실, 2 분석 틀, 3 물적 자본, 4 인구와 성장, 5 미래 인구, 6 인적자본, 7 생산성 측정, 8 기술, 9 기술의 최전선, **10 효율성(Efficiency)**, 11 개방경제의 성장, 12 정부(식민 유산 확대), 13 소득 불평등(이동성 확대), 14 문화(지리의 지속 효과 확대), 15 지리·기후·자원, 16 지구 수준의 자원과 환경, 17 정리. — [Routledge](https://www.routledge.com/Economic-Growth/Ashraf-Weil/p/book/9781138504349)

#### 환경경제학
- **MIT 14.42 Environmental Policy and Economics (2011 봄, Allcott).** 주제: 대기·수질 규제를 강화할지 완화할지, 미국과 해외의 기후변화 비용, 환경 규제의 '바닥 경쟁', 지속가능 개발, 개도국 환경 문제의 차이, 석유와 자원의 고갈, 에너지 효율. 필수 교재는 Kolstad 2판(2010)이다. 수업 안에서 대기오염 배출권 시장을 모의실험하고, 문제 세트 7개 가운데 하나는 대기오염이 영아 사망을 일으키는지를 STATA로 검정하는 연습이다. — [MIT OCW 14.42 syllabus](https://ocw.mit.edu/courses/14-42-environmental-policy-and-economics-spring-2011/pages/syllabus/)
- **Kolstad–Netusil 3판(OUP 2026) 20장.** 1부(1 환경과 경제학, 2 규범 대 실증), 2부 '얼마의 환경 질이 바람직한가'(3 효율과 시장, 4 시장 실패, 5 사회적 선택, 6 환경 사업의 결정), 3부 '수요의 측정'(7 환경재 수요, 8 헤도닉, 9 가계 생산, 10 구성된 시장), 4부 '개인과 기업의 규제'(11 오염 규제, 12 배출 가격·부과금·세금, 13 재산권, 14 공간과 시간에 걸친 규제, 15 자발적 행동과 협약), 5부 '고급 주제'(16 역선택 아래의 규제, 17 감사·집행·도덕적 해이, 18 위험과 불확실성, **19 국제·지역 간 경쟁**, **20 환경·성장·혁신**). 장별 읽기에 Carleton–Greenstone(2022, SCC 갱신 지침), Clausing–Wolfram(2023, 국경 조정과 기후 클럽), Hsiang–Oliva–Walker(2019, 환경 피해의 분포), Pizer–Prest(2025, Circular A-4 할인), Stavins(2022, 세금 대 거래), Schmalensee–Stavins(2017), Gray–Shimshack(2011, 감시와 집행), Fowlie–Meeks(2021, 개도국 에너지 효율), Carson(2010, 환경 쿠즈네츠 곡선)이 있다. — [Reed College resource page](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
- **Tietenberg–Lewis 12판 20장.** 1 미래상, 2 재산권·외부효과, 3 비용편익분석, 4 가치 측정, 5 동태적 효율과 지속가능 개발, 6 고갈 자원, 7 오염 통제 개관, **8 고정 오염원의 지역 대기오염**, 9 수질, **10 독성 물질과 환경 정의**, 11~14 기후(11 도전의 성격, **12 에너지 정책**, 13 탄소 가격, **14 적응: 홍수·산불·물 부족**), **15 교통: 혼잡과 오염**, 16 생태계 서비스, 17 어업, 18 산림, 19 토지, 20 지속가능 개발. 12판의 새 내용: 기후 4장, 사회 정의, 순환경제, SCC 갱신. — [Routledge](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187)
- Brown EC1340(2021 가을)은 최적 기후·소비 경로를 푸는 문제로 강좌를 짜고 Nordhaus(2008)를 쓴다. — [Brown syllabus PDF](https://climate.watson.brown.edu/sites/default/files/syllabus-bank/Brown-EconOfGlobalWarming-MatthewTurner.pdf) (canon_fields에서 재인용)

#### 경제사
- **LSE EH101 The Internationalisation of Economic Growth, 1870 to the present day (Chris Minns).** 주제 순서: 최초의 선도국 영국과 19세기 말 국제경제에서의 역할, 후계 선도국 미국, 대륙 유럽의 따라잡기, 유리한 출발에도 따라잡지 못한 라틴아메리카, 큰 충격(전쟁, 부채 위기), 국제 경제 제도(금본위제, IMF), 기술 변화. 읽기: Allen VSI(2011), Floud·Humphries·Johnson 편 *Cambridge Economic History of Modern Britain* 2권(2014), Eichengreen *Globalizing Capital*(2008), O'Rourke–Williamson(1999), Jones·Frost·White *Coming Full Circle: An Economic History of the Pacific Rim*(1993), Blackford(1998). — [LSE EH101 course guide 2025](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2025_EH101.htm)
- LSE EH237(연구방법)은 자료 파일, 연구 일지, 사료 기반 과제 셋을 요구하고, Feinstein–Thomas, Hudson, Cunningham, Schneider(2020)를 읽힌다. LSE EH238(성장의 기원, 2026/27 휴강)은 Clark(2007), Clark(2014), Allen(2009)을 읽힌다. — [LSE EH237](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2026_EH237.htm); [LSE EH238](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2026_EH238.htm) (canon_fields에서 재인용)
- Persson–Sharp–Lampe 3판은 Cambridge에서 디지털판이 2025-10-02에 나왔다(ISBN 9781009614023). 목차는 페이지에 나오지 않았다. — [Cambridge Core](https://www.cambridge.org/core/product/identifier/9781009614023/type/book)
- Koyama–Rubin(2022)에는 지리, 제도, 문화, 인구, 식민주의 장이 있고, 왜 북서유럽이 먼저 부유해졌는가를 묻는다. — [Abbeys](https://www.abbeys.com.au/book/how-the-world-became-rich-the-historical-origins-of-economic-growth-9781509540235.do) (canon_fields 재인용. Mercatus 페이지는 이번에 403)

### Inferences
- 개발경제학에서 두 개 이상의 강좌와 교재에 반복되는데 설계에 없는 주제: (1) 가계 안의 배분과 성별(14.73, 14.74, 14.771에 3회, EC307), (2) 국가의 능력·조세·부패·거버넌스(14.73, 14.74, 14.771의 공공재정 4회, EC307의 3개 주제, dJS 21장, Todaro 11장), (3) 무역과 공업화 전략·산업정책(EC307, Todaro 12장, dJS 7장, Ashraf–Weil 11장), (4) 기업과 효율성·오배분(EC307의 '기업과 시장', Ashraf–Weil 10장), (5) 저축(14.73, 14.74, 14.771), (6) 사회 프로그램과 현금 이전·졸업 프로그램(14.771, dJS 14장), (7) 원조(Todaro 14장, dJS 19장), (8) 인구(Todaro 6장, dJS 11장, Ashraf–Weil 4~5장), (9) 환경·기후·에너지와 개발(EC307 두 주제, Todaro 10장, dJS 15~16장, Ashraf–Weil 15~16장), (10) 영향 평가 방법과 외부 타당성(dJS 4장, 14.771의 복제 과제).
- 환경경제학에서 두 교재 모두 장으로 두는데 설계에 없는 주제: 직접 규제(기준·기술 의무; Kolstad 11장, Tietenberg 7~8장), 비용편익분석과 통계적 생명의 가치(Kolstad 6·8장 읽기, Tietenberg 3장), 지역 대기오염(Tietenberg 8장, 14.42의 STATA 과제), 에너지 정책과 교통(Tietenberg 12·15장, 14.42), 적응(Tietenberg 14장), 국제 경쟁과 국경 조정(Kolstad 19장, 14.42의 '바닥 경쟁'), 환경과 성장·혁신(Kolstad 20장, Tietenberg 20장), 감시와 집행(Kolstad 17장), 환경 정의(Tietenberg 10장, Kolstad 6장 읽기).
- 경제사: EH101의 '따라잡기'와 '따라잡기의 실패'는 설계에 장으로 없다. 설계는 영국(3장)에서 세계화(5장)와 대공황(6장)으로 건너뛴다.

### Gaps
- 웹 검색 한도 소진으로 열지 못한 강좌: Stanford Econ 118·Econ 155, Berkeley Econ 171·172·113·115·125와 EEP 100(Berkeley 카탈로그 URL이 registrar로 넘어가고 Stanford ExploreCourses는 JS로만 렌더링되어 내용이 없었다), Harvard(질문에 나온 Ec 1340·1390·1661·1342), Yale, UC Davis ECN 110A/B(Clark), Northwestern(Mokyr), LSE 환경경제학 과목. 이 강좌들의 주제 순서는 이 노트에 없다. 위 결론은 MIT와 LSE의 두 강좌군과 출판사 목차에만 기댄다.
- 서울대·연세대·고려대의 경제발전론·환경경제학·경제사 강의계획서는 이번에도 찾지 못했다(canon_fields도 찾지 못했다).
- Koyama–Rubin과 Persson–Sharp–Lampe 3판의 장 목록은 출판사 페이지에서 확인하지 못했다.

---

## 권 17. 개발경제학 — 장마다 무엇이 들어가야 하는가

### Takeaway
설계의 13장은 '완전 시장(A5)을 푼다'는 한 가지 변화로 신용·보험·재산권·계약·연결망을 다룬다. 미시 개발경제학의 뼈대는 MIT·LSE 강좌와 잘 맞는다. 그러나 2026년 교재라면 꼭 있어야 할 세 축이 없다. (1) **오배분**(Hsieh–Klenow 2009): 5장의 '자본은 부를 따라간다'를 나라 전체의 TFP 손실로 옮기는 장이다. (2) **산업정책과 한국의 1973년 중화학공업화**: Lane(2025, *QJE* 140(3): 1683–1741)이 최종 출간되어 이제 표준 증거가 되었다. (3) **국가의 능력·조세·부패**. 또 성별·가계 안의 배분, 졸업 프로그램과 현금 이전, 외부 타당성이 장의 증거로만 흩어져 있다. 한국은 농지개혁(8장)과 정책금융(5장)으로만 나온다. 수출 진흥, 중화학공업화, 교육, 새마을운동, 원조 수원국에서 공여국으로의 이행이 빠져 있다. 13장을 16장으로 늘리는 안을 제안한다(최소안은 15장).

### Cited Findings

#### 1장. 나라 사이의 소득을 측정한다
- **현재 설계.** 구매력 평가와 시장 환율, 발라사–새뮤얼슨, ICP의 GEKS, 기준 연도, 야간 조명(Henderson, Storeygard and Weil 2012), Deaton–Heston(2010), 매디슨 2023과 ECOS를 다룬다.
- **담아야 할 것.**
  - 야간 조명 연구의 서지: Henderson, Storeygard and Weil (2012), *AER* 102(2): 994–1028. — [doi:10.1257/aer.102.2.994](https://doi.org/10.1257/aer.102.2.994)
  - 빈곤의 측정. 14.73의 둘째 주제가 '소비'이고, dJS 1장(지표)과 5장(빈곤과 취약성 분석)이 빈곤선, 빈곤율, 빈곤 갭, FGT 지수를 다룬다. 설계의 1장은 평균의 순위만 다루고 빈곤선을 다루지 않는다. — [MIT 14.73](https://ocw.mit.edu/courses/14-73-the-challenge-of-world-poverty-spring-2011/pages/syllabus/); [dJS 목차](https://www.routledge.com/Development-Economics-Theory-and-Practice/Janvry-Sadoulet/p/book/9780367456474)
  - 빈곤층의 생활을 기술하는 사실: Banerjee and Duflo (2007), "The Economic Lives of the Poor", *JEP* 21(1): 141–167. — [doi:10.1257/089533007780095556](https://doi.org/10.1257/089533007780095556)
  - 세계은행 국제 빈곤선을 2025년 6월에 2021년 PPP 기준 하루 3.00달러로 바꾼 일과 ICP 2021 결과는 1장의 '기준 연도' 숨은 축을 보여 주는 최신 사례다. **[내용 미검증: 이번 세션에서 세계은행 원문을 열지 못함]**
- **→ 제안.** 1장에 빈곤선과 FGT 지수의 절을 더한다. 빈곤선이 PPP 기준 연도에 따라 움직인다는 점이 이 장의 숨은 축과 같은 구조이므로 장을 늘리지 않고 넣을 수 있다.

#### 2장. 자본이 쌓이면 따라잡는가
- **현재 설계.** 솔로 수렴, 수렴 속도, 루카스의 역설, 발전 회계(Hall–Jones, Caselli), Young(1995), MRW, 한국의 투자율과 인구증가율.
- **담아야 할 것.**
  - Young (1995), "The Tyranny of Numbers", *QJE* 110(3): 641–680. — [doi:10.2307/2946695](https://doi.org/10.2307/2946695)
  - 같은 동아시아 성장을 요소 가격으로 다시 잰 쌍대 성장회계: Hsieh (2002), *AER* 92(3): 502–526. 설계는 이것을 경제사 12장에만 둔다. 2장의 반증 계획서 연습("한국의 성장은 대부분 요소 축적")의 직접 근거이므로 여기에 둔다. — [doi:10.1257/00028280260136372](https://doi.org/10.1257/00028280260136372)
  - 발전 회계의 표준 정리: Hsieh and Klenow (2010), "Development Accounting", *AEJ: Macro* 2(1): 207–223. — [doi:10.1257/mac.2.1.207](https://doi.org/10.1257/mac.2.1.207)
  - 남는 생산성 격차를 오배분으로 설명하는 경로(새 장 참조): Restuccia and Rogerson (2017), *JEP* 31(3): 151–174. — [doi:10.1257/jep.31.3.151](https://doi.org/10.1257/jep.31.3.151)
  - 설계가 인용한 Lucas(1990), Alfaro–Kalemli-Ozcan–Volosovych(2008), Hall–Jones(1999), Caselli(2005), MRW(1992)의 학술지 서지는 이번에 대조하지 않았다. **[서지 미검증]**
- **→ 제안.** 장을 유지한다. '남는 생산성'의 해소 경로를 3~4장(제도)과 새 오배분 장으로 둘로 나누어 예고한다.

#### 3장. 재산권이 투자를 정한다
- **현재 설계.** πf′(k) = r, Besley(1995), Goldstein–Udry(2008), Galiani–Schargrodsky(2010), 1950년 농지개혁.
- **담아야 할 것.** 14.74(17–18강)와 14.771(16–17강)이 모두 토지시장을 두 회씩 다루므로 이 장의 비중은 맞다. — [14.74](https://ocw.mit.edu/courses/14-74-foundations-of-development-policy-spring-2009/pages/calendar/); [14.771](https://ocw.mit.edu/courses/14-771-development-economics-fall-2021/pages/calendar/)
  - 설계의 세 논문 서지는 이번에 Crossref로 대조하지 않았다. **[서지 미검증]**
- **→ 제안.** 유지한다. 한국 농지개혁은 8장에 모으고, 이 장에서는 '등록된 권리'의 사례로만 짧게 둔다.

#### 4장. 제도의 값은 역사가 정했다
- **현재 설계.** AJR(2001)과 Albouy(2012), 약한 도구변수 추론, Dell(2010), Glaeser 외(2004), 남북한.
- **담아야 할 것.**
  - Acemoglu, Johnson and Robinson (2001), *AER* 91(5): 1369–1401. — [doi:10.1257/aer.91.5.1369](https://doi.org/10.1257/aer.91.5.1369)
  - Albouy (2012), *AER* 102(6): 3059–3076. — [doi:10.1257/aer.102.6.3059](https://doi.org/10.1257/aer.102.6.3059)
  - '제도 대 지리 대 무역'을 같은 도구변수 틀에서 겨룬 Rodrik, Subramanian and Trebbi (2004), *JEG* 9(2): 131–165. — [doi:10.1023/B:JOEG.0000031425.72248.85](https://doi.org/10.1023/b:joeg.0000031425.72248.85)
  - Glaeser, La Porta, Lopez-de-Silanes and Shleifer (2004), "Do Institutions Cause Growth?" 학술지판(*JEG* 9(3): 271–303)은 Crossref에서 SSRN판만 나왔다. **[서지 미검증: 쪽수]** — [SSRN doi:10.2139/ssrn.556370](https://doi.org/10.2139/ssrn.556370)
  - **반대 방향의 증거.** 수탈적 식민 경제가 장기적으로 오늘의 산업과 인프라를 남길 수도 있다. 네덜란드 자바의 강제 재배 제도(Cultivation System)의 설탕 공장 주변을 비교한 Dell and Olken (2020), *RES* 87(1): 164–203. '수탈 제도는 해롭다'는 결론의 결정적 가정을 시험하는 짝이다. — [doi:10.1093/restud/rdz017](https://doi.org/10.1093/restud/rdz017)
  - 제도 변화(민주화)가 성장에 미치는 효과를 패널로 추정한 Acemoglu, Naidu, Restrepo and Robinson (2019), *JPE* 127(1): 47–100. — [doi:10.1086/700936](https://doi.org/10.1086/700936)
  - 지속성 회귀의 공간 상관 비판: Kelly (2019), "The Standard Errors of Persistence", SSRN 작업논문(학술지판은 아래). Conley and Kelly (2025), *Journal of International Economics* 153: 104027. 설계는 이 비판을 경제사 8장에만 둔다. — [SSRN doi:10.2139/ssrn.3398303](https://doi.org/10.2139/ssrn.3398303); [doi:10.1016/j.jinteco.2024.104027](https://doi.org/10.1016/j.jinteco.2024.104027)
  - Ashraf–Weil 4판은 정부 장에서 식민 유산의 절을 확대했다. — [Routledge](https://www.routledge.com/Economic-Growth/Ashraf-Weil/p/book/9781138504349)
- **→ 제안.** 유지하되 '근거와 반증'에 Dell–Olken(2020)을 반대 방향의 증거로 더하고, Kelly의 공간 잡음 위약 검정을 경제사 8장과 같은 형식으로 여기에도 건다.

#### 5장. 신용이 없으면 자본은 부를 따라간다
- **현재 설계.** √k 기업, de Mel–McKenzie–Woodruff(2008)의 월 수익 약 5%, Banerjee–Duflo(2014), 한국 1970년대 정책금융.
- **담아야 할 것.**
  - de Mel, McKenzie and Woodruff (2008), *QJE* 123(4): 1329–1372. — [doi:10.1162/qjec.2008.123.4.1329](https://doi.org/10.1162/qjec.2008.123.4.1329)
  - 이 장의 결론('자본은 수익이 아니라 부를 따라간다')을 나라 전체로 합하면 오배분이다. 한계생산물이 같아지도록 재배분하면 중국 제조업 TFP가 30~50%, 인도는 40~60% 오른다는 추정(Hsieh and Klenow 2009, *QJE* 124(4): 1403–1448). **[내용 미검증: 초록 수치는 기억에 기댄 것]** — [doi:10.1162/qjec.2009.124.4.1403](https://doi.org/10.1162/qjec.2009.124.4.1403)
  - Banerjee and Duflo (2014), *RES* 81(2): 572–607. **[서지 미검증]**
- **→ 제안.** 유지한다. 이 장 바로 뒤에 오배분 장을 둔다(아래 '고칠 장').

#### 6장. 빌려주는 쪽은 빌리는 쪽을 보지 못한다
- **현재 설계.** Stiglitz–Weiss, de Meza–Webb, Ghatak(1999), Karlan–Zinman(2009), Giné–Karlan(2014). 소액금융 여섯 나라 실험은 연습에만 있다.
- **담아야 할 것(소액금융의 증거).**
  - Banerjee, Karlan and Zinman (2015), "Six Randomized Evaluations of Microcredit: Introduction and Further Steps", *AEJ: Applied* 7(1): 1–21. 여섯 나라(보스니아, 에티오피아, 인도, 멕시코, 몽골, 모로코)의 무작위 평가에서 효과는 대체로 작고 '변혁적이지 않다'는 결론이다. **[내용 미검증: 나라 목록과 결론은 기억에 기댄 것]** — [doi:10.1257/app.20140287](https://doi.org/10.1257/app.20140287)
  - Banerjee, Duflo, Glennerster and Kinnan (2015), "The Miracle of Microfinance?", *AEJ: Applied* 7(1): 22–53(하이데라바드). — [doi:10.1257/app.20130533](https://doi.org/10.1257/app.20130533)
  - 일곱 실험을 베이즈 위계 모형으로 합친 Meager (2019), *AEJ: Applied* 11(1): 57–91. 평균 효과는 작고, 꼬리의 이질성(이미 사업을 하던 가구)이 크다. 6장의 '위험 유형의 분포' 숨은 축을 자료로 보이는 연구이자 13장의 외부 타당성 문제의 본보기다. **[내용 미검증: 결론 요약]** — [doi:10.1257/app.20170299](https://doi.org/10.1257/app.20170299)
  - Stiglitz–Weiss(1981, *AER* 71(3): 393–410), Karlan–Zinman(2009, *Econometrica* 77(6): 1993–2008), Giné–Karlan(2014, *JDE* 107: 65–83). **[서지 미검증]**
- **→ 제안.** BKZ(2015)와 Meager(2019)를 연습이 아니라 이 장의 '증거' 칸으로 올린다. 질문의 시기 항목("1970년대 그라민 은행 이후")에 '2015년 여섯 실험 이후의 재평가'를 붙인다.

#### 7장. 보험이 없는 마을
- **현재 설계.** 완전 위험 분담 검정(Townsend 1994), 완충 저축(Deaton 1991), Fafchamps–Udry–Czukas(1998), Karlan 외(2014).
- **담아야 할 것.**
  - Townsend (1994), *Econometrica* 62(3): 539–591. — [doi:10.2307/2951659](https://doi.org/10.2307/2951659)
  - Karlan, Osei, Osei-Akoto and Udry (2014), *QJE* 129(2): 597–652. — [doi:10.1093/qje/qju002](https://doi.org/10.1093/qje/qju002)
  - **저축.** 14.73, 14.74, 14.771이 모두 저축을 따로 다룬다. 케냐에서 무이자 저축 계좌만 열어 준 실험(Dupas and Robinson 2013, *AEJ: Applied* 5(1): 163–192)은 저축 제약이 소기업 투자를 막는다는 증거다. — [doi:10.1257/app.5.1.163](https://doi.org/10.1257/app.5.1.163)
  - **송금과 모바일 머니.** 케냐 M-Pesa의 보급이 빈곤과 여성 가구주의 직업 선택에 준 장기 효과(Suri and Jack 2016, *Science* 354(6317): 1288–1292). 연결망 밖으로 위험 분담이 넓어지는 경로이므로 12장과도 잇는다. — [doi:10.1126/science.aah5309](https://doi.org/10.1126/science.aah5309)
- **→ 제안.** 장 제목을 '보험과 저축이 없는 마을'로 넓히고 저축 실험을 증거로 더한다. 행동경제학적 저축(약정 장치)은 행동경제학 권과 다시 나오는 곳으로 잇는다.

#### 8장. 소작 계약: 위험과 유인을 한 계약에 담는다
- **현재 설계.** Marshall, Cheung, Stiglitz(1974), Holmström–Milgrom 선형 계약, Shaban(1987), Banerjee–Gertler–Ghatak(2002), 1950년 농지개혁.
- **담아야 할 것(한국 농지개혁).**
  - Jeon and Kim (2000), "Land Reform, Income Redistribution, and Agricultural Production in Korea", *EDCC* 48(2): 253–268. — [doi:10.1086/452457](https://doi.org/10.1086/452457)
  - Kim and Lee (2024), "Land Reform, Human Capital Accumulation, and Structural Transformation", SSRN 작업논문. 농지개혁이 교육과 구조 전환에 준 효과를 다룬다(제목에서 확인. 초록은 SSRN 403으로 열지 못함). **[내용 미검증]** — [doi:10.2139/ssrn.4957825](https://doi.org/10.2139/ssrn.4957825)
  - Shaban(1987, *JPE* 95(5): 893–920), Banerjee–Gertler–Ghatak(2002, *JPE* 110(2): 239–280), Ban·Moon·Perkins, *Rural Development*(Harvard 1980). **[서지 미검증]**
- **→ 제안.** 유지한다. 한국 농지개혁을 이 장의 '시기' 칸이 아니라 '증거' 칸의 둘째 설계로 올린다(유상 매수·유상 분배, 분배 전 지주의 방매로 소작지가 줄어든 과정, 교육 확대). 수치는 『한국의 장기통계』와 농림부 자료로 채워야 한다(Gaps).

#### 9장. 떠나지 않는 농민: 이주와 구조 전환
- **현재 설계.** Lewis, Harris–Todaro, Gollin–Lagakos–Waugh(2014), Hamory 외(2021), Bryan–Chowdhury–Mobarak(2014), 한국의 농림어업 취업 비중.
- **담아야 할 것.**
  - Gollin, Lagakos and Waugh (2014), *QJE* 129(2): 939–993. — [doi:10.1093/qje/qjt056](https://doi.org/10.1093/qje/qjt056)
  - Hamory, Kleemans, Li and Miguel (2021), *JEEA* 19(3): 1522–1555. — [doi:10.1093/jeea/jvaa043](https://doi.org/10.1093/jeea/jvaa043)
  - Bryan, Chowdhury and Mobarak (2014), *Econometrica* 82(5): 1671–1748. — [doi:10.3982/ECTA10489](https://doi.org/10.3982/ecta10489)
  - 같은 방글라데시 실험을 일반균형 모형으로 확장해, 이주 보조금의 후생 이득이 이주 비용보다 이주의 비효용(disutility) 때문에 작을 수 있다고 본 Lagakos, Mobarak and Waugh (2023), *Econometrica* 91(3): 803–837. 9장의 '위험 설명 대 선택 설명'에 셋째 설명(선호)을 더한다. **[내용 미검증: 결론 요약]** — [doi:10.3982/ECTA15962](https://doi.org/10.3982/ecta15962)
  - 개관: Lagakos (2020), *JEP* 34(3): 174–192. — [doi:10.1257/jep.34.3.174](https://doi.org/10.1257/jep.34.3.174)
  - **구조 전환(거시).** 소득이 오를 때 농업에서 공업, 서비스로 고용과 지출이 옮겨 가는 정형화된 사실과 모형(소득 효과와 상대가격 효과): Herrendorf, Rogerson and Valentinyi (2014), *Handbook of Economic Growth* 2권, 855–941. 설계는 구조 전환을 이주 하나로만 다룬다. — [doi:10.1016/B978-0-444-53540-5.00006-9](https://doi.org/10.1016/b978-0-444-53540-5.00006-9)
- **→ 제안.** 장을 둘로 나누지 않고 '구조 전환의 거시 사실(Herrendorf 외)'을 다루는 법의 첫 단락으로 두고, 루이스·해리스–토다로를 그 미시 기제로 읽는다. 한국은 KOSIS 경제활동인구조사의 산업별 취업자(1963년 이후)로 농업, 제조업, 서비스의 세 계열을 함께 그려 '조기 탈공업화' 여부까지 본다.

#### 10장. 사람에 쌓는 자본: 건강과 교육
- **현재 설계.** Mincer, Jensen(2010), Duflo(2001), Miguel–Kremer(2004), 구충제 재분석.
- **담아야 할 것.**
  - Duflo (2001), *AER* 91(4): 795–813. — [doi:10.1257/aer.91.4.795](https://doi.org/10.1257/aer.91.4.795)
  - Jensen (2010), *QJE* 125(2): 515–548. — [doi:10.1162/qjec.2010.125.2.515](https://doi.org/10.1162/qjec.2010.125.2.515)
  - Miguel and Kremer (2004), *Econometrica* 72(1): 159–217. — [doi:10.1111/j.1468-0262.2004.00481.x](https://doi.org/10.1111/j.1468-0262.2004.00481.x)
  - 질병 퇴치의 장기 효과를 역사 자연실험으로 측정한 Bleakley (2007), *QJE* 122(1): 73–117(미국 남부 구충 퇴치). 무작위 실험만이 아니라 역사적 설계도 증거라는 점을 보인다. — [doi:10.1162/qjec.121.1.73](https://doi.org/10.1162/qjec.121.1.73)
  - **성별과 가계 안의 배분.** 14.74(성차별, 가족 안의 협상), 14.771(가족, 성별과 가족, 성별과 노동시장), 14.73(가족), EC307(성별)에 모두 있다. 표준 개관: Jayachandran (2015), "The Roots of Gender Inequality in Developing Countries", *Annual Review of Economics* 7: 63–88. — [doi:10.1146/annurev-economics-080614-115404](https://doi.org/10.1146/annurev-economics-080614-115404)
  - 한국: 교육 확대는 농지개혁과 이어진다(Kim and Lee 2024, 8장). 합계출산율의 급락은 경제사 4장과 잇는다.
- **→ 제안.** 성별을 이 장의 한 절로만 넣으면 14.771이 세 번에 걸쳐 다루는 가계 모형(단일 대 집단 모형, 협상)이 빠진다. 장을 '사람에 쌓는 자본과 가계 안의 배분'으로 넓히되, 가계 안의 협상 모형은 숨은 축(협상력)을 가진 별도의 다루는 법으로 둔다. 장 수를 더 늘릴 여유가 있으면 독립된 장으로 둔다(최대안).

#### 11장. 부의 분포가 경제의 길을 정한다
- **현재 설계.** Galor–Zeira, Banerjee–Newman, 1,000개 가문 시뮬레이션, Balboni 외(2022), Banerjee 외(2015), Kraay–McKenzie(2014).
- **담아야 할 것.**
  - Galor and Zeira (1993), *RES* 60(1): 35–52; Banerjee and Newman (1993), *JPE* 101(2): 274–298. — [doi:10.2307/2297811](https://doi.org/10.2307/2297811); [doi:10.1086/261876](https://doi.org/10.1086/261876)
  - Balboni, Bandiera, Burgess, Ghatak and Heil (2022), "Why Do People Stay Poor?", *QJE* 137(2): 785–844. — [doi:10.1093/qje/qjab045](https://doi.org/10.1093/qje/qjab045)
  - **졸업 프로그램.** Banerjee 외 (2015), "A multifaceted program causes lasting progress for the very poor: Evidence from six countries", *Science* 348(6236): 1260799. Bandiera, Burgess, Das, Gulesci, Rasul and Sulaiman (2017), *QJE* 132(2): 811–870(BRAC). 인도 서벵골의 10년 추적: Banerjee, Duflo and Sharma (2021), *AER: Insights* 3(4): 471–486. — [doi:10.1126/science.1260799](https://doi.org/10.1126/science.1260799); [doi:10.1093/qje/qjx003](https://doi.org/10.1093/qje/qjx003); [doi:10.1257/aeri.20200667](https://doi.org/10.1257/aeri.20200667)
  - **현금 이전.** 케냐 GiveDirectly의 비조건부 이전: Haushofer and Shapiro (2016), *QJE* 131(4): 1973–2042. 조건부와 비조건부를 무작위로 비교한 말라위 실험: Baird, McIntosh and Özler (2011), *QJE* 126(4): 1709–1753. — [doi:10.1093/qje/qjw025](https://doi.org/10.1093/qje/qjw025); [doi:10.1093/qje/qjr032](https://doi.org/10.1093/qje/qjr032)
  - Kraay and McKenzie (2014), *JEP* 28(3): 127–148. — [doi:10.1257/jep.28.3.127](https://doi.org/10.1257/jep.28.3.127)
  - 빈곤의 심리(행동 개발경제학; 14.771의 두 회): Haushofer and Fehr (2014), *Science* 344(6186): 862–867. — [doi:10.1126/science.1232491](https://doi.org/10.1126/science.1232491)
  - 14.771의 강의 순서는 '빈곤 함정 이론 → 졸업 프로그램'이다. 설계 11장의 순서(문턱 모형 → BRAC 증거)와 같다. — [14.771 calendar](https://ocw.mit.edu/courses/14-771-development-economics-fall-2021/pages/calendar/)
- **→ 제안.** 유지하되 '현금 이전 대 자산 이전'(조건부·비조건부 현금, 졸업 프로그램)을 이 장의 정책 메모 연습의 중심에 둔다. dJS 2판이 현금 이전을 새로 강조했고(14장 사회 프로그램과 표적화), 13장의 일반균형과 짝을 이룬다.

#### 12장. 마을의 보험은 연결망을 따라간다
- **현재 설계.** Ligon–Thomas–Worrall, Ambrus–Mobius–Szeidl, Fafchamps–Lund, Munshi–Rosenzweig(2016), 카르나타카 연결망 자료.
- **담아야 할 것.** 강좌 목록에 '연결망'이 독립 주제로 나오지는 않지만(14.73·14.74·EC307), 설계의 가정 축(A2) 장이므로 유지 근거는 시리즈 내부에 있다. 증거 서지들은 이번에 대조하지 않았다. **[서지 미검증]**
- **→ 제안.** 유지한다. 모바일 머니(Suri–Jack 2016)를 '연결망 바깥으로 넓어진 분담'의 반증 사례로 7장과 함께 건다.

#### 13장. 한 마을의 실험은 나라의 정책이 되는가
- **현재 설계.** SUTVA, 두 단계 포화도 설계, Egger 외(2022), Crépon 외(2013), 한국 재난지원금.
- **담아야 할 것.**
  - Egger, Haushofer, Miguel, Niehaus and Walker (2022), *Econometrica* 90(6): 2603–2643. — [doi:10.3982/ECTA17945](https://doi.org/10.3982/ecta17945)
  - **외부 타당성(일반균형과 다른 문제).** 실험 장소 자체가 효과가 큰 곳으로 골라진다(사이트 선택 편의): Allcott (2015), *QJE* 130(3): 1117–1165. 같은 개입의 효과가 연구마다 얼마나 흩어지는가: Vivalt (2020), *JEEA* 18(6): 3045–3089. 무작위 실험의 인식론적 한계: Deaton (2010), *JEL* 48(2): 424–455. 실험 결과의 합산: Meager (2019). — [doi:10.1093/qje/qjv015](https://doi.org/10.1093/qje/qjv015); [doi:10.1093/jeea/jvaa019](https://doi.org/10.1093/jeea/jvaa019); [doi:10.1257/jel.48.2.424](https://doi.org/10.1257/jel.48.2.424); [doi:10.1257/app.20170299](https://doi.org/10.1257/app.20170299)
  - **규모 키우기와 국가의 집행.** 인도의 생체 인식 스마트카드가 공공 급여의 누수를 줄인 주 단위 무작위 실험: Muralidharan, Niehaus and Sukhtankar (2016), *AER* 106(10): 2895–2929. 실험이 정부 규모의 사업이 될 때 무엇이 바뀌는지 보인다. — [doi:10.1257/aer.20141346](https://doi.org/10.1257/aer.20141346)
  - Crépon 외(2013, *QJE* 128(2): 531–580). **[서지 미검증]**
  - dJS 2판은 4장 전체를 영향 평가와 그 계량경제학에 쓴다. — [dJS 목차](https://www.routledge.com/Development-Economics-Theory-and-Practice/Janvry-Sadoulet/p/book/9780367456474)
- **→ 제안.** 일반균형(SUTVA 위반)과 외부 타당성(장소·모집단의 차이)을 이 장의 두 긴장으로 나누어 적는다. 반증 조건 하나를 더한다: "실험의 효과가 다른 장소로 옮겨 간다면, 사이트 선택을 고정한 뒤 처음 실험한 곳과 나중에 확장한 곳의 효과가 같아야 한다(Allcott 2015)."

#### 설계에 없는 주제의 근거(새 장의 재료)
- **오배분(misallocation).** Hsieh and Klenow (2009), *QJE* 124(4): 1403–1448; Restuccia and Rogerson (2017), *JEP* 31(3): 151–174. Ashraf–Weil 4판의 10장 '효율성', EC307의 '기업과 시장'. — [doi:10.1162/qjec.2009.124.4.1403](https://doi.org/10.1162/qjec.2009.124.4.1403); [doi:10.1257/jep.31.3.151](https://doi.org/10.1257/jep.31.3.151); [Ashraf–Weil](https://www.routledge.com/Economic-Growth/Ashraf-Weil/p/book/9781138504349); [EC307](https://www.lse.ac.uk/resources/calendar/courseGuides/EC/2026_EC307.htm)
- **산업정책과 1973년 중화학공업화(HCI).**
  - **Lane (2025), "Manufacturing Revolutions: Industrial Policy and Industrialization in South Korea", *QJE* 140(3): 1683–1741(검증함).** 초록: 1973~1979년 HCI 정책이 직접 지원한 산업의 확장과 동태적 비교우위를 높였고, 투입산출 연관을 통해 지원 산업의 중간재를 쓰는 하류 산업에도 간접 이득을 주었으며, 그 이득은 정책이 끝난 뒤에도 남았고 일부는 시간이 지나 나타났다. 본문: 지원 산업의 산출은 비지원 제조업보다 100% 넘게 늘었고, 노동생산성은 15% 넘게 높았다. 지원 산업은 1973년 이후 세계시장에서 비교우위를 얻을 확률이 10%p 높았고, 현시비교우위(RCA)가 다른 제조업 수출보다 13% 더 올랐다. 1980~1986년 공장 수준 TFP 차이는 사양에 따라 0~6%였고 한 OLS 사양에서는 유의하지 않았다. 비지원 산업의 투자를 구축했다는 증거는 없었다. — [doi:10.1093/qje/qjaf025](https://doi.org/10.1093/qje/qjaf025); [OUP 논문 페이지](https://academic.oup.com/qje/article/140/3/1683/8152916)
  - **반대 방향의 증거.** Kim, Lee and Shin (2021), NBER WP 29252: 지원 산업·지역의 산출, 투입, 노동생산성, 공장 수준 TFP는 더 빨리 자랐다. 그러나 지원 지역 안의 오배분, 특히 신규 진입 공장 사이의 오배분이 커져, 산업–지역 수준의 TFP는 비지원 지역보다 오르지 않았다. 지원 산업의 투입산출 승수는 더 크게 올랐다. NBER 페이지에는 2026년 현재 학술지 출간 정보가 없다. — [NBER w29252](https://www.nber.org/papers/w29252)
  - 장기 효과: Choi and Levchenko (2025), "The long-term effects of industrial policy", *Journal of Monetary Economics* 152: 103779. **[내용 미검증: 결론 요약을 이번에 읽지 못함]** — [doi:10.1016/j.jmoneco.2025.103779](https://doi.org/10.1016/j.jmoneco.2025.103779)
  - 개관과 정치경제: Juhász, Lane and Rodrik (2024), "The New Economics of Industrial Policy", *Annual Review of Economics* 16: 213–242. Juhász and Lane (2024), "The Political Economy of Industrial Policy", *JEP* 38(4): 27–54. — [doi:10.1146/annurev-economics-081023-024638](https://doi.org/10.1146/annurev-economics-081023-024638); [doi:10.1257/jep.38.4.27](https://doi.org/10.1257/jep.38.4.27)
  - 유치산업 보호의 역사 자연실험: Juhász (2018), *AER* 108(11): 3339–3376(나폴레옹의 대륙 봉쇄와 프랑스 면방적). — [doi:10.1257/aer.20151730](https://doi.org/10.1257/aer.20151730)
  - 한국·대만의 '개입을 제대로 하기': Rodrik (1995), *Economic Policy* 10(20): 53–107(Crossref는 시작 쪽 53만 줌. 끝 쪽은 미검증). — [doi:10.2307/1344538](https://doi.org/10.2307/1344538)
  - 수출 진흥과 무역정책: 중간재 수입 관세 인하 등 무역정책이 한국 제조업 따라잡기의 상당 몫을 설명한다는 정량 모형(Connolly and Yi 2015, *AEJ: Macro* 7(4): 188–221. 설명 몫은 **[내용 미검증]**). 수출이 기업 성과를 높이는지에 대한 무작위 실험(Atkin, Khandelwal and Osman 2017, *QJE* 132(2): 551–615, 이집트 카펫). — [doi:10.1257/mac.20120197](https://doi.org/10.1257/mac.20120197); [doi:10.1093/qje/qjx002](https://doi.org/10.1093/qje/qjx002)
  - Stern, Kim, Perkins and Yoo, *Industrialization and the State: The Korean Heavy and Chemical Industry Drive*(Harvard Institute for International Development, 1995)는 *Korean Studies* 21(1): 157–160(1997)에 서평이 실렸다(책의 존재만 확인). — [doi:10.1353/ks.1997.0004](https://doi.org/10.1353/ks.1997.0004)
- **국가의 능력·조세·부패.** Besley and Persson (2009), "The Origins of State Capacity", *AER* 99(4): 1218–1244. Olken (2007), 인도네시아 도로 사업의 감사 실험, *JPE* 115(2): 200–249. Muralidharan, Niehaus and Sukhtankar (2016). 케냐의 도로 건설이 대통령의 종족 지역으로 몰렸다가 민주화 시기에 줄었다는 Burgess, Jedwab, Miguel, Morjaria and Padró i Miquel (2015), *AER* 105(6): 1817–1851. — [doi:10.1257/aer.99.4.1218](https://doi.org/10.1257/aer.99.4.1218); [doi:10.1086/517935](https://doi.org/10.1086/517935); [doi:10.1257/aer.20131031](https://doi.org/10.1257/aer.20131031)
- **원조.** Easterly (2003), "Can Foreign Aid Buy Growth?", *JEP* 17(3): 23–48. IDA 졸업 문턱을 이용한 준실험: Galiani, Knack, Xu and Zou (2017), *JEG* 22(1): 1–33. Todaro 14장, dJS 19장에 장으로 있다. — [doi:10.1257/089533003769204344](https://doi.org/10.1257/089533003769204344); [doi:10.1007/s10887-016-9137-4](https://doi.org/10.1007/s10887-016-9137-4)
- **환경·기후와 개발.** Greenstone and Jack (2015), "Envirodevonomics", *JEL* 53(1): 5–42. 인도의 대기·수질 규제와 영아 사망: Greenstone and Hanna (2014), *AER* 104(10): 3038–3072. 기후와 분쟁: Burke, Hsiang and Miguel (2015), *ARE* 7: 577–617. — [doi:10.1257/jel.53.1.5](https://doi.org/10.1257/jel.53.1.5); [doi:10.1257/aer.104.10.3038](https://doi.org/10.1257/aer.104.10.3038); [doi:10.1146/annurev-economics-080614-115430](https://doi.org/10.1146/annurev-economics-080614-115430)
- **한국의 개발 사례 자료.** KDI 등 『한국경제 60년사』 전5권(2010, 155명 집필, 약 3,400쪽). KSP 경제발전경험 모듈화 사업은 2013년까지 8개 분야 118개 사례를 ksp.go.kr과 K-Developedia에 무료로 공개했다. — [KDI 보도자료](https://www.kdi.re.kr/share/pressView?bd_no=2238); [KDI 보도자료(KSP)](https://www.kdi.re.kr/share/pressView?bd_no=3190); [K-Developedia](https://www.kdevelopedia.org/) (canon_fields 재인용)
- **새마을운동.** 서술적 평가: Park, Sooyoung, "Analysis of Saemaul Undong: a Korean rural development programme in the 1970s", *Asia-Pacific Development Journal* 16(2): 113–140(Crossref 연도 표기 2012. 권호로 보아 원 발행은 2009년으로 추정). 이번 조사에서는 새마을운동의 인과 효과를 설계로 추정한 학술지 논문을 확인하지 못했다. — [doi:10.18356/3898e112-en](https://doi.org/10.18356/3898e112-en)

### Inferences

#### 빠진 주제
1. **오배분**(Hsieh–Klenow 2009). 2장의 '남는 생산성'과 5장의 '자본은 부를 따라간다'를 잇는 고리인데 장이 없다. Ashraf–Weil 10장과 EC307에 있다.
2. **산업정책과 한국의 중화학공업화**(Lane 2025 QJE, Kim–Lee–Shin 2021, Choi–Levchenko 2025 JME). 설계는 Lane(2025)을 경제사 12장의 한 줄 증거로만 쓴다. 개발경제학 권에서 '없는 시장'(조정 실패, 연관 외부효과)의 한 면으로 장을 세울 근거가 충분하다. 같은 정책에 대해 Lane(산업 수준 이득)과 Kim–Lee–Shin(산업–지역 TFP 정체, 진입자 오배분)이 서로 다른 것을 고정했다. 그래서 이 장은 시리즈가 요구하는 '양손잡이' 단락의 좋은 본보기가 된다. 두 경로는 연관 효과와 동태적 비교우위, 그리고 오배분이고, 정하는 조건은 진입자 선별과 정책의 시한이다.
3. **국가의 능력·조세·부패·거버넌스.** 열어 본 네 강좌와 dJS·Todaro 모두에 있다. 설계의 3~4장은 '재산권이 집행되는가'를 다루지만, 국가가 세금을 걷고 서비스를 전달하는 능력은 다루지 않는다.
4. **성별과 가계 안의 배분.** 네 강좌 모두에 있다(14.771은 3회).
5. **현금 이전과 졸업 프로그램을 정책 수단으로 비교.** 증거는 11·13장에 흩어져 있다. 조건부 대 비조건부, 현금 대 자산 비교가 정책 메모 형식에 맞는다.
6. **외부 타당성**(Allcott 2015, Vivalt 2020, Meager 2019). 13장은 일반균형만 다룬다.
7. **한국 사례의 빈칸.** 수출 진흥(1960년대), HCI(1973), 교육 확대, 새마을운동, 원조 수원국에서 공여국으로의 이행(2010년 OECD DAC 가입 **[내용 미검증]**).
8. 장으로 세우지 않고 다른 권에 맡겨도 되는 것: 원조(공공·국제), 분쟁, 인구(경제사 4장), 환경과 개발(환경경제학 권에 '개도국' 절을 요청), 행동 개발경제학(행동경제학 권).

#### 고칠 장(제안 목차, 16장. 굵은 글씨가 새 장이거나 크게 고친 장)
1. 나라 사이의 소득을 측정한다 (+빈곤선과 FGT 지수)
2. 자본이 쌓이면 따라잡는가 (+Hsieh 2002 쌍대 회계)
3. 재산권이 투자를 정한다
4. 제도의 값은 역사가 정했다 (+Dell–Olken 2020, Kelly의 위약 검정)
5. **국가의 능력: 세금을 걷고 약속을 지킨다** (새 장. Besley–Persson 2009, Olken 2007, Muralidharan 외 2016, Burgess 외 2015. 숨은 축: 국가의 징세 능력. 양손잡이: 감시 강화는 누수를 줄이지만(경로 1) 다른 형태의 부패로 옮겨 가게 할 수 있다(경로 2)는 식으로 짠다)
6. 신용이 없으면 자본은 부를 따라간다
7. **자원은 왜 생산성이 높은 곳으로 가지 않는가: 오배분** (새 장. Hsieh–Klenow 2009, Restuccia–Rogerson 2017. 6장의 기업별 한계 수익의 분산을 나라 전체의 TFP 손실로 합한다. 계산 장. 한국 제조업 광업조사 자료로 연습)
8. 빌려주는 쪽은 빌리는 쪽을 보지 못한다 (+소액금융 여섯 실험과 Meager 2019를 증거로)
9. 보험과 저축이 없는 마을 (+Dupas–Robinson 2013, Suri–Jack 2016)
10. 소작 계약과 1950년 농지개혁 (+Jeon–Kim 2000, Kim–Lee 2024)
11. 떠나지 않는 농민: 이주와 구조 전환 (+Herrendorf 외 2014의 거시 사실, Lagakos 외 2023)
12. **산업정책: 1973년 중화학공업화는 무엇을 남겼는가** (새 장. Lane 2025, Kim–Lee–Shin 2021, Choi–Levchenko 2025, Juhász 2018, Juhász–Lane–Rodrik 2024, Connolly–Yi 2015. 바꾸는 한 가지: 1~11장이 고정한 '부문 사이의 연관'을 드러낸다. 산업연관표로 하류 연관을 계산하는 연습은 환경경제학 12장과 같은 행렬을 쓴다)
13. 사람에 쌓는 자본: 건강, 교육, 가계 안의 배분 (+Bleakley 2007, Jayachandran 2015, 가계 협상 모형)
14. 부의 분포와 빈곤 함정: 현금인가 자산인가 (+Haushofer–Shapiro 2016, Baird 외 2011, 졸업 프로그램 세 논문)
15. 마을의 보험은 연결망을 따라간다
16. 한 마을의 실험은 나라의 정책이 되는가 (+외부 타당성의 둘째 긴장)

- **순서의 근거.** 설계의 원리(1부 그림 8.10이 고정한 것을 하나씩 바꾼다)를 지킨다. 국가(5장)는 재산권(3장)과 제도의 기원(4장) 바로 뒤에 둔다. '누가 π를 집행하는가'가 4장의 다음 질문이기 때문이다. 오배분(7장)은 신용 부재(6장)를 나라 전체로 합한 장이므로 바로 뒤에 온다. 산업정책(12장)은 구조 전환(11장)이 부문을 둘로 나눈 뒤에야 '어느 부문을 키우는가'를 물을 수 있으므로 그 뒤에 둔다.
- **최소안(15장).** 5장(국가)을 4장의 둘째 절과 16장의 '규모 키우기' 절로 나누어 넣고 새 장을 오배분과 산업정책 둘만 둔다.
- **한국이 나오는 곳(제안).** 1장(매디슨·ECOS), 2장(Young과 Hsieh), 6장(1970년대 정책금융), 7장(오배분 측정 연습), 10장(농지개혁), 11장(1963년 이후 취업 구조), 12장(HCI), 13장(교육 확대와 출산), 14장(새마을운동은 증거가 약하다는 점을 '반증 조건이 없는 정책 기록'의 예로).

### Gaps
- Stanford Econ 118, Berkeley Econ 171/172, Harvard, Yale의 강의계획서(검색 한도 소진).
- 한국 대학의 경제발전론 강의계획서. 강성진 3판(2026)의 목차.
- 새마을운동의 인과 효과를 추정한 학술 연구. 농지개혁의 분배 면적·상환 조건·소작지 비율(1945년 대비 1951년 이후)의 원자료 수치. 이번에 『한국의 장기통계』나 농림부 통계를 열지 못했다.
- Kim–Lee–Shin(2021)과 Kim–Lee(2024)의 학술지 출간 여부. Choi–Levchenko(2025)의 결론 요약.
- 세계은행의 2025년 국제 빈곤선 갱신과 ICP 2021 결과(이번 세션에서 원문 미확인).
- 2010년 OECD DAC 가입 날짜는 기억에 기댄 것이다(미확인).
- 설계가 인용한 Lucas(1990), Stiglitz–Weiss(1981), Karlan–Zinman(2009), Giné–Karlan(2014), Shaban(1987), Banerjee–Gertler–Ghatak(2002), Harris–Todaro(1970), Crépon 외(2013), Banerjee–Duflo(2014), Aiken 외(2015)의 학술지 서지는 대조하지 않았다.

---

## 권 18. 환경경제학 — 장마다 무엇이 들어가야 하는가

### Takeaway
설계의 13장은 '아주 긴 시간 지평'이라는 한 가지 변화로 호텔링, 할인, SCC, 협정, 귀착을 단단하게 엮는다. 그러나 2026년 교재가 꼭 가져야 할 실증의 축 셋이 장이 아니라 증거 한 줄로만 들어 있다. (1) **대기오염과 건강**(Chay–Greenstone, Deryugina 외 2019, 화이허 연구, Jia–Ku 2019의 한국 황사 연구), (2) **기후 피해의 실증 추정과 적응**(Burke–Hsiang–Miguel 2015, Carleton 외 2022, Barreca 외 2016), (3) **에너지 전환**(전력 시장, 재생에너지, 전기차). 시의성이 큰 사실 넷도 반영해야 한다. EU CBAM이 2026-01-01에 확정 단계에 들어갔다. 한국의 2035 NDC가 2025-11-11 국무회의에서 2018년 순배출 대비 53~61%로 확정되었다. 제4차 배출권 할당계획(2026~2030)에서 발전 부문 유상할당이 2030년 50%까지 오른다. 미국은 2025-01-20 행정명령 14154로 SCC 추정을 철회했다. 13장을 15장으로 바꾸는 안(9장을 8장에 합치고 새 장 셋)을 제안한다.

### Cited Findings

#### 1장. 오염은 값이 매겨지지 않은 거래다
- **현재 설계.** MSC = MPC + D, 피구세, 코스 정리, 소득효과, 문턱 피해, Chay–Greenstone(2003).
- **담아야 할 것.**
  - Chay and Greenstone (2003), *QJE* 118(3): 1121–1167. — [doi:10.1162/00335530360698513](https://doi.org/10.1162/00335530360698513)
  - Pigou(1920), Coase(1960, *Journal of Law and Economics* 3: 1–44). **[서지 미검증]**
  - 환경경제학의 초기 역사(Sandmo 2015, REEP), 미국 오염 추세(Shapiro 2022, REEP)는 Kolstad–Netusil 3판 1장의 읽기다. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
- **→ 제안.** 유지한다. 대기오염의 건강 피해 증거는 새 장으로 옮기고, 1장에는 긴장(피구 대 코스)과 문턱 피해만 남긴다.

#### 2장. 모두가 쓰는 자원은 남용된다
- **현재 설계.** 로지스틱 성장, Gordon(1954), Ostrom(1990), Costello–Gaines–Lynham(2008), 한국 TAC.
- **담아야 할 것.**
  - Costello, Gaines and Lynham (2008), *Science* 321(5896): 1678–1681. — [doi:10.1126/science.1159478](https://doi.org/10.1126/science.1159478)
  - Tietenberg–Lewis 12판 17장(어업)과 dJS 16장(공유자원과 협력의 결정 요인)에 장으로 있다. — [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187); [dJS](https://www.routledge.com/Development-Economics-Theory-and-Practice/Janvry-Sadoulet/p/book/9780367456474)
- **→ 제안.** 유지한다.

#### 3장. 고갈되는 자원과 호텔링 규칙
- **현재 설계.** 호텔링 규칙, 녹색 역설(Sinn 2008), Anderson–Kellogg–Salant(2018), Krautkraemer(1998), 셰일.
- **담아야 할 것.**
  - Sinn (2008), *International Tax and Public Finance* 15(4): 360–394. — [doi:10.1007/s10797-008-9082-z](https://doi.org/10.1007/s10797-008-9082-z)
  - Anderson, Kellogg and Salant (2018), "Hotelling under Pressure", *JPE* 126(3): 984–1026. — [doi:10.1086/697203](https://doi.org/10.1086/697203)
  - Covert, Greenstone and Knittel (2016), "Will We Ever Stop Using Fossil Fuels?", *JEP*(Kolstad 3장 읽기). 고정 매장량 가정이 깨지는 이유(기술이 매장량을 늘린다)의 직접 근거다. 권·쪽 **[서지 미검증]**. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
  - Hotelling(1931, *JPE* 39(2): 137–175), Krautkraemer(1998, *JEL* 36(4): 2065–2107). **[서지 미검증]**
- **→ 제안.** 유지한다.

#### 4장. 세금인가 배출권인가
- **현재 설계.** Weitzman(1974)의 Δ = σ²(b − d)/(2b²), Roberts–Spence(1976), Stavins(1996), Schmalensee–Stavins(2013).
- **담아야 할 것.**
  - Weitzman (1974), "Prices vs. Quantities", *RES* 41(4): 477–491(Crossref는 시작 쪽 477만 줌). — [doi:10.2307/2296698](https://doi.org/10.2307/2296698)
  - Schmalensee and Stavins (2013), *JEP* 27(1): 103–122. — [doi:10.1257/jep.27.1.103](https://doi.org/10.1257/jep.27.1.103)
  - 세금과 거래의 실제 장단점 개관: Stavins(2022, REEP), Schmalensee–Stavins(2017, REEP). Kolstad 13장의 읽기다. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
  - **직접 규제(기준, 기술 의무).** Kolstad 11장(오염 규제)과 Tietenberg 7~8장이 수단 비교의 셋째 축으로 둔다. 설계의 4장은 세금과 상한만 비교한다. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html); [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187)
- **→ 제안.** 유지하되 '배출 기준(성과 기준)'을 셋째 수단으로 더해 비용 효과성의 차이를 보인다(한국의 대기오염물질 배출허용기준과 사업장 총량제가 자료).

#### 5장. 한국 배출권거래제
- **현재 설계.** Montgomery(1972), 무상할당과 코스, 이월과 호텔링, Hahn(1984), 할당 대상 문턱의 이중차분 설계, GIR 명세서와 OpenDART.
- **담아야 할 것(배출권거래제의 증거).**
  - **EU ETS 기업 단위 증거.** Colmer, Martin, Muûls and Wagner (2025), "Does Pricing Carbon Mitigate Climate Change? Firm-Level Evidence from the European Union Emissions Trading System", *RES* 92(3): 1625–1660. 규제 대상 기업이 산출을 줄이지 않고 배출을 줄였다는 결론이다. **[내용 미검증: 감축률 수치]** — [doi:10.1093/restud/rdae055](https://doi.org/10.1093/restud/rdae055)
  - Bayer and Aklin (2020), "The European Union Emissions Trading System reduced CO2 emissions despite low prices", *PNAS* 117(16): 8804–8812. 낮은 가격에도 효과가 있었다는 결론은 K-ETS의 낮은 가격과 직접 비교된다. — [doi:10.1073/pnas.1918128117](https://doi.org/10.1073/pnas.1918128117)
  - 지역 시장과 분배: 남부 캘리포니아 NOx 시장(RECLAIM)의 감축과 그 분포, Fowlie, Holland and Mansur (2012), *AER* 102(2): 965–993. — [doi:10.1257/aer.102.2.965](https://doi.org/10.1257/aer.102.2.965)
  - 시장지배력과 누출을 동태 모형으로: Fowlie, Reguant and Ryan (2016), *JPE* 124(1): 249–302(미국 시멘트). 설계의 '결정적 가정은 가격 수용'(Hahn 1984)과 '수입품에 담긴 탄소'를 함께 다룬다. — [doi:10.1086/684484](https://doi.org/10.1086/684484)
  - **K-ETS의 최근 자료.**
    - 제4차 계획기간(2026~2030) 국가 배출권 할당계획은 2025-11-11 국무회의에서 2035 NDC와 함께 의결되었다. — [머니투데이 2025-11-11](https://www.mt.co.kr/economy/2025/11/11/2025111114164514511)
    - 발전 부문 유상할당 비율은 3차의 10%에서 2026년 15%, 2027년 20%, 2028년 30%, 2029년 40%, 2030년 50%로 오른다(경향신문 보도). 2025년 9월 설명회안은 2029년 50%였다는 보도가 있어 최종안과 다르다. — [경향신문](https://www.khan.co.kr/article/202512282046015); [뉴시스 2025-09-12](https://mobile.newsis.com/view/NISX20250912_0003327284); [더팩트](https://news.tf.co.kr/read/economy/2260922.htm)
    - 비발전 부문의 유상할당은 10%에서 15%로 오른다. 다만 업종의 대부분이 무상할당을 유지한다는 보도도 있어, 부문 비율과 업종 적용 범위를 원자료로 구분해야 한다. 772개 업체에 23억 6,299만 톤을 할당하고, 배출허용총량은 25억 3,730만 톤이라는 보도가 있다. **[원자료 미확인: 기후에너지환경부 의결 자료로 다시 확인할 것]** — [스마트투데이](https://www.smarttoday.co.kr/ko-kr/articles/97947); [더팩트](https://news.tf.co.kr/read/economy/2260922.htm)
    - 2025년 개정 배출권거래법은 유상할당을 기본 원칙으로 적고, 계획기간별 총 무상할당 비율을 미리 정하게 했다(법률사무소 뉴스레터). — [법무법인 대륜](https://www.daeryunlaw.com/newsletter/news/253)
    - 2025년 거래량은 6,760만 톤(전년 대비 −39.5%)이고 평균 가격은 톤당 9,461원(2024년 9,575원)이다(언론 보도, canon_fields). — [세계일보 2026-02-02](https://www.segye.com/newsView/20260202515372)
    - 2035 NDC의 하한(53%)은 배출권거래제 등 규제와 연동하고, 상한(61%)은 기술개발 투자 등에 활용한다는 것이 정부 설명이다. — [뉴시스 2025-11-10](https://www.newsis.com/view/NISX20251110_0003397350)
- **→ 제안.** 장 제목을 '배출권거래제: 한국과 유럽'으로 넓힌다. EU ETS의 기업 단위 증거(Colmer 외 2025)를 설계의 본보기로, K-ETS 자료를 같은 설계로 다시 해 보는 연습으로 짠다. 제4차 계획의 유상할당 경로는 '숨은 축(무상할당 비율)을 정부가 실제로 움직인 사례'다. 그러나 1장 코스 정리의 예측(분배만 바뀌고 효율은 그대로)은 규제된 전기요금(12장) 때문에 한국 전력 부문에서 성립하지 않을 수 있다. 이것을 반증 조건으로 적는다.

#### 6장. 피구세는 한계피해와 같아야 하는가
- **현재 설계.** 세금 상호작용과 세수 환류, Bovenberg–de Mooij(1994), Goulder(1995), Parry(1995), 브리티시컬럼비아 이중차분.
- **담아야 할 것.**
  - **거시 증거(반증의 자료).** 유럽 나라들의 탄소세 도입·인상이 GDP와 고용 증가율을 낮추지 않았다는 패널 추정: Metcalf and Stock (2023), "The Macroeconomic Impact of Europe's Carbon Taxes", *AEJ: Macro* 15(3): 265–286. 설계의 반증 조건('세수 중립 탄소세를 도입한 지역의 고용이 줄지 않아야 한다')을 직접 시험하는 자료다. **[내용 미검증: 결론 요약]** — [doi:10.1257/mac.20210052](https://doi.org/10.1257/mac.20210052)
  - Bovenberg and de Mooij (1994), *AER* 84(4): 1085–1089. Crossref에서 AER판을 찾지 못하고 2002년 재수록판만 나왔다. **[서지 미검증]** — [재수록판 doi:10.4337/9781035304639.00014](https://doi.org/10.4337/9781035304639.00014)
- **→ 제안.** 유지하고, 증거 칸에 Metcalf–Stock(2023)을 넣는다. 브리티시컬럼비아 연구(Yamazaki 2017 등)는 서지를 확인한 뒤 넣는다.

#### 7장. 시장이 없는 것의 값을 측정한다
- **현재 설계.** 헤도닉(Rosen 1974), 진술 선호, Chay–Greenstone(2005)의 회귀불연속, 실거래가와 에어코리아.
- **담아야 할 것.**
  - Chay and Greenstone (2005), *JPE* 113(2): 376–424. — [doi:10.1086/427462](https://doi.org/10.1086/427462)
  - 유독 물질 공장 1,600곳의 개·폐업과 주변 집값: Currie, Davis, Greenstone and Walker (2015), *AER* 105(2): 678–709. **[내용 미검증: 효과 크기]** — [doi:10.1257/aer.20121656](https://doi.org/10.1257/aer.20121656)
  - 진술 선호 논쟁: Carson(2012, *JEP*) 대 Hausman(2012, *JEP*), Kling–Phaneuf–Zhao(2012, *JEP*)는 Kolstad 10장의 읽기다. **비용편익분석과 통계적 생명의 가치(VSL)**는 Kolstad 6장과 8장(Aldy–Viscusi 2025, Cameron 2010)과 Tietenberg 3장에 있다. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html); [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187)
- **→ 제안.** 장을 '시장이 없는 것의 값: 집값, 설문, 생명의 값'으로 넓혀 VSL을 더한다. 9장 이후의 사망 피해를 화폐로 바꾸려면 VSL이 필요한데 설계에 없다. 한국 예비타당성조사의 생명 가치 지침은 확인하지 못했다(Gaps).

#### 8장. 먼 미래를 얼마로 세는가
- **현재 설계.** 램지 규칙, 스턴과 노드하우스, Weitzman(1998), Giglio–Maggiori–Stroebel(2015), Drupp 외(2018), 예비타당성조사의 사회적 할인율.
- **담아야 할 것.**
  - Nordhaus (2007), "A Review of the Stern Review on the Economics of Climate Change", *JEL* 45(3): 686–702. — [doi:10.1257/jel.45.3.686](https://doi.org/10.1257/jel.45.3.686)
  - Weitzman (1998), *JEEM* 36(3): 201–208. — [doi:10.1006/jeem.1998.1052](https://doi.org/10.1006/jeem.1998.1052)
  - Giglio, Maggiori and Stroebel (2015), "Very Long-Run Discount Rates", *QJE* 130(1): 1–53. — [doi:10.1093/qje/qju036](https://doi.org/10.1093/qje/qju036)
  - Drupp, Freeman, Groom and Nesje (2018), "Discounting Disentangled", *AEJ: Policy* 10(4): 109–134. **[내용 미검증: 응답자 수와 평균·중앙값]** — [doi:10.1257/pol.20160240](https://doi.org/10.1257/pol.20160240)
  - **고정한 값이 정책으로 바뀐 최근 사례.** 미국 Circular A-4의 2023년 개정은 할인을 바꾸었다(Pizer–Prest 2025, REEP, Kolstad 6장 읽기). 2025-01-20 행정명령 14154는 SCC 추정을 2003년판 Circular A-4(국내 대 국제 효과, 할인율)에 맞추라고 지시했다. — [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html); [CRS IF12916](https://www.everycrsreport.com/reports/IF12916.html)
  - DICE-2023은 워킹페이퍼(순수 시간 선호 ρ = 1.0%, 한계효용 탄력성 1.5, 2020~2100 평균 할인율 3.9%)와 PNAS 최종본(무위험 2% + 기후 베타 0.5 × 위험 프리미엄 5%) 사이에 할인 방식이 바뀌었다(canon_fields). — [NBER WP 31112](https://www.nber.org/system/files/working_papers/w31112/w31112.pdf); [PNAS via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10990119)
- **→ 제안.** 설계의 9장(한 세기 뒤의 층)을 이 장에 합친다. 9장의 '층의 두께 10/(1 + r)^T'와 r에 대한 민감도 −10T(1 + r)^(−T−1)은 8장 할인율의 직접 응용이고, 같은 숨은 축(r)을 쓴다. 합친 장은 '먼 미래를 얼마로 세는가: 할인율과 한 세기 뒤의 층'이 된다. 한국 예비타당성조사의 사회적 할인율은 2017년부터 4.5%다. **[내용 미검증: KDI 지침 원문을 확인할 것]**

#### 9장. 한 세기 뒤에 오는 비용
- **현재 설계.** 100년 뒤 피해 10의 현재가치, Deschênes–Greenstone(2011)의 고온–사망, 적응을 반증 조건으로.
- **담아야 할 것(피해 함수의 실증).**
  - Deschênes and Greenstone (2011), *AEJ: Applied* 3(4): 152–185. — [doi:10.1257/app.3.4.152](https://doi.org/10.1257/app.3.4.152)
  - 미국의 고온–사망 관계가 20세기에 크게 약해졌고 에어컨이 그 대부분을 설명한다(적응): Barreca, Clay, Deschênes, Greenstone and Shapiro (2016), *JPE* 124(1): 105–159. **[내용 미검증: 감소 폭]** — [doi:10.1086/684582](https://doi.org/10.1086/684582)
  - 적응의 비용과 편익을 넣은 세계 사망 피해: Carleton, Jina, Delgado, Greenstone, Houser, Hsiang, Hultgren 외 (2022), *QJE* 137(4): 2037–2105. — [doi:10.1093/qje/qjac020](https://doi.org/10.1093/qje/qjac020)
  - 기온과 생산의 전 지구적 비선형 관계: Burke, Hsiang and Miguel (2015), *Nature* 527(7577): 235–239. 기온과 성장(가난한 나라): Dell, Jones and Olken (2012), *AEJ: Macro* 4(3): 66–95. — [doi:10.1038/nature15725](https://doi.org/10.1038/nature15725); [doi:10.1257/mac.4.3.66](https://doi.org/10.1257/mac.4.3.66)
  - 방법 개관: Hsiang (2016), "Climate Econometrics", *Annual Review of Resource Economics* 8: 43–75. Hsiang and Kopp (2018), *JEP* 32(4): 3–32. Auffhammer(2018, *JEP*)와 Kolstad–Moore(2020, REEP)는 Kolstad 2장의 읽기다. — [doi:10.1146/annurev-resource-100815-095343](https://doi.org/10.1146/annurev-resource-100815-095343); [doi:10.1257/jep.32.4.3](https://doi.org/10.1257/jep.32.4.3); [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
  - Tietenberg 12판은 적응을 독립된 장(14장)으로 두었다. — [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187)
  - **반증 수업의 재료(확인 필요).** Kotz, Levermann and Wenz (2024), "The economic commitment of climate change", *Nature*. Crossref에는 저자 정정(*Nature* 631(8020): E9, 2024)이 있다. 이 논문이 2025년에 철회되었다는 보도를 기억하지만 이번에 확인하지 못했다. **[미검증: 인용 전에 Nature의 철회 공지를 확인할 것]** — [저자 정정 doi:10.1038/s41586-024-07732-2](https://doi.org/10.1038/s41586-024-07732-2)
- **→ 제안.** 이 장을 '기후 피해를 측정한다: 날씨의 해마다 변동과 적응'으로 바꾼다. 숨은 축은 평균 기온(같은 고온일의 효과가 더운 지역에서 작은가)이다. 설계의 현재가치 계산은 8장으로 옮긴다. 한국 연습(기상자료개방포털의 일 최고기온과 KOSIS 사망원인통계)은 그대로 두고, Carleton 외(2022)의 '적응을 넣은 반응 함수'를 시도별로 추정하는 연습으로 강화한다.

#### 10장. 탄소의 사회적 비용을 계산한다
- **현재 설계.** DICE를 줄인 코드, 기후 민감도, Weitzman(2009)의 꼬리, Rennert 외(2022), Dell–Jones–Olken(2012).
- **담아야 할 것.**
  - Rennert 외 (2022), "Comprehensive evidence implies a higher social cost of CO2", *Nature* 610(7933): 687–692. **[내용 미검증: 2% 근기 할인율에서 톤당 약 185달러라는 기억 수치]** — [doi:10.1038/s41586-022-05224-9](https://doi.org/10.1038/s41586-022-05224-9)
  - Weitzman (2009)의 학술지는 *Review of Economics and Statistics* 91(1): 1–19다(설계는 연도만 적었다). — [doi:10.1162/rest.91.1.1](https://doi.org/10.1162/rest.91.1.1)
  - DICE-2023(Barrage–Nordhaus 2024, *PNAS* 121(13): e2312030121)의 기준 SCC는 워킹페이퍼에서 61달러, PNAS 최종본에서 66달러(2019년 달러, 2020년 배출)다(canon_fields). — [PNAS via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10990119)
  - **미국 SCC의 2023~2025년.** EPA의 2023년 보고서는 2030년 배출에 대해 할인율 2.5%에서 톤당 140달러, 1.5%에서 380달러(2020년 달러)를 제시했다. 2021년에 복원된 IWG 추정은 2030년 배출, 2.5%에서 89달러였다. 2025-01-20 행정명령 14154는 IWG를 해산하고 그 지침과 추정을 철회했다. EPA에 SCC의 '부적절함'을 다루는 지침(2025-03-20까지)을 내도록 지시하고, 연방 규제·허가 결정에서 SCC 계산을 없애는 것을 검토하게 했다. OMB 메모 M-25-27(2025-05)이 그 6절을 시행했다. — [CRS IF12916](https://www.everycrsreport.com/reports/IF12916.html); [OMB M-25-27](https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-27-Guidance-Implementing-Section-6-of-Executive-Order-14154-Entitled-Unleashing-American-Energy.pdf)
  - 2020년 배출, 2% 할인율의 '톤당 190달러'는 언론이 널리 인용한 EPA 2023의 대표값이다. 이번에는 EPA 원문이 아니라 기사 제목으로만 확인했다. — [Karmactive](https://www.karmactive.com/federal-agencies-end-190-social-cost-of-carbon-under-trump-executive-order/)
  - 어느 SCC를 쓰는가(세계 대 국내): Kotchen (2018), *JAERE* 5(3): 673–694. SCC 중심의 정책을 지키자는 주장: Aldy, Kotchen, Stavins and Stock (2021), *Science* 373(6557): 850–852. 미국 SCC 갱신 지침: Carleton–Greenstone(2022, REEP). — [doi:10.1086/697241](https://doi.org/10.1086/697241); [doi:10.1126/science.abi7813](https://doi.org/10.1126/science.abi7813); [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
- **→ 제안.** 유지한다. '고정한 값과 그 출처를 적는다'는 설계의 원칙에 EPA 2023(2% → 190달러), DICE-2023(66달러), 행정명령 14154(철회)를 한 표에 놓는 연습을 더한다. 같은 물리적 모형 위에서 할인율, 세계 대 국내, 피해 함수의 선택이 값을 몇 배 바꾼다는 것을 보이는 연습이다. 한국에는 공식 SCC가 없다는 점을 정책 메모의 출발점으로 적는다(Gaps).

#### 11장. 기후 협정은 나라 사이의 공공재 게임이다
- **현재 설계.** Barrett(1994), Nordhaus(2015)의 기후 클럽, Aichele–Felbermayr(2015)의 누출, 한국의 2030 NDC 40%.
- **담아야 할 것.**
  - Nordhaus (2015), "Climate Clubs", *AER* 105(4): 1339–1370. — [doi:10.1257/aer.15000001](https://doi.org/10.1257/aer.15000001)
  - 국경 조정·기후 클럽·보조금 경쟁: Clausing and Wolfram (2023), *JEP* 37(3): 137–162(Kolstad 19장 읽기). — [doi:10.1257/jep.37.3.137](https://doi.org/10.1257/jep.37.3.137)
  - 무역·성장·환경과 오염 피난처 가설: Copeland and Taylor (2004), *JEL* 42(1): 7–71. 환경 쿠즈네츠 곡선의 출발점: Grossman and Krueger (1995), *QJE* 110(2): 353–377. — [Crossref가 준 DOI 10.1257/.42.1.7(형식이 이상하므로 AEA 페이지에서 다시 확인할 것)](https://doi.org/10.1257/.42.1.7); [doi:10.2307/2118443](https://doi.org/10.2307/2118443)
  - **EU CBAM.** 2026-01-01부터 확정 체제(definitive regime)가 적용되고, 2023~2025년은 전환 단계였다. 대상은 시멘트, 철강, 알루미늄, 비료, 전력, 수소다. — [EU Taxation and Customs](https://taxation-customs.ec.europa.eu/carbon-border-adjustment-mechanism_en)
    - 간소화 규정(Regulation (EU) 2025/2083)은 건별 가액 기준을 수입자당 연 50톤의 질량 기준으로 바꾸었고, 그 아래의 수입자는 의무를 면제받는다(전력과 수소는 제외). CBAM 인증서 판매는 2027년 2월에 시작하고, 2026년 수입분의 첫 연간 신고와 인증서 제출 기한은 2027-09-30이다. 인증서 가격은 2026년에는 분기별로, 2027년부터는 주별로 EU ETS 경매가를 따른다. 이 날짜들은 법률사무소와 컨설팅의 정리에서 왔고 출처마다 판매일 표현이 조금 다르다. — [Herbert Smith Freehills Kramer](https://www.hsfkramer.com/notes/energy/2026-posts/operationalisation-and-simplification-of-the-eu-cbam); [Jones Day 2026-03](https://www.jonesday.com/en/insights/2026/03/the-cbam-definitive-phase-between-regulatory-ambition-and-political-hesitation); [CMS](https://cms.law/en/gbr/legal-updates/eu-cbam-what-s-new-and-what-s-next)
  - **한국 2035 NDC.** 대통령 직속 탄소중립녹색성장위원회가 2025-11-10 의결하고 2025-11-11 국무회의가 확정했다. 2018년 순배출량 7억 4,230만 톤 대비 53~61% 감축이며, 2035년 배출은 3억 4,890만 톤(53%)에서 2억 8,950만 톤(61%) 사이가 된다. 정부는 기술 진보 등의 불확실성 때문에 범위로 정했다고 설명했다. 시민단체는 하한 중심이라고 비판했다. 관련 보도는 2035년 신차의 70%를 전기차로 전환하는 목표를 전했다. — [뉴시스 2025-11-10](https://www.newsis.com/view/NISX20251110_0003397350); [YTN 2025-11-11](https://www.ytn.co.kr/_ln/0101_202511111810523734); [한국환경일보](https://www.kharn.kr/mobile/article.html?no=29244); [뉴시스(시민단체 비판)](https://www.newsis.com/view/NISX20251110_0003397363); [머니투데이 2025-11-10](https://www.mt.co.kr/economy/2025/11/10/2025111018230364054)
  - 국가법령정보센터의 「기후위기 대응을 위한 탄소중립·녹색성장 기본법」은 2025-11-11 일부개정(법률 제21122호)되어 2026-11-12에 시행된다. 개정 조문의 내용(2035 목표의 법정화 여부)은 이번에 읽지 못했다. — [국가법령정보센터](https://www.law.go.kr/법령/기후위기대응을위한탄소중립·녹색성장기본법)
  - 2025년 11월 보도에서 NDC를 발표한 부처는 '기후에너지환경부'다. 설계의 '환경부' 표기를 고쳐야 한다(부처 개편일은 미확인). — [뉴시스](https://www.newsis.com/view/NISX20251110_0003397350)
- **→ 제안.** 장을 둘로 나눈다. (a) 이 장은 협정과 무임승차, 그리고 한국 2030·2035 NDC로 둔다. 범위형 목표(53~61%)를 '고정하지 않은 값'의 사례로 쓴다. (b) 새 장 '국경을 넘는 탄소: 누출, 오염 피난처, 탄소국경조정'을 둔다(아래 '고칠 장').

#### 12장. 탄소 가격은 공급망을 따라 전해진다
- **현재 설계.** 레온티예프 가격 모형, 2024년 산업연관표 33부문, 규제된 전기요금, Davis–Caldeira(2010).
- **담아야 할 것(에너지 전환).**
  - 재생에너지의 사적·공적 경제학: Borenstein (2012), *JEP* 26(1): 67–92. — [doi:10.1257/jep.26.1.67](https://doi.org/10.1257/jep.26.1.67)
  - 전기차의 환경 편익은 그 지역 발전 구성에 달려 있다: Holland, Mansur, Muller and Yates (2016), *AER* 106(12): 3700–3729. 한국의 2035 '신차 70% 전기차' 목표를 평가하는 결정적 가정(한국의 발전 믹스)을 준다. — [doi:10.1257/aer.20150897](https://doi.org/10.1257/aer.20150897)
  - 정태적 비용과 동태적 비용(학습)에 따른 감축 비용의 차이: Gillingham and Stock (2018), *JEP* 32(4): 53–72. — [doi:10.1257/jep.32.4.53](https://doi.org/10.1257/jep.32.4.53)
  - 방향이 있는 기술 진보와 환경: Acemoglu, Aghion, Bursztyn and Hemous (2012), *AER* 102(1): 131–166. 탄소세만으로는 부족하고 연구 보조금이 함께 필요할 수 있다는 결론으로, 피구의 처방(1장)이 무엇을 고정했는지 다시 묻는다. — [doi:10.1257/aer.102.1.131](https://doi.org/10.1257/aer.102.1.131)
  - Tietenberg 12장(에너지 정책), 15장(교통), 14.42(에너지 효율, 석유 고갈), Kolstad 20장(환경·성장·혁신)에 있다. — [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187); [14.42](https://ocw.mit.edu/courses/14-42-environmental-policy-and-economics-spring-2011/pages/syllabus/); [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
  - Davis–Caldeira(2010, *PNAS* 107(12): 5687–5692). **[서지 미검증]**
- **→ 제안.** 유지한다. 장을 늘릴 여유가 있으면 이 장 뒤에 '에너지 전환: 전력 시장, 재생에너지, 전기차'를 따로 둔다(최대안). 아니면 이 장의 결정적 가정 단락(규제된 전기요금)을 '전력 시장'의 절로 키우고, Holland 외(2016)를 증거로 더한다. 한국 자료: 전력거래소 전력통계정보시스템(EPSIS)의 발전원별 발전량, 한국에너지공단 신·재생에너지 보급통계(URL은 이번에 확인하지 않음).

#### 13장. 탄소세는 누가 지는가
- **현재 설계.** 지출 쪽과 소득 쪽(Fullerton–Heutel 2007), Goulder 외(2019), 탄소 배당, Douenne–Fabre(2022).
- **담아야 할 것.**
  - Fullerton and Heutel (2007)의 학술지는 *Journal of Public Economics* 91(3–4): 571–591이다. — [doi:10.1016/j.jpubeco.2006.07.004](https://doi.org/10.1016/j.jpubeco.2006.07.004)
  - Goulder, Hafstead, Kim and Long (2019), *JPubE* 175: 44–64. — [doi:10.1016/j.jpubeco.2019.04.002](https://doi.org/10.1016/j.jpubeco.2019.04.002)
  - Douenne and Fabre (2022), *AEJ: Policy* 14(1): 81–110. — [doi:10.1257/pol.20200092](https://doi.org/10.1257/pol.20200092)
  - **새 증거(2026).** EU의 탄소 가격 충격이 저소득 가구의 소비를 더 크게 줄이고, 그 경로가 주로 소득(일자리) 쪽이라는 결론: Känzig (2026), "The Unequal Economic Consequences of Carbon Pricing", *AER* 116(11): 4003–4040. 설계의 양손잡이 결론('소득 쪽 경로는 누진적')과 반대 방향의 증거이므로 반증 칸에 넣는다. **[내용 미검증: 결론 요약은 작업논문판의 기억에 기댐]** — [doi:10.1257/aer.20230448](https://doi.org/10.1257/aer.20230448)
  - 환경 피해의 분포(환경 정의): Banzhaf, Ma and Timmins (2019), *JEP* 33(1): 185–208. Hsiang, Oliva and Walker(2019, REEP)와 Pizer–Sexton(2019, REEP)은 Kolstad 6장의 읽기다. Tietenberg 10장은 '독성 물질과 환경 정의'다. — [doi:10.1257/jep.33.1.185](https://doi.org/10.1257/jep.33.1.185); [Reed](https://www.reed.edu/economics/resources/environmental-economics-3rd-ed.html)
- **→ 제안.** 장 제목을 '탄소세와 오염은 누가 지는가'로 넓혀, 정책 비용의 분포와 피해 자체의 분포를 함께 다룬다. Känzig(2026)를 반증 칸에 넣는다.

#### 설계에 없는 주제의 근거: 대기오염과 건강
- 풍향의 변동을 도구로 쓴 미국 고령자의 PM2.5 사망·의료비: Deryugina, Heutel, Miller, Molitor and Reif (2019), *AER* 109(12): 4178–4219. — [doi:10.1257/aer.20180279](https://doi.org/10.1257/aer.20180279)
- 중국 화이허(淮河) 난방 정책의 회귀불연속: Chen, Ebenstein, Greenstone and Li (2013), *PNAS* 110(32): 12936–12941. 재추정: Ebenstein, Fan, Greenstone, He and Zhou (2017), *PNAS* 114(39): 10384–10389. **[내용 미검증: PM10 10µg/m³당 기대수명 감소 폭]** — [doi:10.1073/pnas.1300018110](https://doi.org/10.1073/pnas.1300018110); [doi:10.1073/pnas.1616784114](https://doi.org/10.1073/pnas.1616784114)
- **한국.** 중국발 오염이 황사를 타고 한국 사망률을 높였는가: Jia and Ku (2019), "Is China's Pollution the Culprit for the Choking of South Korea? Evidence from the Asian Dust", *Economic Journal* 129(624): 3154–3188. 한국의 국경 간 오염(외부효과가 나라 사이에 있을 때 1장의 코스 협상이 불가능하다)을 측정한 설계 논문이다. — [doi:10.1093/ej/uez021](https://doi.org/10.1093/ej/uez021)
- 장기 효과: 1970년 청정대기법의 출생 코호트 노출과 성인기 소득, Isen, Rossin-Slater and Walker (2017), *JPE* 125(3): 848–902. 시험일의 오염과 장기 소득, Ebenstein, Lavy and Roth (2016), *AEJ: Applied* 8(4): 36–65. — [doi:10.1086/691465](https://doi.org/10.1086/691465); [doi:10.1257/app.20150213](https://doi.org/10.1257/app.20150213)
- MIT 14.42의 STATA 과제(대기오염이 영아 사망을 일으키는가)와 Tietenberg 8장(고정 오염원의 지역 대기오염)에 있다. — [14.42](https://ocw.mit.edu/courses/14-42-environmental-policy-and-economics-spring-2011/pages/syllabus/); [Tietenberg](https://www.routledge.com/Environmental-and-Natural-Resource-Economics/Tietenberg-Lewis/p/book/9781032101187)
- 미세먼지 계절관리제는 2019년 12월에 시작되어 매년 12월~3월에 시행된다. 첫해 PM2.5 농도가 크게 내려갔다는 정부 발표가 있다. 그러나 같은 시기에 기상과 코로나19가 겹쳐 효과의 식별이 어렵다. **[미검증: 시작 시점과 수치는 기억에 기댄 것으로, 환경부·기후에너지환경부 원자료를 확인할 것]**

### Inferences

#### 빠진 주제
1. **대기오염과 건강**(Chay–Greenstone 2003, Deryugina 외 2019, 화이허 두 연구, Jia–Ku 2019, Isen 외 2017). 14.42와 Tietenberg 8장에 있다. 한국 독자에게 미세먼지는 가장 가까운 환경 문제인데 설계에서는 1장 증거와 7장 연습에만 나온다. 한국 고유의 질문(국경을 넘는 오염, 계절관리제의 효과)을 세울 수 있다.
2. **기후 피해의 실증 추정과 적응**(Burke–Hsiang–Miguel 2015, Carleton 외 2022, Barreca 외 2016, Hsiang 2016). 설계는 Deschênes–Greenstone 한 편만 쓴다. DICE의 이차 피해 함수(ψ₂ = 0.003467)를 실증 피해 함수와 대조하는 일이 10장의 반증 조건인데, 그 실증 쪽이 장으로 없다.
3. **에너지 전환**(재생에너지, 전력 시장, 전기차, 방향이 있는 기술 진보). Tietenberg 12·15장, 14.42, Kolstad 20장에 있다.
4. **탄소국경조정(CBAM)과 누출.** 2026년부터 한국 철강·알루미늄 수출에 직접 걸린다. Kolstad 19장이 Clausing–Wolfram(2023)을 읽힌다.
5. **비용편익분석과 VSL.** 두 교재 모두에 있다. 9~10장의 사망 피해를 화폐로 바꾸려면 필요하다.
6. **직접 규제(기준)와 집행.** Kolstad 11·17장에 있다. 수단 비교(4장)의 셋째 축으로 절을 둔다.
7. **환경 정의.** 13장의 확장으로 다룬다.
8. 장으로 세우지 않아도 되는 것: 수질, 산림, 생태계 서비스, 지속가능성 지표(Tietenberg에는 있으나 시리즈의 '한 가지 변화'와 거리가 있다). 환경 쿠즈네츠 곡선은 11장이나 새 국경 장의 한 절로 둔다.

#### 고칠 장(제안 목차, 15장)
1. 오염은 값이 매겨지지 않은 거래다 (긴장: 피구 대 코스)
2. 모두가 쓰는 자원은 남용된다
3. 고갈되는 자원과 호텔링 규칙 (양손잡이: 녹색 역설)
4. 세금인가, 배출권인가, 기준인가 (+직접 규제의 절)
5. 배출권거래제: 한국과 유럽 (+Colmer 외 2025, Bayer–Aklin 2020, 제4차 할당계획의 유상할당 경로)
6. 피구세는 한계피해와 같아야 하는가 (+Metcalf–Stock 2023)
7. 시장이 없는 것의 값: 집값, 설문, 생명의 값 (+VSL과 비용편익분석)
8. **대기오염과 건강: 미세먼지의 피해 D를 측정한다** (새 장. 1장의 D를 자료로 세운다. Deryugina 외 2019의 풍향 도구, 화이허 회귀불연속, Jia–Ku 2019의 황사, 계절관리제. 숨은 축: 오염의 출처가 국내인가 국외인가. 국외 출처이면 1장의 두 처방이 모두 쓸 수 없다는 긴장이다. 자료: 에어코리아, KOSIS 사망원인통계, 기상청 바람 자료)
9. 먼 미래를 얼마로 세는가: 할인율과 한 세기 뒤의 층 (설계의 8장과 9장을 합친다. 긴장: 시장인가 윤리인가)
10. **기후 피해를 측정한다: 날씨의 변동과 적응** (설계 9장의 증거 부분을 새 장으로. Deschênes–Greenstone 2011, Barreca 외 2016, Carleton 외 2022, Burke–Hsiang–Miguel 2015, Dell–Jones–Olken 2012. 양손잡이: 더운 지역의 낮은 기온 민감도는 적응(경로 1)이거나 선택된 인구 구성(경로 2)이다)
11. 탄소의 사회적 비용을 계산한다 (+EPA 2023, DICE-2023, 행정명령 14154를 한 표로)
12. 기후 협정은 나라 사이의 공공재 게임이다 (+2035 NDC 53~61%의 범위형 목표)
13. **국경을 넘는 탄소: 누출, 오염 피난처, 탄소국경조정** (새 장. Copeland–Taylor 2004, Fowlie–Reguant–Ryan 2016, Clausing–Wolfram 2023, EU CBAM 2026. 연습: 산업연관표와 관세청 수출 자료로 한국 철강의 EU 수출에 담긴 탄소와 CBAM 부담을 계산한다. 14장의 행렬과 같은 도구다)
14. 탄소 가격은 공급망을 따라 전해진다 (+전력 시장과 전기차, Holland 외 2016, Acemoglu 외 2012)
15. 탄소세와 오염은 누가 지는가 (+Känzig 2026, 환경 정의)

- **순서의 근거.** 대기오염(8장)은 가치 측정(7장)의 직접 응용이자 '긴 시간'이 들어오기 전 마지막의 즉시 피해 장이다. 9장(할인)에서 긴 시간이 본격적으로 들어오고, 10장(피해 측정), 11장(SCC)이 이어진다. 13장(국경)은 협정(12장)이 '비참가국에 불이익이 없다'고 고정한 값을 드러내는 장이다. 공급망(14장) 앞에 두어 같은 산업연관 행렬을 국경 안과 밖에서 두 번 쓴다.
- **최대안(16장).** 14장에서 '에너지 전환: 전력 시장, 재생에너지, 전기차'를 독립된 장으로 뺀다.
- **최소안(14장).** 13장(국경)을 12장의 둘째 절로 넣는다.

### Gaps
- Harvard Ec 1661(질문에 나온 번호), Stanford Econ 155, Berkeley EEP 100·Econ 125, LSE·Yale 환경경제학 강의계획서와 한국 대학 강의계획서(검색 한도 소진).
- 제4차 할당계획의 최종 수치(발전 부문 연도별 유상할당 비율, 비발전 부문의 적용 범위, 총량)는 언론 보도로만 확인했다. 기후에너지환경부 의결 원문을 확인해야 한다.
- 2024-08-29 헌법재판소의 탄소중립기본법 제8조 제1항 헌법불합치 결정(2031년 이후 목표의 부재)과 그에 따른 개정(2025-11-11 개정, 법률 제21122호, 2026-11-12 시행)의 내용은 확인하지 못했다. 헌재 결정 날짜와 내용은 기억에 기댄 것이다.
- 미세먼지 계절관리제의 시작 시점과 효과에 대한 공식 평가나 학술 평가. 한국 K-ETS의 인과 효과를 추정한 학술 연구.
- 한국 예비타당성조사의 사회적 할인율(4.5%)과 생명 가치 지침, 한국의 공식 SCC 부재 여부.
- Kotz–Levermann–Wenz(2024)의 철회 여부.
- Rennert 외(2022)의 185달러, Drupp 외(2018)의 설문 수치, Barreca 외(2016)의 감소 폭, Colmer 외(2025)의 감축률, Känzig(2026)의 결론은 원문으로 다시 확인하지 못했다.
- CBAM 인증서 판매일 표현이 출처마다 다르다(2027-02-01 대 '2027년 2월'). EU 공식 '확정 체제' 페이지를 열어 확인해야 한다.
- 설계가 인용한 Coase(1960), Hotelling(1931), Gordon(1954), Roberts–Spence(1976), Montgomery(1972), Hahn(1984), Rosen(1974), Ramsey(1928), Barrett(1994), Aichele–Felbermayr(2015), Davis–Caldeira(2010), Goulder(1995), Parry(1995)의 학술지 서지는 대조하지 않았다.

---

## 권 21. 경제사 — 장마다 무엇이 들어가야 하는가

### Takeaway
설계의 12장은 '모형이 맞는 시기'를 측정하는 방법으로서의 역사라는 관점이 분명하다. 맬서스, 대분기, 산업혁명, 인구 변천, 세계화, 대공황, 브레턴우즈, 식민 경계, 철도, 은행 연결망, 분포까지 표준 주제의 대부분이 들어 있다. 고쳐야 할 것은 셋이다. (1) **식민지기 조선의 성장 논쟁(식민지 근대화론 대 수탈론)이 장으로 없다.** 12장이 1910~2025년을 한 장에 담고 토지조사사업을 규칙 목록에 한 줄로 적을 뿐이다. 자료(김낙년 외의 추계, Cha–Kim 2012, Kimura 1993)와 해석(Kohli 1994 대 Haggard–Kang–Moon 1997)이 학술지에 정리되어 있으므로, 반증 조건이 붙은 경쟁 가설의 장으로 세울 수 있다. (2) **국가와 제도의 역사(명예혁명, 대서양 무역, 노예무역)**와 **따라잡기(거셴크론, 일본, 소련)**가 없다. LSE EH101의 순서(선도국, 따라잡기, 실패)와 맞지 않는다. (3) 산업혁명의 앨런 가설에 대한 출간된 비판(Humphries 2013, Stephenson 2018, Humphries–Weisdorf 2019, Kelly–Mokyr–Ó Gráda 2023)이 반증 칸에 없다. 12장을 15장으로 바꾸는 안을 제안한다.

### Cited Findings

#### 1장. 맬서스 경제
- **현재 설계.** 출생·사망과 소득, 흑사병, Ashraf–Galor(2011), Clark(2007), 매디슨의 잉글랜드.
- **담아야 할 것.**
  - Ashraf and Galor (2011), "Dynamics and Stagnation in the Malthusian Epoch", *AER* 101(5): 2003–2041. — [doi:10.1257/aer.101.5.2003](https://doi.org/10.1257/aer.101.5.2003)
  - 흑사병의 경제적 효과 개관: Jedwab, Johnson and Koyama (2022), *JEL* 60(1): 132–178. 설계의 '흑사병은 인구만 줄인 충격' 가정을 시험하는 정리다. — [doi:10.1257/jel.20201639](https://doi.org/10.1257/jel.20201639)
  - 잉글랜드 실질임금 1209~2004년: Clark (2005), *JPE* 113(6): 1307–1340. — [doi:10.1086/498123](https://doi.org/10.1086/498123)
  - 일당이 아니라 연간 계약 임금으로 다시 잰 실질소득은 1650년 이후의 경로가 다르다: Humphries and Weisdorf (2019), "Unreal Wages? Real Income and Economic Growth in England, 1260–1850", *Economic Journal* 129(623): 2867–2887. 맬서스 모형의 반증 조건(1800년 이전의 지속적인 1인당 소득 증가)에 직접 닿는다. **[내용 미검증: 결론 요약]** — [doi:10.1093/ej/uez017](https://doi.org/10.1093/ej/uez017)
- **→ 제안.** 유지한다. 반증 칸에 '연간 노동일수와 계약 형태에 따라 1800년 이전 소득 경로가 달라진다'(Humphries–Weisdorf 2019)를 더한다. 2장의 결정적 가정(연간 노동 일수)과 같은 숨은 축이다. 조선 후기 실질임금과 쌀값 자료(차명수 2014 등)로 한국판 연습을 둔다.

#### 2장. 대분기를 임금으로 측정한다
- **현재 설계.** 후생 비율(Allen 2001), Allen 외(2011), Pomeranz(2000).
- **담아야 할 것.**
  - Allen (2001), *Explorations in Economic History* 38(4): 411–447. — [doi:10.1006/exeh.2001.0775](https://doi.org/10.1006/exeh.2001.0775)
  - Allen, Bassino, Ma, Moll-Murata and van Zanden (2011), *Economic History Review* 64(S1): 8–38. — [doi:10.1111/j.1468-0289.2010.00515.x](https://doi.org/10.1111/j.1468-0289.2010.00515.x)
  - **국민계정 쪽의 측정.** 중국의 1인당 GDP를 980~1850년에 걸쳐 추계해 유럽과 비교한 Broadberry, Guan and Li (2018), *JEH* 78(4): 955–1000. 임금과 GDP라는 두 측정이 다른 시기를 대분기로 가리키는지가 설계 연습('실질임금과 1인당 GDP가 다른 순위를 줄 때')의 직접 재료다. **[내용 미검증: 분기 시점]** — [doi:10.1017/S0022050718000529](https://doi.org/10.1017/s0022050718000529)
  - **동아시아 안의 비교.** 일본 제국 안(일본, 조선, 대만)의 미숙련 임금 격차: Cha (2015), *Economic History Review* 68(1): 23–47. 대분기 장에 한국을 넣는 다리다. — [doi:10.1111/ehr.12053](https://doi.org/10.1111/ehr.12053)
- **→ 제안.** 유지하되 Broadberry–Guan–Li(2018)를 둘째 증거로, Cha(2015)를 한국 연습으로 더한다.

#### 3장. 산업혁명
- **현재 설계.** 앨런의 고임금·값싼 에너지 가설(기법 선택의 문턱), Mokyr의 지식, Fernihough–O'Rourke(2021)의 탄전 거리, Crafts(1985).
- **담아야 할 것.**
  - Allen (2011), "Why the industrial revolution was British: commerce, induced invention, and the scientific revolution", *Economic History Review* 64(2): 357–384. — [doi:10.1111/j.1468-0289.2010.00532.x](https://doi.org/10.1111/j.1468-0289.2010.00532.x)
  - **고임금 가설에 대한 출간된 비판.**
    - Humphries (2013), "The lure of aggregates and the pitfalls of the patriarchal perspective: a critique of the high wage economy interpretation of the British industrial revolution", *EHR* 66(3): 693–714. 성인 남성 일당만으로 가계 소득을 대신한 것을 비판하고, 여성과 아동의 낮은 임금이 초기 공장의 노동력이었다는 점을 든다. — [doi:10.1111/j.1468-0289.2012.00663.x](https://doi.org/10.1111/j.1468-0289.2012.00663.x)
    - Stephenson (2018), "'Real' wages? Contractors, workers, and pay in London building trades, 1650–1800", *EHR* 71(1): 106–132. 앨런의 런던 건설 임금 계열이 노동자의 실제 임금이 아니라 청부업자의 청구 단가라는 비판이다. — [doi:10.1111/ehr.12491](https://doi.org/10.1111/ehr.12491)
    - Humphries and Weisdorf (2019), 위 1장.
  - **대안 가설(인적자본·기계 숙련).** Kelly, Mokyr and Ó Gráda (2014), "Precocious Albion", *ARE* 6: 363–389. Kelly, Mokyr and Ó Gráda (2023), "The Mechanics of the Industrial Revolution", *JPE* 131(1): 59–94. 카운티 수준의 기계 숙련 노동력이 산업화를 예측한다는 결론이다. **[내용 미검증: 결론 요약]** — [doi:10.1146/annurev-economics-080213-041042](https://doi.org/10.1146/annurev-economics-080213-041042); [doi:10.1086/720890](https://doi.org/10.1086/720890)
  - 두 견해의 정리: Crafts (2011), "Explaining the first Industrial Revolution: two views", *European Review of Economic History* 15(1): 153–168. — [doi:10.1017/S1361491610000201](https://doi.org/10.1017/s1361491610000201)
  - Mokyr는 2025년 노벨경제학상의 절반을 받았다(canon_fields). — [NBER](https://www.nber.org/news/philippe-aghion-peter-howitt-and-joel-mokyr-awarded-2025-nobel-prize)
  - Fernihough and O'Rourke(2021, *Economic Journal*). **[서지 미검증: 권·쪽]**
- **→ 제안.** 유지한다. 반증 칸을 고쳐 앨런 가설의 두 가지 측정 비판(Humphries의 가계 단위, Stephenson의 임금 계열)을 '숨은 축(w의 측정)'으로 세운다. Kelly–Mokyr–Ó Gráda(2023)를 경쟁 가설의 증거로 둔다. 질문에 나온 경쟁 가설 구조(next-series 4.2)와 맞는다.

#### 4장. 인구 변천
- **현재 설계.** 수와 질의 대체, 크레머의 아이디어 경로, Galor–Weil(2000)의 통합 성장 이론, Becker–Cinnirella–Woessmann(2010), 한국 합계출산율.
- **담아야 할 것.**
  - Galor and Weil (2000), *AER* 90(4): 806–828. — [doi:10.1257/aer.90.4.806](https://doi.org/10.1257/aer.90.4.806)
  - Kremer (1993), *QJE* 108(3): 681–716. — [doi:10.2307/2118405](https://doi.org/10.2307/2118405)
  - Becker, Cinnirella and Woessmann (2010), *JEG* 15(3): 177–204. — [doi:10.1007/s10887-010-9054-x](https://doi.org/10.1007/s10887-010-9054-x)
  - 통합 성장 이론에 대한 비판 서평: Durlauf (2023), *Population and Development Review*(canon_fields). — [doi:10.1111/padr.12566](https://doi.org/10.1111/padr.12566)
  - **여성의 노동.** 개발 과정에서 여성 경제활동 참가율이 U자를 그린다는 Goldin(1994, NBER WP 4707; Schultz 편 1995에 수록). 미국 여성 고용의 '조용한 혁명': Goldin (2006), *AER P&P* 96(2): 1–21. Goldin의 2023년 노벨상 수상은 기억에 기댄 것이다. — [doi:10.3386/w4707](https://doi.org/10.3386/w4707); [doi:10.1257/000282806777212350](https://doi.org/10.1257/000282806777212350)
- **→ 제안.** 유지하고, 수와 질의 대체에 '어머니의 시간의 가치'(여성 임금)를 둘째 숨은 축으로 더한다. Goldin의 U자를 한국 자료(KOSIS 경제활동인구조사의 여성 참가율)로 그리는 연습을 둔다.

#### 5장. 두 번의 세계화
- **현재 설계.** 스톨퍼–새뮤얼슨, 이민, O'Rourke–Williamson(1999), Feyrer(2019).
- **담아야 할 것.** EH101의 읽기 목록이 O'Rourke–Williamson(1999)과 Eichengreen(2008)을 같이 쓴다. 이 장과 6장의 짝은 강좌 구성과 맞다. — [LSE EH101](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2025_EH101.htm)
  - Feyrer(2019, *AEJ: Applied* 11(4): 1–35). **[서지 미검증]**
- **→ 제안.** 유지한다. 1876년 개항 이후 조선의 쌀·콩 수출과 가격 수렴을 한국 연습으로 둔다(자료: 『한국의 장기통계』 무역 계열. 낙성대경제연구소 사이트에 1877~2015 무역 그래프가 있다고 canon_fields가 기록했다).

#### 6장. 금본위제와 대공황
- **현재 설계.** 금본위제 아래 IS–LM, Eichengreen(1992), Bordo–Rockoff(1996), Eichengreen–Sachs(1985), Richardson–Troost(2009), 1930~1931년 일본과 조선.
- **담아야 할 것.**
  - Eichengreen and Sachs (1985), *JEH* 45(4): 925–946. — [doi:10.1017/S0022050700035178](https://doi.org/10.1017/s0022050700035178)
  - Eichengreen and Temin (2000), "The Gold Standard and the Great Depression", *Contemporary European History* 9(2): 183–207. — [doi:10.1017/S0960777300002010](https://doi.org/10.1017/s0960777300002010)
  - Richardson and Troost (2009)의 학술지는 *JPE* 117(6): 1031–1073이다. 같은 경계 설계를 다시 검토한 Jalil (2014), *JEH* 74(1): 259–273. — [doi:10.1086/649603](https://doi.org/10.1086/649603); [doi:10.1017/S0022050714000096](https://doi.org/10.1017/s0022050714000096)
  - 대공황을 끝낸 것은 통화 확장이라는 Romer (1992), *JEH* 52(4): 757–784. — [doi:10.1017/S002205070001189X](https://doi.org/10.1017/s002205070001189x)
  - Bernanke(1983, *AER* 73(3): 257–276)의 비화폐적 경로(신용 경로). Crossref에서는 NBER판(w1054)만 확인했다. **[서지 미검증: 학술지판 쪽]** — [doi:10.3386/w1054](https://doi.org/10.3386/w1054)
- **→ 제안.** 유지한다. Bernanke(1983)의 신용 경로를 10장(은행 연결망)으로 넘기는 다리로 적는다.

#### 7장. 브레턴우즈와 대인플레이션
- **현재 설계.** 트리핀, 테일러 원리, Clarida–Galí–Gertler(2000), Stock–Watson, Sims–Zha, Sargent(1982), Primiceri(2006), 한국 1998년 물가안정목표제.
- **담아야 할 것.**
  - Clarida, Galí and Gertler (2000), *QJE* 115(1): 147–180. — [doi:10.1162/003355300554692](https://doi.org/10.1162/003355300554692)
  - EH101이 '국제 경제 제도(금본위제와 IMF)'를 한 주제로 묶는다. — [LSE EH101](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2025_EH101.htm)
  - Primiceri(2006), Stock–Watson(2002), Sims–Zha(2006), Sargent(1982), Bordo–Eichengreen 편(1993). **[서지 미검증]**
- **→ 제안.** 유지한다. 2021~2023년 인플레이션을 '규칙이 그대로일 때 충격이 커진 경우'의 반증 사례로 연습에 더한다.

#### 8장. 식민 규칙의 효과를 경계에서 측정한다
- **현재 설계.** 운명의 역전(AJR 2002), AJR(2001)과 Albouy, 경계 회귀불연속, Dell(2010), Banerjee–Iyer(2005), Kelly(2019)와 Conley–Kelly(2025)의 공간 잡음 위약 검정.
- **담아야 할 것.**
  - Acemoglu, Johnson and Robinson (2002), "Reversal of Fortune", *QJE* 117(4): 1231–1294. — [doi:10.1162/003355302320935025](https://doi.org/10.1162/003355302320935025)
  - Dell (2010), *Econometrica* 78(6): 1863–1903. — [doi:10.3982/ECTA8121](https://doi.org/10.3982/ecta8121)
  - **노예무역과 지속성.** Nunn (2008), "The Long-Term Effects of Africa's Slave Trades", *QJE* 123(1): 139–176. Nunn and Wantchekon (2011), "The Slave Trade and the Origins of Mistrust in Africa", *AER* 101(7): 3221–3252. 질문에 나온 'institutions and persistence (Nunn)'의 표준 두 편이고, 설계에 없다. — [doi:10.1162/qjec.2008.123.1.139](https://doi.org/10.1162/qjec.2008.123.1.139); [doi:10.1257/aer.101.7.3221](https://doi.org/10.1257/aer.101.7.3221)
  - 개관: Nunn (2009), "The Importance of History for Economic Development", *ARE* 1: 65–92. Voth (2021), "Persistence – myth and mystery", Bisin and Federico 편 *The Handbook of Historical Economics*, 243–267. — [doi:10.1146/annurev.economics.050708.143336](https://doi.org/10.1146/annurev.economics.050708.143336); [doi:10.1016/B978-0-12-815874-6.00015-0](https://doi.org/10.1016/b978-0-12-815874-6.00015-0)
  - **비판(검증함).** Kelly (2019), "The Standard Errors of Persistence", SSRN 3398303. Conley and Kelly (2025), *JIE* 153: 104027. — [doi:10.2139/ssrn.3398303](https://doi.org/10.2139/ssrn.3398303); [doi:10.1016/j.jinteco.2024.104027](https://doi.org/10.1016/j.jinteco.2024.104027)
  - 충돌자 편의: Schneider (2020), "Collider bias in economic history research", *EEH* 78: 101356. 계량경제사의 방법론 위치: Abramitzky (2015), "Economics and the Modern Economic Historian", *JEH* 75(4): 1240–1251. — [doi:10.1016/j.eeh.2020.101356](https://doi.org/10.1016/j.eeh.2020.101356); [doi:10.1017/S0022050715001667](https://doi.org/10.1017/s0022050715001667)
  - 반대 방향의 지속성: Dell and Olken (2020), *RES* 87(1): 164–203(개발경제학 4장 참조). — [doi:10.1093/restud/rdz017](https://doi.org/10.1093/restud/rdz017)
  - Banerjee–Iyer(2005, *AER* 95(4): 1190–1213). **[서지 미검증]**
- **→ 제안.** 장 제목을 '식민 규칙과 노예무역의 지속성을 측정한다'로 넓혀 Nunn의 두 편을 '도구변수 설계(노예 수출지까지의 거리)'의 사례로 더한다. 그 뒤 Kelly의 위약 검정을 세 설계(경계, 도구, 거리)에 모두 거는 구성으로 바꾼다. Schneider(2020)의 충돌자 점검을 증거 칸의 공통 점검으로 둔다(next-series 4.2의 권고).

#### 9장. 철도가 시장을 잇는다
- **현재 설계.** 시장 접근도(Donaldson–Hornbeck 2016), Fogel(1964)의 사회적 절약, Donaldson(2018), 경부선.
- **담아야 할 것.**
  - Donaldson (2018), "Railroads of the Raj", *AER* 108(4–5): 899–934. — [doi:10.1257/aer.20101199](https://doi.org/10.1257/aer.20101199)
  - Donaldson and Hornbeck (2016), *QJE* 131(2): 799–858. — [doi:10.1093/qje/qjw002](https://doi.org/10.1093/qje/qjw002)
- **→ 제안.** 유지한다.

#### 10장. 은행 공황은 예치의 연결망을 따라 전해졌다
- **현재 설계.** 코레스 연결망, Allen–Gale(2000), Eisenberg–Noe(2001), Mitchener–Richardson(2019), SVB.
- **담아야 할 것.**
  - Mitchener and Richardson (2019)의 학술지는 *JPE* 127(2): 465–507이다. — [doi:10.1086/701034](https://doi.org/10.1086/701034)
  - canon_fields는 Allen VSI가 불평등과 금융을 빠뜨렸다는 서평을 근거로 1997년 위기를 다루는 금융 장을 따로 두라고 권했다. 한국 쪽 자료는 이제민(2017), KDI 『한국경제 60년사』, 김대일·왕윤종 외(2008)이고, 강만수(2024)는 증언으로만 쓴다. — [OFCE 서평](https://www.ofce.sciences-po.fr/blog/?p=4592); [이제민 2017(알라딘)](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=170463000)
  - Allen–Gale(2000, *JPE* 108(1): 1–33), Eisenberg–Noe(2001, *Management Science* 47(2): 236–249). **[서지 미검증]**
- **→ 제안.** 유지하고, 1997년 한국의 은행·종금사와 단기 외채의 연결을 이 장의 둘째 시기로 둔다(아래 15장과 나눔).

#### 11장. 20세기의 분포: 압축과 재확대
- **현재 설계.** 파레토 보간, Kuznets(1955), Piketty–Saez(2003), Goldin–Margo(1992), 김낙년·김종일(2015).
- **담아야 할 것.**
  - Piketty and Saez (2003), *QJE* 118(1): 1–41. — [doi:10.1162/00335530360535135](https://doi.org/10.1162/00335530360535135)
  - 일본 1886~2005년의 상위 소득 집중: Moriguchi and Saez (2008), *RESTAT* 90(4): 713–734. 식민지기 조선의 소득세 자료를 해석할 비교 기준이다(같은 제국의 세제). — [doi:10.1162/rest.90.4.713](https://doi.org/10.1162/rest.90.4.713)
  - 김낙년·김종일(2015) "Top Incomes in Korea, 1933–2010: Evidence from Income Tax Statistics"는 Crossref에서 학술지판을 찾지 못했다(*Hitotsubashi Journal of Economics* 56(1)로 기억하지만 미확인). **[서지 미검증]**
  - Goldin–Margo(1992, *QJE* 107(1): 1–34), Kuznets(1955, *AER* 45(1): 1–28). **[서지 미검증]**
- **→ 제안.** 유지한다. Moriguchi–Saez(2008)를 한국 연습의 비교 계열로 더한다.

#### 12장. 한국: 어느 모형이 어느 시기에 맞는가
- **현재 설계.** 1910~2025년의 시기 구분, Young(1995)과 Hsieh(2002), Lane(2025), 김낙년·김종일(2015), 차우·바이–페론 검정. 토지조사사업, 농지개혁, HCI, 1990년 시장평균환율제, 1997년, 1998년 물가안정목표제를 규칙 변화로 둔다.
- **담아야 할 것(식민지기 성장 논쟁의 자료와 해석).**
  - **성장의 측정.** 1911~1940년 조선의 제조업 성장과 공업화를 국민계정 추계로 보인 Cha and Kim (2012), "Korea's first industrial revolution, 1911–1940", *EEH* 49(1): 60–74. — [doi:10.1016/j.eeh.2011.09.003](https://doi.org/10.1016/j.eeh.2011.09.003)
  - 공장 노동생산성(1913~1937): Kim and Park (2008), "Colonialism and Industrialisation: Factory Labour Productivity of Colonial Korea, 1913–37", *Australian Economic History Review* 48(1): 26–46. — [doi:10.1111/j.1467-8446.2007.00226.x](https://doi.org/10.1111/j.1467-8446.2007.00226.x)
  - **생활 수준(누구의 성장인가).** 일본 통치 아래 대중의 생활 수준이 나아졌는가: Kimura (1993), *JEH* 53(3): 629–652. — [doi:10.1017/S0022050700013516](https://doi.org/10.1017/s0022050700013516)
  - 제국 안의 임금 격차: Cha (2015), 위 2장.
  - **제도적 유산.** 일본 식민 통치가 한국 '발전국가'의 기원이라는 Kohli (1994), *World Development* 22(9): 1269–1293. 그 비판: Haggard, Kang and Moon (1997), "Japanese colonialism and Korean development: A critique", *World Development* 25(6): 867–881. 경제 제도 측면의 식민 유산: 김낙년(Nak Nyeon Kim) (2010), "Japan's Colonial Legacy to Korea with Special Reference to Economic Institutions", *Korean Studies Quarterly* 33(4): 359–393. 해방 전후의 단절과 연속에 대한 사실과 신화: Cha (2004), "Facts and myths about Korea's economic past", *AEHR* 44(3): 278–293. — [doi:10.1016/0305-750X(94)90004-3](https://doi.org/10.1016/0305-750x(94)90004-3); [doi:10.1016/S0305-750X(97)00012-0](https://doi.org/10.1016/s0305-750x(97)00012-0); [doi:10.25024/ksq.33.4.201012.359](https://doi.org/10.25024/ksq.33.4.201012.359); [doi:10.1111/j.1467-8446.2004.00122.x](https://doi.org/10.1111/j.1467-8446.2004.00122.x)
  - **한국어 문헌(next-series 4.2의 권고대로 나란히 놓을 것).** 이영훈 『한국경제사』 I·II(일조각 2016), 이헌창 『한국경제통사』 9판(해남 2021), 차명수 『기아와 기적의 기원』(해남 2014), 이제민(2017)은 canon_fields에서 판을 확인했다. 이영훈의 20세기 서술(근대 성장의 시작을 일본 경제로의 통합에 두는 것)이 논쟁적이라는 아산정책연구원 서평이 있다. — [canon_fields 출처: 아산 서평 PDF](https://asaninst.org/data/file/s2_1/f15af67c43af11afd7a990dc4f32fd2b_CFokhsIX_6f1818f4eecf83b72495cf4f753145181226ea9e.pdf)
  - 김낙년 편 『한국의 경제성장 1910–1945』(서울대학교출판부 2006)과 '수탈론' 쪽의 대표 저작인 허수열 『개발 없는 개발』(은행나무 2005)은 이번에 서지를 확인하지 못했다. **[서지 미검증]**
  - **장기 통계.** 김낙년·박기주·박이택·차명수 『한국의 장기통계』 1·2(해남 2018). 영문판 *Historical Statistics of Korea*(Springer 2022). 매디슨 2023. — [canon_fields: Aladin](https://www.aladin.co.kr/shop/wproduct.aspx?ItemId=132106502); [doi:10.1007/978-981-15-3874-2](https://doi.org/10.1007/978-981-15-3874-2); [GGDC](https://www.rug.nl/ggdc/historicaldevelopment/maddison/)
  - **한강의 기적(1960년 이후).** Young(1995), Hsieh(2002), Lane(2025, 위 개발경제학 '빠진 주제' 참조), Kim–Lee–Shin(2021), Choi–Levchenko(2025), Connolly–Yi(2015), Jeon–Kim(2000), Kim–Lee(2024). — 서지는 권 17 절의 링크.
- **→ 제안.** 장을 둘로 나눈다(아래 14~15장). 식민지기 장은 질문에 나온 대로 경쟁 가설과 반증 조건의 형식으로 짠다.
  - 가설 A(식민지 근대화론): 1910~1940년 1인당 GDP와 제조업이 지속적으로 성장했고, 그 성장이 1960년대 이후 성장의 제도적·인적 기반이 되었다.
  - 가설 B(수탈론, '개발 없는 개발'): 성장의 과실이 일본인과 일본 자본에 돌아갔고, 조선인의 소비와 생활 수준은 나아지지 않았다.
  - 두 가설이 각각 고정한 것: A는 영토 안 생산(GDP)을, B는 민족별 분배와 1인당 소비를 고정한다.
  - 반증 조건: A가 맞다면 조선인만의 실질임금, 신장, 1인당 쌀 소비가 GDP와 같은 방향으로 움직여야 하고, 해방 뒤 인적자본과 제도가 연속되어야 한다. B가 맞다면 영토 GDP 증가와 조선인 1인당 소비가 갈라져야 한다(Kimura 1993; Cha–Kim 2012; Cha 2004).

#### 설계에 없는 주제의 근거
- **국가, 제도, 대서양 경제.** 명예혁명 뒤 국가의 약속의 신뢰성: North and Weingast (1989), *JEH* 49(4): 803–832. 대서양 무역이 제도 변화와 성장을 낳았다: Acemoglu, Johnson and Robinson (2005), "The Rise of Europe", *AER* 95(3): 546–579. Persson–Sharp–Lampe의 부제('Knowledge, Institutions and Welfare')와 Koyama–Rubin의 제도 장이 이 주제를 둔다. — [doi:10.1017/S0022050700009451](https://doi.org/10.1017/s0022050700009451); [doi:10.1257/0002828054201305](https://doi.org/10.1257/0002828054201305)
- **따라잡기와 그 실패.** EH101의 셋째·넷째 주제가 '대륙 유럽의 따라잡기'와 '라틴아메리카의 실패'다. 유치산업 보호의 역사 자연실험(Juhász 2018, *AER* 108(11): 3339–3376)이 이 장의 증거가 될 수 있다. — [LSE EH101](https://www.lse.ac.uk/resources/calendar/courseGuides/EH/2025_EH101.htm); [doi:10.1257/aer.20151730](https://doi.org/10.1257/aer.20151730)

### Inferences

#### 빠진 주제
1. **식민지기 조선의 성장 논쟁**(식민지 근대화론 대 수탈론). 학술지에 자료와 해석이 정리되어 있다(Cha–Kim 2012, Kim–Park 2008, Kimura 1993, Cha 2004·2015, Kohli 1994 대 Haggard–Kang–Moon 1997, 김낙년 2010). 한국어 단행본(이영훈 2016, 이헌창 9판, 차명수 2014, 허수열 2005)이 서로 다른 해석을 낸다. 한국 독자에게 가장 논쟁적이면서 자료로 가릴 수 있는 주제인데, 설계에서는 12장의 규칙 목록 한 줄에 그친다.
2. **노예무역과 지속성**(Nunn 2008, Nunn–Wantchekon 2011). 질문의 'institutions and persistence (Nunn)' 항목이다.
3. **국가와 제도의 역사**(North–Weingast 1989, AJR 2005). 설계는 제도를 식민 경계(8장)로만 다룬다.
4. **따라잡기(거셴크론, 독일, 일본, 소련)와 그 실패.** EH101의 구성에 있다. 한국 장(15장)의 비교 틀이 된다. 일본 메이지 시기와 소련의 계획 공업화 자료는 이번에 확인하지 못했다(Gaps).
5. **앨런 가설의 출간된 비판**(Humphries 2013, Stephenson 2018, Humphries–Weisdorf 2019)과 경쟁 가설(Kelly–Mokyr–Ó Gráda 2023). 3장의 반증 칸에 넣는다.
6. **여성의 노동**(Goldin의 U자). 4장의 한 절로 넣는다.
7. **계량경제사의 방법론 점검**(Schneider 2020의 충돌자 편의, Abramitzky 2015). 장마다 증거 칸의 공통 점검으로 둔다.

#### 고칠 장(제안 목차, 15장)
1. 맬서스 경제 (+Jedwab–Johnson–Koyama 2022, Humphries–Weisdorf 2019)
2. 대분기를 임금으로 측정한다 (+Broadberry–Guan–Li 2018, Cha 2015)
3. 산업혁명 (+고임금 가설의 세 비판과 Kelly–Mokyr–Ó Gráda 2023)
4. 인구 변천 (+어머니의 시간, Goldin의 U자)
5. **국가와 약속: 명예혁명, 재정–군사 국가, 대서양 무역** (새 장. North–Weingast 1989, AJR 2005. 숨은 축: 국가가 약속을 어길 수 있는 정도. 반증 조건: 1688년 뒤 국채 금리와 재산권 침해의 빈도가 함께 바뀌어야 한다)
6. 두 번의 세계화
7. **따라잡기: 표준 모형과 대추진** (새 장. 국민 시장 통합, 관세, 투자 은행, 대중 교육을 묶은 따라잡기의 표준 처방과 일본·소련의 대추진. Juhász 2018. 라틴아메리카의 실패를 반증 사례로 둔다)
8. 금본위제와 대공황
9. 은행 공황은 예치의 연결망을 따라 전해졌다 (설계의 10장을 대공황 바로 뒤로 옮긴다. 1930년대와 같은 시기이고, 6장의 '최종 대부자'가 결정적 가정이다)
10. 브레턴우즈와 대인플레이션
11. 식민 규칙과 노예무역의 지속성을 측정한다 (+Nunn 2008, Nunn–Wantchekon 2011, Voth 2021. Kelly의 위약 검정을 세 설계에 모두)
12. 철도가 시장을 잇는다
13. 20세기의 분포: 압축과 재확대 (+Moriguchi–Saez 2008)
14. **식민지기 조선: 성장은 있었는가, 누구의 성장이었는가** (새 장. 설계의 12장에서 1910~1945년을 떼어 낸다. 위의 경쟁 가설 A·B와 반증 조건. 자료: 『한국의 장기통계』의 국민계정, 조선총독부 통계, Cha–Kim 2012, Kimura 1993. 1910~1918년 토지조사사업을 '재산권 규칙의 변화'로 읽고 개발경제학 3장과 잇는다)
15. 한강의 기적: 어느 모형이 어느 시기에 맞는가 (설계의 12장을 1945~2025년으로 좁힌다. 농지개혁, 수출 진흥, HCI(Lane 2025 대 Kim–Lee–Shin 2021), 1997년 외환위기, 압축된 인구 변천. 바이–페론 연습은 그대로)

- **순서의 근거.** 설계의 '바뀐 구조' 원리를 지킨다. 국가(5장)는 '규칙'이 처음 바뀌는 장으로, 산업혁명과 인구 변천이 기술과 출산 규칙을 바꾼 뒤에 둔다. 따라잡기(7장)는 세계화(6장)가 연결망을 바꾼 뒤 후발국이 무엇을 고정했는지 묻는다. 한국을 두 장(14, 15)으로 나누면, 앞의 장들이 세운 모형(맬서스, 분포, 식민 규칙, 따라잡기)을 시기별로 다시 쓰는 설계의 '이 책을 쓰는 법'이 더 분명해진다.
- **최소안(13장).** 한국 장만 둘로 나누고, 국가(5장)는 식민 지속성 장(11장)의 앞 절로, 따라잡기(7장)는 한강의 기적 장(15장)의 비교 절로 넣는다.

### Gaps
- Harvard(Ec 1342 등), Berkeley Econ 113·115, UC Davis ECN 110A/B(Clark), Northwestern(Mokyr), Yale의 경제사 강의계획서(검색 한도 소진). 서울대·연세대·고려대 경제사 강의계획서.
- Persson–Sharp–Lampe 3판과 Koyama–Rubin의 장 목록(Cambridge Core에 목차가 없었고 Mercatus는 403).
- 김낙년·김종일(2015)의 학술지 서지. 김낙년 편(2006)과 허수열(2005)의 서지. 조선총독부 통계의 KOSIS '광복이전통계' 제공 여부(기억에 기댄 것).
- 식민지기 조선인의 신장, 1인당 쌀 소비, 실질임금 계열의 출처와 수치. 이번에 원자료를 열지 못했다. 장을 쓸 때 『한국의 장기통계』와 HSK에서 직접 뽑아야 한다.
- 일본 메이지 공업화와 소련 계획 공업화의 표준 문헌(Allen의 *Farm to Factory* 등)의 서지는 확인하지 못했다.
- Humphries–Weisdorf(2019), Kelly–Mokyr–Ó Gráda(2023), Broadberry–Guan–Li(2018)의 결론 요약은 원문으로 다시 확인하지 못했다.
- 설계가 인용한 Fernihough–O'Rourke(2021), Feyrer(2019), Banerjee–Iyer(2005), Allen–Gale(2000), Eisenberg–Noe(2001), Goldin–Margo(1992), Kuznets(1955), Primiceri(2006), Sims–Zha(2006), Stock–Watson(2002), Bernanke(1983)의 학술지 서지는 대조하지 않았다.
