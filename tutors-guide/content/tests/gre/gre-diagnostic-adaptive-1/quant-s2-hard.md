---
sectionId: "gre-t1-q2h"
sectionTitle: "Quantitative Reasoning - Section 2"
sectionOrder: 4
timeLimit: 1560
questions:
  - id: "gre-t1-q2h-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "C"
    domain: "Arithmetic"
    skill: "Remainders & Modular Arithmetic"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$n = 12k + 7 \\implies 5n = 60k + 35 = 12(5k + 2) + 11$"
    heuristic: "On remainder Quantitative Comparison items, write the integer in quotient-remainder form ($n = 12k + 7$) or plug in the smallest valid integer ($n = 7$)—since $5$ and $12$ share no common factors, the remainder of $5n \\div 12$ is uniquely fixed."
    actionStep: "Drill Quantitative Comparison Remainder items by testing the smallest valid integer ($n = r$) first and confirming invariance algebraically with $n = dk + r$."
    quantComparison:
      quantityA: "The remainder when $5n$ is divided by $12$"
      quantityB: "$11$"
    prompt: "$n$ is a positive integer such that when $n$ is divided by $12$, the remainder is $7$."
    explanation: |
      ### Takeoff
      When a positive integer $n$ leaves a remainder of $7$ upon division by $12$, every such integer has the exact form $n = 12k + 7$ for some integer $k \ge 0$. Express $5n$ in terms of $12$ to read off the remainder directly.

      :::tabs
      == tab: Algebraic Quotient-Remainder Form
      :::derivation
      == step: Express n in Quotient-Remainder Form
      -- why: Translating *"when $n$ is divided by $12$, the remainder is $7$"* into algebra captures every valid positive integer $n \in \{7, 19, 31, \dots\}$.
      $$n = 12k + 7 \qquad (k \in \mathbb{Z}_{\ge 0})$$

      == step: Multiply by 5 and Extract Multiples of 12
      -- why: Multiply both sides by $5$ and split $35$ into the largest multiple of $12$ ($24 = 12 \times 2$) plus a remainder strictly between $0$ and $11$.
      $$5n = 5(12k + 7) = 60k + 35 = 60k + 24 + 11 = 12(5k + 2) + 11$$

      == step: Compare Quantity A and Quantity B
      -- why: Since $0 \le 11 < 12$, the remainder when $5n$ is divided by $12$ is always $11$, regardless of $k$.
      $$\text{Quantity A} = 11 = \text{Quantity B}$$
      [[ans]]Correct Answer: (C) The two quantities are equal.[[/ans]]
      :::

      == tab: Plugging In Valid Cases (Fast Check)
      :::derivation
      == step: Test n = 7 (k = 0) and n = 19 (k = 1)
      -- why: Plugging in the two smallest positive integers leaving remainder $7$ mod $12$ confirms immediately that the remainder never changes.
      $$n = 7 \implies 5n = 35 = 12(2) + 11 \implies \text{remainder } 11$$
      $$n = 19 \implies 5n = 95 = 12(7) + 11 \implies \text{remainder } 11$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Every integer $n = 12k + 7$ gives $5n = 12(5k + 2) + 11$, leaving remainder $11$ in every case.
      * **Trap (D) — "Unknown $n$ Means Cannot Be Determined":** Even though $n$ can take infinitely many values ($7, 19, 31, \dots$), the $12k$ term scales to $60k$, which remains evenly divisible by $12$, keeping the remainder locked at $11$.
      * **Trap (A) — Unreduced Remainder ($35$):** Multiplying the remainder $7 \times 5 = 35$ without reducing modulo $12$ ignores that a remainder upon division by $12$ must be less than $12$.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2h-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Absolute Value & Quadratic Inequalities"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$|u| < c \\iff -c < u < c \\quad (c > 0)$"
      - "$a < x < b \\text{ (with } a < 0 < b\\text{)} \\implies 0 \\le x^2 < \\max(a^2, b^2)$"
    heuristic: "When squaring an asymmetric interval containing zero (such as $-2 < x < 5$), the lower bound of $x^2$ drops to $0$ (NOT $(-2)^2 = 4$) and the strict upper bound is $\\max((-2)^2, 5^2) = 25$."
    actionStep: "Drill Quantitative Comparison Absolute-Value & Squaring inequalities by sketching the interval on a number line to verify both the zero minimum and strict upper bound."
    quantComparison:
      quantityA: "$x^2$"
      quantityB: "$25$"
    prompt: "$|2x - 3| < 7$"
    explanation: |
      ### Takeoff
      Rewrite the strict absolute-value inequality $|2x - 3| < 7$ as a compound inequality to find the exact open interval for $x$, then determine the maximum possible value of $x^2$ across that interval.

      :::tabs
      == tab: Compound Inequality & Interval Squaring
      :::derivation
      == step: Convert |2x − 3| < 7 into a Three-Part Inequality
      -- why: For any positive bound $c = 7$, $|u| < 7$ means $u$ lies strictly between $-7$ and $7$.
      $$-7 < 2x - 3 < 7$$

      == step: Isolate x
      -- why: Add $3$ across all three parts, then divide by the positive number $2$ (preserving inequality directions).
      $$-4 < 2x < 10 \implies -2 < x < 5$$

      == step: Bound x² Over (-2, 5)
      -- why: Because $0$ lies inside $(-2, 5)$, the minimum value of $x^2$ is $0^2 = 0$, while the strict upper bound is governed by the endpoint further from zero ($5^2 = 25$).
      $$0 \le x^2 < 25$$

      == step: Compare Quantity A (x²) with Quantity B (25)
      -- why: Because $x < 5$ is a strict inequality, $x^2$ can approach $25$ arbitrarily closely (e.g., $x = 4.9 \implies x^2 = 24.01$) but can never reach or exceed $25$.
      $$\text{Quantity A } (x^2 < 25) < \text{Quantity B } (25)$$
      [[ans]]Correct Answer: (B) Quantity B is greater.[[/ans]]
      :::

      == tab: Endpoint & Zero Boundary Check
      :::derivation
      == step: Check Critical Points x = −2, x = 0, and x = 5
      -- why: Test the excluded endpoints and interior zero to verify that $x^2$ stays strictly below $25$ everywhere on $(-2, 5)$.
      $$x = -2 \text{ (excluded)}: (-2)^2 = 4 < 25$$
      $$x = 0 \text{ (included)}: 0^2 = 0 < 25$$
      $$x = 5 \text{ (excluded)}: 5^2 = 25 \implies \text{for all } x \in (-2, 5),\; x^2 < 25$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Solving $|2x - 3| < 7$ yields $-2 < x < 5$, so $0 \le x^2 < 25$, making Quantity B ($25$) strictly greater for every valid $x$.
      * **Trap (D) — "Variable $x$ Can Be Negative or Positive":** Although $x$ takes both negative and positive values on $(-2, 5)$, squaring eliminates signs and keeps $x^2$ strictly bounded below $25$.
      * **Trap (C) — Treating $<$ as $\le$:** Forgetting that $|2x - 3| < 7$ is a *strict* inequality wrongly includes $x = 5$ ($x^2 = 25$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2h-q3"
    questionNumber: 3
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "C"
    domain: "Geometry"
    skill: "Circle Chords & Inscribed Angles"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$d^2 + \\left(\\dfrac{c}{2}\\right)^2 = r^2$"
      - "$3\\text{–}4\\text{–}5 \\text{ triple scaled by } 2 \\implies 6\\text{–}8\\text{–}10$"
    heuristic: "A perpendicular drawn from a circle's center to any chord bisects the chord—forming a right triangle with hypotenuse $r$, half-chord $c/2$, and center-to-chord distance $d$. Ignore red-herring points on the arc that do not constrain the chord's length."
    actionStep: "Drill Circle Chord Geometry problems by dropping a perpendicular from center $O$ to the chord and recognizing scaled Pythagorean triples ($6\\text{–}8\\text{–}10$)."
    quantComparison:
      quantityA: "The distance from center $O$ to chord $AB$"
      quantityB: "$8$"
    prompt: "Circle $O$ has radius $10$. Chord $AB$ has length $12$, and point $C$ lies on the major arc $AB$."
    explanation: |
      ### Takeoff
      The shortest distance from center $O$ to chord $AB$ is the length of the perpendicular segment $OM$ from $O$ to $AB$. Because a perpendicular from the center of a circle always **bisects** a chord, $\triangle OMA$ is a right triangle with hypotenuse $OA = r = 10$ and leg $AM = \frac{12}{2} = 6$.

      :::tabs
      == tab: Perpendicular Chord Bisector & Pythagorean Theorem
      :::derivation
      == step: Bisect Chord AB with Perpendicular OM
      -- why: Let $M$ be the foot of the perpendicular from center $O$ to chord $AB$. By symmetry of congruent radii $OA = OB = 10$, $M$ is the midpoint of $AB$.
      $$AM = MB = \frac{AB}{2} = \frac{12}{2} = 6$$

      == step: Solve Right Triangle OMA for Distance OM
      -- why: Apply the Pythagorean Theorem (or spot the $6\text{–}8\text{–}10$ multiple of a $3\text{–}4\text{–}5$ right triangle) with hypotenuse $OA = 10$ and leg $AM = 6$.
      $$OM^2 + AM^2 = OA^2 \implies OM^2 + 6^2 = 10^2$$
      $$OM = \sqrt{100 - 36} = \sqrt{64} = 8$$

      == step: Compare Quantity A and Quantity B
      -- why: Notice that point $C$ on the major arc $AB$ is a distractor detail that has no effect on the distance from $O$ to $AB$.
      $$\text{Quantity A} = 8 = \text{Quantity B}$$
      [[ans]]Correct Answer: (C) The two quantities are equal.[[/ans]]
      :::

      == tab: Pythagorean Triple Recognition
      :::derivation
      == step: Spot the 2 × (3–4–5) Right Triangle
      -- why: Half-chord $6 = 2 \times 3$ and radius $10 = 2 \times 5$ immediately fix the remaining leg at $2 \times 4 = 8$.
      $$(6, 8, 10) = 2 \cdot (3, 4, 5) \implies d = 8$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Dropping a perpendicular from $O$ splits chord $AB = 12$ into two segments of length $6$, forming a $6\text{–}8\text{–}10$ right triangle with radius $10$, so $d = 8$.
      * **Trap (D) — Distracted by Red-Herring Point $C$:** GRE Geometry prompts occasionally include an unused point (*"point $C$ lies on the major arc $AB$"*) to tempt students into thinking an unfixed point makes the distance indeterminate.
      * **Trap (B) — Forgetting to Halve the Chord:** Using the full chord length $12$ instead of $6$ leads to an impossible right triangle ($12 > 10$) or confusion.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2h-q4"
    questionNumber: 4
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Data Analysis"
    skill: "Normal Distribution & Percentiles"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$z = \\dfrac{x - \\mu}{\\sigma}$"
      - "$P(\\mu - 1\\sigma < X < \\mu) \\approx 0.3413, \\quad P(\\mu < X < \\mu + 2\\sigma) \\approx 0.4772$"
    heuristic: "Convert endpoints into $z$-scores ($z = \\frac{x - \\mu}{\\sigma}$) and split the interval at the mean $\\mu$ using the Empirical Rule ($68\\%\\text{–}95\\%\\text{–}99.7\\%$): half of $68\\%$ ($34\\%$) plus half of $95\\%$ ($47.5\\%$) gives $\\approx 81.5\\% > 0.80$."
    actionStep: "Drill Normal Distribution Empirical Rule items by converting raw bounds to $z$-scores and summing symmetric half-band probabilities ($34\\%$, $47.5\\%$, $49.85\\%$) around the mean."
    quantComparison:
      quantityA: "$P(44 < X < 62)$"
      quantityB: "$0.80$"
    prompt: "Random variable $X$ is normally distributed with mean $50$ and standard deviation $6$."
    explanation: |
      ### Takeoff
      Convert the lower bound $44$ and upper bound $62$ into standard-deviation units ($z$-scores) relative to $\mu = 50$ and $\sigma = 6$, then apply the **Empirical Rule ($68\%\text{–}95\%\text{–}99.7\%$)** around the symmetric normal curve.

      :::tabs
      == tab: Z-Score & Empirical Rule Breakdown
      :::derivation
      == step: Convert Both Bounds into Standard Deviations from the Mean
      -- why: Subtract $\mu = 50$ and divide by $\sigma = 6$ to see how many standard deviations each bound lies from the center.
      $$44 = 50 - 1(6) = \mu - 1\sigma \quad (z = -1)$$
      $$62 = 50 + 2(6) = \mu + 2\sigma \quad (z = +2)$$

      == step: Split the Probability at the Mean (μ = 50)
      -- why: By symmetry of the normal distribution, the area within $\pm 1\sigma$ is $\approx 68\%$ ($\approx 34\%$ on each side of $\mu$), and the area within $\pm 2\sigma$ is $\approx 95\%$ ($\approx 47.5\%$ on each side of $\mu$).
      $$P(\mu - 1\sigma < X < \mu) \approx \frac{0.68}{2} = 0.34$$
      $$P(\mu < X < \mu + 2\sigma) \approx \frac{0.95}{2} = 0.475$$

      == step: Sum Both Regions and Compare with 0.80
      -- why: Add the left-of-mean probability ($0.34$) and right-of-mean probability ($0.475$) to obtain the total probability between $44$ and $62$.
      $$P(44 < X < 62) = P(-1 < Z < 2) \approx 0.34 + 0.475 = 0.815 > 0.80$$
      $$\text{Quantity A } (\approx 0.815) > \text{Quantity B } (0.80)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Exact Normal Table Verification
      :::derivation
      == step: Check Four-Decimal Standard Normal Values
      -- why: Using exact standard normal cumulative values ($\Phi(2) = 0.9772$ and $\Phi(-1) = 0.1587$) confirms the Empirical Rule estimate is safely above $0.80$.
      $$P(-1 < Z < 2) = 0.9772 - 0.1587 = 0.8185 > 0.80$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** The interval $(44, 62)$ spans from $-1\sigma$ to $+2\sigma$, containing approximately $34\% + 47.5\% = 81.5\%$ (more precisely $81.85\%$) of the distribution, which exceeds $0.80$.
      * **Trap (B) — Averaging $68\%$ and $95\%$? No, Confusing One-Sided Tail with Two-Sided Band:** Students who mistakenly take $68\%$ as the full probability or subtract tails twice underestimate the asymmetric $(-1\sigma, +2\sigma)$ area.
      * **Trap (D) — Thinking Exact Parameters Are Missing:** A normal distribution is *completely* specified by its mean ($\mu = 50$) and standard deviation ($\sigma = 6$), so $P(44 < X < 62)$ has a single exact numerical value.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2h-q5"
    questionNumber: 5
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "C"
    domain: "Algebra / Arithmetic"
    skill: "Exponential Growth & Logarithmic Bounds"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$3^a = 5^b = 15^c = k \\implies 3 = k^{1/a},\\; 5 = k^{1/b},\\; 15 = k^{1/c}$"
      - "$k^{1/a} \\cdot k^{1/b} = k^{1/a + 1/b} = k^{1/c} \\implies \\dfrac{1}{a} + \\dfrac{1}{b} = \\dfrac{1}{c}$"
    heuristic: "Whenever an exponential equation equates distinct prime powers ($3^a = 5^b = 15^c$), set the common value equal to $k$, rewrite each base as $k^{1/\\text{exponent}}$, and exploit the multiplicative relationship among the bases ($3 \\times 5 = 15$)."
    actionStep: "Drill Exponential Chain items of the form $p^a = q^b = (pq)^c$ by setting all three terms equal to $k$ and equating exponents via $k^{1/a + 1/b} = k^{1/c}$."
    quantComparison:
      quantityA: "$\\dfrac{1}{a} + \\dfrac{1}{b}$"
      quantityB: "$\\dfrac{1}{c}$"
    prompt: "$3^a = 5^b = 15^c$, where $a, b, c$ are positive real numbers."
    explanation: |
      ### Takeoff
      Notice the multiplicative link among the bases: $3 \times 5 = 15$. Setting all three equal exponential expressions to a single positive constant $k > 1$ lets us express $3$, $5$, and $15$ as powers of $k$ with exponents $\frac{1}{a}$, $\frac{1}{b}$, and $\frac{1}{c}$.

      :::tabs
      == tab: Common-Constant (k) Exponent Method
      :::derivation
      == step: Set All Three Exponential Expressions Equal to k
      -- why: Because $a, b, c > 0$ and the bases exceed $1$, the common value $k$ satisfies $k > 1$.
      $$3^a = 5^b = 15^c = k > 1$$

      == step: Isolate Each Base by Raising Both Sides to Reciprocal Powers
      -- why: Raising $3^a = k$ to the $\frac{1}{a}$ power expresses $3$ as a power of $k$, and similarly for $5$ and $15$.
      $$3 = k^{1/a}, \qquad 5 = k^{1/b}, \qquad 15 = k^{1/c}$$

      == step: Substitute into 3 × 5 = 15 and Equate Exponents
      -- why: Multiply $k^{1/a}$ and $k^{1/b}$ using the product rule $k^x \cdot k^y = k^{x+y}$, then equate exponents since $k > 1$.
      $$3 \times 5 = 15 \implies k^{1/a} \cdot k^{1/b} = k^{1/c} \implies k^{1/a + 1/b} = k^{1/c}$$
      $$\frac{1}{a} + \frac{1}{b} = \frac{1}{c}$$

      == step: Compare Quantity A and Quantity B
      -- why: Quantity A ($\frac{1}{a} + \frac{1}{b}$) equals Quantity B ($\frac{1}{c}$) for all valid positive real numbers $a, b, c$.
      $$\text{Quantity A} = \text{Quantity B}$$
      [[ans]]Correct Answer: (C) The two quantities are equal.[[/ans]]
      :::

      == tab: Convenient-Value Plug-In (Set Common Value = 15)
      :::derivation
      == step: Choose c = 1 So the Common Value Equals 15
      -- why: Setting $15^c = 15$ gives $c = 1$, $a = \log_3 15 = 1 + \log_3 5$, and $b = \log_5 15 = 1 + \log_5 3$.
      $$\frac{1}{a} + \frac{1}{b} = \frac{1}{\log_3 15} + \frac{1}{\log_5 15} = \log_{15} 3 + \log_{15} 5 = \log_{15}(15) = 1 = \frac{1}{c}$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Rewriting $3 = k^{1/a}$, $5 = k^{1/b}$, and $15 = k^{1/c}$ turns $3 \times 5 = 15$ directly into $\frac{1}{a} + \frac{1}{b} = \frac{1}{c}$.
      * **Trap (D) — "Three Unknowns and Two Equations":** While $a$, $b$, and $c$ are not individually fixed, the specific symmetric combination $\frac{1}{a} + \frac{1}{b} - \frac{1}{c}$ is identically zero for every valid triple $(a, b, c)$.
      * **Trap (A) / Trap (B) — Confusing $a + b = c$ with $\frac{1}{a} + \frac{1}{b} = \frac{1}{c}$:** Adding $a + b$ instead of their reciprocals reverses the relationship (in fact, $c$ is smaller than both $a$ and $b$, making $\frac{1}{c}$ equal to the sum of the two smaller reciprocals).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2h-q6"
    questionNumber: 6
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Arithmetic"
    skill: "Factorials & Trailing Zeros"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$12^k = (2^2 \\cdot 3)^k = 2^{2k} \\cdot 3^k$"
      - "$v_p(n!) = \\sum_{i \\ge 1} \\left\\lfloor \\dfrac{n}{p^i} \\right\\rfloor$"
    heuristic: "When finding the highest power of a composite base ($12^k$) dividing $n!$, factor the base into primes ($12^k = 2^{2k} \\cdot 3^k$), count total factors of each prime in $n!$ via Legendre's formula, and take the smaller resulting bound on $k$."
    actionStep: "Drill Highest-Power-in-Factorial problems with composite divisors ($12^k$, $18^k$, $24^k$) by dividing the exponent of each prime $p$ in $n!$ by its multiplicity in the divisor and taking the minimum."
    prompt: "What is the greatest integer $k$ such that $12^k$ divides $30!$?"
    explanation: |
      ### Takeoff
      Because $12$ is composite ($12 = 2^2 \cdot 3$), building each factor of $12$ requires **two** factors of $2$ and **one** factor of $3$. Count the total available factors of $2$ and $3$ inside $30!$ using Legendre's floor-sum formula, and determine the bottleneck prime.

      :::tabs
      == tab: Prime-Factorization & Legendre's Formula
      :::derivation
      == step: Decompose 12^k into Prime Powers
      -- why: For $12^k$ to divide $30!$, $30!$ must contain at least $2k$ factors of $2$ and at least $k$ factors of $3$.
      $$12^k = (2^2 \cdot 3)^k = 2^{2k} \cdot 3^k$$

      == step: Count Factors of 2 in 30! (v₂(30!))
      -- why: Sum $\lfloor 30 / 2^i \rfloor$ across all powers $2^i \le 30$ ($2, 4, 8, 16$) to count every factor of $2$ contributed by multiples of $2, 4, 8,$ and $16$.
      $$v_2(30!) = \left\lfloor \frac{30}{2} \right\rfloor + \left\lfloor \frac{30}{4} \right\rfloor + \left\lfloor \frac{30}{8} \right\rfloor + \left\lfloor \frac{30}{16} \right\rfloor = 15 + 7 + 3 + 1 = 26$$
      $$2k \le 26 \implies k \le 13$$

      == step: Count Factors of 3 in 30! (v₃(30!))
      -- why: Sum $\lfloor 30 / 3^i \rfloor$ across all powers $3^i \le 30$ ($3, 9, 27$).
      $$v_3(30!) = \left\lfloor \frac{30}{3} \right\rfloor + \left\lfloor \frac{30}{9} \right\rfloor + \left\lfloor \frac{30}{27} \right\rfloor = 10 + 3 + 1 = 14$$
      $$k \le 14$$

      == step: Take the Limiting (Minimum) Constraint on k
      -- why: We can assemble at most $\min(13, 14) = 13$ complete copies of $2^2 \cdot 3 = 12$ (leaving one leftover factor of $3$).
      $$k_{\max} = \min(13, 14) = 13$$
      [[ans]]Correct Answer: (B) $13$[[/ans]]
      :::

      == tab: Explicit Multiple Tally Check
      :::derivation
      == step: Tally Multiples of 3 and Multiples of 2 Quickly
      -- why: Multiples of $3$ up to $30$: ten multiples ($3,6,\dots,30$), three multiples of $9$ ($9,18,27$), and one multiple of $27$ ($27$) $\implies 10 + 3 + 1 = 14$ threes. Multiples of $2$ up to $30$: $15 + 7 + 3 + 1 = 26$ twos $\implies \lfloor 26/2 \rfloor = 13$ pairs of twos.
      $$\min(13, 14) = 13$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** $30!$ has prime factor powers $2^{26} \cdot 3^{14} \cdots$, which yields $\lfloor 26/2 \rfloor = 13$ pairs of $2$s and $14$ copies of $3$, capping $k$ at $\min(13, 14) = 13$.
      * **Trap (C) — Checking Only the Largest Prime Factor ($14$):** Assuming the largest prime factor ($3$) is always the bottleneck gives $k = 14$, forgetting that $12$ requires *two* factors of $2$ per copy ($2 \times 14 = 28 > 26$ twos available).
      * **Trap (D) — Forgetting to Halve the Exponent of $2$ ($26$):** Reporting $v_2(30!) = 26$ directly forgets that $12^k$ uses $2^{2k}$, not $2^k$.
    options:
      - id: "A"
        text: "$12$"
      - id: "B"
        text: "$13$"
      - id: "C"
        text: "$14$"
      - id: "D"
        text: "$26$"
      - id: "E"
        text: "$28$"

  - id: "gre-t1-q2h-q7"
    questionNumber: 7
    questionType: "MC"
    layout: "single"
    correctAnswer: "E"
    domain: "Algebra"
    skill: "Functions & Recursive Sequences"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a_1 = 2,\\; a_2 = -1,\\; a_3 = \\dfrac{1}{2},\\; a_4 = 2 \\implies \\text{period } T = 3$"
      - "$a_n = a_{r} \\text{ where } r \\equiv n \\pmod{3} \\quad (r \\in \\{1, 2, 3\\})$"
    heuristic: "Whenever a GRE question asks for a large term ($a_{100}$) of a nonlinear recursive sequence, compute the first 4–5 terms explicitly to uncover a short repeating cycle, then reduce the target index modulo the cycle length."
    actionStep: "Drill Periodic Sequence items by generating terms until $a_{T+1} = a_1$, recording the exact period $T$, and finding the remainder of the target index divided by $T$."
    prompt: "A sequence is defined by $a_1 = 2$ and $a_{n+1} = \\dfrac{1}{1 - a_n}$ for all integers $n \\ge 1$. What is the value of $a_{100}$?"
    explanation: |
      ### Takeoff
      No GRE question requires $99$ manual substitutions. Compute the first few terms of the recurrence $a_{n+1} = \dfrac{1}{1 - a_n}$ starting from $a_1 = 2$ until a term repeats, revealing the sequence's exact cycle length.

      :::tabs
      == tab: Cycle Discovery & Modular Indexing
      :::derivation
      == step: Compute the First Four Terms Explicitly
      -- why: Substitute each term into $a_{n+1} = \frac{1}{1 - a_n}$ until the starting value $a_1 = 2$ reappears.
      $$a_1 = 2$$
      $$a_2 = \frac{1}{1 - 2} = \frac{1}{-1} = -1$$
      $$a_3 = \frac{1}{1 - (-1)} = \frac{1}{2}$$
      $$a_4 = \frac{1}{1 - \frac{1}{2}} = \frac{1}{\frac{1}{2}} = 2 = a_1$$

      == step: Identify the Cycle Period T = 3
      -- why: Because each term depends solely on the immediately preceding term and $a_4 = a_1$, the sequence repeats the 3-term block $\left(2,\; -1,\; \frac{1}{2}\right)$ indefinitely.
      $$\text{Cycle: } \left(2,\; -1,\; \frac{1}{2}\right) \text{ of length } 3$$

      == step: Reduce Index 100 Modulo 3
      -- why: Divide $100$ by the cycle length $3$: $100 = 3(33) + 1$, leaving a remainder of $1$, which corresponds to the $1\text{st}$ term of the cycle ($a_1$).
      $$100 = 3 \times 33 + 1 \implies a_{100} = a_1 = 2$$
      [[ans]]Correct Answer: (E) $2$[[/ans]]
      :::

      == tab: Cycle Position Table Check
      :::derivation
      == step: Verify Residue Classes Mod 3
      -- why: Indices $n \equiv 1 \pmod 3$ ($1, 4, 7, \dots, 97, 100$) all equal $2$; indices $n \equiv 2 \pmod 3$ ($2, 5, \dots, 98$) equal $-1$; indices $n \equiv 0 \pmod 3$ ($3, 6, \dots, 99$) equal $\frac{1}{2}$.
      $$99 \text{ is divisible by } 3 \implies a_{99} = a_3 = \frac{1}{2} \implies a_{100} = a_1 = 2$$
      [[ans]]Correct Answer: (E)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (E) is Correct:** The sequence cycles with period $3$ through $(2, -1, \frac{1}{2})$, and since $100 = 3(33) + 1$, $a_{100} = a_1 = 2$.
      * **Trap (A) — Off-by-One Remainder ($-1$):** Confusing $100 \equiv 1 \pmod 3$ with the second term $a_2 = -1$ (or starting indexing at $a_0$) lands on $-1$.
      * **Trap (C) — Off-by-One Multiple of 3 ($\frac{1}{2}$):** Using $a_{99} = \frac{1}{2}$ instead of advancing one final step to $a_{100} = 2$ gives $\frac{1}{2}$.
    options:
      - id: "A"
        text: "$-1$"
      - id: "B"
        text: "$0$"
      - id: "C"
        text: "$\\dfrac{1}{2}$"
      - id: "D"
        text: "$1$"
      - id: "E"
        text: "$2$"

  - id: "gre-t1-q2h-q8"
    questionNumber: 8
    questionType: "FR"
    layout: "single"
    correctAnswer: "144"
    domain: "Geometry"
    skill: "3D Solids & Inscribed Spheres"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$V_{\\text{cylinder}} = \\pi r^2 h$"
      - "$V_{\\text{sphere}} = \\dfrac{4}{3}\\pi r^3$"
      - "$V_{\\text{empty}} = V_{\\text{cylinder}} - V_{\\text{sphere}} = \\dfrac{1}{3}V_{\\text{cylinder}} \\text{ (when } h = 2r\\text{)}$"
    heuristic: "Notice that a sphere of radius $r$ has diameter $2r = 12 = h$, so it fits snugly inside the cylinder—Archimedes' ratio tells you immediately that an inscribed sphere fills exactly $\\frac{2}{3}$ of the cylinder's volume, leaving $\\frac{1}{3}$ for water."
    actionStep: "Drill 3D Inscribed Solid Numeric Entry items by checking whether $h = 2r$ (so $V_{\\text{water}} = \\frac{1}{3}\\pi r^2 h$) and verifying whether the prompt asks you to divide by $\\pi$."
    prompt: "A right circular cylinder has height $12$ and base radius $6$. If a solid sphere of radius $6$ is placed inside the cylinder and the remaining empty space is filled with water, what is the volume of the water, divided by $\\pi$?"
    explanation: |
      ### Takeoff
      A sphere of radius $r = 6$ has diameter $2r = 12$, which matches the cylinder's height $h = 12$ and base diameter $2r = 12$, so the entire sphere fits cleanly inside the cylinder. Subtract the sphere's volume from the cylinder's volume, then divide by $\pi$ as requested.

      :::tabs
      == tab: Standard Volume Subtraction
      :::derivation
      == step: Calculate the Volume of the Right Circular Cylinder
      -- why: Substitute $r = 6$ and $h = 12$ into $V_{\text{cylinder}} = \pi r^2 h$.
      $$V_{\text{cylinder}} = \pi (6^2)(12) = \pi (36)(12) = 432\pi$$

      == step: Calculate the Volume of the Solid Sphere
      -- why: Substitute $r = 6$ into $V_{\text{sphere}} = \frac{4}{3}\pi r^3$.
      $$V_{\text{sphere}} = \frac{4}{3}\pi (6^3) = \frac{4}{3}\pi (216) = 4\pi (72) = 288\pi$$

      == step: Subtract and Divide by π
      -- why: Subtract the displaced sphere volume from the total cylinder volume to find the water volume, then divide by $\pi$.
      $$V_{\text{water}} = 432\pi - 288\pi = 144\pi$$
      $$\frac{V_{\text{water}}}{\pi} = \frac{144\pi}{\pi} = 144$$
      [[ans]]Correct Answer: 144[[/ans]]
      :::

      == tab: Archimedes' 2/3 Inscribed-Sphere Shortcut
      :::derivation
      == step: Use the Exact Ratio Between a Cylinder and Its Inscribed Sphere
      -- why: Whenever a sphere of radius $r$ is inscribed in a cylinder of height $h = 2r$, $V_{\text{sphere}} = \frac{4}{3}\pi r^3 = \frac{2}{3}(\pi r^2 \cdot 2r) = \frac{2}{3}V_{\text{cylinder}}$, so the remaining water occupies exactly $\frac{1}{3}$ of the cylinder.
      $$V_{\text{water}} = \frac{1}{3}V_{\text{cylinder}} = \frac{1}{3}\pi(6^2)(12) = 144\pi \implies \frac{V_{\text{water}}}{\pi} = 144$$
      [[ans]]Correct Answer: 144[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 144 is Correct:** $V_{\text{cylinder}} = 432\pi$ and $V_{\text{sphere}} = 288\pi$, leaving $144\pi$ of water; dividing by $\pi$ yields the integer $144$.
      * **Trap 288 — Reporting the Sphere's Volume:** Entering $288$ gives the volume of the *sphere* rather than the *remaining water* ($432 - 288 = 144$).
      * **Trap 432 — Reporting the Full Cylinder Volume:** Entering $432$ ignores the space occupied by the solid sphere.
    options: []

  - id: "gre-t1-q2h-q9"
    questionNumber: 9
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Data Analysis"
    skill: "Conditional Probability"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P(A \\mid R) = \\dfrac{P(A \\cap R)}{P(R)} = \\dfrac{P(A)\\,P(R \\mid A)}{P(A)\\,P(R \\mid A) + P(B)\\,P(R \\mid B)}$"
    heuristic: "On two-stage conditional probability ('Given that the drawn ball is red, what is the probability it came from Box A?'), build a 2-branch probability tree, multiply along each branch leading to 'Red', and divide the Box-A red branch by the sum of all red branches."
    actionStep: "Drill Bayes' Theorem / Conditional Probability problems by sketching a two-stage probability tree (Coin -> Box -> Color) and computing $\\frac{\\text{Target Red Branch}}{\\text{All Red Branches}}$."
    prompt: "Box $A$ contains $3$ red and $2$ blue balls; Box $B$ contains $1$ red and $4$ blue balls. A fair coin is tossed: if heads, a ball is drawn at random from Box $A$; if tails, a ball is drawn at random from Box $B$. Given that the drawn ball is red, what is the probability that it came from Box $A$?"
    explanation: |
      ### Takeoff
      The condition *"Given that the drawn ball is red"* restricts the sample space strictly to outcomes in which a red ball is drawn. Compute the joint probability of drawing a red ball via Box $A$ and via Box $B$, then divide the Box $A$ path by the total probability of drawing red.

      :::tabs
      == tab: Probability Tree & Bayes' Rule
      :::derivation
      == step: Compute the Joint Probability of Each Red Path
      -- why: A fair coin selects Box $A$ with probability $\frac{1}{2}$ (where $P(R \mid A) = \frac{3}{5}$) and Box $B$ with probability $\frac{1}{2}$ (where $P(R \mid B) = \frac{1}{5}$).
      $$P(A \cap R) = P(A) \cdot P(R \mid A) = \frac{1}{2} \times \frac{3}{5} = \frac{3}{10}$$
      $$P(B \cap R) = P(B) \cdot P(R \mid B) = \frac{1}{2} \times \frac{1}{5} = \frac{1}{10}$$

      == step: Sum All Paths Leading to a Red Ball
      -- why: By the Law of Total Probability, $P(R)$ equals the sum of the two mutually exclusive red paths.
      $$P(R) = P(A \cap R) + P(B \cap R) = \frac{3}{10} + \frac{1}{10} = \frac{4}{10}$$

      == step: Divide the Box A Red Path by Total Red Probability
      -- why: Apply the conditional probability definition $P(A \mid R) = \frac{P(A \cap R)}{P(R)}$.
      $$P(A \mid R) = \frac{3/10}{4/10} = \frac{3}{4}$$
      [[ans]]Correct Answer: (D) $\dfrac{3}{4}$[[/ans]]
      :::

      == tab: Equal-Size Box Ratio Shortcut
      :::derivation
      == step: Compare Red Counts Directly Because Both Boxes Have 5 Balls and Equal Coin Weight
      -- why: Since $P(A) = P(B) = \frac{1}{2}$ and both boxes hold $5$ balls ($3$ red in $A$ vs. $1$ red in $B$), all $10$ equally likely ball slots consist of $3$ red balls from Box $A$ and $1$ red ball from Box $B$.
      $$P(A \mid R) = \frac{3\text{ red in }A}{3\text{ red in }A + 1\text{ red in }B} = \frac{3}{4}$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Out of the $\frac{4}{10}$ total probability of drawing red, $\frac{3}{10}$ comes from Box $A$, giving $\frac{3/10}{4/10} = \frac{3}{4}$.
      * **Trap (A) — Unconditional Joint Probability ($\frac{3}{10}$):** Computing $\frac{1}{2} \times \frac{3}{5} = \frac{3}{10}$ gives $P(A \cap R)$ rather than the conditional probability $P(A \mid R)$, forgetting to divide by $P(R) = \frac{4}{10}$.
      * **Trap (C) — Ignoring Box B's Red Ball ($\frac{3}{5}$):** Reporting $P(R \mid A) = \frac{3}{5}$ reverses the conditioning direction (*probability of red given Box A* instead of *probability of Box A given red*).
    options:
      - id: "A"
        text: "$\\dfrac{3}{10}$"
      - id: "B"
        text: "$\\dfrac{1}{2}$"
      - id: "C"
        text: "$\\dfrac{3}{5}$"
      - id: "D"
        text: "$\\dfrac{3}{4}$"
      - id: "E"
        text: "$\\dfrac{4}{5}$"

  - id: "gre-t1-q2h-q10"
    questionNumber: 10
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["A", "C"]
    domain: "Algebra"
    skill: "Roots of Polynomials & Vieta's Relations"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x^2 - (r + s)x + rs = 0 \\implies r + s = 7,\\; rs = 9$"
      - "$r^2 + s^2 = (r + s)^2 - 2rs$"
      - "$r^3 + s^3 = (r + s)^3 - 3rs(r + s)$"
    heuristic: "Never use the quadratic formula to find messy irrational roots ($\\frac{7 \\pm \\sqrt{13}}{2}$) when evaluating symmetric expressions in $r$ and $s$—extract $r + s = -b/a$ and $rs = c/a$ via Vieta's formulas and rewrite each target expression in terms of $(r + s)$ and $rs$."
    actionStep: "Drill Symmetric Root Identities ($r^2 + s^2$, $\\frac{1}{r} + \\frac{1}{s}$, $r^3 + s^3$) using Vieta's formulas so you never waste time expanding radical roots."
    prompt: |
      Select **all** answer choices that apply.

      If $r$ and $s$ are the distinct roots of $x^2 - 7x + 9 = 0$, which of the following values are integers?
    explanation: |
      ### Takeoff
      Because the discriminant $\Delta = (-7)^2 - 4(1)(9) = 13$ is not a perfect square, the individual roots $r$ and $s$ are irrational. Rather than solving for $r$ and $s$ individually, read off their **sum** and **product** directly from the coefficients of $x^2 - 7x + 9 = 0$ via Vieta's relations.

      :::tabs
      == tab: Vieta's Relations & Symmetric Identities
      :::derivation
      == step: Extract Sum (r + s) and Product (rs) from x² − 7x + 9 = 0
      -- why: For a monic quadratic $x^2 + bx + c = 0$, the sum of the roots is $-b$ and the product of the roots is $c$.
      $$r + s = 7, \qquad rs = 9$$

      == step: Evaluate Choice A (r² + s²)
      -- why: Rewrite $r^2 + s^2$ using $(r + s)^2 = r^2 + 2rs + s^2$.
      $$r^2 + s^2 = (r + s)^2 - 2rs = 7^2 - 2(9) = 49 - 18 = 31 \in \mathbb{Z} \quad \checkmark$$

      == step: Evaluate Choice B (1/r + 1/s)
      -- why: Combine over the common denominator $rs$ and substitute $r + s = 7$ and $rs = 9$.
      $$\frac{1}{r} + \frac{1}{s} = \frac{r + s}{rs} = \frac{7}{9} \notin \mathbb{Z} \quad \times$$

      == step: Evaluate Choice C (r³ + s³)
      -- why: Rewrite $r^3 + s^3$ using $(r + s)^3 = r^3 + 3rs(r + s) + s^3$ (or note that any integer polynomial symmetric in $r, s$ is an integer polynomial in $r+s$ and $rs$).
      $$r^3 + s^3 = (r + s)^3 - 3rs(r + s) = 7^3 - 3(9)(7) = 343 - 189 = 154 \in \mathbb{Z} \quad \checkmark$$
      [[ans]]Correct Answers: (A) $r^2 + s^2$ and (C) $r^3 + s^3$[[/ans]]
      :::

      == tab: Newton's Sum Recurrence Shortcut
      :::derivation
      == step: Use r² = 7r − 9 and s² = 7s − 9 Directly
      -- why: Since $r$ and $s$ satisfy $x^2 = 7x - 9$, summing $r^2 + s^2 = 7(r + s) - 18 = 49 - 18 = 31$, and multiplying by $x$ gives $r^3 + s^3 = 7(r^2 + s^2) - 9(r + s) = 7(31) - 9(7) = 217 - 63 = 154$.
      [[ans]]Correct Answers: (A) and (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) and (C) are Correct:** Both $r^2 + s^2 = 31$ and $r^3 + s^3 = 154$ evaluate to exact integers even though $r$ and $s$ themselves are irrational.
      * **Trap (B) — Non-Integer Rational Sum ($\frac{7}{9}$):** Because $rs = 9$ does not divide $r + s = 7$, $\frac{1}{r} + \frac{1}{s} = \frac{7}{9}$ is a non-integer fraction.
      * **Trap — Assuming Irrational Roots Cannot Yield Integer Power Sums:** Students who compute $r, s = \frac{7 \pm \sqrt{13}}{2}$ and assume $\sqrt{13}$ survives in $r^2 + s^2$ or $r^3 + s^3$ overlook that conjugate radical terms cancel completely in every symmetric power sum.
    options:
      - id: "A"
        text: "$r^2 + s^2$"
      - id: "B"
        text: "$\\dfrac{1}{r} + \\dfrac{1}{s}$"
      - id: "C"
        text: "$r^3 + s^3$"

  - id: "gre-t1-q2h-q11"
    questionNumber: 11
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Analysis"
    skill: "Data Interpretation (Net Allocations)"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Net Direct Funding} = (\\text{Gross Funding}) \\times (1 - \\text{Overhead Deduction Rate})$"
    heuristic: "Use the complement percentage ($1 - \\text{Overhead Rate}$) directly to compute net funding in one multiplication per row, and watch the table's unit header ('&dollar;$ in thousands') so you convert &dollar;$880\\text{k}$ to &dollar;$880,000$."
    actionStep: "Drill Multi-Step Data Interpretation table problems by reading every table footnote and unit header ('in thousands') before performing percentage deductions."
    stimulus: |
      **Alden University External Research Grants Awarded by Division (2025)**

      | **Division** | **Number of Grants Awarded** | **Gross Funding (&dollar;$ in thousands)** | **Indirect Overhead Deduction Rate** | **Median Gross Award (&dollar;$ in thousands)** |
      | :--- | :---: | :---: | :---: | :---: |
      | Engineering | $16$ | &dollar;$4,800$ | $25\%$ | &dollar;$260$ |
      | Physical Sciences | $12$ | &dollar;$3,000$ | $20\%$ | &dollar;$250$ |
      | Life Sciences | $20$ | &dollar;$6,400$ | $30\%$ | &dollar;$290$ |
      | Social Sciences | $15$ | &dollar;$1,800$ | $15\%$ | &dollar;$125$ |
      | **Total / All** | $\mathbf{63}$ | **&dollar;$16,000$** | — | — |

      *Note: For each grant, **net direct funding** equals gross funding minus the university's indirect overhead deduction.*
    prompt: "What is the difference between the total net direct funding received by the Life Sciences division and the total net direct funding received by the Engineering division?"
    explanation: |
      ### Takeoff
      Per the table note, **net direct funding** equals gross funding minus the indirect overhead deduction—or equivalently, $\text{Gross Funding} \times (1 - \text{Overhead Rate})$. Calculate net direct funding for **Life Sciences** and **Engineering** in thousands of dollars, subtract, and convert to full dollars.

      :::tabs
      == tab: Complement-Rate Multiplication
      :::derivation
      == step: Calculate Life Sciences Net Direct Funding
      -- why: Life Sciences received &dollar;$6,400$ thousand gross funding with a $30\%$ overhead deduction, leaving $100\% - 30\% = 70\%$ as net direct funding.
      $$\text{Net}_{\text{Life}} = 0.70 \times 6,400 = 4,480\text{ (thousand dollars)}$$

      == step: Calculate Engineering Net Direct Funding
      -- why: Engineering received &dollar;$4,800$ thousand gross funding with a $25\%$ overhead deduction, leaving $100\% - 25\% = 75\%$ as net direct funding.
      $$\text{Net}_{\text{Eng}} = 0.75 \times 4,800 = \frac{3}{4} \times 4,800 = 3,600\text{ (thousand dollars)}$$

      == step: Subtract and Convert from Thousands to Full Dollars
      -- why: Take the difference between Life Sciences and Engineering net direct funding and multiply by $1,000$.
      $$\text{Difference} = 4,480 - 3,600 = 880\text{ thousand} = 880,000$$
      [[ans]]Correct Answer: (B) &dollar;$880,000$[[/ans]]
      :::

      == tab: Overhead-Deduction Subtraction Check
      :::derivation
      == step: Compute Overhead Amounts Directly
      -- why: Life Sciences overhead $= 0.30(6,400) = 1,920 \implies \text{Net} = 6,400 - 1,920 = 4,480$. Engineering overhead $= 0.25(4,800) = 1,200 \implies \text{Net} = 4,800 - 1,200 = 3,600$.
      $$4,480,000 - 3,600,000 = 880,000$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Life Sciences retained $70\% \times 6,400\text{k} = &dollar;$4,480,000$ and Engineering retained $75\% \times 4,800\text{k} = &dollar;$3,600,000$, yielding a difference of &dollar;$880,000$.
      * **Trap (E) — Gross-Funding Difference ($&dollar;$1,600,000$):** Subtracting gross funding directly ($&dollar;$6,400,000 - &dollar;$4,800,000 = &dollar;$1,600,000$) ignores the indirect overhead deduction rates.
      * **Trap (A) — Overhead-Difference Trap ($&dollar;$720,000$):** Subtracting the overhead deductions ($&dollar;$1,920,000 - &dollar;$1,200,000 = &dollar;$720,000$) computes the difference in *overhead deducted* rather than *net direct funding received*.
    options:
      - id: "A"
        text: "&dollar;$720,000$"
      - id: "B"
        text: "&dollar;$880,000$"
      - id: "C"
        text: "&dollar;$1,120,000$"
      - id: "D"
        text: "&dollar;$1,200,000$"
      - id: "E"
        text: "&dollar;$1,600,000$"

  - id: "gre-t1-q2h-q12"
    questionNumber: 12
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Data Interpretation (Mean vs. Median)"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Mean Gross Award} = \\dfrac{\\text{Gross Funding}}{\\text{Number of Grants Awarded}}$"
    heuristic: "Compare $\\text{Mean} = \\frac{\\text{Gross Funding}}{\\text{Grants}}$ against the table's Median column row-by-row, and watch for ties ($\\text{Mean} = \\text{Median}$ fails 'strictly greater than')."
    actionStep: "Drill Data Interpretation Mean-vs.-Median table problems by computing $\\frac{\\text{Total}}{\\text{Count}}$ for every row and checking strict inequality ($>$ vs. $\\ge$) carefully."
    stimulus: |
      **Alden University External Research Grants Awarded by Division (2025)**

      | **Division** | **Number of Grants Awarded** | **Gross Funding (&dollar;$ in thousands)** | **Indirect Overhead Deduction Rate** | **Median Gross Award (&dollar;$ in thousands)** |
      | :--- | :---: | :---: | :---: | :---: |
      | Engineering | $16$ | &dollar;$4,800$ | $25\%$ | &dollar;$260$ |
      | Physical Sciences | $12$ | &dollar;$3,000$ | $20\%$ | &dollar;$250$ |
      | Life Sciences | $20$ | &dollar;$6,400$ | $30\%$ | &dollar;$290$ |
      | Social Sciences | $15$ | &dollar;$1,800$ | $15\%$ | &dollar;$125$ |
      | **Total / All** | $\mathbf{63}$ | **&dollar;$16,000$** | — | — |

      *Note: For each grant, **net direct funding** equals gross funding minus the university's indirect overhead deduction.*
    prompt: "For how many of the four divisions is the arithmetic mean gross award per grant strictly greater than the median gross award per grant?"
    explanation: |
      ### Takeoff
      For each of the four divisions, compute the **arithmetic mean gross award per grant** by dividing **Gross Funding** by **Number of Grants Awarded** (both in thousands of dollars), and test whether $\text{Mean} > \text{Median}$ strictly.

      :::tabs
      == tab: Row-by-Row Mean vs. Median Comparison
      :::derivation
      == step: Check Engineering and Physical Sciences
      -- why: Divide Gross Funding by Number of Grants Awarded and compare against the Median column.
      $$\text{Engineering Mean} = \frac{4,800}{16} = 300\text{k} > 260\text{k (Median)} \quad \checkmark$$
      $$\text{Physical Sciences Mean} = \frac{3,000}{12} = 250\text{k} = 250\text{k (Median)} \quad \times \text{ (equal, not strictly greater)}$$

      == step: Check Life Sciences and Social Sciences
      -- why: Compute the remaining two division means and compare with their respective medians.
      $$\text{Life Sciences Mean} = \frac{6,400}{20} = 320\text{k} > 290\text{k (Median)} \quad \checkmark$$
      $$\text{Social Sciences Mean} = \frac{1,800}{15} = 120\text{k} < 125\text{k (Median)} \quad \times$$

      == step: Count Divisions Satisfying Mean > Median Strictly
      -- why: Only Engineering ($300\text{k} > 260\text{k}$) and Life Sciences ($320\text{k} > 290\text{k}$) satisfy the strict inequality.
      $$\text{Count} = 2\text{ divisions}$$
      [[ans]]Correct Answer: (C) $2$[[/ans]]
      :::

      == tab: Quick Multiplication Check (Mean × Count vs. Gross)
      :::derivation
      == step: Compare Gross Funding Against (Median × Number of Grants)
      -- why: $\frac{\text{Gross}}{N} > \text{Median}$ is equivalent to $\text{Gross} > N \times \text{Median}$, avoiding division altogether: Engineering ($4800 > 16 \times 260 = 4160$, $\checkmark$), Physical Sciences ($3000 = 12 \times 250 = 3000$, $\times$), Life Sciences ($6400 > 20 \times 290 = 5800$, $\checkmark$), Social Sciences ($1800 < 15 \times 125 = 1875$, $\times$).
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Exactly $2$ divisions—Engineering (&dollar;$300\text{k} > &dollar;$260\text{k}$) and Life Sciences (&dollar;$320\text{k} > &dollar;$290\text{k}$)—have a mean gross award strictly greater than their median gross award.
      * **Trap (D) — Counting the Physical Sciences Tie ($3$):** For Physical Sciences, $\frac{3,000}{12} = &dollar;$250\text{k}$ equals the median (&dollar;$250\text{k}$); counting a tie violates *"strictly greater than."*
      * **Trap — Applying the Overhead Rate First:** The question asks about **gross** award per grant, not net direct award—multiplying by $(1 - \text{overhead rate})$ before dividing is unnecessary (though scaling both mean and median by the same positive factor would preserve the inequality anyway).
    options:
      - id: "A"
        text: "$0$"
      - id: "B"
        text: "$1$"
      - id: "C"
        text: "$2$"
      - id: "D"
        text: "$3$"
      - id: "E"
        text: "$4$"

  - id: "gre-t1-q2h-q13"
    questionNumber: 13
    questionType: "MS"
    layout: "split"
    minSelections: 1
    correctAnswer: ["A", "B"]
    domain: "Data Analysis"
    skill: "Data Interpretation (Multi-Select)"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Overall Overhead Rate} = \\dfrac{\\sum (\\text{Gross Funding}_i \\times \\text{Rate}_i)}{\\sum \\text{Gross Funding}_i}$"
      - "$\\text{Even } N \\implies \\text{upper } N/2 \\text{ ordered values are each } \\ge \\text{Median}$"
    heuristic: "On Data Interpretation 'must be true' Multi-Select items, test weighted totals directly rather than averaging rates (Statement A), apply exact order-statistic rules for medians (Statement B), and construct a valid counterexample with extreme outliers to falsify universal claims about every individual grant (Statement C)."
    actionStep: "Drill Hard Data Interpretation Multi-Select items by separating aggregate totals and median order-statistics (which must hold) from individual-value claims (which fail whenever extreme outliers are allowed)."
    stimulus: |
      **Alden University External Research Grants Awarded by Division (2025)**

      | **Division** | **Number of Grants Awarded** | **Gross Funding (&dollar;$ in thousands)** | **Indirect Overhead Deduction Rate** | **Median Gross Award (&dollar;$ in thousands)** |
      | :--- | :---: | :---: | :---: | :---: |
      | Engineering | $16$ | &dollar;$4,800$ | $25\%$ | &dollar;$260$ |
      | Physical Sciences | $12$ | &dollar;$3,000$ | $20\%$ | &dollar;$250$ |
      | Life Sciences | $20$ | &dollar;$6,400$ | $30\%$ | &dollar;$290$ |
      | Social Sciences | $15$ | &dollar;$1,800$ | $15\%$ | &dollar;$125$ |
      | **Total / All** | $\mathbf{63}$ | **&dollar;$16,000$** | — | — |

      *Note: For each grant, **net direct funding** equals gross funding minus the university's indirect overhead deduction.*
    prompt: |
      Consider each of the choices separately and select **all** that apply.

      Which of the following statements must be true based on the data in the table?
    explanation: |
      ### Takeoff
      Evaluate each statement independently under the strict **"must be true"** standard: a statement holds only if it follows mathematically from the table for *every* possible distribution of individual grant amounts consistent with the division counts, totals, and medians.

      :::tabs
      == tab: Statement-by-Statement Proof
      :::derivation
      == step: Verify Statement A (Overall Indirect Overhead Deduction Rate < 25%)
      -- why: Compute total overhead deducted across all four divisions (in thousands of dollars) and compare it to $25\%$ of total gross funding ($0.25 \times 16,000 = 4,000$).
      $$\text{Total Overhead} = 0.25(4,800) + 0.20(3,000) + 0.30(6,400) + 0.15(1,800)$$
      $$= 1,200 + 600 + 1,920 + 270 = 3,990\text{ (thousand dollars)}$$
      $$\text{Overall Rate} = \frac{3,990}{16,000} = 0.249375 = 24.9375\% < 25\% \quad \checkmark$$

      == step: Verify Statement B (At Least 6 Physical Sciences Grants ≥ $250,000)
      -- why: Physical Sciences has $12$ grants (an even count) with median &dollar;$250,000$. Ordering the $12$ awards from smallest to largest ($x_1 \le x_2 \le \dots \le x_{12}$), the median is $\frac{x_6 + x_7}{2} = 250\text{k}$. Since $x_6 \le x_7$, we must have $x_7 \ge 250\text{k}$, forcing all $6$ grants $x_7, x_8, \dots, x_{12}$ to be $\ge &dollar;$250,000$.
      $$\frac{x_6 + x_7}{2} = 250\text{k} \text{ and } x_6 \le x_7 \implies x_7 \ge 250\text{k} \implies x_7, \dots, x_{12} \ge &dollar;$250,000 \quad \checkmark$$

      == step: Falsify Statement C (Every Life Sciences Grant > Every Social Sciences Grant)
      -- why: The table gives only totals, counts, and medians—not minimums or maximums. Life Sciences could include one tiny grant of &dollar;$10,000$ (compensated by larger grants so the $20$ awards still sum to &dollar;$6,400\text{k}$ with median &dollar;$290\text{k}$), while Social Sciences has grants $\ge &dollar;$125,000$.
      $$\text{Counterexample: } \min(\text{Life Sciences}) = &dollar;$10\text{k} < \max(\text{Social Sciences}) \ge &dollar;$125\text{k} \quad \times$$
      [[ans]]Correct Answers: (A) and (B)[[/ans]]
      :::

      == tab: Quick Weighted-Deviation Shortcut for Statement A
      :::derivation
      == step: Compare Funding Above 25% Against Funding Below 25%
      -- why: Engineering is right at $25\%$ ($0$ net deviation); Life Sciences is $+5\%$ above $25\%$ on &dollar;$6,400\text{k}$ ($+320\text{k}$), while Physical Sciences is $-5\%$ on &dollar;$3,000\text{k}$ ($-150\text{k}$) and Social Sciences is $-10\%$ on &dollar;$1,800\text{k}$ ($-180\text{k}$). Net deviation $= +320 - 150 - 180 = -10\text{k} < 0$, proving the weighted average is strictly below $25\%$.
      [[ans]]Correct Answers: (A) and (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** Total overhead is &dollar;$3,990\text{k}$, just &dollar;$10\text{k}$ below $25\%$ of &dollar;$16,000\text{k}$ (&dollar;$4,000\text{k}$), yielding $24.94\% < 25\%$. (Taking the unweighted average $\frac{25 + 20 + 30 + 15}{4} = 22.5\%$ gets the right inequality by coincidence, but always compute the funding-weighted rate!)
      * **Why (B) is Correct:** In any sorted list of $2m = 12$ numbers with median $M$, at least the top $m = 6$ numbers must be $\ge M$ (and at least the bottom $6$ must be $\le M$).
      * **Trap (C) — Confusing Higher Median/Mean with Non-Overlapping Distributions:** Having a higher median (&dollar;$290\text{k}$ vs. &dollar;$125\text{k}$) does not prevent a single low outlier in Life Sciences from falling below grants in Social Sciences.
    options:
      - id: "A"
        text: "Across all $63$ grants awarded in 2025, the overall indirect overhead deduction rate was less than $25\\%$."
      - id: "B"
        text: "In the Physical Sciences division, at least $6$ grants had a gross award of &dollar;$250,000$ or more."
      - id: "C"
        text: "Every grant awarded in the Life Sciences division had a gross award greater than every grant awarded in the Social Sciences division."

  - id: "gre-t1-q2h-q14"
    questionNumber: 14
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Geometry"
    skill: "Circles, Sectors & Shaded Regions"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Area}(Q_A \\cap Q_C) = \\text{Area}(Q_A) + \\text{Area}(Q_C) - \\text{Area}(Q_A \\cup Q_C)$"
      - "$A_{\\text{quarter-circle}} = \\dfrac{1}{4}\\pi r^2$"
    heuristic: "When two symmetric shapes ($Q_A$ and $Q_C$) completely cover a known region ($Q_A \\cup Q_C = \\text{Square } ABCD$), find their lens-shaped overlap immediately via Inclusion-Exclusion: $\\text{Overlap} = \\text{Area}(Q_A) + \\text{Area}(Q_C) - \\text{Area}(\\text{Square})$."
    actionStep: "Drill Shaded-Region Overlap Geometry problems by checking whether the two sectors cover the entire bounding square so Inclusion-Exclusion gives the overlap in one line."
    prompt: "Square $ABCD$ has side length $6$. Two quarter-circles of radius $6$ are drawn inside the square, one centered at vertex $A$ and the other centered at vertex $C$. What is the area of the region inside square $ABCD$ that lies inside **both** quarter-circles?"
    explanation: |
      ### Takeoff
      Because vertices $A$ and $C$ are opposite corners of square $ABCD$ and each quarter-circle has radius $6$ equal to the square's side length, both quarter-circles pass through vertices $B$ and $D$, and together their union covers the **entire square**. Apply Inclusion-Exclusion directly over square $ABCD$.

      :::tabs
      == tab: Inclusion-Exclusion Area Method
      :::derivation
      == step: Compute the Area of Each Quarter-Circle and the Square
      -- why: Each quarter-circle has radius $r = 6$ and central angle $90^\circ$ ($\frac{1}{4}$ of a full circle), while square $ABCD$ has side length $s = 6$.
      $$\text{Area}(Q_A) = \text{Area}(Q_C) = \frac{1}{4}\pi (6^2) = 9\pi$$
      $$\text{Area}(ABCD) = 6^2 = 36$$

      == step: Verify That the Two Quarter-Circles Cover the Entire Square
      -- why: For any point $P(x, y)$ inside $[0, 6] \times [0, 6]$ with $A = (0, 0)$ and $C = (6, 6)$, either $x^2 + y^2 \le 36$ or $(6 - x)^2 + (6 - y)^2 \le 36$, so $Q_A \cup Q_C = ABCD$.
      $$\text{Area}(Q_A \cup Q_C) = \text{Area}(ABCD) = 36$$

      == step: Apply Inclusion-Exclusion to Isolate the Overlap
      -- why: Adding $\text{Area}(Q_A) + \text{Area}(Q_C)$ counts the lens-shaped intersection twice and the rest of the square once; subtracting $\text{Area}(ABCD)$ leaves the exact overlap.
      $$\text{Area}(Q_A \cap Q_C) = \text{Area}(Q_A) + \text{Area}(Q_C) - \text{Area}(ABCD)$$
      $$= 9\pi + 9\pi - 36 = 18\pi - 36$$
      [[ans]]Correct Answer: (B) $18\pi - 36$[[/ans]]
      :::

      == tab: Diagonal Half-Lens Geometric Decomposition
      :::derivation
      == step: Split the Lens Along Diagonal BD
      -- why: Diagonal $BD$ splits the lens into two identical circular segments, each equal to a quarter-circle ($9\pi$) minus right triangle $\triangle ABD$ ($\frac{1}{2} \cdot 6 \cdot 6 = 18$).
      $$\text{Area}(\text{Lens}) = 2 \times (9\pi - 18) = 18\pi - 36$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Two quarter-circles of area $9\pi$ each have combined area $18\pi$; subtracting the square's area $36$ leaves their double-counted intersection $18\pi - 36$.
      * **Trap (A) — Half-Lens Area ($9\pi - 18$):** Computing $9\pi - 18$ gives only *one* circular segment (half of the symmetric lens on one side of diagonal $BD$), forgetting to double it.
      * **Trap (C) — Uncovered Corners Subtraction ($36 - 9\pi$):** Subtracting a single quarter-circle from the square ($36 - 9\pi$) gives the area outside one quarter-circle rather than inside both.
    options:
      - id: "A"
        text: "$9\\pi - 18$"
      - id: "B"
        text: "$18\\pi - 36$"
      - id: "C"
        text: "$36 - 9\\pi$"
      - id: "D"
        text: "$18\\pi - 18$"
      - id: "E"
        text: "$36\\pi - 36$"

  - id: "gre-t1-q2h-q15"
    questionNumber: 15
    questionType: "FR"
    layout: "single"
    correctAnswer: "99"
    domain: "Arithmetic / Data Analysis"
    skill: "Constrained Optimization"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Sum} = n \\times \\mu = 7 \\times 24 = 168$"
      - "$x_1 < x_2 < x_3 < x_4 = 20 < x_5 < x_6 < x_7$"
    heuristic: "To maximize the largest element in a fixed-sum list, minimize every single other element subject to three rules: domain (positive integers $\\ge 1$), distinctness (strictly increasing by $+1$ steps), and median anchor ($x_4 = 20$)."
    actionStep: "Drill Constrained-Optimization Mean/Median problems by laying out all $n$ ordered slots, pinning the median slot first, and filling every remaining slot with its minimum allowed distinct value."
    prompt: "A list consists of $7$ distinct positive integers whose arithmetic mean is $24$. If the median of the $7$ integers is $20$, what is the greatest possible value of the largest integer in the list?"
    explanation: |
      ### Takeoff
      Order the $7$ distinct positive integers from smallest to largest as $x_1 < x_2 < x_3 < x_4 < x_5 < x_6 < x_7$. Because the sum of all $7$ integers is fixed at $7 \times 24 = 168$, maximizing $x_7$ requires **minimizing** each of the first six integers $x_1, \dots, x_6$ while respecting every constraint.

      :::tabs
      == tab: Slot-by-Slot Minimization
      :::derivation
      == step: Compute the Fixed Sum and Pin the Median Slot (x₄)
      -- why: With $7$ ordered numbers, the median is the $4\text{th}$ element ($x_4 = 20$), and the total sum is $7 \times 24 = 168$.
      $$x_1 + x_2 + x_3 + x_4 + x_5 + x_6 + x_7 = 7 \times 24 = 168, \qquad x_4 = 20$$

      == step: Minimize the Three Slots Below the Median (x₁, x₂, x₃)
      -- why: Because all elements must be *distinct positive integers*, the smallest possible values for the first three slots are $1, 2,$ and $3$.
      $$x_1 = 1, \qquad x_2 = 2, \qquad x_3 = 3$$

      == step: Minimize the Two Slots Above the Median (x₅, x₆)
      -- why: Because the integers are distinct and ordered after $x_4 = 20$, $x_5$ must be at least $21$ and $x_6$ must be at least $22$.
      $$x_5 = 21, \qquad x_6 = 22$$

      == step: Subtract the Minimum Sum of x₁..x₆ from 168
      -- why: Subtract the sum of the six minimized integers ($1 + 2 + 3 + 20 + 21 + 22 = 69$) from $168$ to obtain the maximum possible value of $x_7$.
      $$x_7 = 168 - (1 + 2 + 3 + 20 + 21 + 22) = 168 - 69 = 99$$
      [[ans]]Correct Answer: 99[[/ans]]
      :::

      == tab: Balance-Around-Mean Shortcut
      :::derivation
      == step: Balance Negative Deviations Below 24 Against Positive Deviations
      -- why: Deviations from the mean $\mu = 24$ must sum to zero: $(1-24) + (2-24) + (3-24) + (20-24) + (21-24) + (22-24) = -23 - 22 - 21 - 4 - 3 - 2 = -75$, so $x_7$ sits $+75$ above $24$.
      $$x_7 = 24 + 75 = 99$$
      [[ans]]Correct Answer: 99[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 99 is Correct:** The list $\{1, 2, 3, 20, 21, 22, 99\}$ consists of $7$ distinct positive integers with median $20$ and sum $168$ (mean $24$), achieving the unique maximum $x_7 = 99$.
      * **Trap 102 — Forgetting "Distinct" Above the Median:** Setting $x_5 = 20$ and $x_6 = 20$ gives $168 - (1 + 2 + 3 + 20 + 20 + 20) = 102$, violating the requirement that all $7$ integers be *distinct*.
      * **Trap 105 — Allowing Zero or Repeated Low Values:** Setting $x_1 = 0$ (not positive) or $x_1 = x_2 = x_3 = 1$ (not distinct) inflates $x_7$ beyond $99$.
    options: []

---
