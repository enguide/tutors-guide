---
sectionId: "sat-t2-m2e"
sectionTitle: "Mathematics - M2S"
sectionOrder: 4
timeLimit: 2100
questions:
  - id: "sat-t2-m2e-q1"
    questionNumber: 1
    questionType: "FR"
    correctAnswer: "-8"
    domain: "Advanced Math"
    skill: "Nonlinear functions"
    difficulty: "Easy"
    containsGraph: true
    containsChart: false
    containsDiagram: false
    keyFormulas:
      - "$f(x) = a|x - h| + k \\implies \\text{vertex } (h, k), \\; \\min/\\max \\text{ value} = k$"
    heuristic: "When asked for the 'minimum value of $f(x)$' or 'value of $y$', report the $y$-coordinate of the lowest point, not the $x$-coordinate where it occurs."
    actionStep: "Practice reading minimum and maximum function values ($y$-coordinates) vs. input locations ($x$-coordinates) from graphs."
    stimulus: |
      ![](./assets/dSAT-T1-M2E-Q1.svg)
    prompt: |
      The graph of the function $f$, where $y = f(x)$, is shown in the $xy$-plane. What is the minimum value of $f(x)$?
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the **minimum value** of the function $f(x)$ from its graph. Whenever an SAT question asks for the *"minimum value of $f(x)$"* (or *"minimum value of $y$"*), it is asking for the lowest **$y$-coordinate** reached by the graph—not the $x$-coordinate where that minimum occurs.

      :::tabs

      == tab: Solving the question with Algebra
      Locate the lowest turning point (vertex) of the V-shaped absolute value graph and extract its output ($y$-coordinate).

      :::derivation
      == step: Identify the Coordinates of the Vertex
      -- why: The graph decreases to a sharp lowest point (vertex) and then increases, so the global minimum occurs right at the vertex.
      Reading the labeled vertex directly from the graph gives:
      $$
      ({\color{#2563eb}{x}}, {\color{#d97706}{y}}) = ({\color{#2563eb}{4}}, {\color{#d97706}{-8}})
      $$

      == step: Extract the Minimum Value of f(x)
      -- why: Because $y = f(x)$, the minimum value of $f(x)$ is the $y$-coordinate of the vertex, $f(4)$.
      $$
      \text{Minimum value of } f(x) = f({\color{#2563eb}{4}}) = {\color{#d97706}{-8}}
      $$
      :::

      **Shortcut Insight:** Distinguish **"what is the minimum value"** from **"for what value of $x$ does the minimum occur"**: *"value of $f(x)$"* always means **$y$** ($-8$), whereas *"value of $x$"* means **$x$** ($4$). You can also verify the vertex equation $f(x) = |x - 4| - 8$ using the $y$-intercept $(0, -4)$ and $x$-intercept $(-4, 0)$: $|0 - 4| - 8 = -4$ and $|-4 - 4| - 8 = 0$.

      == tab: Applying DESMOS
      You can model the graphed absolute value function in Desmos using its vertex form $f(x) = a|x - h| + k$ to confirm the lowest point visually.

      1. Using the vertex $(4, -8)$ and slope $\pm 1$ (confirmed by $(0, -4)$ and $(-4, 0)$), enter `f(x) = |x - 4| - 8` in line 1.
      2. Click the vertex at the bottom of the V-shape to verify the coordinate $(4, -8)$, confirming the minimum output is **`-8`**.

      :::desmos
      {
        "bounds": { "left": -10.5, "right": 14.5, "bottom": -10, "top": 6 },
        "settings": { "squareAxes": true },
        "expressions": [
          { "id": "fn", "latex": "f(x) = \\left|x - 4\\right| - 8", "color": "#2563eb" },
          { "id": "vertex", "latex": "(4, -8)", "color": "#dc2626", "label": "Minimum: (4, -8)", "showLabel": true }
        ],
        "caption": "The vertex of f(x) = |x - 4| - 8 sits at (4, -8), confirming that the minimum value of f(x) is -8."
      }
      :::

      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      Because this is a **Student-Produced Response (SPR)** question, double-check that you avoided these common traps before entering **`-8`**:
      * **Reporting the $x$-Coordinate Instead of the $y$-Coordinate ($4$):** Entering $4$ answers *"for what value of $x$ is $f(x)$ at its minimum?"* rather than *"what is the minimum value of $f(x)$?"*
      * **Dropping the Negative Sign ($8$):** Forgetting to include the minus sign in front of $8$ on the SPR keypad.
      * **Reading an Intercept Instead of the Vertex ($-4$):** Entering the $y$-intercept $(0, -4)$ or $x$-intercept $(-4, 0)$ rather than the lowest point on the graph.