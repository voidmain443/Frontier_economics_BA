# 권 14 공공경제학 · 권 15 노동경제학: 2026년 교재가 장마다 담아야 할 것

작성 2026-11-19. 대상: `docs/books/14-public.md`(14장)와 `docs/books/15-labor.md`(13장). 판 확인은 `research_notes/단면 사이트 디자인과 교재 정전 검증/canon_fields.md`와 `docs/next-series.md` 4.2절을 그대로 쓰고 다시 하지 않았다.

표기. **✔CR**: 저자, 연도, 학술지, 권(호), 쪽을 Crossref 메타데이터(api.crossref.org)와 대조했고 DOI 링크를 붙였다(2026-11-19). **(미확인)**: 이번에 대조하지 못했다. 기억이나 검색 요약에 기댄 것이므로 인쇄 전에 원문으로 확인한다. **[설계]**: 설계 파일이 이미 인용한 것. 논문의 결과를 적은 수치 가운데 원문을 열어 보지 않은 것은 "(수치 원문 미대조)"로 적었다. 작업 도중 이 세션의 웹 검색 한도(에이전트 공용 200회)가 다 찼다. 그 뒤로는 이미 아는 1차 URL만 WebFetch로 열었으므로, 검색이 필요했던 몇 항목(한국 대학 강의계획서, 국민연금 재정추계의 기금 소진 연도, 한국의 출산 페널티 추정 등)은 Gaps에 남았다.

## 권 14. 공공경제학: 주요 과정과 교재는 무엇을 어떤 순서로 가르치며, 장마다 무엇이 들어가야 하는가

### Takeaway
주요 과정 다섯(Berkeley 131, 230A·230B, MIT 14.41, LSE EC325)과 표준 교재 둘(Gruber 8판, Stiglitz–Rosengard 4판), 곧 여섯 곳(230A·B를 하나로 센다) 가운데 여섯 곳 모두나 다섯 곳에 있는 주제는 귀착, 최적 소득세, 노동공급 반응, 자본·저축 과세, 연금, 건강보험, 외부효과, 공공재, 정치경제다. 과세소득 탄력성(ETI)과 법인세, 지방재정은 네 곳에 있다(2절 표). 설계의 14장은 이 가운데 연금, 건강보험의 도덕적 해이, 과세소득 탄력성(ETI), 자본·부·법인 과세, 이전 제도의 표적(EITC, 근로장려금), 탈세와 집행, 지방재정을 다루지 않는다. 대신 이론의 긴장(차선, 애로, 중위 투표자)에 세 장을 쓰고, 중급 미시(6권 12~14장), 환경(18권 1·4·6장), 거시(8권 16·17장), 행동(20권 5·8장)과 겹치는 장이 넷이다. 2025년 국민연금 개혁(보험료율 9%→13%, 소득대체율 43%)과 근로장려금(2025년 귀속 474만 가구, 5조 2,335억 원), 2026년 1월 기획재정부 분리가 한국 독자에게 바로 필요한 사례다. 제안: 4·5장을 합치고, 14장(부채와 이전)을 연금 장으로 바꾸고, ETI와 탈세, 이전과 표적, 자본·부의 과세를 더해 16장으로 한다. 건강보험을 떼어 내면 17장이다.

### Cited Findings

#### 1. 강의와 교재가 가르치는 것과 그 순서

- **Berkeley Econ 131 (Saez, 2025년 봄, 학부).** 강의 20개의 순서: 1 Introduction, 2 Theoretical Tools, 3 Government Budget and Debt, 4 Inequality, Taxes, and Transfers, 5 Tax Incidence, 6 Optimal Labor Income Taxation, 7 Taxes and Labor Supply, 8 Taxable Income Responses to Taxes, 9 Corporate Taxation, 10 Taxes on Capital and Savings, 11 Externalities, 12 Public Goods, 13 Cost-Benefit Analysis("not covered in class"), 14 Political Economy, 15 State and Local Governments, 16 Education, 17 Social Insurance: Introduction, 18 Health Insurance, 19 Social Security and Retirement, 20 Unemployment Insurance, Disability Insurance, Workers' Compensation. "There is no required textbook." 과제 셋, 중간·기말 시험. — [Berkeley Econ 131](https://eml.berkeley.edu/~saez/course131/course131.html)
- **Berkeley Econ 230A (Saez·Shapiro, 2026년 가을, 대학원).** 강의 슬라이드: Introduction and Road Map, Optimal Labor Income Taxes and Transfers, Labor Supply Responses to Taxes and Transfers, Taxable Income Elasticities, Social Security, Retirement, and Disability, Tax Incidence, Unemployment Insurance, Tax Enforcement, Capital Income Taxation. 과목 설명에는 외부효과와 공공재, 비용편익과 후생 평가, 재정연방주의도 있다. 평가는 과제, **심사 보고서(referee report)**, 기말 시험. — [Berkeley Econ 230A](https://eml.berkeley.edu/~saez/course/course.html)
- **Berkeley Econ 230B (Saez·Munoz, 2025년 봄, 대학원).** 1부(Saez): 미국 소득세와 이전, 최적 소득세와 이전, 과세에 대한 노동공급 반응, 이전에 대한 노동공급 반응, 과세소득의 반응, 사회보장과 장애보험. 2부(Munoz): Wealth Inequality, Wealth transmission and inheritances, Wealth Taxation(2회), Tax labor in a globalized world(2회). 과제 20%, 심사 보고서 10%, 기말 70%. — [Berkeley 230B 일정 PDF](https://eml.berkeley.edu/~saez/course/230B25-lec.pdf)
- **MIT 14.41 Public Finance and Public Policy (Gruber, 2024년 가을, 학부).** 강의 24개: Why Study Public Finance?, 외부효과(이론, 이론과 실제, 실제 II), 공공재, 비용편익분석, 정치경제, Local Public Goods and Fiscal Federalism, 교육, 사회보험 이론, Social Security, 기타 사회보험, 의료 I~III, 재분배와 복지 정책(2회), 조세 개관과 귀착, 귀착과 효율, 과세와 노동공급, 과세와 저축, Wealth Taxation, 법인세(2회). 교재는 Gruber 7판(2022) 하나, 중간 25%, 기말 50%, 과제 25%. — [MIT OCW 14.41 Fall 2024](https://ocw.mit.edu/courses/14-41-public-finance-and-public-policy-fall-2024/pages/syllabus)
- **LSE EC325 Public Finance (Landais·Smith, 2024/25, 학부).** I 토대(현시 선호, 시장의 후생, 평가 문제), II 기후변화와 공공정책(외부효과, 공공재, 공공선택과 정치경제), III 사회보험(일반 원리, Retirement Pensions, Health, Behavioral Public Economics), IV 불평등과 과세(소득·부의 불평등, 귀착, 노동공급 이론, 노동공급 실증, Taxes, transfers, and migration, Evasion and enforcement, Elasticity of taxable income, Optimal income taxation, Improving targeting, Taxation and savings). 권장 교재 Gruber 5판과 Barr, *The Economics of the Welfare State*, 그리고 Mirrlees Review와 IFS Deaton Review(2024). 평가는 기말 시험. — [LSE EC325 syllabus 2024/25](https://www.lse.ac.uk/united-states/Assets/Documents/Syllabus-Hub-PDFs/2025-updates/Camille-Landais-LSE-Public-Finance.pdf); [EC325 course guide 2025/26](https://www.lse.ac.uk/resources/calendar2025-2026/courseGuides/EC/2025_EC325.htm)
- **Harvard, Chetty·Bruich "Using Big Data to Solve Economic and Social Problems" (2019년 봄 마지막).** 강의 18개 가운데 1~9장이 이동성, 이웃 효과, MTO, 고등교육, 초중등 교육이고, 11~12 건강과 보험, 14~15 오염과 기후, 16 Income Taxation, 17 Behavioral Public Economics. 실증 과제 넷(Atlas, 학급 규모 RD, CMTO 실험, DataCommons). 과목 번호는 페이지에 없다(파일명은 Econ50). 과제의 Ec 1152 번호는 확인하지 못했다. — [Opportunity Insights course](https://opportunityinsights.org/course/)
- **Gruber, *Public Finance and Public Policy* 8판(©2026, 25장).** I 도입과 배경(1 왜 공공재정인가, 2 이론 도구, 3 실증 도구, 4 예산과 적자), II 외부효과와 공공재(5~6 외부효과, 7 공공재, 8 비용편익, 9 정치경제, 10 주·지방 정부 지출, 11 교육), III 사회보험과 재분배(12 사회보험, 13 Social Security, 14 실업·장애·산재보험, 15~16 건강보험, 17 소득 불평등과 이전), IV 조세(18 조세의 작동, 19 귀착, 20 비효율과 최적 과세, 21 노동공급, 22 저축, 23 Taxes on Risk Taking and Wealth, 24 기업 소득, 25 근본 세제 개혁과 소비세). 8판 신규: 3장의 편의와 RCT(직장 건강 프로그램), 23장의 부 과세, 24장의 법인세 변화. — [Macmillan 8e](https://www.macmillanlearning.com/ed/au/p/1319615988)
- **Stiglitz·Rosengard 4판(2015, 28장).** 공공부문의 크기, 효율과 시장 실패, 공공재, 외부효과, 효율과 형평, 공공 생산, 공공선택, 지출 평가(비용편익), 국방·연구, Health Care, Education, Welfare Programs, Social Insurance, 조세 입문, 귀착, 효율, 최적 과세, Taxation of Capital, 개인소득세, 법인세, A Student's Guide to Tax Avoidance, 조세 개혁, Intergovernmental Fiscal Relations, Subnational Taxes, Fiscal Deficits. — [TOC PDF](https://toc.uni.li/FLMF053532.pdf)
- **한국 교재.** 이준구·조명환 7판(문우사 2026, 24장 8편)은 한국의 재정, 사회보험, 현행 조세제도(소득세, 부가가치세, 법인세) 장을 둔다. 나성린 외 5판(박영사 2022)은 한국의 조세제도, 사회보장제도, 지방재정 장을 둔다. — [canon_fields.md, Book 14](../단면%20사이트%20디자인과%20교재%20정전%20검증/canon_fields.md); [YES24 이준구·조명환 7판](https://www.yes24.com/product/goods/171428789); [YES24 나성린 외 5판](https://www.yes24.com/product/goods/108192281)
- **Stanford Econ 141.** 과목명은 "Public Finance and Fiscal Policy"로 학사 편람에 있으나, 주차별 계획은 찾지 못했다. — [Stanford bulletin (archived)](https://swap.stanford.edu/was/20151211033644mp_/http:/exploredegrees.stanford.edu/schoolofhumanitiesandsciences/economics/economics.pdf)

#### 2. 둘 이상의 과정·교재에서 되풀이되는 주제와 설계의 대조

출처는 위 1절의 각 링크다. ●는 강의나 장이 따로 있음, ○는 다른 주제 안에 있음.

| 주제 | 131 | 230A/B | 14.41 | EC325 | Gruber 8 | S–R 4 | 설계 |
|---|---|---|---|---|---|---|---|
| 귀착 | ● | ● | ● | ● | ● | ● | 2장 |
| 최적 소득세 | ● | ● | ○ | ● | ● | ● | 13장 |
| 노동공급 반응 | ● | ● | ● | ● | ● | ○ | 없음(노동 1장) |
| 과세소득 탄력성(ETI) | ● | ● |  | ● | ○ |  | 13장의 증거로만 |
| 법인세 | ● |  | ● |  | ● | ● | 2장의 하버거만 |
| 자본·저축 과세 | ● | ● | ● | ● | ● | ● | 없음 |
| 부·상속 과세 |  | ● | ● |  | ● |  | 없음 |
| 탈세와 집행 |  | ● |  | ● |  | ● | 없음 |
| 이전 제도와 표적(EITC 등) | ○ | ● | ● | ● | ● | ● | 13장의 증거로만 |
| 연금(Social Security) | ● | ● | ● | ● | ● | ○ | 없음(9장 '시기'에 이름만) |
| 건강보험 | ● |  | ● | ● | ● | ● | 9장(역선택만) |
| 실업·장애보험 | ● | ● | ● |  | ● | ○ | 10장 |
| 외부효과 | ● | ○ | ● | ● | ● | ● | 5장 |
| 공공재 | ● |  | ● | ● | ● | ● | 4장 |
| 정치경제 | ● |  | ● | ● | ● | ● | 7·8장 |
| 지방재정·재정연방주의 | ● | ○ | ● |  | ● | ● | 없음 |
| 비용편익·후생 평가 | ○ | ○ | ● |  | ● | ● | 없음 |
| 교육 | ● |  | ● |  | ● | ● | 없음(노동 4장, 개발 10장) |
| 불평등 측정 | ● | ● |  | ● | ● |  | 12장 |
| 예산과 부채 | ● |  |  |  | ● | ● | 14장 |
| 행동 공공경제학 |  |  |  | ● |  |  | 11장 증거(행동 5·8장) |
| 이주와 과세 |  | ● |  | ● |  |  | 없음 |
| 사회선택(애로) |  |  |  |  |  | ○ | 7장 |

#### 3. 장별: 2026년 교재가 담아야 할 것과 설계의 차이

**1장. 후생 정리와 국가의 자리**
- 강의·교재의 자리: 131 강의 2, EC325 I(현시 선호, 시장의 후생, 평가 문제), Gruber 1~3장, S–R 3~4장. 정부 개입의 이유를 묻는 첫 장이지만, 어느 과정도 제2정리를 분리초평면으로 증명하는 데 시간을 쓰지 않는다. 대신 공공부문의 크기와 실증 도구(Gruber 8판 3장의 선택 편의와 RCT)를 둔다. — [Gruber 8e](https://www.macmillanlearning.com/ed/au/p/1319615988); [LSE EC325](https://www.lse.ac.uk/united-states/Assets/Documents/Syllabus-Hub-PDFs/2025-updates/Camille-Landais-LSE-Public-Finance.pdf)
- 반드시 담을 것: 두 정리와 정액 이전의 불가능(설계에 있음), 시장 실패의 목록과 그것이 이 책의 어느 장으로 가는지, 한국 공공부문의 크기(총지출, 의무지출과 재량지출, 사회보장 지출의 몫). 숫자는 열린재정(openfiscaldata.go.kr)에서 가져온다(이번에 수치 미확인).
- 한국 제도: 2026년 1월 2일 기획재정부가 재정경제부(경제정책, 세제, 국고)와 기획예산처(예산·기금 편성, 국무총리 소속)로 나뉘었고, 통계청은 국가데이터처가 되었다. 설계의 정책 메모 수신처("기획재정부에", 2·3·14장)와 "통계청의 개편 설명"(12장)을 고쳐야 한다. 세제 메모는 재정경제부, 지출 메모는 기획예산처다. — [SBS Biz 2026-01-02](https://biz.sbs.co.kr/amp/article/20000282172); [뉴시스 2026-01-03](https://www.newsis.com/view/NISX20260103_0003463888); [헤럴드 2025-09-07](https://www.heraldk.com/article/2025090702142610765)
- 설계와 비교: 중급 미시 12장(생산과 후생정리)과 경제수학 II 8장(분리초평면)이 같은 증명을 한다. 이 장은 증명을 줄여 그 장들을 가리키고, 남는 자리에 한국 재정의 크기와 "정부의 네 질문"(언제, 어떻게, 무슨 효과, 왜)을 둔다.

**2장. 조세 귀착**
- 강의·교재: 여섯 곳 모두(131 강의 5, 230A, 14.41 강의 18~19, EC325 IV.2, Gruber 19장, S–R 18장). — 위 1절 링크.
- 반드시 담을 것: 부분균형 공식과 법정 납세자의 무관성(설계에 있음), 하버거(Harberger 1962) 일반균형 (*JPE* 70(3): 215–240, [✔CR](https://doi.org/10.1086/258636)). 실증 귀착 세 가지를 더한다. (1) 사회보험료: 스웨덴 청년 사회보험료 인하(Saez, Schoefer and Seim 2019) (*AER* 109(5): 1717–1763, [✔CR](https://doi.org/10.1257/aer.20171937)). (2) 법인세: 미국 주 법인세(Suárez Serrato and Zidar 2016) (*AER* 106(9): 2582–2624, [✔CR](https://doi.org/10.1257/aer.20141702))와 독일 지방 영업세(Fuest, Peichl and Siegloch 2018) (*AER* 108(2): 393–418, [✔CR](https://doi.org/10.1257/aer.20130570)). 두 연구 모두 노동자가 상당한 몫을 진다(구체적 비율은 수치 원문 미대조). (3) 탈세가 있으면 법정 무관성이 깨진다(Kopczuk et al. 2016) (*AEJ: Economic Policy* 8(2): 251–286, [✔CR](https://doi.org/10.1257/pol.20140271))[설계].
- 한국 자료: 오피넷 유류세 인하(설계에 있음). 더할 연습: 국민연금 보험료율이 2026년부터 해마다 0.5%포인트씩 올라 2033년에 13%가 된다(아래 4절 A). 사용자와 노동자가 반씩 내는 법정 분담이 실제 부담을 정하지 않는다는 이 장의 결론을 이 인상에 적용하는 정책 메모가 2장과 연금 장을 잇는다. — [뉴시스 2025-03-20](https://www.newsis.com/view/NISX20250320_0003106817)
- 설계와 비교: 노동경제학 2장이 같은 스웨덴 연구를 쓴다. 귀착은 이 장에, 고용 반응은 노동 2장에 두어 나눈다.

**3장. 세금의 비용**
- 강의·교재: Gruber 20장, S–R 19장, 14.41 강의 19.
- 반드시 담을 것: 하버거 삼각형과 공공자금의 한계비용(설계에 있음). 펠트슈타인(Feldstein 1999) (*REStat* 81(4): 674–680, [✔CR](https://doi.org/10.1162/003465399558391))의 결과, 곧 소득세의 자중손실은 노동시간이 아니라 과세소득의 탄력성으로 정해진다는 것을 더한다. 신설 ETI 장(아래 4절 C)으로 가는 다리다. 정책마다 비용을 비교하는 현대의 틀은 공공자금의 한계가치(MVPF, Hendren 2016; Hendren and Sprung-Keyser 2020) (*Tax Policy and the Economy* 30(1): 51–89, [✔CR](https://doi.org/10.1086/685593)) (*QJE* 135(3): 1209–1318, [✔CR](https://doi.org/10.1093/qje/qjaa006))다. MCPF와 MVPF가 같은 식의 두 쪽이라는 것을 보이면 비용편익 장이 따로 없어도 된다.
- 한국 자료: 2015년 담뱃세 인상(설계에 있음). 판매량의 출처 기관을 재정경제부로 고친다.

**4장. 공공재**
- 강의·교재: 131 강의 12, 14.41 강의 5, EC325 II.5, Gruber 7장, S–R 5장.
- 반드시 담을 것: 새뮤얼슨 조건, 자발적 기부의 내시 균형, 따뜻한 만족과 구축(설계에 있음). 기부의 세후 가격 탄력성은 프랑스 개혁(Fack and Landais 2010) (*AEJ: Economic Policy* 2(2): 117–141, [✔CR](https://doi.org/10.1257/pol.2.2.117))이 본보기다.
- 한국 자료: 2014년 기부금 세액공제 전환(설계에 있음). 더할 사례: 고향사랑기부제(2023년 시행)는 기부와 지방재정을 한 제도로 묶는다(시행 연도 외 세부 수치는 미확인).
- 설계와 비교: 중급 미시 13장(외부효과와 공공재)과 게임이론 5장(공공재 게임)이 모형을 이미 다룬다. 5장과 합칠 후보다(아래 고칠 장).

**5장. 교정세**
- 강의·교재: 131 강의 11, 14.41 강의 2~4, EC325 II.4, Gruber 5~6장.
- 반드시 담을 것: 피구세, 코스, 가격과 수량. 공공경제학에만 있는 각도는 '내부성'(internality), 곧 담배와 설탕처럼 소비자 자신에게 지우는 비용에 대한 교정세와 그 역진성이다(Gruber 6장 "Environmental and Health Externalities"). Allcott, Lockwood and Taubinsky(2019, *QJE*)의 설탕세 연구가 표준 문헌이다(미확인).
- 설계와 비교: 환경경제학 1장(피구와 코스), 4장(가격 대 수량), 6장(이중 배당), 중급 미시 13장(RECLAIM 배출권)과 겹친다. 이 장의 피구·코스 부분은 그쪽으로 보내고, 남는 내부성·죄악세(담뱃세 3장과 이어진다)를 4장과 합친다. 6장(차선)의 이중 배당(Bovenberg and de Mooij 1994)은 환경경제학 6장과 같은 논문이므로 한쪽에만 둔다.

**6장. 차선: 왜곡 하나를 없애면 후생이 오르는가**
- 강의·교재: 따로 강의를 두는 과정은 없다. 차선은 Gruber 20장과 S–R 20장의 최적 상품세 안에, 램지 문제의 전제로 들어 있다.
- 반드시 담을 것: 립시–랭커스터, 바이너의 관세 동맹, 뷰캐넌(설계에 있음). 긴장의 장으로 유지한다. 이중 배당은 환경경제학 6장을 가리키는 한 단락으로 줄인다.

**7장. 사회의 선호: 애로의 불가능성**
- 강의·교재: 주요 과정 다섯은 애로를 따로 가르치지 않는다. S–R은 7장 "Efficiency and Equity"와 9장 "Public Choice"에서 다룬다. Hindriks–Myles의 사회선택 장은 이번에 목차를 확인하지 못했다.
- 반드시 담을 것: 설계 그대로(May, Condorcet, Arrow, Sen). 이 장이 13장의 사회후생 가중치 g를 정당화한다는 연결이 이 책에만 있는 값이다. 연결을 살리려면 13장의 '역최적 가중치'(현행 세율표에서 거꾸로 푼 g)를 연습으로 더한다.

**8장. 다수결과 중위 투표자**
- 강의·교재: 정치경제는 모든 과정에 있다(131 강의 14, 14.41 강의 7, EC325 II.6, Gruber 9장, S–R 9장). 지방정부와 재정연방주의도 131 강의 15, 14.41 강의 8, Gruber 10장, S–R 26~27장, 나성린 외의 지방재정 장에 있다.
- 반드시 담을 것: 블랙, 다운스, 시민-후보, 리–모레티–버틀러의 RD(설계에 있음). 더할 것: 티부(Tiebout 1956) (*JPE* 64(5): 416–424, [✔CR](https://doi.org/10.1086/257839))의 '발로 하는 투표'를 중위 투표자의 '목소리'에 대비하고, 오츠(Oates 1999) (*JEL* 37(3): 1120–1149, [✔CR](https://doi.org/10.1257/jel.37.3.1120))의 분권 정리와 교부금의 끈끈이 효과(Hines and Thaler 1995) (*JEP* 9(4): 217–226, [✔CR](https://doi.org/10.1257/jep.9.4.217))를 둔다.
- 한국 자료: 지방재정365(설계의 연습), 지방교부세, 고향사랑기부제. 교부세 산정식의 문턱은 RD의 후보다(이번에 산정식 미확인).
- 설계와 비교: 장 제목을 "다수결, 발로 하는 투표, 지방재정"으로 넓히면 빠진 재정연방주의를 장을 늘리지 않고 넣는다.

**9장. 사회보험과 역선택**
- 강의·교재: 사회보험 이론은 131 강의 17, 14.41 강의 10, EC325 III.7, Gruber 12장, S–R 16장. 건강보험은 131 강의 18, 14.41 강의 13~15(세 번), EC325 III.9, Gruber 15~16장, S–R 13장.
- 반드시 담을 것: 애컬로프, 로스차일드–스티글리츠, 아이너브–핑켈스타인–컬런 그림(Einav, Finkelstein and Cullen 2010) (*QJE* 125(3): 877–921, [✔CR](https://doi.org/10.1162/qjec.2010.125.3.877))[설계], 양의 상관 검정(설계에 있음). 더할 것: 건강보험의 도덕적 해이. RAND 건강보험 실험(Manning et al. 1987) (*AER* 77(3): 251–277, 미확인: Crossref에서 학술지판을 찾지 못함)은 본인부담이 의료 이용을 줄이는 것을 무작위로 보였고, 오리건 건강보험 실험(Finkelstein et al. 2012) (*QJE* 127(3): 1057–1106, [✔CR](https://doi.org/10.1093/qje/qjs020))은 보험 가입이 이용과 재무 부담, 자기 평가 건강을 바꾸는 것을 추첨으로 보였다. 설계가 오리건을 뺀 이유(역선택의 측정이 아니다)는 맞다. 그러나 도덕적 해이 절에서는 이 실험이 본보기다.
- 한국 자료: 국민건강보험공단 건강보험통계연보(설계에 있음). 본인부담상한제와 실손의료보험(4세대 실손의 할증·할인 구조)은 도덕적 해이와 역선택을 함께 시험하는 한국의 사례다(제도 세부와 연도는 미확인).
- 설계와 비교: 건강보험 하나를 9장에 더하거나 별도 장으로 뗀다(고칠 장 참조).

**10장. 실업보험의 크기**
- 강의·교재: 131 강의 20, 230A, 14.41 강의 12, Gruber 14장.
- 반드시 담을 것: 베일리(Baily 1978) (*JPubE* 10(3): 379–402, [✔CR](https://doi.org/10.1016/0047-2727(78)90053-1))와 체티(Chetty 2006) (*JPubE* 90(10–11): 1879–1901, [✔CR](https://doi.org/10.1016/j.jpubeco.2006.01.004))의 공식, 유동성 대 도덕적 해이(Chetty 2008) (*JPE* 116(2): 173–234, [✔CR](https://doi.org/10.1086/588585)), 그루버(Gruber 1997) (*AER* 87(1): 192–205, 미확인: Crossref에서 학술지판을 찾지 못함)의 소비 평탄화(설계에 있음). 더할 것: 독일의 나이 문턱에서 급여 기간이 바뀌는 RD(Schmieder, von Wachter and Bender 2012) (*QJE* 127(2): 701–752, [✔CR](https://doi.org/10.1093/qje/qjs010)). 한국 구직급여의 소정급여일수도 나이와 피보험기간의 구간으로 정해지므로 같은 설계를 그대로 옮길 수 있다.
- 한국 자료: 고용노동부 고용행정통계(설계에 있음). 구직급여 하한액은 최저임금의 80%에 8시간을 곱한 값이다(제도 규정, 이번에 원문 미확인). 최저임금이 2026년 10,320원, 2027년 10,700원이므로 하한은 각각 66,048원, 68,480원이 된다. 상한액이 2019년 이후의 66,000원에 머물렀다면 하한이 상한을 넘으므로, 2026년의 상한 조정 여부를 확인해야 한다(상한 조정은 미확인). 하한과 상한이 붙으면 급여가 임금과 무관해져 대체율의 변이가 사라진다. 이 장의 측정 설계가 기대는 변이가 어디서 오는지 묻는 좋은 연습이다. — [최저임금위원회 연도별 결정](https://www.minimumwage.go.kr/minWage/policy/decisionMain.do)
- 설계와 비교: 카드–체티–베버(Card, Chetty and Weber 2007) (*QJE* 122(4): 1511–, [✔CR](https://doi.org/10.1162/qjec.2007.122.4.1511))는 중급 거시경제학 9장이 이미 증거로 쓴다. 이 장에서는 위의 RD와 한국 문턱으로 바꾼다.

**11장. 램지: 무엇에 과세할 것인가**
- 강의·교재: Gruber 20장, S–R 20장, EC325 IV.8(상품세와 소득세의 최적 과세).
- 반드시 담을 것: 램지 규칙, 다이아몬드–멀리스 생산 효율(Diamond and Mirrlees 1971, *AER* 61(1)) (미확인), 애킨슨–스티글리츠(Atkinson and Stiglitz 1976) (*JPubE* 6(1–2): 55–75, [✔CR](https://doi.org/10.1016/0047-2727(76)90041-4))(설계에 있음).
- 한국 자료: 부가가치세(1977년 도입, 설계에 있음), 면세 품목과 가계동향조사의 품목별 지출(설계의 연습).
- 설계와 비교: 체티–루니–크로프트(Chetty, Looney and Kroft 2009) (*AER* 99(4): 1145–1177, [✔CR](https://doi.org/10.1257/aer.99.4.1145))는 행동경제학 5장이 장 전체로 다룬다. 이 장에서는 한 문단의 가리킴으로 줄인다.

**12장. 서로 다른 가계: 세금과 이전은 누구에게서 누구에게 가는가**
- 강의·교재: 131 강의 4, EC325 IV.1, Gruber 17장, Chetty 강의 1~5(이동성).
- 반드시 담을 것: 로렌츠 지배와 지수(설계에 있음), 행정 자료의 상위 소득 비중, 부의 분포(Saez and Zucman 2016) (*QJE* 131(2): 519–578, [✔CR](https://doi.org/10.1093/qje/qjw004)). 더할 것: 세대 간 이동성. 미국의 지역별 이동성(Chetty, Hendren, Kline and Saez 2014) (*QJE* 129(4): 1553–1623, [✔CR](https://doi.org/10.1093/qje/qju022)), 이웃 효과의 인과 추정(Chetty, Hendren and Katz 2016) (*AER* 106(4): 855–902, [✔CR](https://doi.org/10.1257/aer.20150572)), 절대 이동성의 하락(Chetty et al. 2017) (*Science* 356(6336), [✔CR](https://doi.org/10.1126/science.aal4617)), 세대 간 탄력성의 고전 추정(Solon 1992) (*AER* 82(3): 393–408, 미확인: Crossref에서 학술지판을 찾지 못함). 이동성은 재분배 정책의 목표이자 13장의 사회후생 가중치를 정하는 근거로 쓰인다.
- 한국 자료: KIPF 재정패널조사가 기본 자료다. 가계의 조세 부담과 정부로부터 받는 혜택, 재분배 효과를 측정한다. 1~17차 자료가 2025년 12월 5일에 공개되었고, 18차 자료는 12월 4일 공개 예정이며, 19차(2026년)는 5~9월에 실사했다. 형식은 Stata, CSV, SPSS, SAS. — [KIPF 재정패널](https://www.kipf.re.kr/panel/index.do). 국가데이터처의 소득이동통계(행정 자료로 만든 개인 소득 분위 이동)는 세대 안 이동성의 한국 자료 후보다(발표 주기와 수치 미확인).
- 설계와 비교: 피케티–사에즈(Piketty and Saez 2003)는 경제사 11장이 같은 논문을 쓴다. 이 장은 한국 국세통계로 바꾸고 경제사를 가리킨다.

**13장. 멀리스: 소득세의 세율표**
- 강의·교재: 131 강의 6, 230A·230B 강의 2, EC325 IV.8, Gruber 20장, S–R 20장.
- 반드시 담을 것: 멀리스(Mirrlees 1971) (*REStud* 38(2): 175–, [✔CR](https://doi.org/10.2307/2296779)), 다이아몬드(Diamond 1998, *AER* 88(1): 83–95)의 U자형 한계세율(미확인: Crossref 상위 결과가 다른 논문이었다), 사에즈(Saez 2001) (*REStud* 68(1): 205–229, [✔CR](https://doi.org/10.1111/1467-937x.00166))의 탄력성 공식, 참여 반응이 있으면 맨 아래 한계세율이 음수일 수 있다는 결과(Saez 2002) (*QJE* 117(3): 1039–, [✔CR](https://doi.org/10.1162/003355302760193959)), 정책 권고(Diamond and Saez 2011) (*JEP* 25(4): 165–190, [✔CR](https://doi.org/10.1257/jep.25.4.165)), 세 탄력성(노동공급, 조세 회피, 협상)으로 최고 세율을 다시 푼 Piketty, Saez and Stantcheva(2014) (*AEJ: Economic Policy* 6(1): 230–271, [✔CR](https://doi.org/10.1257/pol.6.1.230)).
- 한국 자료: 국세통계의 종합소득 구간별 인원(설계의 연습). 소득세 최고 세율 구간(과세표준 10억 원 초과)의 세율과 도입 연도는 이번에 확인하지 못했다.
- 설계와 비교: 집군 증거(Saez 2010; Chetty et al. 2011)는 신설 ETI 장으로 옮겨, 13장은 공식과 계산, 14장은 그 공식에 넣을 숫자의 측정으로 나눈다.

**14장. 부채와 이전: 누가 받는가가 중요한가**
- 강의·교재: 131 강의 3, Gruber 4장, S–R 28장.
- 반드시 담을 것: 기간 간 예산 제약, 리카도 등가와 그것이 깨지는 조건, r − g와 부채 동학(Blanchard 2019) (*AER* 109(4): 1197–1229, [✔CR](https://doi.org/10.1257/aer.109.4.1197)).
- 설계와 비교: 중급 거시경제학 16장(재정정책과 국가채무: 채무 동학의 안정 조건과 리카도 동등성의 조건)과 17장(서로 다른 가계: 1원을 누가 받는지)이 이 장의 모형과 증거(Kaplan, Violante and Weidner 2014; Parker et al. 2013)를 이미 쓴다. 8권은 작업 7의 선행 권이므로 독자는 이 내용을 읽고 들어온다. 이 자리를 연금 장으로 바꾸고, 부과식 연금을 '암묵적 부채'로 다루면 r − g 조건이 연금의 n + g 조건과 같은 식으로 다시 나온다(아래 4절 A).

#### 4. 빠진 주제: 무엇을 담아야 하는가

**A. 연금(공적 연금과 2025년 국민연금 개혁).** 다섯 과정과 두 교재 모두에 있다(2절 표).
- 모형: 부과식의 수익률은 인구 증가율과 생산성 증가율의 합 n + g이고(Samuelson 1958 (*JPE* 66(6): 467–482, [✔CR](https://doi.org/10.1086/258100)); Aaron 1966 (*Canadian Journal of Economics and Political Science* 32(3): 371–374, [✔CR](https://doi.org/10.2307/139995))), 적립식의 수익률은 r이다. 중첩세대 모형에서 국채와 부과식 연금은 같은 세대 간 이전이다(Diamond 1965 (*AER* 55(5): 1126–1150, 미확인: Crossref에서 학술지판을 찾지 못함)). 양손잡이: 부과식 연금은 노후 소득을 보험하고(경로 1) 민간 저축을 구축한다(경로 2. Feldstein 1974, *JPE* 82(5): 905–926, [✔CR](https://doi.org/10.1086/260246)의 큰 구축 추정은 뒤에 논쟁이 되었다. 논쟁 문헌은 이번에 대조하지 않았다). 정하는 조건은 n + g와 r의 차이와 가계가 스스로 저축하는 정도다.
- 은퇴 유인: 계속 일할 때의 암묵적 세금이 은퇴 시점을 정한다(Gruber and Wise, *Social Security and Retirement around the World*, 1999) (미확인: Crossref에 1998년 NBER 묶음만 있었다).
- 행동: 기본값이 퇴직연금 가입을 바꾼다(Madrian and Shea 2001) (*QJE* 116(4): 1149–1187, [✔CR](https://doi.org/10.1162/003355301753265543)). 덴마크 행정 자료에서 대부분의 가계는 수동적이어서 세제 보조는 다른 저축을 구축하고 자동 적립은 총저축을 늘린다(Chetty, Friedman, Leth-Petersen, Nielsen and Olsen 2014) (*QJE* 129(3): 1141–1219, [✔CR](https://doi.org/10.1093/qje/qju013)). 행동경제학 8장이 기본값을 장으로 다루므로 이 장은 연금 설계의 결론만 쓴다.
- 한국 사실(확인): 2025년 3월 20일 국회 본회의가 국민연금법 개정안을 재석 277, 찬성 193, 반대 40, 기권 44로 통과시켰다. 보험료율은 9%에서 13%로, 2026년부터 해마다 0.5%포인트씩 8년에 걸쳐 오른다(2033년 13%). 소득대체율은 2025년 기준 41.5%에서 2026년부터 43%가 된다. 국가의 지급 보장을 명문화했고, 군 복무 크레딧을 6개월에서 실제 복무기간(최대 12개월)으로, 출산 크레딧을 첫째·둘째 12개월, 셋째부터 18개월로 늘리고 상한을 없앴으며, 저소득 지역가입자 보험료의 50%를 12개월 지원한다. — [뉴시스 2025-03-20](https://www.newsis.com/view/NISX20250320_0003106817). 따라서 2026년 1월 보험료율은 9.5%다(검색 요약에 인용된 보도, 원문 미대조). — [한국경제 2025-12-04](https://www.hankyung.com/article/202512042432Y)
- 한국 사실(남은 쟁점): 자동조정장치는 이번 개혁에 빠졌다. 보험료율 13%, 소득대체율 42%에서 자동조정장치를 2036년에 도입하면 기금 소진 시점이 2072년에서 2088년으로 늦춰진다는 추계가 보도되었다. 퇴직연금 가입률은 53.2%로 보도되었다. — [뉴시스 2025-03-20 분석](https://www.newsis.com/view/NISX20250320_0003106768)
- 장의 설계 초안: 움직인다(가계의 근로기와 노후 소비, 정부의 보험료율 τ와 대체율 ρ), 고정한다(n + g와 r, 숨은 축은 보험료율), 양손잡이(보험 대 저축 구축), 깨지는 예(r > n + g이면 부과식 이행 세대의 이득이 뒤 세대의 손실로 정확히 상쇄된다), 반증 조건(보험료율 인상 뒤 가계 저축이 그만큼 줄지 않으면 완전 구축은 틀렸다), 연습(국민연금 재정계산 보고서의 가정을 바꿔 소진 연도를 다시 계산한다, 쓴다: 자동조정장치 도입에 관한 정책 메모).

**B. 건강보험.** 131, 14.41(세 강의), EC325, Gruber(두 장), S–R, Chetty 강의에 있다. 담을 것은 9장 항목에 적었다(RAND, 오리건, 아이너브–핑켈스타인–컬런). 한국은 단일 보험자이므로 미국의 ACA·Medicaid 장을 옮기지 않는다는 `next-series.md` 4.2의 지침이 맞다. 남는 쟁점은 본인부담 설계와 민간 실손보험의 도덕적 해이다.

**C. 노동공급·과세소득의 반응과 충분통계.** 131 강의 7~8, 230A·230B, 14.41 강의 20, EC325 IV.3·4·7에 있다.
- 이론: 충분통계 접근(Chetty 2009) (*Annual Review of Economics* 1: 451–488, [✔CR](https://doi.org/10.1146/annurev.economics.050708.142910))는 구조 모형 없이 몇 개의 탄력성으로 후생을 계산한다. 이 책의 '고정한 값'과 '반증 조건'의 형식과 가장 잘 맞는 현대 공공경제학의 방법이다. 2021년의 재검토(Kleven 2021, *Annual Review of Economics* 13: 515–538, [✔CR](https://doi.org/10.1146/annurev-economics-060220-023547))도 있다.
- 실증: ETI 개관(Saez, Slemrod and Giertz 2012) (*JEL* 50(1): 3–50, [✔CR](https://doi.org/10.1257/jel.50.1.3))와 미국 추정(Gruber and Saez 2002) (*JPubE* 84(1): 1–32, [✔CR](https://doi.org/10.1016/s0047-2727(01)00085-8)). 집군: EITC 꺾인 점에 자영업자만 몰린다(Saez 2010) (*AEJ: Economic Policy* 2(3): 180–212, [✔CR](https://doi.org/10.1257/pol.2.3.180)), 덴마크에서 꺾인 점이 클수록 집군이 크다(Chetty, Friedman, Olsen and Pistaferri 2011) (*QJE* 126(2), [✔CR](https://doi.org/10.1093/qje/qjr013)), 노치(Kleven and Waseem 2013) (*QJE* 128(2): 669–, [✔CR](https://doi.org/10.1093/qje/qjt004)), 방법 개관(Kleven 2016) (*Annual Review of Economics* 8: 435–464, [✔CR](https://doi.org/10.1146/annurev-economics-080315-015234)). 이주 반응: 유럽 축구 선수(Kleven, Landais and Saez 2013) (*AER* 103(5): 1892–1924, [✔CR](https://doi.org/10.1257/aer.103.5.1892)).
- 한국 자료: 근로장려금의 점증·평탄·점감 구간 꺾인 점(국세청 국세통계), 국세통계의 종합소득 분포. 근로장려금 규모는 아래 E.
- 장의 설계: 13장의 e를 측정하는 장. 숨은 축은 꺾인 점의 세율 변화 크기. 깨지는 예는 조정 비용이 있으면 작은 꺾인 점의 집군이 탄력성을 낮게 잡는 것(설계 13장이 이미 적은 내용).

**D. 탈세와 집행.** 230A, EC325 IV.6, S–R 24장에 있다.
- 모형: 알링햄–산드모(Allingham and Sandmo 1972) (*JPubE* 1(3–4): 323–338, [✔CR](https://doi.org/10.1016/0047-2727(72)90010-2))의 탈세 선택. 실증: 덴마크 무작위 세무조사에서 제3자 보고 소득의 탈세는 거의 없고 자기 신고 소득에서 크다(Kleven et al. 2011) (*Econometrica* 79(3): 651–692, [✔CR](https://doi.org/10.3982/ecta9113)). 칠레 부가가치세의 '종이 흔적'(Pomeranz 2015) (*AER* 105(8): 2539–2569, [✔CR](https://doi.org/10.1257/aer.20130393)). 개관(Slemrod 2019) (*JEL* 57(4): 904–954, [✔CR](https://doi.org/10.1257/jel.20181437)). 스칸디나비아가 높은 세율을 거둘 수 있는 이유가 제3자 보고라는 설명(Kleven 2014) (*JEP* 28(4): 77–98, [✔CR](https://doi.org/10.1257/jep.28.4.77)).
- 한국 사례 후보: 신용카드 소득공제, 현금영수증, 전자세금계산서는 제3자 보고를 늘린 제도 변화다(도입 연도와 연구는 미확인). C와 합쳐 한 장("세율에 대한 반응: 노동공급, 신고소득, 탈세")으로 둘 수 있다. 실제로 ETI는 탈세와 회피를 포함하는 탄력성이다.

**E. 이전 제도와 표적: EITC, 근로장려금, 기본소득.** 14.41 강의 16~17, EC325 IV.9 "Improving targeting", Gruber 17장, S–R 15장.
- 이론: 표지 붙이기(tagging, Akerlof 1978) (*AER* 68(1): 8–19, 미확인: Crossref에서 학술지판을 찾지 못함), 수혜 조건의 불편으로 거르는 '시련'(Nichols and Zeckhauser 1982) (*AER* 72(2): 372–377, 미확인: Crossref에서 학술지판을 찾지 못함), 참여 반응과 근로장려(Saez 2002) (*QJE* 117(3): 1039–, [✔CR](https://doi.org/10.1162/003355302760193959)).
- 실증: EITC 확대와 한부모 여성의 참여(Eissa and Liebman 1996) (*QJE* 111(2): 605–637, [✔CR](https://doi.org/10.2307/2946689))(노동경제학 1장도 쓴다), 이웃의 EITC 지식 차이로 소득 반응을 식별(Chetty, Friedman and Saez 2013) (*AER* 103(7): 2683–, [✔CR](https://doi.org/10.1257/aer.103.7.2683)). 기본소득 실험: 핀란드(2017~2018) 실업자 대상 무조건 급여의 고용 효과는 작다(Verho, Hämäläinen and Kanninen 2022, *AEJ: Economic Policy* 14(1): 501–522) ([✔CR](https://doi.org/10.1257/pol.20200143)). 미국의 월 1,000달러 3년 보장소득 실험(Vivalt, Rhodes, Bartik, Broockman, Krause and Miller 2024, NBER WP 32719, [✔CR](https://doi.org/10.3386/w32719))은 노동공급을 조금 줄였다(수치 원문 미대조). 케냐 현금 이전의 일반균형 효과(Egger et al. 2022) (*Econometrica* 90(6): 2603–2643, [✔CR](https://doi.org/10.3982/ecta17945))는 개발경제학 13장이 다룬다.
- 한국 사실(확인): 2025년 귀속 근로·자녀장려금 연간 지급은 474만 가구, 5조 2,335억 원으로 2024년 귀속(490만 가구, 약 5조 4,000억 원)보다 줄어 2년 연속 감소했다. 2026년 8월 27일 정기분은 270만 가구에 2조 8,741억 원(가구당 평균 106만 원)이고, 단독가구가 70.1%다. 감소 원인으로 명목 임금과 재산 가액 상승이 꼽혔다. — [택스워치 2026-08-27](https://www.taxwatch.co.kr/article/tax/2026/08/27/0001); [택스타임즈](https://taxtimes.co.kr/news/article.html?no=276553). 점증 구간 끝의 집군 설계는 설계 13장이 이미 제안했다.
- 한국 사례 후보: 서울시 안심소득(음의 소득세형) 시범사업, 경기도 청년기본소득(이번에 평가 보고서 미확인).
- 비교의 틀: 정책마다 MVPF를 계산하는 Hendren and Sprung-Keyser(2020) (*QJE* 135(3): 1209–1318, [✔CR](https://doi.org/10.1093/qje/qjaa006))가 근로장려금, 기초생활보장, 아동 지원을 같은 단위로 비교하게 한다.

**F. 자본·법인·부·상속 과세.** 131 강의 9~10, 230A, 230B 2부, 14.41 강의 21~24, EC325 IV.10, Gruber 22~24장, S–R 21·23장.
- 이론: 장기 자본세 0(Chamley 1986 (*Econometrica* 54(3): 607–, [✔CR](https://doi.org/10.2307/1911310)); Judd 1985 (*JPubE* 28(1): 59–83, [✔CR](https://doi.org/10.1016/0047-2727(85)90020-9)))과 그 재검토(Straub and Werning 2020) (*AER* 110(1): 86–119, [✔CR](https://doi.org/10.1257/aer.20150210)), 애킨슨–스티글리츠의 자본세 함의, 최적 상속세(Piketty and Saez 2013) (*Econometrica* 81(5): 1851–1886, [✔CR](https://doi.org/10.3982/ecta10712)).
- 실증: 법인세 귀착(2장의 SSZ 2016, FPS 2018), 부의 분포(Saez and Zucman 2016) (*QJE* 131(2): 519–578, [✔CR](https://doi.org/10.1093/qje/qjw004)).
- 한국 쟁점: 상속세 최고 세율과 유산취득세 전환 논의, 금융투자소득세 폐지, 종합부동산세(이번에 사실 확인 못 함, 인쇄 전 확인 필요).

**G. 지방재정과 재정연방주의.** 8장 항목에 적었다(티부, 오츠, 끈끈이 효과). 장을 늘리지 않고 8장을 넓힌다.

**H. 비용편익과 후생 평가.** 14.41 강의 6, Gruber 8장, S–R 11장, 230A 과목 설명. 한국의 예비타당성조사(KDI 공공투자관리센터)가 제도다. MVPF(Hendren and Sprung-Keyser 2020; 방법론 개관 Finkelstein and Hendren 2020 (*JEP* 34(4): 146–167, [✔CR](https://doi.org/10.1257/jep.34.4.146)))를 3장에 두면 따로 장을 두지 않아도 된다.

**I. 교육.** 131, 14.41, Chetty, Gruber, S–R에 있다. 이 시리즈에서는 노동경제학 4장(인적자본)과 개발경제학 10장(건강과 교육)이 맡는다. 공공경제학에서는 교육의 공공 제공 논리(Gruber 11장)를 12장의 이동성 절에서 한 단락으로 가리킨다.

### Inferences

#### 다른 권과 겹치는 곳(설계 파일 대조)
- 같은 증거가 두 권에 있다: Card, Chetty and Weber(2007)는 거시 9장과 공공 10장, Bovenberg and de Mooij(1994)는 공공 6장과 환경 6장, Chetty, Looney and Kroft(2009)는 공공 11장과 행동 5장, Kaplan, Violante and Weidner(2014)와 Parker et al.(2013)은 거시 17장과 공공 14장, Piketty and Saez(2003)는 공공 12장과 경제사 11장. 한 권에만 두고 다른 권은 가리킨다(`docs/books/*.md`를 grep으로 대조).
- 모형이 겹친다: 공공 1장 ↔ 미시 12장·경제수학 II 8장, 공공 4·5장 ↔ 미시 13장·게임 5장·환경 1·4장, 공공 9장 ↔ 미시 14장, 공공 14장 ↔ 거시 16·17장.
- 이 겹침이 빠진 큰 제도(연금, 건강, ETI, 이전, 자본 과세)의 자리를 차지한다. 2절 표에서 설계가 '없음'인 주제 가운데 넷(연금, 자본·저축 과세, 노동공급 반응, 이전과 표적)은 여섯 출처 가운데 다섯 이상에 있다.

#### 빠진 주제 (요약)
1. 연금과 2025년 국민연금 개혁(다섯 과정, 두 교재). 가장 시급하다.
2. 과세소득 탄력성, 집군, 충분통계(131, 230A/B, EC325). 13장이 쓰는 e를 측정하는 장이 없다.
3. 이전 제도와 표적: EITC, 근로장려금, 기본소득 실험(14.41, EC325, Gruber, S–R).
4. 자본·법인·부·상속 과세(131, 230A/B, 14.41, EC325, Gruber, S–R).
5. 탈세와 집행(230A, EC325, S–R). 2와 합칠 수 있다.
6. 건강보험의 도덕적 해이(131, 14.41, EC325, Gruber, S–R). 9장에 더하거나 뗀다.
7. 지방재정과 재정연방주의(131, 14.41, Gruber, S–R, 나성린 외). 8장을 넓힌다.
8. 세대 간 이동성(131 강의 4, Chetty 강의 1~5, MIT 14.64 F). 12장에 절로 더한다.
9. 비용편익과 MVPF(14.41, Gruber, S–R). 3장에 절로 더한다.

#### 고칠 장 (요약)과 목차 제안
- **합친다.** 4장(공공재)과 5장(교정세)을 "공공재와 교정세"로. 피구·코스·가격 대 수량은 환경경제학 1·4장과 미시 13장으로 보내고, 기부의 구축과 내부성(죄악세)만 남긴다.
- **바꾼다.** 14장(부채와 이전)을 "연금: 부과식, 적립식, 2025년 개혁"으로. 부과식 연금을 암묵적 부채로 다뤄 r − g 조건을 n + g 조건으로 다시 쓴다. 리카도 등가와 손에 쥔 것만 쓰는 가계의 양손잡이는 거시 16·17장에 맡긴다.
- **넓힌다.** 8장을 "다수결, 발로 하는 투표, 지방재정"으로(티부, 오츠, 끈끈이 효과, 교부세). 9장에 건강보험의 도덕적 해이(RAND, 오리건). 12장에 이동성. 3장에 MVPF.
- **나눈다.** 13장의 집군 증거를 떼어 신설 "세율에 대한 반응: 노동공급, 신고소득, 탈세"로.
- **더한다.** "이전과 표적: 근로장려금, 기초생활보장, 기본소득"과 "자본, 법인, 부의 과세".
- **고친다(사실).** 정책 메모의 수신처 '기획재정부'를 재정경제부(세제) 또는 기획예산처(예산)로, '통계청'을 국가데이터처로. 10장의 카드–체티–베버를 독일·한국의 급여 기간 RD로, 12장의 피케티–사에즈를 국세통계로, 11장의 체티–루니–크로프트를 행동 5장의 가리킴으로.

제안 목차(16장. 건강보험을 떼면 17장):
1. 후생 정리와 국가의 자리 (축소, 한국 재정의 크기)
2. 조세 귀착 (+법인세·사회보험료 귀착 증거)
3. 세금의 비용 (+펠트슈타인, MCPF와 MVPF)
4. 공공재와 교정세 (현 4+5)
5. 차선: 왜곡 하나를 없애면 후생이 오르는가 (현 6)
6. 사회의 선호: 애로의 불가능성 (현 7)
7. 다수결, 발로 하는 투표, 지방재정 (현 8 확장)
8. 사회보험과 역선택 (현 9, +건강보험의 도덕적 해이)
9. 실업보험의 크기 (현 10)
10. 연금: 부과식, 적립식, 2025년 개혁 (신설, 현 14를 흡수)
11. 램지: 무엇에 과세할 것인가 (현 11)
12. 서로 다른 가계: 세금과 이전은 누구에게서 누구에게 가는가 (현 12, +이동성)
13. 멀리스: 소득세의 세율표 (현 13)
14. 세율에 대한 반응: 노동공급, 신고소득, 탈세 (신설)
15. 이전과 표적: 근로장려금, 기초생활보장, 기본소득 (신설)
16. 자본, 법인, 부의 과세 (신설)
(선택) 8장에서 "건강보험: 본인부담과 실손보험"을 떼어 17장.

순서의 근거: 사회보험(8~10)을 조세(11~16) 앞에 두는 것은 Gruber 8판과 설계의 현재 순서를 따른 것이다. Saez 131은 조세를 앞에 둔다. 11 → 12 → 13 → 14는 대표 가계(A1) → 서로 다른 가계 → 그 위의 세율표 → 그 세율표에 넣을 숫자의 측정 순서로, 설계의 가정 축 순서를 깨지 않는다.

### Gaps
- 한국 대학의 재정학·공공경제학 강의계획서(서울대, 연세대, 고려대)를 찾지 못했다. 검색 결과에는 서울대 경제학부 다른 과목 계획서가 『재정학』(이만우·주병기, 율곡출판사) 판을 교재로 적은 블로그 글만 나왔고, 계획서 원문을 열지 못했다. — [blog](https://bgjuhan.blogspot.com/2013/01/blog-post.html)
- Harvard Ec 1410/1411 계획서, Stanford Econ 141의 주차별 계획, Hindriks–Myles 2판의 목차는 열지 못했다.
- 국민연금 제5차 재정계산(2023)의 기금 소진 연도와 2025년 개혁 뒤 정부 추계(보도로는 소진 연도가 늦춰졌다는 수치들이 있다)를 1차 자료로 확인하지 못했다.
- 2026년 구직급여 상한액 조정 여부, 소득세 최고 세율과 구간, 상속세 개편 논의의 2025~26년 결과, 4세대·5세대 실손보험의 구조를 확인하지 못했다.
- Crossref에서 학술지판을 찾지 못해 서지를 기억에 기댄 것: Diamond(1998, *AER* 88(1)), Diamond and Mirrlees(1971, *AER* 61(1)), Diamond(1965, *AER* 55(5)), Manning et al.(1987, RAND, *AER* 77(3)), Gruber(1997, *AER* 87(1)), Solon(1992, *AER* 82(3)), Akerlof(1978, *AER* 68(1)), Nichols and Zeckhauser(1982, *AER* 72(2)). 1990년대 이전 *AER* 논문은 Crossref 제목 검색에 잡히지 않는 경우가 많았다. JSTOR에서 확인한다. Gruber and Wise(1999)와 Allcott, Lockwood and Taubinsky(2019)는 대조하지 않았다.
- 2026년 예산·국가채무, 저출생 대응 예산의 규모는 검색 한도 때문에 확인하지 못했다.

## 권 15. 노동경제학: 주요 과정과 교재는 무엇을 어떤 순서로 가르치며, 장마다 무엇이 들어가야 하는가

### Takeaway
MIT 14.64·14.661, Berkeley 151·152, Borjas 9판, Ehrenberg–Smith–Hallock(ESH) 15판, 곧 여섯 곳 가운데 다섯 곳 이상이 다루는데 설계에 장이 없는 주제는 노동조합(여섯 곳)과 이민(다섯 곳)이다. 성별 격차와 가족(출산 페널티)은 14.64, ESH 15판, 핸드북 5권(2024)이 따로 다룬다. 기술과 자동화는 MIT 14.64와 ESH 15판(생성형 AI 신규)에 있으나 설계에서는 2장의 증거 한 줄이다. 설계의 8~9장(탐색과 흐름, 내시 협상, 시머 퍼즐)은 중급 거시경제학 9장(DMP, 베버리지 곡선, 흥정 임금, 카드–체티–베버)과 거의 겹친다. 그리고 `next-series.md`가 본보기로 정한 McCall 탐색 모형은 설계 어디에도 장으로 없다. 한국 독자에게는 2018년 16.4%·2019년 10.9% 최저임금 인상, 비정규직 856만 8천 명(38.2%, 2025년 8월), OECD 최대의 성별 임금 격차(2024년 29%), 6+6 부모육아휴직 뒤의 아버지 비중 29.2%(2024), 고용허가제 쿼터의 급감(2025년 13만 → 2026년 8만)이 장마다 붙일 사례다. 제안: 8·9장을 "짝짓기와 임금 협상"으로 합치고 그 자리에 McCall 탐색과 실업급여 장을 두며, 성별·출산 페널티, 이민, 기술과 생성형 AI를 더한다(16장. 노동조합이나 비정규직을 장으로 떼면 17장).

### Cited Findings

#### 1. 강의와 교재가 가르치는 것과 그 순서

- **MIT 14.64 Labor Economics and Public Policy (Angrist, 2021년 가을, 학부. 전반부는 대학원 14.661과 함께).** 과목 설명의 주제: labor supply and labor demand, taxes and transfers, minimum wages, immigration, human capital, education production, inequality, discrimination, labor unions. 순서: A 사실과 추세, 이민으로 보는 수요·공급(Card 1990, Borjas 2017, Clemens and Hunt 2019), 이중차분 / B 노동공급과 공급 측 정책(복지와 EITC: Eissa and Liebman 1996, Moffitt 2002 / 소득효과: Imbens, Rubin and Sacerdote 2001, Cesarini et al. 2017 / 실업과 실업보험: Meyer 1990, Autor and Duggan 2003) / C 가계 생산과 가족(Angrist and Evans 1998, Goldin and Katz 2002), 생애 노동공급(Fehr and Goette 2007, Mas and Pallais 2017·2019, Angrist, Caldwell and Hall 2021), 효율임금과 성과급(Lazear 2000) / D 노동수요(Card 2022 "Who set your wage?"), 최저임금과 시장 구조(Card and Krueger 1994, Cengiz et al. 2019), 무역(ADH), 자동화(Autor 2015, Acemoglu, Autor, Hazell and Restrepo "AI and Jobs") / E 인적자본(Card 2001) / F 사회 이동성(Solon 1992, MTO, Becker and Tomes) / G 차별(통계적 차별, 직장 안의 차별) / H 성별(Bertrand, Goldin and Katz 2010, Olivetti and Petrongolo 2016) / I 노동조합(Farber, Ashenfelter and Johnson) / J 지리와 임금 결정(Card, Rothstein and Yi 2021, Moretti 2013). 교재 Borjas 8판과 *Mastering 'Metrics*. 평가: 실증 과제 넷 40, 중간 25, 기말 35. — [MIT 14.64 Fall 2021 syllabus PDF](https://economics.mit.edu/sites/default/files/inline-files/1464_Fall2021_combined_0.pdf)
- **MIT 14.661 Labor Economics I (Acemoglu·Angrist, 2022년 가을, 대학원).** Angrist 쪽 순서: I Labor Market Facts and Trends, II Labor Supply, III Labor Demand and Demand-Side Institutions and Policies, IV Intro to Human Capital, V Unions in the Private and Public Sectors. 14.661A는 복제·확장 실증 과제(25점)가 있다. — [MIT 14.661 Fall 2022 syllabus PDF](https://economics.mit.edu/sites/default/files/inline-files/syl661fa22v3_0.pdf)
- **Berkeley Econ 151 Labor Economics (Edwards, 2025년 가을).** 과목 편람의 주제: 경제활동 참가, 이주, 노동수요와 수요독점, 인적자본, 차별, 노동조합, 실업, 그리고 실업보험, 최저임금, 근로소득세액공제의 효과. — [Berkeley class listing](https://econ.berkeley.edu/course/2025-fall-econ-151-001-lec-001) (검색 요약으로만 확인)
- **Berkeley Econ 152 Wage Theory and Policy (Walters, 2025년 봄).** "Topics include labor supply, labor demand, minimum wages, the economics of education and training, discrimination and the impact of antidiscrimination programs, changes in wage inequality over time, immigration, unions, unemployment, and poverty." — [Berkeley class listing](https://classes.berkeley.edu/node/427242)
- **MIT 14.662 Labor Economics II (Autor·Williams, 2015).** 교재 없음. Acemoglu and Autor(Handbook 4B)와 Rosen의 보상 격차 장. — [canon_fields.md, Book 15](../단면%20사이트%20디자인과%20교재%20정전%20검증/canon_fields.md); [MIT OCW 14.662](https://ocw.mit.edu/courses/14-662-labor-economics-ii-spring-2015/pages/syllabus/)
- **Borjas 9판(©2024).** 1 Introduction, 2 Labor Supply, 3 Labor Demand, 4 Labor Market Equilibrium, 5 Compensating Wage Differentials, 6 Education, 7 The Wage Distribution, 8 Labor Mobility, 9 Labor Market Discrimination, 10 Labor Unions, 11 Incentive Pay, 12 Unemployment, 수학 부록. 장마다 선택 과제 "Data Explorer"가 새로 붙었다. — [Borjas, Harvard page](https://gborjas.scholars.harvard.edu/_books/labor-economics); [McGraw Hill](https://www.mheducation.com/highered/product/Labor-Economics-Borjas)
- **Ehrenberg, Smith and Hallock 15판(Routledge ©2025).** 1 Introduction, 2 Overview of the Labor Market, 3 The Demand for Labor, 4 Labor Demand Elasticities, 5 Frictions in the Labor Market, 6 Supply of Labor to the Economy: The Decision to Work, 7 Labor Supply: Household Production, the Family, and the Life Cycle, 8 Compensating Wage Differentials and Labor Markets, 9 Investments in Human Capital: Education and Training, 10 Worker Mobility: Migration, Immigration, and Turnover, 11 Pay and Productivity: Wage Determination Within the Firm, 12 Gender, Race, and Ethnicity in the Labor Market, 13 Unions and the Labor Market, 14 Unemployment, 15 Inequality in Earnings, 16 The Labor Market Effects of International Trade and Production Sharing. 15판은 수요독점(반독점 규제와 판결 포함), 교육, 성별 임금 격차, 노동조합, 실업을 넓히고 재택근무와 AI를 새로 넣었다. — [Routledge 15e](https://www.routledge.com/Modern-Labor-Economics-Theory-and-Public-Policy/Ehrenberg-Smith-Hallock/p/book/9781032825953)
- ***Handbook of Labor Economics* 5권(2024).** Kline "Firm wage effects"(115–181쪽) ✔CR, Dahl and Løken "Families, public policies, and the labor market", Olivetti, Pan and Petrongolo "The evolution of gender in the labor market", Mogstad and Torgovitsky(이질적 효과의 IV), Walters(경험적 베이즈) 등. — [canon_fields.md](../단면%20사이트%20디자인과%20교재%20정전%20검증/canon_fields.md); [IDEAS Kline](https://ideas.repec.org/h/eee/labchp/v5y2024icp115-181.html)
- **한국.** 박철성 교수의 KOCW 노동경제학 계획서(2015)는 Borjas 6판을 교재로 쓰고 인적자본(6장)에 3강을 배정했다(검색 요약만, 원문 미대조). 현재 판은 Borjas 9판 번역(강창희·박철성·송헌재, 시그마프레스 2025). — [KOCW syllabus PDF](https://www.kocw.net:444/home/common/contents/syllabus/1165960_20161228145023979.pdf); [YES24 Borjas 9판](https://www.yes24.com/product/goods/141325071)
- LSE 학부 노동경제학은 EC317이다(EC321은 통화경제학). 2025/26 과목 안내는 시험 85%, 참여 15%라고 검색 요약이 전하나 주제 목록은 열지 못했다. Princeton ECO 351 계획서는 찾지 못했다. — [LSE EC317 2025/26](https://www.lse.ac.uk/resources/calendar2025-2026/courseGuides/EC/2025_EC317.htm)

#### 2. 둘 이상의 과정·교재에서 되풀이되는 주제와 설계의 대조

| 주제 | 14.64 | 14.661 | 151 | 152 | Borjas 9 | ESH 15 | 설계 |
|---|---|---|---|---|---|---|---|
| 노동공급(참여, 시간, 소득효과) | ● | ● | ● | ● | ● | ● | 1장 |
| 가계 생산, 가족, 생애 | ● |  |  |  | ○ | ● | 없음 |
| 이전 제도와 노동공급(EITC) | ● |  | ● | ● | ○ | ○ | 1장 연습만 |
| 노동수요 | ● | ● | ● | ● | ● | ● | 2장 |
| 최저임금 | ● | ○ | ● | ● | ○ | ○ | 3장 |
| 수요독점·마찰 | ● |  | ● |  | ○ | ● | 3·10장 |
| 이민 | ● |  | ● | ● | ● | ● | 없음 |
| 보상 격차 | ○ |  |  |  | ● | ● | 6장 |
| 인적자본·교육 | ● | ● | ● | ● | ● | ● | 4·5장 |
| 임금 분포·불평등 | ● |  |  | ● | ● | ● | 13장 |
| 무역과 노동 | ● |  |  |  | ○ | ● | 13장 증거(무역 10장) |
| 자동화·AI | ● |  |  |  |  | ● | 2장 증거 한 줄 |
| 차별 | ● |  | ● | ● | ● | ● | 7장 |
| 성별 격차 | ● |  |  |  | ○ | ● | 없음 |
| 노동조합 | ● | ● | ● | ● | ● | ● | 9장의 β로만 |
| 성과급·기업 안의 임금 | ● |  |  |  | ● | ● | 없음 |
| 실업·실업보험 | ● |  | ● | ● | ● | ● | 8장(흐름), 실업보험은 공공 10장 |
| 사회 이동성 | ● |  |  |  |  |  | 없음 |
| 탐색·짝짓기 이론 |  |  |  |  | ○ | ● | 8~10장(거시 9장과 겹침) |

#### 3. 장별: 2026년 교재가 담아야 할 것과 설계의 차이

**1장. 노동공급: 여가가 재화다**
- 강의·교재: 모든 출처의 첫 장(14.64 B, 14.661 II, Borjas 2장, ESH 6장).
- 반드시 담을 것: 슬러츠키 분해, 참여(외연)와 시간(내연), 복권 소득효과(Imbens, Rubin and Sacerdote 2001 (*AER* 91(4): 778–794, [✔CR](https://doi.org/10.1257/aer.91.4.778)); 스웨덴 복권 Cesarini et al. 2017 (*AER* 107(12): 3917–3946, [✔CR](https://doi.org/10.1257/aer.20151589))), EITC와 참여(Eissa and Liebman 1996) (*QJE* 111(2): 605–637, [✔CR](https://doi.org/10.2307/2946689)). 더할 것: 미시와 거시 탄력성의 차이를 외연과 내연으로 맞추는 개관(Chetty, Guren, Manoli and Weber 2011) (*AER* 101(3): 471–475, [✔CR](https://doi.org/10.1257/aer.101.3.471))과 서베이(Keane 2011) (*JEL* 49(4): 961–1075, [✔CR](https://doi.org/10.1257/jel.49.4.961)). 숫자는 13장(공공 멀리스)이 쓰는 e이므로 두 권이 같은 값을 쓰게 한다. 시간 제약과 근무 일정의 가치(Mas and Pallais 2017, *AER* 107(12): 3722–3759, [✔CR](https://doi.org/10.1257/aer.20161500))는 6장으로 보낸다.
- 한국 자료와 사례: 경제활동인구조사(성·연령별 참가율, 설계의 연습). 주 52시간 상한은 2018년 7월 300인 이상 사업장에서 시작해 2021년 7월 5~49인 사업장까지 단계적으로 적용되었다. — [노컷뉴스](https://nocutnews.co.kr/news/5577971). 경제활동인구조사를 쓴 연구는 전체 임금근로자의 고용·시간에는 유의한 효과가 없고 임시·일용직의 고용과 시간이 줄었다고, 근로실태조사를 쓴 연구는 평균 효과는 없으나 52시간 초과자 비율이 높은 사업장에서 시간이 줄고 임금이 소폭 올랐다고, KLIPS 이중차분 연구는 장시간 근로자의 시간이 급히 줄었다고 보고한다(검색 요약, 저자·서지 미대조). — [한국노동패널 학술대회 2020](https://repository.kli.re.kr/bitstream/2021.oak/10807/2/%282020%29%ed%95%9c%ea%b5%ad%eb%85%b8%eb%8f%99%ed%8c%a8%eb%84%90%20%ed%95%99%ec%88%a0%eb%8c%80%ed%9a%8c%208.pdf); [KRIVET](https://krivet.re.kr/repository/bitstream/202405/5908/2/A22229_fulltext.pdf); [SNU S-Space](https://s-space.snu.ac.kr/handle/10371/188708). 단계 적용의 사업체 규모 문턱은 이중차분과 RD의 교과서적 사례이므로 1장의 결정적 가정(시간을 자유롭게 고른다)의 반증 연습으로 쓴다.
- 설계와 비교: 내용은 맞다. 근로장려금의 수치(공공 15장 제안)와 연결하고, 52시간 연구를 '시간을 못 고르는 경우'의 증거로 구체화한다.

**2장. 노동수요: 기업을 반대쪽에서 읽는다**
- 강의·교재: 14.64 D, 14.661 III, Borjas 3장, ESH 3~4장(탄력성 장을 따로 둔다).
- 반드시 담을 것: 힉스–마셜 규칙, 셰퍼드 보조정리, 르 샤틀리에(설계에 있음). 스웨덴 청년 사회보험료(Saez, Schoefer and Seim 2019) (*AER* 109(5): 1717–1763, [✔CR](https://doi.org/10.1257/aer.20171937))의 고용 반응과 지대 공유.
- 설계와 비교: 자동화(Acemoglu and Restrepo 2020)를 여기 증거로 쓰고 있다. 자동화는 생산함수의 대체 탄력성 하나로 다루기에 큰 주제이고, 둘 이상의 출처가 따로 다룬다(14.64 D, ESH 15판). 신설 기술 장으로 옮긴다.

**3장. 최저임금과 임금을 정하는 고용주**
- 강의·교재: 14.64 D(Card and Krueger 1994, Cengiz et al. 2019), Berkeley 151·152, ESH 5장(마찰과 수요독점, 15판에서 반독점 확대).
- 반드시 담을 것: 경쟁 대 수요독점의 천막 그림(설계의 본보기 단락). 증거: Card and Krueger(1994, *AER* 84(4): 772–793) (미확인: Crossref에는 NBER WP 4509와 2000년 답론 *AER* 90(5): 1397–1420, [doi](https://doi.org/10.1257/aer.90.5.1397)만 있었다. 설계가 인용한 Neumark and Wascher(2000)는 *AER* 90(5): 1362–1396, [✔CR](https://doi.org/10.1257/aer.90.5.1362)), 일자리 집군(Cengiz, Dube, Lindner and Zipperer 2019) (*QJE* 134(3): 1405–1454, [✔CR](https://doi.org/10.1093/qje/qjz014)), 헝가리의 소비자 전가(Harasztosi and Lindner 2019) (*AER* 109(8): 2693–2727, [✔CR](https://doi.org/10.1257/aer.20171445)), 독일 최저임금의 재배치 효과(Dustmann et al. 2022) (*QJE* 137(1): 267–328, [✔CR](https://doi.org/10.1093/qje/qjab028)), 국제 증거 개관(Dube 2019, 영국 재무부 의뢰 보고서 *Impacts of Minimum Wages: Review of the International Evidence*, 미확인), 가족 소득 분포에 대한 효과(Dube 2019, *AEJ: Applied* 11(4): 268–304, [✔CR](https://doi.org/10.1257/app.20170085)), 수요독점 개관(Manning 2021) (*ILR Review* 74(1): 3–26, [✔CR](https://doi.org/10.1177/0019793920922499))과 메타분석(Sokolova and Sorensen 2021, *ILR Review* 74(1): 27–55, [✔CR](https://doi.org/10.1177/0019793920965562)), 고용주 집중도(Azar, Marinescu and Steinbaum 2022) (*JHR* 57(S): S167–S199, [✔CR](https://doi.org/10.3368/jhr.monopsony.1218-9914r1)), 병원 합병과 임금(Prager and Schmitt 2021) (*AER* 111(2): 397–427, [✔CR](https://doi.org/10.1257/aer.20190690)), "Who set your wage?"(Card 2022) (*AER* 112(4): 1075–1090, [✔CR](https://doi.org/10.1257/aer.112.4.1075)).
- 한국 자료(확인): 최저임금 시간급과 인상률은 2017년 6,470원(7.3%), 2018년 7,530원(16.4%), 2019년 8,350원(10.9%), 2020년 8,590원(2.87%), 2021년 8,720원(1.5%), 2022년 9,160원(5.05%), 2023년 9,620원(5.0%), 2024년 9,860원(2.5%), 2025년 10,030원(1.7%), 2026년 10,320원(2.9%), 2027년 10,700원(3.7%)이다. — [최저임금위원회](https://www.minimumwage.go.kr/minWage/policy/decisionMain.do). 2027년 최저임금은 2026년 7월 14일 전원회의에서 의결되었고 월 환산 2,236,300원(209시간)이며, 도급제 노동자의 별도 최저임금은 표결에서 부결되었다(출석 27, 반대 15, 찬성 11, 무효 1). — [택스넷](https://www.taxnet.co.kr/contents/taxnetpost/post-detail?id=4905); [시대](https://www.sidae.com/article/2026071423005612706)
- 한국 연구: KDI FOCUS 90호(최경수, 2018-06-04)는 미국(10% 인상에 고용 −0.15%)과 헝가리 탄력성을 빌려 2018년 일자리 감소를 3만 6천~8만 4천 개(전체의 0.2~0.4%)로 추정했고, 영향률이 2017년 8.7%에서 15% 인상이 이어지면 2020년 28%로 오른다고 경고했다. 자체 인과 추정이 아니라 탄력성을 빌린 계산이다. — [KDI FOCUS 90](https://www.kdi.re.kr/research/focusView?pub_no=15710). 김대일·이정민(2019, 한국노동경제학회 학술대회)은 2018년 일자리 증가율 감소 3.8%포인트 가운데 약 1%포인트를 최저임금 인상 효과로 추정했다(검색 요약, 원문 미대조). 홍민기(2018), 황선웅(2018), 김준영·김하영(2018)은 부정적 고용 효과의 확증을 찾기 어렵다고 보았고, 황선웅은 2018·2019년 시간당 실질임금 증가 가운데 최저임금 효과를 1.9%·3.0%로 추정했다(검색 요약, 원문 미대조). — [koreascience](https://koreascience.kr/article/JAKO202117560635496.pdf); [한국경제 생글생글 2019-02-22](https://sgsg.hankyung.com/article/2019022259351)
- 설계와 비교: 설계의 연습(영향률, 일자리안정자금, 첫 단계 확인)은 위 한국 연구들의 쟁점과 정확히 맞는다. 고용주 집중도는 10장의 공정위 메모와 연결하고 3장에는 HHI로 측정하는 법만 둔다.

**4장. 인적자본: 교육은 투자다**
- 강의·교재: 모든 출처(14.64 E, 14.661 IV, Borjas 6장, ESH 9장).
- 반드시 담을 것: 베커, 민서, 누락 능력 편의, 태어난 분기 IV(Angrist and Krueger 1991) (*QJE* 106(4): 979–1014, [✔CR](https://doi.org/10.2307/2937954))와 약한 도구 문제, LATE(Imbens and Angrist 1994) (*Econometrica* 62(2): 467–, [✔CR](https://doi.org/10.2307/2951620)), 교육 수익률 개관(Card 2001) (*Econometrica* 69(5): 1127–1160, [✔CR](https://doi.org/10.1111/1468-0262.00237)).
- 설계와 비교: 뒤플로(Duflo 2001)의 인도네시아 학교 건설은 개발경제학 10장도 쓴다(설계 파일 grep 대조). 이 장에서는 한국 설계(중학교 의무교육의 지역별 단계 확대, 설계가 이미 제안)를 중심에 두고 뒤플로는 개발경제학을 가리킨다.

**5장. 신호: 졸업장은 무엇을 알리는가**
- 강의·교재: Borjas 6장 안, ESH 9장 안. 따로 강의를 두는 과정은 없다. 게임이론 11장(신호)이 모형을 맡는다.
- 반드시 담을 것: 설계 그대로(Spence, Cho–Kreps, 졸업장 효과, 고용주 학습 Altonji and Pierret 2001). 5장은 게임이론 11장과 겹치므로 4장과 합칠 후보로 둘 수 있으나, 한국의 학벌·스펙 문제를 고려하면 유지할 이유가 있다.

**6장. 보상 격차: 위험한 일은 더 받는가**
- 강의·교재: Borjas 5장, ESH 8장, 14.662(Rosen).
- 반드시 담을 것: 로젠 쾌락 임금, 통계적 생명 가치, 일정 조건의 가치(Mas and Pallais 2017)(설계에 있음). 더할 것: 기업 단위의 보상 격차와 지대 공유를 함께 추정한 Lamadon, Mogstad and Setzler(2022) (*AER* 112(1): 169–212, [✔CR](https://doi.org/10.1257/aer.20190790)).
- 한국 자료와 반증: 2025년 8월 비정규직의 월평균 임금(최근 3개월)은 208만 8천 원, 정규직은 389만 6천 원이다. — [정책브리핑 2025-10-22](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156722087). 경쟁적 보상 격차 모형은 고용이 불안정한 일자리가 더 받아야 한다고 예측하므로, 이 차이는 그 모형의 반증 조건이 된다(근로시간과 특성을 통제한 비교가 필요하다). 이중 노동시장의 근거로 읽는 연습을 둔다.

**7장. 차별**
- 강의·교재: 14.64 G, Berkeley 151·152, Borjas 9장, ESH 12장.
- 반드시 담을 것: 베커 취향 차별, 통계적 차별(Phelps, Arrow), 자기 충족 균형(Coate and Loury), 이력서 실험(Bertrand and Mullainathan 2004, *AER* 94(4): 991–1013, [✔CR](https://doi.org/10.1257/0002828042002561)), 가림막 오디션(Goldin and Rouse 2000) (*AER* 90(4): 715–741, [✔CR](https://doi.org/10.1257/aer.90.4.715)).
- 설계와 비교: 성별 격차를 이 장의 한 예로 두기에는 한국의 격차가 크다. 신설 장으로 뗀다.

**8장. 탐색과 실업의 흐름**
- 강의·교재: 흐름의 정상 상태와 베버리지 곡선은 Borjas 12장, ESH 14장. 매칭 함수와 DMP는 Pissarides(2000)와 Cahuc et al.(대학원) 쪽이다.
- 반드시 담을 것: 실업의 흐름, 매칭 함수, 기간 의존성의 현장 실험(Kroft, Lange and Notowidigdo 2013, *QJE* 128(3)) ([✔CR](https://doi.org/10.1093/qje/qjt015))(설계에 있음).
- 설계와 비교: 중급 거시경제학 9장이 u* = s/(s + f), DMP, 매칭 함수와 θ, 흥정 임금, 베버리지 곡선, 그리고 카드–체티–베버 RD를 이미 가르친다. 8권은 작업 7의 선행 권이다. `next-series.md` 4.2절이 본보기로 정한 McCall 모형(QuantEcon, c = 25, β = 0.99, 유보임금 약 47.32)은 설계에 장이 없다. 이 장을 "탐색: 유보임금과 실업급여"로 바꾼다. 개인의 정지 규칙(McCall 1970) (*QJE* 84(1): 113–, [✔CR](https://doi.org/10.2307/1879403))을 가치함수 반복(계산경제학 6장)으로 풀고, c에 한국 구직급여를 넣고, 급여 기간 RD(Schmieder, von Wachter and Bender 2012) (*QJE* 127(2): 701–752, [✔CR](https://doi.org/10.1093/qje/qjs010)), 실업자 재취업 프로그램 메타분석(Card, Kluve and Weber 2018) (*JEEA*, [✔CR](https://doi.org/10.1093/jeea/jvx028)), 해고의 장기 소득 손실(Jacobson, LaLonde and Sullivan 1993) (*AER* 83(4): 685–709, 미확인: Crossref에서 학술지판을 찾지 못함)과 그 원인 분해(Lachowska, Mas and Woodbury 2020, *AER* 110(10): 3231–3266, [✔CR](https://doi.org/10.1257/aer.20180652))를 둔다. 흐름과 베버리지 곡선은 거시 9장을 가리키는 한 절로 줄여 9장과 합친다.

**9장. 임금 협상**
- 강의·교재: 협상 임금은 탐색 이론 교재 쪽이다. 노동조합의 협상은 Borjas 10장, ESH 13장.
- 반드시 담을 것: 내시 협상과 탐색 임금, 호시오스 조건, 시머(Shimer 2005) (*AER* 95(1): 25–49, [✔CR](https://doi.org/10.1257/0002828053828572))의 정량 반증과 홀–밀그롬(Hall and Milgrom 2008) (*AER* 98(4): 1653–1674, [✔CR](https://doi.org/10.1257/aer.98.4.1653))(설계에 있음). 더할 것: 오스트리아 실업급여 변화에도 임금이 거의 반응하지 않아 외부 선택지가 임금을 정한다는 예측을 반증한 Jäger, Schoefer, Young and Zweimüller(2020, *QJE*) (*QJE* 135(4): 1905–1963, [✔CR](https://doi.org/10.1093/qje/qjaa016)), 특허 지대 공유(Kline et al. 2019) (*QJE* 134(3): 1343–1404, [✔CR](https://doi.org/10.1093/qje/qjz011))(설계에 있음).
- 설계와 비교: 8장의 흐름과 합쳐 "짝짓기와 임금 협상"으로 한다. 노동조합은 β를 바꾸는 제도 한 줄 이상이 필요하다(아래 빠진 주제 B).

**10장. 일하면서 찾는다: 마찰이 만드는 임금 결정력**
- 반드시 담을 것: 다이아몬드 역설, 버뎃–모텐슨(Burdett and Mortensen 1998) (*International Economic Review* 39(2): 257–, [✔CR](https://doi.org/10.2307/2527292)), 포스텔-비네–로뱅(Postel-Vinay and Robin 2002) (*Econometrica* 70(6): 2295–2350, [✔CR](https://doi.org/10.1111/1468-0262.00377)), 기업 단위 공급 탄력성의 측정(Staiger et al. 2010, Dube, Jacobs, Naidu and Suri 2020 (*AER: Insights* 2(1): 33–46, [✔CR](https://doi.org/10.1257/aeri.20180150)))(설계에 있음). 더할 것: 고용주 집중도(Azar, Marinescu and Steinbaum 2022) (*JHR* 57(S): S167–S199, [✔CR](https://doi.org/10.3368/jhr.monopsony.1218-9914r1))와 과점적 수요독점의 일반균형(Berger, Herkenhoff and Mongey 2022) (*AER* 112(4): 1147–1193, [✔CR](https://doi.org/10.1257/aer.20191521)), 반독점 수단(Naidu, Posner and Weyl 2018, *Harvard Law Review*, 미확인).
- 한국: 설계의 공정위 메모 연습이 ESH 15판이 넓힌 반독점 주제와 맞는다. 사업체노동력조사의 입직·이직률(설계의 연습).

**11장. 느린 임금: 명목임금은 왜 내려가지 않는가**
- 반드시 담을 것: 개인 명목임금 변화 분포의 0 몰림(설계에 있음), 카우르(Kaur 2019) (*AER* 109(10): 3585–3616, [✔CR](https://doi.org/10.1257/aer.20141625)), 미국 급여 행정 자료(Grigsby, Hurst and Yildirmaz 2021) (*AER* 111(2): 428–471, [✔CR](https://doi.org/10.1257/aer.20190318)).
- 설계와 비교: 거시 14장(필립스 곡선)과 겹치지 않게 미시 증거로 좁힌 설계가 맞다. KLIPS는 1~27차 자료가 공개되어 있다(98, 09 통합, 18 통합 표본). — [KLI KLIPS](https://www.kli.re.kr/klips)

**12장. 연결망과 일자리: 약한 연결**
- 반드시 담을 것: 그라노베터, 칼보-아르멩골–잭슨, 링크트인 실험(Rajkumar et al. 2022) (*Science* 377(6612): 1304–1310, [✔CR](https://doi.org/10.1126/science.abl4476))(설계에 있음). 주요 과정에는 없는 이 책만의 장이고, 가정 축(A2)의 장이므로 유지한다.

**13장. 서로 다른 노동자: 임금 분포**
- 강의·교재: 14.64 A·J, 152, Borjas 7장, ESH 15장.
- 반드시 담을 것: 카츠–머피(Katz and Murphy 1992) (*QJE* 107(1): 35–78, [✔CR](https://doi.org/10.2307/2118323)), AKM(Abowd, Kramarz and Margolis 1999) (*Econometrica* 67(2): 251–333, [✔CR](https://doi.org/10.1111/1468-0262.00020)), 서독(Card, Heining and Kline 2013) (*QJE* 128(3): 967–1015, [✔CR](https://doi.org/10.1093/qje/qjt006)), 미국 기업 간 격차(Song et al. 2019) (*QJE* 134(1): 1–50, [✔CR](https://doi.org/10.1093/qje/qjy025)), 이동자 편의 보정(Kline, Saggio and Sølvsten 2020) (*Econometrica* 88(5): 1859–1898, [✔CR](https://doi.org/10.3982/ecta16410)), 기업 효과와 공급 탄력성의 틀(Card, Cardoso, Heining and Kline 2018) (*JOLE* 36(S1): S13–S70, [✔CR](https://doi.org/10.1086/694153)), 핸드북 5권의 Kline(2024) (*Handbook of Labor Economics* 5: 115–181, [✔CR](https://doi.org/10.1016/bs.heslab.2024.11.005)). 노동조합과 불평등(Farber, Herbst, Kuziemko and Naidu 2021) (*QJE* 136(3): 1325–1385, [✔CR](https://doi.org/10.1093/qje/qjab012)).
- 한국: 고용형태별근로실태조사의 사업체 규모별 임금(설계의 연습). 대기업·중소기업 격차와 정규·비정규 격차를 기업 효과와 노동자 구성으로 나누는 것이 한국판 AKM 질문이다.
- 설계와 비교: ADH(Autor, Dorn and Hanson 2013, *AER* 103(6): 2121–, [✔CR](https://doi.org/10.1257/aer.103.6.2121))는 국제무역론 10장이 쓴다. 이 장에서는 이동-몫 설계의 식별 조건만 남기고 증거는 무역 10장을 가리킨다. 카츠–머피와 과업 모형은 신설 기술 장으로 옮겨 이 장은 기업과 임금 분포에 집중한다.

#### 4. 빠진 주제: 무엇을 담아야 하는가

**A. 이민.** 14.64 A(첫 단원), Berkeley 151·152, Borjas 4·8장, ESH 10장.
- 증거: 마리엘(Card 1990) (*ILR Review* 43(2): 245–, [✔CR](https://doi.org/10.2307/2523702)), 재평가(Borjas 2017) (*ILR Review* 70(5): 1077–1110, [✔CR](https://doi.org/10.1177/0019793917692945)), 합성 통제(Peri and Yasenov 2019) (*JHR* 54(2): 267–309, [✔CR](https://doi.org/10.3368/jhr.54.2.0217.8561r1)), 표본 구성 문제(Clemens and Hunt 2019) (*ILR Review* 72(4): 818–857, [✔CR](https://doi.org/10.1177/0019793918824597)), 체코 통근자의 공급 충격(Dustmann, Schönberg and Stuhler 2017) (*QJE* 132(1): 435–483, [✔CR](https://doi.org/10.1093/qje/qjw032)). 같은 사건에서 자료 표본이 결론을 바꾼 사례로 3장의 Card–Krueger 대 Neumark–Wascher와 짝지을 수 있다.
- 한국 사실(확인): 2026년 고용허가제(E-9) 쿼터는 8만 명으로 2025년 13만 명보다 38% 줄었다(업종별 7만, 탄력배정 1만). 계절근로(E-8)는 10만 9천 명으로 1만 3천 명 늘었고, 비전문 외국인력 총량은 19만 1천 명이다. 2025년 12월 22일 외국인력통합정책협의회(위원장 국무조정실장)가 정했다. — [뉴시스 2025-12-22](https://www.newsis.com/view/NISX20251222_0003451086). 2024년 쿼터는 16만 5천 명이었다(검색 요약, 원문 미대조). — [파이낸셜뉴스](https://www.fnnews.com/news/202512221806384045)
- 장의 설계 초안: 움직인다(내국인과 이민자의 노동, 기업), 고정한다(숙련 사이 대체 탄력성, 숨은 축은 이민자 비율), 양손잡이(공급 증가는 대체되는 내국인 임금을 낮추고, 보완되는 내국인 임금과 고용을 올린다. 정하는 조건은 대체 탄력성과 자본의 조정 속도), 반증 조건(쿼터가 크게 바뀐 업종·지역에서 내국인 고용과 임금이 움직이지 않으면 대체 가정은 틀렸다), 한국 자료(고용허가제 업종별 쿼터의 해마다 변화는 이동-몫 설계의 충격이 된다).

**B. 노동조합과 단체교섭.** 14.64 I, 14.661 V, Berkeley 151·152, Borjas 10장, ESH 13장. 여섯 출처 모두에 있다.
- 증거: 노조 선거의 RD(DiNardo and Lee 2004) (*QJE* 119(4): 1383–, [✔CR](https://doi.org/10.1162/0033553042476189)), 20세기 노조와 불평등(Farber et al. 2021) (*QJE* 136(3): 1325–1385, [✔CR](https://doi.org/10.1093/qje/qjab012)).
- 한국 자료: 고용노동부 전국 노동조합 조직현황(설계 9장이 이미 언급). 2025~26년 노동조합법 2·3조 개정(이른바 노란봉투법)의 내용과 시행일은 이번에 확인하지 못했다. 확인되면 원청의 교섭 의무가 협상 상대와 β를 바꾸는 사건으로 쓸 수 있다.
- 장 배치: 9장(협상)에 절로 넣는 최소안과, 장으로 떼는 안이 있다.

**C. 성별 격차, 가족, 출산 페널티.** 14.64 C1·H, ESH 7·12장(15판 확대), 핸드북 5권 두 장.
- 증거: 직업 안에 남은 격차와 시간의 비선형 보상(Goldin 2014) (*AER* 104(4): 1091–1119, [✔CR](https://doi.org/10.1257/aer.104.4.1091)), 금융·기업 전문직의 격차 동학(Bertrand, Goldin and Katz 2010) (*AEJ: Applied* 2(3): 228–255, [✔CR](https://doi.org/10.1257/app.2.3.228)), 미국 격차 개관(Blau and Kahn 2017, *JEL* 55(3): 789–865, [✔CR](https://doi.org/10.1257/jel.20160995)), 덴마크 출산 페널티(Kleven, Landais and Søgaard 2019, *AEJ: Applied* 11(4): 181–209) ([✔CR](https://doi.org/10.1257/app.20180010)), 6개국 비교(Kleven, Landais, Posch, Steinhauer and Zweimüller 2019) (*AEA Papers and Proceedings* 109: 122–126, [✔CR](https://doi.org/10.1257/pandp.20191078)).
- 출산 페널티를 134개국으로 넓힌 "The Child Penalty Atlas"(Kleven, Landais and Leite-Mariante 2023, NBER WP 31649, [✔CR](https://doi.org/10.3386/w31649))가 있으나, 한국을 포함하는지와 학술지 게재 여부는 확인하지 못했다.
- 한국 사실(확인): OECD 기준(전일제 중위 소득) 한국의 성별 임금 격차는 2024년 29%로 OECD 회원국 가운데 가장 크다. OECD 평균은 10.3%로 보도되었다(다른 보도는 10.1%, 출처 사이 차이). 공공부문 격차는 2025년 19%로 처음 20% 아래로 내려왔다(성평등가족부, 2026-09-07 발표). — [Korea Times 2026-09-07](https://koreatimes.co.kr/southkorea/society/20260907/public-sector-gender-pay-gap-falls-below-20-for-1st-time); [헤럴드경제](https://biz.heraldcorp.com/article/10859149)
- 한국 사실(확인): 2024년 육아휴직 시작자는 20만 6,226명(4.0% 증가, 2010년 집계 이후 최대)이고, 어머니 14만 6,109명(−0.9%), 아버지 6만 117명(+18.3%)으로 아버지 비중이 25.6%에서 29.2%로 올랐다. 2024년 출생아 부모의 육아휴직 사용률은 34.7%이고, 아버지 10.2%(전년 7.5%), 어머니 72.2%(전년 73.2%)다. 아버지 휴직자의 67.9%가 300인 이상 기업에 있다. 국가데이터처는 6+6 부모육아휴직제를 증가 요인으로 꼽았다. — [뉴시스 2025-12-17](https://www.newsis.com/view/NISX20251217_0003444084). 2025년 남성 육아휴직급여 수급자는 6만 7,200명으로 전체의 36.5%라는 보도가 있다(고용노동부 인용, 원문 미대조). — [SBS Biz](https://biz.sbs.co.kr/amp/article/20000293250)
- 장의 설계 초안: 움직인다(가계의 두 사람이 시장 노동과 가계 생산을 나눈다), 고정한다(출산 시점, 숨은 축은 시간의 비선형 보상의 정도), 증거 설계(첫 출산 전후의 사건 연구, Kleven et al.), 한국 자료(KLIPS로 첫 출산 전후 여성과 남성의 소득 경로를 그린다. 6+6 제도의 출생 시점 문턱은 RD의 후보), 반증 조건(출산 뒤 남녀의 소득 경로가 갈라지지 않으면 출산 페널티 설명은 틀렸다).

**D. 기술과 과업: 자동화와 생성형 AI.** 14.64 D, 14.662, ESH 15판(AI 신규).
- 모형: 과업 모형(Autor, Levy and Murnane 2003 (*QJE* 118(4): 1279–, [✔CR](https://doi.org/10.1162/003355303322552801)); Acemoglu and Restrepo 2019, *JEP* 33(2): 3–30, [✔CR](https://doi.org/10.1257/jep.33.2.3)), 일자리 양극화(Autor and Dorn 2013, *AER* 103(5): 1553–1597, [✔CR](https://doi.org/10.1257/aer.103.5.1553); Goos, Manning and Salomons 2014 (*AER* 104(8): 2509–, [✔CR](https://doi.org/10.1257/aer.104.8.2509))), 자동화가 왜 일자리를 없애지 않았는가(Autor 2015) (*JEP* 29(3): 3–30, [✔CR](https://doi.org/10.1257/jep.29.3.3)).
- 증거(자동화): 미국 지역 로봇 노출(Acemoglu and Restrepo 2020, *JPE* 128(6): 2188–2244, [✔CR](https://doi.org/10.1086/705716)), 과업 대체와 임금 불평등(Acemoglu and Restrepo 2022) (*Econometrica* 90(5): 1973–2016, [✔CR](https://doi.org/10.3982/ecta19815)).
- 증거(생성형 AI, 2023~2026): 글쓰기 과업 무작위 실험(Noy and Zhang 2023) (*Science* 381(6654): 187–, [✔CR](https://doi.org/10.1126/science.adh2586)), 고객 상담원에 AI 보조를 단계 도입한 연구에서 생산성이 평균으로 오르고 경험이 적은 노동자에게 더 크게 올랐다(Brynjolfsson, Li and Raymond 2025) (*QJE* 140(2): 889–942, [✔CR](https://doi.org/10.1093/qje/qjae044)), 과업 노출 지표(Eloundou, Manning, Mishkin and Rock 2024) (*Science* 384(6702): 1306–1308, [✔CR](https://doi.org/10.1126/science.adj0998)), AI 채용 공고(Acemoglu, Autor, Hazell and Restrepo 2022) (*JOLE* 40(S1): S293–S340, [✔CR](https://doi.org/10.1086/718327)), 거시 생산성 효과의 상한 계산(Acemoglu 2025) (*Economic Policy* 40(121): 13–58, [✔CR](https://doi.org/10.1093/epolic/eiae042)), 덴마크 행정 자료에서 챗봇 도입이 소득과 시간에 거의 영향이 없다는 결과(Humlum and Vestergaard 2025, 워킹페이퍼, Crossref에 posted-content로 있음)와 그 후속작 "Still Waters, Rapid Currents"(2025), AI 노출 직업의 신규 채용 감소를 보고한 미국 급여 자료 연구들(Brynjolfsson, Chandar and Chen 2025 "Canaries in the Coal Mine?", 미확인; Hampole, Papanikolaou, Schmidt and Seegmiller 2025, NBER 워킹페이퍼, Crossref에 report로 있음). 생성형 AI 증거는 대부분 워킹페이퍼이고 결과가 갈린다. 이 장의 반증 단락을 쓰기 좋은 재료이며, 인쇄 직전에 출판 상태를 다시 확인해야 한다.
- 한국 자료: 국가데이터처 지역별고용조사의 직업 구성으로 노출 지표를 붙일 수 있다. 한국의 산업용 로봇 밀도 수치는 이번에 확인하지 못했다.

**E. 비정규직과 고용 보호(한국 고유).** 주요 미국 과정에는 장이 없으나 Cahuc et al.(고용 보호 장, 목차 미확인)과 프랑스 기간제 연구(Blanchard and Landier 2002) (*Economic Journal* 112(480): F214–, [✔CR](https://doi.org/10.1111/1468-0297.00047))가 이론을 준다.
- 한국 사실(확인): 2025년 8월 임금근로자 2,241만 3천 명, 정규직 1,384만 5천 명, 비정규직 856만 8천 명(38.2%, 전년과 같음). 한시적 584만 8천 명, 시간제 422만 9천 명, 비전형 183만 4천 명(유형 사이 중복). — [정책브리핑 2025-10-22](https://www.korea.kr/briefing/policyBriefingView.do?newsId=156722087). 60세 이상 비정규직이 처음 300만 명을 넘었다(304만 4천 명, 보도). — [이투데이](https://www.etoday.co.kr/news/view/2411773)
- 사건: 2007년 기간제법(2년 사용 제한)은 문턱이 있는 제도다(연구 서지 미확인). 6장(보상 격차의 반증)과 13장(기업과 임금 분포)에 절로 넣거나 장으로 뗀다.

**F. 연공 임금과 정년(한국 고유 후보).** 이연 보상과 정년(Lazear 1979) (*JPE* 87(6): 1261–1284, [✔CR](https://doi.org/10.1086/260835))은 Borjas 11장(성과급)·ESH 11장(기업 안의 임금)의 표준 모형이다. 2016~2017년 60세 정년 의무화는 사업체 규모 문턱이 있는 사건이다(연구 서지 미확인). 독립 장보다 신설 장의 사례로 쓰는 편이 낫다.

### Inferences

#### 다른 권과 겹치는 곳(설계 파일 대조)
- 같은 증거가 두 권에 있다: Duflo(2001)는 노동 4장과 개발 10장, Autor, Dorn and Hanson(2013)은 노동 13장과 무역 10장, Card and Krueger(1994)는 노동 3장과 계량 9장(계량 9장의 질문이 "최저임금 인상은 고용을 줄였는가?"다). 계량 9장이 방법을, 노동 3장이 경제학(경쟁 대 수요독점)과 한국 사례를 맡도록 나눈다.
- 모형이 겹친다: 노동 8·9장 ↔ 거시 9장(DMP, 매칭, 흥정, 베버리지, 카드–체티–베버), 노동 11장 ↔ 거시 14장(설계가 이미 좁혔다), 노동 5장 ↔ 게임 11장, 노동 9장의 협상 ↔ 게임 8장.
- 공공 10장(실업보험의 크기)과 노동의 신설 탐색 장은 같은 c를 쓴다. 공공 10장은 최적 급여(베일리–체티), 노동 탐색 장은 개인의 유보임금과 실업 기간으로 나눈다.

#### 빠진 주제 (요약)
1. 이민(여섯 출처 가운데 다섯). 한국 고용허가제 쿼터의 급변이 자연 실험이다.
2. 노동조합과 단체교섭(여섯 출처 모두). 현재는 β 한 줄.
3. 성별 격차와 출산 페널티(14.64, ESH, 핸드북 5권). 한국 29%와 6+6 육아휴직.
4. 기술, 과업, 자동화, 생성형 AI(14.64, ESH 15판). 2023~2026년 증거가 빠르게 쌓이는 중.
5. McCall 탐색과 실업 기간(`next-series.md`가 본보기로 정했으나 장이 없음).
6. 이전 제도와 노동공급(14.64 B, 151, 152): 1장 연습을 넘어 근로장려금 수치와 공공 15장(제안)을 잇는다.
7. 한국 고유: 비정규직과 고용 보호, 연공 임금과 정년, 주 52시간(1장에 절로).
8. 사회 이동성(14.64 F): 공공 12장(제안)에 둔다.

#### 고칠 장 (요약)과 목차 제안
- **합친다.** 8장(흐름)과 9장(협상)을 "짝짓기와 임금 협상"으로. 흐름의 유도는 거시 9장을 가리키고, 시머 퍼즐, 홀–밀그롬, Jäger et al.(2020), 지대 공유와 노동조합의 β를 남긴다.
- **바꾼다.** 빈 자리에 "탐색: 유보임금과 실업급여"(McCall, 한국 구직급여의 c, 급여 기간 RD, 기간 의존성, 해고의 소득 손실). 계산 칸을 쓰는 장이 된다.
- **옮긴다.** 2장의 자동화와 13장의 카츠–머피를 신설 기술 장으로. 4장의 뒤플로는 개발 10장으로, 13장의 ADH는 무역 10장으로 가리킨다.
- **더한다.** "성별 격차와 출산 페널티", "이민: 공급 충격과 고용허가제", "기술과 과업: 자동화와 생성형 AI". 선택으로 "노동조합과 단체교섭", "비정규직과 고용 보호".
- **넓힌다.** 1장에 외연·내연 탄력성과 주 52시간 증거, 3장에 한국 2018~2019 연구와 고용주 집중도, 6장에 비정규직 임금을 반증으로.

제안 목차(본안 16장. 노동조합이나 비정규직을 장으로 떼면 17장):
1. 노동공급: 여가가 재화다 (+외연·내연, 근로장려금, 주 52시간)
2. 노동수요: 기업을 반대쪽에서 읽는다 (자동화는 14장으로)
3. 최저임금과 임금을 정하는 고용주 (+한국 2018~2019, 2027, 집중도)
4. 인적자본: 교육은 투자다
5. 신호: 졸업장은 무엇을 알리는가
6. 보상 격차: 위험한 일은 더 받는가 (+비정규직 임금의 반증)
7. 차별
8. 성별 격차와 출산 페널티 (신설)
9. 탐색: 유보임금과 실업급여 (현 8 개편, McCall)
10. 짝짓기와 임금 협상 (현 8의 흐름 + 9, +노동조합의 β)
11. 일하면서 찾는다: 마찰이 만드는 임금 결정력 (현 10)
12. 느린 임금: 명목임금은 왜 내려가지 않는가 (현 11)
13. 연결망과 일자리: 약한 연결 (현 12)
14. 이민: 공급 충격과 고용허가제 (신설)
15. 기술과 과업: 자동화와 생성형 AI (신설, 2·13장에서 옮김)
16. 서로 다른 노동자: 기업과 임금 분포 (현 13, AKM 중심)
(선택) 17. 노동조합과 단체교섭, 또는 비정규직과 고용 보호. 노동조합은 여섯 출처 모두에 있으므로 10장의 절로 줄이는 것은 최소안이다.
(최소안 15장) 이민을 16장의 절로 줄인다. 이민은 여섯 출처 가운데 다섯에 있으므로 권하지 않는다.

순서의 근거: 1~8은 Borjas와 ESH의 공급·수요·보상 격차·인적자본·차별·성별 순서를 따른다. 마찰(9~13)은 설계의 가정 축(A3, A7, A2)을 그대로 둔다. 분포와 충격(14~16)을 끝에 두는 것은 14.64와 ESH가 불평등·무역을 뒤에 두는 순서와 같다. 14.64는 이민을 수요·공급의 첫 응용으로 맨 앞에 두지만, 이 책에서는 고용허가제 쿼터를 충격으로 쓰는 이동-몫 설계가 16장의 식별 조건(Goldsmith-Pinkham, Sorkin and Swift; Borusyak, Hull and Jaravel, 설계 13장에 있음)과 이어지므로 뒤에 둔다.

### Gaps
- 한국 대학 노동경제학 강의계획서(서울대, 연세대, 고려대)를 찾지 못했다. KOCW의 2015년 계획서 하나는 검색 요약으로만 보았다.
- Princeton ECO 351, Harvard 노동경제학 학부 과목, LSE EC317의 주제 목록, Cahuc, Carcillo and Zylberberg 2판의 목차는 열지 못했다.
- 한국의 출산 페널티 추정(행정 자료나 KLIPS), 노동조합 조직률의 최신 값, 노란봉투법의 시행일, 구직급여 상한액의 2026년 조정, 산업용 로봇 밀도, 2007년 기간제법과 2016년 정년 연장의 대표 연구는 확인하지 못했다.
- 김대일·이정민(2019), 홍민기(2018), 황선웅(2018), 주 52시간 연구들은 검색 요약으로만 보았고 서지(학술지, 권, 쪽)를 대조하지 못했다.
- Crossref에서 학술지판을 찾지 못해 서지를 기억에 기댄 것: Card and Krueger(1994, *AER* 84(4): 772–793), Jacobson, LaLonde and Sullivan(1993, *AER* 83(4): 685–709). SSRN판만 있었던 것: Naidu, Posner and Weyl(2018, *Harvard Law Review*). 대조하지 않은 것: Dube(2019, 영국 재무부 보고서), Brynjolfsson, Chandar and Chen(2025), Staiger, Spetz and Phibbs(2010), Altonji and Pierret(2001), Allcott 등 설계가 이미 인용한 나머지 문헌. 생성형 AI 워킹페이퍼(Humlum and Vestergaard 2025, Hampole et al. 2025)는 Crossref에 워킹페이퍼로만 있으므로 인쇄 전에 게재 여부를 다시 본다.
