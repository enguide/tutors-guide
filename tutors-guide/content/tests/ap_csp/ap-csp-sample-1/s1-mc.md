---
sectionId: "ap-csp-s1-mc"
sectionTitle: "Section I: Multiple Choice (Sample)"
sectionOrder: 1
timeLimit: 3000
questions:
  - id: "csp-s1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Algorithms and Programming"
    skill: "Iteration and Selection"
    difficulty: "Easy"
    prompt: |
      Consider the following AP CSP pseudocode procedure:

      ```text
      PROCEDURE countAbove(numList, cutoff)
      {
          total <- 0
          FOR EACH item IN numList
          {
              IF (item > cutoff)
              {
                  total <- total + 1
              }
          }
          RETURN(total)
      }
      ```

      What value is returned by the call `countAbove([12, 8, 15, 10, 20], 10)`?
    options:
      - id: "A"
        text: "`1`"
      - id: "B"
        text: "`2`"
      - id: "C"
        text: "`3`"
      - id: "D"
        text: "`5`"
    explanation: |
      `item > cutoff` (`item > 10`) is true for `12`, `15`, and `20`, incrementing `total` three times (`10 > 10` is false). Thus `countAbove` returns `3`.

  - id: "csp-s1-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Data"
    skill: "Data Abstraction and Lists"
    difficulty: "Medium"
    prompt: |
      A list `scores` initially contains `[80, 90, 85]`. After the following operations execute, what is the value of `scores[2]` (using 1-based AP CSP indexing)?

      ```text
      APPEND(scores, 95)
      INSERT(scores, 2, 75)
      REMOVE(scores, 1)
      ```
    options:
      - id: "A"
        text: "`75`"
      - id: "B"
        text: "`90`"
      - id: "C"
        text: "`85`"
      - id: "D"
        text: "`95`"
    explanation: |
      1. `APPEND(scores, 95)` -> `[80, 90, 85, 95]`
      2. `INSERT(scores, 2, 75)` -> `[80, 75, 90, 85, 95]`
      3. `REMOVE(scores, 1)` -> `[75, 90, 85, 95]`
      Now `scores[1] = 75`, `scores[2] = 90`, `scores[3] = 85`, and `scores[4] = 95`.