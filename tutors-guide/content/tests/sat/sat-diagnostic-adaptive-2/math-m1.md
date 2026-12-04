---
sectionId: "sat-t2-m1"
sectionTitle: "Mathematics - M1"
sectionOrder: 3
timeLimit: 2100
questions:
  - id: "sat-t2-m1-q1"
    questionNumber: 1
    questionType: "MC"
    correctAnswer: "B"
    domain: "Problem Solving & Data Analysis"
    skill: "Probability"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$P(\\text{not } A) = 1 - P(A) = \\dfrac{\\text{Total} - \\text{Favorable}_A}{\\text{Total}}$"
    heuristic: "Subtract the unwanted outcome count from the total sample first ($50 - 7 = 43$), then divide by the full total ($50$) rather than forming a part-to-part ratio."
    actionStep: "Drill complement probability questions ($1 - P(A)$), circling keywords like 'no,' 'not,' or 'without' before setting up the fraction."
    prompt: |
      In a shipment of apples, a quality control inspector found that $7$ out of every $50$ apples had bruises. If one apple is selected at random from this shipment, what is the probability that it has no bruises?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the complement probability that a randomly selected apple has **no bruises**, given that $7$ out of every $50$ apples are bruised.

      :::tabs
      == tab: Solving the question with Algebra
      Basic complement probability problems are solved in seconds on scratch paper by subtracting the number of bruised apples from the sample size and dividing by the total sample size.

      :::derivation
      == step: Identify the Total Sample and Bruised Count
      -- why: Anchor both counts in a standard reference batch of $50$ apples.
      $$
      \begin{aligned}
      \text{Total apples in sample} &= \mathbf{\color{#2563eb}{50}} \\
      \text{Apples with bruises} &= \mathbf{\color{#dc2626}{7}}
      \end{aligned}
      $$

      == step: Calculate the Number of Apples With No Bruises
      -- why: Every apple either has bruises or has no bruises, so subtract the bruised count from the total sample.
      $$
      \begin{aligned}
      \text{Apples with no bruises} &= 50 - 7 \\
      &= \mathbf{\color{#16a34a}{43}}
      \end{aligned}
      $$

      == step: Form the Probability Ratio
      -- why: Divide the favorable outcomes (unbruised apples) by the total number of possible outcomes ($50$), or equivalently compute $1 - \dfrac{7}{50}$.
      $$
      \begin{aligned}
      P(\text{no bruises}) &= \frac{\text{Apples with no bruises}}{\text{Total apples}} \\[.3cm]
      &= \mathbf{\color{#2563eb}{\frac{43}{50}}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While mental subtraction is faster than typing, Desmos can serve as a quick arithmetic check using the complement rule $P(\text{not } A) = 1 - P(A)$.

      *Note: Desmos includes a built-in `a/b` fraction toggle button on the left side of the expression line if you ever need to convert a decimal probability like `0.86` back into a reduced fraction.*

      1. In line 1, compute the complement probability directly: `1 - 7/50`.
      2. Click the fraction icon next to the output `0.86` to verify that it converts to `43/50`.

      :::desmos
      {
        "bounds": { "left": -1, "right": 5, "bottom": -0.2, "top": 1.2 },
        "expressions": [
          { "id": "p_bruised", "latex": "P_{bruised} = \\frac{7}{50}", "color": "#dc2626" },
          { "id": "p_clean", "latex": "1 - P_{bruised}", "color": "#2563eb" },
          { "id": "ratio_check", "latex": "\\frac{50 - 7}{50}", "color": "#16a34a" }
        ],
        "caption": "Subtracting the bruised probability 7/50 from 1 gives 0.86, which matches 43/50."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $\dfrac{7}{43}$:** *Part-to-Part Odds Trap.* Compares bruised apples ($7$) to unbruised apples ($43$) instead of dividing unbruised apples by the total sample of $50$.
      * **(B) $\dfrac{43}{50}$:** **Correct.** Subtracts the $7$ bruised apples from the $50$-apple total to get $43$ unbruised apples, giving $\dfrac{43}{50}$.
      * **(C) $\dfrac{7}{50}$:** *Wrong Target Trap.* Gives the probability that a randomly selected apple *has* bruises rather than *no* bruises.
      * **(D) $\dfrac{1}{7}$:** *Reciprocal / Unit-Rate Trap.* Takes the reciprocal of the $7$ bruised apples instead of forming a probability out of $50$.
    options:
      - id: "A"
        text: "$\\dfrac{7}{43}$"
      - id: "B"
        text: "$\\dfrac{43}{50}$"
      - id: "C"
        text: "$\\dfrac{7}{50}$"
      - id: "D"
        text: "$\\dfrac{1}{7}$"
  - id: "sat-t2-m1-q2"
    questionNumber: 2
    questionType: "MC"
    correctAnswer: "A"
    domain: "Algebra"
    skill: "Linear Equations in Two Variables"
    difficulty: "Easy"
    containsGraph: false
    containsChart: true
    containsDiagram: false
    keyFormulas:
      - "$m = \\dfrac{\\Delta y}{\\Delta x} = \\dfrac{y_2 - y_1}{x_2 - x_1}$"
      - "$y = mx + b$"
    heuristic: "Always divide $\\Delta y$ by $\\Delta x$ rather than using $\\Delta y$ alone when $x$ increases by more than $1$, and read the $y$-intercept directly from the $x = 0$ row."
    actionStep: "Drill finding linear equations from tables where $x$ increments by $2$ or more, ensuring you compute $\\frac{\\Delta y}{\\Delta x}$ rather than stopping at $\\Delta y$."
    stimulus: |
      | $x$ | $y$ |
      | :---: | :---: |
      | $0$ | $17$ |
      | $2$ | $9$ |
      | $4$ | $1$ |

      The table shows three values of $x$ and their corresponding values of $y$.
    prompt: |
      If there is a linear relationship between $x$ and $y$, which of the following equations represents this relationship?
    explanation: |
      ### Takeoff: What were you asked to find?
      Construct the slope-intercept equation ($y = mx + b$) representing the linear table by reading the $y$-intercept directly from the $x = 0$ row and dividing the change in $y$ by the change in $x$ to find the slope.

      :::tabs
      == tab: Solving the question with Algebra
      A linear table containing $x = 0$ gives the $y$-intercept immediately, leaving only the rate of change $m = \dfrac{\Delta y}{\Delta x}$ to compute. Watch the $x$-column step size carefully—here $x$ jumps by $+2$ per row, not $+1$.

      :::derivation
      == step: Identify the y-Intercept from the Table
      -- why: Whenever $x = 0$ appears in a table, its paired $y$-value is the exact $y$-intercept $b$.
      From the first row $(0, 17)$:
      $$
      b = \mathbf{\color{#2563eb}{17}}
      $$

      == step: Calculate the Slope (m) Using Two Rows
      -- why: Compute $m = \dfrac{y_2 - y_1}{x_2 - x_1}$ using $(0, 17)$ and $(2, 9)$, making sure to divide by $\Delta x = 2$.
      $$
      \begin{aligned}
      m &= \frac{9 - 17}{2 - 0} \\[.3cm]
      &= \frac{-8}{2} = \mathbf{\color{#16a34a}{-4}}
      \end{aligned}
      $$

      == step: Assemble and Verify the Equation
      -- why: Substitute $m = -4$ and $b = 17$ into $y = mx + b$, then check the third row $(4, 1)$ to confirm.
      $$
      \begin{aligned}
      y &= -4x + 17
      \end{aligned}
      $$
      Check $(4, 1)$:
      $$
      y = -4(4) + 17 = -16 + 17 = 1 \quad \text{(Verified)}
      $$
      :::

      == tab: Applying DESMOS
      Desmos can verify the equation visually by plotting the three table points and confirming that the candidate line passes through all three.

      *Note: While manual calculation takes under 15 seconds when $x = 0$ is given, typing a table into Desmos (`+` $\to$ `Table`) and running `y_1 ~ m x_1 + b` is a foolproof backup whenever table values contain messy fractions or decimals.*

      1. Enter the three points `(0, 17)`, `(2, 9)`, and `(4, 1)` (or insert a table).
      2. Graph `y = -4x + 17` and confirm that the line intersects all three plotted points cleanly.

      :::desmos
      {
        "bounds": { "left": -1, "right": 6, "bottom": -3, "top": 21 },
        "expressions": [
          { "id": "line", "latex": "y = -4x + 17", "color": "#2563eb" },
          { "id": "p1", "latex": "(0, 17)", "color": "#16a34a", "label": "(0, 17)", "showLabel": true },
          { "id": "p2", "latex": "(2, 9)", "color": "#16a34a", "label": "(2, 9)", "showLabel": true },
          { "id": "p3", "latex": "(4, 1)", "color": "#16a34a", "label": "(4, 1)", "showLabel": true }
        ],
        "caption": "The line y = -4x + 17 passes directly through all three table points: (0, 17), (2, 9), and (4, 1)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $y = -4x + 17$:** **Correct.** Accurately divides $\Delta y = -8$ by $\Delta x = 2$ to get slope $m = -4$ and reads $b = 17$ from $(0, 17)$.
      * **(B) $y = -8x + 17$:** *Unscaled $\Delta y$ Trap.* Uses the row-to-row drop in $y$ ($\Delta y = 9 - 17 = -8$) directly as the slope without dividing by the step size $\Delta x = 2$.
      * **(C) $y = 4x + 17$:** *Sign Reversal Trap.* Reverses the subtraction order in the numerator ($17 - 9 = +8$ over $2 - 0 = 2$), producing a positive slope $+4$ even though $y$ decreases as $x$ increases.
      * **(D) $y = -8x - 17$:** *Double Error Trap.* Uses the unscaled $\Delta y = -8$ as the slope and flips the sign of the $y$-intercept from $+17$ to $-17$.
    options:
      - id: "A"
        text: "$y = -4x + 17$"
      - id: "B"
        text: "$y = -8x + 17$"
      - id: "C"
        text: "$y = 4x + 17$"
      - id: "D"
        text: "$y = -8x - 17$"
  - id: "sat-t2-m1-q3"
    questionNumber: 3
    questionType: "MC"
    correctAnswer: "B"
    domain: "Advanced Math"
    skill: "Equivalent Expressions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$(ax^2 + bx + c) - (dx^2 + ex + f) = (a - d)x^2 + (b - e)x + (c - f)$"
    heuristic: "Distribute the negative sign to every term inside the second parentheses first—especially double negatives like $-(-3x) = +3x$—before combining like terms."
    actionStep: "Drill polynomial subtraction problems by explicitly rewriting $- (dx^2 + ex + f)$ as $+ (-dx^2 - ex - f)$ before combining coefficients."
    prompt: |
      Which expression is equivalent to $(4x^2 - 5x + 6) - (3x^2 - 3x + 4)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Simplify the difference of two quadratic polynomials by distributing the subtraction sign across every term in the second set of parentheses and combining like terms.

      :::tabs
      == tab: Solving the question with Algebra
      Subtracting polynomials on paper takes under 15 seconds when you explicitly distribute $-1$ across the second polynomial before grouping like powers of $x$.

      :::derivation
      == step: Distribute the Negative Sign
      -- why: Multiply every term inside $(3x^2 - 3x + 4)$ by $-1$, paying careful attention to the double negative $-(-3x) = +3x$.
      $$
      \begin{aligned}
      (4x^2 - 5x + 6) - (3x^2 - 3x + 4) &= 4x^2 - 5x + 6 \mathbf{\color{#dc2626}{- 3x^2 + 3x - 4}}
      \end{aligned}
      $$

      == step: Group Like Terms
      -- why: Align the quadratic ($x^2$), linear ($x$), and constant terms side by side.
      $$
      \begin{aligned}
      &= (4x^2 - 3x^2) + (-5x + 3x) + (6 - 4)
      \end{aligned}
      $$

      == step: Combine Coefficients
      -- why: Add the coefficients within each group to write the simplified trinomial in standard form.
      $$
      \begin{aligned}
      &= \mathbf{\color{#2563eb}{x^2 - 2x + 2}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While manual distribution is faster than typing, Desmos can verify polynomial equivalence instantly by graphing the original expression alongside candidate answers—equivalent polynomials produce identical overlapping parabolas.

      *Note: You can also type a test value like `x = 3` in line 1 and compare the numerical output of the prompt expression against each candidate choice.*

      1. In line 1, graph the prompt expression: `y = (4x^2 - 5x + 6) - (3x^2 - 3x + 4)`.
      2. In line 2, graph option B: `y = x^2 - 2x + 2`.
      3. Observe that both parabolas overlap completely across the entire $xy$-plane, sharing the vertex $(1, 1)$ and $y$-intercept $(0, 2)$.

      :::desmos
      {
        "bounds": { "left": -3, "right": 5, "bottom": -1, "top": 12 },
        "expressions": [
          { "id": "orig", "latex": "y = (4x^2 - 5x + 6) - (3x^2 - 3x + 4)", "color": "#2563eb" },
          { "id": "optB", "latex": "y = x^2 - 2x + 2", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "vtx", "latex": "(1, 1)", "color": "#dc2626", "label": "Vertex: (1, 1)", "showLabel": true }
        ],
        "caption": "The solid curve of the original difference and the dashed curve of x^2 - 2x + 2 overlap identically everywhere."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $x^2 - 8x + 2$:** *Double-Negative Sign Trap.* Subtracts the $x^2$ and constant terms properly, but forgets to flip the sign on $-3x$, computing $-5x - 3x = -8x$ instead of $-5x + 3x = -2x$.
      * **(B) $x^2 - 2x + 2$:** **Correct.** Distributes $-1$ to get $4x^2 - 3x^2 = x^2$, $-5x + 3x = -2x$, and $6 - 4 = 2$.
      * **(C) $7x^2 - 2x + 10$:** *Partial Addition Trap.* Adds the quadratic and constant terms ($4x^2 + 3x^2 = 7x^2$ and $6 + 4 = 10$) while subtracting the middle terms.
      * **(D) $7x^2 - 8x + 10$:** *Addition Instead of Subtraction Trap.* Adds the two polynomials together instead of subtracting the second from the first.
    options:
      - id: "A"
        text: "$x^2 - 8x + 2$"
      - id: "B"
        text: "$x^2 - 2x + 2$"
      - id: "C"
        text: "$7x^2 - 2x + 10$"
      - id: "D"
        text: "$7x^2 - 8x + 10$"
  - id: "sat-t2-m1-q4"
    questionNumber: 4
    questionType: "MC"
    correctAnswer: "C"
    domain: "Advanced Math"
    skill: "Quadratic Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\left(\\dfrac{x + a}{b}\\right)^2 = c \\iff (x + a)^2 = b^2 c$"
      - "$(x + a)^2 = x^2 + 2ax + a^2$"
    heuristic: "Square both the numerator and denominator ($\\left(\\frac{x+2}{3}\\right)^2 = \\frac{(x+2)^2}{9}$), multiply both sides by $9$, and expand $(x + 2)^2$ into a full trinomial $x^2 + 4x + 4$—never drop the middle $4x$ term."
    actionStep: "Drill expanding squared rational binomials $\\left(\\frac{x + a}{b}\\right)^2 = c$ and verifying solution sets with Desmos vertical-line graphing."
    prompt: |
      $$
      \left(\frac{x + 2}{3}\right)^2 = 4
      $$

      Which equation has the same solutions as the given equation?
    explanation: |
      ### Takeoff: What were you asked to find?
      Transform the squared rational equation into an equivalent quadratic equation in expanded form ($x^2 + bx = c$) that shares the exact same real solution set.

      :::tabs
      == tab: Solving the question with Algebra
      Expanding the squared fraction cleanly requires squaring both the numerator and the denominator, clearing the denominator, and expanding $(x + 2)^2$ without dropping the middle term.

      :::derivation
      == step: Square Both Numerator and Denominator
      -- why: Apply the power of a quotient rule $\left(\dfrac{A}{B}\right)^2 = \dfrac{A^2}{B^2}$ so the denominator $3$ becomes $3^2 = 9$.
      $$
      \begin{aligned}
      \left(\frac{x + 2}{3}\right)^2 &= 4 \\[.3cm]
      \frac{(x + 2)^2}{9} &= 4
      \end{aligned}
      $$

      == step: Clear the Denominator
      -- why: Multiply both sides by $9$ to isolate the squared binomial $(x + 2)^2$.
      $$
      \begin{aligned}
      (x + 2)^2 &= 4 \times 9 \\
      (x + 2)^2 &= \mathbf{\color{#2563eb}{36}}
      \end{aligned}
      $$

      == step: Expand the Binomial and Isolate Variable Terms
      -- why: Expand $(x + 2)^2 = x^2 + 4x + 4$ (remembering the middle $2ab = 4x$ term), then subtract $4$ from both sides.
      $$
      \begin{aligned}
      x^2 + 4x + 4 &= 36 \\
      x^2 + 4x &= 36 - 4 \\
      \mathbf{\color{#16a34a}{x^2 + 4x}} &= \mathbf{\color{#16a34a}{32}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      When you enter a single-variable equation directly into Desmos, it automatically plots vertical lines at every real solution $x$. Comparing vertical lines lets you match equivalent solution sets in seconds.

      *Note: You can also verify by taking square roots mentally: $\frac{x + 2}{3} = \pm 2 \implies x + 2 = \pm 6 \implies x = 4$ or $x = -8$, then checking which choice is satisfied by both $x = 4$ and $x = -8$.*

      1. In line 1, enter the given equation: `((x + 2)/3)^2 = 4`. Desmos plots two vertical lines at $x = -8$ and $x = 4$.
      2. In line 2, enter option C: `x^2 + 4x = 32`.
      3. Confirm that the dashed vertical lines of `x^2 + 4x = 32` land directly on top of $x = -8$ and $x = 4$.

      :::desmos
      {
        "bounds": { "left": -12, "right": 8, "bottom": -4, "top": 6 },
        "expressions": [
          { "id": "orig", "latex": "\\left(\\frac{x+2}{3}\\right)^{2} = 4", "color": "#2563eb" },
          { "id": "optC", "latex": "x^{2} + 4x = 32", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "s1", "latex": "(-8, 0)", "color": "#dc2626", "label": "x = -8", "showLabel": true },
          { "id": "s2", "latex": "(4, 0)", "color": "#dc2626", "label": "x = 4", "showLabel": true }
        ],
        "caption": "Both ((x + 2)/3)^2 = 4 and x^2 + 4x = 32 produce the exact same vertical solution lines at x = -8 and x = 4."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $x^2 - 4 = 12$:** *Double-Error Trap.* Fails to square the denominator ($4 \times 3 = 12$ instead of $4 \times 9 = 36$), drops the middle $4x$ term, and subtracts $4$ instead of adding it.
      * **(B) $x^2 + 4 = 36$:** *Freshman's Dream Expansion Trap.* Correctly clears the denominator to get $36$, but expands $(x + 2)^2$ incorrectly as $x^2 + 4$, dropping the middle $4x$ term.
      * **(C) $x^2 + 4x = 32$:** **Correct.** Expands $\dfrac{(x + 2)^2}{9} = 4 \implies x^2 + 4x + 4 = 36 \implies x^2 + 4x = 32$, preserving the solutions $x = 4$ and $x = -8$.
      * **(D) $x^2 + 4x = 40$:** *Sign Error Trap.* Expands $(x + 2)^2 = x^2 + 4x + 4$ properly, but adds $4$ to $36$ instead of subtracting ($36 + 4 = 40$).
    options:
      - id: "A"
        text: "$x^2 - 4 = 12$"
      - id: "B"
        text: "$x^2 + 4 = 36$"
      - id: "C"
        text: "$x^2 + 4x = 32$"
      - id: "D"
        text: "$x^2 + 4x = 40$"
  - id: "sat-t2-m1-q5"
    questionNumber: 5
    questionType: "FR"
    correctAnswer: "3"
    domain: "Advanced Math"
    skill: "Nonlinear Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$f(x) = ax^2 + bx + c \\implies f(k) = ak^2 + bk + c$"
    heuristic: "Replace every instance of $x$ with $3$ in parentheses and evaluate exponents before multiplication and addition."
    actionStep: "Drill direct quadratic function evaluation $f(k)$ by following strict order of operations (exponents, then multiplication, then left-to-right addition/subtraction)."
    prompt: |
      The function $f$ is defined by $f(x) = x^2 - 6x + 12$. What is the value of $f(3)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Evaluate the quadratic function $f(x) = x^2 - 6x + 12$ at the input $x = 3$ by substituting $3$ for $x$ and following order of operations.

      :::tabs
      == tab: Solving the question with Algebra
      Direct function evaluation on paper takes under 10 seconds when you substitute the input in parentheses and simplify powers before multiplying and combining terms.

      :::derivation
      == step: Substitute x = 3 into the Function
      -- why: Replace every occurrence of $x$ in $f(x) = x^2 - 6x + 12$ with $3$.
      $$
      \begin{aligned}
      f(3) &= \mathbf{\color{#2563eb}{(3)^2}} - 6\mathbf{\color{#2563eb}{(3)}} + 12
      \end{aligned}
      $$

      == step: Evaluate Exponents and Products
      -- why: Follow PEMDAS by computing $3^2 = 9$ and $6(3) = 18$ before adding or subtracting.
      $$
      \begin{aligned}
      f(3) &= 9 - 18 + 12
      \end{aligned}
      $$

      == step: Combine Left to Right
      -- why: Simplify $-9 + 12$ (or group positive terms $9 + 12 - 18$) to find the exact output.
      $$
      \begin{aligned}
      f(3) &= -9 + 12 \\
      &= \mathbf{\color{#16a34a}{3}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While mental arithmetic is faster than typing, Desmos can define $f(x)$ directly and evaluate `f(3)` without any chance of sign or arithmetic mistakes.

      *Note: Notice that $x = -\frac{b}{2a} = -\frac{-6}{2(1)} = 3$ is also the vertex of this parabola, so $f(3) = 3$ is the minimum value of the function.*

      1. In line 1, define the function: `f(x) = x^2 - 6x + 12`.
      2. In line 2, enter `f(3)`. Desmos immediately outputs **$3$** (and clicking the vertex on the parabola confirms `(3, 3)`).

      :::desmos
      {
        "bounds": { "left": -2, "right": 8, "bottom": -1, "top": 14 },
        "expressions": [
          { "id": "fx", "latex": "f(x) = x^2 - 6x + 12", "color": "#2563eb" },
          { "id": "pt", "latex": "(3, f(3))", "color": "#16a34a", "label": "f(3) = 3", "showLabel": true },
          { "id": "eval", "latex": "f(3)", "color": "#444444" }
        ],
        "caption": "Defining f(x) = x^2 - 6x + 12 and evaluating f(3) outputs 3, matching the parabola's vertex at (3, 3)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **3:** **Correct.** Accurately computes $(3)^2 - 6(3) + 12 = 9 - 18 + 12 = 3$.
      * **0:** *Exponent-Multiplication Confusion Trap.* Computes $3^2$ as $3 \times 2 = 6$ instead of $9$, yielding $6 - 18 + 12 = 0$.
      * **39:** *Sign Error Trap.* Adds $6(3) = 18$ instead of subtracting it ($9 + 18 + 12 = 39$).
      * **-21:** *Order-of-Operations / Grouping Trap.* Subtracts $(18 + 12) = 30$ from $9$ ($9 - 30 = -21$) instead of working left to right ($9 - 18 + 12 = 3$).
  - id: "sat-t2-m1-q6"
    questionNumber: 6
    questionType: "MC"
    correctAnswer: "C"
    domain: "Geometry and Trigonometry"
    skill: "Right Triangles and Trigonometry"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\triangle ABC \\sim \\triangle DEF \\implies m\\angle A = m\\angle D,\\; m\\angle B = m\\angle E,\\; m\\angle C = m\\angle F$"
      - "$m\\angle D + m\\angle F = 90^\\circ$"
    heuristic: "Match vertex order first ($A \\leftrightarrow D$, $B \\leftrightarrow E$, $C \\leftrightarrow F$) to see that $F$ is the *other* acute angle in the right triangle, then subtract $\\angle D$ from $90^\\circ$ rather than assuming $\\angle F = \\angle A$."
    actionStep: "Drill similar right-triangle angle problems by writing out the vertex correspondence ($A \\to D$, $B \\to E$, $C \\to F$) and subtracting from $90^\\circ$ whenever the target angle is the non-corresponding acute angle."
    prompt: |
      Right triangles $ABC$ and $DEF$ are similar, where $A$ corresponds to $D$ and $B$ and $E$ are right angles. Angle $A$ has a measure of $34^\circ$. What is the measure of angle $F$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the measure of acute angle $F$ in right triangle $DEF$ by pairing corresponding vertices between the two similar triangles and using the fact that the two acute angles in any right triangle sum to $90^\circ$.

      :::tabs
      == tab: Solving the question with Algebra
      Similar triangles have congruent corresponding angles—regardless of side-length scaling. Pairing the vertices in order shows immediately that $\angle F$ does not equal $\angle A$; instead, $\angle F$ is complementary to $\angle D$.

      :::derivation
      == step: Match Corresponding Angles
      -- why: In similar triangles $\triangle ABC \sim \triangle DEF$, angles at corresponding vertices have identical measures.
      $$
      \begin{aligned}
      m\angle D &= m\angle A = \mathbf{\color{#2563eb}{34^\circ}} \\
      m\angle E &= m\angle B = \mathbf{\color{#2563eb}{90^\circ}} \\
      m\angle F &= m\angle C
      \end{aligned}
      $$

      == step: Apply the Triangle Angle Sum in Triangle DEF
      -- why: The three interior angles of $\triangle DEF$ sum to $180^\circ$, which means the two acute angles $\angle D$ and $\angle F$ sum to $90^\circ$.
      $$
      \begin{aligned}
      m\angle D + m\angle E + m\angle F &= 180^\circ \\
      34^\circ + 90^\circ + m\angle F &= 180^\circ \\
      m\angle F &= 90^\circ - 34^\circ
      \end{aligned}
      $$

      == step: Compute the Measure of Angle F
      -- why: Subtract $34^\circ$ from $90^\circ$, watching borrowing carefully ($90 - 34 = 56$, not $66$ or $46$).
      $$
      \begin{aligned}
      m\angle F &= \mathbf{\color{#16a34a}{56^\circ}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While subtracting $90 - 34$ takes only a couple of seconds mentally, Desmos can serve as a quick arithmetic scratchpad to prevent mental subtraction slips (like writing $46^\circ$ instead of $56^\circ$).

      *Note: You can also visualize the right triangle in Desmos using trigonometric slopes ($\tan(34^\circ)$) if you ever want to verify angle geometry visually, though simple subtraction $180 - 90 - 34$ is all that is needed.*

      1. In line 1, enter `180 - 90 - 34` (or `90 - 34`).
      2. Desmos outputs **$56$**, confirming $m\angle F = 56^\circ$.

      :::desmos
      {
        "bounds": { "left": -1, "right": 5, "bottom": -1, "top": 5 },
        "expressions": [
          { "id": "comp", "latex": "90 - 34", "color": "#2563eb" },
          { "id": "full_sum", "latex": "180 - (90 + 34)", "color": "#16a34a" }
        ],
        "caption": "Both 90 - 34 and 180 - (90 + 34) evaluate to 56, confirming that angle F measures 56 degrees."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $34^\circ$:** *Wrong Corresponding Vertex Trap.* Gives the measure of angle $D$ (which corresponds to angle $A$) rather than angle $F$ (which corresponds to angle $C$).
      * **(B) $46^\circ$:** *Mental Subtraction Slip Trap.* Subtracts $90 - 34$ incorrectly as $46$ instead of $56$ (an error of $10^\circ$).
      * **(C) $56^\circ$:** **Correct.** Finds $m\angle D = 34^\circ$ by similarity and subtracts from $90^\circ$ ($90^\circ - 34^\circ = 56^\circ$).
      * **(D) $136^\circ$:** *Supplementary / Subtraction Error Trap.* Attempts to subtract $34^\circ$ from $180^\circ$ (forgetting the $90^\circ$ right angle) and makes an arithmetic error ($180 - 34 = 146$, miscalculated as $136$).
    options:
      - id: "A"
        text: "$34^\\circ$"
      - id: "B"
        text: "$46^\\circ$"
      - id: "C"
        text: "$56^\\circ$"
      - id: "D"
        text: "$136^\\circ$"
  - id: "sat-t2-m1-q7"
    questionNumber: 7
    questionType: "MC"
    correctAnswer: "A"
    domain: "Algebra"
    skill: "Linear Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$g(x) = mx + b \\implies b = g(x_0) - mx_0$"
    heuristic: "Translate $g(2) = -4$ directly into $(x, y) = (2, -4)$, substitute both values into $g(x) = 7x + b$, and subtract $14$ from $-4$ carefully ($-4 - 14 = -18$)."
    actionStep: "Drill finding the $y$-intercept $b$ of a linear function given its slope and one function value $g(a) = k$, watching signed integer subtraction."
    prompt: |
      $$
      g(x) = 7x + b
      $$

      For the linear function $g$, $b$ is a constant. If $g(2) = -4$, what is the value of $b$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the constant $y$-intercept $b$ of the linear function $g(x) = 7x + b$ by substituting the given input-output pair $g(2) = -4$ and solving for $b$.

      :::tabs
      == tab: Solving the question with Algebra
      A function statement like $g(2) = -4$ simply gives a coordinate pair $(x, y) = (2, -4)$ on the line. Substituting $x = 2$ and $g(2) = -4$ isolates $b$ in two quick steps.

      :::derivation
      == step: Translate the Function Condition into an Equation
      -- why: Replace $x$ with $2$ on the right-hand side and set the entire expression equal to the given output $-4$.
      $$
      \begin{aligned}
      g(2) &= 7(2) + b \\
      \mathbf{\color{#2563eb}{-4}} &= 14 + b
      \end{aligned}
      $$

      == step: Isolate the Constant b
      -- why: Subtract $14$ from both sides—pay careful attention to signs when subtracting a positive number from a negative number ($-4 - 14 = -18$, not $-10$).
      $$
      \begin{aligned}
      -4 - 14 &= b \\
      b &= \mathbf{\color{#16a34a}{-18}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While two-step linear isolation is faster on paper, Desmos can solve for $b$ visually using a slider or verify that $g(x) = 7x - 18$ passes cleanly through $(2, -4)$.

      *Note: You can also type `-4 = 7(2) + b` directly into Desmos using $x$ in place of $b$ (`-4 = 7(2) + x`) to read the vertical line at $x = -18$.*

      1. In line 1, graph `y = 7x + b` and accept the slider for `b`.
      2. In line 2, plot the target point `(2, -4)`.
      3. Adjust `b` to `-18` (or graph `y = 7x - 18` directly) to confirm that the line passes right through `(2, -4)`.

      :::desmos
      {
        "bounds": { "left": -2, "right": 6, "bottom": -22, "top": 6 },
        "expressions": [
          { "id": "line", "latex": "y = 7x - 18", "color": "#2563eb" },
          { "id": "pt_given", "latex": "(2, -4)", "color": "#16a34a", "label": "Given: (2, -4)", "showLabel": true },
          { "id": "pt_yint", "latex": "(0, -18)", "color": "#dc2626", "label": "b = -18", "showLabel": true }
        ],
        "caption": "The line y = 7x - 18 passes through the given point (2, -4) and crosses the vertical axis at b = -18."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $-18$:** **Correct.** Substitutes $x = 2$ and $g(2) = -4$ into $g(x) = 7x + b$ to get $-4 = 14 + b \implies b = -18$.
      * **(B) $-10$:** *Signed Subtraction Trap.* Computes $-4 - 14$ incorrectly as $-10$ (mixing up $-4 - 14$ with $4 - 14 = -10$ or $-14 + 4 = -10$).
      * **(C) $14$:** *Intermediate Product Trap.* Stops after multiplying $7 \times 2 = 14$ instead of solving $-4 = 14 + b$ for $b$.
      * **(D) $3$:** *Reversed Variables / Wrong Operation Trap.* Plugs $-4$ into $x$ or miscalculates $(14 - 4) \div 3 \approx 3$, failing to isolate $b$ in $-4 = 14 + b$.
    options:
      - id: "A"
        text: "$-18$"
      - id: "B"
        text: "$-10$"
      - id: "C"
        text: "$14$"
      - id: "D"
        text: "$3$"
  - id: "sat-t2-m1-q8"
    questionNumber: 8
    questionType: "MC"
    correctAnswer: "D"
    domain: "Advanced Math"
    skill: "Radical Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\dfrac{\\sqrt{x + a}}{b} = c \\implies \\sqrt{x + a} = bc \\implies x + a = (bc)^2$"
    heuristic: "Isolate the radical first by multiplying both sides by the denominator ($2 \\times 2 = 4$) *before* squaring both sides ($4^2 = 16$), then subtract $3$ to get $x = 13$."
    actionStep: "Drill radical equations with rational coefficients $\\frac{\\sqrt{x + a}}{b} = c$ by clearing the denominator prior to squaring."
    prompt: |
      The function $f$ is defined by $f(x) = \dfrac{\sqrt{x + 3}}{2}$. For what value of $x$ is $f(x) = 2$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Solve the radical equation $\dfrac{\sqrt{x + 3}}{2} = 2$ for the input $x$ by isolating the square root first, squaring both sides, and subtracting the constant under the radical.

      :::tabs
      == tab: Solving the question with Algebra
      Radical equations are solved fastest and cleanest on paper when you isolate the radical expression completely before squaring both sides.

      :::derivation
      == step: Set Up the Equation and Clear the Denominator
      -- why: Replace $f(x)$ with $2$ and multiply both sides by $2$ to isolate $\sqrt{x + 3}$.
      $$
      \begin{aligned}
      \frac{\sqrt{x + 3}}{2} &= 2 \\[.3cm]
      \sqrt{x + 3} &= 2 \times 2 \\
      \sqrt{x + 3} &= \mathbf{\color{#2563eb}{4}}
      \end{aligned}
      $$

      == step: Square Both Sides to Eliminate the Radical
      -- why: Raise both sides to the second power—making sure to square $4$ ($4^2 = 16$, not $4 \times 2 = 8$).
      $$
      \begin{aligned}
      (\sqrt{x + 3})^2 &= 4^2 \\
      x + 3 &= \mathbf{\color{#2563eb}{16}}
      \end{aligned}
      $$

      == step: Solve for x and Verify
      -- why: Subtract $3$ from both sides and check the root in the original function to ensure it is not extraneous.
      $$
      \begin{aligned}
      x &= 16 - 3 \\
      x &= \mathbf{\color{#16a34a}{13}}
      \end{aligned}
      $$
      Check $x = 13$:
      $$
      f(13) = \frac{\sqrt{13 + 3}}{2} = \frac{\sqrt{16}}{2} = \frac{4}{2} = 2 \quad \text{(Verified)}
      $$
      :::

      == tab: Applying DESMOS
      Graphing the function $y = f(x)$ and the horizontal target line $y = 2$ in Desmos gives the exact intersection point immediately and eliminates squaring mistakes.

      *Note: You can also type `\sqrt(x + 3)/2 = 2` directly into Desmos to see a vertical line at $x = 13$.*

      1. In line 1, graph the function: `y = \sqrt{x + 3} / 2`.
      2. In line 2, graph the target output: `y = 2`.
      3. Click the intersection point to read the exact coordinates: `(13, 2)`.

      :::desmos
      {
        "bounds": { "left": -4, "right": 16, "bottom": -1, "top": 4 },
        "expressions": [
          { "id": "fx", "latex": "y = \\frac{\\sqrt{x + 3}}{2}", "color": "#2563eb" },
          { "id": "target_y", "latex": "y = 2", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "pt_int", "latex": "(13, 2)", "color": "#dc2626", "label": "(13, 2)", "showLabel": true }
        ],
        "caption": "The radical curve y = sqrt(x + 3)/2 intersects the horizontal line y = 2 at x = 13."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $-1$:** *Unmultiplied Denominator Trap.* Forgets to multiply both sides by $2$ before squaring, setting $x + 3 = 2$ and getting $x = -1$.
      * **(B) $1$:** *Partial Isolation / Squaring Trap.* Multiplies $2 \times 2 = 4$ properly, but then forgets to square $4$ (solving $x + 3 = 4 \implies x = 1$) or squares $2$ without multiplying by $2$ ($x + 3 = 4 \implies x = 1$).
      * **(C) $6$:** *Double-Instead-of-Square Trap.* Multiplies $4 \times 2 = 8$ instead of squaring $4^2 = 16$, then subtracts $3$ ($8 - 3 = 5$, or miscalculates $9 - 3 = 6$).
      * **(D) $13$:** **Correct.** Isolates $\sqrt{x + 3} = 4$, squares both sides to get $x + 3 = 16$, and subtracts $3$ to yield $x = 13$.
    options:
      - id: "A"
        text: "$-1$"
      - id: "B"
        text: "$1$"
      - id: "C"
        text: "$6$"
      - id: "D"
        text: "$13$"
  - id: "sat-t2-m1-q9"
    questionNumber: 9
    questionType: "FR"
    correctAnswer: "6"
    domain: "Advanced Math"
    skill: "Equivalent Expressions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$a x^3 + b x^4 = p x^3 (10x + 5) = 10p x^4 + 5p x^3$"
    heuristic: "Expand the factored expression $px^3(10x + 5) = 10px^4 + 5px^3$ and equate matching coefficients ($5p = 30$ and $10p = 60$) to read off $p = 6$ immediately."
    actionStep: "Drill polynomial factoring and coefficient-matching problems where a non-greatest common factor is pulled out, checking both terms inside the parentheses."
    prompt: |
      The expression $30x^3 + 60x^4$ is equivalent to $px^3(10x + 5)$ where $p$ is a constant. What is the value of $p$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the constant factor $p$ by matching the polynomial $30x^3 + 60x^4$ to the partially factored form $px^3(10x + 5)$.

      :::tabs
      == tab: Solving the question with Algebra
      Expanding the factored form and comparing coefficients of like powers of $x$ reveals $p$ in two quick steps—and gives you an automatic built-in check across both terms.

      :::derivation
      == step: Expand the Target Factored Form
      -- why: Distribute $px^3$ across $(10x + 5)$ using exponent rules ($x^3 \cdot x^1 = x^4$).
      $$
      \begin{aligned}
      px^3(10x + 5) &= (px^3)(10x) + (px^3)(5) \\
      &= \mathbf{\color{#2563eb}{10p}}x^4 + \mathbf{\color{#16a34a}{5p}}x^3
      \end{aligned}
      $$

      == step: Match Coefficients of Like Powers
      -- why: For two polynomials to be equivalent for all $x$, the coefficients of $x^3$ must match and the coefficients of $x^4$ must match.
      Align powers of $x$ between $60x^4 + 30x^3$ and $10px^4 + 5px^3$:
      $$
      \begin{aligned}
      \text{For } x^3: \quad 5p &= 30 \implies p = \frac{30}{5} = \mathbf{6} \\[.3cm]
      \text{For } x^4: \quad 10p &= 60 \implies p = \frac{60}{10} = \mathbf{6}
      \end{aligned}
      $$
      Both terms confirm $p = \mathbf{6}$.
      :::

      == tab: Applying DESMOS
      While expanding $px^3(10x + 5)$ takes less than 10 seconds on paper, Desmos can verify $p$ visually with a slider or by plugging in a single test value like $x = 1$.

      *Note: Notice that setting $x = 1$ turns the equivalence into $30(1)^3 + 60(1)^4 = p(1)^3(10(1) + 5)$, or $90 = 15p \implies p = 6$.*

      1. In line 1, graph the original polynomial: `y = 30x^3 + 60x^4`.
      2. In line 2, graph `y = px^3(10x + 5)` and add a slider for `p`.
      3. Set `p = 6` to verify that both curves overlap completely across the entire $xy$-plane.

      :::desmos
      {
        "bounds": { "left": -1.5, "right": 1.5, "bottom": -5, "top": 15 },
        "expressions": [
          { "id": "orig", "latex": "y = 30x^3 + 60x^4", "color": "#2563eb" },
          { "id": "fact", "latex": "y = 6x^3(10x + 5)", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "check_x1", "latex": "\\frac{30 + 60}{10 + 5}", "color": "#444444" }
        ],
        "caption": "With p = 6, the factored curve 6x^3(10x + 5) overlaps 30x^3 + 60x^4 identically everywhere."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **6:** **Correct.** Distributing $6x^3(10x + 5)$ produces $60x^4 + 30x^3$, matching both terms of $30x^3 + 60x^4$.
      * **30:** *Greatest Common Factor (GCF) Habit Trap.* Automatically pulls out the full GCF $30x^3$ ($30x^3(2x + 1)$) without noticing that the parentheses in the prompt already hold $(10x + 5)$—which still contains a factor of $5$.
      * **3:** *Reversed Term-Order Trap.* Assumes the first term inside the parentheses ($10x$) corresponds to the first term written in the prompt ($30x^3$), computing $30 \div 10 = 3$ instead of matching powers of $x$ ($30x^3 \leftrightarrow 5px^3$ and $60x^4 \leftrightarrow 10px^4$).
      * **12:** *Cross-Matched Power Trap.* Divides the $x^4$ coefficient ($60$) by the constant inside the parentheses ($5$), computing $60 \div 5 = 12$ instead of $60 \div 10 = 6$.
  - id: "sat-t2-m1-q10"
    questionNumber: 10
    questionType: "MC"
    correctAnswer: "D"
    domain: "Algebra"
    skill: "Linear Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$h(w) = b + mw$"
      - "$m = \\dfrac{\\Delta h}{\\Delta w}$"
    heuristic: "Rewrite $h(w) = 2 + 5w$ in standard slope-intercept order $h(w) = 5w + 2$ so you don't mistake the first number ($2$, the initial height) for the weekly rate of change ($5$, the coefficient attached to $w$)."
    actionStep: "Drill interpreting linear models written in reversed order ($y = b + mx$) by circling the coefficient multiplied by the time variable for 'each' or 'per' rate questions."
    prompt: |
      The height, $h$, in centimeters, of a plant after $w$ weeks of growth is modeled by the function $h(w) = 2 + 5w$. According to this model, what is the predicted increase in the plant's height, in centimeters, each week?
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify the weekly rate of change (slope $m$) of the linear function $h(w) = 2 + 5w$, which represents the predicted increase in height for each $1$-week increase in $w$.

      :::tabs
      == tab: Solving the question with Algebra
      Linear models on the dSAT are frequently written in reversed order ($y = b + mx$) to test whether you rely on term position instead of identifying which number multiplies the independent variable.

      :::derivation
      == step: Reorder into Standard Slope-Intercept Form
      -- why: Align $h(w) = 2 + 5w$ with $h(w) = mw + b$ so the slope $m$ and initial value $b$ are clearly separated.
      $$
      \begin{aligned}
      h(w) &= 2 + 5w \\
      h(w) &= \mathbf{\color{#2563eb}{5}}w + \mathbf{\color{#16a34a}{2}}
      \end{aligned}
      $$

      == step: Interpret the Slope in Context
      -- why: The coefficient multiplying the time variable $w$ gives the change in output $h$ per unit increase in $w$ ("each week").
      - **Initial value ($b = 2$):** At $w = 0$ weeks, the plant's initial height is $h(0) = 2 + 5(0) = 2\text{ cm}$.
      - **Slope ($m = 5$):** For every $+1$ week increase in $w$, the predicted height increases by $\mathbf{\color{#2563eb}{5\text{ cm}}}$:
      $$
      h(w + 1) - h(w) = [2 + 5(w + 1)] - [2 + 5w] = \mathbf{5}
      $$
      :::

      == tab: Applying DESMOS
      While reading the slope off $h(w) = 5w + 2$ takes under 5 seconds, Desmos can verify the weekly increase directly by evaluating the difference $h(1) - h(0)$ or inspecting consecutive integer points on the line.

      *Note: Notice how easy it is to mistake the first number ($2$) for the slope when a linear function is written as $b + mx$. Checking $h(1) - h(0) = 7 - 2 = 5$ removes any doubt.*

      1. In line 1, define the function: `h(w) = 2 + 5w`.
      2. In line 2, compute the $1$-week change directly: `h(1) - h(0)`. Desmos outputs **$5$**.

      :::desmos
      {
        "bounds": { "left": -1, "right": 5, "bottom": -2, "top": 25 },
        "expressions": [
          { "id": "model", "latex": "y = 2 + 5x", "color": "#2563eb" },
          { "id": "p0", "latex": "(0, 2)", "color": "#16a34a", "label": "Start: (0, 2)", "showLabel": true },
          { "id": "p1", "latex": "(1, 7)", "color": "#dc2626", "label": "Week 1: (1, 7) (+5 cm)", "showLabel": true },
          { "id": "rate", "latex": "7 - 2", "color": "#444444" }
        ],
        "caption": "From w = 0 to w = 1, the predicted height rises from 2 cm to 7 cm, a constant increase of 5 cm per week."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $2$:** *Reversed Term-Order / $y$-Intercept Trap.* Picks the first number written in $h(w) = 2 + 5w$, which is the initial height at $w = 0$ weeks ($2\text{ cm}$) rather than the weekly growth rate.
      * **(B) $2.5$:** *Inverted Ratio Trap.* Divides the slope by the $y$-intercept ($5 \div 2 = 2.5$) instead of reading the coefficient of $w$ directly.
      * **(C) $3$:** *Subtraction Trap.* Subtracts the initial height from the slope ($5 - 2 = 3$) instead of recognizing that the initial height $2$ is added once at $w = 0$.
      * **(D) $5$:** **Correct.** Identifies $5$ as the slope (coefficient of $w$), meaning the plant grows by $5$ centimeters each week.
    options:
      - id: "A"
        text: "$2$"
      - id: "B"
        text: "$2.5$"
      - id: "C"
        text: "$3$"
      - id: "D"
        text: "$5$"
  - id: "sat-t2-m1-q11"
    questionNumber: 11
    questionType: "MC"
    correctAnswer: "B"
    domain: "Advanced Math"
    skill: "Exponential Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$f(x) = c + a \\cdot b^x \\implies y\\text{-intercept} = (0, f(0)) = (0, c + a)$"
      - "$b^0 = 1 \\quad (b \\neq 0)$"
    heuristic: "Always plug $x = 0$ into the entire function ($f(0) = 11 - 2(0.5)^0 = 11 - 2(1) = 9$)—never assume the vertical shift $11$ or the coefficient $-2$ alone is the $y$-intercept."
    actionStep: "Drill finding $y$-intercepts of shifted exponential functions $f(x) = c + a \\cdot b^x$ by evaluating $f(0) = c + a(1)$."
    prompt: |
      The function $f$ is defined by $f(x) = 11 - 2(0.5)^x$. What is the $y$-intercept of the graph of $f(x)$ in the $xy$-plane?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the $y$-intercept $(0, f(0))$ of the shifted exponential function $f(x) = 11 - 2(0.5)^x$ by substituting $x = 0$ and applying the zero exponent rule ($0.5^0 = 1$).

      :::tabs
      == tab: Solving the question with Algebra
      Every $y$-intercept in the $xy$-plane has an $x$-coordinate of $0$. For shifted exponential models of the form $f(x) = c + a \cdot b^x$, plugging in $x = 0$ turns $b^0$ into $1$ (not $0$), leaving $c + a$.

      :::derivation
      == step: Set x = 0 to Find the y-Intercept
      -- why: Any point on the $y$-axis has $x = 0$, so evaluate $f(0)$.
      $$
      \begin{aligned}
      f(0) &= 11 - 2(0.5)^{\mathbf{\color{#2563eb}{0}}}
      \end{aligned}
      $$

      == step: Apply the Zero Exponent Rule
      -- why: Any non-zero base raised to the $0$ power equals $1$ (not $0$), so $(0.5)^0 = 1$.
      $$
      \begin{aligned}
      f(0) &= 11 - 2(\mathbf{\color{#2563eb}{1}}) \\
      &= 11 - 2
      \end{aligned}
      $$

      == step: Simplify and Write as an Ordered Pair
      -- why: Complete the subtraction and pair the $y$-value with $x = 0$.
      $$
      \begin{aligned}
      f(0) &= \mathbf{\color{#16a34a}{9}} \implies \mathbf{(0, 9)}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Graphing $y = 11 - 2(0.5)^x$ in Desmos lets you click the vertical-axis intersection directly to read $(0, 9)$ without any risk of misapplying the zero exponent rule.

      *Note: You can also type `f(x) = 11 - 2(0.5)^x` in line 1 and `f(0)` in line 2 to read `9` immediately.*

      1. In line 1, graph the exponential function: `y = 11 - 2(0.5)^x`.
      2. Click the gray dot where the curve crosses the $y$-axis to confirm the coordinates `(0, 9)`.

      :::desmos
      {
        "bounds": { "left": -4, "right": 6, "bottom": -2, "top": 14 },
        "expressions": [
          { "id": "fx", "latex": "y = 11 - 2(0.5)^x", "color": "#2563eb" },
          { "id": "asymp", "latex": "y = 11", "color": "#444444", "lineStyle": "DASHED" },
          { "id": "y_int", "latex": "(0, 9)", "color": "#16a34a", "label": "y-intercept: (0, 9)", "showLabel": true }
        ],
        "caption": "The curve y = 11 - 2(0.5)^x approaches the horizontal asymptote y = 11 as x increases and crosses the y-axis at (0, 9)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $(0, -2)$:** *Unshifted Exponential Trap.* Assumes the $y$-intercept is simply the coefficient multiplying $(0.5)^x$ ($a = -2$), ignoring the vertical shift $+11$.
      * **(B) $(0, 9)$:** **Correct.** Evaluates $f(0) = 11 - 2(0.5)^0 = 11 - 2(1) = 9$, giving $(0, 9)$.
      * **(C) $(0, 10)$:** *Multiplied-Before-Exponent Trap.* Multiplies $2 \times 0.5 = 1$ before applying the exponent, computing $11 - 1^0 = 11 - 1 = 10$ instead of $11 - 2(1) = 9$.
      * **(D) $(0, 11)$:** *Zero-Power-Equals-Zero / Asymptote Trap.* Treats $(0.5)^0$ as $0$ instead of $1$ ($11 - 2(0) = 11$), or mistakes the horizontal asymptote ($y = 11$) for the $y$-intercept.
    options:
      - id: "A"
        text: "$(0, -2)$"
      - id: "B"
        text: "$(0, 9)$"
      - id: "C"
        text: "$(0, 10)$"
      - id: "D"
        text: "$(0, 11)$"
  - id: "sat-t2-m1-q12"
    questionNumber: 12
    questionType: "MC"
    correctAnswer: "B"
    domain: "Advanced Math"
    skill: "Quadratic Functions"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x_{\\text{vertex}} = -\\dfrac{b}{2a}$"
      - "$y_{\\text{max}} = f\\!\\left(-\\dfrac{b}{2a}\\right)$"
    heuristic: "Use $x = -\\dfrac{b}{2a}$ (or click the vertex in Desmos) to get the $x$-value at the peak ($x = 1$), and make sure you stop at the $x$-coordinate rather than plugging back in to get the maximum $y$-value ($16$)."
    actionStep: "Drill quadratic vertex word problems and equations, distinguishing 'for which value of $x$' ($x_{\\text{vertex}}$) from 'what is the maximum value of $y$' ($y_{\\text{vertex}}$)."
    prompt: |
      $$
      y = -x^2 + 2x + 15
      $$

      The given equation relates the variables $x$ and $y$. For which value of $x$ does the value of $y$ reach its maximum?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the $x$-coordinate of the vertex of the downward-opening parabola $y = -x^2 + 2x + 15$, which gives the input value of $x$ where $y$ reaches its maximum.

      :::tabs
      == tab: Solving the question with Algebra
      Because the leading coefficient $a = -1$ is negative, the parabola opens downward and achieves its maximum value at its vertex $(h, k)$. Using the axis of symmetry formula $x = -\dfrac{b}{2a}$ finds the $x$-coordinate directly in one step.

      :::derivation
      == step: Identify Standard Form Coefficients
      -- why: Match $y = -x^2 + 2x + 15$ to $y = ax^2 + bx + c$, paying close attention to the negative sign on $a$.
      $$
      a = \mathbf{\color{#dc2626}{-1}}, \quad b = \mathbf{\color{#2563eb}{2}}, \quad c = 15
      $$

      == step: Apply the Vertex x-Coordinate Formula
      -- why: Substitute $a = -1$ and $b = 2$ into $x = -\dfrac{b}{2a}$ to locate the axis of symmetry where the peak occurs.
      $$
      \begin{aligned}
      x &= -\frac{b}{2a} \\[.3cm]
      &= -\frac{2}{2(-1)} \\[.3cm]
      &= -\frac{2}{-2} = \mathbf{\color{#16a34a}{1}}
      \end{aligned}
      $$

      == step: Confirm the Prompt Asks for x (Not Maximum y)
      -- why: Re-read the question ("For which value of $x$...") to avoid plugging $x = 1$ back in and mistakenly selecting $y_{\max} = -(1)^2 + 2(1) + 15 = 16$.
      $$
      \text{Vertex} = (\mathbf{\color{#16a34a}{1}}, 16) \implies x = \mathbf{1}
      $$
      :::

      == tab: Applying DESMOS
      Graphing $y = -x^2 + 2x + 15$ in Desmos highlights the vertex automatically as a clickable gray dot at the peak of the curve.

      *Note: Clicking the peak displays both coordinates `(1, 16)`. Always double-check whether the question asks for the $x$-coordinate (`1`) or the maximum $y$-value (`16`).*

      1. In line 1, graph the quadratic equation: `y = -x^2 + 2x + 15`.
      2. Click the peak of the parabola to read the vertex coordinates: `(1, 16)`.
      3. Select the $x$-coordinate: **$1$**.

      :::desmos
      {
        "bounds": { "left": -5, "right": 7, "bottom": -4, "top": 20 },
        "expressions": [
          { "id": "parabola", "latex": "y = -x^2 + 2x + 15", "color": "#2563eb" },
          { "id": "vtx", "latex": "(1, 16)", "color": "#16a34a", "label": "Vertex: (1, 16)", "showLabel": true },
          { "id": "r1", "latex": "(-3, 0)", "color": "#444444", "label": "(-3, 0)", "showLabel": true },
          { "id": "r2", "latex": "(5, 0)", "color": "#444444", "label": "(5, 0)", "showLabel": true }
        ],
        "caption": "The parabola reaches its highest point at the vertex (1, 16), confirming that y reaches its maximum when x = 1."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $-3$:** *Left $x$-Intercept Trap.* Factors $-(x - 5)(x + 3) = 0$ and selects the smaller root ($x = -3$) where $y = 0$ rather than the vertex where $y$ is maximized.
      * **(B) $1$:** **Correct.** Computes $x = -\dfrac{b}{2a} = -\dfrac{2}{2(-1)} = 1$ (which is also the midpoint of the roots $-3$ and $5$: $\dfrac{-3 + 5}{2} = 1$).
      * **(C) $5$:** *Right $x$-Intercept Trap.* Selects the positive root ($x = 5$) where $y = 0$ instead of the vertex $x$-coordinate.
      * **(D) $16$:** *Wrong Coordinate ($y_{\max}$) Trap.* Finds $x = 1$ properly, but plugs it back into the equation to get the *maximum value of $y$* ($16$) instead of the *value of $x$* ($1$) requested by the prompt.
    options:
      - id: "A"
        text: "$-3$"
      - id: "B"
        text: "$1$"
      - id: "C"
        text: "$5$"
      - id: "D"
        text: "$16$"
  - id: "sat-t2-m1-q13"
    questionNumber: 13
    questionType: "MC"
    correctAnswer: "C"
    domain: "Problem Solving & Data Analysis"
    skill: "Scatterplots and Modeling"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Residual} = \\text{Actual } (y) - \\text{Predicted } (\\hat{y})$"
      - "$\\text{Predicted } (\\hat{y}) = \\text{Actual } (y) - \\text{Residual}$"
    heuristic: "Remember $\\text{Residual} = \\text{Actual} - \\text{Predicted}$ (AP in alphabetical order): a negative residual ($-4.5$) means the actual point lies *below* the model curve, so the predicted value must be larger than the actual value ($82.0 - (-4.5) = 86.5$)."
    actionStep: "Drill residual formula questions ($\\text{Residual} = y - \\hat{y}$) by checking whether a negative residual places the actual data point below the curve (making $\\hat{y} > y$)."
    prompt: |
      A researcher used a quadratic model to predict the yield of a crop based on the amount of nitrogen fertilizer applied. The residual for a data point at $x = 20$ kilograms of fertilizer is $-4.5$ units. If the actual yield at this point was $82.0$ units, what was the yield predicted by the quadratic model?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the predicted crop yield ($\hat{y}$) from the quadratic model at $x = 20$ kilograms of fertilizer, given the actual observed yield ($y = 82.0$) and the residual ($-4.5$).

      :::tabs
      == tab: Solving the question with Algebra
      A residual measures the vertical error between an observed data point and a model's prediction using the standard order **Actual minus Predicted** ($\text{Residual} = y - \hat{y}$). Notice that $x = 20$ is simply the location label for this data point—it is not multiplied or added into the residual calculation.

      :::derivation
      == step: Recall the Residual Definition
      -- why: Anchor the exact order of subtraction (Actual first, Predicted second—alphabetical order "A before P").
      $$
      \text{Residual} = \text{Actual} - \text{Predicted}
      $$

      == step: Substitute the Given Values
      -- why: Replace $\text{Residual}$ with $-4.5$ and $\text{Actual}$ with $82.0$, letting $\hat{y}$ represent the predicted yield.
      $$
      \begin{aligned}
      \mathbf{\color{#dc2626}{-4.5}} &= \mathbf{\color{#2563eb}{82.0}} - \hat{y}
      \end{aligned}
      $$

      == step: Solve for the Predicted Yield
      -- why: Add $\hat{y}$ and $4.5$ to both sides, paying close attention to the double negative $82.0 - (-4.5) = 82.0 + 4.5$.
      $$
      \begin{aligned}
      \hat{y} &= 82.0 - (-4.5) \\
      &= 82.0 + 4.5 \\
      &= \mathbf{\color{#16a34a}{86.5}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While solving $-4.5 = 82.0 - \hat{y}$ takes seconds on paper, Desmos can serve as both a sign-safe scratchpad and a visual check showing the actual data point $(20, 82.0)$ sitting $4.5$ units below the model's predicted point $(20, 86.5)$.

      *Note: Because the residual is negative ($-4.5$), the actual data point sits below the model curve—which immediately tells you the model over-predicted the yield, so the predicted yield must be greater than $82.0$.*

      1. In line 1, enter `82.0 - (-4.5)` to evaluate the predicted yield directly: **$86.5$**.
      2. Visually verify that `(20, 82.0)` lies $4.5$ units below `(20, 86.5)`.

      :::desmos
      {
        "bounds": { "left": 12, "right": 28, "bottom": 74, "top": 92 },
        "expressions": [
          { "id": "pred_pt", "latex": "(20, 86.5)", "color": "#16a34a", "label": "Predicted: (20, 86.5)", "showLabel": true },
          { "id": "act_pt", "latex": "(20, 82.0)", "color": "#2563eb", "label": "Actual: (20, 82.0)", "showLabel": true },
          { "id": "res_seg", "latex": "x = 20 \\left\\{82.0 \\le y \\le 86.5\\right\\}", "color": "#dc2626", "lineStyle": "DASHED" },
          { "id": "calc", "latex": "82.0 - (-4.5)", "color": "#444444" }
        ],
        "caption": "A residual of -4.5 means the actual point (20, 82.0) sits 4.5 units below the predicted point (20, 86.5)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $77.5$:** *Reversed Formula / Sign Trap.* Adds the negative residual directly to the actual yield ($82.0 + (-4.5) = 77.5$), or assumes $\text{Residual} = \text{Predicted} - \text{Actual}$ ($-4.5 = \hat{y} - 82.0 \implies \hat{y} = 77.5$).
      * **(B) $80.0$:** *Extraneous Input / Arithmetic Trap.* Incorporates the fertilizer amount $x = 20$ or miscalculates decimal subtraction ($82.0 - 2.0 = 80.0$).
      * **(C) $86.5$:** **Correct.** Uses $\text{Residual} = \text{Actual} - \text{Predicted}$ to solve $-4.5 = 82.0 - \hat{y} \implies \hat{y} = 82.0 + 4.5 = 86.5$.
      * **(D) $91.0$:** *Double-Residual Trap.* Doubles the residual ($4.5 \times 2 = 9.0$) before adding it to $82.0$ ($82.0 + 9.0 = 91.0$).
    options:
      - id: "A"
        text: "$77.5$"
      - id: "B"
        text: "$80.0$"
      - id: "C"
        text: "$86.5$"
      - id: "D"
        text: "$91.0$"
  - id: "sat-t2-m1-q14"
    questionNumber: 14
    questionType: "FR"
    correctAnswer: "4"
    domain: "Advanced Math"
    skill: "Quadratic Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$h^2 - c = d \\implies h^2 = c + d \\implies h = \\pm\\sqrt{c + d}$"
    heuristic: "Isolate $h^2$ by adding $6$ to both sides ($h^2 = 16$), then take the square root and keep only the positive root ($h = 4$) as requested."
    actionStep: "Drill pure quadratic equations ($x^2 - c = d$) by isolating the squared term first and checking whether the prompt asks for the positive root, negative root, or sum/product of roots."
    prompt: |
      $$
      h^2 - 6 = 10
      $$

      What is the positive solution to the given equation?
    explanation: |
      ### Takeoff: What were you asked to find?
      Solve the pure quadratic equation $h^2 - 6 = 10$ by isolating $h^2$, taking the square root of both sides, and selecting the **positive** root.

      :::tabs
      == tab: Solving the question with Algebra
      Because there is no linear $h$ term, this quadratic equation can be solved in two quick steps using inverse operations (addition followed by taking the square root).

      :::derivation
      == step: Isolate the Squared Term
      -- why: Add $6$ to both sides of the equation to isolate $h^2$.
      $$
      \begin{aligned}
      h^2 - 6 &= 10 \\
      h^2 &= 10 + 6 \\
      h^2 &= \mathbf{\color{#2563eb}{16}}
      \end{aligned}
      $$

      == step: Take the Square Root and Select the Positive Root
      -- why: Taking the square root of $16$ produces two solutions ($+4$ and $-4$), and the prompt specifically asks for the positive solution.
      $$
      \begin{aligned}
      h &= \pm\sqrt{16} \\
      h &= \pm 4
      \end{aligned}
      $$
      Since $h > 0$:
      $$
      h = \mathbf{\color{#16a34a}{4}}
      $$
      :::

      == tab: Applying DESMOS
      While mental isolation takes under 5 seconds, Desmos can confirm both real solutions visually by replacing $h$ with $x$ and plotting $x^2 - 6 = 10$.

      *Note: Desmos requires using $x$ (rather than $h$) to plot vertical solution lines automatically without asking for a slider.*

      1. In line 1, enter the equation using $x$: `x^2 - 6 = 10`.
      2. Desmos plots two vertical lines at $x = -4$ and $x = 4$.
      3. Select the positive solution: **$4$**.

      :::desmos
      {
        "bounds": { "left": -7, "right": 7, "bottom": -8, "top": 14 },
        "expressions": [
          { "id": "parabola", "latex": "y = x^2 - 6", "color": "#2563eb" },
          { "id": "target_y", "latex": "y = 10", "color": "#444444", "lineStyle": "DASHED" },
          { "id": "pos_sol", "latex": "(4, 10)", "color": "#16a34a", "label": "Positive: (4, 10)", "showLabel": true },
          { "id": "neg_sol", "latex": "(-4, 10)", "color": "#dc2626", "label": "Negative: (-4, 10)", "showLabel": true }
        ],
        "caption": "The parabola y = x^2 - 6 intersects y = 10 at x = -4 and x = 4, confirming that the positive solution is 4."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **4:** **Correct.** Adds $6$ to both sides to get $h^2 = 16$ and takes the positive square root $\sqrt{16} = 4$.
      * **16:** *Forgotten Square Root Trap.* Isolates $h^2 = 16$ properly, but stops before taking the square root to solve for $h$.
      * **2:** *Sign Error Trap.* Subtracts $6$ from $10$ instead of adding ($h^2 = 10 - 6 = 4 \implies h = 2$).
      * **8:** *Divide-by-2-Instead-of-Square-Root Trap.* Divides $16$ by $2$ instead of taking $\sqrt{16}$ ($16 \div 2 = 8$).
  - id: "sat-t2-m1-q15"
    questionNumber: 15
    questionType: "FR"
    correctAnswer: "3"
    domain: "Algebra"
    skill: "Systems of Equations"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x + 2y = c_1,\\; y = mx + b \\implies x + 2(mx + b) = c_1$"
    heuristic: "Graph both equations in Desmos and click the intersection to read the $y$-coordinate directly ($3$), or substitute $y = 7x + 10$ into $x + 2y = 5$ to get $x = -1$ and plug back in for $y = 3$."
    actionStep: "Drill two-variable linear systems by checking whether the prompt asks for $x$ or $y$ before entering the coordinate from Desmos or substitution."
    prompt: |
      $$
      \begin{aligned}
      x + 2y &= 5 \\
      y &= 7x + 10
      \end{aligned}
      $$

      The solution to the system of equations is $(x, y)$. What is the value of $y$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Solve the system of two linear equations for the **$y$-coordinate** of the intersection point $(x, y)$, making sure not to stop early at $x = -1$.

      :::tabs
      == tab: Solving the question with DESMOS
      When both equations in a linear system have numerical coefficients, graphing them in Desmos gives the exact intersection point $(x, y)$ in seconds without any distribution or sign errors.

      *Note: Clicking the intersection displays both coordinates `(-1, 3)`. Always verify whether the prompt asks for $x$ (`-1`) or $y$ (`3`)—especially on Free-Response items where negative numbers cannot be gridded.*

      1. In line 1, enter: `x + 2y = 5`.
      2. In line 2, enter: `y = 7x + 10`.
      3. Click the intersection point to inspect the coordinates: `(-1, 3)`.
      4. Read the $y$-coordinate: **$3$**.

      :::desmos
      {
        "bounds": { "left": -5, "right": 5, "bottom": -3, "top": 12 },
        "expressions": [
          { "id": "eq1", "latex": "x + 2y = 5", "color": "#2563eb" },
          { "id": "eq2", "latex": "y = 7x + 10", "color": "#16a34a" },
          { "id": "pt_int", "latex": "(-1, 3)", "color": "#dc2626", "label": "Solution: (-1, 3)", "showLabel": true }
        ],
        "caption": "The lines x + 2y = 5 and y = 7x + 10 intersect at (-1, 3), giving y = 3."
      }
      :::

      == tab: Solving the question with Algebra
      Because the second equation already isolates $y$ ($y = 7x + 10$), substitution solves for $x$ cleanly in three steps, followed by plugging back in to find $y$.

      :::derivation
      == step: Substitute y into the First Equation
      -- why: Replace $y$ in $x + 2y = 5$ with $(7x + 10)$, distributing $2$ across both terms inside the parentheses.
      $$
      \begin{aligned}
      x + 2(\mathbf{\color{#2563eb}{7x + 10}}) &= 5 \\
      x + 14x + 20 &= 5
      \end{aligned}
      $$

      == step: Solve for x
      -- why: Combine like terms and subtract $20$ from both sides to isolate $x$.
      $$
      \begin{aligned}
      15x + 20 &= 5 \\
      15x &= -15 \\
      x &= \mathbf{\color{#2563eb}{-1}}
      \end{aligned}
      $$

      == step: Back-Substitute to Find y
      -- why: The prompt asks for $y$, not $x$—substitute $x = -1$ into $y = 7x + 10$.
      $$
      \begin{aligned}
      y &= 7(-1) + 10 \\
      &= -7 + 10 \\
      &= \mathbf{\color{#16a34a}{3}}
      \end{aligned}
      $$
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **3:** **Correct.** Solves $x + 2(7x + 10) = 5 \implies x = -1$, then evaluates $y = 7(-1) + 10 = 3$.
      * **-1:** *Wrong Coordinate Trap.* Stops after solving for $x = -1$ instead of finding $y$ (notice also that Free-Response answers on the dSAT math section are non-negative, which immediately flags $-1$ as the wrong variable).
      * **17:** *Sign Flip Trap.* Finds $x = -1$ properly, but drops the negative sign when substituting back into $y = 7x + 10$, computing $7(1) + 10 = 17$.
      * **5/3 (or 1.66):** *Forgotten Distribution Trap.* Multiplies only the first term by $2$ when substituting ($x + 2(7x) + 10 = 5 \implies 15x = -5 \implies x = -\frac{1}{3}$), instead of distributing $2$ to $+10$ as well.
  - id: "sat-t2-m1-q16"
    questionNumber: 16
    questionType: "FR"
    correctAnswer: "16"
    domain: "Geometry and Trigonometry"
    skill: "Circles"
    difficulty: "Easy"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$A = \\pi r^2$"
      - "$\\text{If } r_P = k \\cdot r_Q, \\text{ then } A_P = k^2 \\cdot A_Q$"
    heuristic: "Square the linear radius scale factor ($k = 4 \\implies m = 4^2 = 16$) because area is two-dimensional ($A = \\pi r^2$), rather than leaving the linear factor unchanged."
    actionStep: "Drill 2D area scaling problems ($A_{\\text{new}} = k^2 A_{\\text{orig}}$) across circles, squares, and similar triangles so you automatically square linear scale factors."
    prompt: |
      Circle $P$ has a radius that is $4$ times the radius of Circle $Q$. The area of Circle $P$ is $m$ times the area of Circle $Q$. What is the value of $m$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the area scale factor $m$ comparing Circle $P$ to Circle $Q$ when Circle $P$'s radius is $4$ times Circle $Q$'s radius.

      :::tabs
      == tab: Solving the question with Algebra
      Because area is proportional to the square of the radius ($A = \pi r^2$), scaling any linear dimension of a circle by $k$ scales its area by $k^2$.

      :::derivation
      == step: Express the Area of Circle Q
      -- why: Let $r$ represent the radius of the smaller reference circle, Circle $Q$.
      $$
      A_Q = \pi r^2
      $$

      == step: Substitute the Scaled Radius for Circle P
      -- why: Circle $P$ has radius $r_P = 4r$; substitute $4r$ inside parentheses so the entire product gets squared.
      $$
      \begin{aligned}
      A_P &= \pi (\mathbf{\color{#2563eb}{4r}})^2 \\
      &= \pi (4^2 \cdot r^2) \\
      &= \mathbf{\color{#16a34a}{16}}\pi r^2
      \end{aligned}
      $$

      == step: Compare Areas to Identify m
      -- why: Replace $\pi r^2$ with $A_Q$ to read off the multiplier $m$ directly.
      $$
      \begin{aligned}
      A_P &= \mathbf{\color{#16a34a}{16}} A_Q \implies m = \mathbf{16}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While squaring the scale factor $4^2 = 16$ takes under 5 seconds mentally, Desmos can serve as an instant sanity check by assigning a concrete test radius such as $r_Q = 1$ (so $r_P = 4$).

      *Note: Picking $r = 1$ makes the areas $\pi(1)^2 = \pi$ and $\pi(4)^2 = 16\pi$, so the $\pi$ factors cancel cleanly in the ratio $\frac{A_P}{A_Q}$.*

      1. In line 1, define `r_Q = 1` and `r_P = 4`.
      2. In line 2, compute the ratio of areas: `(\pi r_P^2) / (\pi r_Q^2)`. Desmos outputs **$16$**.

      :::desmos
      {
        "bounds": { "left": -5, "right": 5, "bottom": -5, "top": 5 },
        "expressions": [
          { "id": "circ_Q", "latex": "x^2 + y^2 = 1^2", "color": "#2563eb" },
          { "id": "circ_P", "latex": "x^2 + y^2 = 4^2", "color": "#16a34a" },
          { "id": "ratio", "latex": "\\frac{\\pi(4)^2}{\\pi(1)^2}", "color": "#444444" }
        ],
        "caption": "Circle P (radius 4) has 16 times the area of Circle Q (radius 1), confirming m = 16."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **16:** **Correct.** Squares the radius scale factor ($4^2 = 16$) because $A_P = \pi(4r)^2 = 16\pi r^2 = 16 A_Q$.
      * **4:** *Linear-vs.-Area Scale Trap.* Uses the radius (or circumference) scale factor $4$ directly without squaring it, forgetting that $r$ is squared inside $A = \pi r^2$.
      * **8:** *Double-Instead-of-Square Trap.* Multiplies the scale factor by $2$ ($4 \times 2 = 8$) instead of squaring it ($4^2 = 16$).
      * **64:** *Volume-Scaling Trap.* Cubes the scale factor ($4^3 = 64$), which applies to 3D volume scaling rather than 2D area scaling.
  - id: "sat-t2-m1-q17"
    questionNumber: 17
    questionType: "MC"
    correctAnswer: "A"
    domain: "Advanced Math"
    skill: "Equivalent Expressions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$f(x) = a \\cdot b^{x - h} \\implies f(h) = a \\cdot b^0 = a$"
      - "$b^{m + n} = b^m \\cdot b^n$"
    heuristic: "Evaluate $f(1)$ from any candidate equation first ($f(1) = 40(0.5)^1 = 20$), set $2p = 20$ to find $p = 10$, and pick the equivalent form where $10$ appears directly as the coefficient."
    actionStep: "Drill exponential structure questions ('shows the value of $p$ as the coefficient or the base') by solving for the numerical value of $p$ first, then checking both algebraic equivalence and visible appearance of $p$."
    prompt: |
      For the exponential function $f$, the value of $f(1) = 2p$, where $p$ is a constant. Which of the following equivalent forms of the function $f$ shows the value of $p$ as the coefficient or the base?
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify which equivalent form of the exponential function $f(x)$ explicitly displays the constant $p$ (where $f(1) = 2p$) as its leading coefficient or base.

      :::tabs
      == tab: Solving the question with Algebra
      Every option represents the exact same exponential curve—only rewritten using exponent laws ($b^{x + k} = b^k \cdot b^x$). Finding the numerical value of $p$ first tells you immediately which coefficient must appear in the correct choice.

      :::derivation
      == step: Find the Value of f(1) from the Function
      -- why: Since all four options are equivalent forms of $f(x)$, evaluate $f(1)$ using the simplest form $f(x) = 40(0.5)^x$.
      $$
      \begin{aligned}
      f(1) &= 40(0.5)^1 \\
      &= \mathbf{\color{#2563eb}{20}}
      \end{aligned}
      $$

      == step: Solve for the Constant p
      -- why: Use the given relation $f(1) = 2p$ to determine the exact numerical value of $p$.
      $$
      \begin{aligned}
      2p &= 20 \\
      p &= \frac{20}{2} = \mathbf{\color{#16a34a}{10}}
      \end{aligned}
      $$

      == step: Verify Equivalence of the Form Showing p = 10
      -- why: Rewrite $f(x) = 40(0.5)^x$ by factoring $40 = 10 \cdot 4 = 10 \cdot (0.5)^{-2}$ so that $10$ appears explicitly as the leading coefficient.
      $$
      \begin{aligned}
      f(x) &= 40(0.5)^x \\
      &= 10 \cdot 4 \cdot (0.5)^x \\
      &= 10 \cdot (0.5)^{-2} \cdot (0.5)^x \\
      &= \mathbf{\color{#16a34a}{10}}(0.5)^{x - 2}
      \end{aligned}
      $$
      Because $p = 10$ appears directly as the coefficient in $f(x) = 10(0.5)^{x - 2}$, Option **(A)** is correct.
      :::

      == tab: Applying DESMOS
      Desmos confirms both conditions in seconds: all four curves overlap identically, and evaluating `f(1) / 2` gives `10`, matching the coefficient in Option A.

      *Note: Notice that in $f(x) = 10(0.5)^{x - 2}$, the coefficient $10$ equals $f(2)$—which is half of $f(1) = 20$ because the base is $0.5$.*

      1. In line 1, graph `f(x) = 40(0.5)^x` and compute `p = f(1) / 2` in line 2 to get `p = 10`.
      2. Graph `g(x) = 10(0.5)^(x - 2)` in line 3 and confirm that both exponential curves overlap completely.

      :::desmos
      {
        "bounds": { "left": -2, "right": 5, "bottom": -5, "top": 50 },
        "expressions": [
          { "id": "fx", "latex": "f(x) = 40(0.5)^x", "color": "#2563eb" },
          { "id": "optA", "latex": "y = 10(0.5)^{x - 2}", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "pt1", "latex": "(1, 20)", "color": "#dc2626", "label": "f(1) = 20 = 2p", "showLabel": true },
          { "id": "pt2", "latex": "(2, 10)", "color": "#16a34a", "label": "f(2) = 10 = p", "showLabel": true }
        ],
        "caption": "Both curves overlap everywhere; f(1) = 20 implies p = 10, which appears as the coefficient in f(x) = 10(0.5)^(x - 2)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $f(x) = 10(0.5)^{x - 2}$:** **Correct.** Equivalent to $40(0.5)^x$ since $10(0.5)^{-2} = 10 \cdot 4 = 40$, and displays $p = 10$ directly as the leading coefficient.
      * **(B) $f(x) = 20(0.5)^{x - 1}$:** *Wrong Constant ($2p$ Instead of $p$) Trap.* Equivalent to $f(x)$, but displays $f(1) = 20$ (which equals $2p$) as the coefficient rather than $p = 10$.
      * **(C) $f(x) = 40(0.5)^x$:** *Initial Value ($f(0)$) Trap.* Equivalent to $f(x)$, but displays the $y$-intercept $f(0) = 40$ (which equals $4p$) rather than $p = 10$.
      * **(D) $f(x) = 80(0.5)^{x + 1}$:** *Multiplied-Instead-of-Divided Trap.* Equivalent to $f(x)$, but displays $f(-1) = 80$ (which equals $8p$) rather than $p = 10$.
    options:
      - id: "A"
        text: "$f(x) = 10(0.5)^{x - 2}$"
      - id: "B"
        text: "$f(x) = 20(0.5)^{x - 1}$"
      - id: "C"
        text: "$f(x) = 40(0.5)^x$"
      - id: "D"
        text: "$f(x) = 80(0.5)^{x + 1}$"
  - id: "sat-t2-m1-q18"
    questionNumber: 18
    questionType: "FR"
    correctAnswer: "21"
    domain: "Problem Solving & Data Analysis"
    skill: "Center, Spread, and Shape of Distributions"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\text{Median (even } n = 6\\text{)} = \\dfrac{x_{(3)} + x_{(4)}}{2}$"
      - "$\\text{Mean} = \\dfrac{\\sum x_i}{n}$"
    heuristic: "Use the mode ($15$) first to lock in at least one duplicate $15$, then sort the $6$ numbers so the two middle terms ($3\\text{rd}$ and $4\\text{th}$) average to the median $19$ ($x_{(3)} + x_{(4)} = 38$), and finally divide the total sum by $6$."
    actionStep: "Drill multi-constraint statistics problems combining mode, median, and mean on small unsorted datasets with two unknown entries."
    prompt: |
      The list of numbers $21, Y, 15, 32, X, 26$ has a median of $19$. If the mode of the list of numbers is $15$, what is the mean of the list?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the arithmetic mean of the $6$-number dataset $21, Y, 15, 32, X, 26$ by first using the **mode** ($15$) and **median** ($19$) constraints to solve for the unknown values $X$ and $Y$.

      :::tabs
      == tab: Solving the question with Algebra
      Because all four known numbers ($15, 21, 26, 32$) are distinct, the mode constraint forces at least one unknown to equal $15$, and the median constraint for an even-sized list ($n = 6$) fixes the sum of the $3\text{rd}$ and $4\text{th}$ sorted values.

      :::derivation
      == step: Use the Mode to Pin Down One Unknown
      -- why: The mode is the most frequent value. Since $15, 21, 26, 32$ each appear only once so far, at least one of $X$ or $Y$ must be $15$. Without loss of generality, let $Y = 15$.
      $$
      \text{Known and fixed values: } \mathbf{\color{#2563eb}{15, 15}}, 21, 26, 32, \text{ and } X
      $$

      == step: Use the Median to Solve for the Remaining Unknown
      -- why: In a sorted list of $6$ numbers, the median is the average of the $3\text{rd}$ and $4\text{th}$ values. For the median to be $19$, those two middle numbers must sum to $2 \times 19 = 38$.
      Notice that $15$ and $15$ occupy positions $1$ and $2$, while $21, 26, 32$ are all greater than $19$. Thus $X$ must sit in position $3$ (between $15$ and $21$), making $21$ the $4\text{th}$ value:
      $$
      \text{Sorted order: } 15,\; 15,\; \mathbf{\color{#16a34a}{X}},\; \mathbf{\color{#16a34a}{21}},\; 26,\; 32
      $$
      Set the average of the $3\text{rd}$ and $4\text{th}$ values equal to $19$:
      $$
      \begin{aligned}
      \frac{X + 21}{2} &= 19 \\[.3cm]
      X + 21 &= 38 \\
      X &= 38 - 21 = \mathbf{\color{#16a34a}{17}}
      \end{aligned}
      $$
      *(Check: With $X = 17$ and $Y = 15$, the sorted list is $15, 15, 17, 21, 26, 32$—the unique mode is $15$ and the median is $\dfrac{17 + 21}{2} = 19$.)*

      == step: Calculate the Mean of the Complete List
      -- why: Sum all $6$ numbers and divide by $n = 6$.
      $$
      \begin{aligned}
      \text{Sum} &= 15 + 15 + 17 + 21 + 26 + 32 = \mathbf{\color{#2563eb}{126}} \\[.3cm]
      \text{Mean} &= \frac{126}{6} = \mathbf{\color{#16a34a}{21}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Desmos includes built-in `median()` and `mean()` functions, making it fast to verify both constraints and compute the exact average without arithmetic slips.

      *Note: You can define `L = [15, 15, 17, 21, 26, 32]` directly in Desmos and evaluate `median(L)` and `mean(L)` in separate lines.*

      1. In line 1, solve for the $3\text{rd}$ sorted value: `X = 2(19) - 21`, which outputs `17`.
      2. In line 2, define the dataset: `L = [21, 15, 15, 32, 17, 26]`.
      3. In lines 3 and 4, enter `median(L)` (outputs `19`) and `mean(L)` (outputs **$21$**).

      :::desmos
      {
        "bounds": { "left": 10, "right": 36, "bottom": -1, "top": 4 },
        "expressions": [
          { "id": "list_L", "latex": "L = [15, 15, 17, 21, 26, 32]", "color": "#2563eb" },
          { "id": "med_check", "latex": "\\operatorname{median}(L)", "color": "#444444" },
          { "id": "mean_val", "latex": "\\operatorname{mean}(L)", "color": "#16a34a" },
          { "id": "pt_mean", "latex": "(21, 0)", "color": "#16a34a", "label": "Mean = 21", "showLabel": true }
        ],
        "caption": "With Y = 15 and X = 17, Desmos confirms median(L) = 19 and evaluates mean(L) = 21."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **21:** **Correct.** Establishes $Y = 15$ from the mode and $X = 17$ from $\dfrac{X + 21}{2} = 19$, then computes $\dfrac{15 + 15 + 17 + 21 + 26 + 32}{6} = \dfrac{126}{6} = 21$.
      * **17:** *Wrong Target ($X$ Instead of Mean) Trap.* Solves for the missing number $X = 17$ properly, but stops there instead of finding the mean of the entire list.
      * **19:** *Median-as-Mean Trap.* Enters the given median ($19$) instead of calculating the arithmetic mean of the $6$ numbers.
      * **23.5 (or 47/2):** *4-Number Mean Trap.* Averages only the four originally given numbers ($\dfrac{21 + 15 + 32 + 26}{4} = \dfrac{94}{4} = 23.5$), ignoring $X$ and $Y$.
  - id: "sat-t2-m1-q19"
    questionNumber: 19
    questionType: "MC"
    correctAnswer: "B"
    domain: "Algebra"
    skill: "Systems of Equations"
    difficulty: "Medium"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\dfrac{A_1}{A_2} = \\dfrac{B_1}{B_2} = \\dfrac{C_1}{C_2} \\iff \\text{infinitely many solutions}$"
    heuristic: "Align both equations in standard $Ax + By = C$ order first ($7x - 9y = b$), find the single multiplier from the matching $y$-coefficients ($\\frac{-15}{-9} = \\frac{5}{3}$), and scale both $7$ and $b$ by $\\frac{5}{3}$ before adding $a + b$."
    actionStep: "Drill infinitely-many-solutions systems with two unknown constants ($a$ and $b$) by aligning variables on the left and constants on the right before equating ratios."
    prompt: |
      In the system of equations below, $a$ and $b$ are constants.

      $$
      \begin{aligned}
      ax - 15y &= \frac{140}{9} \\
      b &= 7x - 9y
      \end{aligned}
      $$

      If the system has infinitely many solutions, what is the value of $a + b$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the sum $a + b$ for a two-variable linear system with **infinitely many solutions**, meaning the two equations represent the exact same line and one equation is a constant multiple of the other.

      :::tabs
      == tab: Solving the question with Algebra
      Notice that the second equation is written with the constant $b$ on the left ($b = 7x - 9y$). Aligning both equations into standard form ($Ax + By = C$) first prevents cross-matching coefficients.

      :::derivation
      == step: Align Both Equations in Standard Form
      -- why: Rewrite the second equation as $7x - 9y = b$ so the $x$-terms, $y$-terms, and constants line up vertically.
      $$
      \begin{aligned}
      ax - 15y &= \frac{140}{9} \\
      7x - 9y &= b
      \end{aligned}
      $$

      == step: Find the Scale Factor Using the Known y-Coefficients
      -- why: For infinitely many solutions, all three coefficient ratios must be equal: $\dfrac{a}{7} = \dfrac{-15}{-9} = \dfrac{140/9}{b}$.
      Simplify the $y$-coefficient ratio to find the multiplier from the bottom equation to the top equation:
      $$
      \text{Multiplier } k = \frac{-15}{-9} = \mathbf{\color{#2563eb}{\frac{5}{3}}}
      $$

      == step: Solve for Constants a and b
      -- why: Multiply the $x$-coefficient ($7$) by $\dfrac{5}{3}$ to get $a$, and divide the top constant ($\dfrac{140}{9}$) by $\dfrac{5}{3}$ (or multiply by $\dfrac{3}{5}$) to get $b$.
      $$
      \begin{aligned}
      a &= 7 \times \frac{5}{3} = \mathbf{\color{#2563eb}{\frac{35}{3}}} \\[.4cm]
      \frac{5}{3}b &= \frac{140}{9} \implies b = \frac{140}{9} \times \frac{3}{5} = \frac{28}{3} = \mathbf{\color{#16a34a}{\frac{28}{3}}}
      \end{aligned}
      $$

      == step: Compute the Target Sum (a + b)
      -- why: Add the two fractions over their common denominator $3$ and simplify.
      $$
      \begin{aligned}
      a + b &= \frac{35}{3} + \frac{28}{3} \\[.3cm]
      &= \frac{63}{3} = \mathbf{\color{#16a34a}{21}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      While setting up the ratio $\frac{-15}{-9} = \frac{5}{3}$ takes under 25 seconds on paper, Desmos can handle the fractional arithmetic cleanly and visually confirm that both lines coincide completely.

      *Note: Using Desmos as a fraction calculator (`(35/3) + (28/3)`) guarantees you won't drop a factor of $3$ or $5$ when simplifying $\frac{140}{9} \div \frac{5}{3}$.*

      1. In line 1, compute the multiplier: `k = (-15)/(-9)`.
      2. In line 2, define `a = 7k` and in line 3 define `b = (140/9) / k`.
      3. In line 4, enter `a + b` to read **$21$** directly, and confirm on the graph that both lines overlap identically.

      :::desmos
      {
        "bounds": { "left": -4, "right": 6, "bottom": -4, "top": 4 },
        "expressions": [
          { "id": "eq1", "latex": "\\frac{35}{3}x - 15y = \\frac{140}{9}", "color": "#2563eb" },
          { "id": "eq2", "latex": "\\frac{28}{3} = 7x - 9y", "color": "#16a34a", "lineStyle": "DASHED" },
          { "id": "sum_ab", "latex": "\\frac{35}{3} + \\frac{28}{3}", "color": "#444444" }
        ],
        "caption": "With a = 35/3 and b = 28/3, both equations graph the exact same line (infinitely many solutions), and a + b = 21."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $15$:** *Inverted-Scale-on-$b$ Trap.* Multiplies $\dfrac{140}{9}$ by $\dfrac{5}{3}$ instead of dividing ($\dfrac{140}{9} \times \dfrac{5}{3} = \dfrac{700}{27}$) or makes a cancellation error while simplifying $a + b$.
      * **(B) $21$:** **Correct.** Finds $a = \dfrac{35}{3}$ and $b = \dfrac{28}{3}$ using the common ratio $\dfrac{-15}{-9} = \dfrac{5}{3}$, then sums $\dfrac{35}{3} + \dfrac{28}{3} = \dfrac{63}{3} = 21$.
      * **(C) $35$:** *Numerator-Only ($3a$) Trap.* Computes $a = \dfrac{35}{3}$ and selects the numerator $35$ instead of completing $a + b$.
      * **(D) $43$:** *Unscaled-Constant Trap.* Finds $a = \dfrac{35}{3}$ properly, but forgets to divide $\dfrac{140}{9}$ by $\dfrac{5}{3}$ for $b$, or combines numerators without clearing denominators.
    options:
      - id: "A"
        text: "$15$"
      - id: "B"
        text: "$21$"
      - id: "C"
        text: "$35$"
      - id: "D"
        text: "$43$"
  - id: "sat-t2-m1-q20"
    questionNumber: 20
    questionType: "MC"
    correctAnswer: "C"
    domain: "Advanced Math"
    skill: "Quadratic Functions"
    difficulty: "Medium"
    containsGraph: true
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x_{\\text{vertex}} = -\\dfrac{b}{2a} \\implies \\dfrac{b}{a} = -2x_{\\text{vertex}}$"
      - "$r_1 + r_2 = -\\dfrac{b}{a} \\implies \\dfrac{b}{a} = -(r_1 + r_2)$"
    heuristic: "Use the vertex $x$-coordinate formula $x_{\\text{vertex}} = -\\dfrac{b}{2a}$ (or Vieta's root-sum formula $r_1 + r_2 = -\\dfrac{b}{a}$) directly from the graph—read $x_{\\text{vertex}} = 1$ and multiply by $-2$ to get $\\dfrac{b}{a} = -2$ in one step."
    actionStep: "Drill extracting coefficient ratios $\\frac{b}{a}$ and $\\frac{c}{a}$ directly from parabola graphs using $x_{\\text{vertex}} = -\\frac{b}{2a}$ and Vieta's formulas ($r_1 + r_2 = -\\frac{b}{a}$, $r_1 r_2 = \\frac{c}{a}$)."
    stimulus: |
      ![](./assets/dSAT-T2-M1-Q20.svg)
    prompt: |
      The graph of $y = ax^2 + bx + c$ where $a, b,$ and $c$ are constants is shown. What is the value of $\dfrac{b}{a}$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the ratio $\dfrac{b}{a}$ of the linear coefficient to the leading coefficient for the graphed parabola $y = ax^2 + bx + c$ using key features visible on the grid: the vertex $(1, -4)$ and the $x$-intercepts $(-1, 0)$ and $(3, 0)$.

      :::tabs
      == tab: Solving the question with Algebra
      You don't even need to solve for $a$ and $b$ individually—both the vertex formula ($x_{\text{vertex}} = -\dfrac{b}{2a}$) and Vieta's sum-of-roots formula ($r_1 + r_2 = -\dfrac{b}{a}$) isolate the ratio $\dfrac{b}{a}$ in a single line.

      :::derivation
      == step: Read the Vertex and x-Intercepts from the Grid
      -- why: Locate the minimum point (vertex) and the horizontal-axis crossings on the coordinate plane (each grid line represents $1$ unit).
      - **Vertex:** $(1, -4)$, so $x_{\text{vertex}} = \mathbf{\color{#2563eb}{1}}$
      - **$x$-intercepts (roots):** $r_1 = \mathbf{\color{#2563eb}{-1}}$ and $r_2 = \mathbf{\color{#2563eb}{3}}$
      - **$y$-intercept:** $(0, -3)$

      == step: Method 1 — Use the Vertex Formula
      -- why: Relate $x_{\text{vertex}} = 1$ directly to the ratio $\dfrac{b}{a}$ via $x_{\text{vertex}} = -\dfrac{b}{2a}$.
      $$
      \begin{aligned}
      -\frac{b}{2a} &= 1 \\[.3cm]
      \frac{b}{a} &= -2(1) = \mathbf{\color{#16a34a}{-2}}
      \end{aligned}
      $$

      == step: Method 2 — Verify with Vieta's Root-Sum Formula or Full Equation
      -- why: Check that the sum of the roots ($r_1 + r_2 = -1 + 3 = 2$) equals $-\dfrac{b}{a}$, and expand vertex form to verify all three constants.
      $$
      \begin{aligned}
      r_1 + r_2 &= -\frac{b}{a} \implies -1 + 3 = 2 = -\frac{b}{a} \implies \frac{b}{a} = \mathbf{\color{#16a34a}{-2}}
      \end{aligned}
      $$
      *(Full equation check: $y = a(x - 1)^2 - 4$ passing through $(0, -3)$ gives $-3 = a(1) - 4 \implies a = 1$, so $y = (x - 1)^2 - 4 = x^2 - 2x - 3$, giving $a = 1$, $b = -2$, and $\dfrac{b}{a} = \dfrac{-2}{1} = -2$.)*
      :::

      == tab: Applying DESMOS
      Desmos can verify the exact standard-form equation of the graphed parabola from its vertex $(1, -4)$ and $y$-intercept $(0, -3)$, confirming $a = 1$ and $b = -2$.

      *Note: Notice how fast the vertex formula $x_{\text{vertex}} = -\frac{b}{2a}$ works here—even if $a$ were a messy fraction like $\frac{3}{7}$, $\frac{b}{a}$ would still equal $-2 x_{\text{vertex}} = -2$.*

      1. In line 1, graph `y = x^2 - 2x - 3` and confirm that its vertex `(1, -4)`, $y$-intercept `(0, -3)`, and $x$-intercepts `(-1, 0)` and `(3, 0)` match the prompt's grid.
      2. In line 2, compute the ratio `b / a = -2 / 1 = -2`.

      :::desmos
      {
        "bounds": { "left": -5, "right": 7, "bottom": -6, "top": 10 },
        "expressions": [
          { "id": "parabola", "latex": "y = x^2 - 2x - 3", "color": "#2563eb" },
          { "id": "vtx", "latex": "(1, -4)", "color": "#16a34a", "label": "Vertex: (1, -4)", "showLabel": true },
          { "id": "r1", "latex": "(-1, 0)", "color": "#444444", "label": "(-1, 0)", "showLabel": true },
          { "id": "r2", "latex": "(3, 0)", "color": "#444444", "label": "(3, 0)", "showLabel": true },
          { "id": "yint", "latex": "(0, -3)", "color": "#dc2626", "label": "(0, -3)", "showLabel": true }
        ],
        "caption": "The parabola y = x^2 - 2x - 3 matches every grid point on the graph, giving a = 1, b = -2, and b/a = -2."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $-4$:** *Vertex $y$-Coordinate Trap.* Reads the minimum $y$-value of the parabola ($y_{\text{vertex}} = -4$) instead of computing $\dfrac{b}{a}$.
      * **(B) $-3$:** *$y$-Intercept ($c$) Trap.* Selects the $y$-intercept $c = -3$ (which equals $\dfrac{c}{a} = r_1 r_2$) rather than $\dfrac{b}{a}$.
      * **(C) $-2$:** **Correct.** Uses $x_{\text{vertex}} = -\dfrac{b}{2a} = 1$ (or $-(r_1 + r_2) = -(-1 + 3)$) to find $\dfrac{b}{a} = -2$.
      * **(D) $3$:** *Positive Root Trap.* Selects the positive $x$-intercept ($x = 3$) instead of the coefficient ratio $\dfrac{b}{a}$.
    options:
      - id: "A"
        text: "$-4$"
      - id: "B"
        text: "$-3$"
      - id: "C"
        text: "$-2$"
      - id: "D"
        text: "$3$"
  - id: "sat-t2-m1-q21"
    questionNumber: 21
    questionType: "MC"
    correctAnswer: "D"
    domain: "Geometry and Trigonometry"
    skill: "Right Triangles and Trigonometry"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$\\tan(C) = \\dfrac{\\text{Opposite}}{\\text{Adjacent}} = \\dfrac{h}{k}, \\quad \\tan(F) = \\dfrac{2k}{2h} = \\dfrac{k}{h}$"
      - "$\\triangle ABC \\sim \\triangle DFE \\implies m\\angle F = m\\angle B = 90^\\circ - m\\angle C$"
    heuristic: "Notice that $h$ and $k$ swap axes between $\\triangle ABC$ and $\\triangle DEF$ ($B=(h,0), C=(0,k)$ vs. $E=(2k,0), F=(0,2h)$)—so doubling side lengths leaves angles unchanged, while swapping legs makes $\\angle F$ correspond to $\\angle B = 90^\\circ - s^\\circ$, not $\\angle C$."
    actionStep: "Drill coordinate right-triangle similarity problems by computing leg lengths along the $x$- and $y$-axes and matching the shorter leg to the smaller opposite angle rather than matching vertex order blindly."
    prompt: |
      Triangle $ABC$ has vertices $A, B,$ and $C$ at $(0, 0), (h, 0),$ and $(0, k)$ respectively, where $h$ and $k$ are positive integers. Triangle $DEF$ has vertices $D, E,$ and $F$ at $(0, 0), (2k, 0),$ and $(0, 2h),$ respectively. If angle $C$ measures $s^\circ$, what is the degree measure of angle $F$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the degree measure of angle $F$ in coordinate right triangle $DEF$ in terms of $s$ (the degree measure of angle $C$ in right triangle $ABC$), recognizing that scaling all sides by $2$ preserves angle measures while swapping $h$ and $k$ swaps the two acute angles.

      :::tabs
      == tab: Solving the question with Algebra
      Both triangles have right angles at the origin $(0, 0)$ with legs lying directly on the positive $x$- and $y$-axes. Comparing the leg lengths reveals that $\triangle DEF$ is a scaled and reflected copy of $\triangle ABC$ where vertex $F$ corresponds to vertex $B$, not vertex $C$.

      :::derivation
      == step: Find the Leg Lengths of Both Right Triangles
      -- why: Since $h > 0$ and $k > 0$, each leg length is simply the non-zero coordinate along that axis.
      In right triangle $ABC$ (right angle at $A(0, 0)$):
      $$
      AB = \mathbf{\color{#2563eb}{h}} \text{ (along } x\text{-axis)}, \quad AC = \mathbf{\color{#16a34a}{k}} \text{ (along } y\text{-axis)}
      $$

      In right triangle $DEF$ (right angle at $D(0, 0)$):
      $$
      DE = \mathbf{\color{#16a34a}{2k}} \text{ (along } x\text{-axis)}, \quad DF = \mathbf{\color{#2563eb}{2h}} \text{ (along } y\text{-axis)}
      $$

      == step: Establish Similarity and Match Corresponding Vertices
      -- why: Compare the ratios of the legs adjacent to the right angles $A$ and $D$.
      $$
      \frac{DF}{AB} = \frac{2h}{h} = 2 \quad \text{and} \quad \frac{DE}{AC} = \frac{2k}{k} = 2
      $$
      Because two pairs of legs are proportional with the same scale factor ($2$) and the included angles at the origin are both $90^\circ$, $\triangle ABC \sim \triangle DFE$ by SAS similarity:
      - Angle $F$ (opposite leg $DE = 2k$) corresponds to **Angle $B$** (opposite leg $AC = k$).
      - Angle $E$ (opposite leg $DF = 2h$) corresponds to **Angle $C$** (opposite leg $AB = h$).

      == step: Express Angle F in Terms of s
      -- why: In right triangle $ABC$, the two acute angles $\angle B$ and $\angle C$ are complementary ($m\angle B + m\angle C = 90^\circ$).
      $$
      \begin{aligned}
      m\angle F = m\angle B &= 90^\circ - m\angle C \\
      &= \mathbf{\color{#16a34a}{90 - s}}
      \end{aligned}
      $$
      :::

      == tab: Applying DESMOS
      Assigning concrete integers such as $h = 3$ and $k = 4$ (a classic $3\text{-}4\text{-}5$ right triangle) lets you plot both triangles in Desmos and verify the angle measures numerically with inverse tangent.

      *Note: Notice how doubling the side lengths from $(3, 4)$ to $(8, 6)$ scales the triangle by $2$ without changing its angles—and swapping $h$ and $k$ swaps the acute angles between $36.87^\circ$ and $53.13^\circ$, which add to $90^\circ$.*

      1. Set Desmos to **Degrees** (wrench icon $\to$ `Degrees`), and let `h = 3` and `k = 4`.
      2. Compute angle $C$: `s = arctan(3 / 4)` $\approx 36.87^\circ$.
      3. Compute angle $F$: `arctan((2*4) / (2*3)) = arctan(4 / 3)` $\approx 53.13^\circ$, which equals `90 - s` ($90 - 36.87 = 53.13^\circ$).

      :::desmos
      {
        "bounds": { "left": -1, "right": 10, "bottom": -1, "top": 8 },
        "expressions": [
          { "id": "tri1", "latex": "\\operatorname{polygon}((0,0),(3,0),(0,4))", "color": "#2563eb" },
          { "id": "tri2", "latex": "\\operatorname{polygon}((0,0),(8,0),(0,6))", "color": "#16a34a" },
          { "id": "ptC", "latex": "(0, 4)", "color": "#2563eb", "label": "C(0, k): s°", "showLabel": true },
          { "id": "ptF", "latex": "(0, 6)", "color": "#16a34a", "label": "F(0, 2h): (90 - s)°", "showLabel": true }
        ],
        "caption": "With h = 3 and k = 4, triangle ABC has legs 3 and 4 while triangle DEF has legs 8 and 6, making angle F complementary to angle C (90 - s)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) $s/2$:** *Inverse Scale-Factor Trap.* Divides the angle measure by $2$ because the side lengths are multiplied by $2$, forgetting that scaling a triangle does not scale its interior angles.
      * **(B) $s$:** *Un-Swapped Coordinates Trap.* Assumes angle $F$ corresponds to angle $C$ based on alphabetical order ($ABC \to DEF$) without noticing that $h$ and $k$ swapped positions between $(h, 0), (0, k)$ and $(2k, 0), (0, 2h)$.
      * **(C) $2s$:** *Angle-Doubling Trap.* Multiplies the angle measure by $2$ to match the $2\times$ side-length multiplier, forgetting that similar triangles have congruent (not doubled) angles.
      * **(D) $90 - s$:** **Correct.** Recognizes that scaling by $2$ preserves angles while swapping $h$ and $k$ makes $\angle F$ correspond to $\angle B$, giving $m\angle F = 90 - s$.
    options:
      - id: "A"
        text: "$s/2$"
      - id: "B"
        text: "$s$"
      - id: "C"
        text: "$2s$"
      - id: "D"
        text: "$90 - s$"
  - id: "sat-t2-m1-q22"
    questionNumber: 22
    questionType: "FR"
    correctAnswer: "4"
    domain: "Advanced Math"
    skill: "Nonlinear Systems"
    difficulty: "Hard"
    containsGraph: false
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$x^2 + (x + c)^2 = r \\implies 2x^2 + 2cx + (c^2 - r) = 0$"
      - "$\\Delta = b^2 - 4ac = 0 \\iff \\text{tangent line (exactly one intersection)}$"
    heuristic: "Substitute $y = x + c$ into $x^2 + y^2 = r$ and set the discriminant $b^2 - 4ac = 0$ to get $r = \\dfrac{c^2}{2}$; then test positive integers $c = 1, 2, 3, 4$ and reject $c = 2$ because $r = 2$ is not distinct from $c$, leaving $c = 4$."
    actionStep: "Drill nonlinear circle-line tangency problems using $\\Delta = 0$, and always re-read every integer and distinctness constraint at the end before locking in your answer."
    prompt: |
      In the $xy$-plane, the graph of the equation $x^2 + y^2 = r$ intersects the line $y = x + c$ at exactly one point. If $r$ and $c$ are distinct, positive integers, what is the smallest possible value of $c$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the smallest positive integer value of $c$ such that the line $y = x + c$ is **tangent** to (intersects at exactly one point) the circle $x^2 + y^2 = r$, subject to the strict constraint that $r$ and $c$ must be **distinct** positive integers ($r \neq c$).

      :::tabs
      == tab: Solving the question with Algebra
      A line intersects a circle at **exactly one point** when substituting the linear equation into the circle equation produces a quadratic with a discriminant equal to zero ($\Delta = b^2 - 4ac = 0$).

      :::derivation
      == step: Substitute the Line into the Circle Equation
      -- why: Replace $y$ with $(x + c)$ in $x^2 + y^2 = r$ and expand into standard quadratic form $Ax^2 + Bx + C = 0$.
      $$
      \begin{aligned}
      x^2 + (\mathbf{\color{#2563eb}{x + c}})^2 &= r \\
      x^2 + (x^2 + 2cx + c^2) &= r \\
      \mathbf{\color{#2563eb}{2}}x^2 + \mathbf{\color{#2563eb}{2c}}x + (\mathbf{\color{#2563eb}{c^2 - r}}) &= 0
      \end{aligned}
      $$

      == step: Set the Discriminant Equal to Zero for One Intersection
      -- why: For a quadratic $Ax^2 + Bx + C = 0$ to have exactly one real solution, its discriminant $B^2 - 4AC$ must equal $0$.
      Identify $A = 2$, $B = 2c$, and $C = c^2 - r$:
      $$
      \begin{aligned}
      B^2 - 4AC &= 0 \\
      (2c)^2 - 4(2)(c^2 - r) &= 0 \\
      4c^2 - 8c^2 + 8r &= 0 \\
      -4c^2 + 8r &= 0 \\
      8r &= 4c^2 \implies r = \mathbf{\color{#16a34a}{\frac{c^2}{2}}}
      \end{aligned}
      $$

      == step: Test Positive Integers for c and Enforce Distinctness (r ≠ c)
      -- why: Both $r$ and $c$ must be positive integers, and they must be **distinct** ($r \neq c$). Test $c = 1, 2, 3, 4$ in $r = \dfrac{c^2}{2}$:
      - **$c = 1$:** $r = \dfrac{1^2}{2} = 0.5$ $\longrightarrow$ Not an integer (Invalid).
      - **$c = 2$:** $r = \dfrac{2^2}{2} = 2$ $\longrightarrow$ Integer, **but $r = c = 2$**, violating *"distinct"* (Invalid).
      - **$c = 3$:** $r = \dfrac{3^2}{2} = 4.5$ $\longrightarrow$ Not an integer (Invalid).
      - **$c = 4$:** $r = \dfrac{4^2}{2} = 8$ $\longrightarrow$ Both $c = 4$ and $r = 8$ are positive integers and $8 \neq 4$ (**Valid**).

      Therefore, the smallest possible value of $c$ is $\mathbf{\color{#16a34a}{4}}$.
      :::

      == tab: Applying DESMOS
      Sliders in Desmos let you visually slide the line $y = x + c$ into tangency with the circle $x^2 + y^2 = r$ and confirm why $c = 2$ fails the distinctness condition while $c = 4$ succeeds.

      *Note: Notice that in $x^2 + y^2 = r$, $r$ is the square of the radius ($\text{radius} = \sqrt{r}$), not the radius itself! When $c = 4$ and $r = 8$, the circle has radius $\sqrt{8} = 2\sqrt{2}$, and the line $y = x + 4$ touches it at the single point $(-2, 2)$.*

      1. In line 1, graph `x^2 + y^2 = r` and in line 2 graph `y = x + c`, adding sliders for `r` and `c`.
      2. Test `c = 2`: tangency occurs at `r = 2`, which violates $r \neq c$.
      3. Set `c = 4` and `r = 8`: the line $y = x + 4$ touches $x^2 + y^2 = 8$ at the single point `(-2, 2)`.

      :::desmos
      {
        "bounds": { "left": -6, "right": 6, "bottom": -5, "top": 6 },
        "expressions": [
          { "id": "circ", "latex": "x^2 + y^2 = 8", "color": "#2563eb" },
          { "id": "line", "latex": "y = x + 4", "color": "#16a34a" },
          { "id": "tan_pt", "latex": "(-2, 2)", "color": "#dc2626", "label": "Tangent Point: (-2, 2)", "showLabel": true }
        ],
        "caption": "For c = 4 and r = 8 (distinct positive integers), y = x + 4 is tangent to x^2 + y^2 = 8 at (-2, 2)."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **4:** **Correct.** From $\Delta = 0 \implies r = \dfrac{c^2}{2}$, the smallest even positive integer $c$ with $r \neq c$ is $c = 4$ (which gives $r = 8$).
      * **2:** *Missed "Distinct" Constraint Trap.* Finds $r = \dfrac{c^2}{2}$ and picks the smallest even integer $c = 2$, overlooking that $c = 2$ forces $r = 2$, violating the requirement that $r$ and $c$ be **distinct** integers.
      * **8:** *Solved for $r$ Instead of $c$ Trap.* Finds the valid pair $(c, r) = (4, 8)$ properly, but enters the value of $r = 8$ instead of $c = 4$.
      * **1:** *Treated $r$ as Radius ($r^2$ Formula) Trap.* Assumes the circle equation is $x^2 + y^2 = r^2$ instead of $x^2 + y^2 = r$, misapplying integer constraints to $c = 1$.