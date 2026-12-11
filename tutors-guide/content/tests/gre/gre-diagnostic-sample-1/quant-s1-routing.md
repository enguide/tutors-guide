---
sectionId: "gre-s1-q1"
sectionTitle: "Quantitative Reasoning - Section 1 (Routing)"
sectionOrder: 3
timeLimit: 600
questions:
  - id: "gre-s1-q1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "quant-comparison"
    correctAnswer: "D"
    domain: "Arithmetic"
    skill: "Number Properties & Prime Factorization"
    difficulty: "Easy"
    quantComparison:
      quantityA: "$n$"
      quantityB: "$6$"
    prompt: |
      $n$ is a positive integer greater than $1$, and $n^2$ is divisible by $36$.
    explanation: |
      Since $36 = 2^2 \cdot 3^2$ divides $n^2$, the prime factorization of $n$ must include at least one factor of $2$ and one factor of $3$, meaning $n$ is a positive multiple of $6$ ($n \in \{6, 12, 18, \dots\}$). If $n = 6$, Quantity A equals Quantity B; if $n = 12$, Quantity A is greater. Therefore, the relationship cannot be determined.
    options:
      - id: "A"
        text: "Quantity A is greater."
      - id: "B"
        text: "Quantity B is greater."
      - id: "C"
        text: "The two quantities are equal."
      - id: "D"
        text: "The relationship cannot be determined from the information given."

  - id: "gre-s1-q1-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Arithmetic"
    skill: "Successive Percent Changes"
    difficulty: "Medium"
    prompt: |
      After a $20\%$ price increase followed by a $25\%$ discount, a coat sells for &dollar;$180$. What was the original price of the coat?
    explanation: |
      Let $P$ be the original price: $P \times 1.20 \times 0.75 = 0.90P = 180 \implies P = \dfrac{180}{0.90} = \$200$.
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

  - id: "gre-s1-q1-q3"
    questionNumber: 3
    questionType: "FR"
    layout: "single"
    correctAnswer: "48"
    domain: "Geometry"
    skill: "Inscribed Circle in a Square"
    difficulty: "Easy"
    prompt: |
      Enter your answer as an integer or a decimal in the box provided.

      A circle of area $36\pi$ is inscribed inside a square. What is the perimeter of the square?
    explanation: |
      $\pi r^2 = 36\pi \implies r = 6 \implies \text{diameter} = 12 = \text{side length}$. Perimeter $= 4 \times 12 = 48$.

  - id: "gre-s1-q1-q4"
    questionNumber: 4
    questionType: "MS"
    layout: "single"
    minSelections: 1
    correctAnswer: ["B", "C", "D"]
    domain: "Data Analysis"
    skill: "Overlapping Sets"
    difficulty: "Medium"
    prompt: |
      Select **all** answer choices that apply.

      In a survey of $100$ commuters, $68$ take the subway and $52$ take a bus. If $x$ commuters take both, which of the following could be the value of $x$?
    explanation: |
      Minimum overlap occurs when the union equals $100$: $68 + 52 - x \le 100 \implies x \ge 20$. Maximum overlap cannot exceed the smaller set: $x \le 52$. Thus $20 \le x \le 52$, which includes **$20$, $35$, and $52$** (Choices B, C, and D).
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
---