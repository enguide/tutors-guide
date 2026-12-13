---
sectionId: "gre-t1-q2m"
sectionTitle: "Quantitative Reasoning - Section 2"
sectionOrder: 4
timeLimit: 1560
questions:
  - id: "gre-t1-q2m-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Arithmetic"
    skill: "Fractions & Percent Comparison"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$k + \\dfrac{3}{8}k = 1.375k$"
    heuristic: "Convert fractional increases into decimals ($\\frac{3}{8} = 0.375$, so '$k$ increased by $\\frac{3}{8}$ of $k$' equals $1.375k$) and verify that the multiplier $k$ is strictly positive before comparing coefficients."
    actionStep: "Memorize eighth-to-decimal conversions ($\\frac{1}{8}=0.125,\\; \\frac{3}{8}=0.375,\\; \\frac{5}{8}=0.625,\\; \\frac{7}{8}=0.875$) to compare fraction and decimal coefficients on sight."
    quantComparison:
      quantityA: "$k$ increased by $\\dfrac{3}{8}$ of $k$"
      quantityB: "$1.35k$"
    prompt: "$k$ is a positive number."
    explanation: |
      ### Takeoff
      Translate the English phrase *"k increased by $\frac{3}{8}$ of $k$"* into a single algebraic multiple of $k$, convert $\frac{3}{8}$ to a decimal, and compare the positive coefficients of $k$.

      :::tabs
      == tab: Decimal Conversion & Coefficient Comparison
      :::derivation
      == step: Translate Quantity A into an Algebraic Expression
      -- why: Increasing $k$ by $\frac{3}{8}$ of $k$ adds $\frac{3}{8}k$ to the original $1k$.
      $$\text{Quantity A} = k + \frac{3}{8}k = \left(1 + \frac{3}{8}\right)k$$

      == step: Convert 3/8 to a Decimal
      -- why: Since $\frac{1}{8} = 0.125$, three-eighths equals $3 \times 0.125 = 0.375$.
      $$\text{Quantity A} = (1 + 0.375)k = 1.375k$$

      == step: Compare Coefficients Using k > 0
      -- why: Because $k$ is strictly positive, multiplying $1.375 > 1.35$ by $k$ preserves the inequality direction.
      $$1.375 > 1.35 \text{ and } k > 0 \implies 1.375k > 1.35k$$
      $$\text{Quantity A } (1.375k) > \text{Quantity B } (1.35k)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Plugging In k = 100 (Fast Check)
      :::derivation
      == step: Test k = 100
      -- why: Choosing $k = 100$ turns decimal coefficients into clean numbers immediately.
      $$\text{Quantity A} = 100 + \frac{3}{8}(100) = 100 + 37.5 = 137.5$$
      $$\text{Quantity B} = 1.35(100) = 135 \implies 137.5 > 135$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** $k + \frac{3}{8}k = 1.375k$, which exceeds $1.35k$ for every positive number $k$.
      * **Trap (B) — Misconverting $\frac{3}{8}$ as $0.30$ or $0.33$:** Estimating $\frac{3}{8}$ loosely as $\approx 0.33$ gives $1.33k < 1.35k$, flipping the answer to **(B)**.
      * **Trap (D) — Forgetting "$k$ Is a Positive Number":** If $k$ could be negative or zero, the inequality would flip or tie; always check the sign constraint in the prompt.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2m-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Linear Inequalities"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a < b \\text{ and } c < 0 \\implies \\dfrac{a}{c} > \\dfrac{b}{c}$"
    heuristic: "Whenever you divide or multiply both sides of a linear inequality by a negative number ($-3$), flip the inequality sign immediately—and remember that on a number line, $-4.1 < -4$."
    actionStep: "Drill Linear Inequalities with negative variable coefficients by either flipping the sign on division by a negative or moving $-3x$ to the positive side first."
    quantComparison:
      quantityA: "$x$"
      quantityB: "$-4$"
    prompt: "$7 - 3x > 19$"
    explanation: |
      ### Takeoff
      Solve the linear inequality $7 - 3x > 19$ for $x$, taking care to reverse the inequality direction when dividing by $-3$.

      :::tabs
      == tab: Standard Isolation & Sign Flip
      :::derivation
      == step: Subtract 7 from Both Sides
      -- why: Isolate the $-3x$ term on the left side.
      $$7 - 3x > 19 \implies -3x > 19 - 7 \implies -3x > 12$$

      == step: Divide Both Sides by −3 and Reverse the Inequality Sign
      -- why: Dividing an inequality by a negative number reverses its direction ($>$ becomes $<$).
      $$x < \frac{12}{-3} \implies x < -4$$

      == step: Compare Quantity A (x) with Quantity B (−4)
      -- why: Every valid value of $x$ lies strictly to the left of $-4$ on the number line (for instance, $x = -4.1$ or $x = -5$), so Quantity B ($-4$) is always strictly greater.
      $$\text{Quantity A } (x < -4) < \text{Quantity B } (-4)$$
      [[ans]]Correct Answer: (B) Quantity B is greater.[[/ans]]
      :::

      == tab: Positive-Coefficient Rearrangement (Sign-Error Proof)
      :::derivation
      == step: Add 3x to Both Sides So the Coefficient Stays Positive
      -- why: Moving $-3x$ to the right avoids dividing by a negative number altogether.
      $$7 - 3x > 19 \implies 7 - 19 > 3x \implies -12 > 3x \implies -4 > x$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Solving $7 - 3x > 19$ gives $x < -4$, so Quantity B ($-4$) is strictly larger than $x$ in all cases.
      * **Trap (A) — Forgetting to Flip the Inequality Sign:** Dividing $-3x > 12$ by $-3$ without flipping $>$ yields $x > -4$, reversing the correct choice to **(A)**.
      * **Trap (C) — Treating $>$ as $=$:** Solving $7 - 3x = 19 \implies x = -4$ ignores that the inequality is strict ($x$ cannot equal $-4$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2m-q3"
    questionNumber: 3
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Geometry"
    skill: "Triangles & Angle Relationships"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\angle P + \\angle Q + \\angle R = 180^\\circ$"
      - "$PQ > PR \\iff \\angle R > \\angle Q$"
    heuristic: "In any triangle, the larger side lies opposite the larger angle ($PQ > PR \\implies \\angle R > \\angle Q$)—when two unequal angles have a fixed sum ($130^\\circ$), the larger angle must strictly exceed half their sum ($65^\\circ$)."
    actionStep: "Drill Triangle Side-Angle Inequality items by pairing each side with its opposite vertex ($PQ \\leftrightarrow \\angle R,\\; PR \\leftrightarrow \\angle Q$) and comparing against the equal-angle midpoint."
    quantComparison:
      quantityA: "The measure of $\\angle R$"
      quantityB: "$65^\\circ$"
    prompt: "In triangle $PQR$, the measure of $\\angle P$ is $50^\\circ$, and $PQ > PR$."
    explanation: |
      ### Takeoff
      Use the triangle angle-sum theorem to find the combined measure of $\angle Q$ and $\angle R$, then apply the side-angle ordering rule: in $\triangle PQR$, side $PQ$ lies opposite $\angle R$ and side $PR$ lies opposite $\angle Q$.

      :::tabs
      == tab: Side-Angle Inequality Proof
      :::derivation
      == step: Find the Sum of ∠Q and ∠R
      -- why: The interior angles of $\triangle PQR$ sum to $180^\circ$, and $\angle P = 50^\circ$.
      $$\angle Q + \angle R = 180^\circ - 50^\circ = 130^\circ$$

      == step: Relate Side Lengths PQ > PR to Opposite Angles
      -- why: In any triangle, the longer side is opposite the larger angle: side $PQ$ is opposite $\angle R$, and side $PR$ is opposite $\angle Q$.
      $$PQ > PR \implies \angle R > \angle Q$$

      == step: Bound ∠R Above Half of 130°
      -- why: Since $\angle R + \angle Q = 130^\circ$ and $\angle R > \angle Q$, $\angle R$ must account for strictly more than half of $130^\circ$.
      $$2\angle R > \angle R + \angle Q = 130^\circ \implies \angle R > \frac{130^\circ}{2} = 65^\circ$$
      $$\text{Quantity A } (\angle R > 65^\circ) > \text{Quantity B } (65^\circ)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Concrete Angle Plug-In Check
      :::derivation
      == step: Pick Valid Angles Summing to 130° with ∠R > ∠Q
      -- why: Try $\angle R = 70^\circ, \angle Q = 60^\circ$ or $\angle R = 66^\circ, \angle Q = 64^\circ$: in every valid configuration, $\angle R > 65^\circ$.
      $$\angle R \in (65^\circ, 130^\circ) \implies \angle R > 65^\circ$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** $\angle Q + \angle R = 130^\circ$ and $PQ > PR \implies \angle R > \angle Q$, forcing $\angle R > 65^\circ$ in all valid triangles.
      * **Trap (B) — Reversing Opposite Sides and Angles:** Thinking $PQ > PR$ implies $\angle Q > \angle R$ confuses adjacent sides with opposite sides, yielding $\angle R < 65^\circ$.
      * **Trap (D) — "Exact Angles Unknown Means Cannot Be Determined":** Although $\angle R$ can vary across $(65^\circ, 130^\circ)$, *every* value in that range exceeds $65^\circ$, so the comparison is completely determined.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2m-q4"
    questionNumber: 4
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "D"
    domain: "Data Analysis"
    skill: "Mean & Median of Ordered Lists"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Mean} = \\dfrac{12 + 15 + 18 + 22 + x}{5} = \\dfrac{67 + x}{5}$"
      - "$\\text{Break-even threshold: } \\dfrac{67 + x}{5} = 18 \\iff x = 23$"
    heuristic: "When an unknown value $x$ has only a lower bound ($x > 22$) and the median is fixed ($18$), find the break-even value where $\\text{Mean} = \\text{Median}$ ($x = 23$)—if $x = 23$ lies inside the allowed domain $x > 22$, test one value below $23$ ($x = 22.5$) and one above $23$ ($x = 30$)."
    actionStep: "Drill Quantitative Comparison Mean-vs.-Median items with an open-ended variable ($x > 22$) by solving $\\text{Mean} = \\text{Median}$ for the threshold value of $x$ and checking whether that threshold falls inside the allowed domain."
    quantComparison:
      quantityA: "The arithmetic mean of List $L$"
      quantityB: "The median of List $L$"
    prompt: "List $L$ consists of $5$ numbers: $12, 15, 18, 22, x$, where $x > 22$."
    explanation: |
      ### Takeoff
      Because $x > 22$, the $5$ numbers in List $L$ are already arranged in strictly increasing order: $12 < 15 < 18 < 22 < x$. Thus the **median** is locked at the middle ($3\text{rd}$) number, $18$, whereas the **arithmetic mean** grows continuously with $x$. Find the threshold value of $x$ that makes the mean equal to $18$.

      :::tabs
      == tab: Break-Even Threshold & Two-Case Proof
      :::derivation
      == step: Lock In the Median and Express the Mean in Terms of x
      -- why: Since $12 < 15 < 18 < 22 < x$, the median is $18$, and the mean of the $5$ numbers is $\frac{12 + 15 + 18 + 22 + x}{5}$.
      $$\text{Median} = 18, \qquad \text{Mean} = \frac{67 + x}{5}$$

      == step: Solve Mean = Median to Find the Break-Even Threshold
      -- why: Setting $\frac{67 + x}{5} = 18$ shows which value of $x$ balances the list around $18$.
      $$\frac{67 + x}{5} = 18 \implies 67 + x = 90 \implies x = 23$$

      == step: Test Valid Values on Either Side of x = 23 (Within x > 22)
      -- why: Notice that $x$ does NOT have to be an integer, and even among integers $x = 23$ ties while $x = 24$ exceeds $18$! Testing $x = 22.5$ (valid since $22.5 > 22$) and $x = 30$ gives opposite comparisons.
      $$\text{Case 1 } (x = 22.5 > 22): \quad \text{Mean} = \frac{67 + 22.5}{5} = \frac{89.5}{5} = 17.9 < 18 \quad (\text{B greater})$$
      $$\text{Case 2 } (x = 30 > 22): \quad \text{Mean} = \frac{67 + 30}{5} = \frac{97}{5} = 19.4 > 18 \quad (\text{A greater})$$
      [[ans]]Correct Answer: (D) The relationship cannot be determined from the information given.[[/ans]]
      :::

      == tab: Deviation-Balance Shortcut Around 18
      :::derivation
      == step: Sum Deviations from the Median (18)
      -- why: The first four terms have deviations $(12-18) + (15-18) + (18-18) + (22-18) = -6 - 3 + 0 + 4 = -5$. Thus Mean $= 18$ at $x = 18 + 5 = 23$, Mean $< 18$ for $22 < x < 23$, and Mean $> 18$ for $x > 23$.
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Because $x > 22$ allows both $22 < x < 23$ (where $\text{Mean} < 18$) and $x > 23$ (where $\text{Mean} > 18$), the relationship between the mean and median depends on $x$.
      * **Trap (A) — Assuming $x$ Must Be an Integer $\ge 24$:** Even if $x$ were restricted to integers $> 22$, $x = 23$ gives $\text{Mean} = 18 = \text{Median}$ (tie) while $x = 24$ gives $\text{Mean} = 18.2 > 18$, which *still* yields **(D)**!
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2m-q5"
    questionNumber: 5
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "B"
    domain: "Arithmetic / Algebra"
    skill: "Powers of Negative Fractions"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$y < 0 \\implies y^{2k+1} < 0 \\quad \\text{and} \\quad y^{2k} > 0$"
    heuristic: "Check sign parity before comparing magnitude on negative-base exponent problems—an odd power of a negative number is always strictly negative ($y^3 < 0$), while an even power is always strictly positive ($y^4 > 0$), so Quantity B wins immediately."
    actionStep: "Drill Quantitative Comparison Exponent items on $-1 < y < 0$ by classifying odd vs. even powers first before comparing magnitudes."
    quantComparison:
      quantityA: "$y^3$"
      quantityB: "$y^4$"
    prompt: "$-1 < y < 0$"
    explanation: |
      ### Takeoff
      Because $y$ lies strictly between $-1$ and $0$, $y$ is a **negative** proper fraction. Raising a negative number to an **odd** exponent preserves its negative sign, whereas raising it to an **even** exponent produces a strictly positive number.

      :::tabs
      == tab: Sign-Parity Proof
      :::derivation
      == step: Determine the Sign of Quantity A (y³)
      -- why: Since $y < 0$ and the exponent $3$ is odd, the product $y \cdot y \cdot y$ is the product of three negative numbers, which is strictly negative.
      $$y < 0 \implies y^3 < 0$$

      == step: Determine the Sign of Quantity B (y⁴)
      -- why: Since $y \ne 0$ and the exponent $4$ is even, $y^4 = (y^2)^2$ is strictly positive.
      $$y < 0 \implies y^4 > 0$$

      == step: Compare Quantity A and Quantity B
      -- why: Every positive number is strictly greater than every negative number.
      $$\text{Quantity A } (y^3 < 0) < \text{Quantity B } (y^4 > 0)$$
      [[ans]]Correct Answer: (B) Quantity B is greater.[[/ans]]
      :::

      == tab: Plugging In y = −1/2 (Fast Check)
      :::derivation
      == step: Test y = −1/2 Inside (−1, 0)
      -- why: Evaluating $y^3$ and $y^4$ at $y = -\frac{1}{2}$ confirms both sign and magnitude immediately.
      $$y^3 = \left(-\frac{1}{2}\right)^3 = -\frac{1}{8}, \qquad y^4 = \left(-\frac{1}{2}\right)^4 = +\frac{1}{16}$$
      $$-\frac{1}{8} < +\frac{1}{16} \implies \text{Quantity B is greater}$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** For every $y \in (-1, 0)$, $y^3 < 0$ and $y^4 > 0$, so Quantity B is strictly greater.
      * **Trap (A) — Positive Proper-Fraction Reflex ($0 < y < 1$):** For *positive* fractions like $y = \frac{1}{2}$, higher powers get smaller ($y^3 > y^4$). Students who apply that rule without noticing $y < 0$ pick **(A)** by mistake.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2m-q6"
    questionNumber: 6
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Arithmetic"
    skill: "Ratios & Proportions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Value per Part} = \\dfrac{\\text{Total Weight}}{\\text{Sum of Ratio Parts}}$"
      - "$\\text{Gravel} - \\text{Cement} = (5 - 1) \\times \\text{Value per Part}$"
    heuristic: "On multi-part ratio problems asking for the difference between two components, divide the total weight by the sum of all ratio parts ($1 + 3 + 5 = 9$) to get the unit multiplier ($60\\text{ kg}$), then multiply directly by the difference in parts ($5 - 1 = 4$)."
    actionStep: "Drill Part-to-Whole Ratio word problems using the multiplier $x$ ($1x + 3x + 5x = 540$) and underlining whether the prompt asks for a single component or the difference between two components."
    prompt: "A concrete mix is prepared by combining cement, sand, and gravel in the ratio $1 : 3 : 5$ by weight. If a contractor needs to prepare $540$ kilograms of this concrete mix, how many more kilograms of gravel than cement are required?"
    explanation: |
      ### Takeoff
      Represent the weights of cement, sand, and gravel using a common multiplier $x$: $1x$, $3x$, and $5x$. Set their sum equal to the total weight of $540$ kilograms, solve for $x$, and compute the difference between gravel ($5x$) and cement ($1x$).

      :::tabs
      == tab: Ratio-Multiplier Method
      :::derivation
      == step: Sum the Ratio Parts to Find the Unit Multiplier x
      -- why: The ratio $1 : 3 : 5$ divides the $540\text{ kg}$ mix into $1 + 3 + 5 = 9$ equal parts.
      $$1x + 3x + 5x = 540 \implies 9x = 540 \implies x = \frac{540}{9} = 60\text{ kg}$$

      == step: Compute the Difference Between Gravel and Cement
      -- why: Gravel accounts for $5x$ and cement accounts for $1x$, so gravel exceeds cement by $5x - 1x = 4x$.
      $$\text{Gravel} - \text{Cement} = 5x - 1x = 4x = 4(60) = 240\text{ kg}$$
      [[ans]]Correct Answer: (C) $240$[[/ans]]
      :::

      == tab: Individual Component Verification
      :::derivation
      == step: Compute All Three Weights and Verify Their Sum
      -- why: Cement $= 1(60) = 60\text{ kg}$, Sand $= 3(60) = 180\text{ kg}$, Gravel $= 5(60) = 300\text{ kg}$. Check $60 + 180 + 300 = 540\text{ kg}$, and subtract $300 - 60 = 240\text{ kg}$.
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Each ratio part equals $\frac{540}{9} = 60\text{ kg}$, so gravel ($300\text{ kg}$) exceeds cement ($60\text{ kg}$) by $240\text{ kg}$.
      * **Trap (D) — Gravel Alone ($300$):** Reporting the total weight of gravel ($5 \times 60 = 300\text{ kg}$) forgets to subtract the $60\text{ kg}$ of cement.
      * **Trap (A) — Unit Part / Cement Alone ($60$):** Stopping after finding $x = 60\text{ kg}$ gives the weight of cement rather than the difference between gravel and cement.
    options:
      - id: "A"
        text: "$60$"
      - id: "B"
        text: "$180$"
      - id: "C"
        text: "$240$"
      - id: "D"
        text: "$300$"
      - id: "E"
        text: "$360$"

  - id: "gre-t1-q2m-q7"
    questionNumber: 7
    questionType: "FR"
    layout: "single"
    correctAnswer: "21"
    domain: "Algebra"
    skill: "Systems of Linear Equations"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(4x + y) + (2x + 3y) = 6x + 4y = 2(3x + 2y)$"
    heuristic: "Before solving a $2 \\times 2$ system for $x$ and $y$ individually, add or subtract the two equations to see if the target linear combination ($3x + 2y$) appears as a clean multiple."
    actionStep: "Drill GRE Linear-Combination System items by checking $(Eq_1 + Eq_2)$ and $(Eq_1 - Eq_2)$ first to see if you can isolate the requested expression in two lines."
    prompt: "If $4x + y = 23$ and $2x + 3y = 19$, what is the value of $3x + 2y$?"
    explanation: |
      ### Takeoff
      Notice the symmetry in the coefficients of $x$ and $y$: adding $4x + y$ and $2x + 3y$ yields $6x + 4y$, which is **twice** the target expression $3x + 2y$. Add the two equations directly and divide by $2$.

      :::tabs
      == tab: Linear-Combination Shortcut (Fastest)
      :::derivation
      == step: Add the Two Equations Term by Term
      -- why: Summing the left-hand sides produces $6x + 4y = 2(3x + 2y)$, while summing the right-hand sides gives $23 + 19 = 42$.
      $$(4x + y) + (2x + 3y) = 23 + 19$$
      $$6x + 4y = 42$$

      == step: Divide Both Sides by 2 to Isolate 3x + 2y
      -- why: Factoring $2$ out of $6x + 4y$ gives the exact target expression $3x + 2y$.
      $$2(3x + 2y) = 42 \implies 3x + 2y = \frac{42}{2} = 21$$
      [[ans]]Correct Answer: 21[[/ans]]
      :::

      == tab: Elimination Check (Individual Roots)
      :::derivation
      == step: Solve for x and y Separately to Double-Check
      -- why: Multiply $4x + y = 23$ by $3$ to get $12x + 3y = 69$, subtract $2x + 3y = 19$ to get $10x = 50 \implies x = 5$, and substitute back to get $y = 23 - 20 = 3$.
      $$3x + 2y = 3(5) + 2(3) = 15 + 6 = 21$$
      [[ans]]Correct Answer: 21[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 21 is Correct:** Adding the two given equations gives $6x + 4y = 42$, and dividing by $2$ yields $3x + 2y = 21$.
      * **Trap 42 — Forgetting to Divide by $2$:** Stopping after $6x + 4y = 42$ reports twice the requested expression.
    options: []

  - id: "gre-t1-q2m-q8"
    questionNumber: 8
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Geometry"
    skill: "Circles & Sectors"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$L_{\\text{arc}} = \\dfrac{\\theta}{360^\\circ} \\cdot 2\\pi r$"
      - "$P_{\\text{sector}} = L_{\\text{arc}} + 2r$"
    heuristic: "The perimeter of a sector is NOT just its curved arc length ($4\\pi$)—you must enclose the pizza-slice wedge by adding BOTH straight radii ($4\\pi + 12 + 12 = 4\\pi + 24$)."
    actionStep: "Drill Circle Sector Perimeter problems by writing $P_{\\text{sector}} = \\text{Arc} + 2r$ immediately so you never stop at arc length alone or add only one radius."
    prompt: "A sector of a circle with radius $12$ has a central angle of $60^\\circ$. What is the perimeter of the sector?"
    explanation: |
      ### Takeoff
      A sector is bounded by **three** boundary pieces: the curved **arc** plus **two straight radii** meeting at the center of the circle. Compute the arc length for a $60^\circ$ central angle, then add $2r = 24$.

      :::tabs
      == tab: Step-by-Step Sector Perimeter
      :::derivation
      == step: Find the Curved Arc Length
      -- why: A central angle of $60^\circ$ represents $\frac{60^\circ}{360^\circ} = \frac{1}{6}$ of the full circumference $C = 2\pi r$.
      $$L_{\text{arc}} = \frac{60^\circ}{360^\circ} \times 2\pi (12) = \frac{1}{6} \times 24\pi = 4\pi$$

      == step: Add Both Bounding Radii to Close the Perimeter
      -- why: Walking around the entire boundary of the sector covers the curved arc ($4\pi$) and both straight edges of length $r = 12$.
      $$P_{\text{sector}} = L_{\text{arc}} + r + r = 4\pi + 12 + 12 = 4\pi + 24$$
      [[ans]]Correct Answer: (D) $4\pi + 24$[[/ans]]
      :::

      == tab: Formula Verification
      :::derivation
      == step: Substitute r = 12 and θ = 60° into P = (θ/360)2πr + 2r
      -- why: Verify both terms separately: the $\pi$-term comes solely from the arc ($4\pi$), and the constant term comes solely from the two radii ($24$).
      $$P_{\text{sector}} = 4\pi + 24$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** The $60^\circ$ arc has length $\frac{1}{6}(24\pi) = 4\pi$, and adding the two radii ($12 + 12 = 24$) gives $4\pi + 24$.
      * **Trap (A) — Arc Length Alone ($4\pi$):** Stopping at $4\pi$ gives only the curved arc length, omitting the two straight edges of the sector.
      * **Trap (C) — Adding Only One Radius ($4\pi + 12$):** Adding $r$ once instead of $2r$ leaves one side of the sector open.
      * **Trap (B) — Sector Area Formula ($24\pi$):** Computing $\frac{60}{360}\pi(12^2) = 24\pi$ calculates the sector's *area* rather than its *perimeter*.
    options:
      - id: "A"
        text: "$4\\pi$"
      - id: "B"
        text: "$24\\pi$"
      - id: "C"
        text: "$4\\pi + 12$"
      - id: "D"
        text: "$4\\pi + 24$"
      - id: "E"
        text: "$24\\pi + 24$"

  - id: "gre-t1-q2m-q9"
    questionNumber: 9
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Data Analysis"
    skill: "Counting & Permutations"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Arrangements} = (n - k + 1)! \\times k! = 4! \\times 2!$"
    heuristic: "Whenever two items ($A$ and $B$) must appear consecutively in either order, glue them into a single super-item $[AB]$, permute the $4$ resulting objects ($4!$), and multiply by $2!$ for the internal swap ($AB$ vs. $BA$)."
    actionStep: "Drill Adjacent-Block Permutation problems by applying the two-step 'Glue & Swap' rule: count external block arrangements first, then multiply by internal permutations within each glued block."
    prompt: "Five speakers—$A, B, C, D,$ and $E$—are scheduled to give consecutive presentations at a symposium. If Speaker $A$ and Speaker $B$ must speak immediately after one another (in either order), in how many different orders can the five speakers be scheduled?"
    explanation: |
      ### Takeoff
      Because Speakers $A$ and $B$ must appear in adjacent time slots, treat the pair $\{A, B\}$ as a single fused block. Arrange the $4$ resulting items—$\{A, B\}, C, D, E$—and then multiply by the $2$ ways $A$ and $B$ can be ordered inside their block.

      :::tabs
      == tab: Glue-and-Swap Block Method
      :::derivation
      == step: Fuse Speakers A and B into One Block
      -- why: Grouping $A$ and $B$ together reduces the $5$ speakers to $4$ super-items: $[AB],\; C,\; D,\; E$.
      $$\text{External arrangements of } 4 \text{ items} = 4! = 4 \times 3 \times 2 \times 1 = 24$$

      == step: Account for the Internal Order of A and B
      -- why: Within the adjacent block, $A$ can precede $B$ ($AB$) or $B$ can precede $A$ ($BA$), giving $2! = 2$ internal arrangements for each of the $24$ block layouts.
      $$\text{Internal arrangements of } \{A, B\} = 2! = 2$$

      == step: Multiply External and Internal Counts
      -- why: By the Fundamental Counting Principle, multiply the $24$ block orderings by the $2$ internal swap orderings.
      $$\text{Total Valid Schedules} = 4! \times 2! = 24 \times 2 = 48$$
      [[ans]]Correct Answer: (D) $48$[[/ans]]
      :::

      == tab: Slot-Pair Placement Check
      :::derivation
      == step: Pick Adjacent Slot Pairs and Arrange Remaining Speakers
      -- why: In $5$ consecutive slots $(1,2,3,4,5)$, the pair $\{A, B\}$ can occupy $4$ adjacent slot pairs: $(1,2), (2,3), (3,4),$ or $(4,5)$. For each slot pair, there are $2$ orders for $A, B$ and $3! = 6$ orders for $C, D, E$.
      $$4 \times 2 \times 3! = 4 \times 2 \times 6 = 48$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Treating $\{A, B\}$ as one unit gives $4! = 24$ block arrangements, and multiplying by $2! = 2$ internal orders ($AB$ or $BA$) gives $48$.
      * **Trap (B) — Forgetting the Internal Swap ($24$):** Computing $4! = 24$ counts only schedules where $A$ comes before $B$, overlooking *"in either order."*
      * **Trap (A) — Dividing Instead of Multiplying ($12$):** Dividing $4!$ by $2$ instead of multiplying halves the valid count by mistake.
    options:
      - id: "A"
        text: "$12$"
      - id: "B"
        text: "$24$"
      - id: "C"
        text: "$36$"
      - id: "D"
        text: "$48$"
      - id: "E"
        text: "$60$"

  - id: "gre-t1-q2m-q10"
    questionNumber: 10
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["C", "D", "E"]
    domain: "Algebra"
    skill: "Polynomial Inequalities"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(x - r_1)(x - r_2) < 0 \\iff r_1 < x < r_2 \\quad (r_1 < r_2)$"
    heuristic: "A product of two factors $(x - 3)(x + 2)$ is strictly negative if and only if one factor is positive and the other is negative—placing $x$ strictly between the roots $-2$ and $3$, and excluding the boundary roots $-2$ and $3$ themselves."
    actionStep: "Drill Quadratic & Factored Inequalities on Multi-Select items by marking the roots on a number line, checking strict vs. non-strict inequality symbols, and testing every integer option."
    prompt: |
      Select **all** answer choices that apply.

      If $x$ is an integer such that $(x - 3)(x + 2) < 0$, which of the following could be the value of $x$?
    explanation: |
      ### Takeoff
      The factored quadratic $(x - 3)(x + 2)$ changes sign at its roots $x = -2$ and $x = 3$. Because the inequality is **strict** ($< 0$), $x$ must lie strictly between $-2$ and $3$, excluding both endpoints.

      :::tabs
      == tab: Root Interval & Integer Filter
      :::derivation
      == step: Identify the Roots and Sign Intervals
      -- why: The product $(x - 3)(x + 2)$ is negative only when $(x + 2) > 0$ and $(x - 3) < 0$ simultaneously, which occurs strictly between the two roots $-2$ and $3$.
      $$(x - 3)(x + 2) < 0 \iff -2 < x < 3$$

      == step: List All Integers Strictly Inside (−2, 3)
      -- why: Because $x$ is an integer satisfying $-2 < x < 3$, the endpoints $-2$ and $3$ are excluded (they make the product equal $0$, not $< 0$).
      $$x \in \{-1,\; 0,\; 1,\; 2\}$$

      == step: Match Against the Six Answer Choices
      -- why: Select every listed choice belonging to $\{-1, 0, 1, 2\}$: **$-1$ (C)**, **$0$ (D)**, and **$2$ (E)**.
      $$\text{Valid choices: } \text{(C) } -1,\quad \text{(D) } 0,\quad \text{(E) } 2$$
      [[ans]]Correct Answers: (C) $-1$, (D) $0$, and (E) $2$[[/ans]]
      :::

      == tab: Direct Choice Substitution Check
      :::derivation
      == step: Plug Each Candidate Choice into (x − 3)(x + 2)
      -- why: Evaluating $(x - 3)(x + 2)$ directly at each candidate confirms the sign immediately.
      $$\text{(A) } x = -3 \implies (-6)(-1) = +6 \not< 0 \quad \times$$
      $$\text{(B) } x = -2 \implies (-5)(0) = 0 \not< 0 \quad \times$$
      $$\text{(C) } x = -1 \implies (-4)(+1) = -4 < 0 \quad \checkmark$$
      $$\text{(D) } x = 0 \implies (-3)(+2) = -6 < 0 \quad \checkmark$$
      $$\text{(E) } x = 2 \implies (-1)(+4) = -4 < 0 \quad \checkmark$$
      $$\text{(F) } x = 3 \implies (0)(+5) = 0 \not< 0 \quad \times$$
      [[ans]]Correct Answers: (C), (D), and (E)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C), (D), and (E) are Correct:** All three integers $-1$, $0$, and $2$ satisfy $-2 < x < 3$ and yield a negative product.
      * **Trap (B) & Trap (F) — Endpoint Inclusion ($-2$ and $3$):** At $x = -2$ and $x = 3$, $(x - 3)(x + 2) = 0$, which fails the *strict* inequality $< 0$.
      * **Trap (A) — Double-Negative Sign Oversight ($-3$):** At $x = -3$, *both* factors are negative ($(-6)(-1) = +6 > 0$), so their product is positive rather than negative.
    options:
      - id: "A"
        text: "$-3$"
      - id: "B"
        text: "$-2$"
      - id: "C"
        text: "$-1$"
      - id: "D"
        text: "$0$"
      - id: "E"
        text: "$2$"
      - id: "F"
        text: "$3$"

  - id: "gre-t1-q2m-q11"
    questionNumber: 11
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Data Interpretation (Sub-Category Counts)"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Monthly-Pass Riders} = (\\text{Average Weekday Ridership}) \\times (\\text{Monthly-Pass Riders \\%})$"
    heuristic: "Multiply each line's weekday ridership by its own monthly-pass percentage separately before subtracting—never subtract the percentages ($65\\% - 40\\%$) directly because the two lines have different total ridership bases."
    actionStep: "Drill Data Interpretation Percentage-Breakdown table items by computing exact rider counts per row first and keeping them on your scratchpad for the remaining questions in the set."
    stimulus: |
      **Metro Commuter Rail Weekday Ridership and Fare Type by Line (October 2025)**

      | **Rail Line** | **Average Weekday Ridership** | **Monthly-Pass Riders (%)** | **Single-Ride Ticket Price** |
      | :--- | :---: | :---: | :---: |
      | Red Line | $24,000$ | $65\%$ | &dollar;$3.50$ |
      | Blue Line | $18,000$ | $50\%$ | &dollar;$3.00$ |
      | Green Line | $15,000$ | $40\%$ | &dollar;$2.50$ |
      | Yellow Line | $13,000$ | $60\%$ | &dollar;$3.00$ |
      | **All Lines** | $\mathbf{70,000}$ | — | — |

      *Note: Every weekday rider uses either a monthly pass or a single-ride ticket.*
    prompt: "On an average weekday in October 2025, how many more monthly-pass riders used the Red Line than used the Green Line?"
    explanation: |
      ### Takeoff
      Read the **Average Weekday Ridership** and **Monthly-Pass Riders (%)** columns for the **Red Line** and **Green Line**, compute the number of monthly-pass riders on each line, and take their difference.

      :::tabs
      == tab: Row-by-Row Rider Count & Difference
      :::derivation
      == step: Calculate Red Line Monthly-Pass Riders
      -- why: Multiply Red Line weekday ridership ($24,000$) by $65\% = 0.65$.
      $$\text{Red Line Pass Riders} = 0.65 \times 24,000 = 15,600$$

      == step: Calculate Green Line Monthly-Pass Riders
      -- why: Multiply Green Line weekday ridership ($15,000$) by $40\% = 0.40$.
      $$\text{Green Line Pass Riders} = 0.40 \times 15,000 = 6,000$$

      == step: Subtract Green Line from Red Line
      -- why: Find how many more monthly-pass riders used the Red Line than the Green Line.
      $$\text{Difference} = 15,600 - 6,000 = 9,600$$
      [[ans]]Correct Answer: (C) $9,600$[[/ans]]
      :::

      == tab: Quick Percent Decomposition
      :::derivation
      == step: Break 65% into 50% + 10% + 5% Mentally
      -- why: $50\%$ of $24,000 = 12,000$, $10\% = 2,400$, and $5\% = 1,200 \implies 12,000 + 2,400 + 1,200 = 15,600$; $40\%$ of $15,000 = 4 \times 1,500 = 6,000$.
      $$15,600 - 6,000 = 9,600$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Red Line had $15,600$ monthly-pass riders and Green Line had $6,000$, giving a difference of $9,600$.
      * **Trap (B) — Total Ridership Difference ($9,000$):** Subtracting total weekday ridership ($24,000 - 15,000 = 9,000$) ignores the monthly-pass percentages.
      * **Trap (A) & Trap (E) — Single-Line Counts ($6,000$ / $15,600$):** Reporting Green Line pass riders ($6,000$) or Red Line pass riders ($15,600$) stops before taking the difference.
    options:
      - id: "A"
        text: "$6,000$"
      - id: "B"
        text: "$9,000$"
      - id: "C"
        text: "$9,600$"
      - id: "D"
        text: "$12,000$"
      - id: "E"
        text: "$15,600$"

  - id: "gre-t1-q2m-q12"
    questionNumber: 12
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Data Interpretation (Revenue & Percents)"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Single-Ride Share} = 100\\% - \\text{Monthly-Pass Share}$"
      - "$\\text{Single-Ride Revenue} = (\\text{Single-Ride Riders}) \\times (\\text{Single-Ride Ticket Price})$"
    heuristic: "Use the table footnote ('Every weekday rider uses either a monthly pass or a single-ride ticket') to take the complement percentage ($100\\% - \\text{Pass \\%}$) for single-ride riders before multiplying by the ticket price."
    actionStep: "Drill Two-Category Complement Data Interpretation problems by subtracting the given category percentage from $100\\%$ first so you never multiply ticket price by the wrong rider group."
    stimulus: |
      **Metro Commuter Rail Weekday Ridership and Fare Type by Line (October 2025)**

      | **Rail Line** | **Average Weekday Ridership** | **Monthly-Pass Riders (%)** | **Single-Ride Ticket Price** |
      | :--- | :---: | :---: | :---: |
      | Red Line | $24,000$ | $65\%$ | &dollar;$3.50$ |
      | Blue Line | $18,000$ | $50\%$ | &dollar;$3.00$ |
      | Green Line | $15,000$ | $40\%$ | &dollar;$2.50$ |
      | Yellow Line | $13,000$ | $60\%$ | &dollar;$3.00$ |
      | **All Lines** | $\mathbf{70,000}$ | — | — |

      *Note: Every weekday rider uses either a monthly pass or a single-ride ticket.*
    prompt: "On an average weekday in October 2025, what was the total revenue collected from single-ride tickets on the Blue Line and Yellow Line combined?"
    explanation: |
      ### Takeoff
      Because every weekday rider uses *either* a monthly pass *or* a single-ride ticket, the **single-ride percentage** on each line is $100\% - \text{Monthly-Pass Riders (\%)}$. Compute single-ride riders and ticket revenue for the **Blue Line** and **Yellow Line**, then sum both amounts.

      :::tabs
      == tab: Line-by-Line Revenue Calculation
      :::derivation
      == step: Calculate Blue Line Single-Ride Revenue
      -- why: Blue Line has $100\% - 50\% = 50\%$ single-ride riders out of $18,000$, each paying &dollar;$3.00$.
      $$\text{Blue Single Riders} = 0.50 \times 18,000 = 9,000$$
      $$\text{Blue Revenue} = 9,000 \times 3.00 = 27,000$$

      == step: Calculate Yellow Line Single-Ride Revenue
      -- why: Yellow Line has $100\% - 60\% = 40\%$ single-ride riders out of $13,000$, each paying &dollar;$3.00$.
      $$\text{Yellow Single Riders} = 0.40 \times 13,000 = 5,200$$
      $$\text{Yellow Revenue} = 5,200 \times 3.00 = 15,600$$

      == step: Sum Blue Line and Yellow Line Revenue
      -- why: Add the two single-ride ticket revenue figures together.
      $$\text{Total Revenue} = 27,000 + 15,600 = 42,600$$
      [[ans]]Correct Answer: (C) &dollar;$42,600$[[/ans]]
      :::

      == tab: Common-Ticket-Price Shortcut ($3.00 on Both Lines)
      :::derivation
      == step: Pool Single-Ride Riders First Since Both Lines Charge $3.00
      -- why: Both Blue Line and Yellow Line charge &dollar;$3.00$ per single-ride ticket, so you can sum their single-ride riders ($9,000 + 5,200 = 14,200$) and multiply once by &dollar;$3.00$.
      $$(9,000 + 5,200) \times 3.00 = 14,200 \times 3 = 42,600$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Blue Line collected &dollar;$27,000$ ($9,000 \times &dollar;$3.00$) and Yellow Line collected &dollar;$15,600$ ($5,200 \times &dollar;$3.00$), totaling &dollar;$42,600$.
      * **Trap (D) — Using Monthly-Pass Percentage for Yellow Line ($&dollar;$50,400$):** Multiplying $13,000$ by $60\%$ ($7,800$ pass riders) instead of the complement $40\%$ ($5,200$ single-ride riders) gives $9,000 + 7,800 = 16,800$ riders $\times &dollar;$3.00 = &dollar;$50,400$.
      * **Trap (E) — Charging Single-Ride Fares to All Riders ($&dollar;$93,000$):** Multiplying total ridership $(18,000 + 13,000) \times &dollar;$3.00 = &dollar;$93,000$ ignores that monthly-pass riders do not buy single-ride tickets.
    options:
      - id: "A"
        text: "&dollar;$27,000$"
      - id: "B"
        text: "&dollar;$39,000$"
      - id: "C"
        text: "&dollar;$42,600$"
      - id: "D"
        text: "&dollar;$50,400$"
      - id: "E"
        text: "&dollar;$93,000$"

  - id: "gre-t1-q2m-q13"
    questionNumber: 13
    questionType: "MS"
    layout: "split"
    minSelections: 1
    correctAnswer: ["A"]
    domain: "Data Analysis"
    skill: "Data Interpretation (Multi-Select)"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Single-Ride Riders} = (\\text{Total Ridership}) \\times (1 - \\text{Monthly-Pass Share})$"
      - "$\\text{Line Share} = \\dfrac{\\text{Line Ridership}}{\\text{All-Lines Total Ridership}}$"
    heuristic: "On Data Interpretation Multi-Select items, compute both sub-categories (Monthly-Pass and Single-Ride counts) for all four rows once—checking weighted totals, ties ('more... than any other' requires strictly greater, not tied), and exact ratios in seconds."
    actionStep: "Drill Data Interpretation Multi-Select items by building a two-column rider count scratchpad (Pass Riders vs. Single-Ride Riders) so you spot ties and exact totals immediately."
    stimulus: |
      **Metro Commuter Rail Weekday Ridership and Fare Type by Line (October 2025)**

      | **Rail Line** | **Average Weekday Ridership** | **Monthly-Pass Riders (%)** | **Single-Ride Ticket Price** |
      | :--- | :---: | :---: | :---: |
      | Red Line | $24,000$ | $65\%$ | &dollar;$3.50$ |
      | Blue Line | $18,000$ | $50\%$ | &dollar;$3.00$ |
      | Green Line | $15,000$ | $40\%$ | &dollar;$2.50$ |
      | Yellow Line | $13,000$ | $60\%$ | &dollar;$3.00$ |
      | **All Lines** | $\mathbf{70,000}$ | — | — |

      *Note: Every weekday rider uses either a monthly pass or a single-ride ticket.*
    prompt: |
      Consider each of the choices separately and select **all** that apply.

      Which of the following statements are supported by the table?
    explanation: |
      ### Takeoff
      Evaluate each statement independently by computing the exact **monthly-pass** and **single-ride** rider counts for each of the four rail lines and comparing them against the **All Lines** total of $70,000$ weekday riders.

      :::tabs
      == tab: Complete Ridership Audit
      :::derivation
      == step: Audit Statement A (More Than Half Used a Monthly Pass)
      -- why: Sum the monthly-pass riders across all four lines and compare against half of $70,000$ ($35,000$).
      $$\text{Red Pass} = 0.65(24,000) = 15,600, \qquad \text{Blue Pass} = 0.50(18,000) = 9,000$$
      $$\text{Green Pass} = 0.40(15,000) = 6,000, \qquad \text{Yellow Pass} = 0.60(13,000) = 7,800$$
      $$\text{Total Monthly-Pass Riders} = 15,600 + 9,000 + 6,000 + 7,800 = 38,400 > 35,000 \quad \checkmark$$

      == step: Audit Statement B (Green Line Had More Single-Ride Riders Than Any Other Line)
      -- why: Compute single-ride riders ($100\% - \text{Pass \%}$) for each line and check whether Green Line is strictly greater than every other line.
      $$\text{Red Single} = 0.35(24,000) = 8,400, \qquad \text{Blue Single} = 0.50(18,000) = 9,000$$
      $$\text{Green Single} = 0.60(15,000) = 9,000, \qquad \text{Yellow Single} = 0.40(13,000) = 5,200$$
      $$\text{Green Single } (9,000) = \text{Blue Single } (9,000) \implies \text{tied, NOT strictly more} \quad \times$$

      == step: Audit Statement C (Exactly 20% Used the Yellow Line)
      -- why: Divide Yellow Line weekday ridership ($13,000$) by total ridership ($70,000$) and compare with $20\% = 0.20$ ($14,000$ riders).
      $$\text{Yellow Line Share} = \frac{13,000}{70,000} = \frac{13}{70} \approx 18.57\% \ne 20\% \quad \times$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::

      == tab: Quick Weighted-Deviation Check for Statement A
      :::derivation
      == step: Compare Riders Above 50% Against Riders Below 50%
      -- why: Blue Line is right at $50\%$ ($0$ net deviation); Red Line is $+15\%$ above $50\%$ on $24,000$ ($+3,600$), Yellow Line is $+10\%$ on $13,000$ ($+1,300$), and Green Line is $-10\%$ on $15,000$ ($-1,500$). Net surplus $= +3,600 + 1,300 - 1,500 = +3,400$ above $35,000$, confirming $38,400 > 35,000$.
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** Total monthly-pass riders equal $38,400$, which is $\frac{38,400}{70,000} \approx 54.86\% > 50\%$ of all weekday riders.
      * **Trap (B) — Overlooking the Tie with Blue Line:** Green Line had the highest *percentage* of single-ride riders ($60\%$), but in actual *headcount* both Green Line ($60\% \times 15,000 = 9,000$) and Blue Line ($50\% \times 18,000 = 9,000$) tied at $9,000$, falsifying *"more... than any other line."*
      * **Trap (C) — Misreading $13,000 / 70,000$ as $20\%$:** $20\%$ of $70,000$ is $14,000$, whereas Yellow Line carried $13,000$ riders ($\approx 18.57\%$).
    options:
      - id: "A"
        text: "More than half of all weekday riders across the four lines combined used a monthly pass."
      - id: "B"
        text: "The Green Line had more single-ride ticket riders than any other line."
      - id: "C"
        text: "Exactly $20\\%$ of all weekday riders across the four lines used the Yellow Line."

  - id: "gre-t1-q2m-q14"
    questionNumber: 14
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Arithmetic"
    skill: "Cyclicity & Units Digits"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$7^1 \\equiv 7,\\; 7^2 \\equiv 9,\\; 7^3 \\equiv 3,\\; 7^4 \\equiv 1 \\pmod{10} \\quad (\\text{cycle length } 4)$"
      - "$3^1 \\equiv 3,\\; 3^2 \\equiv 9,\\; 3^3 \\equiv 7,\\; 3^4 \\equiv 1 \\pmod{10} \\quad (\\text{cycle length } 4)$"
    heuristic: "Units digits of powers of $7$ and $3$ repeat in cycles of $4$—divide each exponent by $4$, match the remainder ($1, 2, 3,$ or $0 \\to 4\text{th}$ term) to its units digit, and add the two units digits modulo $10$."
    actionStep: "Drill Units-Digit Cyclicity problems by reducing every exponent modulo $4$ (remembering that remainder $0$ corresponds to the $4\text{th}$ power in the cycle, never the $0\text{th}$)."
    prompt: "What is the units digit of $7^{38} + 3^{21}$?"
    explanation: |
      ### Takeoff
      The units digit of a sum depends solely on the units digits of its addends. Find the units digits of $7^{38}$ and $3^{21}$ separately using their $4$-step repeating units-digit cycles, then add those two digits together.

      :::tabs
      == tab: Cycle-of-4 Remainder Method
      :::derivation
      == step: Find the Units Digit of 7³⁸
      -- why: The units digits of powers of $7$ repeat every $4$ exponents: $(7, 9, 3, 1)$. Divide $38$ by $4$: $38 = 4(9) + 2$, leaving remainder $2$, which matches the $2\text{nd}$ position in the cycle ($7^2 = 49$).
      $$7^1 \to 7,\quad 7^2 \to 9,\quad 7^3 \to 3,\quad 7^4 \to 1$$
      $$38 = 4(9) + 2 \implies 7^{38} \text{ has units digit } 9$$

      == step: Find the Units Digit of 3²¹
      -- why: The units digits of powers of $3$ also repeat every $4$ exponents: $(3, 9, 7, 1)$. Divide $21$ by $4$: $21 = 4(5) + 1$, leaving remainder $1$, which matches the $1\text{st}$ position in the cycle ($3^1 = 3$).
      $$3^1 \to 3,\quad 3^2 \to 9,\quad 3^3 \to 7,\quad 3^4 \to 1$$
      $$21 = 4(5) + 1 \implies 3^{21} \text{ has units digit } 3$$

      == step: Add the Units Digits Modulo 10
      -- why: Add the units digit of $7^{38}$ ($9$) and the units digit of $3^{21}$ ($3$), then take the units digit of their sum.
      $$9 + 3 = 12 \implies \text{units digit is } 2$$
      [[ans]]Correct Answer: (B) $2$[[/ans]]
      :::

      == tab: 4th-Power Reduction Shortcut
      :::derivation
      == step: Factor Out Multiples of 4 Since 7⁴ and 3⁴ Both End in 1
      -- why: Any integer ending in $1$ raised to any positive power still ends in $1$, so $7^{36} = (7^4)^9$ ends in $1$ and $3^{20} = (3^4)^5$ ends in $1$.
      $$7^{38} = (7^4)^9 \cdot 7^2 \equiv 1 \cdot 9 = 9 \pmod{10}$$
      $$3^{21} = (3^4)^5 \cdot 3^1 \equiv 1 \cdot 3 = 3 \pmod{10}$$
      $$9 + 3 = 12 \equiv 2 \pmod{10}$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** $7^{38}$ ends in $9$ and $3^{21}$ ends in $3$; since $9 + 3 = 12$, the sum ends in $2$.
      * **Trap (A) — Multiplying Instead of Adding or Mis-Indexing Remainder $2$ ($0$):** Picking $7$ instead of $9$ for $7^{38}$ gives $7 + 3 = 10 \to 0$.
      * **Trap (D) — Swapping Cycles ($6$):** Using $7$ for $7^{38}$ and $9$ for $3^{21}$ yields $7 + 9 = 16 \to 6$.
    options:
      - id: "A"
        text: "$0$"
      - id: "B"
        text: "$2$"
      - id: "C"
        text: "$4$"
      - id: "D"
        text: "$6$"
      - id: "E"
        text: "$8$"

  - id: "gre-t1-q2m-q15"
    questionNumber: 15
    questionType: "FR"
    layout: "single"
    correctAnswer: "27"
    domain: "Geometry"
    skill: "Coordinate Geometry & Triangle Area"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x\\text{-intercept: set } y = 0; \\quad y\\text{-intercept: set } x = 0$"
      - "$\\text{Area}_{\\triangle} = \\dfrac{1}{2} \\times \\text{base} \\times \\text{height}$"
    heuristic: "When a triangle is bounded by two lines and the $x$-axis, find its three vertices immediately: the two $x$-intercepts ($y = 0$) define the horizontal base along the $x$-axis, and the $y$-coordinate of the two lines' intersection gives the perpendicular height."
    actionStep: "Drill Coordinate-Geometry Bounded-Triangle Numeric Entry items by finding the two axis intercepts for the base and the intersection point's perpendicular coordinate for the height."
    prompt: "In the $xy$-plane, line $\\ell$ has equation $y = 2x + 6$ and line $m$ has equation $y = -x + 6$. What is the area of the triangle bounded by line $\\ell$, line $m$, and the $x$-axis?"
    explanation: |
      ### Takeoff
      The triangle bounded by line $\ell$, line $m$, and the $x$-axis has three vertices: the $x$-intercept of line $\ell$, the $x$-intercept of line $m$, and the intersection point of lines $\ell$ and $m$. Because the base lies flat along the $x$-axis ($y = 0$), its length is the horizontal distance between the two $x$-intercepts, and its height is the $y$-coordinate of the top vertex.

      :::tabs
      == tab: Intercepts & Intersection Vertex Method
      :::derivation
      == step: Find the x-Intercepts of Both Lines (Set y = 0)
      -- why: Setting $y = 0$ in each line's equation locates the two base vertices on the $x$-axis.
      $$\text{Line } \ell: \quad 0 = 2x + 6 \implies x = -3 \implies (-3, 0)$$
      $$\text{Line } m: \quad 0 = -x + 6 \implies x = 6 \implies (6, 0)$$

      == step: Find the Intersection Vertex of Lines ℓ and m
      -- why: Both equations share the exact same $y$-intercept ($b = 6$), so they intersect right on the $y$-axis at $(0, 6)$.
      $$2x + 6 = -x + 6 \implies 3x = 0 \implies x = 0,\; y = 6 \implies (0, 6)$$

      == step: Compute Base, Height, and Triangle Area
      -- why: The base runs along the $x$-axis from $x = -3$ to $x = 6$, and the altitude drops straight down from $(0, 6)$ to the $x$-axis.
      $$\text{Base} = 6 - (-3) = 9, \qquad \text{Height} = 6$$
      $$\text{Area} = \frac{1}{2} \times \text{Base} \times \text{Height} = \frac{1}{2}(9)(6) = 27$$
      [[ans]]Correct Answer: 27[[/ans]]
      :::

      == tab: Split into Two Right Triangles Along the y-Axis
      :::derivation
      == step: Sum Left and Right Right-Triangle Areas
      -- why: The $y$-axis splits the triangle into a left right triangle with legs $3$ and $6$ (area $\frac{1}{2}(3)(6) = 9$) and a right right triangle with legs $6$ and $6$ (area $\frac{1}{2}(6)(6) = 18$).
      $$\text{Total Area} = 9 + 18 = 27$$
      [[ans]]Correct Answer: 27[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 27 is Correct:** The triangle has vertices $(-3, 0)$, $(6, 0)$, and $(0, 6)$, giving base $6 - (-3) = 9$, height $6$, and area $\frac{1}{2}(9)(6) = 27$.
      * **Trap 9 — Subtracting Positive Distances ($6 - 3 = 3$):** Using $6 - 3 = 3$ instead of $6 - (-3) = 9$ for the horizontal span between $x = -3$ and $x = 6$ yields $\frac{1}{2}(3)(6) = 9$.
      * **Trap 54 — Forgetting the $\frac{1}{2}$ Factor:** Computing $\text{base} \times \text{height} = 9 \times 6 = 54$ forgets to divide by $2$.
    options: []

---
