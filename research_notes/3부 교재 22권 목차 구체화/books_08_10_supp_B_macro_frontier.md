# B. Macro frontier: verified citations, core results, Korea evidence

Compiled 2026-11-19. Status labels:
- **VERIFIED**: checked against the URL given (journal/DOI page, Crossref DOI record, NBER/IDEAS record, or the PDF text itself).
- **VERIFIED (press)**: the only source checked was a Korean press report of a BOK release, not the BOK original.
- **UNVERIFIED**: from memory, or not confirmed in this session.

"Crossref" means `https://api.crossref.org/works/<DOI>`. I checked those records directly, one DOI at a time.

Web search ran out partway through the session. Everything after that was checked by fetching known URLs (DOI pages, journal pages, NBER, IDEAS, Crossref, BOK, Fed, ECB, BoE). Several Korea-specific gaps remain open for that reason; they are listed at the end.

---

## 1. The 2021–23 inflation surge

### Citations
1. **Bernanke, Ben, and Olivier Blanchard. 2025. "What Caused the US Pandemic-Era Inflation?" *American Economic Journal: Macroeconomics* 17(3): 1–35. DOI 10.1257/mac.20230195.** VERIFIED: Crossref, and https://ideas.repec.org/a/aea/aejmac/v17y2025i3p1-35.html. Earlier versions:
   - NBER WP 31417 (June 2023; date confirmed from the PDF);
   - PIIE WP 23-4;
   - Brookings/Hutchins Center paper posted 13 June 2023 (https://www.brookings.edu/articles/what-caused-the-u-s-pandemic-era-inflation/). The PDF filename is "WP86-Bernanke-Blanchard", so it is probably Hutchins WP 86, but the page never states the number. **WP number UNVERIFIED.**
   - Status: it was published in a journal (AEJ: Macro, July 2025).
2. **Blanchard, Olivier J., and Ben S. Bernanke. 2024. "An Analysis of Pandemic-Era Inflation in 11 Economies." NBER WP 32532 (May 2024), DOI 10.3386/w32532.** VERIFIED: https://www.nber.org/papers/w32532 and the PDF text.
   - Also issued as PIIE WP 24-11 ("An Analysis of Postpandemic Inflation in 11 Economies") and Brookings Hutchins WP 91.
   - NBER lists no journal version.
   - **Korea is NOT included** (VERIFIED from the PDF introduction). The 11 economies are the US plus economies covered by 10 participating central banks: ECB (euro area), Bank of England, Bank of Japan, Banque de France, Bundesbank, Banco de España, Banca d'Italia, National Bank of Belgium, De Nederlandsche Bank and Bank of Canada. Most country data run to 2023Q2. The Fed took part only as an observer.
3. **Ball, Laurence, Daniel Leigh, and Prachi Mishra. 2022. "Understanding U.S. Inflation During the COVID Era." *Brookings Papers on Economic Activity*, Fall 2022: 1–54.** VERIFIED: https://www.brookings.edu/articles/understanding-u-s-inflation-during-the-covid-era/.
   - RePEc gives vol. 53(2): 1–80; that range includes the Furman and Şahin comments.
   - NBER WP 30613 (Oct 2022).
4. **Benigno, Pierpaolo, and Gauti B. Eggertsson. 2023. "It's Baaack: The Surge in Inflation in the 2020s and the Return of the Non-Linear Phillips Curve." NBER WP 31197 (April 2023); CEPR DP 18116.** VERIFIED: https://www.nber.org/papers/w31197. No journal version is listed on NBER or IDEAS.
   - Related published piece: **Benigno, P., and G. B. Eggertsson. 2024. "The Slanted-L Phillips Curve." *AEA Papers and Proceedings* 114: 84–89. DOI 10.1257/pandp.20241051.** VERIFIED: https://ideas.repec.org/a/aea/apandp/v114y2024p84-89.html.
   - Follow-up WP: "Revisiting the Phillips and Beveridge Curves: Insights from the 2020s Inflation Surge," NBER WP 33095 (2024) / CEPR DP 19561. No journal version listed. VERIFIED: https://ideas.repec.org/p/nbr/nberwo/33095.html.
5. **di Giovanni, Julian, Şebnem Kalemli-Özcan, Alvaro Silva, and Muhammed A. Yıldırım. 2023. "Quantifying the Inflationary Impact of Fiscal Stimulus under Supply Constraints." *AEA Papers and Proceedings* 113: 76–80. DOI 10.1257/pandp.20231028.** VERIFIED: Crossref and the AEA page.
   - Companion: "Global Supply Chain Pressures, International Trade, and Inflation," NBER WP 30240 (July 2022). Prepared for the ECB Forum on Central Banking 2022; no journal version listed (VERIFIED: https://www.nber.org/papers/w30240).

### Core results
- **Bernanke and Blanchard, US** (all VERIFIED from the NBER PDF text):
  - Most of the 2021–22 rise came from shocks to prices given wages: energy and food prices, and sectoral shortages. Shortages were the dominant source in 2021Q2; energy accounted for much of the rise in late 2021–2022H1 and much of the decline in 2022H2.
  - Labor-market tightness (vacancies/unemployed, v/u) contributed little early on, and was negative in 2020–early 2021. It is more persistent, and as of early 2023 its share was rising but still a minority.
  - Their v/u consistent with target inflation is **1.2**, the 2019Q4 value. v/u was about 1.8 in early 2023.
  - Expectations stayed anchored and catch-up was weak, so there was no wage–price spiral.
  - Lesson: labor-market balance is ultimately the central bank's primary concern.
- **11 economies:** the same pattern holds across them. Supply and food/energy shocks drove the surge, and unlike the 1970s they were not persistent, partly because inflation targets were credible. As those shocks faded, tight labor markets and wages became relatively more important. Several countries, the US included, "may require a period of modestly higher unemployment." VERIFIED (abstract and PDF).
- **Ball, Leigh and Mishra** (from the Brookings summary; VERIFIED):
  - The high v/u explains about **three-quarters** of the rise in core inflation. Core is measured with a Cleveland Fed trimmed/median-type index.
  - Headline shocks (energy, autos) passed through to core.
  - Without the American Rescue Plan, annualized monthly core inflation in July 2022 would have been **3.7% instead of 6.5%**.
  - At 4.1% unemployment, core inflation returns near 2% by end-2024 only under optimistic assumptions about v/u and expectations. Under pessimistic ones it reaches about 8.8%.
- **Benigno and Eggertsson** (VERIFIED from the WP text):
  - Slack is measured by θ = v/u. They define **θ > 1 as a labor shortage**; in that regime the Phillips curve slope steepens (an "inverse-L" curve). This happened during the Vietnam War era, in 2021–22, and in WWI, WWII and the Korean War.
  - The 2023 WP's policy implication: disinflation is possible without a major recession, because cooling works through falling vacancies rather than rising unemployment.
- **di Giovanni et al. (2023 P&P):** for the US, Dec 2019–Jun 2022, about **two-thirds** of model-based inflation comes from aggregate-demand shocks, and fiscal stimulus accounts for at least half of that. In the euro area (2022 WP), foreign shocks and supply bottlenecks played an "outsized" role relative to domestic demand. VERIFIED (abstracts).

### Korea
- No BOK application of the Bernanke–Blanchard model and no BOK Shapiro-style demand/supply decomposition of 2022 inflation was found. **Gap.**
- What was found: BOK Governor Rhee Chang Yong, "Review on Inflation Targeting Operations" (press conference 20 Dec 2022; BIS posting 12 Jan 2023). VERIFIED: https://www.bis.org/review/r230110g.htm.
  - CPI Jan–Nov 2022: **5.1% y/y, the highest since 1998**.
  - Headline went from 3% at the start of 2022 to a **6.3% peak in July**, then 5.0% in November.
  - Core inflation (ex food and energy) rose from the mid-2% range to the mid-4% range.
  - Dining-out prices reached 9.0% in September, a 30-year high.
  - Short-term expectations rose from the mid-2% range to the mid-to-upper 4% range in July; long-term expectations stayed near 2%.
  - Causes cited: oil up nearly 40% y/y in June (Russia–Ukraine), agricultural prices after the 2021 summer rains, accumulated cost pressures (wages, raw materials), and demand after social distancing was lifted. **No quantitative split** between supply and demand.
- Press reports of the BOK *2022 Annual Report* attribute the overshoot "mainly" to international raw-material prices, then to demand-side pressure. VERIFIED (press) only.

---

## 2. r* and secular stagnation

### Citations
1. **Laubach, Thomas, and John C. Williams. 2003. "Measuring the Natural Rate of Interest." *Review of Economics and Statistics* 85(4): 1063–1070. DOI 10.1162/003465303772815934.** VERIFIED: Crossref.
2. **Holston, Kathryn, Thomas Laubach, and John C. Williams. 2017. "Measuring the Natural Rate of Interest: International Trends and Determinants." *Journal of International Economics* 108(S1): S59–S75. DOI 10.1016/j.jinteco.2017.01.004.** VERIFIED: Crossref (vol. 108, pp. S59–S75, May 2017).
   - Current NY Fed model: Holston, Laubach and Williams, "Measuring the Natural Rate of Interest after COVID-19," FRBNY Staff Report no. 1063, June 2023. VERIFIED: the spreadsheet header.
3. **Summers, Lawrence H. 2014. "U.S. Economic Prospects: Secular Stagnation, Hysteresis, and the Zero Lower Bound." *Business Economics* 49(2): 65–73. DOI 10.1057/be.2014.13.** VERIFIED: Crossref. Text of a 24 Feb 2014 NABE address.
4. **Rachel, Łukasz, and Lawrence H. Summers. 2019. "On Secular Stagnation in the Industrialized World." *Brookings Papers on Economic Activity* 2019(1) (Spring): 1–76. DOI 10.1353/eca.2019.0000.** VERIFIED: Crossref. NBER WP 26198.

### Core results and numbers
- **Laubach–Williams:** r* is estimated with a Kalman filter jointly with potential output and trend growth. r* moves closely with trend growth. The estimates are very imprecise and subject to large real-time revision.
- **HLW (2017):** in the US, Canada, the euro area and the UK, trend growth and r* fell substantially over the 25 years to 2016, and the estimates co-move, which points to global factors. VERIFIED: FRBSF WP 2016-11 abstract.
- **Latest NY Fed estimates** (VERIFIED by downloading https://www.newyorkfed.org/medialibrary/media/research/economists/williams/data/Holston_Laubach_Williams_current_estimates.xlsx and the Laubach_Williams file on 19 Nov 2026). The last data point is **2026Q2**, from the late-August 2026 release; the next release is 27 Nov 2026. All figures below are % per year, one-sided.

  | Model / economy | 2025Q1 | 2025Q2 | 2025Q3 | 2025Q4 | 2026Q1 | 2026Q2 |
  |---|---|---|---|---|---|---|
  | HLW r*, US | 0.79 | 0.91 | 1.05 | 0.89 | 1.09 | **1.01** |
  | HLW r*, Canada | — | — | — | — | — | **1.76** |
  | HLW r*, euro area | — | — | — | — | — | **0.09** |
  | LW r*, US | 1.36 | — | — | — | — | **1.65** |

  - HLW US components at 2026Q2: trend growth g = 2.41, other factor z = −1.67, coefficient c = 1.11 (r* = c·g + z).
  - The LW file's estimates use data available on 26 Aug 2026.
  - Imprecision is a teachable point: the HLW parameter sheet reports a **sample-average standard error on US r* of 1.17 percentage points**.
  - The HLW (2023) model adds time-varying volatility and a persistent COVID supply shock (NY Fed r* page).
- **Rachel and Summers (2019):** the advanced-economy neutral real rate fell by **at least 300 bp** "over the last generation" and is near zero. The **private-sector** neutral rate may have fallen by **as much as 700 bp** since the 1970s. Rising public debt, pay-as-you-go pensions and public health insurance pushed r* *up*; without them r* would be much lower. VERIFIED: NBER abstract.

### Korea
- **BOK economic research note "한국의 중립금리 추정" (BOK 경제연구), author 도경탁 (Policy Analysis Team, Monetary Policy Dept.), released 3 Nov 2024.** VERIFIED (press): https://www.blockmedia.co.kr/archives/758537 (Newsis). The BOK original was not opened.
  - Nominal neutral rate range **1.8–3.3%**, midpoint 2.55% (the policy rate was then 3.25%).
  - Real neutral rate: **−0.2 to 1.3% (2024Q1)**, versus 1.4–3.1% (2000Q1) and −1.1 to 0.5% (2020Q1).
  - Method: 4 models, 2 semi-structural (LW/HLW-type) and 2 time-series (long-run forecast of the real rate).
  - Models that include external variables were about 0.4 pp lower during the post-GFC Fed easing.
  - Upside factors: AI productivity, climate investment. Downside factors: aging, falling potential growth.
- **Kang, Kyu Ho, and Kyeongtak Do. 2024. "Korea's Neutral Interest Rate: Estimates, Determinants, and Monetary Policy Stance." *Journal of Asian Economics* 92: 101732. DOI 10.1016/j.asieco.2024.101732.** VERIFIED: https://pure.korea.ac.kr/en/publications/koreas-neutral-interest-rate-estimates-determinants-and-monetary-/.
  - Bayesian time-series model. r* has declined over time and drops sharply in the GFC and COVID.
  - **Population aging and the US neutral rate account for much of the decline over the past two decades.**
  - The recent rebound is linked to net government bond issuance.
  - The abstract gives no numeric range.
- **2026 policy context**, all VERIFIED (press) only:
  - Feb 2026: the base rate was held at 2.50% (tf.co.kr).
  - Governor Shin Hyun Song took office 21 Apr 2026 (Newsis, 28 May 2026).
  - The base rate was raised 25 bp in July and again in August 2026, to **3.00%** (metroseoul, 10 Sep 2026: https://www.metroseoul.co.kr/article/20260910500256).
  - Deputy Governor Park Jong-woo said 3.00% is "around the upper end" of the earlier neutral-rate range. He added that the BOK is **re-estimating potential growth and r***, so a new range may appear soon.
  - The BOK has said it does not publish a point estimate because estimation uncertainty is high.

---

## 3. HANK and monetary transmission

### Citations
1. **Kaplan, Greg, Benjamin Moll, and Giovanni L. Violante. 2018. "Monetary Policy According to HANK." *American Economic Review* 108(3): 697–743. DOI 10.1257/aer.20160042.** VERIFIED: Crossref and the PDF.
2. **Auclert, Adrien. 2019. "Monetary Policy and the Redistribution Channel." *American Economic Review* 109(6): 2333–2367. DOI 10.1257/aer.20160137.** VERIFIED: Crossref.
3. **Kaplan, Greg, and Giovanni L. Violante. 2014. "A Model of the Consumption Response to Fiscal Stimulus Payments." *Econometrica* 82(4): 1199–1239. DOI 10.3982/ECTA10528.** VERIFIED: Crossref and the Econometric Society page.
4. **Auclert, Adrien, Matthew Rognlie, and Ludwig Straub. 2024. "The Intertemporal Keynesian Cross." *Journal of Political Economy* 132(12): 4068–4121. DOI 10.1086/732531.** VERIFIED: EconPapers and the NBER page. NBER WP 25020 (Sept 2018, revised Apr 2024). **Published JPE, December 2024 issue.**

### Core results (VERIFIED from the KMV PDF and the abstracts)
- **KMV:** in RANK, the direct intertemporal-substitution effect accounts for nearly all (≈99%) of the consumption response to a rate cut. In their HANK, **indirect general-equilibrium effects (labor income) account for ~80% and the direct effect ~20%**.
  - Why: one-quarter to one-third of US households hold near-zero liquid wealth (poor and wealthy hand-to-mouth). They respond to income, not to interest rates.
  - Because Ricardian equivalence fails, the **fiscal response** to a monetary move matters for the overall effect.
- **Auclert (2019):** redistribution amplifies monetary policy through three channels:
  1. earnings heterogeneity;
  2. the Fisher channel (unexpected inflation revalues nominal positions);
  3. interest-rate exposure (maturity mismatch, which favors adjustable-rate borrowers when rates fall).
  
  Italian (SHIW) and US (PSID, CE, SCF) sufficient statistics suggest all three amplify.
- **Kaplan–Violante (2014):** about **25%** of rebates are spent on nondurables within the quarter. "Wealthy hand-to-mouth" households (little liquid wealth, large illiquid assets) produce large MPCs. The model's response is an order of magnitude larger than a one-asset model's.
- **IKC:** intertemporal MPCs are sufficient statistics for output responses to fiscal policy. Empirical iMPCs reject RA/TA models. HA models give larger, more persistent effects of deficit-financed policy, with **cumulative spending multipliers above 1**.

### Korea
- No BOK HANK paper found (one search). **Gap.**
- A Korean chapter can connect Auclert's interest-rate exposure channel to Korea's high share of floating-rate household mortgages. That share is **UNVERIFIED in this session**; get it from the BOK Financial Stability Report.

---

## 4. Fiscal multipliers

### Citations
1. **Ramey, Valerie A. 2019. "Ten Years After the Financial Crisis: What Have We Learned from the Renaissance in Fiscal Research?" *Journal of Economic Perspectives* 33(2): 89–114. DOI 10.1257/jep.33.2.89.** VERIFIED: Crossref and the AEA page.
2. **Nakamura, Emi, and Jón Steinsson. 2014. "Fiscal Stimulus in a Monetary Union: Evidence from US Regions." *American Economic Review* 104(3): 753–792. DOI 10.1257/aer.104.3.753.** VERIFIED.
3. **Chodorow-Reich, Gabriel. 2019. "Geographic Cross-Sectional Fiscal Spending Multipliers: What Have We Learned?" *American Economic Journal: Economic Policy* 11(2): 1–34. DOI 10.1257/pol.20160465.** VERIFIED.
4. Also useful: **Christiano, Eichenbaum and Rebelo (2011)**; see topic 11.

### Core results (VERIFIED from the abstracts)
- **Ramey:** "the bulk of the estimates" put **government spending multipliers between 0.6 and 1** and **tax-change multipliers between −2 and −3**. The paper also discusses the conditions under which multipliers fall outside these ranges.
- **Nakamura–Steinsson:** using military procurement across regions, the **open-economy relative multiplier is ≈1.5**. It strips out the uniform national monetary and tax response, so it is not the closed-economy aggregate multiplier, which depends on how policy reacts.
- **Chodorow-Reich:** the preferred cross-sectional multiplier is **1.8**. The implied national multiplier with no monetary-policy response is **1.7 or above** (the cross-sectional figure is a rough lower bound).
- Teaching point: the local multiplier from regional data (around 1.5–1.8) differs from the national multiplier with an active central bank (around 0.6–1). That difference is a direct application of the IS–LM/AD logic of monetary offset.

### Korea
- Not researched (search budget ran out). **Gap**: KDI or BOK Korean multiplier estimates.

---

## 5. Fiscal theory of the price level

### Citations (all VERIFIED: Crossref, IDEAS, Princeton UP)
1. **Leeper, Eric M. 1991. "Equilibria under 'Active' and 'Passive' Monetary and Fiscal Policies." *Journal of Monetary Economics* 27(1): 129–147. DOI 10.1016/0304-3932(91)90007-B.**
2. **Sims, Christopher A. 1994. "A Simple Model for Study of the Determination of the Price Level and the Interaction of Monetary and Fiscal Policy." *Economic Theory* 4(3): 381–399. DOI 10.1007/BF01215378.**
3. **Woodford, Michael. 1995. "Price-Level Determinacy without Control of a Monetary Aggregate." *Carnegie-Rochester Conference Series on Public Policy* 43: 1–46. DOI 10.1016/0167-2231(95)90033-0.** NBER WP 5204.
4. **Cochrane, John H. 2023. *The Fiscal Theory of the Price Level*. Princeton: Princeton University Press.** ISBN 9780691242248, 584 pp., published 17 Jan 2023 (US). https://press.princeton.edu/books/hardcover/9780691242248/the-fiscal-theory-of-the-price-level.

### Core results
- **Woodford (1995):** the price level is the one that equates the real value of nominal government liabilities to the present value of expected primary surpluses. With that condition the price level is determinate even under an interest-rate peg or free banking. VERIFIED: IDEAS abstract.
- **Cochrane (2023):** inflation comes when people doubt that debt will be repaid by future surpluses. The framework is applied to interest-rate targets without money control, the ZLB era and post-pandemic inflation. VERIFIED: publisher page.
- **Leeper (1991):** the active/passive taxonomy. Determinacy requires one authority to be active and the other passive:
  - active monetary + passive fiscal gives the Taylor-principle world;
  - passive monetary + active fiscal gives the FTPL world.
  
  This is the standard reading. The IDEAS page has no abstract, so it is **UNVERIFIED from a source in this session**, but it is textbook-standard.

### Korea
- None sought. A low-priority gap.

---

## 6. QE and balance-sheet policy

### Citations
1. **Bernanke, Ben S. 2020. "The New Tools of Monetary Policy." *American Economic Review* 110(4): 943–983. DOI 10.1257/aer.110.4.943.** VERIFIED: Crossref and the AEA page. AEA Presidential Address.
2. **Gagnon, Joseph, Matthew Raskin, Julie Remache, and Brian Sack. 2011. "The Financial Market Effects of the Federal Reserve's Large-Scale Asset Purchases." *International Journal of Central Banking* 7(1): 3–43 (March 2011).** VERIFIED: the IJCB PDF (https://www.ijcb.org/sites/default/files/journal/v7n1/ijcb-v7n1-financial-market-effects-federal-reserves-large-scale-asset-purchases.pdf). The 41-page PDF runs from p. 3 to p. 43. Earlier version: FRBNY Staff Report 441 (Mar 2010).
3. **Krishnamurthy, Arvind, and Annette Vissing-Jorgensen. 2011. "The Effects of Quantitative Easing on Interest Rates: Channels and Implications for Policy." *Brookings Papers on Economic Activity* 42(2) (Fall): 215–287.** VERIFIED: https://ideas.repec.org/a/bin/bpeajo/v42y2011i2011-02p215-287.html. That range includes the discussion; the article proper is usually cited as 215–265 (**UNVERIFIED**).

### Core results (VERIFIED from the PDF and abstracts)
- **Bernanke (2020):** FRB/US simulations show that if the nominal neutral rate is 2–3%, QE plus forward guidance add **"the equivalent of roughly 3 percentage points of policy space."** If the neutral rate is much lower, more may be needed: a moderately higher inflation target or more use of fiscal policy.
- **Gagnon et al.:**
  - Across 8 baseline announcement days, the 10-year Treasury yield fell **91 bp**, the 10-year agency yield 156 bp and agency MBS 113 bp.
  - LSAPs cut the **10-year term premium by 30–100 bp**, "with most estimates in the lower and middle thirds of this range".
  - Time-series estimate: the $1.725 trillion program (about 12% of GDP) lowered the term premium by **52 bp**.
  - The mechanism is mainly lower term premiums, not lower expected short rates.
- **Krishnamurthy–Vissing-Jorgensen:** QE works through several channels: signaling, the scarcity of long-term safe assets, inflation expectations, and for QE1 also MBS prepayment risk and default risk. What gets bought matters: MBS purchases in QE1 lowered MBS and corporate yields, while the Treasury-only QE2 mainly moved Treasury and agency yields.

### Korea (BOK 2020)
- **Unlimited (full-allotment) RP purchases**, decided by the Monetary Policy Board on **26 March 2020**. VERIFIED: https://www.asiae.co.kr/en/article/2020032611585554538 (asiae).
  - The BOK supplied liquidity in full at market demand for three months, through weekly auctions with a rate ceiling of 0.85%. The weekly schedule and ceiling come from Reuters as summarized in search results; the dated page itself was not opened, so treat those details as VERIFIED (press, secondary).
  - Eligible counterparties and collateral were widened.
  - Deputy Governor Yoon Myun-shik: "it is not wrong to view [it] as quantitative easing." The RP route was chosen because the stressed markets were credit and other bond markets, not KTBs. This is the origin of the label "한국형 양적완화".
- **Did the BOK buy government bonds? Yes, outright KTB purchases (국고채 단순매입) in 2020.** VERIFIED (press): https://newspim.com/news/view/20200908001038.
  - By 8 Sept 2020 it had bought KTBs **four times, about ₩6 trillion in total**.
  - It then announced about **₩5 trillion more by end-2020** to absorb the fourth supplementary budget's issuance of about ₩7 trillion.
  - Press summaries report the first purchase, on 20 March 2020, at ₩1.5 trillion. **UNVERIFIED** (not opened).
- **UNVERIFIED** (not checked this session): the base-rate cuts (50 bp to 0.75% on 16 Mar 2020; to 0.50% on 28 May 2020), the corporate bond/CP SPV, and the 2022 Q4 market-stabilization RP operations.

---

## 7. The global financial cycle

### Citations
1. **Rey, Hélène. 2013. "Dilemma not Trilemma: The Global Financial Cycle and Monetary Policy Independence." In *Global Dimensions of Unconventional Monetary Policy*, Proceedings of the Economic Policy Symposium, Jackson Hole. Federal Reserve Bank of Kansas City.** VERIFIED as an item in the KC Fed Jackson Hole 2013 proceedings: https://ideas.repec.org/a/fip/fedkpr/y2013x9.html. That record lists the pages as "1-2", which is evidently a placeholder; the common citation **pp. 285–333 is UNVERIFIED**. Working-paper version: NBER WP 21162 (May 2015, rev. Feb 2018), https://www.nber.org/papers/w21162.
2. **Miranda-Agrippino, Silvia, and Hélène Rey. 2020. "U.S. Monetary Policy and the Global Financial Cycle." *Review of Economic Studies* 87(6): 2754–2776. DOI 10.1093/restud/rdaa019.** VERIFIED: Crossref (online May 2020, print Nov 2020).

### Core results (VERIFIED from the abstracts)
- **Rey:** a global cycle in capital flows, asset prices and credit co-moves with the VIX. Centre-country (US) monetary policy is one driver. With free capital mobility, independent monetary policy is possible only if the capital account is managed, directly or indirectly, so the trilemma becomes a **"dilemma"**. Tools: capital controls, macroprudential policy, leverage limits.
- **Miranda-Agrippino–Rey:**
  - A single global factor explains a large share of the variance of risky asset prices worldwide, and it falls after a US tightening.
  - US contractions cause global intermediaries to deleverage, global credit to shrink and capital flows to retrench.
  - **Countries with floating exchange rates are affected too.**

### Korea
- **Lee, Jieun, Jung-Min Kim, and Jong Kook Shin. 2016. "US Interest Rate Policy Spillover and International Capital Flow: Evidence from Korea." BOK Economic Research Institute WP 2016-21.** VERIFIED: https://ideas.repec.org/p/bok/wpaper/1621.html.
  - EPFR weekly fund flows. Around FOMC weeks, equity investors temporarily shift their Korean holdings and bond investors barely move.
  - Unexpected US tightening is linked to outflows from equity funds, passive/institutional investors and retail bond funds.
- Whether Korea's assets are in the Miranda-Agrippino–Rey dataset was not checked. **UNVERIFIED.**

---

## 8. Inequality and macro

### Citations
1. **Mian, Atif, Ludwig Straub, and Amir Sufi. 2021. "Indebted Demand." *Quarterly Journal of Economics* 136(4): 2243–2307. DOI 10.1093/qje/qjab007.** VERIFIED: Crossref and NBER WP 26940.
2. **Auclert, Adrien, and Matthew Rognlie. 2018. "Inequality and Aggregate Demand." NBER WP 24280 (Feb 2018), DOI 10.3386/w24280.** VERIFIED: https://www.nber.org/papers/w24280. **NBER lists no journal version.** I could not establish any later journal publication, so cite it as an NBER WP.

### Core results (VERIFIED from the abstracts)
- **Indebted demand:**
  - High household and government debt lowers aggregate demand and the natural rate, because borrowers and savers have different marginal propensities to save out of permanent income.
  - Rising top-income inequality and financial liberalization create household debt that pushes r* down.
  - Expansionary monetary policy and deficit spending give a debt-financed boom now and weaker demand later.
  - With high enough debt the economy can fall into a **debt-driven liquidity trap**, and escaping it may require redistribution or structural measures.
- **Auclert–Rognlie:** short-run effects of inequality on output (via declining MPCs) are **quantitatively small**. Long-run effects are small if inequality reflects wider fixed effects but can be large if it reflects higher income risk. A depressed long-run r* is used to gauge inequality's contribution to secular stagnation.

### Korea
- None found. **Gap.** The 2024 BOK r* note lists income inequality as a downside factor for r*, but only per a press summary (kcmi/press), **UNVERIFIED**.

---

## 9. Demographic aging and macro

### Citations
1. **Jones, Charles I. 2022. "The End of Economic Growth? Unintended Consequences of a Declining Population." *American Economic Review* 112(11): 3489–3527. DOI 10.1257/aer.20201605.** VERIFIED.
2. **Aksoy, Yunus, Henrique S. Basso, Ron P. Smith, and Tobias Grasl. 2019. "Demographic Structure and Macroeconomic Trends." *American Economic Journal: Macroeconomics* 11(1): 193–222. DOI 10.1257/mac.20170114.** VERIFIED.
3. **Carvalho, Carlos, Andrea Ferrero, and Fernanda Nechio. 2016. "Demographics and Real Interest Rates: Inspecting the Mechanism." *European Economic Review* 88: 208–226. DOI 10.1016/j.euroecorev.2016.04.002.** VERIFIED: Crossref and IDEAS.

### Core results (VERIFIED from the abstracts)
- **Jones:** in idea-based growth models, a shrinking population (fertility below replacement) means living standards stagnate and population vanishes ("Empty Planet"), rather than growing exponentially. Even the optimal allocation can be trapped in that outcome if policy is delayed.
- **Aksoy et al.:** a panel VAR of 21 OECD economies, 1970–2014. Aging and low fertility are projected to **reduce output growth, investment and real interest rates**. The abstract gives no headline magnitude.
- **Carvalho–Ferrero–Nechio:** in a life-cycle model, longer life expectancy lowers r and slower population growth has offsetting effects. The net effect: the demographic transition lowered the equilibrium real rate **"by at least one and a half percentage points between 1990 and 2014"** in developed economies.

### Korea (all VERIFIED (press); BOK originals not opened)
- **BOK Economic Research Institute report on ultra-low fertility and super-aging, Dec 2023** (seoul.co.kr, 3–4 Dec 2023, in search results).
  - Without effective policy, the probability that trend growth is **negative in the 2050s is 68%**, and the probability that it is ≤0 is 50.4% in 2050.
  - A TFR 0.2 higher raises 2040s potential growth by about 0.1 pp.
- **BOK Issue Note "우리 경제의 잠재성장률과 향후 전망", 19 Dec 2024, author 이은경 (Model Forecasting Team).** https://view.asiae.co.kr/article/2024121910311425555.
  - Potential growth was about 5% in the early 2000s, mid-to-high 3% in the 2010s, mid-2% in 2016–20 and about **2% in 2024–26**.
  - Baseline projection: **1.8% in 2025–29**, low-to-mid 1% in the 2030s, **0.7% in 2040–44 and 0.6% in 2045–49**.
  - Contributions, 2001–05 versus 2024–26: TFP 2.1 → 0.7, labor 0.7 → 0.2, capital 2.2 → 1.1 pp.
  - Structural reform could add about 0.7 pp via TFP.
- **BOK report "초고령화에 따른 통화정책 여건 변화와 시사점", 4 Jun 2025.** https://www.hankyung.com/article/2025060455841.
  - Aging plus slower productivity could push growth **below 1% in the 2040s**.
  - The real rate declines with aging, rebounds around 2060 as saving falls, and converges to about **0.1%** in the long run.
  - A 1 pp rise in the old-age dependency ratio lowers banks' BIS ratio by **0.64 pp** (7,148 OECD banks, 1997–2023).
- Aging also appears in the Kang and Do (2024, JAE) result above: aging and the US r* are the main drivers of Korea's r* decline.

---

## 10. Climate in macro

### Citations
1. **Golosov, Mikhail, John Hassler, Per Krusell, and Aleh Tsyvinski. 2014. "Optimal Taxes on Fossil Fuel in General Equilibrium." *Econometrica* 82(1): 41–88. DOI 10.3982/ECTA10217.** VERIFIED: Crossref and the Econometric Society page.
2. **Nordhaus, William D. 2017. "Revisiting the Social Cost of Carbon." *PNAS* 114(7): 1518–1523. DOI 10.1073/pnas.1609244114.** VERIFIED: Crossref.
3. **Bilal, Adrien, and Diego R. Känzig. 2026. "The Macroeconomic Impact of Climate Change: Global Versus Local Temperature." *Quarterly Journal of Economics* 141(2): 889–944. DOI 10.1093/qje/qjag011.** VERIFIED: Crossref (issue dated 2026). NBER WP 32450 (May 2024; revised through Jan 2026), https://www.nber.org/papers/w32450. **It is now published in the QJE.**

### Core results
- **Golosov et al.:** the marginal externality damage of emissions, which equals the optimal carbon tax, is **proportional to current GDP**. The factor depends only on the discount rate, the damage elasticity and carbon depreciation; future output, technology and population drop out. The optimal tax is "somewhat above the median" of literature estimates. Coal, not oil, is the main threat. VERIFIED: abstract. The $/ton figures were not extracted.
- **Nordhaus (DICE-2016R):** SCC ≈ **$31 per ton CO₂ (2010 US$) for 2015**. VERIFIED: Crossref abstract.
- **Bilal–Känzig:** 1°C of *global* warming lowers world GDP by **more than 20%** in the long run, about 10× earlier estimates based on local temperature. Business-as-usual warming means a welfare loss above 30%, and **SCC > $1,200/ton**. Unilateral decarbonization pays for large countries such as the US. VERIFIED: NBER abstract.

### Korea
- **BOK top-down climate stress test, presented 17–18 Mar 2025** at the BOK–FSS joint climate-finance conference, with the Korea Meteorological Administration. VERIFIED (press): https://www.newsis.com/view/NISX20250317_0003102117.
  - Sample: 14 financial firms, 7 banks and 7 insurers.
  - Four scenarios: 1.5°C (net zero by 2050), 2°C (−80% by 2050), delayed (no action until 2030), and no action.
  - Cumulative losses to 2100: **₩26.9tn (1.5°C), ₩27.3tn (2°C), ₩39.9tn (delayed), ₩45.7tn (no action)**. The four-way split comes from search-result summaries; Newsis gives "about ₩27tn" for the first two together, about ₩40tn and ₩45.7tn.
  - Bank BIS ratios could fall by 5.3–7.6 pp under no action (search summary). Bank losses are more than 95% credit losses.
  - The newsis article does not mention NGFS.
- A 2026 joint KMA–FSS–BOK stress test was reported (heraldk, Mar 2026). Not opened.
- **UNVERIFIED:** that the BOK joined the NGFS in Nov 2019.

---

## 11. The zero lower bound

### Citations
1. **Krugman, Paul R. 1998. "It's Baaack: Japan's Slump and the Return of the Liquidity Trap." *Brookings Papers on Economic Activity* 1998(2) [vol. 29(2)]: 137–206.** VERIFIED: Crossref (start page 137, JSTOR DOI 10.2307/2534694) and IDEAS (137–206, including discussion).
2. **Eggertsson, Gauti B., and Michael Woodford. 2003. "The Zero Bound on Interest Rates and Optimal Monetary Policy." *Brookings Papers on Economic Activity* 2003(1) [vol. 34(1)]: 139–233 (Crossref) / 139–235 (IDEAS). DOI 10.1353/eca.2003.0010.** VERIFIED.
3. **Christiano, Lawrence, Martin Eichenbaum, and Sergio Rebelo. 2011. "When Is the Government Spending Multiplier Large?" *Journal of Political Economy* 119(1): 78–121. DOI 10.1086/659312.** VERIFIED.

### Core results
- **Eggertsson–Woodford:** the ZLB can seriously limit a central bank fighting deflation. Open-market operations, even unconventional ones, are **ineffective if future policy is expected to be purely forward-looking**. A credible commitment to **history-dependent policy**, a time-varying price-level target, largely offsets the ZLB. Other actions matter only through expectations. VERIFIED: abstract.
- **CER (2011):** the spending multiplier is "much larger than one" when the ZLB binds, and larger the more of the spending occurs while rates are at zero. VERIFIED: abstract. A specific number was not extracted.
- **Krugman (1998):** a liquidity trap is a credibility problem. The central bank must "credibly promise to be irresponsible" and raise expected inflation; he proposed a Japanese inflation target. **UNVERIFIED in this session** (no abstract on IDEAS); it is the paper's well-known thesis, but check the wording against the paper.

### Korea
- The BOK base rate never hit zero; its low was 0.50%, May 2020 to Aug 2021. **UNVERIFIED**: the BOK base-rate page could not be parsed this session.

---

## 12. Central-bank frameworks and communication

### Fed
- **2020 revision, 27 Aug 2020.** VERIFIED: https://www.federalreserve.gov/newsevents/pressreleases/monetary20200827a.htm.
  - Maximum employment became a "broad-based and inclusive goal". Policy is informed by "assessments of the **shortfalls** of employment from its maximum level" (previously "deviations").
  - The Fed "seeks to achieve inflation that **averages 2 percent over time**." After persistently low inflation, policy "will likely aim to achieve inflation **moderately above 2 percent for some time**." This is flexible average inflation targeting (FAIT).
- **2025 revision, approved unanimously 22 Aug 2025.** VERIFIED: https://www.federalreserve.gov/newsevents/pressreleases/monetary20250822a.htm and the current statement text, https://www.federalreserve.gov/monetarypolicy/files/FOMC_LongerRunGoals.pdf, which is dated "Adopted effective January 24, 2012; as reaffirmed effective January 27, 2026". The 2% goal "was not a focus of the review." Changes, from comparing the two texts:
  1. The **averaging/make-up language** ("averages 2 percent over time", "moderately above 2 percent for some time") is gone. This returns to flexible inflation targeting.
  2. **"Shortfalls" is gone.** The new text says "employment may at times run above real-time assessments of maximum employment without necessarily creating risks to price stability." When the goals conflict, a "balanced approach" applies.
  3. The ELB is no longer the organizing premise. The strategy is "designed to promote maximum employment and stable prices across a broad range of economic conditions." The Fed will use its full range of tools "particularly if the federal funds rate is constrained by its effective lower bound."
  4. New: the Committee "is prepared to act forcefully to ensure that longer-term inflation expectations remain well anchored."
  5. A thorough public review "roughly every 5 years".

### ECB
- **2021 strategy, 8 Jul 2021.** VERIFIED: https://www.ecb.europa.eu/press/pr/date/2021/html/ecb.pr210708~dc78cc4b0d.en.html.
  - 2% over the medium term, **symmetric**: negative and positive deviations are equally undesirable.
  - Near the ELB, especially forceful or persistent action is needed, which may imply a temporary period of moderately above-target inflation.
  - Owner-occupied housing costs will be added to the HICP over time.
  - A climate action plan.
- **2025 strategy assessment, 30 Jun 2025.** VERIFIED: https://www.ecb.europa.eu/press/pr/date/2025/html/ecb.pr250630~aabf988af8.en.html.
  - The symmetric 2% medium-term target is reconfirmed.
  - Symmetry requires an **"appropriately forceful or persistent"** response to large, sustained deviations **in either direction**. In 2021 that language was framed around the ELB; in 2025 it covers both directions.
  - All tools are retained, subject to proportionality.
  - Decisions weigh risks and uncertainty, using **scenarios and sensitivity analyses**.
  - It cites geopolitical/economic fragmentation, AI and demographics as sources of uncertainty.
  - The first meeting under the updated strategy was 23–24 Jul 2025. The **next assessment is expected in 2030**.

### Bank of England: Bernanke review
- **Bernanke, Ben S. 2024. *Forecasting for Monetary Policy Making and Communication at the Bank of England: A Review.* Bank of England, 12 April 2024.** VERIFIED: https://www.bankofengland.co.uk/independent-evaluation-office/forecasting-for-monetary-policy-making-and-communication-at-the-bank-of-england-a-review.
  - 12 recommendations in three themes: infrastructure, process and communication.
  - Modernize data and software; replace or substantially revamp the COMPASS model.
  - Highlight forecast errors.
  - **Augment the central forecast with alternative scenarios and publish selected ones.**
  - **De-emphasize the market-curve-conditioned central forecast.** Publishing the MPC's own rate path is left to later deliberation.
  - Shorten the Monetary Policy Summary.
  - **Eliminate the fan charts**: they "have weak conceptual foundations" and "outlived their usefulness". Add an uncertainty section including the Bank's forecast-error record.
  - The Bank accepted all 12.

### BOK
- **Current target.** VERIFIED: BOK English page, https://www.bok.or.kr/eng/main/contents.do?menuNo=400015.
  - "The inflation target for 2019 onwards has been set at **2 percent**" CPI y/y, aimed for **over the medium term**, with symmetric consideration of persistent over- or undershooting.
  - Set in consultation with the government under BOK Act Art. 6(1).
  - Monetary Policy Report twice a year; an inflation assessment twice a year with press conferences.
  - The framework is reviewed with the government **every two years**.
- **History of targets.** VERIFIED from the chart on the same BOK page, downloaded as an image:

  | Period | Index | Target |
  |---|---|---|
  | 2000 | core | 2.5% ±1 |
  | 2001–03 | core | 3% ±1 |
  | 2004–06 | core | 2.5–3.5% |
  | 2007–09 | CPI | 3% ±0.5 |
  | 2010–12 | CPI | 3% ±1 |
  | 2013–15 | CPI | 2.5–3.5% |
  | **2016 onward** | CPI | **2% point target** |

  The chart also shows the CPI peak of about 6.3% in mid-2022.
  - **UNVERIFIED** (not on the chart): inflation targeting adopted in **1998** under the Dec 1997 BOK Act amendment, and the 1998 target of 9 ±1%.
- **Communication changes 2022–2026:**
  - **Oct 2022**: the BOK began publishing the **Monetary Policy Board members' 3-month conditional rate outlook**, the six members other than the Governor. VERIFIED (press): heraldk, 25 Feb 2026. Some sources say Nov 2022.
  - **26 Feb 2026**: guidance extended to **6 months**, in a **dot-plot format ("K-점도표")**. All 7 members, including the Governor, submit up to **3 anonymous dots** each (21 dots). It is published quarterly with the outlook (Feb, May, Aug, Nov). It stops at 6 months because Korea is a small open economy. A pilot ran from Jul 2025. VERIFIED (press): https://www.heraldk.com/article/2026022517431625116 and https://news.tf.co.kr/read/economy/2296733.htm.
  - First dot plot: **16 dots at 2.50%, 4 at 2.25%, 1 at 2.75%**, with the rate held at 2.50%.
  - Governor change: Shin Hyun Song took office 21 Apr 2026. Hikes followed in Jul and Aug 2026, to 3.00%. VERIFIED (press).

---

## 13. Investment, financial frictions and crises

### Citations (VERIFIED: Crossref, Econometrica page, IDEAS, Princeton UP)
1. **Bernanke, Ben S., Mark Gertler, and Simon Gilchrist. 1999. "The Financial Accelerator in a Quantitative Business Cycle Framework." In *Handbook of Macroeconomics*, vol. 1C, ed. J. B. Taylor and M. Woodford, ch. 21, 1341–1393. Elsevier. DOI 10.1016/S1574-0048(99)10034-X.** Crossref gives the chapter and pages. Volume 1C and the editors are standard but **not shown in Crossref**.
2. **Gertler, Mark, and Nobuhiro Kiyotaki. 2010. "Financial Intermediation and Credit Policy in Business Cycle Analysis." In *Handbook of Monetary Economics*, vol. 3, ed. B. M. Friedman and M. Woodford, 547–599. Elsevier. DOI 10.1016/B978-0-444-53238-1.00011-9.** Crossref gives the pages. Volume 3 and the editors are **not shown in Crossref**.
3. **Mian, Atif, and Amir Sufi. 2014. "What Explains the 2007–2009 Drop in Employment?" *Econometrica* 82(6): 2197–2223. DOI 10.3982/ECTA10451.** Working paper: NBER WP 17830 (2012), "What Explains High Unemployment? The Aggregate Demand Channel."
4. **Reinhart, Carmen M., and Kenneth S. Rogoff. 2009. *This Time Is Different: Eight Centuries of Financial Folly*. Princeton University Press.** 66 countries, five continents, eight centuries. Paperback 2011, ISBN 9780691152646, 512 pp. The 2009 hardcover ISBN was not checked.
5. **Jordà, Òscar, Moritz Schularick, and Alan M. Taylor. 2013. "When Credit Bites Back." *Journal of Money, Credit and Banking* 45(s2): 3–28. DOI 10.1111/jmcb.12069.**

### Core results
- **Mian–Sufi** (NBER WP abstract; VERIFIED): household balance-sheet (housing net-worth) shocks drove the drop in demand.
  - Nontradable job losses were larger in high-leverage counties; tradable losses were uniform.
  - The demand channel explains **almost 4 million jobs lost in 2007–09, ≈65%** of the job losses in their data.
  - Uncertainty and construction-driven structural explanations are rejected.
- **JST** (abstract; VERIFIED): 14 advanced economies, 1870–2008, local projections. Financial-crisis recessions are costlier, and **more credit-intensive expansions are followed by deeper recessions and slower recoveries**, whether or not a crisis occurs.
- **BGG and Gertler–Kiyotaki:** the external finance premium falls with borrower net worth (the financial accelerator). In Gertler–Kiyotaki, bank balance-sheet constraints, and the credit policies that relax them, matter. These are the standard summaries; the abstracts were **not fetched (UNVERIFIED wording)**.

### Korea
- Korea appears in the Reinhart–Rogoff 66-country sample, with the 1997 crisis. **UNVERIFIED**: country list not checked.
- Korea is not among JST's 14 economies. **UNVERIFIED**: country list not checked.

---

## Secondary: citations already used in the design (all VERIFIED via Crossref unless noted)

| Citation | Status |
|---|---|
| Henderson, J. Vernon, Adam Storeygard, and David N. Weil. 2012. "Measuring Economic Growth from Outer Space." *AER* 102(2): 994–1028. DOI 10.1257/aer.102.2.994 | VERIFIED |
| Karabarbounis, Loukas, and Brent Neiman. 2014. "The Global Decline of the Labor Share." *QJE* 129(1): 61–103. DOI 10.1093/qje/qjt032 | VERIFIED |
| Miguel, Edward, and Gérard Roland. 2011. "The Long-Run Impact of Bombing Vietnam." *JDE* 96(1): 1–15. **DOI 10.1016/j.jdeveco.2010.07.004** | VERIFIED; note the DOI ends .004, not .001 |
| Davis, Donald R., and David E. Weinstein. 2002. "Bones, Bombs, and Break Points: The Geography of Economic Activity." *AER* 92(5): 1269–1289. DOI 10.1257/000282802762024502 | VERIFIED |
| Moser, Petra, and Alessandra Voena. 2012. "Compulsory Licensing: Evidence from the Trading with the Enemy Act." *AER* 102(1): 396–427. DOI 10.1257/aer.102.1.396 | VERIFIED |
| Parker, Jonathan A., Nicholas S. Souleles, David S. Johnson, and Robert McClelland. 2013. "Consumer Spending and the Economic Stimulus Payments of 2008." *AER* 103(6): 2530–2553. DOI 10.1257/aer.103.6.2530 | VERIFIED |
| Card, David, Raj Chetty, and Andrea Weber. 2007. "Cash-on-Hand and Competing Models of Intertemporal Behavior: New Evidence from the Labor Market." *QJE* 122(4): 1511–1560. DOI 10.1162/qjec.2007.122.4.1511 | VERIFIED |
| Coibion, Olivier, Yuriy Gorodnichenko, and Michael Weber. 2022. "Monetary Policy Communications and Their Effects on Household Inflation Expectations." *JPE* 130(6): 1537–1584. DOI 10.1086/718982 | VERIFIED |
| Agarwal, Sumit, Chunlin Liu, and Nicholas S. Souleles. 2007. "The Reaction of Consumer Spending and Debt to Tax Rebates—Evidence from Consumer Credit Data." *JPE* 115(6): 986–1019. DOI 10.1086/528721 | VERIFIED via IDEAS (https://ideas.repec.org/a/ucp/jpolec/v115y2007i6p986-1019.html); DOI not cross-checked in Crossref |
| Fagereng, Andreas, Martin B. Holm, and Gisle J. Natvik. 2021. "MPC Heterogeneity and Household Balance Sheets." *AEJ: Macro* 13(4): 1–54. DOI 10.1257/mac.20190211 | VERIFIED |
| Acemoglu, Daron, Vasco M. Carvalho, Asuman Ozdaglar, and Alireza Tahbaz-Salehi. 2012. "The Network Origins of Aggregate Fluctuations." *Econometrica* 80(5): 1977–2016. DOI 10.3982/ECTA9623 | VERIFIED; Crossref shows no authors, so the author list is from memory |
| Gabaix, Xavier. 2011. "The Granular Origins of Aggregate Fluctuations." *Econometrica* 79(3): 733–772. DOI 10.3982/ECTA8769 | VERIFIED; Crossref shows no authors |
| McLeay, Michael, Amar Radia, and Ryland Thomas. 2014. "Money Creation in the Modern Economy." *Bank of England Quarterly Bulletin* 2014 Q1: 14–27 | VERIFIED from the PDF (14 pages starting at p. 14). "Vol. 54(1)" is **UNVERIFIED** |
| Romer, Christina D., and David H. Romer. 2004. "A New Measure of Monetary Shocks: Derivation and Implications." *AER* 94(4): 1055–1084. DOI 10.1257/0002828042002651 | VERIFIED |
| Blanchard, Olivier. 2019. "Public Debt and Low Interest Rates." *AER* 109(4): 1197–1229. DOI 10.1257/aer.109.4.1197 | VERIFIED |

---

## Still unverified or open
1. Hutchins Center WP number for Bernanke and Blanchard (2023). The filename suggests WP 86.
2. Rey (2013) page range in the Jackson Hole proceedings: 285–333 is the common citation; RePEc shows a placeholder.
3. Krishnamurthy and Vissing-Jorgensen article-only page range (215–265) versus RePEc's 215–287.
4. Any journal version of Auclert and Rognlie, "Inequality and Aggregate Demand". None was found.
5. Korea gaps, which need BOK originals:
   - any BOK decomposition of 2022 inflation into supply and demand;
   - BOK HANK work;
   - Korean fiscal-multiplier estimates;
   - Korea's mortgage floating-rate share;
   - the exact original of the 2024 BOK r* note (number, title and English title);
   - the base-rate history (2020 lows);
   - the 1998 adoption and 1998–99 targets;
   - BOK membership of the NGFS;
   - the BOK climate stress-test original.
6. The Krugman (1998) "credibly promise to be irresponsible" wording should be checked against the paper.
7. Numerical results not extracted: Golosov et al. $/ton; CER ZLB multiplier value; the share of variance explained by the Miranda-Agrippino–Rey global factor.
