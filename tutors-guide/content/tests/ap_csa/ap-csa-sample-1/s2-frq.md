---
sectionId: "ap-csa-s2-frq"
sectionTitle: "Section II: Free Response (Sample)"
sectionOrder: 2
timeLimit: 3000
questions:
  - id: "csa-frq-1"
    questionNumber: 1
    questionType: "FRQ_CODE"
    layout: "split"
    correctAnswer: "RUBRIC"
    codeLanguage: "java"
    points: 4
    domain: "Array / ArrayList Algorithms"
    skill: "Writing Methods with Iteration and Conditionals"
    difficulty: "Medium"
    stimulus: |
      A `ScoreTracker` class stores integer game scores in an `int[]` array named `scores`.

      Write the `countPassing(int threshold)` method, which returns the number of elements in `scores` that are greater than or equal to `threshold`.
    starterCode: |
      public class ScoreTracker
      {
          private int[] scores;

          /** Returns the number of values in scores greater than or equal to threshold. */
          public int countPassing(int threshold)
          {
      ```
    prompt: |
      Complete the `countPassing` method in the response box below. Your solution must traverse `scores`, compare each element against `threshold`, and return the count.
    subParts:
      - label: "1"
        points: 4
        rubricNotes: "2 pts for traversing all elements of `scores` without out-of-bounds errors; 1 pt for checking `>= threshold` and incrementing a counter; 1 pt for returning the final count."
        criteria:
          - id: "csa-q1-loop"
            description: "Traverses `scores` from index `0` through `scores.length - 1` (or enhanced `for (int s : scores)`)"
            points: 2
          - id: "csa-q1-condition"
            description: "Checks `>= threshold` and increments an `int` accumulator"
            points: 1
          - id: "csa-q1-return"
            description: "Returns the accumulated count"
            points: 1
    explanation: |
      ```java
      int count = 0;
      for (int s : scores)
      {
          if (s >= threshold)
          {
              count++;
          }
      }
      return count;
      ```

  - id: "csa-frq-2"
    questionNumber: 2
    questionType: "FRQ_CODE"
    layout: "split"
    correctAnswer: "RUBRIC"
    codeLanguage: "java"
    points: 4
    domain: "Classes and String Manipulation"
    skill: "String Traversal and Accumulation"
    difficulty: "Medium"
    stimulus: |
      Write the `maskDigits(String text)` method, which returns a new `String` where every digit character (`'0'` through `'9'`) in `text` is replaced with `'*'`, and all other characters remain unchanged.
    starterCode: |
      /** Returns a copy of text with every digit ('0'-'9') replaced by '*'. */
      public static String maskDigits(String text)
      {
      ```
    prompt: |
      Complete the `maskDigits` method in the response box below.
    subParts:
      - label: "2"
        points: 4
        rubricNotes: "2 pts for iterating through all characters of `text`; 1 pt for testing digit characters (`Character.isDigit` or `'0' <= ch && ch <= '9'`); 1 pt for building and returning the resulting `String`."
        criteria:
          - id: "csa-q2-traverse"
            description: "Iterates across all character positions of `text`"
            points: 2
          - id: "csa-q2-digit"
            description: "Identifies digits (`'0'`–`'9'`) and appends `'*'` instead of the digit"
            points: 1
          - id: "csa-q2-return"
            description: "Appends non-digits unchanged and returns the resulting `String`"
            points: 1
    explanation: |
      ```java
      String result = "";
      for (int i = 0; i < text.length(); i++)
      {
          String ch = text.substring(i, i + 1);
          if (ch.compareTo("0") >= 0 && ch.compareTo("9") <= 0)
          {
              result += "*";
          }
          else
          {
              result += ch;
          }
      }
      return result;
      ```