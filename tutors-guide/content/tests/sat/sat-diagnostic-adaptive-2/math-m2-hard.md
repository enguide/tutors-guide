---
sectionId: "sat-t2-m2h"
sectionTitle: "Mathematics - M2H"
sectionOrder: 4
timeLimit: 2100
questions:
  - id: "sat-t2-m2-q1"
    questionNumber: 1
    questionType: "MC"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Linear Equations in Two Variables"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Parallel lines have equal slopes: } m_1 = m_2$"
      - "$y - y_1 = m(x - x_1)$"
    heuristic: "Keep the exact slope from the given line ($m = 2$) and plug $(x, y) = (1, 7)$ into $y = 2x + b$ to solve for the new $y$-intercept ($7 = 2(1) + b \\implies b = 5$)."
    actionStep: "Drill writing equations of parallel and perpendicular lines from a point and a slope-intercept equation, distinguishing parallel ($m_1 = m_2$) from perpendicular ($m_2 = -1/m_1$)."
    prompt: |
      What is the equation for a line that passes through the point $(1, 7)$ and is parallel to the graph of $y = 2x - 6$ in the $xy$-plane?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the slope-intercept equation ($y = mx + b$) of a line that shares the same slope as $y = 2x - 6$ and passes through the coordinate $(1, 7)$.

      :::tabs
      == tab: Solving the question with Algebra
      Parallel lines in the $xy$-plane never intersect because they have identical slopes. Reading the slope off the given equation and substituting the given point $(1, 7)$ determines the $y$-intercept in two steps.

      :::derivation
      == step: Identify the Slope of the Parallel Line
      -- why: In slope-intercept form $y = mx + b$, the coefficient of $x$ is the slope. Since the new line is parallel to $y = 2x - 6$, it must have the exact same slope.
      $$
      m = \mathbf{\color{#2563eb}{2}}
      $$

      == step: Substitute the Given Point to Find the y-Intercept
      -- why: Plug $m = 2$ and $(x, y) = (1, 7)$ into $y = mx + b$ and solve for $b$.
      $$
      \begin{aligned}
      7 &= 2(1) + b \\
      7 &= 2 + b \\
      b &= 7 - 2 = \mathbf{\color{#16a34a}{5}}
      \end{aligned}
      $$

      == step: Write the Final Linear Equation
      -- why: Combine $m = 2$ and $b = 5$ into slope-intercept form.
      $$
      y = \mathbf{\color{#16a34a}{2x + 5}}
      $$
      :::

      == tab: Applying DESMOS
      Graphing the reference line, the target point $(1, 7)$, and the candidate line in Desmos visually confirms both parallelism and exact point intersection in seconds.

      *Note: You can also type `y - 7 = 2(x - 1)` directly into Desmos and match its $y$-intercept `(0, 5)` against the answer choices.*

      1. In line 1, graph the reference line: `y = 2x - 6`.
      2. In line 2, plot the target point: `(1, 7)`.
      3. In line 3, graph option B: `y = 2x + 5`, confirming that it runs parallel to `y = 2x - 6` and passes cleanly through `(1, 7)`.

      :::desmos
      {
        "bounds": { "left": -4, "right": 6, "bottom": -8, "top": 12 },
        "expressions": [
          { "id": "ref_line", "latex": "y = 2x - 6", "color": "#444444", "lineStyle": "DASHED" },
          { "id": "ans_line", "latex": "y = 2x + 5", "color": "#2563eb" },
          { "id": "pt", "latex": "(1, 7)", "color": "#16a34a", "label": "(1, 7)", "showLabel": true }
        ],
        "caption": "The line y = 2x + 5 is parallel to y = 2x - 6 (both have slope 2) and passes directly through (1, 7)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $y = x + 7$:** *Coordinate-Swap / Unit-Slope Trap.* Uses $x = 1$ as the slope and $y = 7$ as the $y$-intercept directly from $(1, 7)$, ignoring the parallel slope $m = 2$.
      * **(B) $y = 2x + 5$:** **Correct.** Keeps the parallel slope $m = 2$ and solves $7 = 2(1) + b \implies b = 5$.
      * **(C) $y = 2x + 7$:** *Plug-in-y-as-b Trap.* Uses the parallel slope $m = 2$ properly, but assumes the $y$-coordinate of $(1, 7)$ is the $y$-intercept ($b = 7$) instead of solving for $b$ at $x = 0$.
      * **(D) $y = 7x + 2$:** *Swapped Slope and Point Trap.* Uses the $y$-coordinate ($7$) as the slope and the parallel slope ($2$) as the $y$-intercept.
    options:
      - id: "A"
        text: "$y = x + 7$"
      - id: "B"
        text: "$y = 2x + 5$"
      - id: "C"
        text: "$y = 2x + 7$"
      - id: "D"
        text: "$y = 7x + 2$"
  - id: "sat-t2-m2-q2"
    questionNumber: 2
    questionType: "MC"
    correctAnswer: "B"
    domain: "Advanced Math"
    skill: "Exponential Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P(t) = P_0 \\cdot 2^{t/20}$"
      - "$\\text{Constant multiplicative factor } (b > 1) \\implies \\text{Increasing exponential}$"
    heuristic: "Separate the *growth pattern* ('doubles' = multiplying by $2$ each interval $\\implies$ exponential, not adding a constant $\\implies$ linear) from the *direction* (multiplying a positive population by $2 > 1$ makes it grow $\\implies$ increasing)."
    actionStep: "Drill linear vs. exponential classification questions by tagging additive cues ('increases by $k$ per minute') as linear and multiplicative cues ('doubles', 'halves', 'increases by $r\\%$') as exponential."
    prompt: |
      A certain colony of bacteria doubles in size every $20$ minutes. Which type of function best models the relationship between the population of the colony and time?
    explanation: |
      ### Takeoff: What were you asked to find?
      Classify the mathematical model that describes a bacteria colony whose population **doubles** every $20$ minutes as time increases.

      :::tabs
      == tab: Solving the question with Algebra
      Classifying a relationship between linear and exponential comes down to checking whether equal time intervals produce a **constant difference** (linear) or a **constant ratio / multiplier** (exponential).

      :::derivation
      == step: Identify the Pattern Over Equal Time Intervals
      -- why: Every $20$ minutes, the population is multiplied by a constant factor of $2$ ("doubles"), rather than increasing by a fixed number of bacteria.
      If the initial population at $t = 0$ minutes is $P_0$:
      - At $t = 0\text{ min}$: $P(0) = P_0$
      - At $t = 20\text{ min}$: $P(20) = 2P_0$
      - At $t = 40\text{ min}$: $P(40) = 4P_0$
      - At $t = 60\text{ min}$: $P(60) = 8P_0$

      == step: Write the General Function Form
      -- why: Repeated multiplication by $2$ every $20$ minutes produces an exponential function $P(t) = a \cdot b^{t/k}$ with growth factor $b = 2$.
      $$
      P(t) = P_0 \cdot \mathbf{\color{#2563eb}{2}}^{t/20}
      $$

      == step: Determine Direction (Increasing vs. Decreasing)
      -- why: Because the initial population $P_0 > 0$ and the growth base $b = 2 > 1$, the population grows larger over time—making it an **increasing exponential** function.
      $$
      b = 2 > 1 \implies \mathbf{\color{#16a34a}{\text{Increasing exponential}}}
      $$
      :::

      == tab: Applying DESMOS
      Plotting a sample doubling curve such as $P(t) = 10 \cdot 2^{t/20}$ in Desmos shows the unmistakable upward-curving J-shape of an increasing exponential function.

      *Note: Compare the curved exponential trajectory $y = 10 \cdot 2^{x/20}$ against a straight linear trajectory $y = 10 + 0.5x$—doubling accelerates rapidly rather than rising at a flat constant slope.*

      1. In line 1, graph a sample doubling model: `y = 10 * 2^(x / 20)`.
      2. Observe that as $x$ (time in minutes) increases from $0 \to 20 \to 40 \to 60$, $y$ doubles ($10 \to 20 \to 40 \to 80$) along a steep upward curve (**Increasing exponential**).

      :::desmos
      {
        "bounds": { "left": -5, "right": 70, "bottom": -5, "top": 90 },
        "expressions": [
          { "id": "exp_curve", "latex": "y = 10 \\cdot 2^{x/20}", "color": "#2563eb" },
          { "id": "p0", "latex": "(0, 10)", "color": "#16a34a", "label": "(0, 10)", "showLabel": true },
          { "id": "p1", "latex": "(20, 20)", "color": "#16a34a", "label": "(20, 20)", "showLabel": true },
          { "id": "p2", "latex": "(40, 40)", "color": "#16a34a", "label": "(40, 40)", "showLabel": true },
          { "id": "p3", "latex": "(60, 80)", "color": "#16a34a", "label": "(60, 80)", "showLabel": true }
        ],
        "caption": "Multiplying by 2 every 20 minutes produces a steep upward curve characteristic of an increasing exponential function."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) Decreasing exponential:** *Wrong Direction Trap.* Correctly identifies the doubling behavior as exponential, but confuses growth ($b = 2 > 1$) with exponential decay ($0 < b < 1$, such as halving every $20$ minutes).
      * **(B) Increasing exponential:** **Correct.** Multiplying by a constant factor of $2 > 1$ over equal $20$-minute intervals defines an increasing exponential relationship.
      * **(C) Decreasing linear:** *Double-Error Trap.* Confuses both the growth type (additive vs. multiplicative) and the direction (decreasing vs. increasing).
      * **(D) Increasing linear:** *Additive-vs.-Multiplicative Trap.* Recognizes that the population is increasing, but confuses "doubles every $20$ minutes" (multiplying by $2$) with adding a fixed constant amount every $20$ minutes.
    options:
      - id: "A"
        text: "Decreasing exponential"
      - id: "B"
        text: "Increasing exponential"
      - id: "C"
        text: "Decreasing linear"
      - id: "D"
        text: "Increasing linear"
  - id: "sat-t2-m2-q3"
    questionNumber: 3
    questionType: "MC"
    correctAnswer: "C"
    domain: "Algebra"
    skill: "Systems of Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$Ax + By = C \\iff y = \\dfrac{C}{B} - \\dfrac{A}{B}x$"
      - "$\\text{Infinitely many solutions} \\iff \\text{identical slope } (m_1 = m_2) \\text{ and identical } y\\text{-intercept } (b_1 = b_2)$"
    heuristic: "Solve $3x + 2y = 12$ for $y$ by subtracting $3x$ first—making sure the slope becomes negative ($-\\frac{3}{2} = -1.5$)—and dividing by $2$ to get $y = 6 - 1.5x$."
    actionStep: "Drill converting standard-form linear equations ($Ax + By = C$) into slope-intercept form ($y = b + mx$) when testing infinitely-many-solutions systems."
    prompt: |
      $$
      3x + 2y = 12
      $$

      One of the equations in a system of two linear equations is given above. If the system has infinitely many solutions, which equation could be the second in the system?
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify which candidate equation is algebraically equivalent to $3x + 2y = 12$ (sharing both its exact slope and $y$-intercept), so that pairing them produces a linear system with **infinitely many solutions**.

      :::tabs
      == tab: Solving the question with Algebra
      A system of two linear equations has infinitely many solutions only when both equations graph the exact same line. Rewriting $3x + 2y = 12$ with $y$ isolated matches the format of all four answer choices ($y = b \pm 1.5x$).

      :::derivation
      == step: Move the x-Term to the Right Side
      -- why: Subtract $3x$ from both sides of $3x + 2y = 12$ to isolate the $y$-term—watch the sign change on $3x$.
      $$
      \begin{aligned}
      3x + 2y &= 12 \\
      2y &= 12 \mathbf{\color{#dc2626}{- 3x}}
      \end{aligned}
      $$

      == step: Divide Every Term by 2
      -- why: Divide both $12$ and $-3x$ by $2$ to isolate $y$ and convert $-\dfrac{3}{2}$ to decimal form ($-1.5$).
      $$
      \begin{aligned}
      y &= \frac{12}{2} - \frac{3}{2}x \\[.3cm]
      y &= \mathbf{\color{#16a34a}{6 - 1.5x}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Graphing $3x + 2y = 12$ alongside the candidate options in Desmos shows immediately that $y = 6 - 1.5x$ lies directly on top of the given line across the entire $xy$-plane.

      *Note: Notice that $y = 4 - 1.5x$ is parallel to $3x + 2y = 12$ (same slope $-1.5$, different $y$-intercept), which would give **no solution** instead of infinitely many solutions.*

      1. In line 1, graph the given equation: `3x + 2y = 12`.
      2. In line 2, graph option C: `y = 6 - 1.5x`.
      3. Confirm that both lines overlap completely, sharing the $y$-intercept `(0, 6)` and $x$-intercept `(4, 0)`.

      :::desmos
      {
        "bounds": { "left": -3, "right": 7, "bottom": -3, "top": 9 },
        "expressions": [
          { "id": "eq1", "latex": "3x + 2y = 12", "color": "#2563eb" },
          { "id": "optC", "latex": "y = 6 - 1.5x", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "yint", "latex": "(0, 6)", "color": "#dc2626", "label": "y-int: (0, 6)", "showLabel": true },
          { "id": "xint", "latex": "(4, 0)", "color": "#dc2626", "label": "x-int: (4, 0)", "showLabel": true }
        ],
        "caption": "The lines 3x + 2y = 12 and y = 6 - 1.5x coincide everywhere, confirming infinitely many solutions."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $y = 6 + 1.5x$:** *Sign-Flip-on-Slope Trap.* Divides $12 \div 2 = 6$ properly, but forgets to flip the sign when moving $3x$ across the equals sign, writing $+1.5x$ instead of $-1.5x$.
      * **(B) $y = 4 + 1.5x$:** *Double-Error ($x$-Intercept + Sign Flip) Trap.* Uses the $x$-intercept ($12 \div 3 = 4$) as the constant term and fails to negate the slope.
      * **(C) $y = 6 - 1.5x$:** **Correct.** Rewrites $3x + 2y = 12$ as $2y = 12 - 3x \implies y = 6 - 1.5x$, producing an identical line.
      * **(D) $y = 4 - 1.5x$:** *$x$-Intercept-as-$y$-Intercept Trap.* Computes the slope $-1.5$ properly, but mistakenly uses the $x$-intercept ($4$) instead of the $y$-intercept ($6$), creating a parallel line with **no solution**.
    options:
      - id: "A"
        text: "$y = 6 + 1.5x$"
      - id: "B"
        text: "$y = 4 + 1.5x$"
      - id: "C"
        text: "$y = 6 - 1.5x$"
      - id: "D"
        text: "$y = 4 - 1.5x$"
  - id: "sat-t2-m2-q4"
    questionNumber: 4
    questionType: "MC"
    correctAnswer: "D"
    domain: "Algebra"
    skill: "Linear Equations in Two Variables"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$p_1 x + p_2 y = \\text{Total Cost}$"
      - "$(\\text{price per folder}) \\times (\\text{number of folders}) = \\text{total cost of folders}$"
    heuristic: "Use units to match each piece: the right-hand side ($21$) is in **dollars**, so every added term on the left ($3.5x$ and $1.5y$) must also represent a dollar amount—making $1.5y$ the **total cost** of all $y$ folders, not the quantity $y$ alone."
    actionStep: "Drill linear equation interpretation problems ($Ax + By = C$) by checking units on each component: variable $y$ = count, coefficient $1.5$ = unit price, and product $1.5y$ = subtotal cost."
    prompt: |
      A student purchases $x$ notebooks and $y$ folders at a total cost of &dollar;$21$. The equation $3.5x + 1.5y = 21$ represents the situation. Which is the best interpretation of $1.5y$ in this context?
    explanation: |
      ### Takeoff: What were you asked to find?
      Interpret the meaning of the algebraic term $1.5y$ inside the total-cost equation $3.5x + 1.5y = 21$, distinguishing between the quantity of items ($y$), the unit price per item ($1.5$), and their product ($1.5y$).

      :::tabs
      == tab: Solving the question with Algebra
      Every term added together in a physical or financial equation must share the exact same units as the total on the right-hand side. Since $21$ represents the **total cost in dollars**, both $3.5x$ and $1.5y$ must also represent dollar subtotals.

      :::derivation
      == step: Deconstruct the Units of Each Part of the Equation
      -- why: Break $3.5x + 1.5y = 21$ down into quantities, unit prices, and dollar subtotals.
      - $x$ = number of notebooks purchased
      - $3.5$ = price per notebook (&dollar;$3.50$ per notebook)
      - $3.5x$ = total cost of the notebooks (&dollar;$3.50 \times x$)
      - $y$ = number of folders purchased
      - $1.5$ = price per folder (&dollar;$1.50$ per folder)
      - $\mathbf{\color{#2563eb}{1.5y}}$ = $(\text{price per folder}) \times (\text{number of folders})$

      == step: Match the Product 1.5y to the Context
      -- why: Multiplying the cost of one folder ($\$1.50$) by the number of folders purchased ($y$) gives the combined dollar amount spent on folders.
      $$
      \mathbf{\color{#16a34a}{1.5y}} = \text{The total cost of the folders the student purchased.}
      $$
      :::

      == tab: Applying DESMOS
      While unit analysis answers this immediately without calculation, Desmos can illustrate how $1.5y$ behaves as a dollar subtotal by plotting the budget line $3.5x + 1.5y = 21$ and testing an integer purchase such as $(x, y) = (3, 7)$.

      *Note: At $(3, 7)$, the student buys $3$ notebooks ($3.5 \times 3 = \$10.50$) and $7$ folders ($1.5 \times 7 = \$10.50$), totaling $\$21.00$.*

      1. In line 1, graph the budget constraint: `3.5x + 1.5y = 21`.
      2. Plot a valid integer combination such as `(3, 7)` (or `(0, 14)` where $0$ notebooks are bought and $1.5(14) = \$21$ is spent entirely on folders).
      3. Observe that $1.5y$ always equals the dollar portion of the $\$21$ budget spent on folders.

      :::desmos
      {
        "bounds": { "left": -1, "right": 8, "bottom": -2, "top": 16 },
        "expressions": [
          { "id": "budget", "latex": "3.5x + 1.5y = 21", "color": "#2563eb" },
          { "id": "pt1", "latex": "(3, 7)", "color": "#16a34a", "label": "3 notebooks ($10.50) + 7 folders ($10.50)", "showLabel": true },
          { "id": "pt2", "latex": "(0, 14)", "color": "#dc2626", "label": "0 notebooks + 14 folders ($21.00)", "showLabel": true }
        ],
        "caption": "Along 3.5x + 1.5y = 21, the term 1.5y gives the dollar subtotal spent on folders (e.g., 1.5(7) = $10.50 or 1.5(14) = $21)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) The number of folders the student purchased:** *Variable-vs.-Term Trap.* Confuses the entire product $1.5y$ (dollar cost) with the variable $y$ alone (which represents the count of folders).
      * **(B) The number of notebooks the student purchased:** *Wrong Item & Variable-vs.-Term Trap.* Confuses $1.5y$ with the variable $x$ (the count of notebooks).
      * **(C) The total cost of the notebooks the student purchased:** *Swapped Item Trap.* Correctly identifies the term as a total dollar cost, but assigns it to notebooks ($3.5x$) instead of folders ($1.5y$).
      * **(D) The total cost of the folders the student purchased:** **Correct.** Multiplying the unit price of a folder (&dollar;$1.50$) by the number of folders ($y$) gives the total cost of the folders.
    options:
      - id: "A"
        text: "The number of folders the student purchased."
      - id: "B"
        text: "The number of notebooks the student purchased."
      - id: "C"
        text: "The total cost of the notebooks the student purchased."
      - id: "D"
        text: "The total cost of the folders the student purchased."
  - id: "sat-t2-m2-q5"
    questionNumber: 5
    questionType: "MC"
    correctAnswer: "A"
    domain: "Geometry and Trigonometry"
    skill: "Area and Volume"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: true
    keyFormulas:
      - "$a^2 + b^2 = c^2$"
      - "$A = \\dfrac{1}{2}bh$"
      - "$3\\text{-}4\\text{-}5 \\text{ Pythagorean triple scaled by } k \\implies 3k\\text{-}4k\\text{-}5k$"
    heuristic: "Notice that the given sides $8\\sqrt{3}$ and $10\\sqrt{3}$ are $4(2\\sqrt{3})$ and $5(2\\sqrt{3})$—a scaled $3\\text{-}4\\text{-}5$ right triangle—so the missing base leg is $3(2\\sqrt{3}) = 6\\sqrt{3}$, and multiplying the two legs in $\\frac{1}{2}bh$ turns $\\sqrt{3} \\cdot \\sqrt{3}$ into a clean integer ($3$)."
    actionStep: "Drill right-triangle area problems with radical side lengths by recognizing scaled $3\\text{-}4\\text{-}5$ triples and simplifying $\\sqrt{k} \\cdot \\sqrt{k} = k$ cleanly."
    stimulus: |
      ![](./assets/dSAT-T2-M2-Q5.svg)
    prompt: |
      The figure shows the lengths, in centimeters, of two sides of a right triangle. What is the area of the triangle, in square centimeters?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the area ($A = \dfrac{1}{2}bh$) of the right triangle shown, given its hypotenuse ($10\sqrt{3}\text{ cm}$) and vertical leg ($8\sqrt{3}\text{ cm}$)—which requires finding the missing horizontal base leg first.

      :::tabs
      == tab: Solving the question with Algebra
      To calculate the area of a right triangle, multiply the **two perpendicular legs** (not a leg and the hypotenuse) and divide by $2$. Spotting a scaled $3\text{-}4\text{-}5$ Pythagorean triple makes finding the missing leg almost instantaneous.

      :::derivation
      == step: Find the Missing Base Leg (Pythagorean Triple Shortcut or Theorem)
      -- why: The hypotenuse is $10\sqrt{3}$ and one leg is $8\sqrt{3}$. Notice both share the factor $2\sqrt{3}$: $8\sqrt{3} = 4(2\sqrt{3})$ and $10\sqrt{3} = 5(2\sqrt{3})$, so the missing leg completes the $3\text{-}4\text{-}5$ triple as $3(2\sqrt{3}) = 6\sqrt{3}$.
      Using the Pythagorean theorem directly confirms this:
      $$
      \begin{aligned}
      b^2 + (8\sqrt{3})^2 &= (10\sqrt{3})^2 \\
      b^2 + 64(3) &= 100(3) \\
      b^2 + 192 &= 300 \\
      b^2 &= 108 = 36 \times 3 \implies b = \mathbf{\color{#2563eb}{6\sqrt{3}}}
      \end{aligned}
      $$

      == step: Compute the Area Using Both Perpendicular Legs
      -- why: Substitute base $b = 6\sqrt{3}$ and height $h = 8\sqrt{3}$ into $A = \dfrac{1}{2}bh$, simplifying $\sqrt{3} \cdot \sqrt{3} = 3$.
      $$
      \begin{aligned}
      A &= \frac{1}{2}(6\sqrt{3})(8\sqrt{3}) \\[.3cm]
      &= \frac{1}{2}(48)(\sqrt{3} \cdot \sqrt{3}) \\[.3cm]
      &= 24 \times 3 = \mathbf{\color{#16a34a}{72}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Desmos can compute both the missing leg via `\sqrt((10\sqrt(3))^2 - (8\sqrt(3))^2)` and the exact area `0.5 * b * h` in two lines, eliminating any radical simplification errors.

      *Note: Notice that when you multiply two terms that both contain $\sqrt{3}$, the radical disappears completely because $\sqrt{3} \times \sqrt{3} = 3$—so the final area must be a rational integer without $\sqrt{3}$.*

      1. In line 1, compute the missing base leg: `b = \sqrt{(10\sqrt{3})^2 - (8\sqrt{3})^2}` (outputs $\approx 10.3923$, which equals $6\sqrt{3}$).
      2. In line 2, compute the area: `0.5 * b * 8\sqrt{3}`. Desmos outputs **$72$** cleanly.

      :::desmos
      {
        "bounds": { "left": -2, "right": 14, "bottom": -2, "top": 16 },
        "expressions": [
          { "id": "tri", "latex": "\\operatorname{polygon}((0,0),(6\\sqrt{3},0),(6\\sqrt{3},8\\sqrt{3}))", "color": "#2563eb" },
          { "id": "leg_b", "latex": "b = \\sqrt{(10\\sqrt{3})^2 - (8\\sqrt{3})^2}", "color": "#444444" },
          { "id": "area_val", "latex": "0.5 \\cdot b \\cdot 8\\sqrt{3}", "color": "#16a34a" }
        ],
        "caption": "With base 6*sqrt(3) and height 8*sqrt(3), Desmos evaluates the right triangle's exact area as 72."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $72$:** **Correct.** Finds the missing leg $6\sqrt{3}$ via $3\text{-}4\text{-}5$ scaling and computes $\dfrac{1}{2}(6\sqrt{3})(8\sqrt{3}) = 24 \times 3 = 72$.
      * **(B) $72\sqrt{3}$:** *Kept-Radical Trap.* Finds the missing leg $6\sqrt{3}$ properly, but forgets that $\sqrt{3} \cdot \sqrt{3} = 3$ and leaves a $\sqrt{3}$ attached ($24 \times 3\sqrt{3} = 72\sqrt{3}$).
      * **(C) $120$:** *Used-Hypotenuse-as-Leg Trap.* Multiplies the two given sides directly ($\dfrac{1}{2}(10\sqrt{3})(8\sqrt{3}) = 40 \times 3 = 120$) without solving for the second perpendicular leg first.
      * **(D) $120\sqrt{3}$:** *Double-Error (Hypotenuse + Kept Radical) Trap.* Multiplies the two given sides directly *and* fails to simplify $\sqrt{3} \cdot \sqrt{3} = 3$ ($40 \times 3\sqrt{3} = 120\sqrt{3}$).
    options:
      - id: "A"
        text: "$72$"
      - id: "B"
        text: "$72\\sqrt{3}$"
      - id: "C"
        text: "$120$"
      - id: "D"
        text: "$120\\sqrt{3}$"
  - id: "sat-t2-m2-q6"
    questionNumber: 6
    questionType: "FR"
    correctAnswer: "3"
    domain: "Algebra"
    skill: "Linear Equations in One Variable"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a|u| + b|u| = (a + b)|u|$"
      - "$|u| = k \\; (k > 0) \\iff u = k \\text{ or } u = -k$"
    heuristic: "Treat $|1 - x|$ as a single grouped block: combine $7|1 - x| + 4|1 - x|$ into $11|1 - x| = 22$, divide by $11$ to get $|1 - x| = 2$, and solve both $1 - x = 2$ ($x = -1$) and $1 - x = -2$ ($x = 3$) to keep the positive solution ($3$)."
    actionStep: "Drill absolute value equations with repeated expressions ($a|u| + b|u| = c$) by combining like absolute-value terms before splitting into positive and negative cases."
    prompt: |
      $$
      7|1 - x| + 4|1 - x| = 22
      $$

      What is the positive solution to the given equation?
    explanation: |
      ### Takeoff: What were you asked to find?
      Solve the absolute value equation $7|1 - x| + 4|1 - x| = 22$ for $x$ and report the **positive** solution.

      :::tabs
      == tab: Solving the question with Algebra
      Because both terms on the left side contain the exact same absolute value expression $|1 - x|$, you can combine them like any variable term ($7u + 4u = 11u$) before splitting into two linear equations.

      :::derivation
      == step: Combine Like Absolute Value Terms
      -- why: Treat $|1 - x|$ as a single grouped quantity and add its coefficients ($7 + 4 = 11$).
      $$
      \begin{aligned}
      7|1 - x| + 4|1 - x| &= 22 \\
      \mathbf{\color{#2563eb}{11}}|1 - x| &= 22
      \end{aligned}
      $$

      == step: Isolate the Absolute Value Expression
      -- why: Divide both sides by $11$ so $|1 - x|$ stands alone.
      $$
      \begin{aligned}
      |1 - x| &= \frac{22}{11} \\
      |1 - x| &= \mathbf{\color{#2563eb}{2}}
      \end{aligned}
      $$

      == step: Split into Two Cases and Select the Positive Root
      -- why: An expression has an absolute value of $2$ when the inside equals either $+2$ or $-2$.
      - **Case 1 (Positive inside):**
      $$
      \begin{aligned}
      1 - x &= 2 \\
      -x &= 1 \implies x = -1 \quad (\text{Negative—reject})
      \end{aligned}
      $$
      - **Case 2 (Negative inside):**
      $$
      \begin{aligned}
      1 - x &= -2 \\
      -x &= -3 \implies x = \mathbf{\color{#16a34a}{3}} \quad (\text{Positive—keep})
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Typing the equation directly into Desmos using `abs(1 - x)` plots two vertical solution lines immediately, showing both roots without any risk of sign errors when solving $1 - x = \pm 2$.

      *Note: Desmos accepts either vertical bars `|1 - x|` or `abs(1 - x)`. Graphing the V-shaped curve $y = 7|1 - x| + 4|1 - x|$ against $y = 22$ makes both intersections clickable.*

      1. In line 1, graph the left side: `y = 7|1 - x| + 4|1 - x|`.
      2. In line 2, graph the right side: `y = 22`.
      3. Click the two intersection points `(-1, 22)` and `(3, 22)`, and select the positive $x$-value: **$3$**.

      :::desmos
      {
        "bounds": { "left": -4, "right": 6, "bottom": -2, "top": 28 },
        "expressions": [
          { "id": "lhs", "latex": "y = 7|1 - x| + 4|1 - x|", "color": "#2563eb" },
          { "id": "rhs", "latex": "y = 22", "color": "#444444", "lineStyle": "DASHED" },
          { "id": "sol_pos", "latex": "(3, 22)", "color": "#16a34a", "label": "Positive: (3, 22)", "showLabel": true },
          { "id": "sol_neg", "latex": "(-1, 22)", "color": "#dc2626", "label": "Negative: (-1, 22)", "showLabel": true }
        ],
        "caption": "The V-shaped graph y = 7|1 - x| + 4|1 - x| intersects y = 22 at x = -1 and x = 3, confirming the positive solution is 3."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **3:** **Correct.** Combines like terms to get $11|1 - x| = 22 \implies |1 - x| = 2$, yielding $x = -1$ and $x = 3$, and selects the positive solution $3$.
      * **1:** *Dropped-Absolute-Value Trap.* Drops the absolute value bars right at the start ($7(1 - x) + 4(1 - x) = 22 \implies 11 - 11x = 22 \implies x = -1$) and then flips the sign to make it positive ($1$), instead of solving $1 - x = -2$.
      * **2:** *Stopped-at-$|1 - x|$ Trap.* Isolates $|1 - x| = 2$ properly, but enters $2$ instead of finishing the final step to solve for $x$.
      * **11:** *Subtracted-Instead-of-Divided Trap.* Evaluates $22 - 11 = 11$ instead of $22 \div 11 = 2$.
  - id: "sat-t2-m2-q7"
    questionNumber: 7
    questionType: "FR"
    correctAnswer: "64"
    domain: "Geometry and Trigonometry"
    skill: "Area and Volume"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$SA_{\\text{cube}} = 6s^2$"
      - "$V_{\\text{cube}} = s^3$"
    heuristic: "Divide the total surface area ($96$) by $6$ faces to find the area of one square face ($s^2 = 16$), take the square root to get the edge length ($s = 4$), and cube it for volume ($V = 4^3 = 64$)."
    actionStep: "Drill cube surface-area-to-volume conversion problems ($SA = 6s^2 \\to s \\to V = s^3$) so you never confuse a cube's $6$ faces with $4$ sides or stop early at $s = 4$."
    prompt: |
      What is the volume, in cubic inches, of a cube with a surface area of $96$ square inches?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the volume ($V = s^3$) of a cube in cubic inches when its total surface area ($SA = 6s^2$) is $96$ square inches, using the edge length $s$ as the bridge between area and volume.

      :::tabs
      == tab: Solving the question with Algebra
      A cube is made of **$6$ congruent square faces**, each with area $s^2$. Solving $6s^2 = 96$ gives the edge length $s$, which you then cube to calculate the volume.

      :::derivation
      == step: Find the Area of One Square Face
      -- why: Divide the total surface area ($96\text{ in}^2$) by the $6$ faces of a cube to isolate $s^2$.
      $$
      \begin{aligned}
      6s^2 &= 96 \\
      s^2 &= \frac{96}{6} = \mathbf{\color{#2563eb}{16}}
      \end{aligned}
      $$

      == step: Solve for the Edge Length s
      -- why: Take the positive square root of $s^2 = 16$ because a physical edge length must be positive.
      $$
      \begin{aligned}
      s &= \sqrt{16} = \mathbf{\color{#2563eb}{4\text{ inches}}}
      \end{aligned}
      $$

      == step: Calculate the Volume of the Cube
      -- why: Cube the edge length ($V = s^3$) to convert linear inches into cubic inches.
      $$
      \begin{aligned}
      V &= s^3 \\
      &= 4^3 = \mathbf{\color{#16a34a}{64}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While dividing $96 \div 6 = 16 \implies s = 4 \implies 4^3 = 64$ takes only seconds mentally, Desmos can compute `(\sqrt(96 / 6))^3` in a single expression to eliminate any arithmetic slips.

      *Note: Entering `(\sqrt(96 / 6))^3` directly in Desmos performs all three steps—dividing by $6$ faces, taking the square root for $s$, and cubing for volume—at once.*

      1. In line 1, compute the edge length: `s = \sqrt{96 / 6}` (outputs `4`).
      2. In line 2, compute the volume: `s^3`. Desmos outputs **$64$**.

      :::desmos
      {
        "bounds": { "left": -1, "right": 7, "bottom": -10, "top": 110 },
        "expressions": [
          { "id": "sa_curve", "latex": "y = 6x^2", "color": "#2563eb" },
          { "id": "vol_curve", "latex": "y = x^3", "color": "#16a34a" },
          { "id": "pt_sa", "latex": "(4, 96)", "color": "#2563eb", "label": "SA(4) = 96", "showLabel": true },
          { "id": "pt_vol", "latex": "(4, 64)", "color": "#16a34a", "label": "V(4) = 64", "showLabel": true }
        ],
        "caption": "At edge length s = 4 inches, the cube's surface area 6s^2 equals 96 sq in and its volume s^3 equals 64 cu in."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **64:** **Correct.** Divides $96$ by $6$ faces to get $s^2 = 16 \implies s = 4$, then cubes $s$ to get $V = 4^3 = 64$.
      * **4:** *Stopped-at-Edge-Length Trap.* Finds $s = 4$ properly, but enters the edge length in inches instead of cubing it to find the volume in cubic inches.
      * **16:** *Stopped-at-Face-Area Trap.* Divides $96 \div 6 = 16$ properly, but enters the area of a single face ($s^2 = 16$) instead of solving for $s$ and cubing it.
      * **512:** *3D-Exponent-Confusion Trap.* Sets $s^3 = 96$ or divides $96 \div 12\text{ edges} = 8$ and cubes $8^3 = 512$, confusing a cube's $6$ square faces with its $12$ edges.
  - id: "sat-t2-m2-q8"
    questionNumber: 8
    questionType: "MC"
    correctAnswer: "A"
    domain: "Problem Solving & Data Analysis"
    skill: "Center, Spread, and Shape of Distributions"
    difficulty: "Medium"
    containsGraph: true
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{If } y_i = x_i - c, \\text{ then } \\bar{y} = \\bar{x} - c \\iff \\bar{x} = \\bar{y} + c$"
      - "$\\text{If } y_i = x_i - c, \\text{ then } s_y = s_x$"
    heuristic: "Adding or subtracting a constant ($-3$) shifts every center metric (mean, median) by that exact amount, while leaving every spread metric (standard deviation, range, IQR) completely unchanged."
    actionStep: "Drill linear transformation rules for data distributions ($y = ax + b$), separating shift effects ($+b$: changes center, preserves spread) from scale effects ($\\times a$: scales both center and spread by $|a|$)."
    stimulus: |
      ![](./assets/dSAT-T2-M2-Q8.svg)
    prompt: |
      The dot plot represents the distribution of values in data set A. Data set B is created by subtracting $3$ from every value in set A.

      Which of the following statements must be true?
      I. The mean of data set A is $3$ more than the mean of data set B
      II. The standard deviation of data set A is $3$ more than the standard deviation of data set B
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine how subtracting a constant ($3$) from every observation in data set A affects two summary statistics: a measure of **center** (the mean, Statement I) and a measure of **spread** (the standard deviation, Statement II).

      :::tabs
      == tab: Solving the question with Algebra
      Subtracting $3$ from every data value slides the entire dot plot $3$ units to the left along the number line without stretching or compressing the spacing between dots.

      :::derivation
      == step: Evaluate Statement I (Effect on the Mean)
      -- why: Let $x_1, x_2, \dots, x_n$ be the $n = 16$ values in data set A, so each value in data set B is $y_i = x_i - 3$. Compute the mean of data set B ($\bar{y}$) in terms of the mean of data set A ($\bar{x}$).
      $$
      \begin{aligned}
      \bar{y} &= \frac{\sum_{i=1}^{n} (x_i - 3)}{n} \\[.3cm]
      &= \frac{\sum_{i=1}^{n} x_i - 3n}{n} \\[.3cm]
      &= \bar{x} - 3 \implies \bar{x} = \bar{y} + \mathbf{\color{#16a34a}{3}}
      \end{aligned}
      $$
      Because the mean of set B is $3$ less than the mean of set A, the mean of data set A is indeed **$3$ more than** the mean of data set B. **Statement I is true.**

      == step: Evaluate Statement II (Effect on the Standard Deviation)
      -- why: Standard deviation measures average distance from the mean ($x_i - \bar{x}$). Subtracting $3$ from both $x_i$ and $\bar{x}$ cancels out inside every deviation.
      $$
      \begin{aligned}
      y_i - \bar{y} &= (x_i - 3) - (\bar{x} - 3) \\
      &= x_i - \bar{x}
      \end{aligned}
      $$
      Because every deviation from the mean is identical, $\text{SD}(B) = \text{SD}(A)$—their difference is $0$, not $3$. **Statement II is false.**
      :::

      == tab: Applying DESMOS
      Typing the $16$ values from the dot plot into Desmos (`A = [55, 60, 60, 65, 70, 70, 75, 75, 75, 80, 80, 85, 85, 85, 85, 85]`) and defining `B = A - 3` confirms both `mean()` and `stdev()` values immediately.

      *Note: Notice that `A - 3` in Desmos automatically subtracts $3$ from every element in list `A`, returning `mean(A) = 74.375`, `mean(B) = 71.375` (a difference of $3$), and `stdev(A) = stdev(B) ≈ 9.287` (a difference of $0$).*

      1. In line 1, enter the dot plot values: `A = [55, 60, 60, 65, 70, 70, 75, 75, 75, 80, 80, 85, 85, 85, 85, 85]`.
      2. In line 2, create set B: `B = A - 3`.
      3. Evaluate `mean(A) - mean(B)` (outputs **$3$**) and `stdev(A) - stdev(B)` (outputs **$0$**).

      :::desmos
      {
        "bounds": { "left": 48, "right": 90, "bottom": -1, "top": 4 },
        "expressions": [
          { "id": "setA", "latex": "A = [55, 60, 60, 65, 70, 70, 75, 75, 75, 80, 80, 85, 85, 85, 85, 85]", "color": "#2563eb" },
          { "id": "setB", "latex": "B = A - 3", "color": "#16a34a" },
          { "id": "diff_mean", "latex": "\\operatorname{mean}(A) - \\operatorname{mean}(B)", "color": "#16a34a" },
          { "id": "diff_sd", "latex": "\\operatorname{stdev}(A) - \\operatorname{stdev}(B)", "color": "#dc2626" }
        ],
        "caption": "Subtracting 3 from every value shifts the mean down by 3 (mean(A) - mean(B) = 3) while leaving the standard deviation unchanged (stdev(A) - stdev(B) = 0)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) I only:** **Correct.** Shifting all values by $-3$ decreases the mean by $3$ (making set A's mean $3$ more than set B's), while standard deviation remains unchanged.
      * **(B) II only:** *Reversed Center-vs.-Spread Trap.* Confuses measures of center with measures of spread, assuming standard deviation shifts by $3$ while the mean stays the same.
      * **(C) I and II:** *Uniform-Shift-on-Spread Trap.* Assumes subtracting $3$ from every observation changes every summary statistic—including standard deviation—by $3$.
      * **(D) Neither I nor II:** *Direction-Reversal Trap.* Misreads "subtracting $3$ from set A" as making set B's mean larger than set A's, and rejects both statements.
    options:
      - id: "A"
        text: "I only"
      - id: "B"
        text: "II only"
      - id: "C"
        text: "I and II"
      - id: "D"
        text: "Neither I nor II"
  - id: "sat-t2-m2-q9"
    questionNumber: 9
    questionType: "MC"
    correctAnswer: "C"
    domain: "Problem Solving & Data Analysis"
    skill: "Scatterplots and Modeling"
    difficulty: "Easy"
    containsGraph: true
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$y = b + mx$"
      - "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$"
    heuristic: "Read the $y$-intercept directly from where the line of best fit crosses the vertical axis ($(0, 2) \\implies b = 2$) and note that the line slopes upward ($m > 0$) through $(10, 8)$ and $(15, 11)$, giving $m = \\frac{11 - 2}{15 - 0} = 0.6$ and $y = 2 + 0.6x$."
    actionStep: "Drill reading line-of-best-fit equations from scatterplots by checking the $y$-intercept ($b$) and slope direction ($m > 0$ vs. $m < 0$) first before computing $\\frac{\\Delta y}{\\Delta x}$ between two grid intersections."
    stimulus: |
      ![](./assets/dSAT-T2-M2-Q9.svg)
    prompt: |
      The scatter plot shows the relationship between two variables $x$ and $y$. A line of best fit is also shown. Which of the following equations best represents the line of best fit?
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify the linear equation in reversed slope-intercept form ($y = b + mx$) that matches the graphed line of best fit by reading its $y$-intercept ($b$) and slope ($m$) from the coordinate grid.

      :::tabs
      == tab: Solving the question with Algebra
      Notice that all four options are written in statistical regression order ($y = b + mx$), where the constant term comes first and the slope multiplies $x$. Checking the $y$-intercept and slope sign narrows the choices immediately, and computing $\dfrac{\Delta y}{\Delta x}$ between two clean grid intersections confirms the exact slope.

      :::derivation
      == step: Read the y-Intercept from the Graph
      -- why: Locate where the line of best fit crosses the $y$-axis ($x = 0$).
      The line starts directly on the $y$-axis at $(0, \mathbf{\color{#2563eb}{2}})$, so:
      $$
      b = \mathbf{\color{#2563eb}{2}}
      $$
      This immediately eliminates options **(A)** and **(B)** (which have $b = 0.6$).

      == step: Determine the Slope Sign and Magnitude
      -- why: As $x$ increases from left to right, the line rises upward, so the slope $m$ must be **positive**. Pick two grid intersections lying cleanly on the line—such as $(0, 2)$ and $(15, 11)$ (or $(10, 8)$)—to calculate $m = \dfrac{y_2 - y_1}{x_2 - x_1}$.
      $$
      \begin{aligned}
      m &= \frac{11 - 2}{15 - 0} \\[.3cm]
      &= \frac{9}{15} = \frac{3}{5} = \mathbf{\color{#16a34a}{0.6}}
      \end{aligned}
      $$

      == step: Assemble the Equation in y = b + mx Form
      -- why: Substitute $b = 2$ and $m = 0.6$ into $y = b + mx$.
      $$
      y = \mathbf{\color{#16a34a}{2 + 0.6x}}
      $$
      :::

      == tab: Applying DESMOS
      Graphing $y = 2 + 0.6x$ in Desmos lets you verify that it passes through the exact grid landmarks visible on the scatterplot's line of best fit: $(0, 2)$, $(5, 5)$, $(10, 8)$, and $(15, 11)$.

      *Note: Notice that each grid square on the prompt's graph represents $1$ unit even though the axis labels count by $2$s ($2, 4, 6, \dots$).*

      1. In line 1, graph option C: `y = 2 + 0.6x`.
      2. Confirm that the line crosses `(0, 2)`, `(5, 5)`, `(10, 8)`, and `(15, 11)`, matching the line drawn on the scatterplot.

      :::desmos
      {
        "bounds": { "left": -1, "right": 16, "bottom": -1, "top": 15 },
        "expressions": [
          { "id": "lobf", "latex": "y = 2 + 0.6x", "color": "#2563eb" },
          { "id": "p0", "latex": "(0, 2)", "color": "#16a34a", "label": "(0, 2)", "showLabel": true },
          { "id": "p1", "latex": "(5, 5)", "color": "#444444", "label": "(5, 5)", "showLabel": true },
          { "id": "p2", "latex": "(10, 8)", "color": "#444444", "label": "(10, 8)", "showLabel": true },
          { "id": "p3", "latex": "(15, 11)", "color": "#16a34a", "label": "(15, 11)", "showLabel": true }
        ],
        "caption": "The line y = 2 + 0.6x passes directly through (0, 2), (5, 5), (10, 8), and (15, 11), matching the graphed line of best fit."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $y = 0.6 + 2x$:** *Swapped Slope and $y$-Intercept Trap.* Reverses $b = 2$ and $m = 0.6$, treating the equation as $y = mx + b$ with $m = 2$ and $b = 0.6$.
      * **(B) $y = 0.6 - 2x$:** *Swapped Parameters + Sign Error Trap.* Swaps the $y$-intercept and slope *and* uses a negative slope even though the line clearly rises from left to right.
      * **(C) $y = 2 + 0.6x$:** **Correct.** Reads the $y$-intercept $b = 2$ and positive slope $m = \dfrac{11 - 2}{15 - 0} = 0.6$, giving $y = 2 + 0.6x$.
      * **(D) $y = 2 - 0.6x$:** *Wrong Slope Sign Trap.* Identifies $b = 2$ and $|m| = 0.6$ properly, but uses a negative sign ($-0.6x$) for a line with a positive upward trend.
    options:
      - id: "A"
        text: "$y = 0.6 + 2x$"
      - id: "B"
        text: "$y = 0.6 - 2x$"
      - id: "C"
        text: "$y = 2 + 0.6x$"
      - id: "D"
        text: "$y = 2 - 0.6x$"
  - id: "sat-t2-m2-q10"
    questionNumber: 10
    questionType: "MC"
    correctAnswer: "C"
    domain: "Geometry and Trigonometry"
    skill: "Lines, Angles, and Triangles"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$|a - b| < c < a + b \\quad \\text{(Triangle Inequality Theorem)}$"
      - "$P = a + b + c$"
    heuristic: "Apply the Triangle Inequality Theorem to bound the third side $c$ strictly between the difference and sum of the two given sides ($7 - 5 < c < 7 + 5 \\implies 2 < c < 12$), then add $5 + 7 = 12$ to get the strict perimeter range $14 < P < 24$—leaving $18$ as the only valid choice."
    actionStep: "Drill Triangle Inequality perimeter problems by computing the open interval $(|a - b|,\\, a + b)$ for the third side and adding $(a + b)$ to get the strict open interval for the perimeter $(a + b + |a - b|,\\, 2(a + b))$."
    prompt: |
      The lengths of two sides of a triangle are $5$ and $7$ inches. Which of the following could be the perimeter of the triangle, in inches?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine which answer choice is a valid perimeter ($P = 5 + 7 + c$) for a triangle whose first two sides measure $5\text{ inches}$ and $7\text{ inches}$, using the **Triangle Inequality Theorem** to find the strict range of possible lengths for the third side $c$.

      :::tabs
      == tab: Solving the question with Algebra
      For any three line segments to form a non-degenerate triangle with positive area, the sum of the lengths of any two sides must be **strictly greater** than the length of the third side.

      :::derivation
      == step: Bound the Third Side Using the Triangle Inequality
      -- why: Let $c$ represent the length of the third side. It must be strictly greater than the difference of the other two sides and strictly less than their sum.
      $$
      \begin{aligned}
      7 - 5 &< c < 7 + 5 \\
      \mathbf{\color{#2563eb}{2}} &< c < \mathbf{\color{#2563eb}{12}}
      \end{aligned}
      $$

      == step: Add the Known Sides (5 + 7 = 12) to Bound the Perimeter
      -- why: Since $P = 5 + 7 + c = 12 + c$, add $12$ to every part of the inequality $2 < c < 12$.
      $$
      \begin{aligned}
      12 + 2 &< 12 + c < 12 + 12 \\
      \mathbf{\color{#16a34a}{14}} &< P < \mathbf{\color{#16a34a}{24}}
      \end{aligned}
      $$

      == step: Test the Answer Choices Against 14 < P < 24
      -- why: Because the inequalities are strict ($<$), the boundary values $14$ and $24$ collapse the triangle into a flat straight line and are invalid.
      - $12$: Outside $(14, 24)$ ($c = 0$, impossible)
      - $14$: Endpoint ($c = 2$, since $5 + 2 = 7$, flat line—invalid)
      - $\mathbf{\color{#16a34a}{18}}$: Strictly inside $(14, 24)$ ($c = 6$, valid $5\text{-}6\text{-}7$ triangle)
      - $24$: Endpoint ($c = 12$, since $5 + 7 = 12$, flat line—invalid)
      :::

      == tab: Applying DESMOS
      Plotting the strict compound inequality `14 < x < 24` on a number line in Desmos alongside the four answer choices shows visually why $18$ is the unique point lying strictly inside the open interval.

      *Note: You can also test $c = 6$ (from $P = 18$) in Desmos by intersecting two circles of radii $5$ and $7$ centered at $(0, 0)$ and $(6, 0)$—they cross at two valid third vertices rather than touching at a single flat point.*

      1. In line 1, graph the valid perimeter interval: `14 < x < 24` (Desmos shades the open region between $14$ and $24$ with dashed boundary lines).
      2. Plot the four candidate values `(12, 0)`, `(14, 0)`, `(18, 0)`, and `(24, 0)`.
      3. Only **`(18, 0)`** lies strictly inside the shaded region.

      :::desmos
      {
        "bounds": { "left": 9, "right": 27, "bottom": -2, "top": 4 },
        "expressions": [
          { "id": "valid_range", "latex": "14 < x < 24", "color": "#2563eb" },
          { "id": "optA", "latex": "(12, 0)", "color": "#dc2626", "label": "12 (Invalid)", "showLabel": true },
          { "id": "optB", "latex": "(14, 0)", "color": "#dc2626", "label": "14 (Boundary: c=2)", "showLabel": true },
          { "id": "optC", "latex": "(18, 0)", "color": "#16a34a", "label": "18 (Valid: c=6)", "showLabel": true },
          { "id": "optD", "latex": "(24, 0)", "color": "#dc2626", "label": "24 (Boundary: c=12)", "showLabel": true }
        ],
        "caption": "The valid perimeter interval is strictly 14 < P < 24 (dashed boundaries excluded), making 18 the only possible perimeter."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $12$:** *Sum-of-Two-Sides-Only Trap.* Adds only the two given sides ($5 + 7 = 12$), leaving a third side of $c = 0$.
      * **(B) $14$:** *Lower-Boundary (Inclusive Inequality) Trap.* Uses the minimum bound $c = 7 - 5 = 2$, which creates a degenerate flat segment ($5 + 2 = 7$) rather than a triangle.
      * **(C) $18$:** **Correct.** Corresponds to a third side of $c = 18 - 12 = 6\text{ inches}$, which satisfies $2 < 6 < 12$.
      * **(D) $24$:** *Upper-Boundary (Inclusive Inequality) Trap.* Uses the maximum bound $c = 5 + 7 = 12$, which also collapses into a flat straight line ($5 + 7 = 12$) rather than a triangle.
    options:
      - id: "A"
        text: "$12$"
      - id: "B"
        text: "$14$"
      - id: "C"
        text: "$18$"
      - id: "D"
        text: "$24$"
  - id: "sat-t2-m2-q11"
    questionNumber: 11
    questionType: "FR"
    correctAnswer: "15"
    domain: "Algebra"
    skill: "Systems of Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$r + s = 48$"
      - "$r = 2s + 3$"
    heuristic: "Translate both sentences into a linear system ($r + s = 48$ and $r = 2s + 3$), substitute $r$ directly into the sum equation to get $3s + 3 = 48 \\implies s = 15$, and verify you are reporting $s$ rather than $r = 33$."
    actionStep: "Drill two-variable word-problem systems by translating 'is $3$ more than twice $s$' as $r = 2s + 3$ and double-checking which variable the prompt asks for at the end."
    prompt: |
      A line measuring $48$ meters is divided into two pieces, $r$ and $s$. If the length of $r$ is $3$ more than twice the length of $s$, what is the length of $s$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the length (in meters) of the shorter piece $s$ when a $48$-meter line is split into two segments $r$ and $s$ such that $r$ is $3$ meters longer than twice $s$.

      :::tabs
      == tab: Solving the question with Algebra
      Translating the two conditions into a system of two linear equations lets you substitute $r$ directly in terms of $s$ and solve in one variable.

      :::derivation
      == step: Translate the Conditions into Equations
      -- why: The two pieces combine to $48$ meters, and "is $3$ more than twice $s$" translates to $2s + 3$.
      $$
      \begin{aligned}
      r + s &= 48 \\
      r &= \mathbf{\color{#2563eb}{2s + 3}}
      \end{aligned}
      $$

      == step: Substitute r into the Total-Length Equation
      -- why: Replace $r$ with $(2s + 3)$ inside $r + s = 48$ so the equation contains only the target variable $s$.
      $$
      \begin{aligned}
      (\mathbf{\color{#2563eb}{2s + 3}}) + s &= 48 \\
      3s + 3 &= 48
      \end{aligned}
      $$

      == step: Solve for s
      -- why: Subtract $3$ from both sides and divide by $3$ to isolate $s$.
      $$
      \begin{aligned}
      3s &= 48 - 3 \\
      3s &= 45 \\
      s &= \frac{45}{3} = \mathbf{\color{#16a34a}{15}}
      \end{aligned}
      $$
      *(Quick check: $r = 2(15) + 3 = 33$, and $33 + 15 = 48$.)*
      :::

      == tab: Applying DESMOS
      Replacing $r$ and $s$ with $y$ and $x$ in Desmos plots both linear equations immediately, allowing you to click their intersection point `(15, 33)` and read off $s = 15$.

      *Note: Desmos requires using $x$ and $y$ instead of $r$ and $s$ to graph lines without creating sliders.*

      1. In line 1, enter the total length equation (with $y = r$ and $x = s$): `y + x = 48`.
      2. In line 2, enter the comparison equation: `y = 2x + 3`.
      3. Click the intersection point `(15, 33)` and read the $x$-coordinate ($s$): **$15$**.

      :::desmos
      {
        "bounds": { "left": -5, "right": 35, "bottom": -5, "top": 52 },
        "expressions": [
          { "id": "eq1", "latex": "y + x = 48", "color": "#2563eb" },
          { "id": "eq2", "latex": "y = 2x + 3", "color": "#16a34a" },
          { "id": "int_pt", "latex": "(15, 33)", "color": "#dc2626", "label": "Solution (s, r) = (15, 33)", "showLabel": true }
        ],
        "caption": "With x = s and y = r, the lines y + x = 48 and y = 2x + 3 intersect at (15, 33), giving s = 15."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **15:** **Correct.** Solves $(2s + 3) + s = 48 \implies 3s = 45 \implies s = 15$.
      * **33:** *Wrong Variable ($r$ Instead of $s$) Trap.* Solves for $s = 15$ and computes $r = 2(15) + 3 = 33$, but reports the length of piece $r$ instead of piece $s$.
      * **17:** *Sign-Error-on-3 Trap.* Adds $3$ instead of subtracting when solving $3s + 3 = 48$ ($3s = 51 \implies s = 17$).
      * **22.5:** *Forgot-to-Add-$s$ Trap.* Sets $2s + 3 = 48 \implies 2s = 45 \implies s = 22.5$, forgetting to include the second piece $+ s$ in the $48$-meter total.
  - id: "sat-t2-m2-q12"
    questionNumber: 12
    questionType: "MC"
    correctAnswer: "A"
    domain: "Advanced Math"
    skill: "Exponential Functions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$b^{x/n} = \\left(b^{1/n}\\right)^x$"
      - "$1 + \\dfrac{r}{100} = (1.36)^{1/12} \\implies r = 100\\left((1.36)^{1/12} - 1\\right)$"
    heuristic: "Use the power-of-a-power rule $(1.36)^{x/12} = ((1.36)^{1/12})^x$ to match the base $1 + \\frac{r}{100}$, and note that compound growth makes the monthly rate slightly smaller than simple division ($36\\% \\div 12 = 3.0\\%$), immediately pointing to $2.6$."
    actionStep: "Drill exponential time-unit conversion problems ($b^{x/n} \\to (1 + \\frac{r}{100})^x$) by computing $r = 100(b^{1/n} - 1)$ in Desmos and remembering that compound rates are strictly less than nominal division ($r_{\\text{annual}} / n$)."
    prompt: |
      $$
      f(x) = 15(1.36)^{\frac{x}{12}}
      $$

      The function $f$ is defined by the given equation. If the equation were rewritten in the form $f(x) = 15\left(1 + \dfrac{r}{100}\right)^x$, which of the following would be closest to the value of the constant $r$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Convert the exponential base from a $12$-unit growth factor ($1.36^{x/12}$) into an equivalent $1$-unit growth factor $\left(1 + \dfrac{r}{100}\right)^x$ and solve for the percentage rate $r$.

      :::tabs
      == tab: Solving the question with Algebra
      To rewrite $(1.36)^{x/12}$ with an exponent of $x$, pull the $\dfrac{1}{12}$ exponent inside the parentheses using the power-of-a-power rule $a^{mn} = (a^m)^n$, then match bases.

      :::derivation
      == step: Rewrite the Exponential Term with Exponent x
      -- why: Factor $\dfrac{x}{12}$ as $\dfrac{1}{12} \cdot x$ so the inside base matches $1 + \dfrac{r}{100}$.
      $$
      \begin{aligned}
      f(x) &= 15(1.36)^{\frac{x}{12}} \\[.3cm]
      &= 15\left(\mathbf{\color{#2563eb}{(1.36)^{\frac{1}{12}}}}\right)^x
      \end{aligned}
      $$

      == step: Equate Bases and Isolate r
      -- why: Since $15\left((1.36)^{1/12}\right)^x = 15\left(1 + \dfrac{r}{100}\right)^x$ for all $x$, their bases must be equal.
      $$
      \begin{aligned}
      1 + \frac{r}{100} &= (1.36)^{\frac{1}{12}} \\[.3cm]
      \frac{r}{100} &= (1.36)^{\frac{1}{12}} - 1 \\[.3cm]
      r &= \mathbf{\color{#2563eb}{100\left((1.36)^{\frac{1}{12}} - 1\right)}}
      \end{aligned}
      $$

      == step: Evaluate and Round to the Nearest Tenth
      -- why: Calculate $(1.36)^{1/12} \approx 1.025955$, subtract $1$, and multiply by $100$.
      $$
      \begin{aligned}
      r &\approx 100(1.025955 - 1) \\
      &= 100(0.025955) \\
      &\approx 2.596 \approx \mathbf{\color{#16a34a}{2.6}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Desmos evaluates fractional exponents like `1.36^(1/12)` instantly—you can either compute `100 * (1.36^(1/12) - 1)` directly or test candidate values of $r$ until the two curves overlap.

      *Note: Remember to put parentheses around `1/12` in Desmos (`1.36^(1/12)`). Typing `1.36^1/12` without parentheses divides $1.36^1$ by $12$ instead.*

      1. In line 1, enter `100 * (1.36^(1/12) - 1)`. Desmos immediately outputs `2.59548...`, which rounds to **$2.6$**.
      2. *(Optional visual check)* Graph `f(x) = 15(1.36)^(x/12)` and `g(x) = 15(1 + 2.6/100)^x` to see that both curves overlap nearly identically.

      :::desmos
      {
        "bounds": { "left": -4, "right": 28, "bottom": -2, "top": 40 },
        "expressions": [
          { "id": "fx", "latex": "f(x) = 15(1.36)^{x/12}", "color": "#2563eb" },
          { "id": "gx", "latex": "g(x) = 15\\left(1 + \\frac{2.6}{100}\\right)^x", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "calc_r", "latex": "100\\left(1.36^{1/12} - 1\\right)", "color": "#444444" },
          { "id": "pt12", "latex": "(12, 20.4)", "color": "#dc2626", "label": "At x = 12: 15(1.36) = 20.4", "showLabel": true }
        ],
        "caption": "Solving 1 + r/100 = 1.36^(1/12) gives r ≈ 2.6, so 15(1 + 2.6/100)^x matches 15(1.36)^(x/12)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $2.6$:** **Correct.** Computes $r = 100\left(1.36^{1/12} - 1\right) \approx 2.595 \approx 2.6$.
      * **(B) $3.0$:** *Simple-Division (Ignored Compounding) Trap.* Divides the $36\%$ growth rate linearly by $12$ ($36 \div 12 = 3.0$) instead of taking the $12\text{th}$ root $(1.36)^{1/12}$, forgetting that compounding accelerates growth so a smaller periodic rate ($2.6\%$) compounds to $36\%$ over $12$ periods.
      * **(C) $3.6$:** *Decimal-Shift Trap.* Shifts the decimal point in $0.36$ one place instead of dividing or taking the $12\text{th}$ root ($0.36 \times 10 = 3.6$).
      * **(D) $36$:** *Ignored-Exponent-Denominator Trap.* Solves $1 + \dfrac{r}{100} = 1.36 \implies r = 36$, completely ignoring the $\dfrac{1}{12}$ factor in the exponent $\dfrac{x}{12}$.
    options:
      - id: "A"
        text: "$2.6$"
      - id: "B"
        text: "$3.0$"
      - id: "C"
        text: "$3.6$"
      - id: "D"
        text: "$36$"
  - id: "sat-t2-m2-q13"
    questionNumber: 13
    questionType: "MC"
    correctAnswer: "C"
    domain: "Advanced Math"
    skill: "Equivalent Expressions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(x^2 + 4x + 3) + (x^2 + 5x + 6) = 2x^2 + 9x + 9$"
      - "$ax^2 + bx + c = (px + q)(rx + s)$"
    heuristic: "Combine like terms first to get $2x^2 + 9x + 9$, or factor each quadratic separately ($x^2 + 4x + 3 = (x + 1)(x + 3)$ and $x^2 + 5x + 6 = (x + 2)(x + 3)$) and pull out their shared $(x + 3)$ factor to get $(x + 3)[(x + 1) + (x + 2)] = (x + 3)(2x + 3)$."
    actionStep: "Drill polynomial addition-then-factoring problems by both combining like terms ($2x^2 + bx + c$) and spotting common binomial factors across summed quadratics."
    prompt: |
      Which expression is equivalent to $(x^2 + 4x + 3) + (x^2 + 5x + 6)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Simplify the sum of two quadratic polynomials, $(x^2 + 4x + 3) + (x^2 + 5x + 6)$, and rewrite the resulting quadratic expression in factored binomial form.

      :::tabs
      == tab: Solving the question with Algebra
      You can either combine like terms first and factor the resulting trinomial $2x^2 + 9x + 9$, or factor each quadratic separately to spot a shared $(x + 3)$ factor right away.

      :::derivation
      == step: Combine Like Terms
      -- why: Group the $x^2$-terms, $x$-terms, and constant terms together.
      $$
      \begin{aligned}
      (x^2 + 4x + 3) + (x^2 + 5x + 6) &= (x^2 + x^2) + (4x + 5x) + (3 + 6) \\
      &= \mathbf{\color{#2563eb}{2x^2 + 9x + 9}}
      \end{aligned}
      $$

      == step: Factor the Resulting Quadratic
      -- why: Find two numbers that multiply to $a \cdot c = 2 \times 9 = 18$ and add to $b = 9$ (which are $6$ and $3$), then factor by grouping.
      $$
      \begin{aligned}
      2x^2 + 9x + 9 &= 2x^2 + 6x + 3x + 9 \\
      &= 2x(x + 3) + 3(x + 3) \\
      &= \mathbf{\color{#16a34a}{(x + 3)(2x + 3)}}
      \end{aligned}
      $$
      *(Alternative shortcut: Factor each piece first: $(x^2 + 4x + 3) + (x^2 + 5x + 6) = (x + 1)(x + 3) + (x + 2)(x + 3) = (x + 3)[(x + 1) + (x + 2)] = (x + 3)(2x + 3)$.)*
      :::

      == tab: Applying DESMOS
      Graphing the original expression alongside the four answer choices in Desmos shows immediately that $y = (x + 3)(2x + 3)$ overlaps $y = (x^2 + 4x + 3) + (x^2 + 5x + 6)$ everywhere.

      *Note: You can also plug in a test value like `x = 1` in Desmos: `(1 + 4 + 3) + (1 + 5 + 6) = 8 + 12 = 20`, and Option C gives `(1 + 3)(2(1) + 3) = 4 \times 5 = 20`.*

      1. In line 1, graph the original expression: `f(x) = (x^2 + 4x + 3) + (x^2 + 5x + 6)`.
      2. In line 2, graph option C: `g(x) = (x + 3)(2x + 3)`.
      3. Confirm that both parabolas overlap completely with vertex `(-2.25, -1.125)` and $y$-intercept `(0, 9)`.

      :::desmos
      {
        "bounds": { "left": -6, "right": 3, "bottom": -3, "top": 14 },
        "expressions": [
          { "id": "orig", "latex": "f(x) = (x^2 + 4x + 3) + (x^2 + 5x + 6)", "color": "#2563eb" },
          { "id": "optC", "latex": "g(x) = (x + 3)(2x + 3)", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "r1", "latex": "(-3, 0)", "color": "#dc2626", "label": "(-3, 0)", "showLabel": true },
          { "id": "r2", "latex": "(-1.5, 0)", "color": "#dc2626", "label": "(-1.5, 0)", "showLabel": true },
          { "id": "yint", "latex": "(0, 9)", "color": "#444444", "label": "(0, 9)", "showLabel": true }
        ],
        "caption": "The factored form (x + 3)(2x + 3) graphs identically to (x^2 + 4x + 3) + (x^2 + 5x + 6), sharing roots at x = -3 and x = -1.5."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $(x + 1)(2x + 9)$:** *FOIL Middle-Term Trap.* Expands to $2x^2 + 11x + 9$, matching the $2x^2$ and $+9$ terms while miscalculating the middle $x$-term ($9x + 2x = 11x$ instead of $9x$).
      * **(B) $(x + 4)(2x + 3)$:** *Incorrect Constant-Product Trap.* Expands to $2x^2 + 11x + 12$, giving both the wrong middle term ($11x$) and the wrong constant ($12$ instead of $9$).
      * **(C) $(x + 3)(2x + 3)$:** **Correct.** Expands to $2x^2 + 3x + 6x + 9 = 2x^2 + 9x + 9$, matching $(x^2 + 4x + 3) + (x^2 + 5x + 6)$.
      * **(D) $(x + 9)(2x + 1)$:** *Swapped Constants Trap.* Expands to $2x^2 + 19x + 9$, placing $9$ with $x$ instead of $3$, which inflates the middle term to $19x$.
    options:
      - id: "A"
        text: "$(x + 1)(2x + 9)$"
      - id: "B"
        text: "$(x + 4)(2x + 3)$"
      - id: "C"
        text: "$(x + 3)(2x + 3)$"
      - id: "D"
        text: "$(x + 9)(2x + 1)$"
  - id: "sat-t2-m2-q14"
    questionNumber: 14
    questionType: "MC"
    correctAnswer: "A"
    domain: "Advanced Math"
    skill: "Isolating Quantities"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$T = 2\\pi\\sqrt{\\dfrac{m}{k}} \\implies T^2 = 4\\pi^2\\left(\\dfrac{m}{k}\\right) \\implies k = \\dfrac{4\\pi^2 m}{T^2}$"
    heuristic: "Divide both sides by $2\\pi$ first ($\\frac{T}{2\\pi} = \\sqrt{\\frac{m}{k}}$), square both sides to eliminate the radical ($\\frac{T^2}{4\\pi^2} = \\frac{m}{k}$), and solve for $k$ in the denominator by cross-multiplying ($k = \\frac{4\\pi^2 m}{T^2}$)."
    actionStep: "Drill literal equations with radicals and variables in the denominator by isolating the radical first, squaring every factor (including $2\\pi \\to 4\\pi^2$), and swapping $k$ with the opposite side cleanly."
    prompt: |
      $$
      T = 2\pi\sqrt{\frac{m}{k}}
      $$

      The given equation relates the variables $T$, $m$, and $k$, where $T > 0$, $m > 0$, and $k > 0$. Which expression is equivalent to $k$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Rearrange the literal equation $T = 2\pi\sqrt{\dfrac{m}{k}}$ to isolate the variable $k$ (which starts inside a square root and in the denominator) in terms of $T$ and $m$.

      :::tabs
      == tab: Solving the question with Algebra
      To solve for a variable trapped inside a radical in the denominator, isolate the square root first, square both sides cleanly (making sure to square both $2$ and $\pi$), and then solve the resulting proportion for $k$.

      :::derivation
      == step: Divide Both Sides by 2π to Isolate the Radical
      -- why: Move the coefficient $2\pi$ to the left side before squaring so you don't miss squaring it later.
      $$
      \begin{aligned} T &= 2\pi\sqrt{\frac{m}{k}} \\[.3cm] \frac{T}{2\pi} &= \sqrt{\frac{m}{k}} \end{aligned}
      $$

      == step: Square Both Sides to Eliminate the Square Root
      -- why: Square the numerator and denominator on the left ($\left(\dfrac{T}{2\pi}\right)^2 = \dfrac{T^2}{4\pi^2}$) and remove the radical on the right.
      $$
      \begin{aligned} \left(\frac{T}{2\pi}\right)^2 &= \left(\sqrt{\frac{m}{k}}\right)^2 \\[.3cm] \frac{T^2}{\mathbf{\color{#2563eb}{4\pi^2}}} &= \frac{m}{k} \end{aligned}
      $$

      == step: Cross-Multiply and Divide to Solve for k
      -- why: Because $k$ is in the denominator on the right, cross-multiply ($k \cdot T^2 = 4\pi^2 m$) and divide both sides by $T^2$.
      $$
      \begin{aligned} k \cdot T^2 &= 4\pi^2 m \\[.3cm] k &= \mathbf{\color{#16a34a}{\frac{4\pi^2 m}{T^2}}} \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Assigning simple positive test values—such as $m = 4$ and $k = 1$ (so $T = 2\pi\sqrt{4/1} = 4\pi$)—lets you verify in Desmos which formula reproduces $k = 1$ immediately.

      *Note: Notice that picking $m = 4$ and $k = 1$ makes $\sqrt{m/k} = \sqrt{4} = 2$, turning $T$ into a clean multiple of $\pi$ ($T = 4\pi$).*

      1. In lines 1–3, set `m = 4`, `k = 1`, and `T = 2\pi \sqrt{m / k}` (Desmos evaluates $T \approx 12.5664$).
      2. In line 4, enter Option A's expression: `(4\pi^2 * m) / T^2`. Desmos outputs **$1$**, matching our chosen value of `k`.

      :::desmos
      {
        "bounds": { "left": -1, "right": 15, "bottom": -1, "top": 5 },
        "expressions": [
          { "id": "m_val", "latex": "m = 4", "color": "#444444" },
          { "id": "k_val", "latex": "k = 1", "color": "#444444" },
          { "id": "T_val", "latex": "T = 2\\pi\\sqrt{\\frac{m}{k}}", "color": "#2563eb" },
          { "id": "optA", "latex": "\\frac{4\\pi^2 m}{T^2}", "color": "#16a34a" },
          { "id": "pt_check", "latex": "(12.566, 1)", "color": "#16a34a", "label": "(T, k) = (4π, 1)", "showLabel": true }
        ],
        "caption": "With m = 4 and k = 1, T = 4π, and Option A evaluates (4π^2 * 4) / (4π)^2 = 1 = k."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $k = \dfrac{4\pi^2 m}{T^2}$:** **Correct.** Squares both sides to get $\dfrac{T^2}{4\pi^2} = \dfrac{m}{k}$ and solves for $k = \dfrac{4\pi^2 m}{T^2}$.
      * **(B) $k = \dfrac{T^2 m}{4\pi^2}$:** *Multiplied-Instead-of-Divided Trap.* Solves for $m$ instead of $k$ ($\dfrac{T^2}{4\pi^2} = \dfrac{m}{k} \implies m = \dfrac{T^2 k}{4\pi^2}$), forgetting that $k$ was in the denominator.
      * **(C) $k = \dfrac{4\pi^2}{T^2 m}$:** *Moved-$m$-to-Denominator Trap.* Divides by $m$ instead
  - id: "sat-t2-m2-q15"
    questionNumber: 15
    questionType: "MC"
    correctAnswer: "A"
    domain: "Geometry and Trigonometry"
    skill: "Circles"
    difficulty: "Hard"
    containsGraph: true
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(x - h)^2 + (y - k)^2 < r^2 \\iff \\text{interior of circle centered at } (h, k) \\text{ (dashed boundary)}$"
      - "$y \\le mx + b \\iff \\text{region on or below line (solid boundary)}$"
    heuristic: "Check three visual cues in order: (1) the circle's center lies in **Quadrant I** ($h > 0, k > 0$), locking in $(x - 2)^2 + (y - 2)^2$; (2) the circle boundary is **dashed** ($<$ or $>$); and (3) the shading is **inside** the circle ($< 30$) and **below** the solid line ($y \\le x - 2$)."
    actionStep: "Drill nonlinear systems of inequalities (circle + line) by checking boundary style (dashed = strict $<, >$; solid = $\\le, \\ge$), shading side (inside circle = $< r^2$; below line = $y \\le mx + b$), and quadrant of the circle's center $(h, k)$."
    stimulus: |
      ![](./assets/dSAT-T2-M2-Q15.svg)
    prompt: |
      The shaded region in the graph could represent the solution set to which of the following systems of inequalities?
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify the system of two inequalities (one circular and one linear) whose overlapping solution set matches the shaded region in the $xy$-plane, using boundary styles (solid vs. dashed), shading direction, and the quadrant of the circle's center.

      :::tabs
      == tab: Solving the question with Algebra
      Every option shares the same linear inequality $y \le x - 2$ (matching the solid line with positive slope $1$, negative $y$-intercept $-2$, and shading below it), so we only need to decode the three visual properties of the circle.

      :::derivation
      == step: Locate the Circle's Center in the xy-Plane
      -- why: Compare the circle's horizontal and vertical position relative to the $x$- and $y$-axes to determine the signs of $h$ and $k$ in $(x - h)^2 + (y - k)^2$.
      Looking at the axes, more than half of the circle lies to the **right** of the $y$-axis ($h > 0$) and **above** the $x$-axis ($k > 0$), placing its center in **Quadrant I** at $(2, 2)$:
      $$
      (x - 2)^2 + (y - 2)^2
      $$
      This immediately eliminates options **(C)** and **(D)**, whose centers $(x + 2)^2 + (y + 2)^2$ sit in Quadrant III at $(-2, -2)$.

      == step: Check the Boundary Line Style (Strict vs. Inclusive)
      -- why: A dashed boundary curve means points on the boundary are excluded (strict inequality $<$ or $>$), whereas a solid boundary includes them ($\le$ or $\ge$).
      The circle is drawn with a **dashed** curve, confirming a strict inequality ($<$ or $>$).

      == step: Determine Inside vs. Outside Shading
      -- why: Test the center $(2, 2)$—or observe where the shading sits relative to the circle.
      The shaded region lies **inside** the dashed circle (points closer to the center $(2, 2)$ than the radius $\sqrt{30}$):
      $$
      (x - 2)^2 + (y - 2)^2 \mathbf{\color{#16a34a}{<}} 30
      $$
      Combined with the region **on or below** the solid line ($y \le x - 2$), this matches Option **(A)**.
      :::

      == tab: Applying DESMOS
      Typing the system in Option A directly into Desmos shades the exact lens-shaped region in the lower-right portion of the circle, matching the prompt's diagram feature-for-feature.

      *Note: Notice how easy it is to verify any region with a test point—for instance, $(3, 0)$ lies visibly inside the shaded region in the diagram, and plugging $(3, 0)$ into Option A gives $(3 - 2)^2 + (0 - 2)^2 = 1 + 4 = 5 < 30$ (True) and $0 \le 3 - 2 = 1$ (True).*

      1. In line 1, enter the circle inequality: `(x - 2)^2 + (y - 2)^2 < 30`.
      2. In line 2, enter the linear inequality: `y <= x - 2`.
      3. Inspect the overlapping region: a dashed circle centered in Quadrant I at `(2, 2)` intersected below a solid line `y = x - 2`.

      :::desmos
      {
        "bounds": { "left": -6, "right": 10, "bottom": -6, "top": 10 },
        "expressions": [
          { "id": "circ_ineq", "latex": "(x - 2)^2 + (y - 2)^2 < 30", "color": "#2563eb" },
          { "id": "line_ineq", "latex": "y \\le x - 2", "color": "#16a34a" },
          { "id": "center_pt", "latex": "(2, 2)", "color": "#dc2626", "label": "Center: (2, 2)", "showLabel": true }
        ],
        "caption": "The overlap of (x - 2)^2 + (y - 2)^2 < 30 (inside dashed circle centered at (2, 2)) and y <= x - 2 matches the shaded region."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $\begin{cases} (x - 2)^2 + (y - 2)^2 < 30 \\ y \le x - 2 \end{cases}$:** **Correct.** Places the dashed circle's center in Quadrant I at $(2, 2)$ and shades **inside** the circle ($< 30$) and **below** the solid line ($y \le x - 2$).
      * **(B) $\begin{cases} (x - 2)^2 + (y - 2)^2 > 30 \\ y \le x - 2 \end{cases}$:** *Inside-vs.-Outside Inequality Trap.* Gets the Quadrant I center $(2, 2)$ right, but uses $> 30$, which would shade **outside** the circle instead of inside it.
      * **(C) $\begin{cases} (x + 2)^2 + (y + 2)^2 > 30 \\ y \le x - 2 \end{cases}$:** *Double-Error (Center Sign + Outside Shading) Trap.* Uses $(x + 2)^2 + (y + 2)^2$ (which shifts the center to $(-2, -2)$ in Quadrant III) *and* shades outside the circle ($> 30$).
      * **(D) $\begin{cases} (x + 2)^2 + (y + 2)^2 \le 30 \\ y \le x - 2 \end{cases}$:** *Center Sign + Boundary Style Trap.* Reverses the signs in $(x + 2)^2 + (y + 2)^2$ (placing the center at $(-2, -2)$) and uses $\le 30$, which would require a **solid** circle boundary rather than dashed.
    options:
      - id: "A"
        text: "$\\begin{cases} (x - 2)^2 + (y - 2)^2 < 30 \\\\ y \\le x - 2 \\end{cases}$"
      - id: "B"
        text: "$\\begin{cases} (x - 2)^2 + (y - 2)^2 > 30 \\\\ y \\le x - 2 \\end{cases}$"
      - id: "C"
        text: "$\\begin{cases} (x + 2)^2 + (y + 2)^2 > 30 \\\\ y \\le x - 2 \\end{cases}$"
      - id: "D"
        text: "$\\begin{cases} (x + 2)^2 + (y + 2)^2 \\le 30 \\\\ y \\le x - 2 \\end{cases}$"
  - id: "sat-t2-m2-q16"
    questionNumber: 16
    questionType: "MC"
    correctAnswer: "D"
    domain: "Algebra"
    skill: "Linear Functions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P = \\text{Base Fee} + (\\text{Per-Student Rate}) \\times (s - 15)$"
      - "$P = 250 + 10(s - 15) = 100 + 10s$"
    heuristic: "Subtract the $15$ students already covered by the &dollar;$250$ lump fee before multiplying by &dollar;$10$ ($P = 250 + 10(s - 15) = 100 + 10s$), or test $s = 16$: $1$ extra student costs &dollar;$250 +$ &dollar;$ 10 = $ &dollar;$260$, and only $P = 100 + 10(16) = 260$ matches."
    actionStep: "Drill tiered linear pricing models ('&dollar;$B$ for the first $k$ units plus &dollar;$r$ for each additional unit') by writing $B + r(x - k)$ and verifying with $x = k + 1$."
    prompt: |
      A museum requires schools to pay a lump fee of &dollar;$250$ for the first $15$ students and an additional &dollar;$10$ for every additional student that attends a tour. Which equation represents the total payment required $P$, in dollars, for a tour where the total number of students, $s$, is greater than $15$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Write a linear equation for the total tour payment $P$ in terms of the total number of students $s$ (for $s > 15$), accounting for the fact that the first $15$ students are already included in the &dollar;$250$ flat fee rather than charged $\$10$ each.

      :::tabs
      == tab: Solving the question with Algebra
      Because $s$ represents the **total** number of students—not the number of extra students—only $(s - 15)$ students incur the additional $\$10$ charge.

      :::derivation
      == step: Express the Number of Additional Students
      -- why: Out of $s$ total students ($s > 15$), the first $15$ are covered by the &dollar;$250$ lump sum, leaving $(s - 15)$ additional students.
      $$
      \text{Additional students} = \mathbf{\color{#2563eb}{s - 15}}
      $$

      == step: Set Up the Total Payment Equation
      -- why: Add the &dollar;$250$ base fee to &dollar;$10$ times the number of additional students.
      $$
      P = 250 + 10(\mathbf{\color{#2563eb}{s - 15}})
      $$

      == step: Distribute and Combine Like Terms
      -- why: Expand $10(s - 15)$ and simplify the constant terms ($250 - 150 = 100$).
      $$
      \begin{aligned}
      P &= 250 + 10s - 150 \\
      P &= \mathbf{\color{#16a34a}{100 + 10s}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Testing a concrete boundary value such as $s = 16$ students ($15$ covered by the lump fee plus $1$ extra student, so $P = 250 + 10 = \$260$) in Desmos confirms which equation passes through $(16, 260)$ and $(15, 250)$.

      *Note: Even though the model applies for $s > 15$, the boundary point at $s = 15$ must equal &dollar;$250$—plugging $s = 15$ into $P = 100 + 10s$ gives $100 + 150 = 250$, confirming continuity at the threshold.*

      1. In line 1, graph option D: `y = 100 + 10x`.
      2. Plot the threshold point `(15, 250)` and the one-extra-student point `(16, 260)`.
      3. Confirm that `y = 100 + 10x` passes directly through both `(15, 250)` and `(16, 260)`.

      :::desmos
      {
        "bounds": { "left": 10, "right": 25, "bottom": 180, "top": 360 },
        "expressions": [
          { "id": "cost_line", "latex": "y = 100 + 10x", "color": "#2563eb" },
          { "id": "pt15", "latex": "(15, 250)", "color": "#16a34a", "label": "15 students: $250", "showLabel": true },
          { "id": "pt16", "latex": "(16, 260)", "color": "#16a34a", "label": "16 students: $260", "showLabel": true }
        ],
        "caption": "The line P = 100 + 10s gives $250 at s = 15 and increases by $10 for each student beyond 15 (e.g., $260 at s = 16)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $P = 300 + 10s$:** *Combined-Threshold-Arithmetic Trap.* Multiplies $15 \times 10 = 150$ and adds $250 + 150 = 400$ or adds $250 + 50 = 300$, misapplying the $15$-student threshold.
      * **(B) $P = 250 + 10s$:** *Double-Counting-First-15-Students Trap.* Treats $s$ as the number of *additional* students rather than the *total* number of students, charging &dollar;$10$ for all $s$ students on top of the &dollar;$250$ lump fee.
      * **(C) $P = 150 + 10s$:** *Subtracted-$100$-Instead-of-$150$ Trap.* Sets up $250 + 10(s - 15)$ properly, but subtracts $100$ instead of $150$ ($250 - 100 = 150$).
      * **(D) $P = 100 + 10s$:** **Correct.** Simplifies $P = 250 + 10(s - 15) = 250 + 10s - 150 = 100 + 10s$.
    options:
      - id: "A"
        text: "$P = 300 + 10s$"
      - id: "B"
        text: "$P = 250 + 10s$"
      - id: "C"
        text: "$P = 150 + 10s$"
      - id: "D"
        text: "$P = 100 + 10s$"
  - id: "sat-t2-m2-q17"
    questionNumber: 17
    questionType: "FR"
    correctAnswer: "9"
    domain: "Advanced Math"
    skill: "Polynomial and Nonlinear Functions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$g(x) = f(x - h) \\iff \\text{horizontal shift right by } h \\text{ units}$"
      - "$g(4) = f(4 - 4) = f(0)$"
    heuristic: "Translating $y = f(x)$ right $4$ units gives $g(x) = f(x - 4)$—do **not** expand the cubic; simply plug in $x = 4$ to get $g(4) = f(4 - 4) = f(0)$, which is just the constant term $9$."
    actionStep: "Drill horizontal function transformations ($g(x) = f(x - h)$) by substituting the target $x$-value before expanding any polynomial, turning $g(h)$ directly into the $y$-intercept $f(0)$."
    prompt: |
      The function $f$ is defined by $f(x) = 4x^3 - 8x^2 - 3x + 9$. In the $xy$-plane, the graph $y = g(x)$ is the result of translating the graph of $y = f(x)$ right $4$ units. What is the value of $g(4)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Evaluate $g(4)$ for the horizontally shifted cubic function $g(x)$ obtained by translating $f(x) = 4x^3 - 8x^2 - 3x + 9$ to the **right** by $4$ units, without wasting time expanding $4(x - 4)^3 - 8(x - 4)^2 - 3(x - 4) + 9$.

      :::tabs
      == tab: Solving the question with Algebra
      A horizontal translation right by $4$ units shifts every point $(x_0, y_0)$ on $f$ to $(x_0 + 4, y_0)$ on $g$. In function notation, $g(x) = f(x - 4)$, which collapses directly to $f(0)$ when evaluated at $x = 4$.

      :::derivation
      == step: Write the Translated Function Rule
      -- why: Shifting a graph **right** by $h$ units replaces $x$ with $(x - h)$ inside the function argument.
      $$
      g(x) = f(\mathbf{\color{#2563eb}{x - 4}})
      $$

      == step: Substitute x = 4 Before Expanding
      -- why: Plugging $x = 4$ directly into $g(x) = f(x - 4)$ cancels the $4$ inside the parentheses immediately.
      $$
      \begin{aligned}
      g(4) &= f(4 - 4) \\
      &= f(\mathbf{\color{#2563eb}{0}})
      \end{aligned}
      $$

      == step: Evaluate f(0)
      -- why: Every term containing $x$ vanishes when $x = 0$, leaving only the constant term of $f(x)$.
      $$
      \begin{aligned}
      f(0) &= 4(0)^3 - 8(0)^2 - 3(0) + 9 \\
      &= \mathbf{\color{#16a34a}{9}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      In Desmos, you can define `f(x)` and `g(x) = f(x - 4)` directly using function notation and evaluate `g(4)` in one line.

      *Note: Notice visually how the $y$-intercept `(0, 9)` on $f(x)$ slides $4$ units to the right to become `(4, 9)` on $g(x)$.*

      1. In line 1, define the original function: `f(x) = 4x^3 - 8x^2 - 3x + 9`.
      2. In line 2, define the shifted function: `g(x) = f(x - 4)`.
      3. In line 3, evaluate `g(4)`. Desmos outputs **$9$** immediately.

      :::desmos
      {
        "bounds": { "left": -3, "right": 8, "bottom": -5, "top": 18 },
        "expressions": [
          { "id": "fx", "latex": "f(x) = 4x^3 - 8x^2 - 3x + 9", "color": "#2563eb" },
          { "id": "gx", "latex": "g(x) = f(x - 4)", "color": "#16a34a" },
          { "id": "p0", "latex": "(0, 9)", "color": "#2563eb", "label": "f(0) = 9", "showLabel": true },
          { "id": "p4", "latex": "(4, 9)", "color": "#16a34a", "label": "g(4) = 9 (shifted right 4)", "showLabel": true }
        ],
        "caption": "Translating f(x) right 4 units shifts its y-intercept (0, 9) to (4, 9), confirming g(4) = f(0) = 9."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **9:** **Correct.** Uses $g(x) = f(x - 4) \implies g(4) = f(0) = 9$.
      * **125:** *Evaluated-$f(4)$ (Ignored Shift) Trap.* Plugs $x = 4$ straight into the original function $f(4) = 4(64) - 8(16) - 3(4) + 9 = 256 - 128 - 12 + 9 = 125$ without applying the horizontal translation.
      * **13:** *Vertical-Shift ($+4$) Trap.* Confuses translating **right** $4$ units with translating **up** $4$ units ($g(x) = f(x) + 4 \implies f(0) + 4 = 13$).
      * **2529:** *Opposite-Direction Shift ($f(x + 4)$) Trap.* Writes $g(x) = f(x + 4)$ instead of $f(x - 4)$, computing $f(8) = 4(512) - 8(64) - 3(8) + 9 = 2529$ (or $f(8) = 1521$).
  - id: "sat-t2-m2-q18"
    questionNumber: 18
    questionType: "MC"
    correctAnswer: "D"
    domain: "Problem Solving & Data Analysis"
    skill: "Probability and Conditional Probability"
    difficulty: "Medium"
    containsGraph: false
    containsChart: true
    containsDiagram: false
    keyFormulas:
      - "$P(B) = \\dfrac{\\text{Total with Trait B}}{\\text{Grand Total}}$"
      - "$P(B \\mid A) = \\dfrac{\\text{Both Trait A and Trait B}}{\\text{Total with Trait A}}$"
      - "$P(B \\mid A) = P(B) \\iff \\text{Events } A \\text{ and } B \\text{ are independent}$"
    heuristic: "Use the column total for Trait A Present ($160$) as the denominator for $P(B \\mid A) = \\frac{48}{160} = 0.30$ and the grand total ($400$) as the denominator for $P(B) = \\frac{120}{400} = 0.30$—because both equal $0.30$ (the two traits are independent), their difference is $0$."
    actionStep: "Drill two-way table conditional probability questions ($P(B \\mid A) - P(B)$) by restricting the denominator to the 'given' column/row total ($160$) for $P(B \\mid A)$ and using the grand total ($400$) for unconditional $P(B)$."
    stimulus: |
      | | Trait A Present | Trait A Absent | Total |
      | :--- | :---: | :---: | :---: |
      | **Trait B Present** | $48$ | $72$ | $120$ |
      | **Trait B Absent** | $112$ | $168$ | $280$ |
      | **Total** | $160$ | $240$ | $400$ |
    prompt: |
      The table below shows the distribution of two traits in a population of $400$ plants. Let $P(B)$ be the probability that a plant randomly selected from the population has Trait B and $P(B \mid A)$ be the probability it has Trait B given it has Trait A.

      For the given population, what is the value of $P(B \mid A) - P(B)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Compute the difference $P(B \mid A) - P(B)$ from the two-way frequency table by calculating the **conditional probability** $P(B \mid A)$ (restricted to the Trait A Present column) and subtracting the **unconditional probability** $P(B)$ (across all $400$ plants).

      :::tabs
      == tab: Solving the question with Algebra
      The key difference between $P(B \mid A)$ and $P(B)$ is the **denominator**: $P(B \mid A)$ restricts the sample space to only the $160$ plants with Trait A, whereas $P(B)$ uses the entire population of $400$ plants.

      :::derivation
      == step: Calculate the Conditional Probability P(B | A)
      -- why: Look only at the **Trait A Present** column (total $= 160$). Out of those $160$ plants, $48$ also have Trait B.
      $$
      \begin{aligned}
      P(B \mid A) &= \frac{48}{160} \\[.3cm]
      &= \frac{3}{10} = \mathbf{\color{#2563eb}{0.30}}
      \end{aligned}
      $$

      == step: Calculate the Unconditional Probability P(B)
      -- why: Look at the **Total** column across all $400$ plants. Out of $400$ total plants, $120$ have Trait B.
      $$
      \begin{aligned}
      P(B) &= \frac{120}{400} \\[.3cm]
      &= \frac{3}{10} = \mathbf{\color{#2563eb}{0.30}}
      \end{aligned}
      $$

      == step: Subtract P(B) from P(B | A)
      -- why: Subtract the two probabilities (note that because $P(B \mid A) = P(B) = 0.30$, Trait A and Trait B are statistically independent in this population).
      $$
      \begin{aligned}
      P(B \mid A) - P(B) &= 0.30 - 0.30 \\
      &= \mathbf{\color{#16a34a}{0}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Desmos evaluates `48 / 160 - 120 / 400` in a single line without any risk of fraction-simplification slips.

      *Note: Notice that across every column in the table, Trait B Present makes up exactly $30\%$ of the plants: $\frac{48}{160} = 0.30$, $\frac{72}{240} = 0.30$, and $\frac{120}{400} = 0.30$.*

      1. In line 1, compute `P_B_given_A = 48 / 160` (outputs `0.3`).
      2. In line 2, compute `P_B = 120 / 400` (outputs `0.3`).
      3. In line 3, compute `P_B_given_A - P_B`. Desmos outputs **$0$**.

      :::desmos
      {
        "bounds": { "left": -0.5, "right": 3.5, "bottom": -0.1, "top": 0.5 },
        "expressions": [
          { "id": "cond_p", "latex": "\\frac{48}{160}", "color": "#2563eb" },
          { "id": "uncond_p", "latex": "\\frac{120}{400}", "color": "#16a34a" },
          { "id": "diff_p", "latex": "\\frac{48}{160} - \\frac{120}{400}", "color": "#dc2626" },
          { "id": "bar1", "latex": "(1, 0.30)", "color": "#2563eb", "label": "P(B|A) = 0.30", "showLabel": true },
          { "id": "bar2", "latex": "(2, 0.30)", "color": "#16a34a", "label": "P(B) = 0.30", "showLabel": true }
        ],
        "caption": "Both P(B|A) = 48/160 and P(B) = 120/400 equal 0.30, so their difference P(B|A) - P(B) is 0."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $0.30$:** *Stopped-at-Individual-Probability Trap.* Computes $P(B \mid A) = 0.30$ or $P(B) = 0.30$ properly, but selects $0.30$ instead of subtracting the two values.
      * **(B) $0.18$:** *Joint-Probability-Minus-Marginal Trap.* Uses the joint probability $P(A \text{ and } B) = \dfrac{48}{400} = 0.12$ instead of $P(B \mid A) = \dfrac{48}{160} = 0.30$ and takes $|0.12 - 0.30| = 0.18$.
      * **(C) $0.12$:** *Joint-Probability Trap.* Computes $P(A \text{ and } B) = \dfrac{48}{400} = 0.12$ (dividing $48$ by the grand total $400$ rather than the Trait A column total $160$) and stops there.
      * **(D) $0$:** **Correct.** Computes $P(B \mid A) - P(B) = \dfrac{48}{160} - \dfrac{120}{400} = 0.30 - 0.30 = 0$.
    options:
      - id: "A"
        text: "$0.30$"
      - id: "B"
        text: "$0.18$"
      - id: "C"
        text: "$0.12$"
      - id: "D"
        text: "$0$"
  - id: "sat-t2-m2-q19"
    questionNumber: 19
    questionType: "MC"
    correctAnswer: "A"
    domain: "Advanced Math"
    skill: "Exponential Functions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$g(x) = f(x - 2) = 36(3)^{x - 2}$"
      - "$b^{x - k} = \\dfrac{b^x}{b^k}$"
    heuristic: "Substitute $(x - 2)$ into the exponent to get $g(x) = 36(3)^{x - 2}$, then split off the constant factor $3^{-2} = \\frac{1}{9}$ and multiply it by the leading coefficient $36$ ($36 \\cdot \\frac{1}{9} = 4$) to write $g(x) = 4(3)^x$ in standard $a \\cdot b^x$ form."
    actionStep: "Drill horizontal shifts of exponential functions ($f(x - h) = a \\cdot b^{x - h} = (a \\cdot b^{-h}) b^x$) by evaluating $g(0) = f(-h)$ to read off the new initial value $a_{\\text{new}}$ directly."
    prompt: |
      $$
      f(x) = 36(3)^x
      $$

      The function $f$ is defined by the given equation. If $g(x) = f(x - 2)$, which of the following equations defines the function $g$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Rewrite the horizontally shifted exponential function $g(x) = f(x - 2)$ in standard form $g(x) = a(3)^x$ by substituting $(x - 2)$ into $f(x) = 36(3)^x$ and factoring out the constant power $3^{-2}$.

      :::tabs
      == tab: Solving the question with Algebra
      Because all four options are written in standard exponential form $a(3)^x$ (where $a = g(0)$ is the $y$-intercept), you can either split the exponent using $b^{x - 2} = b^x \cdot b^{-2}$ or simply compute the new $y$-intercept $g(0) = f(-2)$.

      :::derivation
      == step: Substitute (x - 2) into f(x)
      -- why: Replace $x$ with $(x - 2)$ in $f(x) = 36(3)^x$.
      $$
      g(x) = f(x - 2) = 36(3)^{\mathbf{\color{#2563eb}{x - 2}}}
      $$

      == step: Apply the Exponent Quotient Rule
      -- why: Rewrite $3^{x - 2}$ as $\dfrac{3^x}{3^2}$ so the variable exponent $x$ stands alone.
      $$
      \begin{aligned}
      g(x) &= 36 \cdot \frac{3^x}{3^2} \\[.3cm]
      &= \frac{36}{\mathbf{\color{#2563eb}{9}}} (3)^x
      \end{aligned}
      $$

      == step: Simplify the Leading Coefficient
      -- why: Divide $36$ by $9$ to obtain the clean initial value $a = 4$.
      $$
      g(x) = \mathbf{\color{#16a34a}{4(3)^x}}
      $$
      *(Shortcut check: For any exponential $a(3)^x$, the coefficient $a$ equals $g(0)$. Here $g(0) = f(0 - 2) = f(-2) = 36(3)^{-2} = \dfrac{36}{9} = 4$.)*
      :::

      == tab: Applying DESMOS
      In Desmos, define `f(x) = 36(3)^x` and `g(x) = f(x - 2)`, then graph Option A (`4(3)^x`) to verify that the two curves coincide completely.

      *Note: Notice how shifting $f(x) = 36(3)^x$ right by $2$ units moves the point $(0, 36)$ to $(2, 36)$, while the new $y$-intercept drops to $(0, 4)$ because $4(3)^2 = 36$.*

      1. In line 1, enter `f(x) = 36(3)^x`.
      2. In line 2, enter `g(x) = f(x - 2)` and note its $y$-intercept at `(0, 4)`.
      3. In line 3, graph option A: `y = 4(3)^x`, confirming an exact match across the entire $xy$-plane.

      :::desmos
      {
        "bounds": { "left": -2, "right": 4, "bottom": -4, "top": 45 },
        "expressions": [
          { "id": "fx", "latex": "f(x) = 36(3)^x", "color": "#444444", "lineStyle": "DASHED" },
          { "id": "gx", "latex": "g(x) = f(x - 2)", "color": "#2563eb" },
          { "id": "optA", "latex": "y = 4(3)^x", "color": "#16a34a", "lineStyle": "DOTTED" },
          { "id": "p_orig", "latex": "(0, 36)", "color": "#444444", "label": "f(0) = 36", "showLabel": true },
          { "id": "p_shift", "latex": "(2, 36)", "color": "#2563eb", "label": "g(2) = 36", "showLabel": true },
          { "id": "p_yint", "latex": "(0, 4)", "color": "#16a34a", "label": "g(0) = 4", "showLabel": true }
        ],
        "caption": "Shifting f(x) = 36(3)^x right by 2 units gives g(x) = 36(3)^(x - 2) = 4(3)^x, with y-intercept (0, 4)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $g(x) = 4(3)^x$:** **Correct.** Rewrites $36(3)^{x - 2} = \dfrac{36}{3^2}(3)^x = \dfrac{36}{9}(3)^x = 4(3)^x$.
      * **(B) $g(x) = 9(3)^x$:** *Kept-Divisor-Instead-of-Quotient Trap.* Evaluates $3^2 = 9$ properly, but uses $9$ itself as the new leading coefficient instead of dividing $36 \div 9 = 4$.
      * **(C) $g(x) = 12(3)^x$:** *Divided-by-$3$-Instead-of-$3^2$ Trap.* Divides $36$ by $3$ ($36 \div 3 = 12$) rather than $3^2 = 9$, treating $(x - 2)$ as $(x - 1)$.
      * **(D) $g(x) = 18(3)^x$:** *Divided-by-$2$-Instead-of-$3^2$ Trap.* Divides the coefficient $36$ directly by the shift amount $2$ ($36 \div 2 = 18$) instead of dividing by $3^2 = 9$.
    options:
      - id: "A"
        text: "$g(x) = 4(3)^x$"
      - id: "B"
        text: "$g(x) = 9(3)^x$"
      - id: "C"
        text: "$g(x) = 12(3)^x$"
      - id: "D"
        text: "$g(x) = 18(3)^x$"
  - id: "sat-t2-m2-q20"
    questionNumber: 20
    questionType: "MC"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Linear Equations in Two Variables"
    difficulty: "Hard"
    containsGraph: false
    containsChart: true
    containsDiagram: false
    keyFormulas:
      - "$m = \\dfrac{y_2 - y_1}{x_2 - x_1}$"
      - "$Ax + By = C \\quad \\text{(Standard Form)}$"
    heuristic: "Compute the slope in terms of $s$ from the last two rows ($m = \\frac{-2s - (-3s)}{6 - 3} = \\frac{s}{3}$), notice that at $x = 0$ (halfway between $x = -3$ and $x = 3$) the $y$-intercept is halfway between $-5s$ and $-3s$ ($b = -4s$), and clear the fraction in $y = \\frac{s}{3}x - 4s$ to get $sx - 3y = 12s$."
    actionStep: "Drill parametric linear table questions by finding the symbolic slope $m$, locating the $y$-intercept via symmetry or point-slope form, and clearing denominators to match standard form $Ax + By = C$."
    stimulus: |
      | $x$ | $y$ |
      | :---: | :---: |
      | $-3$ | $-5s$ |
      | $3$ | $-3s$ |
      | $6$ | $-2s$ |
    prompt: |
      The table shows three values of $x$ and their corresponding values of $y$, where $s$ is a constant.

      If there is a linear relationship between $x$ and $y$, which of the following equations represents this relationship?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the standard-form linear equation ($sx + By = C$) connecting $x$ and $y$ from the three symbolic coordinate pairs $(-3, -5s)$, $(3, -3s)$, and $(6, -2s)$, where $s$ is an arbitrary constant.

      :::tabs
      == tab: Solving the question with Algebra
      Treat $s$ just like a regular constant: find the slope $m$ between any two table rows, find the $y$-intercept $b$, and multiply through by $3$ to clear fractions and match the form of the answer choices.

      :::derivation
      == step: Calculate the Symbolic Slope m
      -- why: Use the slope formula $m = \dfrac{y_2 - y_1}{x_2 - x_1}$ with the second and third points $(3, -3s)$ and $(6, -2s)$.
      $$
      \begin{aligned}
      m &= \frac{-2s - (-3s)}{6 - 3} \\[.3cm]
      &= \frac{-2s + 3s}{3} = \mathbf{\color{#2563eb}{\frac{s}{3}}}
      \end{aligned}
      $$

      == step: Find the y-Intercept b
      -- why: Notice that $x = 0$ lies exactly halfway between $x = -3$ and $x = 3$, so by linearity the $y$-intercept lies halfway between $-5s$ and $-3s$ ($b = -4s$). Plugging $(3, -3s)$ into $y = mx + b$ confirms this:
      $$
      \begin{aligned}
      -3s &= \left(\frac{s}{3}\right)(3) + b \\
      -3s &= s + b \\
      b &= \mathbf{\color{#2563eb}{-4s}}
      \end{aligned}
      $$

      == step: Convert y = (s/3)x - 4s into Standard Form
      -- why: Multiply every term by $3$ to clear the fraction, then move the $y$-term to the right and $-12s$ to the left so $sx$ has a positive coefficient.
      $$
      \begin{aligned}
      y &= \frac{s}{3}x - 4s \\[.3cm]
      3y &= sx - 12s \\
      \mathbf{\color{#16a34a}{sx - 3y}} &= \mathbf{\color{#16a34a}{12s}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Because the equation holds for **any** constant $s$, assigning $s = 1$ (or $s = 2$ to ensure $12s \neq 12$) turns the table into concrete points and lets Desmos verify the exact line immediately.

      *Note: Choosing $s = 2$ (rather than $s = 1$) is even better because $12s = 24 \neq 12$, which immediately separates $sx - 3y = 12s$ from $sx - 3y = 12$!*

      1. In line 1, set `s = 2`.
      2. In line 2, enter the table points: `(-3, -5s)`, `(3, -3s)`, and `(6, -2s)`.
      3. In line 3, graph option B: `s*x - 3y = 12s`, confirming that the line passes directly through all three points.

      :::desmos
      {
        "bounds": { "left": -6, "right": 9, "bottom": -13, "top": 3 },
        "expressions": [
          { "id": "s_val", "latex": "s = 2", "color": "#444444" },
          { "id": "lineB", "latex": "s \\cdot x - 3y = 12s", "color": "#2563eb" },
          { "id": "p1", "latex": "(-3, -5s)", "color": "#16a34a", "label": "(-3, -5s)", "showLabel": true },
          { "id": "p2", "latex": "(3, -3s)", "color": "#16a34a", "label": "(3, -3s)", "showLabel": true },
          { "id": "p3", "latex": "(6, -2s)", "color": "#16a34a", "label": "(6, -2s)", "showLabel": true }
        ],
        "caption": "Setting s = 2 plots (-3, -10), (3, -6), and (6, -4), all of which lie directly on sx - 3y = 12s."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $sx - 4y = 12$:** *Double-Error (Swapped $3$ and $4$ + Missing $s$ on Right) Trap.* Confuses the $y$-intercept magnitude ($4s$) with the denominator of the slope ($3$), and drops the factor of $s$ from the constant term $12s$.
      * **(B) $sx - 3y = 12s$:** **Correct.** Converts $y = \dfrac{s}{3}x - 4s$ into standard form $sx - 3y = 12s$.
      * **(C) $sx - 4y = 12s$:** *Swapped Slope-Denominator ($3$) and Intercept-Coefficient ($4$) Trap.* Uses $4$ as the coefficient of $y$ instead of $3$, producing a slope of $\dfrac{s}{4}$ rather than $\dfrac{s}{3}$.
      * **(D) $sx - 3y = 12$:** *Dropped-$s$-on-Constant Trap.* Finds the left-hand side $sx - 3y$ properly, but forgets that $3 \times (-4s) = -12s$ still carries the constant $s$.
    options:
      - id: "A"
        text: "$sx - 4y = 12$"
      - id: "B"
        text: "$sx - 3y = 12s$"
      - id: "C"
        text: "$sx - 4y = 12s$"
      - id: "D"
        text: "$sx - 3y = 12$"
  - id: "sat-t2-m2-q21"
    questionNumber: 21
    questionType: "MC"
    correctAnswer: "D"
    domain: "Geometry and Trigonometry"
    skill: "Right Triangles and Trigonometry"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: true
    keyFormulas:
      - "$30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ \\text{ side ratio: } x : x\\sqrt{3} : 2x$"
      - "$r = \\dfrac{s\\sqrt{3}}{6} \\iff s = 2r\\sqrt{3}$"
      - "$P_{\\text{equilateral}} = 3s$"
    heuristic: "Draw the vertical radius ($r = 6$) straight down to the midpoint of base $AC$ and connect the circle's center to vertex $C$: because the center of an equilateral triangle bisects its $60^\\circ$ corner angle, you form a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ right triangle with short leg $6$ opposite $30^\\circ$, making half the base $6\\sqrt{3}$, the full side $12\\sqrt{3}$, and the perimeter $3(12\\sqrt{3}) = 36\\sqrt{3}$."
    actionStep: "Drill inscribed-circle equilateral-triangle problems by dropping a perpendicular radius to the base and connecting the center to a vertex to form a $30^\\circ\\text{-}60^\\circ\\text{-}90^\\circ$ triangle with short leg $r$ and long leg $\\frac{s}{2} = r\\sqrt{3}$."
    stimulus: |
      ![](./assets/dSAT-T2-M2-Q21.svg)
    prompt: |
      A circle with a radius of $6$ inches is inscribed inside equilateral triangle $ABC$. What is the perimeter, in inches, of the triangle?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the perimeter ($P = 3s$) of equilateral triangle $ABC$ in inches when a circle of radius $r = 6\text{ inches}$ is inscribed tangent to all three sides.

      :::tabs
      == tab: Solving the question with Algebra
      In an equilateral triangle, the center of the inscribed circle (the incenter) coincides with the centroid and bisects every $60^\circ$ interior angle. Dropping a perpendicular radius to the base creates a clean $30^\circ\text{-}60^\circ\text{-}90^\circ$ right triangle.

      :::derivation
      == step: Form a 30°-60°-90° Right Triangle at the Base
      -- why: Let $O$ be the center of the circle and $M$ be the point where the circle touches base $AC$. Because $AC$ is tangent to the circle at $M$, radius $OM = 6$ is perpendicular to $AC$ ($\angle OMC = 90^\circ$), and $M$ is the midpoint of $AC$. Connecting $O$ to vertex $C$ bisects the $60^\circ$ corner angle, making $\angle OCM = 30^\circ$.
      In right triangle $\triangle OMC$:
      - Opposite $30^\circ$: $OM = r = \mathbf{\color{#2563eb}{6\text{ inches}}}$ (short leg)
      - Opposite $60^\circ$: $MC = \dfrac{s}{2}$ (long leg)

      == step: Use the 30°-60°-90° Side Ratio to Find Side Length s
      -- why: In a $30^\circ\text{-}60^\circ\text{-}90^\circ$ triangle, the long leg equals the short leg multiplied by $\sqrt{3}$.
      $$
      \begin{aligned}
      \frac{s}{2} &= 6\sqrt{3} \\[.3cm]
      s &= 2(6\sqrt{3}) = \mathbf{\color{#2563eb}{12\sqrt{3}\text{ inches}}}
      \end{aligned}
      $$

      == step: Calculate the Perimeter of Equilateral Triangle ABC
      -- why: Multiply the side length $s = 12\sqrt{3}$ by $3$ congruent sides.
      $$
      \begin{aligned}
      P &= 3s \\
      &= 3(12\sqrt{3}) = \mathbf{\color{#16a34a}{36\sqrt{3}}}
      \end{aligned}
      $$
      *(Alternative centroid shortcut: In an equilateral triangle, the incenter splits the altitude $h$ in a $1:2$ ratio from base to vertex, so $r = \dfrac{1}{3}h \implies h = 3(6) = 18$. Since $h = \dfrac{s\sqrt{3}}{2} = 18$, $s = \dfrac{36}{\sqrt{3}} = 12\sqrt{3}$, and $P = 3(12\sqrt{3}) = 36\sqrt{3}$.)*
      :::

      == tab: Applying DESMOS
      You can use Desmos both to verify the geometry visually—plotting the circle $x^2 + (y - 6)^2 = 36$ inscribed inside the equilateral triangle with base from $(-6\sqrt{3}, 0)$ to $(6\sqrt{3}, 0)$ and apex at $(0, 18)$—and to compute `3 * (2 * 6\sqrt(3))`.

      *Note: Notice how the circle's top sits at $(0, 12)$ while the triangle's top vertex $B$ sits at $(0, 18)$—confirming that the radius $r = 6$ is exactly one-third of the total altitude $h = 18$.*

      1. In line 1, compute the side length: `s = 2 * 6\sqrt{3}` (outputs $\approx 20.7846$).
      2. In line 2, compute the perimeter: `3 * s` (outputs $\approx 62.3538$), and compare against Option D: `36\sqrt{3}` ($\approx 62.3538$).

      :::desmos
      {
        "bounds": { "left": -13, "right": 13, "bottom": -2, "top": 20 },
        "expressions": [
          { "id": "incircle", "latex": "x^2 + (y - 6)^2 = 36", "color": "#2563eb" },
          { "id": "tri", "latex": "\\operatorname{polygon}((-6\\sqrt{3}, 0), (6\\sqrt{3}, 0), (0, 18))", "color": "#16a34a" },
          { "id": "rad_seg", "latex": "\\operatorname{polygon}((0, 6), (0, 0))", "color": "#dc2626" },
          { "id": "center_pt", "latex": "(0, 6)", "color": "#dc2626", "label": "Center (0, 6), r = 6", "showLabel": true }
        ],
        "caption": "A circle of radius 6 inscribed in an equilateral triangle has altitude 18, side length 12*sqrt(3), and perimeter 36*sqrt(3)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $18$:** *Altitude-Instead-of-Perimeter Trap.* Computes the triangle's height $h = 3r = 18$ (or multiplies $3 \times 6 = 18$) and stops there instead of finding the perimeter.
      * **(B) $18\sqrt{3}$:** *Forgot-to-Double-Half-Side Trap.* Finds half the base $\dfrac{s}{2} = 6\sqrt{3}$ properly, but multiplies $6\sqrt{3}$ by $3$ instead of doubling it first to get the full side length $s = 12\sqrt{3}$.
      * **(C) $36$:** *Dropped-$\sqrt{3}$ (or $45^\circ\text{-}45^\circ\text{-}90^\circ$) Trap.* Treats $\triangle OMC$ as an isosceles right triangle where $\dfrac{s}{2} = 6 \implies s = 12 \implies P = 36$, forgetting the $\sqrt{3}$ factor from the $30^\circ\text{-}60^\circ\text{-}90^\circ$ ratio.
      * **(D) $36\sqrt{3}$:** **Correct.** Uses the $30^\circ\text{-}60^\circ\text{-}90^\circ$ triangle to get half-side $6\sqrt{3}$, full side $s = 12\sqrt{3}$, and perimeter $P = 3(12\sqrt{3}) = 36\sqrt{3}$.
    options:
      - id: "A"
        text: "$18$"
      - id: "B"
        text: "$18\\sqrt{3}$"
      - id: "C"
        text: "$36$"
      - id: "D"
        text: "$36\\sqrt{3}$"
  - id: "sat-t2-m2-q22"
    questionNumber: 22
    questionType: "FR"
    correctAnswer: "6.25"
    domain: "Advanced Math"
    skill: "Quadratic Equations"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$Ax^2 + Bx + C = 0 \\text{ has 1 real solution when } A = 0 \\text{ (linear, } B \\neq 0\\text{) OR } (A \\neq 0 \\text{ and } B^2 - 4AC = 0)$"
      - "$(u - v)(u + v) = u^2 - v^2$"
    heuristic: "Always check BOTH ways a quadratic-looking equation $(\\sqrt{p} - 2.5)x^2 + 7x + (\\sqrt{p} + 2.5) = 0$ can have **exactly one real solution**: (1) the $x^2$-coefficient vanishes ($\\sqrt{p} - 2.5 = 0 \\implies p = 6.25$), collapsing it to the linear equation $7x + 5 = 0$ with $1$ solution; and (2) the discriminant equals zero ($7^2 - 4(p - 6.25) = 0 \\implies p = 18.5$). Comparing $6.25$ and $18.5$, the **smallest** value of $p$ is $6.25$ (or $25/4$)."
    actionStep: "Drill parametric 'leading coefficient with variable' quadratic equations ($a(p)x^2 + bx + c(p) = 0$) by always checking two cases for 'exactly one real solution': Case 1 ($a(p) = 0$, linear reduction) and Case 2 ($b^2 - 4a(p)c(p) = 0$, zero discriminant)."
    prompt: |
      $$
      (\sqrt{p} - 2.5)x^2 + 7x + (\sqrt{p} + 2.5) = 0
      $$

      What is the smallest value of $p$ for which the equation has exactly one real solution?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the **smallest** real value of $p$ ($p \ge 0$ so $\sqrt{p}$ is real) for which $(\sqrt{p} - 2.5)x^2 + 7x + (\sqrt{p} + 2.5) = 0$ has **exactly one real solution**, remembering that when a variable appears in the $x^2$-coefficient, the equation can be either **linear** ($A = 0$) or a **tangent quadratic** ($A \neq 0$ and $\Delta = 0$).

      :::tabs
      == tab: Solving the question with Algebra
      Most students jump straight to $b^2 - 4ac = 0$, which finds $p = 18.5$—the *larger* of the two valid values! The word **"smallest"** in the prompt is your signal to check whether the leading coefficient $A = \sqrt{p} - 2.5$ can equal $0$.

      :::derivation
      == step: Case 1 — Check When the x²-Coefficient Vanishes (Linear Equation)
      -- why: If the coefficient of $x^2$ is $0$, the quadratic term disappears and leaves a first-degree linear equation $7x + (\sqrt{p} + 2.5) = 0$, which automatically has **exactly one real solution** ($x = -\dfrac{5}{7}$).
      $$
      \begin{aligned}
      \sqrt{p} - 2.5 &= 0 \\
      \sqrt{p} &= 2.5 \\
      p &= (2.5)^2 = \mathbf{\color{#2563eb}{6.25}} \quad \left(\text{or } \frac{25}{4}\right)
      \end{aligned}
      $$
      *(Check: At $p = 6.25$, the equation becomes $0x^2 + 7x + 5 = 0 \implies x = -\dfrac{5}{7}$, which has exactly one real solution.)*

      == step: Case 2 — Check When the Discriminant Equals Zero (Quadratic Equation)
      -- why: For $A = \sqrt{p} - 2.5 \neq 0$, a quadratic $Ax^2 + Bx + C = 0$ has one real solution when $B^2 - 4AC = 0$. Notice $AC = (\sqrt{p} - 2.5)(\sqrt{p} + 2.5)$ is a difference of squares!
      $$
      \begin{aligned}
      7^2 - 4(\sqrt{p} - 2.5)(\sqrt{p} + 2.5) &= 0 \\
      49 - 4\left((\sqrt{p})^2 - (2.5)^2\right) &= 0 \\
      49 - 4(p - 6.25) &= 0 \\
      49 - 4p + 25 &= 0 \\
      74 &= 4p \implies p = \frac{74}{4} = \mathbf{\color{#2563eb}{18.5}}
      \end{aligned}
      $$

      == step: Select the Smallest Valid Value of p
      -- why: Compare both values of $p$ that yield exactly one real solution ($p = 6.25$ and $p = 18.5$).
      $$
      \min(6.25,\; 18.5) = \mathbf{\color{#16a34a}{6.25}} \quad \left(\text{or } \frac{25}{4}\right)
      $$
      :::

      == tab: Applying DESMOS
      Graphing `y = (\sqrt(p) - 2.5)x^2 + 7x + (\sqrt(p) + 2.5)` with a slider for `p` in Desmos lets you see both behaviors visually: at `p = 6.25`, the parabola flattens completely into the straight line `y = 7x + 5` (crossing the $x$-axis once at `(-5/7, 0)`), while at `p = 18.5`, the parabola's vertex sits tangent to the $x$-axis at `(-1.944, 0)`.

      *Note: For any $p$ strictly between $6.25$ and $18.5$ (for example $p = 9$), the parabola opens upward with its vertex below the $x$-axis, giving **two** real solutions.*

      1. In line 1, enter `y = (\sqrt{p} - 2.5)x^2 + 7x + (\sqrt{p} + 2.5)` and add a slider for `p`.
      2. Test `p = 6.25`: the curve degenerates into the straight line `y = 7x + 5`, intersecting the $x$-axis once at `(-0.714, 0)`.
      3. Test `p = 18.5`: the parabola touches the $x$-axis at a single vertex `(-1.944, 0)`. Since $6.25 < 18.5$, the smallest value is **$6.25$** (or `25/4`).

      :::desmos
      {
        "bounds": { "left": -5, "right": 3, "bottom": -3, "top": 9 },
        "expressions": [
          { "id": "lin_case", "latex": "y = (\\sqrt{6.25} - 2.5)x^2 + 7x + (\\sqrt{6.25} + 2.5)", "color": "#16a34a" },
          { "id": "quad_case", "latex": "y = (\\sqrt{18.5} - 2.5)x^2 + 7x + (\\sqrt{18.5} + 2.5)", "color": "#2563eb" },
          { "id": "r1", "latex": "(-5/7, 0)", "color": "#16a34a", "label": "p = 6.25 (Linear: 1 root)", "showLabel": true },
          { "id": "r2", "latex": "(-7/(2(\\sqrt{18.5}-2.5)), 0)", "color": "#2563eb", "label": "p = 18.5 (Tangent: 1 root)", "showLabel": true }
        ],
        "caption": "Both p = 6.25 (green line y = 7x + 5) and p = 18.5 (blue tangent parabola) cross the x-axis once; 6.25 is the smaller value."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **6.25 (or 25/4):** **Correct.** Recognizes that when $A = \sqrt{p} - 2.5 = 0$ ($p = 6.25$), the quadratic term vanishes and leaves the linear equation $7x + 5 = 0$, which has one real solution and is smaller than the discriminant root $p = 18.5$.
      * **18.5 (or 37/2):** *Discriminant-Only (Missed Degenerate Linear Case) Trap.* Solves $b^2 - 4ac = 0 \implies 49 - 4(p - 6.25) = 0 \implies p = 18.5$, missing that setting the leading coefficient to zero ($p = 6.25$) also yields one real solution and is smaller.
      * **2.5:** *Forgot-to-Square-$\sqrt{p}$ Trap.* Sets $\sqrt{p} - 2.5 = 0 \implies \sqrt{p} = 2.5$, but enters $2.5$ instead of squaring both sides to get $p = (2.5)^2 = 6.25$.
      * **6:** *Sign-Error-in-Discriminant Trap.* Expands $49 - 4(p - 6.25) = 0$ as $49 - 4p - 25 = 0 \implies 4p = 24 \implies p = 6$.