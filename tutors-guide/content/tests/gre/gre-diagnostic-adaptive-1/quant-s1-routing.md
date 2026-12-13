---
sectionId: "gre-t1-q1"
sectionTitle: "Quantitative Reasoning - Section 1"
sectionOrder: 3
timeLimit: 1260
questions:
  - id: "gre-t1-q1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "D"
    domain: "Arithmetic"
    skill: "Number Properties & Prime Factorization"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$36 = 2^2 \\cdot 3^2 \\mid n^2 \\implies 2^1 \\cdot 3^1 = 6 \\mid n$"
    heuristic: "On Quantitative Comparison divisibility items involving $n^2$, take the prime factorization of the divisor, halve the exponents to find the minimum prime factors of $n$, and test both the minimum valid value ($n=6$) and a higher multiple ($n=12$)."
    actionStep: "Drill Quantitative Comparison Number Properties items by testing boundary values (minimum valid integer vs. larger multiple) to check whether the relationship can change."
    quantComparison:
      quantityA: "$n$"
      quantityB: "$6$"
    prompt: "$n$ is a positive integer greater than $1$, and $n^2$ is divisible by $36$."
    explanation: |
      ### Takeoff
      We are given that $n$ is a positive integer greater than $1$ and $n^2$ is divisible by $36$. To compare **Quantity A** ($n$) with **Quantity B** ($6$), determine the smallest positive integer $n$ whose square is a multiple of $36$, and check whether larger values of $n$ also satisfy the condition.

      :::tabs
      == tab: Prime Factorization & Case Testing
      :::derivation
      == step: Factor 36 into Primes to Constrain n
      -- why: Every prime factor in $n^2$ appears to an even power, so if $36 = 2^2 \cdot 3^2$ divides $n^2$, then $n$ itself must contain at least one factor of $2$ and one factor of $3$.
      $$36 = 2^2 \cdot 3^2 \mid n^2 \implies 2^1 \cdot 3^1 = 6 \mid n$$

      == step: List Valid Positive Multiples of 6
      -- why: Any positive multiple of $6$ has a square divisible by $36$, and all such values exceed $1$.
      $$n \in \{6, 12, 18, 24, \dots\}$$

      == step: Test Two Valid Cases Against Quantity B (6)
      -- why: In Quantitative Comparison, finding one valid case where $\text{A} = \text{B}$ and another where $\text{A} > \text{B}$ proves that the relationship cannot be determined.
      $$\text{Case 1 } (n = 6): \quad \text{Quantity A} = 6 = \text{Quantity B}$$
      $$\text{Case 2 } (n = 12): \quad \text{Quantity A} = 12 > \text{Quantity B}$$
      [[ans]]Correct Answer: (D) The relationship cannot be determined from the information given.[[/ans]]
      :::

      == tab: Calculator / Quick Check
      :::derivation
      == step: Test Small Squares Directly
      -- why: Check $n^2 \div 36$ for small integers $n > 1$: $n = 2, 3, 4, 5$ give $4, 9, 16, 25$ (none divisible by $36$), while $n = 6 \implies 36 \div 36 = 1$ and $n = 12 \implies 144 \div 36 = 4$.
      $$n = 6 \implies \text{A} = \text{B}, \qquad n = 12 \implies \text{A} > \text{B}$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** The condition $36 \mid n^2$ restricts $n$ to positive multiples of $6$, leaving both $n = 6$ (where $\text{A} = \text{B}$) and $n = 12$ (where $\text{A} > \text{B}$) valid.
      * **Trap (C) — Minimum-Value Tunnel Vision:** Students who find the smallest valid integer ($n = 6$) and immediately pick **(C)** forget that Quantitative Comparison requires checking whether *larger* multiples of $6$ also satisfy the given constraint.
      * **Trap (A) — Misreading "Greater Than 1":** Confusing *"greater than $1$"* with *"greater than $6$"* wrongly excludes $n = 6$.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q1-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "C"
    domain: "Algebra"
    skill: "Quadratic Equations & Roots"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(a)^2 = (b)^2 \\iff a = b \\text{ or } a = -b$"
      - "$(x - a)^2 = x^2 - 2ax + a^2$"
    heuristic: "When both sides of an equation are squared binomials, either take square roots with $\\pm$ ($x - 5 = \\pm(x + 3)$) or expand and cancel the $x^2$ terms—do not assume two solutions exist without checking whether one branch is contradictory."
    actionStep: "Practice solving equations of the form $(x - a)^2 = (x + b)^2$ using both expansion and $\\pm$ square-root cases so you never assume a quadratic-looking equation automatically has two roots."
    quantComparison:
      quantityA: "$x$"
      quantityB: "$1$"
    prompt: "$(x - 5)^2 = (x + 3)^2$"
    explanation: |
      ### Takeoff
      Although $(x - 5)^2 = (x + 3)^2$ looks quadratic at first glance, both sides have identical $x^2$ terms that cancel out—leaving a single linear equation with one unique solution for $x$.

      :::tabs
      == tab: Algebraic Expansion
      :::derivation
      == step: Expand Both Squared Binomials
      -- why: Apply $(a - b)^2 = a^2 - 2ab + b^2$ on the left and $(a + b)^2 = a^2 + 2ab + b^2$ on the right.
      $$x^2 - 10x + 25 = x^2 + 6x + 9$$

      == step: Cancel x² and Isolate x
      -- why: Subtract $x^2$ from both sides, group the $x$-terms on the right, and group constants on the left.
      $$-10x + 25 = 6x + 9$$
      $$25 - 9 = 6x + 10x \implies 16 = 16x \implies x = 1$$

      == step: Compare Quantity A and Quantity B
      -- why: Substitute $x = 1$ into Quantity A and compare directly with Quantity B ($1$).
      $$\text{Quantity A} = 1 = \text{Quantity B}$$
      [[ans]]Correct Answer: (C) The two quantities are equal.[[/ans]]
      :::

      == tab: Symmetric Square-Root Shortcut
      :::derivation
      == step: Split into Plus/Minus Cases
      -- why: If $A^2 = B^2$, then $A = B$ or $A = -B$.
      $$\text{Branch 1: } x - 5 = x + 3 \implies -5 = 3 \quad (\text{no solution})$$
      $$\text{Branch 2: } x - 5 = -(x + 3) \implies x - 5 = -x - 3 \implies 2x = 2 \implies x = 1$$

      == step: Conclude Equality
      -- why: Only the second branch produces a valid root ($x = 1$), matching Quantity B ($1$).
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Expanding both sides cancels $x^2$ cleanly, forcing $16x = 16 \implies x = 1$, which equals Quantity B.
      * **Trap (D) — "Squared Means Two Roots" Reflex:** Students who see parentheses squared and assume there must be two roots (one $> 1$ and one $< 1$) miss that $x - 5 = x + 3$ is an inconsistent equation with zero solutions.
      * **Sign-Error Traps (A / B):** Forgetting to flip the sign on $-3$ in $-(x + 3)$ or mis-combining $-10x$ and $6x$ produces false values like $x = -1$ or $x = 2$.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q1-q3"
    questionNumber: 3
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Geometry"
    skill: "Triangles & Side Constraints"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$|a - b| < s < a + b$"
      - "$p = a + b + s$"
    heuristic: "Apply the strict Triangle Inequality ($|a - b| < s < a + b$) to bound the third side $s$, then add the two known sides to bound the perimeter $p$—remember that the inequality is strict, so $p$ can never equal $24$."
    actionStep: "Drill Quantitative Comparison Triangle Inequality problems by converting side bounds ($|a - b| < s < a + b$) into perimeter bounds and checking whether the comparison value lies outside the open interval."
    quantComparison:
      quantityA: "$p$"
      quantityB: "$24$"
    prompt: "Two sides of a triangle have lengths $7$ and $12$. The perimeter of the triangle is $p$."
    explanation: |
      ### Takeoff
      Two sides of a non-degenerate triangle have fixed lengths $7$ and $12$. By the **Triangle Inequality Theorem**, the third side $s$ cannot be arbitrarily small—its strict lower bound determines the minimum possible perimeter $p = 7 + 12 + s$.

      :::tabs
      == tab: Triangle Inequality Proof
      :::derivation
      == step: Bound the Unknown Third Side s
      -- why: In any triangle, the length of the third side $s$ must be strictly greater than the difference of the other two sides and strictly less than their sum.
      $$12 - 7 < s < 12 + 7 \implies 5 < s < 19$$

      == step: Convert Side Bounds into Perimeter Bounds
      -- why: Add the two known side lengths ($7 + 12 = 19$) across all parts of the strict inequality to express $p = 19 + s$.
      $$5 + 19 < s + 19 < 19 + 19$$
      $$24 < p < 38$$

      == step: Compare Quantity A (p) with Quantity B (24)
      -- why: Because $s > 5$ is a strict inequality (if $s = 5$, the segments collapse into a flat line of length $12$), $p$ is strictly greater than $24$ for every valid triangle.
      $$\text{Quantity A } (p > 24) > \text{Quantity B } (24)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Degenerate-Boundary Check
      :::derivation
      == step: Test the Flat-Line Limit
      -- why: Imagine folding the sides of length $7$ and $s$ flat against the side of length $12$: to reach across a gap of $12$, $7 + s$ must strictly exceed $12$, so $s > 5$.
      $$p_{\text{degenerate}} = 7 + 12 + 5 = 24 \implies p_{\text{valid triangle}} > 24$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** Every valid triangle with sides $7$ and $12$ requires $s > 5$, guaranteeing $p = 19 + s > 24$ in all cases.
      * **Trap (D) — "Unknown Side Means Cannot Be Determined":** Even though $p$ can vary across $(24, 38)$, *every* value in that interval is strictly greater than $24$, so the comparison against $24$ is completely determined.
      * **Trap (C) — Non-Strict Inequality Error:** Treating $s \ge 5$ instead of $s > 5$ wrongly allows $p = 24$, which forms a flat line segment rather than a triangle.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q1-q4"
    questionNumber: 4
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "B"
    domain: "Data Analysis"
    skill: "Standard Deviation & Spread"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\sigma = \\sqrt{\\dfrac{\\sum_{i=1}^{n} (x_i - \\mu)^2}{n}}$"
    heuristic: "Never compute square roots on Quantitative Comparison standard-deviation items when two lists share the same size and mean—simply compare the distances $|x_i - \\mu|$ of corresponding terms from the mean."
    actionStep: "Practice Quantitative Comparison Standard Deviation items by comparing squared deviations from the mean term-by-term instead of evaluating full decimal square roots."
    quantComparison:
      quantityA: "The standard deviation of List $A$"
      quantityB: "The standard deviation of List $B$"
    prompt: "List $A$: $\\{4, 6, 8, 10, 12\\}$ List $B$: $\\{2, 6, 8, 10, 14\\}$"
    explanation: |
      ### Takeoff
      Standard deviation measures how far data values spread out from their arithmetic mean. Before touching the calculator, check whether **List A** and **List B** share the same size and mean so you can compare their spreads directly by inspection.

      :::tabs
      == tab: Deviation-Comparison Method (No Calculator Needed)
      :::derivation
      == step: Verify Equal Size and Symmetric Mean
      -- why: Both lists contain $n = 5$ values arranged symmetrically around $8$, so both have arithmetic mean $\mu = 8$.
      $$\mu_A = \frac{4 + 6 + 8 + 10 + 12}{5} = 8, \qquad \mu_B = \frac{2 + 6 + 8 + 10 + 14}{5} = 8$$

      == step: Compare Absolute Distances from the Mean (|xᵢ − 8|)
      -- why: The inner three terms ($6, 8, 10$) are identical in both lists, while List B's outer terms ($2$ and $14$) sit $6$ units from $8$ compared to $4$ units for List A's outer terms ($4$ and $12$).
      $$\text{List } A \text{ deviations: } \{4, 2, 0, 2, 4\}$$
      $$\text{List } B \text{ deviations: } \{6, 2, 0, 2, 6\}$$

      == step: Conclude Which Standard Deviation Is Larger
      -- why: Because $n = 5$ is identical and every outer deviation in List B strictly exceeds that in List A, List B has greater dispersion and a strictly larger standard deviation.
      $$\sigma_A < \sigma_B \implies \text{Quantity B is greater}$$
      [[ans]]Correct Answer: (B) Quantity B is greater.[[/ans]]
      :::

      == tab: Exact Variance Formula Check
      :::derivation
      == step: Sum Squared Deviations and Divide by n = 5
      -- why: Compute $\sigma = \sqrt{\frac{\sum (x_i - \mu)^2}{5}}$ explicitly for both lists to confirm.
      $$\sigma_A = \sqrt{\frac{(-4)^2 + (-2)^2 + 0^2 + 2^2 + 4^2}{5}} = \sqrt{\frac{16 + 4 + 0 + 4 + 16}{5}} = \sqrt{\frac{40}{5}} = \sqrt{8} \approx 2.83$$
      $$\sigma_B = \sqrt{\frac{(-6)^2 + (-2)^2 + 0^2 + 2^2 + 6^2}{5}} = \sqrt{\frac{36 + 4 + 0 + 4 + 36}{5}} = \sqrt{\frac{80}{5}} = \sqrt{16} = 4$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Both lists have mean $8$ and identical middle values $\{6, 8, 10\}$, while List B's outer values ($2$ and $14$) lie $6$ units from the mean vs. $4$ units in List A, giving $\sigma_B = 4 > \sigma_A = \sqrt{8}$.
      * **Trap (C) — "Same Mean Means Same Standard Deviation":** Equal means tell you nothing about spread; two lists centered at $8$ can have completely different standard deviations.
      * **Trap (A) — Confusing Minimum Value with Spread:** Seeing a smaller minimum ($2 < 4$) does not reduce standard deviation—spread depends on *distance* from the mean ($|2 - 8| = 6 > |4 - 8| = 4$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q1-q5"
    questionNumber: 5
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Arithmetic"
    skill: "Successive Percent Changes"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P_{\\text{final}} = P_0 \\cdot (1 + r_1)(1 - r_2)$"
    heuristic: "Never add or subtract successive percent changes directly (+20% followed by -25% is NOT -5%)—multiply the decimal growth and decay factors ($1.20 \\times 0.75 = 0.90$) and divide the final price by the net multiplier."
    actionStep: "Drill Successive Percent Change problems by converting every percentage step into a decimal multiplier and solving backward from the final sale price."
    prompt: "After a $20\\%$ price increase followed by a $25\\%$ discount, a coat sells for &dollar;$180$. What was the original price of the coat?"
    explanation: |
      ### Takeoff
      Successive percent changes act sequentially on the **updated** price, not on the same base. Represent the original price as $P$, convert the $+20\%$ markup and $-25\%$ markdown into multiplicative decimal factors, and solve backward from the final sale price of &dollar;$180$.

      :::tabs
      == tab: Multiplier Equation Method
      :::derivation
      == step: Translate Both Percent Steps into Decimal Multipliers
      -- why: A $20\%$ increase multiplies the original price $P$ by $1 + 0.20 = 1.20$, and a subsequent $25\%$ discount multiplies that raised price by $1 - 0.25 = 0.75$.
      $$P_{\text{final}} = P \times 1.20 \times 0.75$$

      == step: Combine the Multipliers into a Single Net Factor
      -- why: Multiply $1.20 \times 0.75$ (or $\frac{6}{5} \times \frac{3}{4} = \frac{18}{20} = \frac{9}{10}$) to find the net fraction of the original price.
      $$1.20 \times 0.75 = 0.90 \implies 0.90P = 180$$

      == step: Solve for the Original Price P
      -- why: Divide both sides by $0.90$ to recover the original price before either percent change.
      $$P = \frac{180}{0.90} = \frac{1800}{9} = 200$$
      [[ans]]Correct Answer: (D) &dollar;$200$[[/ans]]
      :::

      == tab: Backsolving from the Choices (Smart Test-Taking Check)
      :::derivation
      == step: Test Clean Round Option (D) = $200
      -- why: On GRE multiple-choice items with clean dollar amounts, testing &dollar;$200$ lets you apply $+20\%$ and $-25\%$ mentally in seconds.
      $$\text{Step 1 } (+20\%): \quad 200 + 0.20(200) = 200 + 40 = 240$$
      $$\text{Step 2 } (-25\%): \quad 240 - 0.25(240) = 240 - 60 = 180 \quad \checkmark$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Multiplying by $1.20$ and then by $0.75$ yields $0.90P = 180$, so $P = &dollar;$200$.
      * **Trap (B) — Additive Percent Fallacy ($&dollar;$189$):** Adding $+20\% - 25\% = -5\%$ and computing $0.95P = 180 \implies P \approx &dollar;$189.47$ ignores that the $25\%$ discount applies to the *inflated* $1.20P$ price, not to $P$.
      * **Trap (A) — Reversing the Multipliers ($&dollar;$171$):** Computing $180 \times 0.95 = &dollar;$171$ applies a $5\%$ drop to the *final* price instead of dividing by $0.90$.
      * **Trap (E) — Single-Step $20\%$ Discount ($&dollar;$225$):** Dividing $180$ by $0.80$ gives &dollar;$225$, ignoring the initial $20\%$ increase.
    options:
      - id: "A"
        text: "&dollar;$171$"
      - id: "B"
        text: "&dollar;$189$"
      - id: "C"
        text: "&dollar;$190$"
      - id: "D"
        text: "&dollar;$200$"
      - id: "E"
        text: "&dollar;$225$"

  - id: "gre-t1-q1-q6"
    questionNumber: 6
    questionType: "MC"
    layout: "single"
    correctAnswer: "A"
    domain: "Algebra"
    skill: "Work & Combined Rates"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$R_{\\text{combined}} = R_X + R_Y = \\dfrac{1}{T_X} + \\dfrac{1}{T_Y}$"
      - "$\\text{Work Done} = R_{\\text{combined}} \\times t, \\quad \\text{Remaining} = 1 - \\text{Work Done}$"
    heuristic: "Always underline the final question phrase ('remains empty' vs. 'is filled') on Combined-Rate items—ETS routinely places the 'fraction filled' ($4/5$) right alongside the 'fraction empty' ($1/5$) in the choices."
    actionStep: "Drill Combined Work & Rate problems using both reciprocal rates and the LCM-capacity method, always verifying whether the prompt asks for work completed or work remaining."
    prompt: "Pump $X$ can fill an empty tank in $6$ hours, and Pump $Y$ can fill the same tank in $10$ hours. If both pumps operate together at their constant rates for $3$ hours, what fraction of the tank remains empty?"
    explanation: |
      ### Takeoff
      When two pumps work simultaneously, their individual filling rates add together. Compute the combined hourly rate, multiply by $3$ hours to find the fraction **filled**, and then subtract from $1$ to find the fraction that **remains empty**.

      :::tabs
      == tab: Combined-Rate Fractions
      :::derivation
      == step: Express Each Pump's Individual Hourly Rate
      -- why: If a pump fills $1$ full tank in $T$ hours, it fills $\frac{1}{T}$ of the tank per hour.
      $$R_X = \frac{1}{6}\text{ tank/hr}, \qquad R_Y = \frac{1}{10}\text{ tank/hr}$$

      == step: Add Rates Using Common Denominator 30
      -- why: Combine the two hourly rates to find the fraction of the tank filled per hour when both pumps operate together.
      $$R_{\text{combined}} = \frac{1}{6} + \frac{1}{10} = \frac{5}{30} + \frac{3}{30} = \frac{8}{30} = \frac{4}{15}\text{ tank/hr}$$

      == step: Multiply by 3 Hours and Subtract from 1
      -- why: Find the fraction filled after $3$ hours, then subtract from the whole tank ($1$) to get the unfilled remainder.
      $$\text{Fraction Filled} = 3 \times \frac{4}{15} = \frac{12}{15} = \frac{4}{5}$$
      $$\text{Fraction Empty} = 1 - \frac{4}{5} = \frac{1}{5}$$
      [[ans]]Correct Answer: (A) $\dfrac{1}{5}$[[/ans]]
      :::

      == tab: LCM Tank-Capacity Shortcut (30 Gallons)
      :::derivation
      == step: Pick a Convenient Tank Size Equal to lcm(6, 10) = 30
      -- why: Choosing a tank capacity divisible by both $6$ and $10$ turns every fraction into clean whole numbers.
      $$\text{Let Tank Capacity} = 30\text{ gallons}$$
      $$R_X = \frac{30}{6} = 5\text{ gal/hr}, \qquad R_Y = \frac{30}{10} = 3\text{ gal/hr}$$

      == step: Compute Gallons Filled and Gallons Remaining After 3 Hours
      -- why: Together they pump $5 + 3 = 8$ gallons per hour for $3$ hours, leaving $30 - 24 = 6$ gallons empty.
      $$\text{Filled in 3 hr} = (5 + 3) \times 3 = 24\text{ gallons} \implies \text{Empty} = 30 - 24 = 6\text{ gallons}$$
      $$\text{Fraction Empty} = \frac{6}{30} = \frac{1}{5}$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** Together the pumps fill $\frac{4}{15}$ of the tank per hour, filling $\frac{12}{15} = \frac{4}{5}$ in $3$ hours and leaving $\frac{1}{5}$ empty.
      * **Trap (D) — Complement Trap ($\frac{4}{5}$):** $\frac{4}{5}$ is the fraction of the tank **filled** after $3$ hours, planted specifically to catch test-takers who stop one step early without reading *"remains empty."*
      * **Trap (C) — Averaging Times Instead of Rates ($\frac{3}{8}$):** Averaging $6$ and $10$ hours to get $8$ hours and writing $\frac{3}{8}$ incorrectly treats work times as additive rather than rates.
    options:
      - id: "A"
        text: "$\\dfrac{1}{5}$"
      - id: "B"
        text: "$\\dfrac{1}{4}$"
      - id: "C"
        text: "$\\dfrac{3}{8}$"
      - id: "D"
        text: "$\\dfrac{4}{5}$"
      - id: "E"
        text: "$\\dfrac{7}{8}$"

  - id: "gre-t1-q1-q7"
    questionNumber: 7
    questionType: "FR"
    layout: "single"
    correctAnswer: "48"
    domain: "Geometry"
    skill: "Inscribed Circle in a Square"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$A_{\\text{circle}} = \\pi r^2$"
      - "$s_{\\text{square}} = d_{\\text{inscribed circle}} = 2r, \\quad P_{\\text{square}} = 4s$"
    heuristic: "When a circle is inscribed inside a square, the square's side length equals the circle's diameter ($2r$), NOT its radius ($r$)."
    actionStep: "Drill Inscribed Geometry Numeric Entry items by sketching the tangency points so you automatically double the radius ($s = 2r$) before computing square perimeter or area."
    prompt: "A circle of area $36\\pi$ is inscribed inside a square. What is the perimeter of the square?"
    explanation: |
      ### Takeoff
      A circle **inscribed** inside a square touches all four sides of the square, so the circle's **diameter** equals the square's **side length**. Solve for the radius $r$ from the given area $36\pi$, double it to get the square's side length, and multiply by $4$ for the perimeter.

      :::tabs
      == tab: Step-by-Step Geometric Derivation
      :::derivation
      == step: Find the Circle's Radius from Its Area
      -- why: Set the circle area formula $\pi r^2$ equal to $36\pi$ and take the positive square root.
      $$\pi r^2 = 36\pi \implies r^2 = 36 \implies r = 6$$

      == step: Relate Circle Diameter to Square Side Length
      -- why: Because the circle is tangent to opposite sides of the square, the side length $s$ equals the full diameter $2r$.
      $$s = d = 2r = 2(6) = 12$$

      == step: Calculate the Perimeter of the Square
      -- why: Multiply the side length $s = 12$ by $4$.
      $$P = 4s = 4(12) = 48$$
      [[ans]]Correct Answer: 48[[/ans]]
      :::

      == tab: Quick Formula Shortcut
      :::derivation
      == step: Express Perimeter Directly in Terms of Area
      -- why: Combine $r = \sqrt{A/\pi}$ and $P = 8r$ in one line.
      $$P = 8\sqrt{\frac{36\pi}{\pi}} = 8(6) = 48$$
      [[ans]]Correct Answer: 48[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 48 is Correct:** Area $36\pi$ gives radius $r = 6$, diameter $s = 12$, and square perimeter $4 \times 12 = 48$.
      * **Trap 24 — Radius-Instead-of-Diameter Error:** Multiplying the radius $r = 6$ by $4$ gives $24$, forgetting that an inscribed circle spans two radii ($2r = 12$) from side to side.
      * **Trap 144 — Area-Instead-of-Perimeter Error:** Squaring the side length ($12^2 = 144$) computes the square's *area* rather than its *perimeter*.
    options: []

  - id: "gre-t1-q1-q8"
    questionNumber: 8
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["B", "C", "D"]
    domain: "Data Analysis"
    skill: "Overlapping Sets"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$|A \\cup B| = |A| + |B| - |A \\cap B| \\le \\text{Total}$"
      - "$\\max(0,\\, |A| + |B| - \\text{Total}) \\le x \\le \\min(|A|, |B|)$"
    heuristic: "On Overlapping-Sets Multi-Select items asking for possible values of the overlap $x$, find the exact closed interval $[x_{\\min}, x_{\\max}]$ using $x_{\\min} = |A| + |B| - \\text{Total}$ (everyone in at least one group) and $x_{\\max} = \\min(|A|, |B|)$ (smaller group completely inside larger group)."
    actionStep: "Drill Overlapping Sets Min/Max Overlap problems by computing both endpoints $x_{\\min}$ and $x_{\\max}$ first and selecting every option inside $[x_{\\min}, x_{\\max}]$."
    prompt: |
      Select **all** answer choices that apply.

      In a survey of $100$ commuters, $68$ take the subway and $52$ take a bus. If $x$ commuters take both, which of the following could be the value of $x$?
    explanation: |
      ### Takeoff
      Let $S$ be the set of subway riders ($|S| = 68$) and $B$ be the set of bus riders ($|B| = 52$) out of $100$ total commuters. To find every possible value of the overlap $x = |S \cap B|$, establish both the **minimum** forced overlap and the **maximum** possible overlap.

      :::tabs
      == tab: Inclusion-Exclusion Interval Method
      :::derivation
      == step: Find the Minimum Overlap (x_min)
      -- why: The union $|S \cup B| = 68 + 52 - x$ cannot exceed the $100$ surveyed commuters (which happens when $0$ commuters take neither).
      $$68 + 52 - x \le 100 \implies 120 - x \le 100 \implies x \ge 20$$

      == step: Find the Maximum Overlap (x_max)
      -- why: The number of commuters taking *both* cannot exceed the size of the smaller group ($52$ bus riders), which happens when all $52$ bus riders also take the subway.
      $$x \le \min(68, 52) = 52$$

      == step: Test Every Answer Choice Against 20 ≤ x ≤ 52
      -- why: Any integer $x$ in the closed interval $[20, 52]$ is achievable by adjusting the number of commuters who take neither mode.
      $$20 \le x \le 52 \implies \text{Valid choices: } 20,\; 35,\; 52$$
      [[ans]]Correct Answers: (B) 20, (C) 35, and (D) 52[[/ans]]
      :::

      == tab: Two-Circle Venn Extreme Check
      :::derivation
      == step: Verify Both Extreme Venn Configurations
      -- why: Check $x = 20$ (Neither $= 0$, Subway-only $= 48$, Both $= 20$, Bus-only $= 32 \implies 48+20+32 = 100$) and $x = 52$ (Neither $= 32$, Subway-only $= 16$, Both $= 52$, Bus-only $= 0 \implies 32+16+52 = 100$).
      $$\text{Both endpoints } x = 20 \text{ and } x = 52 \text{ are valid, along with } x = 35 \text{ inside } [20, 52].$$
      [[ans]]Correct Answers: (B), (C), and (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B), (C), and (D) are Correct:** Every value in $20 \le x \le 52$ yields non-negative counts in all four Venn regions (*Subway only*, *Bus only*, *Both*, *Neither*).
      * **Trap (A) — Under-Overlap ($15$):** If $x = 15$, then $|S \cup B| = 68 + 52 - 15 = 105 > 100$, requiring more commuters than were surveyed.
      * **Trap (E) — Over-Overlap ($60$):** Having $60$ commuters take both subway and bus is impossible when only $52$ commuters take a bus in total.
    options:
      - id: "A"
        text: "$15$"
      - id: "B"
        text: "$20$"
      - id: "C"
        text: "$35$"
      - id: "D"
        text: "$52$"
      - id: "E"
        text: "$60$"

  - id: "gre-t1-q1-q9"
    questionNumber: 9
    questionType: "MC"
    layout: "split"
    correctAnswer: "D"
    domain: "Data Analysis"
    skill: "Data Interpretation"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Defective Units} = (\\text{Units Produced}) \\times (\\text{Defect Rate})$"
    heuristic: "Compute each quarter's defective count separately ($\\text{Units} \\times \\text{Defect Rate}$) before adding—never average the defect percentages across quarters with different production volumes."
    actionStep: "Drill Data Interpretation table problems by calculating row-by-row sub-counts first and keeping a running scratchpad tally for multi-question sets."
    stimulus: |
      **Northstar Manufacturing Quarterly Output and Defect Rates (2025)**

      | **Quarter** | **Units Produced** | **Defect Rate (%)** | **Unit Production Cost** |
      | :--- | :---: | :---: | :---: |
      | Q1 | $10,000$ | $4.0\%$ | &dollar;$25$ |
      | Q2 | $12,000$ | $3.5\%$ | &dollar;$24$ |
      | Q3 | $15,000$ | $3.0\%$ | &dollar;$22$ |
      | Q4 | $13,000$ | $2.0\%$ | &dollar;$23$ |
    prompt: "How many defective units were produced in Q2 and Q3 combined?"
    explanation: |
      ### Takeoff
      Because Q2 and Q3 produced different numbers of units ($12,000$ vs. $15,000$), calculate the exact number of defective units in each quarter separately using $\text{Defects} = \text{Units Produced} \times \text{Defect Rate}$, then sum the two counts.

      :::tabs
      == tab: Row-by-Row Calculation
      :::derivation
      == step: Calculate Q2 Defective Units
      -- why: Multiply Q2 output ($12,000$) by the Q2 defect rate ($3.5\% = 0.035$).
      $$\text{Q2 Defects} = 12,000 \times 0.035 = 420$$

      == step: Calculate Q3 Defective Units
      -- why: Multiply Q3 output ($15,000$) by the Q3 defect rate ($3.0\% = 0.030$).
      $$\text{Q3 Defects} = 15,000 \times 0.030 = 450$$

      == step: Sum Q2 and Q3 Defective Units
      -- why: Add the two quarterly defect counts together.
      $$\text{Total Defects (Q2 + Q3)} = 420 + 450 = 870$$
      [[ans]]Correct Answer: (D) $870$[[/ans]]
      :::

      == tab: Mental Percent Decomposition
      :::derivation
      == step: Use 1% Blocks for Instant Mental Math
      -- why: $1\%$ of $12,000$ is $120$, so $3.5\% = 3(120) + 60 = 420$; $1\%$ of $15,000$ is $150$, so $3\% = 3(150) = 450$.
      $$420 + 450 = 870$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Q2 produced $420$ defective units and Q3 produced $450$, giving $420 + 450 = 870$.
      * **Trap (A) & Trap (B) — Single-Quarter Partial Answers ($420$ / $450$):** Stopping after computing only Q2 ($420$) or only Q3 ($450$) misses *"combined."*
      * **Trap (E) — Unweighted Average Rate ($945$):** Adding $3.5\% + 3.0\% = 6.5\%$ and applying $3.5\%$ to the total $27,000$ units ($0.035 \times 27,000 = 945$) falsely weights the larger Q3 output by Q2's higher defect rate.
    options:
      - id: "A"
        text: "$420$"
      - id: "B"
        text: "$450$"
      - id: "C"
        text: "$820$"
      - id: "D"
        text: "$870$"
      - id: "E"
        text: "$945$"

  - id: "gre-t1-q1-q10"
    questionNumber: 10
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Analysis"
    skill: "Data Interpretation"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Total Cost} = (\\text{Units Produced}) \\times (\\text{Unit Production Cost})$"
      - "$\\text{Percent Greater} = \\dfrac{\\text{Cost}_{\\text{Q4}} - \\text{Cost}_{\\text{Q1}}}{\\text{Cost}_{\\text{Q1}}} \\times 100\\%$"
    heuristic: "In 'what percent greater than X' questions, always divide the positive difference by the reference value after 'than' ($\\text{Cost}_{\\text{Q1}}$)—never divide by the larger new value ($\\text{Cost}_{\\text{Q4}}$)."
    actionStep: "Drill Data Interpretation Percent-Change problems by writing out $\\frac{\\text{New} - \\text{Base}}{\\text{Base}}$ explicitly and verifying that the denominator matches the quantity immediately following 'than'."
    stimulus: |
      **Northstar Manufacturing Quarterly Output and Defect Rates (2025)**

      | **Quarter** | **Units Produced** | **Defect Rate (%)** | **Unit Production Cost** |
      | :--- | :---: | :---: | :---: |
      | Q1 | $10,000$ | $4.0\%$ | &dollar;$25$ |
      | Q2 | $12,000$ | $3.5\%$ | &dollar;$24$ |
      | Q3 | $15,000$ | $3.0\%$ | &dollar;$22$ |
      | Q4 | $13,000$ | $2.0\%$ | &dollar;$23$ |
    prompt: "Total production cost in Q4 was approximately what percent greater than total production cost in Q1?"
    explanation: |
      ### Takeoff
      Total production cost for any quarter equals $\text{Units Produced} \times \text{Unit Production Cost}$. Compute total production cost for **Q1** and **Q4**, then divide their difference by the **Q1** baseline cost (*"greater than total production cost in Q1"*).

      :::tabs
      == tab: Exact Cost & Percent-Change Derivation
      :::derivation
      == step: Compute Total Production Cost in Q1 and Q4
      -- why: Multiply each quarter's output by its unit production cost from the table.
      $$\text{Cost}_{\text{Q1}} = 10,000 \times 25 = 250,000$$
      $$\text{Cost}_{\text{Q4}} = 13,000 \times 23 = 299,000$$

      == step: Divide the Difference by the Q1 Baseline Cost
      -- why: Because the question asks *"what percent greater than total production cost in Q1,"* Q1 cost ($250,000$) is the reference denominator.
      $$\text{Percent Greater} = \frac{299,000 - 250,000}{250,000} = \frac{49,000}{250,000} = \frac{49}{250}$$

      == step: Convert to a Percentage
      -- why: Multiply numerator and denominator by $4$ (or divide $49 \div 250 = 0.196$) to read off the exact percentage.
      $$\frac{49 \times 4}{250 \times 4} = \frac{196}{1000} = 0.196 = 19.6\%$$
      [[ans]]Correct Answer: (B) $19.6\%$[[/ans]]
      :::

      == tab: Ratio Shortcut (Cancel 1,000s First)
      :::derivation
      == step: Work in Thousands of Dollars
      -- why: Dropping the common factor of $1,000$ from units produced keeps arithmetic small and error-free.
      $$\frac{\text{Cost}_{\text{Q4}}}{\text{Cost}_{\text{Q1}}} = \frac{13 \times 23}{10 \times 25} = \frac{299}{250} = 1.196 \implies +19.6\%$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Q4 total cost ($299,000$) exceeds Q1 total cost ($250,000$) by $49,000$, and $\frac{49,000}{250,000} = 19.6\%$.
      * **Trap (C) — Additive Percent Error ($22.0\%$):** Noting that output rose $+30\%$ ($10\text{k} \to 13\text{k}$) while unit cost dropped $-8\%$ ($25 \to 23$) and adding $+30\% - 8\% = 22.0\%$ misses the cross-term ($1.30 \times 0.92 = 1.196 \implies 19.6\%$).
      * **Trap (E) — Output-Only Comparison ($30.0\%$):** Computing $\frac{13,000 - 10,000}{10,000} = 30.0\%$ compares *units produced* rather than *total production cost*.
    options:
      - id: "A"
        text: "$15.0\\%$"
      - id: "B"
        text: "$19.6\\%$"
      - id: "C"
        text: "$22.0\\%$"
      - id: "D"
        text: "$24.5\\%$"
      - id: "E"
        text: "$30.0\\%$"

  - id: "gre-t1-q1-q11"
    questionNumber: 11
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
      - "$\\text{Overall Defect Rate} = \\dfrac{\\sum \\text{Defective Units}}{\\sum \\text{Units Produced}}$"
    heuristic: "On Data Interpretation Multi-Select items, compute the complete four-row table of derived totals (Defects and Total Cost per quarter) once on your scratchpad—every statement can then be checked in seconds without recalculating."
    actionStep: "Drill Data Interpretation Multi-Select items by building a complete summary table of derived counts and totals before evaluating each statement independently."
    stimulus: |
      **Northstar Manufacturing Quarterly Output and Defect Rates (2025)**

      | **Quarter** | **Units Produced** | **Defect Rate (%)** | **Unit Production Cost** |
      | :--- | :---: | :---: | :---: |
      | Q1 | $10,000$ | $4.0\%$ | &dollar;$25$ |
      | Q2 | $12,000$ | $3.5\%$ | &dollar;$24$ |
      | Q3 | $15,000$ | $3.0\%$ | &dollar;$22$ |
      | Q4 | $13,000$ | $2.0\%$ | &dollar;$23$ |
    prompt: |
      Consider each of the choices separately and select **all** that apply.

      Which of the following statements are supported by the table?
    explanation: |
      ### Takeoff
      Treat this 3-statement Data Interpretation Multi-Select as three independent True/False checks. Computing the exact **defective units** and **total production cost** for all four quarters upfront resolves all three statements cleanly.

      :::tabs
      == tab: Complete Quarterly Audit
      :::derivation
      == step: Audit Statement A (Overall Defect Rate < 3.1%)
      -- why: Divide total defective units across Q1–Q4 by total units produced across Q1–Q4 (never take a simple average of the four percentages).
      $$\text{Q1 Defects} = 10,000 \times 0.040 = 400, \qquad \text{Q2 Defects} = 12,000 \times 0.035 = 420$$
      $$\text{Q3 Defects} = 15,000 \times 0.030 = 450, \qquad \text{Q4 Defects} = 13,000 \times 0.020 = 260$$
      $$\text{Overall Defect Rate} = \frac{400 + 420 + 450 + 260}{10,000 + 12,000 + 15,000 + 13,000} = \frac{1,530}{50,000} = 0.0306 = 3.06\% < 3.1\% \quad \checkmark$$

      == step: Audit Statement B (Q3 Highest Total Production Cost)
      -- why: Multiply Units Produced by Unit Production Cost for each quarter and compare all four totals.
      $$\text{Q1} = 10\text{k} \times 25 = 250\text{k}, \quad \text{Q2} = 12\text{k} \times 24 = 288\text{k}, \quad \text{Q3} = 15\text{k} \times 22 = 330\text{k}, \quad \text{Q4} = 13\text{k} \times 23 = 299\text{k}$$
      $$\text{Q3 } (330,000) \text{ is strictly the highest of all four quarters.} \quad \checkmark$$

      == step: Audit Statement C (Defective Units Decreased Every Quarter)
      -- why: Compare the actual number of defective units (computed in Step 1) rather than the percentage defect rate.
      $$\text{Defective Units: } \text{Q1 } (400) \to \text{Q2 } (420) \to \text{Q3 } (450) \to \text{Q4 } (260) \quad \times$$
      [[ans]]Correct Answers: (A) and (B)[[/ans]]
      :::

      == tab: Quick Trap Check
      :::derivation
      == step: Avoid the Rate-vs.-Count Trap in Statement C
      -- why: While the *defect rate* fell every quarter ($4.0\% \to 3.5\% \to 3.0\% \to 2.0\%$), rising production volume caused the *number of defective units* to increase from Q1 ($400$) to Q2 ($420$) to Q3 ($450$).
      [[ans]]Correct Answers: (A) and (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** Total defects ($1,530$) divided by total units ($50,000$) equals $3.06\%$, which is strictly less than $3.1\%$. (Taking the unweighted average $\frac{4.0 + 3.5 + 3.0 + 2.0}{4} = 3.125\%$ would falsely make Statement A look false!)
      * **Why (B) is Correct:** Despite having the lowest *unit* cost (&dollar;$22$), Q3's $15,000$-unit volume yields &dollar;$330,000$, exceeding Q1 (&dollar;$250,000$), Q2 (&dollar;$288,000$), and Q4 (&dollar;$299,000$).
      * **Trap (C) — Confusing Percent Rate with Absolute Count:** Statement C describes the *defect rate* decreasing each quarter, not the *number of defective units* (which rose from $400$ to $420$ to $450$).
    options:
      - id: "A"
        text: "Across all four quarters combined, the overall defect rate was strictly less than $3.1\\%$."
      - id: "B"
        text: "Q3 had the highest total production cost of any quarter."
      - id: "C"
        text: "The number of defective units decreased in every consecutive quarter from Q1 to Q4."

  - id: "gre-t1-q1-q12"
    questionNumber: 12
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Algebra / Data Analysis"
    skill: "Combinations & Probability"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P(\\text{event}) = \\dfrac{\\binom{4}{2}\\binom{5}{1}}{\\binom{9}{3}}, \\quad \\binom{n}{k} = \\dfrac{n!}{k!(n-k)!}$"
    heuristic: "Because committee roles are indistinguishable, use combinations ($\\binom{n}{k}$) in both numerator and denominator—verify that the upper indices sum to the total pool ($4 + 5 = 9$) and the lower indices sum to the committee size ($2 + 1 = 3$)."
    actionStep: "Drill Committee Probability problems using both the hypergeometric combination formula and sequential draw-by-draw probability (remembering to multiply by the $\\binom{3}{1} = 3$ slot arrangements)."
    prompt: "A committee of $3$ people is to be chosen at random from $4$ economists and $5$ sociologists. What is the probability that the committee consists of exactly $2$ economists and $1$ sociologist?"
    explanation: |
      ### Takeoff
      A committee has no ranked positions, so selection order does not matter. Divide the number of ways to choose $2$ economists from $4$ and $1$ sociologist from $5$ by the total number of $3$-person committees chosen from all $4 + 5 = 9$ people.

      :::tabs
      == tab: Combinations (Hypergeometric) Method
      :::derivation
      == step: Count Favorable Committees
      -- why: Choose $2$ of the $4$ economists in $\binom{4}{2}$ ways and $1$ of the $5$ sociologists in $\binom{5}{1}$ ways, then multiply by the Fundamental Counting Principle.
      $$\binom{4}{2} \times \binom{5}{1} = \frac{4 \times 3}{2 \times 1} \times 5 = 6 \times 5 = 30$$

      == step: Count Total Possible 3-Person Committees
      -- why: Choose any $3$ people from the combined pool of $4 + 5 = 9$ candidates.
      $$\binom{9}{3} = \frac{9 \times 8 \times 7}{3 \times 2 \times 1} = 3 \times 4 \times 7 = 84$$

      == step: Compute and Reduce the Probability Fraction
      -- why: Divide favorable committees ($30$) by total committees ($84$) and cancel the greatest common factor of $6$.
      $$P(2\text{ E},\, 1\text{ S}) = \frac{30}{84} = \frac{30 \div 6}{84 \div 6} = \frac{5}{14}$$
      [[ans]]Correct Answer: (C) $\dfrac{5}{14}$[[/ans]]
      :::

      == tab: Sequential Draw Method (Alternative Check)
      :::derivation
      == step: Multiply Sequential Probabilities and Count Arrangements
      -- why: The probability of drawing $(\text{E}, \text{E}, \text{S})$ in that specific order is $\frac{4}{9} \times \frac{3}{8} \times \frac{5}{7} = \frac{60}{504} = \frac{5}{42}$, and there are $\binom{3}{1} = 3$ positions where the single sociologist can appear ($EES, ESE, SEE$).
      $$P = 3 \times \frac{5}{42} = \frac{15}{42} = \frac{5}{14}$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** $\frac{\binom{4}{2}\binom{5}{1}}{\binom{9}{3}} = \frac{6 \times 5}{84} = \frac{30}{84} = \frac{5}{14}$.
      * **Trap (A) — Missing Arrangement Factor ($\frac{5}{42}$):** Computing $\frac{4}{9} \times \frac{3}{8} \times \frac{5}{7} = \frac{5}{42}$ gives the probability of picking *(Economist, Economist, Sociologist)* in *one fixed order*, forgetting to multiply by the $3$ possible slot orders.
      * **Trap (D) — Swapped Counts ($\frac{10}{21}$):** Computing $\frac{\binom{4}{1}\binom{5}{2}}{\binom{9}{3}} = \frac{4 \times 10}{84} = \frac{40}{84} = \frac{10}{21}$ solves for $1$ economist and $2$ sociologists instead of $2$ economists and $1$ sociologist.
    options:
      - id: "A"
        text: "$\\dfrac{5}{42}$"
      - id: "B"
        text: "$\\dfrac{2}{7}$"
      - id: "C"
        text: "$\\dfrac{5}{14}$"
      - id: "D"
        text: "$\\dfrac{10}{21}$"
      - id: "E"
        text: "$\\dfrac{5}{9}$"

---
