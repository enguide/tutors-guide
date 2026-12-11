---
sectionId: "gre-s1-q2h"
sectionTitle: "Quantitative Reasoning - Section 2 (Hard)"
sectionOrder: 4
timeLimit: 600
questions:
  - id: "gre-s1-q2h-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "C"
    domain: "Algebra"
    skill: "Exponential Growth & Logarithmic Bounds"
    difficulty: "Hard"
    quantComparison:
      quantityA: "$\\dfrac{1}{a} + \\dfrac{1}{b}$"
      quantityB: "$\\dfrac{1}{c}$"
    prompt: |
      $3^a = 5^b = 15^c$, where $a, b, c$ are positive real numbers.
    explanation: |
      Set $3^a = 5^b = 15^c = k > 1$. Then $3 = k^{1/a}$, $5 = k^{1/b}$, and $15 = k^{1/c}$. Since $3 \times 5 = 15$, $k^{1/a + 1/b} = k^{1/c} \implies \dfrac{1}{a} + \dfrac{1}{b} = \dfrac{1}{c}$. Thus the two quantities are equal.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-s1-q2h-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Arithmetic"
    skill: "Factorials & Trailing Zeros"
    difficulty: "Hard"
    prompt: |
      What is the greatest integer $k$ such that $12^k$ divides $30!$?
    explanation: |
      $12^k = (2^2 \cdot 3)^k = 2^{2k} \cdot 3^k$. In $30!$, the exponent of $2$ is $\lfloor 30/2 \rfloor + \lfloor 30/4 \rfloor + \lfloor 30/8 \rfloor + \lfloor 30/16 \rfloor = 15 + 7 + 3 + 1 = 26$, allowing $2k \le 26 \implies k \le 13$. The exponent of $3$ is $\lfloor 30/3 \rfloor + \lfloor 30/9 \rfloor + \lfloor 30/27 \rfloor = 10 + 3 + 1 = 14$, allowing $k \le 14$. Limiting constraint: $\min(13, 14) = 13$.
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

  - id: "gre-s1-q2h-q3"
    questionNumber: 3
    questionType: "FR"
    layout: "single"
    correctAnswer: "144"
    domain: "Geometry"
    skill: "3D Solids & Inscribed Spheres"
    difficulty: "Hard"
    prompt: |
      Enter your answer as an integer or a decimal in the box provided.

      A right circular cylinder has height $12$ and base radius $6$. If a solid sphere of radius $6$ is placed inside the cylinder and the remaining empty space is filled with water, what is the volume of the water, divided by $\pi$?
    explanation: |
      $V_{\text{cyl}} = \pi(6^2)(12) = 432\pi$. $V_{\text{sphere}} = \dfrac{4}{3}\pi(6^3) = 288\pi$. $V_{\text{water}} = 432\pi - 288\pi = 144\pi \implies 144$.

  - id: "gre-s1-q2h-q4"
    questionNumber: 4
    questionType: "MS"
    layout: "split"
    minSelections: 1
    correctAnswer: ["A", "B"]
    domain: "Data Analysis"
    skill: "Data Interpretation (Multi-Select)"
    difficulty: "Hard"
    stimulus: |
      **Alden University External Research Grants Awarded by Division (2025)**

      | Division | Grants Awarded | Gross Funding (\$k) | Indirect Overhead Rate | Median Gross Award (\$k) |
      | :--- | :---: | :---: | :---: | :---: |
      | Engineering | $16$ | $\$4{,}800$ | $25\%$ | $\$260$ |
      | Physical Sciences | $12$ | $\$3{,}000$ | $20\%$ | $\$250$ |
      | Life Sciences | $20$ | $\$6{,}400$ | $30\%$ | $\$290$ |
      | Social Sciences | $15$ | $\$1{,}800$ | $15\%$ | $\$125$ |
      | **Total / All** | **$63$** | **$\$16{,}000$** | — | — |

      *Note: For each grant, **net direct funding** equals gross funding minus the university's indirect overhead deduction.*
    prompt: |
      Select **all** statements that must be true based on the data in the table.
    explanation: |
      Total overhead $= 1200 + 600 + 1920 + 270 = \$3{,}990\text{k} < \$4{,}000\text{k}$ ($25\%$ of $\$16{,}000\text{k}$), so **Choice A** is true. With $12$ ordered grants and median $\$250\text{k}$, the upper $6$ grants ($7\text{th}$–$12\text{th}$) must each be $\ge \$250\text{k}$, so **Choice B** is true. Choice C fails because individual small grants in Life Sciences are not ruled out.
    options:
      - id: "A"
        text: "Across all $63$ grants awarded in 2025, the overall indirect overhead deduction rate was less than $25\\%$."
      - id: "B"
        text: "In the Physical Sciences division, at least $6$ grants had a gross award of &dollar;$250{,}000$ or more."
      - id: "C"
        text: "Every grant awarded in the Life Sciences division had a gross award greater than every grant awarded in the Social Sciences division."
---