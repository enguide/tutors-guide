---
sectionId: "gre-t1-q2e"
sectionTitle: "Quantitative Reasoning - Section 2"
sectionOrder: 4
timeLimit: 1560
questions:
  - id: "gre-t1-q2e-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Arithmetic"
    skill: "Fractions & Percents"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\dfrac{a}{b} \\text{ of } N = \\dfrac{a}{b} \\times N$"
      - "$p\\% \\text{ of } N = \\dfrac{p}{100} \\times N$"
    heuristic: "Convert both 'of' phrases directly into multiplication—cancel denominators before multiplying ($80 \\div 5 = 16$, then $3 \\times 16 = 48$) and use the fact that $p\\%$ of $100$ is simply $p$ ($45$)."
    actionStep: "Drill Fraction-vs.-Percent Quantitative Comparison items by evaluating both expressions to exact integers before comparing."
    quantComparison:
      quantityA: "$\\dfrac{3}{5}$ of $80$"
      quantityB: "$45\\%$ of $100$"
    prompt: ""
    explanation: |
      ### Takeoff
      Translate both **Quantity A** and **Quantity B** from verbal *"of"* expressions into direct arithmetic products, evaluate each cleanly, and compare the resulting numbers.

      :::tabs
      == tab: Direct Evaluation
      :::derivation
      == step: Evaluate Quantity A (3/5 of 80)
      -- why: Divide $80$ by $5$ first ($80 \div 5 = 16$) to keep numbers small, then multiply by $3$.
      $$\text{Quantity A} = \frac{3}{5} \times 80 = 3 \times 16 = 48$$

      == step: Evaluate Quantity B (45% of 100)
      -- why: By definition, $45\%$ means $\frac{45}{100}$, so $45\%$ of $100$ equals $45$.
      $$\text{Quantity B} = 0.45 \times 100 = 45$$

      == step: Compare Quantity A and Quantity B
      -- why: Compare $48$ directly against $45$.
      $$\text{Quantity A } (48) > \text{Quantity B } (45)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Percent-Equivalent Shortcut
      :::derivation
      == step: Convert Both to Percentages of Comparable Bases
      -- why: Since $\frac{3}{5} = 60\%$, Quantity A is $60\%$ of $80$ ($48$), while Quantity B is $45\%$ of $100$ ($45$).
      $$48 > 45 \implies \text{Quantity A is greater}$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** $\frac{3}{5}$ of $80$ equals $48$, which is strictly greater than $45\%$ of $100$ ($45$).
      * **Trap (B) — Comparing Base Sizes ($100 > 80$):** Picking **(B)** because $100 > 80$ ignores that $\frac{3}{5} = 60\%$ is a much larger fraction than $45\%$.
      * **Trap (C) — Miscomputing $\frac{3}{5}$ of $80$ as $45$:** Rushing $80 \div 5 = 15$ instead of $16$ gives $3 \times 15 = 45$, creating a false tie.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2e-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Linear Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$4x + 7 = 23 \\implies 4x = 16 \\implies 2x = 8$"
    heuristic: "Notice that Quantity A asks for $2x$ rather than $x$—once you isolate $4x = 16$, you can divide by $2$ immediately to get $2x = 8$, or solve for $x = 4$ and double it."
    actionStep: "Drill Quantitative Comparison Linear Equation items by checking whether Quantity A asks for $x$ or a multiple like $2x$ before comparing."
    quantComparison:
      quantityA: "$2x$"
      quantityB: "$9$"
    prompt: "$4x + 7 = 23$"
    explanation: |
      ### Takeoff
      Solve the linear equation $4x + 7 = 23$ to determine the exact value of $2x$, then compare **Quantity A** ($2x$) against **Quantity B** ($9$).

      :::tabs
      == tab: Standard Linear Isolation
      :::derivation
      == step: Subtract 7 from Both Sides
      -- why: Isolate the variable term $4x$ on the left side.
      $$4x + 7 = 23 \implies 4x = 23 - 7 \implies 4x = 16$$

      == step: Solve for x and Evaluate Quantity A (2x)
      -- why: Divide both sides by $4$ to find $x = 4$, then multiply by $2$ for Quantity A.
      $$x = \frac{16}{4} = 4 \implies \text{Quantity A} = 2x = 2(4) = 8$$

      == step: Compare Quantity A and Quantity B
      -- why: Compare $8$ directly against $9$.
      $$\text{Quantity A } (8) < \text{Quantity B } (9)$$
      [[ans]]Correct Answer: (B) Quantity B is greater.[[/ans]]
      :::

      == tab: Half-Equation Shortcut
      :::derivation
      == step: Divide 4x = 16 Directly by 2
      -- why: Since Quantity A is $2x$ and $4x = 2(2x)$, dividing $4x = 16$ by $2$ yields $2x = 8$ in one step.
      $$4x = 16 \implies 2x = 8 < 9$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Solving $4x + 7 = 23$ yields $x = 4$, so Quantity A is $2x = 8$, which is less than Quantity B ($9$).
      * **Trap (A) — Adding $7$ Instead of Subtracting ($4x = 30$):** Adding $23 + 7 = 30$ gives $2x = 15 > 9$, flipping the answer to **(A)**.
      * **Trap — Reporting $x = 4$ Instead of $2x = 8$:** Although $4 < 9$ happens to give the same direction here, always compute the exact expression in Quantity A ($2x$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2e-q3"
    questionNumber: 3
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "D"
    domain: "Geometry"
    skill: "Rectangles & Area"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P_{\\text{rectangle}} = 2(\\ell + w) = 20 + 2w$"
      - "$A_{\\text{rectangle}} = \\ell \\times w = 10w$"
      - "$20 + 2w = 10w \\iff 8w = 20 \\iff w = 2.5$"
    heuristic: "Express both Perimeter ($20 + 2w$) and Area ($10w$) in terms of $w$, find where they tie ($w = 2.5$), and test one valid width below $2.5$ ($w = 1$) and one above $2.5$ ($w = 5$) to prove the relationship varies."
    actionStep: "Drill Quantitative Comparison Perimeter-vs.-Area items by finding the break-even dimension where $\\text{Perimeter} = \\text{Area}$ and testing values on both sides of that threshold."
    quantComparison:
      quantityA: "The perimeter of rectangle $R$"
      quantityB: "The area of rectangle $R$"
    prompt: "Rectangle $R$ has length $10$ and width $w$, where $w > 0$."
    explanation: |
      ### Takeoff
      Write both **Quantity A** (perimeter) and **Quantity B** (area) as functions of the positive width $w$, then test small and large positive values of $w$ to see whether one quantity is always larger or whether the comparison reverses.

      :::tabs
      == tab: Algebraic Expressions & Two-Case Test
      :::derivation
      == step: Express Perimeter and Area in Terms of w
      -- why: For a rectangle with length $\ell = 10$ and width $w$, perimeter is $2\ell + 2w$ and area is $\ell w$.
      $$\text{Quantity A (Perimeter)} = 2(10) + 2w = 20 + 2w$$
      $$\text{Quantity B (Area)} = 10w$$

      == step: Test a Small Width (w = 1) and a Larger Width (w = 5)
      -- why: Because $w > 0$ allows any positive real number, testing $w = 1$ and $w = 5$ checks whether the ordering stays fixed.
      $$\text{Case 1 } (w = 1): \quad \text{Perimeter} = 20 + 2(1) = 22 > \text{Area} = 10(1) = 10 \quad (\text{A greater})$$
      $$\text{Case 2 } (w = 5): \quad \text{Perimeter} = 20 + 2(5) = 30 < \text{Area} = 10(5) = 50 \quad (\text{B greater})$$

      == step: Conclude Indeterminacy
      -- why: Since Quantity A is greater when $w = 1$ and Quantity B is greater when $w = 5$, the relationship cannot be determined from $w > 0$ alone.
      [[ans]]Correct Answer: (D) The relationship cannot be determined from the information given.[[/ans]]
      :::

      == tab: Break-Even Threshold Check
      :::derivation
      == step: Solve Perimeter = Area for the Crossover Width
      -- why: Setting $20 + 2w = 10w$ gives $8w = 20 \implies w = 2.5$, proving $\text{A} > \text{B}$ for $0 < w < 2.5$, $\text{A} = \text{B}$ at $w = 2.5$, and $\text{A} < \text{B}$ for $w > 2.5$.
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** Perimeter ($20 + 2w$) exceeds area ($10w$) whenever $0 < w < 2.5$, ties at $w = 2.5$, and is smaller than area whenever $w > 2.5$.
      * **Trap (B) — Plugging In Only a Moderate Integer ($w = 4$ or $5$):** Testing only one "typical" rectangle such as $10 \times 5$ makes area ($50$) look larger than perimeter ($30$), missing skinny rectangles like $10 \times 1$ where perimeter ($22$) exceeds area ($10$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2e-q4"
    questionNumber: 4
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Data Analysis"
    skill: "Mean & Median"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Mean} = \\dfrac{\\sum x_i}{n}$"
      - "$\\text{Odd } n \\implies \\text{Median} = \\text{middle } \\left(\\dfrac{n+1}{2}\\right)\\text{-th ordered value}$"
    heuristic: "Verify that the $5$ numbers are already sorted in ascending order to read off the $3\\text{rd}$ term ($11$) as the median, then pair numbers symmetrically ($6 + 14 = 20$, $10 + 19 + 11 = 40$) to sum all $5$ values ($60$) and divide by $5$ ($12$)."
    actionStep: "Drill Mean-vs.-Median Quantitative Comparison items by grouping complementary numbers when summing and always verifying ascending order before picking the middle term."
    quantComparison:
      quantityA: "The arithmetic mean of the five numbers"
      quantityB: "The median of the five numbers"
    prompt: "Consider the set of five numbers: $\\{6, 10, 11, 14, 19\\}$."
    explanation: |
      ### Takeoff
      The five numbers $\{6, 10, 11, 14, 19\}$ are already listed in strictly increasing order. Read the middle ($3\text{rd}$) value for the **median**, compute $\frac{\text{Sum}}{5}$ for the **arithmetic mean**, and compare the two values.

      :::tabs
      == tab: Sum & Middle-Term Calculation
      :::derivation
      == step: Compute the Arithmetic Mean (Quantity A)
      -- why: Group numbers into clean tens ($6 + 14 = 20$ and $11 + 19 = 30$, plus $10$) to sum all five values quickly, then divide by $5$.
      $$\text{Sum} = (6 + 14) + (11 + 19) + 10 = 20 + 30 + 10 = 60$$
      $$\text{Quantity A (Mean)} = \frac{60}{5} = 12$$

      == step: Identify the Median (Quantity B)
      -- why: Because $6 < 10 < 11 < 14 < 19$ is sorted and $n = 5$ is odd, the median is the $3\text{rd}$ number.
      $$\text{Quantity B (Median)} = 11$$

      == step: Compare Quantity A and Quantity B
      -- why: Compare the arithmetic mean ($12$) directly against the median ($11$).
      $$\text{Quantity A } (12) > \text{Quantity B } (11)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Deviation-from-11 Shortcut
      :::derivation
      == step: Sum Signed Distances from the Median (11)
      -- why: Deviations from $11$ are $(6 - 11) + (10 - 11) + (11 - 11) + (14 - 11) + (19 - 11) = -5 - 1 + 0 + 3 + 8 = +5 > 0$, so the mean sits $\frac{+5}{5} = +1$ above $11$ at $12$.
      $$\text{Mean } (12) > \text{Median } (11)$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** The arithmetic mean is $\frac{60}{5} = 12$, while the median is $11$, making Quantity A greater.
      * **Trap (C) — Assuming Mean Equals Median:** Mean equals median only in symmetric distributions; here the upper tail ($14, 19$) pulls the mean above the median ($11$).
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2e-q5"
    questionNumber: 5
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Arithmetic"
    skill: "Roots & Exponents"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\sqrt{a} + \\sqrt{b} > \\sqrt{a + b} \\quad \\text{for all } a, b > 0$"
    heuristic: "Never distribute a square root across addition ($\\sqrt{64 + 36} \\ne \\sqrt{64} + \\sqrt{36}$)—evaluate each side separately ($8 + 6 = 14$ vs. $\\sqrt{100} = 10$), or recall the triangle-inequality principle that $\\sqrt{a} + \\sqrt{b} > \\sqrt{a + b}$ for all positive $a, b$."
    actionStep: "Drill Radical Sum Quantitative Comparison items by evaluating radicals outside vs. inside addition separately so you never equate $\\sqrt{a} + \\sqrt{b}$ with $\\sqrt{a + b}$."
    quantComparison:
      quantityA: "$\\sqrt{64} + \\sqrt{36}$"
      quantityB: "$\\sqrt{64 + 36}$"
    prompt: ""
    explanation: |
      ### Takeoff
      Square roots do **not** distribute over addition. Evaluate **Quantity A** by taking each square root first and then adding, and evaluate **Quantity B** by adding under the radical first and then taking the square root.

      :::tabs
      == tab: Direct Root Evaluation
      :::derivation
      == step: Evaluate Quantity A (√64 + √36)
      -- why: Take the principal square root of $64$ ($8$) and $36$ ($6$) separately, then add the two integers.
      $$\text{Quantity A} = \sqrt{64} + \sqrt{36} = 8 + 6 = 14$$

      == step: Evaluate Quantity B (√(64 + 36))
      -- why: Add $64 + 36 = 100$ inside the radical first, then take the principal square root of $100$.
      $$\text{Quantity B} = \sqrt{64 + 36} = \sqrt{100} = 10$$

      == step: Compare Quantity A and Quantity B
      -- why: Compare $14$ directly against $10$.
      $$\text{Quantity A } (14) > \text{Quantity B } (10)$$
      [[ans]]Correct Answer: (A) Quantity A is greater.[[/ans]]
      :::

      == tab: Squaring Comparison Shortcut
      :::derivation
      == step: Square Both Positive Quantities
      -- why: Since both quantities are positive, comparing their squares preserves order: $(\sqrt{64} + \sqrt{36})^2 = 64 + 2\sqrt{64 \cdot 36} + 36 = 100 + 2(48) = 196 > 100 = (\sqrt{100})^2$.
      $$196 > 100 \implies \text{Quantity A is greater}$$
      [[ans]]Correct Answer: (A)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) is Correct:** $\sqrt{64} + \sqrt{36} = 8 + 6 = 14$, whereas $\sqrt{64 + 36} = \sqrt{100} = 10$, making Quantity A strictly greater.
      * **Trap (C) — False Radical Distribution ($\sqrt{a + b} = \sqrt{a} + \sqrt{b}$):** Treating addition under a square root as if it splits into separate roots falsely produces a tie.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-t1-q2e-q6"
    questionNumber: 6
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Arithmetic"
    skill: "Percents & Discounts"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Sale Price} = P_0 \\times (1 - d) = P_0 - d \\cdot P_0$"
    heuristic: "When an item is '$20\\%$ off,' multiply the original price directly by the complement $1 - 0.20 = 0.80$ ($0.80 \\times 850 = 680$)—and make sure you don't stop at the discount amount itself ($&dollar;$170$)."
    actionStep: "Drill Single-Step Percent Discount problems by computing the retained percentage ($100\\% - d\\%$) directly and checking that your answer reflects the final sale price rather than the dollar discount."
    prompt: "A laptop originally priced at &dollar;$850$ is on sale for $20\\%$ off its original price. What is the sale price of the laptop?"
    explanation: |
      ### Takeoff
      A $20\%$ discount reduces the original &dollar;$850$ price by $20\%$, leaving $100\% - 20\% = 80\%$ of the original price as the final sale price.

      :::tabs
      == tab: Direct Complement Multiplier (80%)
      :::derivation
      == step: Express the Sale Price as 80% of $850
      -- why: Subtracting $20\%$ from $100\%$ leaves $80\% = 0.80$ of the original price.
      $$\text{Sale Price} = (1 - 0.20) \times 850 = 0.80 \times 850$$

      == step: Multiply 0.80 × 850
      -- why: Compute $\frac{4}{5} \times 850 = 4 \times 170 = 680$.
      $$\text{Sale Price} = 680$$
      [[ans]]Correct Answer: (C) &dollar;$680$[[/ans]]
      :::

      == tab: Two-Step Subtract-Discount Check
      :::derivation
      == step: Compute 20% Discount and Subtract from $850
      -- why: $10\%$ of $850$ is $85$, so $20\%$ is $2 \times 85 = 170$. Subtracting &dollar;$170$ from &dollar;$850$ confirms the sale price.
      $$850 - 170 = 680$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Taking $20\%$ off &dollar;$850$ deducts &dollar;$170$, leaving a sale price of &dollar;$680$.
      * **Trap (A) — Reporting the Discount Amount ($&dollar;$170$):** Computing $0.20 \times 850 = &dollar;$170$ finds the *amount saved* rather than the *sale price*.
      * **Trap (E) — Subtracting $20$ Dollars Instead of $20$ Percent ($&dollar;$830$):** Subtracting &dollar;$20$ from &dollar;$850$ treats $20\%$ as a flat dollar deduction.
    options:
      - id: "A"
        text: "&dollar;$170$"
      - id: "B"
        text: "&dollar;$650$"
      - id: "C"
        text: "&dollar;$680$"
      - id: "D"
        text: "&dollar;$780$"
      - id: "E"
        text: "&dollar;$830$"

  - id: "gre-t1-q2e-q7"
    questionNumber: 7
    questionType: "FR"
    layout: "single"
    correctAnswer: "25"
    domain: "Algebra"
    skill: "Evaluating Expressions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$3(-2)^2 - 4(-2) + 5 = 3(4) + 8 + 5 = 25$"
    heuristic: "Always wrap a negative input in parentheses when substituting into a polynomial—$(-2)^2 = +4$ (positive) and $-4(-2) = +8$ (positive)—to avoid double-sign errors."
    actionStep: "Drill Polynomial Evaluation at Negative Inputs by writing parentheses around every $(-a)$ substitution before applying exponents or products."
    prompt: "What is the value of $3x^2 - 4x + 5$ when $x = -2$?"
    explanation: |
      ### Takeoff
      Substitute $x = -2$ inside parentheses into every occurrence of $x$ in $3x^2 - 4x + 5$, then follow standard order of operations: exponents first, multiplication second, and addition last.

      :::tabs
      == tab: Step-by-Step Order of Operations
      :::derivation
      == step: Substitute x = −2 Using Parentheses
      -- why: Wrapping $-2$ in parentheses prevents misreading $-2^2$ as $-4$ or dropping the double negative in $-4(-2)$.
      $$3(-2)^2 - 4(-2) + 5$$

      == step: Evaluate the Exponent and Products
      -- why: Square $(-2)^2 = +4$ first, then multiply $3(4) = 12$ and $-4(-2) = +8$.
      $$= 3(4) + 8 + 5 = 12 + 8 + 5$$

      == step: Sum All Three Terms
      -- why: Add $12 + 8 + 5$ to get the final integer value.
      $$12 + 8 + 5 = 25$$
      [[ans]]Correct Answer: 25[[/ans]]
      :::

      == tab: Horner's Nested Evaluation Check
      :::derivation
      == step: Rewrite as x(3x − 4) + 5
      -- why: Nested form evaluates from the inside out: $3(-2) - 4 = -10$, then $(-2)(-10) + 5 = 20 + 5 = 25$.
      $$(-2)(-10) + 5 = 25$$
      [[ans]]Correct Answer: 25[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 25 is Correct:** $3(-2)^2 - 4(-2) + 5 = 12 + 8 + 5 = 25$.
      * **Trap 9 — Dropping the Double Negative in $-4(-2)$:** Computing $12 - 8 + 5 = 9$ forgets that multiplying two negatives ($-4 \times -2$) produces $+8$.
      * **Trap 1 — Squaring $-2$ as $-4$:** Writing $3(-4) - 4(-2) + 5 = -12 + 8 + 5 = 1$ confuses $(-2)^2 = +4$ with $-(2^2) = -4$.
    options: []

  - id: "gre-t1-q2e-q8"
    questionNumber: 8
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Geometry"
    skill: "Right Triangles & Perimeter"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a^2 + b^2 = c^2 \\implies 5^2 + 12^2 = 13^2$"
      - "$P_{\\triangle} = a + b + c$"
    heuristic: "Spot the classic $5\\text{–}12\\text{–}13$ Pythagorean triple immediately to get the hypotenuse ($13$), then add all three sides ($5 + 12 + 13 = 30$) rather than stopping at the hypotenuse alone."
    actionStep: "Memorize core GRE Pythagorean triples ($3\\text{–}4\\text{–}5$, $5\\text{–}12\\text{–}13$, $8\\text{–}15\\text{–}17$, $7\\text{–}24\\text{–}25$) and verify whether the prompt asks for hypotenuse, perimeter, or area."
    prompt: "A right triangle has legs of length $5$ and $12$. What is the perimeter of the triangle?"
    explanation: |
      ### Takeoff
      Use the Pythagorean Theorem (or recognize the $5\text{–}12\text{–}13$ Pythagorean triple) to find the length of the hypotenuse, then sum all three side lengths to get the perimeter.

      :::tabs
      == tab: Pythagorean Theorem & Perimeter Sum
      :::derivation
      == step: Find the Hypotenuse c
      -- why: For a right triangle with legs $a = 5$ and $b = 12$, the hypotenuse $c$ satisfies $c^2 = a^2 + b^2$.
      $$c = \sqrt{5^2 + 12^2} = \sqrt{25 + 144} = \sqrt{169} = 13$$

      == step: Add All Three Sides for the Perimeter
      -- why: Sum the two legs ($5$ and $12$) and the hypotenuse ($13$).
      $$\text{Perimeter} = 5 + 12 + 13 = 30$$
      [[ans]]Correct Answer: (D) $30$[[/ans]]
      :::

      == tab: Pythagorean Triple Recognition
      :::derivation
      == step: Recall the 5–12–13 Primitive Triple
      -- why: Recognizing $(5, 12, 13)$ on sight skips squaring and square-rooting completely.
      $$5 + 12 + 13 = 30$$
      [[ans]]Correct Answer: (D)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (D) is Correct:** The hypotenuse is $13$, giving perimeter $5 + 12 + 13 = 30$.
      * **Trap (A) — Stopping at the Hypotenuse ($13$):** Reporting $13$ gives only the third side rather than the full perimeter.
      * **Trap (B) — Adding Only the Two Legs ($17$):** Computing $5 + 12 = 17$ omits the hypotenuse.
      * **Trap (E) — Multiplying Legs Instead of Summing ($60$):** Computing $5 \times 12 = 60$ (twice the triangle's area) confuses multiplication with perimeter.
    options:
      - id: "A"
        text: "$13$"
      - id: "B"
        text: "$17$"
      - id: "C"
        text: "$25$"
      - id: "D"
        text: "$30$"
      - id: "E"
        text: "$60$"

  - id: "gre-t1-q2e-q9"
    questionNumber: 9
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Basic Probability"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P(\\text{not } E) = 1 - P(E) = \\dfrac{\\text{Favorable Outcomes}}{\\text{Total Outcomes}}$"
    heuristic: "On 'not blue' probability items, either sum the non-blue marbles directly ($6 + 5 = 11$ out of $20$) or subtract the blue probability from $1$ ($1 - \\frac{9}{20} = \\frac{11}{20}$)—and double-check that you didn't report $P(\\text{blue}) = \\frac{9}{20}$ by mistake."
    actionStep: "Drill Single-Draw Probability items using both direct favorable counts and the complement rule $1 - P(E)$, verifying that the numerator matches 'not' when specified."
    prompt: "A bag contains $6$ red marbles, $9$ blue marbles, and $5$ green marbles. If one marble is selected at random from the bag, what is the probability that the selected marble is **not** blue?"
    explanation: |
      ### Takeoff
      Find the total number of marbles in the bag and the number of marbles that are **not blue** (red or green), then divide favorable outcomes by total outcomes.

      :::tabs
      == tab: Direct Favorable-Outcome Count
      :::derivation
      == step: Count Total Marbles and Non-Blue Marbles
      -- why: Sum all three colors for the sample space ($6 + 9 + 5 = 20$), and sum red plus green ($6 + 5 = 11$) for the non-blue marbles.
      $$\text{Total Marbles} = 6 + 9 + 5 = 20$$
      $$\text{Non-Blue Marbles} = 6\text{ (red)} + 5\text{ (green)} = 11$$

      == step: Form the Probability Fraction
      -- why: Since every marble is equally likely to be drawn, divide non-blue marbles by total marbles.
      $$P(\text{not blue}) = \frac{11}{20}$$
      [[ans]]Correct Answer: (C) $\dfrac{11}{20}$[[/ans]]
      :::

      == tab: Complement Rule Check (1 − P(blue))
      :::derivation
      == step: Subtract P(blue) from 1
      -- why: Since $P(\text{blue}) = \frac{9}{20}$, subtracting from $1$ confirms the probability of drawing a non-blue marble.
      $$P(\text{not blue}) = 1 - P(\text{blue}) = 1 - \frac{9}{20} = \frac{11}{20}$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** There are $6 + 5 = 11$ non-blue marbles out of $20$ total marbles, giving probability $\frac{11}{20}$.
      * **Trap (B) — Ignoring "**not**" ($\frac{9}{20}$):** Reporting $\frac{9}{20}$ gives the probability that the marble *is* blue rather than *not* blue.
      * **Trap (E) — Odds Instead of Probability ($\frac{11}{9}$):** Dividing non-blue marbles ($11$) by blue marbles ($9$) computes odds rather than probability (and exceeds $1$).
    options:
      - id: "A"
        text: "$\\dfrac{3}{10}$"
      - id: "B"
        text: "$\\dfrac{9}{20}$"
      - id: "C"
        text: "$\\dfrac{11}{20}$"
      - id: "D"
        text: "$\\dfrac{3}{5}$"
      - id: "E"
        text: "$\\dfrac{11}{9}$"

  - id: "gre-t1-q2e-q10"
    questionNumber: 10
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["A", "C"]
    domain: "Arithmetic"
    skill: "Factors & Multiples"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a \\mid n \\text{ and } b \\mid n \\iff \\operatorname{lcm}(a, b) \\mid n$"
      - "$\\operatorname{lcm}(4, 6) = 12$"
    heuristic: "When a positive integer $n$ is divisible by both $4$ and $6$, it is guaranteed to be a multiple of $\\operatorname{lcm}(4, 6) = 12$—NOT $4 \\times 6 = 24$! Test the smallest valid multiple ($n = 12$) to eliminate any choice that does not divide $12$."
    actionStep: "Drill Divisibility & LCM Multi-Select items by computing $\\operatorname{lcm}(a, b)$ first and testing $n = \\operatorname{lcm}(a, b)$ as a minimal counterexample against larger candidates."
    prompt: |
      Select **all** answer choices that apply.

      If $n$ is a positive integer that is divisible by both $4$ and $6$, which of the following must be a factor of $n$?
    explanation: |
      ### Takeoff
      A positive integer $n$ divisible by both $4$ and $6$ must be a multiple of their **least common multiple**, $\operatorname{lcm}(4, 6) = 12$. Every factor of $12$ must divide $n$, whereas any number that fails to divide $12$ can be eliminated by testing $n = 12$.

      :::tabs
      == tab: Least Common Multiple & Minimal Counterexample
      :::derivation
      == step: Find lcm(4, 6) Using Prime Factorizations
      -- why: Factor $4 = 2^2$ and $6 = 2 \cdot 3$, then take the highest power of each prime to find the smallest positive integer divisible by both.
      $$\operatorname{lcm}(4, 6) = 2^2 \cdot 3^1 = 12 \implies 12 \mid n$$

      == step: Identify All Factors Guaranteed by 12 | n
      -- why: Because $n = 12k$ for some positive integer $k$, every divisor of $12$ ($\{1, 2, 3, 4, 6, 12\}$) divides $n$ in every case.
      $$2 \mid 12 \mid n \quad \checkmark, \qquad 12 \mid n \quad \checkmark$$

      == step: Eliminate Choices That Fail at n = 12
      -- why: Since $n = 12$ is divisible by both $4$ and $6$, any candidate that does not divide $12$ is not guaranteed to be a factor of $n$.
      $$n = 12: \quad 8 \nmid 12 \quad \times, \qquad 24 \nmid 12 \quad \times$$
      [[ans]]Correct Answers: (A) $2$ and (C) $12$[[/ans]]
      :::

      == tab: Option-by-Option Audit
      :::derivation
      == step: Test Each Choice Against n ∈ {12, 24, 36, ...}
      -- why: Verify every choice across the sequence of valid integers $12, 24, 36, \dots$:
      $$\text{(A) } 2: \text{ divides } 12, 24, 36, \dots \quad \checkmark$$
      $$\text{(B) } 8: \text{ fails for } n = 12 \text{ and } n = 36 \quad \times$$
      $$\text{(C) } 12: \text{ divides } 12, 24, 36, \dots \quad \checkmark$$
      $$\text{(D) } 24: \text{ fails for } n = 12 \text{ and } n = 36 \quad \times$$
      [[ans]]Correct Answers: (A) and (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (A) and (C) are Correct:** Every common multiple of $4$ and $6$ is a multiple of $\operatorname{lcm}(4, 6) = 12$, so both $2$ and $12$ must divide $n$.
      * **Trap (D) — Multiplying Instead of Taking LCM ($24$):** Multiplying $4 \times 6 = 24$ ignores the shared factor of $2$; $n = 12$ satisfies both divisibility rules without being divisible by $24$.
      * **Trap (B) — Over-Counting Powers of $2$ ($8$):** Neither $4 = 2^2$ nor $6 = 2 \cdot 3$ forces a third factor of $2$, so $8 = 2^3$ fails whenever $n = 12$.
    options:
      - id: "A"
        text: "$2$"
      - id: "B"
        text: "$8$"
      - id: "C"
        text: "$12$"
      - id: "D"
        text: "$24$"

  - id: "gre-t1-q2e-q11"
    questionNumber: 11
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Data Interpretation (Sums & Differences)"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Difference} = \\text{Fiction}_{\\text{Central}} - \\text{Fiction}_{\\text{Harbor}}$"
    heuristic: "Pinpoint the exact row and column intersection first—read the 'Fiction' column (not 'Total Loans') for 'Central Branch' ($4,200$) and 'Harbor Branch' ($1,900$), then subtract."
    actionStep: "Drill Single-Cell Lookup & Difference Data Interpretation items by tracing row and column headers carefully so you never pull from the Total column by mistake."
    stimulus: |
      **Oakridge Public Library Monthly Item Loans by Branch and Format (November 2025)**

      | **Library Branch** | **Fiction** | **Nonfiction** | **Digital Media** | **Total Loans** |
      | :--- | :---: | :---: | :---: | :---: |
      | Central Branch | $4,200$ | $3,300$ | $2,500$ | $10,000$ |
      | Northside Branch | $2,800$ | $1,700$ | $1,500$ | $6,000$ |
      | Westend Branch | $3,100$ | $2,400$ | $2,500$ | $8,000$ |
      | Harbor Branch | $1,900$ | $1,600$ | $1,500$ | $5,000$ |
      | **All Branches** | $\mathbf{12,000}$ | $\mathbf{9,000}$ | $\mathbf{8,000}$ | $\mathbf{29,000}$ |
    prompt: "In November 2025, how many more Fiction items were loaned at the Central Branch than at the Harbor Branch?"
    explanation: |
      ### Takeoff
      Locate the **Fiction** column in the table, read the loan counts for the **Central Branch** and the **Harbor Branch**, and compute their difference.

      :::tabs
      == tab: Table Lookup & Subtraction
      :::derivation
      == step: Read Fiction Loans for Central and Harbor Branches
      -- why: From the first data column (**Fiction**), Central Branch loaned $4,200$ items and Harbor Branch loaned $1,900$ items.
      $$\text{Fiction}_{\text{Central}} = 4,200, \qquad \text{Fiction}_{\text{Harbor}} = 1,900$$

      == step: Subtract Harbor Branch from Central Branch
      -- why: Compute $4,200 - 1,900$ (or $4,200 - 2,000 + 100 = 2,300$).
      $$\text{Difference} = 4,200 - 1,900 = 2,300$$
      [[ans]]Correct Answer: (C) $2,300$[[/ans]]
      :::

      == tab: Round-Number Subtraction Check
      :::derivation
      == step: Add 100 to Both Numbers to Subtract Cleanly
      -- why: Shifting both values up by $100$ preserves their difference while avoiding borrowing: $(4,200 + 100) - (1,900 + 100) = 4,300 - 2,000 = 2,300$.
      $$4,300 - 2,000 = 2,300$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Central Branch loaned $4,200$ Fiction items and Harbor Branch loaned $1,900$, a difference of $2,300$.
      * **Trap (E) — Total-Loans Difference ($5,000$):** Subtracting the **Total Loans** column ($10,000 - 5,000 = 5,000$) ignores that the prompt asks specifically about *Fiction* items.
      * **Trap (A) — Nonfiction Difference ($1,700$):** Subtracting the **Nonfiction** column ($3,300 - 1,600 = 1,700$) pulls from the adjacent column by mistake.
    options:
      - id: "A"
        text: "$1,700$"
      - id: "B"
        text: "$2,100$"
      - id: "C"
        text: "$2,300$"
      - id: "D"
        text: "$3,300$"
      - id: "E"
        text: "$5,000$"

  - id: "gre-t1-q2e-q12"
    questionNumber: 12
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Analysis"
    skill: "Data Interpretation (Percents)"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Percent Share} = \\dfrac{\\text{Part}}{\\text{Branch Total}} \\times 100\\%$"
    heuristic: "Verify the denominator carefully on table percentage questions—'percent of that branch's total loans' uses the Northside Branch row total ($6,000$), NOT the All-Branches Digital Media total ($8,000$) or the grand total ($29,000$)."
    actionStep: "Drill Part-to-Row-Total Percentage Data Interpretation problems by dividing the target cell by its own row total and reducing common zeros immediately."
    stimulus: |
      **Oakridge Public Library Monthly Item Loans by Branch and Format (November 2025)**

      | **Library Branch** | **Fiction** | **Nonfiction** | **Digital Media** | **Total Loans** |
      | :--- | :---: | :---: | :---: | :---: |
      | Central Branch | $4,200$ | $3,300$ | $2,500$ | $10,000$ |
      | Northside Branch | $2,800$ | $1,700$ | $1,500$ | $6,000$ |
      | Westend Branch | $3,100$ | $2,400$ | $2,500$ | $8,000$ |
      | Harbor Branch | $1,900$ | $1,600$ | $1,500$ | $5,000$ |
      | **All Branches** | $\mathbf{12,000}$ | $\mathbf{9,000}$ | $\mathbf{8,000}$ | $\mathbf{29,000}$ |
    prompt: "At the Northside Branch, Digital Media loans accounted for what percent of that branch's total loans in November 2025?"
    explanation: |
      ### Takeoff
      Read the **Northside Branch** row across to **Digital Media** ($1,500$) and **Total Loans** ($6,000$), then divide the part by the branch total and convert to a percentage.

      :::tabs
      == tab: Fraction Reduction & Percent Conversion
      :::derivation
      == step: Set Up the Part-to-Whole Ratio for the Northside Branch
      -- why: Northside Branch recorded $1,500$ Digital Media loans out of $6,000$ total branch loans.
      $$\text{Share} = \frac{1,500}{6,000}$$

      == step: Reduce and Convert to a Percentage
      -- why: Cancel two zeros ($\frac{15}{60}$), divide numerator and denominator by $15$ to get $\frac{1}{4}$, and convert to $25\%$.
      $$\frac{1,500}{6,000} = \frac{15}{60} = \frac{1}{4} = 0.25 = 25\%$$
      [[ans]]Correct Answer: (C) $25\%$[[/ans]]
      :::

      == tab: Quarter-Chunk Mental Check
      :::derivation
      == step: Multiply 1,500 by 4 to Verify One-Fourth
      -- why: Since $1,500 \times 4 = 6,000$, $1,500$ is exactly one-quarter ($25\%$) of $6,000$.
      $$1,500 = \frac{1}{4}(6,000) = 25\%$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** Northside Branch's $1,500$ Digital Media loans represent $\frac{1,500}{6,000} = \frac{1}{4} = 25\%$ of that branch's $6,000$ total loans.
      * **Trap (A) — Dividing by $10,000$ ($15\%$):** Dividing $1,500$ by Central Branch's total ($10,000$) instead of Northside's total ($6,000$) gives $15\%$.
      * **Trap (D) — Using Harbor Branch's Ratio ($30\%$):** Dividing $1,500$ by Harbor Branch's total ($5,000$) yields $\frac{1,500}{5,000} = 30\%$.
    options:
      - id: "A"
        text: "$15\\%$"
      - id: "B"
        text: "$20\\%$"
      - id: "C"
        text: "$25\\%$"
      - id: "D"
        text: "$30\\%$"
      - id: "E"
        text: "$40\\%$"

  - id: "gre-t1-q2e-q13"
    questionNumber: 13
    questionType: "MS"
    layout: "split"
    minSelections: 1
    correctAnswer: ["B"]
    domain: "Data Analysis"
    skill: "Data Interpretation (Multi-Select)"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Column Totals: Fiction } (12,000) < \\text{Nonfiction } (9,000) + \\text{Digital Media } (8,000) = 17,000$"
    heuristic: "On Data Interpretation Multi-Select items, test each statement independently against the exact table cells—use the bottom 'All Branches' row for aggregate checks (Statement A), compare branch totals directly (Statement B), and scan every row when a claim uses universal language like 'At every branch' (Statement C)."
    actionStep: "Drill Data Interpretation Multi-Select items by auditing universal claims ('At every branch...') row-by-row for a single counterexample and checking aggregate totals from the summary row."
    stimulus: |
      **Oakridge Public Library Monthly Item Loans by Branch and Format (November 2025)**

      | **Library Branch** | **Fiction** | **Nonfiction** | **Digital Media** | **Total Loans** |
      | :--- | :---: | :---: | :---: | :---: |
      | Central Branch | $4,200$ | $3,300$ | $2,500$ | $10,000$ |
      | Northside Branch | $2,800$ | $1,700$ | $1,500$ | $6,000$ |
      | Westend Branch | $3,100$ | $2,400$ | $2,500$ | $8,000$ |
      | Harbor Branch | $1,900$ | $1,600$ | $1,500$ | $5,000$ |
      | **All Branches** | $\mathbf{12,000}$ | $\mathbf{9,000}$ | $\mathbf{8,000}$ | $\mathbf{29,000}$ |
    prompt: |
      Consider each of the choices separately and select **all** that apply.

      Which of the following statements are supported by the data in the table?
    explanation: |
      ### Takeoff
      Evaluate each of the three statements independently against the exact figures in the **Oakridge Public Library** table, checking the **All Branches** summary row for Statement A, the **Total Loans** column for Statement B, and each individual branch row for Statement C.

      :::tabs
      == tab: Statement-by-Statement Verification
      :::derivation
      == step: Check Statement A (Fiction > Nonfiction + Digital Media Combined)
      -- why: Read the **All Branches** summary row at the bottom of the table: total Fiction loans equal $12,000$, whereas Nonfiction ($9,000$) plus Digital Media ($8,000$) equals $17,000$.
      $$\text{Fiction } (12,000) < \text{Nonfiction } (9,000) + \text{Digital Media } (8,000) = 17,000 \quad \times$$

      == step: Check Statement B (Westend Total Loans > Northside Total Loans)
      -- why: Read the rightmost **Total Loans** column for Westend Branch ($8,000$) and Northside Branch ($6,000$).
      $$\text{Westend Total Loans } (8,000) > \text{Northside Total Loans } (6,000) \quad \checkmark$$

      == step: Check Statement C (At Every Branch, Nonfiction > Digital Media)
      -- why: Scan down the **Nonfiction** and **Digital Media** columns branch by branch: Central ($3,300 > 2,500$, $\checkmark$), Northside ($1,700 > 1,500$, $\checkmark$), **Westend ($2,400 < 2,500$, $\times$)**. A single counterexample falsifies *"At every branch."*
      $$\text{Westend Branch: } \text{Nonfiction } (2,400) < \text{Digital Media } (2,500) \quad \times$$
      [[ans]]Correct Answer: (B)[[/ans]]
      :::

      == tab: Quick Table-Scan Shortcut
      :::derivation
      == step: Verify Why Only Statement B Holds
      -- why: Statement A fails at the bottom summary row ($12,000$ vs. $17,000$), Statement B holds directly in the Total Loans column ($8,000 > 6,000$), and Statement C fails on the third data row (Westend: $2,400 < 2,500$).
      [[ans]]Correct Answer: (B)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (B) is Correct:** Westend Branch recorded $8,000$ total loans compared to Northside Branch's $6,000$ total loans.
      * **Trap (A) — Comparing Fiction Against One Format Instead of Both Combined:** Fiction ($12,000$) exceeded Nonfiction ($9,000$) alone and Digital Media ($8,000$) alone, but was smaller than their combined total ($9,000 + 8,000 = 17,000$).
      * **Trap (C) — Stopping After Checking the First Two Rows:** Central ($3,300 > 2,500$) and Northside ($1,700 > 1,500$) both satisfy Nonfiction $>$ Digital Media, tempting hasty readers to skip Westend Branch ($2,400 < 2,500$).
    options:
      - id: "A"
        text: "Across all four branches combined, Fiction accounted for more loans than Nonfiction and Digital Media combined."
      - id: "B"
        text: "The Westend Branch had more total loans than the Northside Branch."
      - id: "C"
        text: "At every branch, more Nonfiction items were loaned than Digital Media items."

  - id: "gre-t1-q2e-q14"
    questionNumber: 14
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Algebra"
    skill: "Rate, Time & Distance"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$d = r \\times t$"
      - "$24\\text{ minutes} = \\dfrac{24}{60}\\text{ hours} = \\dfrac{2}{5}\\text{ hours} = 0.4\\text{ hours}$"
    heuristic: "Always convert minutes into fractional or decimal hours ($24\\text{ min} = \\frac{24}{60} = \\frac{2}{5} = 0.4\\text{ hr}$) before multiplying by miles per hour—never write $3\\text{ hours } 24\\text{ minutes}$ as $3.24\\text{ hours}$!"
    actionStep: "Drill Rate-Time-Distance unit-conversion items by converting minutes to $\\frac{m}{60}$ hours first and splitting $r \\times (h + \\frac{m}{60})$ using the distributive property."
    prompt: "A delivery train travels at a constant average speed of $65$ miles per hour. How many miles does the train travel in $3$ hours and $24$ minutes?"
    explanation: |
      ### Takeoff
      Because the train's speed is given in **miles per hour**, convert $3$ hours and $24$ minutes entirely into hours before applying the distance formula $d = r \times t$.

      :::tabs
      == tab: Distributive Hour-and-Minute Split (Fastest)
      :::derivation
      == step: Convert 24 Minutes into a Fraction of an Hour
      -- why: Divide $24$ minutes by $60$ minutes per hour and reduce by $12$.
      $$24\text{ minutes} = \frac{24}{60}\text{ hours} = \frac{2}{5}\text{ hours} = 0.4\text{ hours}$$
      $$t = 3 + \frac{2}{5} = 3.4\text{ hours}$$

      == step: Multiply Speed (65 mph) by Total Time (3 + 2/5 hours)
      -- why: Distribute $65$ across $3$ hours and $\frac{2}{5}$ hours for clean mental arithmetic.
      $$d = 65 \times \left(3 + \frac{2}{5}\right) = 65(3) + 65\left(\frac{2}{5}\right)$$
      $$= 195 + 13(2) = 195 + 26 = 221\text{ miles}$$
      [[ans]]Correct Answer: (C) $221$[[/ans]]
      :::

      == tab: Decimal Multiplication Check
      :::derivation
      == step: Multiply 65 × 3.4 Directly
      -- why: Compute $65 \times 34 = 2,210$ and shift the decimal point one place left.
      $$65 \times 3.4 = 221.0 = 221\text{ miles}$$
      [[ans]]Correct Answer: (C)[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why (C) is Correct:** $3$ hours $24$ minutes equals $3.4$ hours, and $65 \times 3.4 = 221$ miles.
      * **Trap (B) — Base-100 Time Conversion ($3.24$ hours):** Multiplying $65 \times 3.24 = 210.6 \approx 210$ treats $24$ minutes as $0.24$ hours instead of $\frac{24}{60} = 0.40$ hours.
      * **Trap (A) — Dropping the Minutes ($195$):** Computing $65 \times 3 = 195$ ignores the additional $24$ minutes of travel.
      * **Trap (D) — Misreading $24$ Minutes as $36$ Minutes ($3.6$ hours):** Computing $65 \times 3.6 = 234$ uses $\frac{36}{60} = 0.6$ hours instead of $\frac{24}{60} = 0.4$ hours.
    options:
      - id: "A"
        text: "$195$"
      - id: "B"
        text: "$210$"
      - id: "C"
        text: "$221$"
      - id: "D"
        text: "$234$"
      - id: "E"
        text: "$260$"

  - id: "gre-t1-q2e-q15"
    questionNumber: 15
    questionType: "FR"
    layout: "single"
    correctAnswer: "9"
    domain: "Geometry"
    skill: "Circles & Circumference"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$C = 2\\pi r = \\pi d$"
    heuristic: "Set $2\\pi r$ equal to the given circumference ($18\\pi$) and divide both sides by $2\\pi$—make sure you divide by $2\\pi$ for the radius ($9$), not just by $\\pi$ (which gives the diameter $18$)."
    actionStep: "Drill Circle Circumference Numeric Entry items by writing $2\\pi r = C$ explicitly and verifying whether the prompt asks for radius ($r$) or diameter ($2r$)."
    prompt: "A circular garden has a circumference of $18\\pi$ meters. What is the radius, in meters, of the garden?"
    explanation: |
      ### Takeoff
      Use the circle circumference formula $C = 2\pi r$, substitute $C = 18\pi$, and divide both sides by $2\pi$ to isolate the radius $r$.

      :::tabs
      == tab: Circumference Formula Isolation
      :::derivation
      == step: Set 2πr Equal to 18π
      -- why: Relate the circumference of a circle ($2\pi r$) directly to the given value $18\pi$ meters.
      $$2\pi r = 18\pi$$

      == step: Divide Both Sides by 2π to Solve for r
      -- why: Cancel $\pi$ from both sides ($2r = 18$), then divide by $2$ to obtain the radius.
      $$2r = 18 \implies r = \frac{18}{2} = 9$$
      [[ans]]Correct Answer: 9[[/ans]]
      :::

      == tab: Diameter-First Check
      :::derivation
      == step: Find Diameter d = C / π and Halve It
      -- why: From $C = \pi d = 18\pi$, the garden's diameter is $d = 18$ meters, so its radius is half the diameter.
      $$r = \frac{d}{2} = \frac{18}{2} = 9$$
      [[ans]]Correct Answer: 9[[/ans]]
      :::
      :::

      ---

      ### Landing & Trap Analysis
      * **Why 9 is Correct:** Solving $2\pi r = 18\pi$ gives $r = 9$ meters.
      * **Trap 18 — Diameter-Instead-of-Radius Error:** Dividing $18\pi$ by $\pi$ alone gives the *diameter* ($d = 18$) rather than the *radius* ($r = 9$).
      * **Trap 3 — Confusing Circumference with Area ($\pi r^2 = 18\pi$):** Setting $\pi r^2 = 18\pi$ confuses circumference ($2\pi r$) with area ($\pi r^2$).
    options: []

---
