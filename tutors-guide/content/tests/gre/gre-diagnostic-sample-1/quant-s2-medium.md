---
sectionId: "gre-s1-q2m"
sectionTitle: "Quantitative Reasoning - Section 2 (Medium)"
sectionOrder: 4
timeLimit: 600
questions:
  - id: "gre-s1-q2m-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Geometry"
    skill: "Triangles & Angle Relationships"
    difficulty: "Medium"
    quantComparison:
      quantityA: "The measure of $\\angle R$"
      quantityB: "$65^\\circ$"
    prompt: |
      In triangle $PQR$, the measure of $\angle P$ is $50^\circ$, and $PQ > PR$.
    explanation: |
      $\angle Q + \angle R = 130^\circ$. Since $PQ > PR$, the opposite angle $\angle R$ exceeds $\angle Q$, forcing $\angle R > \dfrac{130^\circ}{2} = 65^\circ$. Quantity A is greater.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-s1-q2m-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Geometry"
    skill: "Circles & Sectors"
    difficulty: "Medium"
    prompt: |
      A sector of a circle with radius $12$ has a central angle of $60^\circ$. What is the perimeter of the sector?
    explanation: |
      Arc length $= \dfrac{60}{360}(2\pi \cdot 12) = 4\pi$. Adding the two radii gives $4\pi + 12 + 12 = 4\pi + 24$.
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

  - id: "gre-s1-q2m-q3"
    questionNumber: 3
    questionType: "FR"
    layout: "single"
    correctAnswer: "21"
    domain: "Algebra"
    skill: "Systems of Linear Equations"
    difficulty: "Medium"
    prompt: |
      Enter your answer as an integer or a decimal in the box provided.

      If $4x + y = 23$ and $2x + 3y = 19$, what is the value of $3x + 2y$?
    explanation: |
      Add the two equations: $6x + 4y = 42 \implies 3x + 2y = 21$.

  - id: "gre-s1-q2m-q4"
    questionNumber: 4
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["C", "D", "E"]
    domain: "Algebra"
    skill: "Polynomial Inequalities"
    difficulty: "Medium"
    prompt: |
      Select **all** answer choices that apply.

      If $x$ is an integer such that $(x - 3)(x + 2) < 0$, which of the following could be the value of $x$?
    explanation: |
      The product is strictly negative for $-2 < x < 3$, so the integer solutions among the choices are **$-1$, $0$, and $2$** (Choices C, D, and E).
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
---