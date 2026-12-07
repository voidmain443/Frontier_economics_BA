# C. 계산경제학 (Computational Economics): curricula, citations, gap analysis

Research notes, compiled 2026-11-19.

**Status labels.** **VERIFIED** means I fetched the URL given and the item matched. **UNVERIFIED** means it comes from memory or a search snippet only, and still needs a check.

**Search limits.** The shared web-search budget ran out partway through, after about 15 searches of my own. After that I only fetched known pages directly: Crossref and DataCite DOI records, arXiv, NBER, IDEAS, GitHub through `gh`, and course pages. These hosts could not be reached: catalog.mit.edu and bulletins.nyu.edu (connection refused); MIT Press, OUP product pages, ScienceDirect, SSRN and HDSR (403); Stanford ExploreCourses (needs login). The items affected by these failures are marked UNVERIFIED.

---

## 1. Curricula: ordered topic lists

### 1.1 QuantEcon lecture series (all VERIFIED 2026-11-19 at the URLs given)

Series index (https://quantecon.org/lectures/): Python Programming; A First Course in Quantitative Economics with Python; Intermediate; Advanced; JAX; Continuous Time Markov Chains; Julia; Introduction to Economic Modeling and Data Science.

**A. A First Course in Quantitative Economics with Python** (https://intro.quantecon.org/intro.html). This is the series closest to an undergraduate economics-major level.
1. Introduction
2. Economic Data: Long-Run Growth; Business Cycles; Price Level Histories; Income and Wealth Inequality
3. Probability and Distributions: Probability Distributions; Observed Distributions; Fitting Distributions to Data; Bivariate Distributions; LLN and CLT; **Heavy-Tailed Distributions**
4. Estimation: Simple Linear Regression; Maximum Likelihood Estimation; Estimating Wealth Tax Revenue; Introduction to Bayesian Methods
5. Foundations: Supply and Demand; Linear Equations and Matrix Algebra; Geometric Series
6. Linear Dynamics, Finite Horizons: Present Values; Equalizing Difference; Consumption Smoothing; Tax Smoothing
7. Linear Dynamics, Infinite Horizons: Complex Numbers; Eigenvalues and Eigenvectors; Computing Square Roots
8. Nonlinear Dynamics: Dynamics in One Dimension; Solow–Swan; Cobweb; **OLG**; Fishery Management; **Racial Segregation (Schelling)**
9. Money, Inflation and Fiscal Policy: 7 lectures (monetarist price levels, unpleasant arithmetic, Laffer curves, French Revolution)
10. Stochastic Dynamics: AR(1); **Markov Chains** (basic concepts; irreducibility and ergodicity); Univariate Time Series with Matrix Algebra; **Monte Carlo and Option Pricing**; Commodity Prices
11. Optimization: **Linear Programming**; **Shortest Paths**
12. Modeling in Higher Dimensions: **Perron–Frobenius Theorem**; **Input–Output Models**; Lake Model; **Networks**; Measuring Mobility
13. Markets and Competitive Equilibrium: Supply and Demand with Many Goods; Market Equilibrium with Heterogeneity

**B. Intermediate Quantitative Economics with Python** (https://python.quantecon.org/intro.html). There are 157 entries, grouped below by part.
- Tools and Techniques: Modeling COVID-19; Linear Algebra; QR; Circulant Matrices; SVD; VARs and DMDs; **Using Newton's Method to Solve Economic Models**
- Elementary Statistics: probability with matrices; distributions; LLN/CLT; … **Introduction to Artificial Neural Networks**; randomized response
- Bayes Law (3 lectures); Statistics and Information (21 lectures: likelihood ratio processes, Friedman–Wald, Blackwell, …)
- Linear Programming: **Optimal Transport**; Von Neumann Growth Model; Pareto Distributions and Aggregate Production Functions
- Introduction to Dynamics: **Finite Markov Chains**; Inventory Dynamics; Linear State Space; Samuelson multiplier–accelerator; **Kesten Processes and Firm Dynamics**; **Wealth Distribution Dynamics**; **Kalman filter** (3 lectures); VARs; …
- Search: **Job Search I–IX** (McCall; separation; Markov wages; **fitted VFI**; risk-sensitive; persistent/transitory shocks; career choice; on-the-job search; learning)
- **Reinforcement Learning**: Inventory Management via Q-Learning; Risk-Sensitive Inventory via Q-Learning; Job Search X: Search with Q-Learning
- Introduction to Optimal Savings: Cake Eating I–II (numerical); Stochastic Returns; **Time Iteration**; **Endogenous Grid Method**; EGM with JAX
- Household Problems: Income Fluctuation Problem I (discretization and VFI), II (**optimistic policy iteration**), III (EGM), IV (transient shocks), V (stochastic returns)
- LQ Control (13 lectures: LQ foundations, permanent income, robustness, Bewley LQ, …)
- Bounded Rationality in Macroeconomics: adaptive agents in OLG; learning and equilibrium computation; **networks, genetic algorithms, classifier systems**; **money among artificially intelligent agents**; …
- Phillips Curve Tradeoffs (13 lectures: self-confirming equilibria, escape dynamics, …)
- Optimal Growth: Cass–Koopmans (planner, competitive equilibrium, distorting taxes, two-country)
- Multiple Agent Models: Lake models; Rational Expectations Equilibrium; Investment under Uncertainty; Equilibrium Search; Tobin's q; **Stability in Linear RE Models**; **Markov Perfect Equilibrium**; Uncertainty Traps; **The Aiyagari Model**; **Aiyagari with EGM**; **Transitions in an OLG Model**; Heterogeneous-agent OLG; Social Security (2 lectures); LQ Mean Field Games (2 lectures)
- Asset Pricing and Finance (12 lectures: finite-state pricing, GMM Euler equations, Arrow securities, bubbles, learning, affine models, recovery)
- Data and Empirics: Pandas panel; Linear Regression; **MLE**; unemployment models; quantity theory
- Auctions (2 lectures)

**C. Advanced Quantitative Economics with Python** (https://python-advanced.quantecon.org/intro.html)
- Tools and Techniques: Orthogonal Projections; Continuous State Markov Chains; **MCMC**; Reverse Engineering à la Muth; **Discrete State Dynamic Programming**
- LQ Control (8 lectures); Multiple Agent Models: **Default Risk and Income Fluctuations**; Globalization and Cycles; Coase's Theory of the Firm; Composite Sorting
- Dynamic Linear Economies (15 lectures); Risk, Model Uncertainty and Robustness (5); Time Series Models (8); Asset Pricing and Finance (11)
- Dynamic Programming Squared: Optimal Unemployment Insurance; Stackelberg Plans; **Machine Learning a Ramsey Plan**; Time Inconsistency; … International Lending; … **Gradual Liberalization in a Global Production Network** (18 lectures)

**D. Quantitative Economics with JAX** (https://jax.quantecon.org/intro.html)
1. Introduction: About; **An Introduction to JAX**; **Adventures with Autodiff**; **Newton's Method via JAX**
2. Simulation: Inventory Dynamics; **Kesten Processes and Firm Dynamics**; **Wealth Distribution Dynamics**
3. Asset Pricing: Lucas model; An Asset Pricing Problem
4. Dynamic Programming: Job Search; Optimal Savings I (VFI); Optimal Savings II (alternative algorithms); **Shortest Paths**; Optimal Investment; Inventory Management; **Endogenous Grid Method**
5. Macroeconomic Models: Default Risk; **Aiyagari**; **Hopenhayn Entry–Exit**; Bianchi Overborrowing
6. Data and Empirics: MLE; NN Regression with Keras and JAX; **Neural Network Regression with JAX**; **Policy Gradient-Based Optimal Savings** (reinforcement learning)
7. Racial Segregation: **Schelling's model** (plain Python, NumPy, JAX, parallelized, persistent shocks; 5 lectures)

**E. Sargent and Stachurski, *Dynamic Programming*.** Vol. I: *Finite States*, Cambridge University Press, 2025, DOI 10.1017/9781009540780. VERIFIED on Crossref (monograph, 2025-07-31) and at https://dp.quantecon.org/ and https://quantecon.github.io/book-dp1/.
- Vol. I chapters: 1 Introduction; 2 Operators and Fixed Points; 3 Markov Dynamics; 4 Optimal Stopping; 5 Markov Decision Processes; 6 Stochastic Discounting; 7 (Nonlinear) Valuation; 8 Recursive Decision Processes; 9 Abstract Dynamic Programming; 10 Continuous Time. Appendices: Suprema and Infima; Remaining Proofs.
- Vol. II: *General States*, forthcoming from CUP in 2027. Chapters: 1 Prelude: Examples; 2 Abstract Decision Processes; 3 ADPs on Pospace; 4 ADPs on Banach Space; 5 ADP Transformations; 6 Linear Decision Processes; 7 Recursive Decision Processes; 8 Additional Applications; 9 Approximation and Learning. PDFs: github.com/QuantEcon/book-dp-public.

### 1.2 Graduate and advanced courses

**Jesús Fernández-Villaverde (Penn), "Computational Methods for Economists".** VERIFIED at https://www.sas.upenn.edu/~jesusfv/teaching.html (fetched with curl). The page describes "my one-year (two semesters) course on computational methods for economists". It gives **no course number**. The GitHub repo `jesusfv/Computational-Methods-for-Economists` returns 404. Repo `jesusfv/Econ714_Fall_2013` exists but its README says "Examples for Econ 712, Fall 2013". **The course number (714 or otherwise) is UNVERIFIED.** Lecture order:
1. HPC in Economics
2. Software Engineering
3. OS and Basic Utilities
4. Concepts on Programming Languages
5. Scientific Computing Languages
6. Coding Tools
7. Programming Paradigms
8. Elements of Programming Style
9. Data Handling
10. Web Scraping
11. Parallelization
12. FPGAs
13. **Numerical Differentiation and Integration**
14. **Optimization**
15. **Dynamic Programming**
16. **Computational Complexity**
17. **Nonlinear Methods**
18. **Projection Methods**
19–23. **Perturbation I–V** (basic results; general case; change of variables; perturbing the value function; **pruning**)
24. Appendix on Linearization
25–28. **Heterogeneous Agent Models I–IV**

Extra material on the same page: chapters on Unix, Git, Make, notebooks and Julia; a parallelization guide; Dynare `.mod` files and Chebyshev code. Sister courses on the same page (VERIFIED):
- *Machine Learning for Economists* (Oxford, July 2023), 13 lectures, including: Deep Learning for Solving Economic Models; Symmetry in DP; Transversality and Stationarity with DL; **Reinforcement Learning**; Text Analysis; **Large Language Models**.
- *Deep Learning for Economists* (JHU), 3 lectures.
- *Solving and Estimating Dynamic Equilibrium Models* (with Rubio-Ramírez): Bayesian econometrics, MC, MCMC, Metropolis–Hastings, filtering, nonlinear filtering.
- *Continuous-Time Methods in Macroeconomics*: DP in continuous time; **DL and RL**; HA models; optimal policy with HA.

**Penn ECON 8210 "Quantitative Macroeconomic Theory" (syllabus title "Computational Economics"), Spring 2023, Simon Scheidegger.** VERIFIED from the syllabus PDF at https://economics.sas.upenn.edu/sites/default/files/penncourse/Econ%208210-001%20-%20Quantitative%20Macroeconomic%20Theory.pdf.
- Wk 1: intro, Python, GitHub
- Wk 2: DP, **VFI, time iteration**, numerical approximation, (automatic) differentiation, interpolation, constrained optimization
- Wk 3: **curse of dimensionality, sparse and adaptive sparse grids, HDMR**, IRBC
- Wk 4: ML intro (supervised, unsupervised, RL), SGD, MLP, backpropagation, TensorFlow
- Wk 5: **DL for dynamic models I: Deep Equilibrium Nets, deep structural estimation, exploiting symmetry, Krusell–Smith with DL**
- Wk 6: **PDEs and continuous time with DL**; RNN, LSTM, autoencoders
- Wk 7: integrated assessment (climate) models, uncertainty quantification
- Wk 8–9: **Gaussian processes**, active subspaces, Bayesian active learning, DP with GPs
- Wk 10: C++
- Wk 11: OpenMP
- Wk 12: MPI
- Wk 13: Numba, threading, mpi4py, **JAX**
- Wk 14: projects (replication encouraged)

**Simon Scheidegger, *Deep Learning for Solving and Estimating Dynamic Models in Economics and Finance*** (lecture script, arXiv:2605.14493, 14 May 2026, econ.GN). VERIFIED at https://arxiv.org/abs/2605.14493 and https://sischei.github.io/Deep_Learning_for_Solving_And_Estimating_Dynamic_Economic_Models/. Chapters:
1. Intro to ML/DL
2. **Deep Equilibrium Nets**
3. IRBC
4. Neural architecture search and loss normalization
5. **OLG with DEQNs**
6. **Heterogeneous agents and Young's method**
7. **Physics-informed neural networks**
8. **HA models in continuous time**
9. **Gaussian processes**
10. Deep surrogates and structural estimation
11. Climate economics and deep UQ
12. Synthesis

Appendices: matrix calculus and autodiff; Itô calculus; **fixed points, contraction mappings and the Bellman operator**; **reproducibility information**; solutions; notebooks.

**Other Scheidegger course materials from 2026, on GitHub (`gh api`, VERIFIED):**
- Summer School "AI for Economics and Finance", Torino, 24–26 Aug 2026 (`sischei/summer-school-AI-for-economics-and-finance-2026`). Day 1: DL and DEQN; **DeepHAM and structural RL** (with Yucheng Yang). Day 2: PINNs and continuous time; GP DP; RNN to Transformer. Day 3: LLMs, LoRA, RLHF/DPO, RAG, **agentic LLMs**.
- "Deep Learning for Solving Dynamic Models", Padova, 23–24 Sep 2026 (`sischei/deep_learning_padova_0926`). Every method is built on a benchmark with a known answer (Brock–Mirman, cake-eating, Black–Scholes), and every notebook "measures its result against a reference". This is the same verification idea as the design's chapter 13.
- "Agentic Programming for Economic Research", CES/LMU Munich, 17 Nov 2026 (`sischei/agentic_programming_munich_1126`). A lecture on using AI coding agents to build a neural growth-model solver step by step, with every step graded against a known closed-form answer. It includes a "silent failure: lower loss, wrong policy" demo.

**ZICE (Zurich Initiative for Computational Economics).** UNVERIFIED: search snippets only, from zccfe.uzh.ch/en/pastevents/zice13…zice17. The pages were not fetched. Per the snippets: Judd lectured on intro, approximation and quadrature, DP, projection and structural estimation; Scheidegger on parallel programming and sparse grids; Munson and Wild on optimization and complementarity; Schmedders on nonlinear equations.

**Stanford.** The computational course is **ECON 288 "Computational Economics"**, not 289. VERIFIED from the Autumn 2002–03 syllabus at https://web.stanford.edu/~judd/econ288/Econ288Aut02.pdf (Kenneth L. Judd, Hoover). The outline maps onto Judd (1998):
1. I: numerical analysis, error analysis (ch. 1–2)
2. II: linear equations, LU/QR/Cholesky, **condition numbers**, Gauss–Jacobi and Gauss–Seidel (ch. 3)
3. III: optimization (ch. 4)
4. IV: **nonlinear equations: bisection, Newton, Broyden, Powell hybrid, continuation and homotopy; GE and Nash applications** (ch. 5)
5. V: approximation: orthogonal polynomials, splines (ch. 6)
6. VI: quadrature and Monte Carlo (ch. 7–9)
7. VII: ODEs and functional equations (ch. 10–11)
8. VIII: numerical DP (ch. 12)
9. IX: **perturbation, linearization, bifurcation** (ch. 13–15)
10. X: perfect-foresight models, Fair–Taylor, parametric path (ch. 16)
11. XI: rational-expectations models (ch. 17)

A 2015/16 Stanford teaching matrix, seen only as a search snippet and not fetched (UNVERIFIED), lists "288 Computational Economics, Maliar" and "**289 Advanced Topics in Game Theory & Information Economics**, Kojima". So **ECON 289 does not appear to be a computational course** (UNVERIFIED). No current ECON 288 offering was found.

**MIT.**
- **14.15 is "Networks"**, not computational economics. VERIFIED: OCW Spring 2022, instructor Alexander Wolitzky, https://ocw.mit.edu/courses/14-15-networks-spring-2022/pages/calendar/. Schedule: measuring networks; **eigenvector centrality**; **production networks**; DeGroot learning; **random graphs** (3 lectures); **diffusion** (incl. Covid); cascades; game theory; congestion; network effects; pricing; bargaining and intermediation; trust; auctions; information aggregation; Bayesian learning; misinformation. The Spring 2018 offering was 14.15J (search snippet: "some computational assignments (Python/MATLAB)").
- **14.384 is "Time Series Analysis"** (graduate econometrics). VERIFIED by search result (OCW Fall 2013).
- I could not reach catalog.mit.edu, so I can't confirm the absence of a computational economics subject. None turned up in search. Treat "MIT has no dedicated computational-economics course" as **likely but UNVERIFIED**.

**NYU.** UNVERIFIED. Search snippets mention ECON-GA 3002 (a PhD computational economics course, spring 2016, "preliminary" syllabus) and Stern MS in Quantitative Economics "Computational Dynamics (ECON-GA 4091)". bulletins.nyu.edu refused the connection, and the Stern page returned 403. No current NYU PhD "quantitative/computational macro" course could be confirmed.

**Chicago.** No Economics-department ECON 3xxxx computational course was found (UNVERIFIED absence). Two VERIFIED alternatives:
- **OSM Lab Boot Camp 2018**, Becker Friedman Institute, 18 Jun – 3 Aug, director Richard W. Evans (README at https://github.com/OpenSourceEcon/BootCamp2018). It grew out of the BYU Macroeconomics and Computational Laboratory (2012–16; search snippet). Computation track in order: Python and standard library; OOP; visualization; pandas; **QR, SVD**; Drazin inverse, **PageRank**; **HPC** (4 sessions); **numerical differentiation and integration**; simplex, line search, Newton; Newton and **quasi-Newton**. Econ track: DP; stochastic processes; ergodicity; stationarity; **OLG**; DSGE; MLE/GMM/SMM; asset pricing; **heterogeneous agents**. Math track ends with **CGE modeling**.
- **Evans, *Computational Methods for Economists using Python*** (https://opensourceecon.github.io/CompMethods/). Chapters: Python intro; standard library; exceptions and I/O; OOP; NumPy; Pandas; Matplotlib; SciPy (root finding, minimizing, interpolation); docstrings; **unit testing**; **Git/GitHub**; empirical methods; logit; basic ML; neural nets and DL; structural estimation intro; **MLE; GMM; SMM**; writing a structural estimation paper.

**Korea.**
- **Seoul National University graduate course 212.761 계산경제학연구 (Studies in Computational Economics), 3-3-0.** VERIFIED from the SNU graduate catalogue PDF, https://en.snu.ac.kr/webdata/uploads/eng/file/2020/02/Economics_grad.pdf, p. 131. Description: computational approaches to economic models, numerical analysis and simulation, **with particular emphasis on Bayesian statistical techniques and MCMC**, applied to finance, macro, game theory, IO and econometrics. Texts: Judd (1998) and Miranda & Fackler (2002). No weekly syllabus is public. The same catalogue's 212.764 (empirical IO) mentions computational techniques for dynamic IO.
- I found no public course page for KAIST, Yonsei or Korea University. Search was limited, so this absence is UNVERIFIED.

### 1.3 Textbooks

**Judd, K. L. (1998), *Numerical Methods in Economics*, MIT Press.** Bibliographic details VERIFIED at https://ideas.repec.org/b/mtp/titles/0262100711.html. The five-part structure is VERIFIED there: I intro; II numerical analysis on Rⁿ; III dynamic problems (finite differences, projection, DP); IV perturbation and asymptotics; V dynamic equilibrium applications. Chapter numbers and topics are VERIFIED through the Econ 288 syllabus above. The exact chapter titles are from memory (UNVERIFIED):
1. Introduction
2. Elementary Concepts in Numerical Analysis
3. Linear Equations and Iterative Methods
4. Optimization
5. Nonlinear Equations
6. Approximation Methods
7. Numerical Integration and Differentiation
8. Monte Carlo and Simulation Methods
9. Quasi-Monte Carlo Methods
10. Finite-Difference Methods
11. Projection Methods for Functional Equations
12. Numerical Dynamic Programming
13. Regular Perturbations of Simple Systems
14. Regular Perturbations in Multidimensional Systems
15. Advanced Asymptotic Methods
16. Solution Methods for Perfect Foresight Models
17. Solving Rational Expectations Models

So the design's "Judd (1998) ch. 13–14" for perturbation is correct, and ch. 15 covers bifurcation and advanced asymptotics.

**Miranda, M. J. and P. L. Fackler (2002), *Applied Computational Economics and Finance*, MIT Press.** Book and the CompEcon MATLAB toolbox VERIFIED at https://pfackler.wordpress.ncsu.edu/compecon/. Toolbox coverage: rootfinding and optimization; polynomial and spline approximation; integration; ODE IVP and BVP; discrete- and continuous-time DP; derivative pricing. The 2002 chapter titles are from memory (UNVERIFIED):
1. Introduction
2. Computer Basics and Linear Equations
3. Nonlinear Equations (and Complementarity Problems)
4. Finite-Dimensional Optimization
5. Numerical Integration and Differentiation
6. Function Approximation
7. Discrete Time, Discrete State Dynamic Models
8. Discrete Time, Continuous State Dynamic Models: Theory and Examples
9. … : Methods
10. Continuous Time Models: Theory and Examples
11. … : Solution Methods

The Python port (Randall Romero, https://github.com/randall-romero/CompEcon, `_toc.yml`, VERIFIED) follows a newer manuscript order: linear equations (incl. Vandermonde ill-conditioning) → nonlinear equations, LCP/NCP, Newton vs. Broyden paths → optimization → quadrature and QMC → differentiation → approximation and collocation → discrete DP → continuous-state DP → ODEs → deterministic optimal control → stochastic control.

**Heer, B. and A. Maußner (2024), *Dynamic General Equilibrium Modeling: Computational Methods and Applications*, 3rd ed., Springer Texts in Business and Economics, DOI 10.1007/978-3-031-51681-8.** VERIFIED via Crossref book and chapter DOIs `_1`…`_16`. The subtitle is from memory.
1. Basic Models (3–77)
2. Perturbation Methods: Framework and Tools
3. Perturbation Methods: Solutions
4. Perturbation Methods: Model Evaluation and Applications
5. **Weighted Residuals (projection) Methods**
6. Simulation-Based Methods
7. Discrete State Space VFI
8. **Computation of Stationary Distributions**
9. **Dynamics of the Distribution Function**
10. OLG with Perfect Foresight
11. OLG with Uncertainty

Tools part: 12 Linear Algebra; 13 Function Approximation; 14 Differentiation and Integration; 15 Nonlinear Equations and Optimization; 16 Difference Equations and Stochastic Processes.

**Fehr, H. and F. Kindermann (2018), *Introduction to Computational Economics Using Fortran*, Oxford University Press.** VERIFIED via Crossref: book DOI 10.1093/oso/9780198804390.001.0001, dated 2018-03-08, and chapter DOIs .003.0004–.0016. The code repo https://github.com/fabiankindermann/ce-fortran has 11 chapter folders, prog01–prog11. Chapters in DOI order (the gaps at .0006 and .0012 are probably part headings, UNVERIFIED):
1. Fortran 90
2. **Numerical solution methods** (20 programs)
3. **The static general equilibrium model**
4. Topics in finance and risk management
5. The life-cycle model and intertemporal choice
6. **The overlapping generations model**
7. Extending the OLG model
8. **Introduction to dynamic programming**
9. Dynamic macro I: infinite horizon models
10. Life-cycle choices and risk
11. Dynamic macro II: the stochastic OLG model

**Stachurski, J., *Economic Dynamics: Theory and Computation*, 2nd ed.** (MIT Press 2022, publication details from Open Library ISBN 9780262544771). TOC VERIFIED from the author's preprint, https://johnstachurski.net/pdfs/sed2_latest.pdf.
- Part I: 1 Introduction; 2 Programming; 3 Analysis in Metric Space; 4 Introduction to Dynamics (deterministic systems; finite Markov chains; stability); 5 Further Topics for Finite MCs; 6 Infinite State Space (optimal savings; speculative price)
- Part II: 7 Integration; 8 Density Markov Chains; 9 Measure-Theoretic Probability; 10 Stochastic DP (theory; numerical methods); 11 Stochastic Dynamics; 12 More Stochastic DP

---

## 2. Citations

### 2.1 Heterogeneous agents

- **Auclert, A., B. Bardóczy, M. Rognlie and L. Straub (2021).** "Using the Sequence-Space Jacobian to Solve and Estimate Heterogeneous-Agent Models." *Econometrica* 89(5): 2375–2408. DOI 10.3982/ECTA17434. **VERIFIED** (Crossref).
  - Contribution: writes a model as a graph of blocks and computes each block's Jacobian with respect to whole input sequences ("fake news" algorithm). Linearized HA general-equilibrium solutions and likelihood estimation then take seconds. The same object now underlies Dynare 7's HA toolkit (see 2.3).
- **Aiyagari, S. R. (1994).** "Uninsured Idiosyncratic Risk and Aggregate Saving." *QJE* 109(3): 659–684. DOI 10.2307/2118417. **VERIFIED.**
  - Contribution: a Bewley economy with production, where the interest rate clears the capital market. Precautionary saving raises aggregate capital above the complete-markets level.
- **Huggett, M. (1993).** "The risk-free rate in heterogeneous-agent incomplete-insurance economies." *JEDC* 17(5–6): 953–969. DOI 10.1016/0165-1889(93)90024-M. **VERIFIED.**
  - Contribution: an endowment economy where a bond in zero net supply and a borrowing limit generate a risk-free rate well below the representative-agent rate.
- **Krusell, P. and A. A. Smith Jr. (1998).** "Income and Wealth Heterogeneity in the Macroeconomy." *JPE* 106(5): 867–896. DOI 10.1086/250034. **VERIFIED.**
  - Contribution: with aggregate shocks the cross-sectional distribution is a state variable. Agents who forecast prices from a few moments (mean capital) make almost no forecast error ("approximate aggregation").
- **Carroll, C. D. (2006).** "The method of endogenous gridpoints for solving dynamic stochastic optimization problems." *Economics Letters* 91(3): 312–320. DOI 10.1016/j.econlet.2005.09.013. **VERIFIED.**
  - Contribution: fix a grid on end-of-period assets and invert the Euler equation analytically. This removes root finding from each grid point.
- **Young, E. R. (2010).** "Solving the incomplete markets model with aggregate uncertainty using the Krusell–Smith algorithm and non-stochastic simulations." *JEDC* 34(1): 36–41. DOI 10.1016/j.jedc.2008.11.010. **VERIFIED.**
  - Contribution: pushes a histogram over a wealth grid forward with "lottery" weights instead of simulating many households. This removes Monte Carlo noise from the distribution.
- **Reiter, M. (2009).** "Solving heterogeneous-agent models by projection and perturbation." *JEDC* 33(3): 649–665. DOI 10.1016/j.jedc.2008.08.010. **VERIFIED.**
  - Contribution: solves the steady state globally (projection over a discretized distribution), then linearizes the whole discretized system around it for aggregate dynamics.
- **Achdou, Y., J. Han, J.-M. Lasry, P.-L. Lions and B. Moll (2022).** "Income and Wealth Distribution in Macroeconomics: A Continuous-Time Approach." *REStud* 89(1): 45–86. DOI 10.1093/restud/rdab002. **VERIFIED.**
  - Contribution: casts HA models as a coupled HJB equation and Kolmogorov forward equation. An upwind finite-difference scheme gives sparse, fast solutions, and borrowing constraints enter as boundary conditions.
- **Boppart, T., P. Krusell and K. Mitman (2018).** "Exploiting MIT shocks in heterogeneous-agent economies: the impulse response as a numerical derivative." *JEDC* 89: 68–92. DOI 10.1016/j.jedc.2018.01.002. **VERIFIED.**
  - Contribution: computes a perfect-foresight transition after a one-time unexpected shock. Under linearity in shocks, that impulse response is a first-order solution of the model with aggregate risk.
- **Han, J., Y. Yang and W. E, "DeepHAM: A global solution method for heterogeneous agent models with aggregate shocks."** **VERIFIED published: *Quantitative Economics* 17(2): 297–341 (2026), DOI 10.3982/QE2190** (Crossref). Earlier versions: arXiv:2112.14377 (v1 29 Dec 2021, v2 21 Feb 2022); SSRN 10.2139/ssrn.3990409.
  - Contribution: summarizes the distribution with learned "generalized moments" and represents policies with neural networks. This gives a global solution of Krusell–Smith-type models with aggregate shocks.
- **Ebrahimi Kahou, M., J. Fernández-Villaverde, J. Perla and A. Sood (2021).** "Exploiting Symmetry in High-Dimensional Dynamic Programming." NBER WP 28981 (July 2021, revised Nov 2021), DOI 10.3386/w28981. **VERIFIED** (NBER and Crossref). Also CESifo WP 9161 and CEPR DP 16285. **No journal version is listed on NBER or IDEAS** (checked 2026-11-19). Note that the first author's surname is "Ebrahimi Kahou".
  - Contribution: permutation-invariant neural architectures plus concentration of measure (a single Monte Carlo draw for high-dimensional expectations). Together they solve a many-firm Lucas–Prescott model, validated against its LQ version.
- *New, relevant to the RL chapter:* **Yang, Y., C. Wang, A. Schaab and B. Moll (2025).** "Structural Reinforcement Learning for Heterogeneous Agent Macroeconomics." arXiv:2512.18892 (21 Dec 2025). **VERIFIED.**
  - Contribution: uses a few prices as state variables, and agents learn price dynamics from simulated paths. Applied to Krusell–Smith, Huggett with aggregate shocks, and HANK.

### 2.2 Deep learning

- **Maliar, L., S. Maliar and P. Winant (2021).** "Deep learning for solving dynamic economic models." *J. Monetary Economics* 122: 76–101. DOI 10.1016/j.jmoneco.2021.07.004. **VERIFIED.**
  - Contribution: writes lifetime-reward, Euler-residual and Bellman-residual objectives as one expectation ("all-in-one" operator) and trains neural networks by stochastic gradient. Demonstrated on Krusell–Smith with many agents.
- **Azinovic, M., L. Gaegauf and S. Scheidegger (2022).** "Deep Equilibrium Nets." *International Economic Review* 63(4): 1471–1525. DOI 10.1111/iere.12575. **VERIFIED.**
  - Contribution: trains a network to output policies by minimizing equilibrium-condition residuals on states simulated from the model's own ergodic set. Demonstrated on a 56-cohort OLG model with aggregate risk. Code: github.com/sischei/DeepEquilibriumNets.

### 2.3 Perturbation, projection, Dynare, discretization

- **Judd (1998)**, ch. 13–15: perturbation and asymptotics (see 1.3).
- **Schmitt-Grohé, S. and M. Uribe (2004).** "Solving dynamic general equilibrium models using a second-order approximation to the policy function." *JEDC* 28(4): 755–775. DOI 10.1016/S0165-1889(03)00043-5. **VERIFIED.**
  - Contribution: derives and codes second-order perturbation. Volatility affects the second-order policy only through a constant term.
- **Dynare Reference Manual.**
  - (a) Classic citation: **Adjemian, S., H. Bastani, M. Juillard, F. Karamé, J. Maih, F. Mihoubi, W. Mutschler, G. Perendia, J. Pfeifer, M. Ratto and S. Villemot, "Dynare: Reference Manual Version 4", Dynare Working Papers 1, CEPREMAP.** Initial revision April 2011, this revision March 2021 (Release 4.6.4). **VERIFIED** from the PDF title page, https://www.dynare.org/wp-repo/dynarewp001.pdf.
  - (b) **Latest: Adjemian, S., M. Juillard, F. Karamé, W. Mutschler, J. Pfeifer, M. Ratto, N. Rion and S. Villemot (2026), "Dynare: Reference Manual, Version 7", Dynare Working Papers 87, CEPREMAP** (Release 7.2, 11 Sep 2026). **VERIFIED**, https://www.dynare.org/wp-repo/dynarewp087.pdf.
  - Related: **Rion, N. (2026), "Rich Heterogeneity in Dynare 7: A Practical Description", Dynare WP 88.** VERIFIED. Dynare 7 now solves HA models to first order by computing the sequence-space Jacobian. Also Eftekhari, Juillard, Rion and Scheidegger (2025), Dynare WP 86, on global high-dimensional solutions in Dynare (VERIFIED in the listing).
- **Fernández-Villaverde, J., J. F. Rubio-Ramírez and F. Schorfheide (2016).** "Solution and Estimation Methods for DSGE Models." In J. B. Taylor and H. Uhlig (eds.), *Handbook of Macroeconomics*, vol. 2, Elsevier, pp. 527–724. DOI 10.1016/bs.hesmac.2016.03.006. **VERIFIED:** title, pages, ISBN 9780444594877 and 2016 (Crossref); authors through NBER WP 21862 (DOI 10.3386/w21862). The "vol. 2A, ch. 9" detail and the editors are from memory (UNVERIFIED).
  - Contribution: a long survey of perturbation, projection and VFI solution methods and of likelihood-based (incl. Bayesian) estimation with filtering.
- **Judd, K. L. (1992).** "Projection methods for solving aggregate growth models." *JET* 58(2): 410–452. DOI 10.1016/0022-0531(92)90061-L. **VERIFIED.**
  - Contribution: approximates the policy with Chebyshev polynomials and picks coefficients so Euler residuals vanish (collocation or Galerkin). Introduces Euler-error accuracy checks.
- **Tauchen, G. (1986).** "Finite state Markov-chain approximations to univariate and vector autoregressions." *Economics Letters* 20(2): 177–181. DOI 10.1016/0165-1765(86)90168-0. **VERIFIED.**
- **Kopecky, K. A. and R. M. H. Suen (2010).** "Finite state Markov-chain approximations to highly persistent processes." *RED* 13(3): 701–714. DOI 10.1016/j.red.2010.02.002. **VERIFIED.**
  - Contribution: shows the Rouwenhorst method matches the conditional and unconditional mean, variance and autocorrelation exactly, so it outperforms Tauchen when persistence is near 1.
- **Rouwenhorst, K. G. (1995).** "Asset Pricing Implications of Equilibrium Business Cycle Models." In T. F. Cooley (ed.), *Frontiers of Business Cycle Research*, Princeton UP, ch. 10, pp. 294–330. DOI 10.1515/9780691218052-014. **VERIFIED.**
- **Aruoba, S. B., J. Fernández-Villaverde and J. F. Rubio-Ramírez (2006).** "Comparing solution methods for dynamic equilibrium economies." *JEDC* 30(12): 2477–2508. DOI 10.1016/j.jedc.2005.07.008. **VERIFIED.**
  - Contribution: runs perturbation at several orders and in levels or logs, finite elements, Chebyshev projection and VFI on the same stochastic growth model, comparing speed and Euler-error accuracy.

### 2.4 JAX, GPUs, languages

- **Bradbury, J., R. Frostig, P. Hawkins, M. J. Johnson, Y. Katariya, C. Leary, D. Maclaurin, G. Necula, A. Paszke, J. VanderPlas, S. Wanderman-Milne and Q. Zhang (2018).** *JAX: composable transformations of Python+NumPy programs*, version 0.3.13, http://github.com/jax-ml/jax. **VERIFIED** (README "Citing JAX"). The README says the version should match the one used.
- **QuantEcon, *Quantitative Economics with JAX*** (https://jax.quantecon.org/). **VERIFIED.** Topics: autodiff, Newton via JAX, GPU VFI and EGM, Aiyagari, Hopenhayn, Schelling in parallel.
- **Aldrich, E. M., J. Fernández-Villaverde, A. R. Gallant and J. F. Rubio-Ramírez (2011).** "Tapping the supercomputer under your desk: Solving dynamic equilibrium models with graphics processors." *JEDC* 35(3): 386–393. DOI 10.1016/j.jedc.2010.10.001. **VERIFIED.**
- **Aruoba, S. B. and J. Fernández-Villaverde (2015).** "A comparison of programming languages in macroeconomics." *JEDC* 58: 265–273. DOI 10.1016/j.jedc.2015.05.009. **VERIFIED.** Code: github.com/jesusfv/Comparison-Programming-Languages-Economics.

### 2.5 Reinforcement learning

- **Calvano, E., G. Calzolari, V. Denicolò and S. Pastorello (2020).** "Artificial Intelligence, Algorithmic Pricing, and Collusion." *AER* 110(10): 3267–3297. DOI 10.1257/aer.20190623. **VERIFIED.**
  - Contribution: Q-learning pricing agents in a repeated Bertrand oligopoly learn supracompetitive prices sustained by punishment strategies, without communicating.
- **Charpentier, A., R. Élie and C. Remlinger (2023).** "Reinforcement Learning in Economics and Finance." *Computational Economics* 62(1): 425–462. DOI 10.1007/s10614-021-10119-4. **VERIFIED.** A survey.
- **Sutton, R. S. and A. G. Barto (2018).** *Reinforcement Learning: An Introduction*, 2nd ed., MIT Press (A Bradford Book), ISBN 9780262039246. Full text free at http://incompleteideas.net/book/the-book-2nd.html. **VERIFIED.**
- **Hill, E., M. Bardoscia and A. Turrell (2021).** "Solving Heterogeneous General Equilibrium Economic Models with Deep Reinforcement Learning." arXiv:2103.16977. **VERIFIED**; no journal reference on arXiv.
- **Chen, M., A. Joseph, M. Kumhof, X. Pan and X. Zhou (2021, v2 2023).** "Deep Reinforcement Learning in a Monetary Model." arXiv:2104.09368. **VERIFIED**; no journal reference on arXiv.
- Teaching material: QuantEcon Intermediate "Reinforcement Learning" part (Q-learning for inventory and job search) and QuantEcon JAX "Policy Gradient-Based Optimal Savings". Both VERIFIED.

### 2.6 Agent-based models

- **Axtell, R. L. and J. D. Farmer (2025).** "Agent-Based Modeling in Economics and Finance: Past, Present, and Future." *JEL* 63(1): 197–287. DOI 10.1257/jel.20221319. **VERIFIED.**
- **Gode, D. K. and S. Sunder (1993).** "Allocative Efficiency of Markets with Zero-Intelligence Traders: Market as a Partial Substitute for Individual Rationality." *JPE* 101(1): 119–137. DOI 10.1086/261868. **VERIFIED.**
  - Contribution: budget-constrained random traders in a double auction reach near-full allocative efficiency, so the market institution does much of the work.
- **Epstein, J. M. and R. L. Axtell (1996).** *Growing Artificial Societies: Social Science from the Bottom Up*. Brookings Institution Press / MIT Press. DOI 10.7551/mitpress/3374.001.0001. **VERIFIED.** This is the Sugarscape book.
- **Poledna, S., M. G. Miess, C. Hommes and K. Rabitsch (2023).** "Economic forecasting with an agent-based model." *European Economic Review* 151: 104306. DOI 10.1016/j.euroecorev.2022.104306. **VERIFIED.**
  - Contribution: an ABM of Austria calibrated to national-accounts data produces out-of-sample forecasts competitive with VAR and DSGE benchmarks.
- **ODD protocol.** **VERIFIED:**
  - Grimm, V. et al. (2006). "A standard protocol for describing individual-based and agent-based models." *Ecological Modelling* 198(1–2): 115–126. DOI 10.1016/j.ecolmodel.2006.04.023.
  - Grimm et al. (2010). "The ODD protocol: A review and first update." *Ecological Modelling* 221(23): 2760–2768. DOI 10.1016/j.ecolmodel.2010.08.019.
  - Grimm, V., S. F. Railsback, C. E. Vincenot et al. (2020). "The ODD Protocol for Describing Agent-Based and Other Simulation Models: A Second Update…" *JASSS* 23(2): 7. DOI 10.18564/jasss.4259.

### 2.7 LLM agents

- **Horton, J. J., A. Filippas and B. S. Manning, "Large Language Models as Simulated Economic Agents: What Can We Learn from Homo Silicus?"** NBER WP 31122, April 2023, **revised February 2026**, DOI 10.3386/w31122. **VERIFIED** from the NBER page and the PDF title page. **The author list now has three authors.** The 2023 version is often cited as Horton alone. NBER and IDEAS list **no journal version**.
  - Contribution: treats LLMs as computational models of humans ("Homo silicus") that can be given endowments and preferences. Replications of classic experiments are often qualitatively similar.
- **Korinek, A. (2023).** "Generative AI for Economic Research: Use Cases and Implications for Economists." *JEL* 61(4): 1281–1317. DOI 10.1257/jel.20231736. **VERIFIED.**
  - Contribution: catalogues LLM use cases for ideation, writing, background research, coding, data analysis and math, with examples of each.
- **Manning, B. S., K. Zhu and J. J. Horton (2024).** "Automated Social Science: Language Models as Scientist and Subjects." NBER WP 32381, DOI 10.3386/w32381. **VERIFIED**; no journal version listed.
  - Contribution: builds structural causal models and simulates LLM agents in negotiation, bail, interview and auction settings. The simulations get the signs of effects right but not the magnitudes.
- **Brand, J., A. Israeli and D. Ngwe (2023).** SSRN 4395751, DOI 10.2139/ssrn.4395751. Crossref now titles it **"Using LLMs for Market Research"** (VERIFIED). The earlier title "Using GPT for Market Research" and the HBS Working Paper number (23-062) are UNVERIFIED, because SSRN returned 403.
  - Contribution (from memory): GPT survey answers reproduce downward-sloping demand and plausible willingness-to-pay estimates.
- **LLM agents in macro simulation.** **Li, N., C. Gao, M. Li, Y. Li and Q. Liao, "EconAgent: Large Language Model-Empowered Agents for Simulating Macroeconomic Activities", ACL 2024 (main), arXiv:2310.10436.** **VERIFIED.** LLM households make work and consumption decisions inside a macro ABM.
  - I verified no 2025–26 peer-reviewed macro LLM-agent paper, because the search budget was exhausted. Course evidence for 2026 (VERIFIED): Fernández-Villaverde's ML course has a lecture on LLMs; the Torino 2026 school covers agentic LLMs; Scheidegger's Munich 2026 lecture covers agentic programming for economic research.

### 2.8 Reproducibility

- **AEA Data and Code Availability Policy.** The current version is dated **February 2026** ("supplants all prior data policies"). It requires a README in PDF, deposit in a trusted repository (openICPSR AEA repository encouraged), and a Data Editor reproducibility check before acceptance. **VERIFIED** at https://www.aeaweb.org/journals/data/data-code-policy.
- **Template README:** Vilhuber, L., M. Connolly, M. Koren, J. Llull and P. Morrow, *A template README for social science replication packages*, v1.1 (2022), Zenodo DOI 10.5281/zenodo.7293838. **VERIFIED** on DataCite and at https://social-science-data-editors.github.io/template_README/. Sections: data availability statement; computational requirements (software versions, hardware, runtime); instructions; mapping of programs to outputs.
- **Vilhuber, L. (2020).** "Reproducibility and Replicability in Economics." *Harvard Data Science Review* 2(4), published 2020-12-21. DOI 10.1162/99608f92.4f6b9e67. **VERIFIED** (Crossref).
- **Chang, A. C. and P. Li (2022).** "Is Economics Research Replicable? Sixty Published Papers From Thirteen Journals Say 'Often Not'." *Critical Finance Review* 11(1): 185–206. DOI 10.1561/104.00000053. **VERIFIED.**
  - Earlier Fed version: Chang and Li (2015), "… Say 'Usually Not'", *Finance and Economics Discussion Series* 2015-083, DOI 10.17016/FEDS.2015.083. **VERIFIED.**
- **Herndon, T., M. Ash and R. Pollin (2014).** "Does high public debt consistently stifle economic growth? A critique of Reinhart and Rogoff." *Cambridge Journal of Economics* 38(2): 257–279. DOI 10.1093/cje/bet075. **VERIFIED.**

### 2.9 GE computation and networks

- **Scarf, H. (1967).** "The Approximation of Fixed Points of a Continuous Mapping." *SIAM J. Applied Mathematics* 15(5): 1328–1343. DOI 10.1137/0115116. **VERIFIED.**
  - Contribution: the first constructive (simplicial, complementary-pivoting) algorithm for approximating Brouwer fixed points, which makes competitive equilibria computable.
- **Scarf, H. (1960).** "Some Examples of Global Instability of the Competitive Equilibrium." *IER* 1(3): 157–172. DOI 10.2307/2556215. **VERIFIED** (Crossref gives start page 157; the end page 172 is from memory). This is the citation for the design's chapter 5.
- **Lemke, C. E. and J. T. Howson Jr. (1964).** "Equilibrium Points of Bimatrix Games." *J. SIAM* 12(2): 413–423. DOI 10.1137/0112033. **VERIFIED.**
- **Eaves, B. C. and K. Schmedders (1999).** "General equilibrium models and homotopy methods." *JEDC* 23(9–10): 1249–1279. DOI 10.1016/S0165-1889(98)00073-6. **VERIFIED.**
  - Contribution: a tutorial on homotopy path-following for computing GE, with globally convergent continuation from a trivially solvable economy.
  - **Caution:** check that the multiple-equilibria material in chapter 3 really comes from this paper. Finding *all* equilibria is usually credited to later all-solution homotopy work, for example Kubler and Schmedders, which I did not check.
- **Kehoe, T. J. (2005).** "An Evaluation of the Performance of Applied General Equilibrium Models on the Impact of NAFTA." In T. J. Kehoe, T. N. Srinivasan and J. Whalley (eds.), *Frontiers in Applied General Equilibrium Modeling*, Cambridge UP, pp. 341–377. DOI 10.1017/CBO9780511614330.014. **VERIFIED.**
  - Contribution: compares ex-ante AGE forecasts of NAFTA with outcomes. The models missed most of the trade growth, especially in goods that were barely traded before.
- **Eisenberg, L. and T. H. Noe (2001).** "Systemic Risk in Financial Systems." *Management Science* 47(2): 236–249. DOI 10.1287/mnsc.47.2.236.9835. **VERIFIED.**
  - Contribution: defines clearing payments in a liability network as a fixed point, proves existence and (under regularity) uniqueness, and gives the "fictitious default" algorithm.
- **Daskalakis, C., P. W. Goldberg and C. H. Papadimitriou (2009).** "The Complexity of Computing a Nash Equilibrium." *SIAM J. Computing* 39(1): 195–259. DOI 10.1137/070699652. **VERIFIED.**
  - Contribution: proves Nash equilibrium computation is PPAD-complete (for games with three or more players; Chen and Deng extended it to two players).
- **Shoven and Whalley.** Not checked. The usual citations are Shoven, J. B. and J. Whalley (1984), *JEL* 22(3): 1007–1051, and the 1992 CUP book *Applying General Equilibrium*. **UNVERIFIED.**

---

## 3. Topics taught in at least two sources vs. the 13-chapter design

**Source key.** QE-1 = First Course; QE-I = Intermediate; QE-A = Advanced; QE-J = JAX; DP1 = Sargent–Stachurski vol. I; JFV = Fernández-Villaverde Penn notes; P23 = Penn 8210 (Scheidegger 2023); SDL = Scheidegger DL script 2026; TOR/PAD = Scheidegger 2026 schools; J = Judd book and Econ 288; MF = Miranda–Fackler; HM = Heer–Maußner 2024; FK = Fehr–Kindermann; SED = Stachurski ED 2e; OSM = OSM Lab 2018; EV = Evans CompMethods; MIT = 14.15 Networks; SNU = 212.761.

**Coverage key.** C = covered; P = partly covered; **M = missing**.

| # | Topic | Sources (≥2) | Design | Note |
|---|---|---|---|---|
| 1 | Floating point, error analysis, conditioning | J ch2–3, MF ch2 (Vandermonde demo), HM ch12 | C (ch1) | |
| 2 | Linear systems: LU, QR, SVD, iterative (Gauss–Seidel) | J3, MF2, HM12, QE-I, OSM | P | ch1 conditioning; ch11 IO solve. No iterative-methods section |
| 3 | Nonlinear equations: bisection, Newton, Broyden | J5, MF3, HM15, QE-I, QE-J, FK2, OSM, EV | C (ch2) | |
| 4 | Homotopy and continuation | J5 / Econ 288, ZICE (Schmedders; unverified) | C (ch3) | |
| 5 | Complementarity (LCP/NCP) | MF3, CompEcon-py, ZICE | P (ch4 Lemke–Howson) | |
| 6 | **Optimization** (Newton, quasi-Newton/BFGS, Nelder–Mead, KKT) | J4, MF4, HM15, JFV L14, P23 wk2, OSM, EV | **M** | taught everywhere |
| 7 | **Function approximation** (Chebyshev, splines, interpolation) | J6, MF6, HM13, P23 wk2, QE-I (fitted VFI) | **M** | needed for projection and continuous-state DP |
| 8 | **Numerical integration and differentiation; autodiff** | J7, MF5, HM14, JFV L13, P23 wk2, QE-J, OSM, SDL app. B | **M** | only Monte Carlo is in ch7 |
| 9 | Monte Carlo and simulation | J8–9, HM6, QE-1, QE-I, QE-J | C (ch7) | |
| 10 | Heavy tails, Pareto, Kesten firm dynamics | QE-1, QE-I, QE-J | C (ch7) | |
| 11 | Finite Markov chains (stationary distribution, ergodicity) | QE-1, QE-I, SED4–5, DP1 ch3, HM16 | P | Tauchen in ch6, Rouwenhorst in ch8; no Markov-chain theory |
| 12 | ODEs, finite differences | J10, MF (ODE ch), Econ 288 VII | C (ch5) | |
| 13 | Contraction, VFI, Howard / optimistic PI | QE-I, QE-J, DP1, SED10, HM7, FK8, J12, MF7–9, JFV L15, P23, OSM | C (ch6) | |
| 14 | Time iteration and EGM | QE-I, QE-J, P23 wk2, Carroll | P (EGM in ch8) | time iteration not named |
| 15 | Optimal stopping / McCall job search | QE-I (10 lectures), QE-J, DP1 ch4, MF (job search) | **M** | simplest contraction example |
| 16 | **Projection methods** | J11, HM5, JFV L18, MF6, Econ 288 | **M** | required by project guidance |
| 17 | **Perturbation and Dynare** (1st/2nd order, pruning) | J13–15, HM2–4, JFV L19–24, Econ 288 IX, OSM (DSGE), FV-RR-S | **M** | required by project guidance |
| 18 | Perfect foresight and shooting; transition paths | J16, HM10, FK6–7, QE-I (OLG transitions), Econ 288 X | **M** | |
| 19 | Linear RE solution (Blanchard–Kahn) | J17, QE-I, HM2–3 | **M** | |
| 20 | Static CGE | FK3, OSM (CGE), Kehoe | C (ch4) | |
| 21 | **OLG / life-cycle (Auerbach–Kotlikoff)** | FK5–7, 11; HM10–11; QE-1; QE-I; OSM; SDL5 | **M** | central to 2 of the 4 core textbooks |
| 22 | Huggett and Aiyagari stationary equilibrium | QE-I, QE-J, HM8, FK9–10, JFV L25–28, OSM, SDL6 | C (ch8) | |
| 23 | Distribution computation (Young histogram) | HM8, SDL6, Dynare 7 | P | Young (2010) not in the design |
| 24 | **Aggregate shocks: Krusell–Smith, MIT shocks, SSJ** | HM9, JFV L25–28, P23 wk5, SDL, TOR, Dynare 7 WP88 | P (KS mentioned) | SSJ and MIT shocks missing |
| 25 | Continuous-time HA (HJB/KFE) | JFV continuous-time course, SDL8, DP1 ch10, MF10–11, TOR | **M** | optional |
| 26 | **Deep learning solvers** (DEQN, MMW, PINN) | P23 wk4–6, SDL, JFV ML L6–9, TOR, PAD, QE-J (NN), QE-I (ANN) | **M** | required by project guidance |
| 27 | **Reinforcement learning** (Q-learning, policy gradient) | QE-I (3 lectures), QE-J, JFV ML L10, JFV CT L3, P23 wk4, TOR (SRL) | **M** | required by project guidance |
| 28 | Curse of dimensionality: sparse grids, GPs | P23 wk3 and wk8–9, SDL9, JFV L16, ZICE | **M** | advanced; sidebar |
| 29 | ABM: zero-intelligence, Schelling, learning agents | QE-1 and QE-J (Schelling, 6 lectures), QE-I (bounded rationality: classifier systems, AI agents), Axtell–Farmer | P (ch9 ZI only) | **Schelling, the most-taught ABM, is absent** |
| 30 | Networks: centrality, Perron–Frobenius, random graphs, diffusion | QE-1, MIT 14.15, OSM (PageRank) | P (ch10: small world, BFS, bridges) | eigenvector centrality and diffusion missing |
| 31 | Input–output and production networks | QE-1, MIT 14.15 (Leontief inverse) | C (ch11) | |
| 32 | **Linear programming** (simplex), optimal transport | QE-1, QE-I, OSM | **M** | natural lead-in to Lemke–Howson pivoting |
| 33 | Shortest paths / DP on graphs | QE-1, QE-J | **M** | fits ch10 with BFS |
| 34 | **Estimation**: MLE, GMM, SMM, MCMC, calibration | QE-1, QE-I, QE-A, QE-J, EV, OSM, JFV estimation course, SNU, SDL10 | **M** | the SNU course centres on MCMC |
| 35 | Kalman filter / state space | QE-I, JFV estimation course | M | probably out of scope |
| 36 | HPC: parallel, JIT, GPU, JAX | JFV L1–12, P23 wk10–13, QE-J, OSM | **M** | |
| 37 | Software engineering: git, testing, style | JFV L2/6/8, EV9–11, OSM, P23 wk1 | P (ch13) | |
| 38 | Verification, accuracy (Euler errors), reproducibility | J, HM4, Aruoba et al., SDL app. E, PAD, Munich 2026, AEA | C (ch6, ch13) | |
| 39 | Computational complexity, PPAD | JFV L16, DGP 2009 | C (ch4) | |
| 40 | Nash / Markov-perfect equilibrium computation | QE-I (MPE), Econ 288, MF (Cournot) | P (ch4 bimatrix) | |
| 41 | Firm dynamics: Hopenhayn entry–exit | QE-J, MF (entry–exit DP) | P (ch7 is Monte Carlo only) | |
| 42 | Sovereign default (Arellano) | QE-A, QE-J | M | optional |
| 43 | LLMs and agentic tools | JFV ML L13, TOR day 3, Munich 2026 | **M** | |
| 44 | Interbank contagion (Eisenberg–Noe) | no course found | C (ch12) | distinctive to this design |

---

## 4. Gaps and recommendations

**A. Missing stages of the project's own solution-concept order.** The guidance order is: fixed points and contraction → projection and perturbation → heterogeneous agents → deep learning → reinforcement learning → ABM.
1. **Projection and perturbation: missing entirely.** Every graduate source teaches them: Judd ch. 11 and 13–15, HM ch. 2–5, JFV L18–24, Econ 288. An undergraduate version would cover:
   - Chebyshev collocation on the deterministic growth model, after Judd (1992), with Euler errors as in Aruoba et al. (2006);
   - first-order linearization and Blanchard–Kahn;
   - one Dynare run (cite Dynare Reference Manual v7, WP 87, 2026, or the classic WP 1).
   - This needs a prerequisite on **function approximation and interpolation** (row 7), which is also missing.
2. **Deep learning: missing.** The minimal path is NN regression, then autodiff (QE-J "Adventures with Autodiff"), then a DEQN-style residual-loss solver on Brock–Mirman with a known answer. That last step is the 2026 Padova and Munich pattern, and it ties into the design's chapter 13. Cite Maliar–Maliar–Winant (2021) and Azinovic–Gaegauf–Scheidegger (2022); for HA, DeepHAM (QE 2026).
3. **Reinforcement learning: missing.** QuantEcon offers ready undergraduate material: Q-learning for McCall job search and inventory, and policy gradient for optimal savings. The economics application is Calvano et al. (2020) on algorithmic collusion; the macro frontier is Yang–Wang–Schaab–Moll (2025, SRL).
4. **Heterogeneous agents: only partly covered.** Chapter 8 should add:
   - Young (2010) histogram simulation, which is deterministic and fits the chapter 13 reproducibility theme;
   - MIT-shock transitions (Boppart–Krusell–Mitman 2018);
   - at least a pointer to the SSJ (Auclert et al. 2021), now built into Dynare 7 (Rion 2026, WP 88).

**B. Core numerical tools that almost every syllabus teaches but the design omits:**
- **optimization**, unconstrained and constrained (row 6);
- **quadrature, numerical differentiation and autodiff** (row 8);
- **interpolation and approximation** (row 7);
- **Markov chain basics** (row 11): stationary distributions and ergodicity. Tauchen and Rouwenhorst are used in the design but never grounded.

These could be merged into the existing chapters 1–2 or added as one "numerical toolkit" chapter.

**C. Economic model classes the core textbooks centre on:**
- **OLG / life-cycle** models are central to Fehr–Kindermann (5 of 11 chapters) and Heer–Maußner (2 of 11 model chapters), and are present in QuantEcon and OSM. They are absent from the design.
- **Structural estimation and calibration** (MLE, GMM, SMM, Bayesian/MCMC) appear in QuantEcon, Evans, OSM and JFV, and are the stated emphasis of SNU 212.761. The design has none.

**D. Smaller gaps where the design is already partly there:**
- Chapter 9: add **Schelling segregation**. It is the ABM taught in both QE-1 and QE-J, and it suits undergraduates.
- Chapter 10: add **eigenvector centrality and Perron–Frobenius**, plus **shortest paths**, which link to DP. Both are in QE-1 and MIT 14.15.
- Chapter 4: preface Lemke–Howson with **linear programming and the simplex method**.
- **Optimal stopping / job search** is the cleanest contraction-mapping example (DP1 ch. 4; QE-I) and would strengthen chapter 6.

**E. Infrastructure.** HPC, JIT and GPU work (JAX) appears in JFV, P23, QE-J and OSM. It could be a section of chapter 13 or an appendix. Citations: Bradbury et al. (2018) JAX; Aldrich et al. (2011); Aruoba and Fernández-Villaverde (2015).

**F. Citation corrections for the design:**
- Horton WP 31122 is now Horton, Filippas and Manning (revised Feb 2026), with no journal version.
- The Kahou et al. first author is "Ebrahimi Kahou"; still a working paper.
- DeepHAM is **published: QE 17(2) 2026**.
- Brand–Israeli–Ngwe's SSRN title is now "Using LLMs for Market Research".
- Stanford's course is **ECON 288**, not 289.
- MIT 14.15 = Networks and 14.384 = Time Series, so neither is a computational economics course.
- The Fernández-Villaverde course number is unconfirmed (repo name "Econ714", README "Econ 712").
- Dynare WP 1 is v4 (2011, revised 2021). The current manual is WP 87 (v7, 2026).
- Check the source for the multiple-equilibria claim attributed to Eaves–Schmedders (1999).

**G. Still UNVERIFIED (search budget exhausted):**
- Judd and Miranda–Fackler exact chapter titles;
- NYU courses;
- the MIT catalogue (absence of a computational course);
- Chicago ECON courses;
- KAIST, Yonsei and Korea University courses;
- the ZICE program pages;
- the Stanford 289 title;
- Shoven–Whalley details;
- Brand et al.'s original title and HBS WP number;
- any 2025–26 peer-reviewed LLM-agent macro paper beyond EconAgent (ACL 2024).
