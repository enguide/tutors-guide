---
sectionId: "gre-s1-q2e"
sectionTitle: "Quantitative Reasoning - Section 2 (Easy)"
sectionOrder: 4
timeLimit: 600
questions:
  - id: "gre-s1-q2e-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "A"
    domain: "Arithmetic"
    skill: "Fractions & Percents"
    difficulty: "Easy"
    quantComparison:
      quantityA: "$\\dfrac{3}{5}$ of $80$"
      quantityB: "$45\\%$ of $100$"
    prompt: |
      Compare Quantity A and Quantity B.
    explanation: |
      Quantity A $= \dfrac{3}{5}(80) = 48$; Quantity B $= 0.45(100) = 45$. Quantity A is greater.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-s1-q2e-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Arithmetic"
    skill: "Percents & Discounts"
    difficulty: "Easy"
    prompt: |
      A laptop originally priced at &dollar;$850$ is on sale for $20\%$ off its original price. What is the sale price of the laptop?
    explanation: |
      $0.80 \times \$850 = \$680$.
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

  - id: "gre-s1-q2e-q3"
    questionNumber: 3
    questionType: "FR"
    layout: "single"
    correctAnswer: "25"
    domain: "Algebra"
    skill: "Evaluating Expressions"
    difficulty: "Easy"
    prompt: |
      Enter your answer as an integer or a decimal in the box provided.

      What is the value of $3x^2 - 4x + 5$ when $x = -2$?
    explanation: |
      $3(-2)^2 - 4(-2) + 5 = 12 + 8 + 5 = 25$.

  - id: "gre-s1-q2e-q4"
    questionNumber: 4
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["A", "C"]
    domain: "Arithmetic"
    skill: "Factors & Multiples"
    difficulty: "Medium"
    prompt: |
      Select **all** answer choices that apply.

      If $n$ is a positive integer that is divisible by both $4$ and $6$, which of the following must be a factor of $n$?
    explanation: |
      $\operatorname{lcm}(4,6) = 12$, so $n$ is a multiple of $12$, guaranteeing **$2$ and $12$** as factors (Choices A and C), while $n = 12$ rules out $8$ and $24$.
    options:
      - id: "A"
        text: "$2$"
      - id: "B"
        text: "$8$"
      - id: "C"
        text: "$12$"
      - id: "D"
        text: "$24$"
---