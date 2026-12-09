---
sectionId: "ap-csa-t1-s1mc"
sectionTitle: "Section I: Multiple Choice (42-Question Mock Exam)"
sectionOrder: 1
timeLimit: 5400
questions:
  - id: "ap-csa-1-s1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Using Objects and Methods"
    skill: "String Concatenation and Substring Extraction"
    difficulty: "Easy"
    keyFormulas:
      - "`str.length()` returns the total character count (`0`-indexed up to `length() - 1`)"
      - "`str.substring(from, to)` extracts characters from `from` (inclusive) to `to` (exclusive)"
    heuristic: "Trace `substring(from, to)` by counting indices from `0` left-to-right and stopping right before `to`—never include the character at index `to`."
    actionStep: "Practice tracing `length()`, single-argument `substring(from)`, and two-argument `substring(from, to)` calls on edge indices (`0` and `length()`)."
    prompt: |
      Consider the following code segment.

      ```java
      String word = "Bluebook";
      String partA = word.substring(0, 4);
      String partB = word.substring(4);
      String result = partB + "-" + partA.substring(1, 3);
      System.out.println(result);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`Blue-lu`"
      - id: "B"
        text: "`book-lu`"
      - id: "C"
        text: "`book-lue`"
      - id: "D"
        text: "`Blue-boo`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the exact `String` printed by `System.out.println(result)` after extracting substrings from `"Bluebook"` using zero-based indices, half-open `substring(from, to)` bounds, single-argument `substring(from)`, and `String` concatenation.

      :::trace
      == step: Map Character Indices of word ("Bluebook")
      -- state: word = "Bluebook" | length = 8
      -- why: Java String indices start at 0 and run through length() - 1; substring(from, to) includes from and excludes to.

      | Index | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` |
      | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
      | **Char** | `'B'` | `'l'` | `'u'` | `'e'` | `'b'` | `'o'` | `'o'` | `'k'` |

      == step: Extract partA and partB
      -- state: partA = "Blue" | partB = "book"
      -- why: substring(0, 4) takes indices 0..3 ("Blue"), while substring(4) takes index 4 through the end of the string ("book").

      ```java
      String partA = word.substring(0, 4); // "Blue" (indices 0, 1, 2, 3)
      String partB = word.substring(4);    // "book" (indices 4, 5, 6, 7)
      ```

      == step: Slice partA.substring(1, 3) and Build result
      -- state: partA.substring(1, 3) = "lu" | result = "book-lu"
      -- why: Inside "Blue", index 1 is 'l' and index 2 is 'u' (index 3 is excluded); concatenating with "-" produces "book-lu".

      ```java
      partA.substring(1, 3);                      // "lu" (indices 1, 2 of "Blue")
      String result = partB + "-" + "lu";         // "book-lu"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `Blue-lu`:** *Swapped Half Trap.* Places `partA` (`"Blue"`) before the hyphen instead of `partB` (`"book"`).
      * **(B) `book-lu`:** **Correct.** `partB` is `"book"`, `partA.substring(1, 3)` is `"lu"`, and joining them with `"-"` prints `book-lu`.
      * **(C) `book-lue`:** *Inclusive Upper Bound Trap.* Treats the end index `3` of `substring(1, 3)` as inclusive, grabbing `'e'` at index `3`.
      * **(D) `Blue-boo`:** *Reordered Halves & Exclusive End Trap.* Swaps `partA` and `partB` and stops before index `7` (`'k'`).

  - id: "ap-csa-1-s1-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Using Objects and Methods"
    skill: "Arithmetic Expressions, Casting, and Math Methods"
    difficulty: "Easy"
    keyFormulas:
      - "Integer division (`int / int`) truncates the fractional part toward zero; `double` operands or casting `(double)` promotes evaluation to floating-point"
      - "`Math.abs(x)` returns the magnitude (`|x|`) of `x` in the same numeric type (`int` or `double`)"
    heuristic: "Evaluate inside parentheses first and check operand types at every `/` before casting—`(double) (a / b)` truncates to `int` BEFORE casting to `double`."
    actionStep: "Practice distinguishing `((double) a) / b` from `(double) (a / b)` and verify `Math.abs(...)` signs on negative differences."
    prompt: |
      Consider the following code segment.

      ```java
      int scoreA = 7;
      int scoreB = 10;
      double diff = Math.abs(scoreA - scoreB) / 4;
      System.out.println(diff);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`0.75`"
      - id: "B"
        text: "`1.0`"
      - id: "C"
        text: "`0.0`"
      - id: "D"
        text: "`-0.75`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the `double` value printed by `System.out.println(diff)` after evaluating `Math.abs(scoreA - scoreB) / 4` and widening the result to `double`.

      :::trace
      == step: Subtract and Take Absolute Value
      -- state: scoreA - scoreB = -3 | Math.abs(-3) = 3
      -- why: Evaluate inside parentheses first (7 - 10 = -3), then call Math.abs(-3) to get the int magnitude 3.

      ```java
      7 - 10;           // -3 (int)
      Math.abs(-3);     // 3 (int)
      ```

      == step: Perform Integer Division and Widen to double
      -- state: 3 / 4 = 0 (int) | diff = 0.0 (double) | output = "0.0"
      -- why: Both 3 and 4 are int values, so / performs integer division and truncates 0.75 to 0 before assigning to double diff.

      ```java
      3 / 4;            // 0 (int truncation toward zero)
      double diff = 0;  // widens to 0.0
      System.out.println(diff); // prints 0.0
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `0.75`:** *Integer Division Blindness Trap.* Computes real division `3 / 4 = 0.75` instead of truncating `int / int` to `0`.
      * **(B) `1.0`:** *Rounding Trap.* Rounds `0.75` up rather than truncating toward zero.
      * **(C) `0.0`:** **Correct.** `Math.abs(7 - 10) / 4` evaluates as `3 / 4` (`0`), widening to `0.0`.
      * **(D) `-0.75`:** *Missing `Math.abs` & Decimal Division Trap.* Ignores `Math.abs` and divides as a `double`.

  - id: "ap-csa-1-s1-q3"
    questionNumber: 3
    questionType: "MC"
    layout: "single"
    correctAnswer: "A"
    domain: "Using Objects and Methods"
    skill: "Math.random() Scaling and Range Mapping"
    difficulty: "Easy"
    keyFormulas:
      - "`Math.random()` returns a `double` in `[0.0, 1.0)` (greater than or equal to `0.0` and strictly less than `1.0`)"
      - "`(int) (Math.random() * count) + start` produces a random integer in `[start, start + count - 1]`"
    heuristic: "Plug `0.0` (minimum) and `0.9999` (just below `1.0`) into `(int) (...)` to find the exact minimum and maximum integers generated."
    actionStep: "Practice converting desired integer ranges `[min, max]` into `(int) (Math.random() * (max - min + 1)) + min`."
    prompt: |
      Which of the following expressions evaluates to a random integer between `5` and `12`, inclusive, with each integer having an equal probability of being chosen?
    options:
      - id: "A"
        text: "`(int) (Math.random() * 8) + 5`"
      - id: "B"
        text: "`(int) (Math.random() * 7) + 5`"
      - id: "C"
        text: "`(int) (Math.random() * 12) + 5`"
      - id: "D"
        text: "`(int) Math.random() * 8 + 5`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Select the Java expression that generates an integer uniformly distributed across `{5, 6, 7, 8, 9, 10, 11, 12}`.

      :::trace
      == step: Find Count of Integers and Scale Math.random()
      -- state: count = 12 - 5 + 1 = 8 | scaled range = [0.0, 8.0)
      -- why: There are 8 integers from 5 to 12 inclusive; multiplying Math.random() in [0.0, 1.0) by 8 spans [0.0, 8.0).

      ```java
      // Count: 12 - 5 + 1 = 8
      Math.random() * 8;  // double in [0.0, 8.0)
      ```

      == step: Cast to int and Shift by +5
      -- state: (int) cast -> {0..7} | + 5 -> {5..12}
      -- why: Casting truncates decimals to {0, 1, 2, 3, 4, 5, 6, 7}, and adding 5 shifts every outcome to {5..12}.

      ```java
      (int) (Math.random() * 8);      // {0, 1, 2, 3, 4, 5, 6, 7}
      (int) (Math.random() * 8) + 5;  // {5, 6, 7, 8, 9, 10, 11, 12}
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `(int) (Math.random() * 8) + 5`:** **Correct.** Produces each of the `8` integers from `5` through `12` with equal probability.
      * **(B) `(int) (Math.random() * 7) + 5`:** *Off-by-One Range Width Trap.* Uses `12 - 5 = 7`, covering only `{5..11}` and never reaching `12`.
      * **(C) `(int) (Math.random() * 12) + 5`:** *Max-Instead-of-Count Trap.* Scales by `12`, producing `{5..16}`.
      * **(D) `(int) Math.random() * 8 + 5`:** *Cast Precedence Trap.* `(int) Math.random()` always truncates to `0`, so the expression always evaluates to `5`.

  - id: "ap-csa-1-s1-q4"
    questionNumber: 4
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Using Objects and Methods"
    skill: "Object References, Aliasing, and Equality"
    difficulty: "Medium"
    keyFormulas:
      - "`==` on object references checks whether both variables refer to the exact same object in memory, not whether their contents are equal"
      - "`obj1.equals(obj2)` checks value equality as defined by the class"
    heuristic: "Draw arrows from reference variables to objects—reassigning one variable redirects only its own arrow."
    actionStep: "Practice tracing reference assignments (`r2 = r1;`) vs. `new` allocations, and verify both `==` and `.equals(...)` results."
    prompt: |
      Consider the following code segment.

      ```java
      String first = new String("APCS");
      String second = first;
      String third = new String("APCS");
      first = "Java";
      ```

      Which of the following statements is true after the code segment executes?
    options:
      - id: "A"
        text: "`second` refers to `\"Java\"` and `first == third` is `true`."
      - id: "B"
        text: "`second` refers to `\"Java\"` and `second.equals(third)` is `false`."
      - id: "C"
        text: "`second` refers to `\"APCS\"` and `second.equals(third)` is `true`."
      - id: "D"
        text: "`second` refers to `\"APCS\"` and `second == third` is `true`."
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the state of `second` and the truth value of the comparison after aliasing `second = first`, creating `third`, and reassigning `first = "Java"`.

      :::trace
      == step: Trace Initial Allocations, Aliasing, and Reassignment
      -- state: Obj#1 ("APCS") <- second | Obj#2 ("APCS") <- third | first -> "Java"
      -- why: second = first points second at Obj#1; reassigning first = "Java" moves only first, leaving second pointing to "APCS".

      | Variable | Initial Target | After `first = "Java"` |
      | :--- | :---: | :---: |
      | `first` | `Obj #1 ("APCS")` | `"Java"` |
      | `second` | `Obj #1 ("APCS")` | `Obj #1 ("APCS")` |
      | `third` | `Obj #2 ("APCS")` | `Obj #2 ("APCS")` |

      == step: Compare second and third via == and .equals()
      -- state: second == third -> false | second.equals(third) -> true
      -- why: == compares object references (Obj #1 vs. Obj #2 are distinct), whereas .equals compares character sequences ("APCS" vs. "APCS").

      ```java
      second == third;           // false (different objects)
      second.equals(third);      // true  (both "APCS")
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `second` refers to `"Java"` and `first == third` is `true`.:** *Aliasing Propagation & `==` Trap.* Assumes reassigning `first` also redirects `second` and that distinct string objects are `==`.
      * **(B) `second` refers to `"Java"` and `second.equals(third)` is `false`.:** *Aliasing Propagation Trap.* Incorrectly changes `second` when `first` is reassigned.
      * **(C) `second` refers to `"APCS"` and `second.equals(third)` is `true`.:** **Correct.** `second` still references `"APCS"` and matches `third` by value via `.equals(...)`.
      * **(D) `second` refers to `"APCS"` and `second == third` is `true`.:** *Reference Identity (`==`) Trap.* Mistakes `.equals(...)` value equality for `==` reference equality.

  - id: "ap-csa-1-s1-q5"
    questionNumber: 5
    questionType: "MC"
    layout: "single"
    correctAnswer: "A"
    domain: "Selection and Iteration"
    skill: "Boolean Expressions and Relational Comparisons"
    difficulty: "Easy"
    keyFormulas:
      - "`A && B` is `true` only when both `A` and `B` are `true`"
      - "`A || B` is `true` when at least one of `A` or `B` is `true`"
    heuristic: "Evaluate relational comparisons (`<`, `>=`, `==`, `!=`) into `true`/`false` first, then apply `&&` before `||`."
    actionStep: "Practice evaluating compound boolean conditions with mixed `&&` and `||` operators."
    prompt: |
      Consider the following code segment.

      ```java
      int a = 8;
      int b = 12;
      int c = 5;
      boolean flag = (a > b) || (b >= 12 && c != 5) || (a + c == 13);
      System.out.println(flag);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`true`"
      - id: "B"
        text: "`false`"
      - id: "C"
        text: "`13`"
      - id: "D"
        text: "Nothing is printed due to a compile-time error."
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the `boolean` value printed for `flag` when `a = 8`, `b = 12`, and `c = 5`.

      :::trace
      == step: Evaluate Relational Comparisons
      -- state: a = 8 | b = 12 | c = 5
      -- why: Compare each pair of values first so every relational subexpression reduces to true or false.

      ```java
      a > b;        // 8 > 12 -> false
      b >= 12;      // 12 >= 12 -> true
      c != 5;       // 5 != 5 -> false
      a + c == 13;  // 8 + 5 == 13 -> true
      ```

      == step: Apply && Before ||
      -- state: (false) || (true && false) || (true)
      -- why: Evaluate b >= 12 && c != 5 first (true && false is false), then combine clauses with ||.

      ```java
      true && false;                   // false
      false || false || true;          // true
      ```

      == step: Assign flag and Print
      -- state: flag = true | output = "true"
      -- why: A logical OR (||) chain evaluates to true whenever at least one operand is true.

      ```java
      boolean flag = true;
      System.out.println(flag);        // prints true
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `true`:** **Correct.** The final clause `a + c == 13` (`8 + 5 == 13`) is `true`, making the `||` expression `true`.
      * **(B) `false`:** *Missed Final Clause Trap.* Stops after the first two clauses (`false` and `false`) and overlooks `a + c == 13`.
      * **(C) `13`:** *Arithmetic Value Trap.* Prints `a + c` (`13`) instead of the `boolean` value of `flag`.
      * **(D) Nothing is printed due to a compile-time error.:** *Syntax Misread Trap.* All subexpressions have `boolean` type and combine validly with `&&` and `||`.

  - id: "ap-csa-1-s1-q6"
    questionNumber: 6
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Selection and Iteration"
    skill: "Boolean Expressions, De Morgan's Laws, and Operator Negation"
    difficulty: "Medium"
    keyFormulas:
      - "!(A && B) is equivalent to (!A) || (!B)"
      - "!(A || B) is equivalent to (!A) && (!B)"
    heuristic: "Distribute `!` to every operand AND flip `&&` ↔ `||` and relational operators (`<` ↔ `>=`, `>` ↔ `<=`)."
    actionStep: "Drill negating compound boolean expressions with both `&&`/`||` and inequality operators."
    prompt: |
      Assume `int x` and `int y` have been initialized. Which of the following boolean expressions is equivalent to:

      ```java
      !(x >= 10 || (x < 0 && y > 5))
      ```
    options:
      - id: "A"
        text: "`x < 10 && (x >= 0 && y <= 5)`"
      - id: "B"
        text: "`x < 10 || (x >= 0 && y <= 5)`"
      - id: "C"
        text: "`x <= 10 && (x > 0 || y < 5)`"
      - id: "D"
        text: "`x < 10 && (x >= 0 || y <= 5)`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Find the `boolean` expression logically equivalent to `!(x >= 10 || (x < 0 && y > 5))` for all `int` values of `x` and `y`.

      :::trace
      == step: Negate the Outer || Expression
      -- state: !(A || B) -> (!A) && (!B)
      -- why: Applying De Morgan's Law to !(...) flips || to && and negates x >= 10 into x < 10.

      ```java
      !(x >= 10)        // x < 10
      // Outer || flips to &&
      ```

      == step: Negate the Inner && Expression
      -- state: !(x < 0 && y > 5) -> (x >= 0 || y <= 5)
      -- why: De Morgan's Law flips && inside the parentheses to || and negates each comparison (< to >=, > to <=).

      ```java
      !(x < 0)          // x >= 0
      !(y > 5)          // y <= 5
      // Inner && flips to ||
      ```

      == step: Combine Outer and Inner Terms
      -- state: x < 10 && (x >= 0 || y <= 5)
      -- why: Keep the outer && and inner || distinct so truth values match the original expression for every (x, y) pair.

      ```java
      x < 10 && (x >= 0 || y <= 5)
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `x < 10 && (x >= 0 && y <= 5)`:** *Unflipped Inner `&&` Trap.* Negates the relational operators properly but forgets to flip `&&` to `||` inside the parentheses.
      * **(B) `x < 10 || (x >= 0 && y <= 5)`:** *Unflipped Connectives Trap.* Leaves both `||` and `&&` unchanged instead of applying De Morgan's Laws.
      * **(C) `x <= 10 && (x > 0 || y < 5)`:** *Boundary Inequality Trap.* Uses `<=`, `>`, and `<` instead of `<`, `>=`, and `<=`.
      * **(D) `x < 10 && (x >= 0 || y <= 5)`:** **Correct.** Flips both `||` and `&&` and negates every relational operator accurately.

  - id: "ap-csa-1-s1-q7"
    questionNumber: 7
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Selection and Iteration"
    skill: "Iteration Control Flow and Loop Termination"
    difficulty: "Medium"
    keyFormulas:
      - "A `while (cond)` loop re-evaluates `cond` before every iteration—including the final check that exits"
      - "Statements inside the loop body execute sequentially in written order on each pass"
    heuristic: "Make a trace table tracking every variable after each statement inside the loop, not just once per pass."
    actionStep: "Practice tracing `while` loops that update multiple variables in sequence."
    stimulus: |
      Consider the following code segment.

      ```java
      int n = 15;
      int steps = 0;
      int total = 0;

      while (n >= 5)
      {
          n = n - 4;
          steps++;
          if (n % 2 == 1)
          {
              total += n;
          }
      }

      System.out.println(steps + ":" + total);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`2:18`"
      - id: "B"
        text: "`3:21`"
      - id: "C"
        text: "`3:18`"
      - id: "D"
        text: "`4:21`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `steps + ":" + total` after `while (n >= 5)` finishes, tracking `steps` and odd post-decrement values of `n`.

      :::trace
      == step: Pass 1 (n = 15 >= 5 is true)
      -- state: n = 11 | steps = 1 | total = 11
      -- why: Decrement n to 11, increment steps to 1, and add 11 to total since 11 % 2 == 1 is true.

      ```java
      n = 15 - 4;          // 11
      steps++;             // 1
      // 11 % 2 == 1 -> total becomes 11
      ```

      == step: Pass 2 (n = 11 >= 5 is true)
      -- state: n = 7 | steps = 2 | total = 18
      -- why: Decrement n to 7, increment steps to 2, and add 7 to total since 7 % 2 == 1 is true.

      ```java
      n = 11 - 4;          // 7
      steps++;             // 2
      // 7 % 2 == 1 -> total becomes 11 + 7 = 18
      ```

      == step: Pass 3 (n = 7 >= 5 is true) and Loop Exit
      -- state: n = 3 | steps = 3 | total = 21 (exit: 3 >= 5 is false)
      -- why: n becomes 3 (still >= 5 when the pass started), steps reaches 3, total becomes 18 + 3 = 21, and then 3 >= 5 exits.

      ```java
      n = 7 - 4;           // 3
      steps++;             // 3
      // 3 % 2 == 1 -> total becomes 18 + 3 = 21
      // Next check: 3 >= 5 is false -> loop exits ("3:21")
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `2:18`:** *Off-by-One Loop Count Trap.* Stops after two passes (`n = 7`), forgetting that `7 >= 5` is still `true` for a third pass.
      * **(B) `3:21`:** **Correct.** Three passes execute (`n` becomes `11`, `7`, `3`), accumulating `11 + 7 + 3 = 21` over `3` steps.
      * **(C) `3:18`:** *Missed Final Accumulation Trap.* Counts `3` steps accurately but omits adding the final odd value `3` into `total`.
      * **(D) `4:21`:** *Post-Exit Extra Step Trap.* Counts the failing `3 >= 5` termination check as a fourth iteration.

  - id: "ap-csa-1-s1-q8"
    questionNumber: 8
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Nested Iteration and Execution Counts"
    difficulty: "Hard"
    keyFormulas:
      - "In nested loops, each outer-loop iteration runs the entire inner loop from its start bound to its stop bound"
      - "When an inner loop's bound depends on outer variable `r`, evaluate the inner bounds separately for each `r`"
    heuristic: "List each value of `r` down the left column and write the exact inner-loop values `c` produced for each row."
    actionStep: "Practice tracing dependent nested loops (`int c = r; c <= n; c++`) and counting exact matches."
    stimulus: |
      Consider the following code segment.

      ```java
      int count = 0;
      for (int r = 1; r <= 5; r++)
      {
          for (int c = r; c <= 5; c++)
          {
              if ((r + c) % 3 == 0)
              {
                  count++;
              }
          }
      }
      System.out.println(count);
      ```

    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`3`"
      - id: "B"
        text: "`4`"
      - id: "C"
        text: "`5`"
      - id: "D"
        text: "`6`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the final value of `count` printed after testing all pairs `(r, c)` with `1 <= r <= c <= 5` where `(r + c) % 3 == 0`.

      :::trace
      == step: Trace Outer Rows r = 1 and r = 2
      -- state: r = 1..2 | matches: (1,2), (1,5), (2,4) | count = 3
      -- why: For each r, c runs from r through 5; keep only pairs whose sum is divisible by 3.

      | Outer `r` | Inner `c` Range | Sums `r + c` | Matching Pairs | `count` |
      | :---: | :---: | :---: | :---: | :---: |
      | `1` | `1..5` | `2, 3, 4, 5, 6` | `(1, 2)`, `(1, 5)` | `2` |
      | `2` | `2..5` | `4, 5, 6, 7` | `(2, 4)` | `3` |

      == step: Trace Outer Rows r = 3, r = 4, and r = 5
      -- state: r = 3..5 | matches: (3,3), (4,5) | final count = 5
      -- why: Only (3, 3) (sum 6) and (4, 5) (sum 9) are divisible by 3 across rows 3 through 5.

      | Outer `r` | Inner `c` Range | Sums `r + c` | Matching Pairs | `count` |
      | :---: | :---: | :---: | :---: | :---: |
      | `3` | `3..5` | `6, 7, 8` | `(3, 3)` | `4` |
      | `4` | `4..5` | `8, 9` | `(4, 5)` | `5` |
      | `5` | `5..5` | `10` | *(none)* | `5` |
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `3`:** *`1..4` Bound Misread Trap.* Stops loops at `4` instead of including `r == 5` and `c == 5`.
      * **(B) `4`:** *Missed Boundary Pair Trap.* Misses one of the pairs where `c` reaches `5`, such as `(1, 5)` or `(4, 5)`.
      * **(C) `5`:** **Correct.** Five pairs—`(1, 2)`, `(1, 5)`, `(2, 4)`, `(3, 3)`, and `(4, 5)`—have `(r + c) % 3 == 0`.
      * **(D) `6`:** *Over-Count Trap.* Double-counts a pair or treats a non-multiple sum as divisible by `3`.

  - id: "ap-csa-1-s1-q9"
    questionNumber: 9
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Class Creation"
    skill: "Constructors, Encapsulation, and Guarded Mutation"
    difficulty: "Easy"
    keyFormulas:
      - "`private` instance variables can be accessed and modified inside the enclosing class, while external classes use `public` methods"
      - "A mutator method can enforce invariants with an `if` guard before modifying state"
    heuristic: "Trace constructor initialization first, then apply each method call's guard condition line by line."
    actionStep: "Practice tracing classes whose mutators enforce lower or upper bounds on instance variables."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class SessionPass
      {
          private String owner;
          private int creditsRemaining;

          public SessionPass(String owner, int credits)
          {
              this.owner = owner;
              creditsRemaining = credits;
          }

          public void useCredit()
          {
              if (creditsRemaining > 0)
              {
                  creditsRemaining--;
              }
          }

          public int getCreditsRemaining()
          {
              return creditsRemaining;
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      SessionPass pass = new SessionPass("Maya", 2);
      pass.useCredit();
      pass.useCredit();
      pass.useCredit();
      System.out.println(pass.getCreditsRemaining());
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`-1`"
      - id: "B"
        text: "`0`"
      - id: "C"
        text: "`2`"
      - id: "D"
        text: "`3`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the integer printed by `pass.getCreditsRemaining()` after constructing `pass` with `2` credits and calling `useCredit()` three times.

      :::trace
      == step: Construct pass with 2 Credits
      -- state: owner = "Maya" | creditsRemaining = 2
      -- why: The constructor initializes owner to "Maya" and sets creditsRemaining to the argument 2.

      ```java
      SessionPass pass = new SessionPass("Maya", 2);
      // creditsRemaining starts at 2
      ```

      == step: Trace Three Calls to useCredit()
      -- state: call 1 -> 1 | call 2 -> 0 | call 3 -> 0 (guard blocks) | output = "0"
      -- why: Each call checks creditsRemaining > 0 before decrementing; once creditsRemaining reaches 0, the guard prevents going negative.

      ```java
      pass.useCredit();  // 2 > 0 true  -> creditsRemaining = 1
      pass.useCredit();  // 1 > 0 true  -> creditsRemaining = 0
      pass.useCredit();  // 0 > 0 false -> creditsRemaining stays 0
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `-1`:** *Guard Condition Omission Trap.* Ignores `if (creditsRemaining > 0)` and decrements below `0` on the third call.
      * **(B) `0`:** **Correct.** Decrements from `2` to `1` to `0`, then stops at `0` when `creditsRemaining > 0` is `false`.
      * **(C) `2`:** *No-Op Assumption Trap.* Assumes `useCredit()` never modifies `creditsRemaining`.
      * **(D) `3`:** *Increment Trap.* Adds `1` instead of subtracting `1`.

  - id: "ap-csa-1-s1-q10"
    questionNumber: 10
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Class Creation"
    skill: "Static vs. Instance Variables and Methods"
    difficulty: "Medium"
    keyFormulas:
      - "A `static` variable belongs to the class itself and is shared across all instances"
      - "An instance variable belongs to each individual object and has a separate copy per instance"
    heuristic: "Mark `static` fields on the class box (shared by every object) and non-`static` fields inside each individual object box."
    actionStep: "Practice tracing shared `static` counters across multiple `new` object creations."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class LabStation
      {
          private static int totalStations = 0;
          private int stationId;
          private int runsCompleted;

          public LabStation()
          {
              totalStations++;
              stationId = totalStations;
              runsCompleted = 0;
          }

          public void recordRun()
          {
              runsCompleted++;
          }

          public static int getTotalStations()
          {
              return totalStations;
          }

          public int getRunsCompleted()
          {
              return runsCompleted;
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      LabStation s1 = new LabStation();
      LabStation s2 = new LabStation();
      s1.recordRun();
      s1.recordRun();
      s2.recordRun();
      System.out.println(LabStation.getTotalStations() + "-" + s2.getRunsCompleted());
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`1-1`"
      - id: "B"
        text: "`2-2`"
      - id: "C"
        text: "`2-1`"
      - id: "D"
        text: "`3-1`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `LabStation.getTotalStations() + "-" + s2.getRunsCompleted()` after creating two stations and recording runs.

      :::trace
      == step: Construct s1 and s2 (Track Shared static vs. Instance Fields)
      -- state: LabStation.totalStations = 2 | s1.runsCompleted = 0 | s2.runsCompleted = 0
      -- why: totalStations is static (shared across all LabStation objects), while runsCompleted is an instance field belonging to each object separately.

      ```java
      LabStation s1 = new LabStation(); // totalStations -> 1, s1.runsCompleted = 0
      LabStation s2 = new LabStation(); // totalStations -> 2, s2.runsCompleted = 0
      ```

      == step: Record Runs and Format Output
      -- state: s1.runsCompleted = 2 | s2.runsCompleted = 1 | output = "2-1"
      -- why: Calling recordRun() twice on s1 and once on s2 updates each object's own runsCompleted field; totalStations stays 2.

      ```java
      s1.recordRun(); // s1.runsCompleted -> 1
      s1.recordRun(); // s1.runsCompleted -> 2
      s2.recordRun(); // s2.runsCompleted -> 1
      // getTotalStations() is 2, s2.getRunsCompleted() is 1 -> "2-1"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `1-1`:** *Per-Object Counter Trap.* Treats `totalStations` as an instance variable that resets per object instead of a `static` class counter.
      * **(B) `2-2`:** *Wrong Object Reference Trap.* Reads `s1.getRunsCompleted()` (`2`) instead of `s2.getRunsCompleted()` (`1`).
      * **(C) `2-1`:** **Correct.** Two stations were created (`totalStations == 2`), and `s2` recorded `1` run.
      * **(D) `3-1`:** *Run-Count Inflation Trap.* Adds the three `recordRun()` calls into `totalStations`.

  - id: "ap-csa-1-s1-q11"
    questionNumber: 11
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Nested Conditionals and Loop Termination"
    difficulty: "Medium"
    keyFormulas:
      - "A `while (cond)` loop stops as soon as `cond` evaluates to `false` at the start of an iteration"
      - "An `if / else if / else` chain executes only the first branch whose condition evaluates to `true`"
    heuristic: "Trace `value`, `adjustments`, and `halted` at the end of every pass so you catch the exact iteration that triggers the stop condition."
    actionStep: "Practice tracing `while` loops that combine numeric updates with early-exit boolean flags or threshold guards."
    stimulus: |
      Consider the following code segment.

      ```java
      int value = 20;
      int adjustments = 0;
      boolean halted = false;

      while (value > 0 && !halted)
      {
          adjustments++;
          if (value % 6 == 0)
          {
              halted = true;
          }
          else if (value > 10)
          {
              value -= 7;
          }
          else
          {
              value -= 4;
          }
      }

      System.out.println(adjustments + ":" + value);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`1:13`"
      - id: "B"
        text: "`2:13`"
      - id: "C"
        text: "`3:6`"
      - id: "D"
        text: "`4:2`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the values of `adjustments` and `value` printed when `while (value > 0 && !halted)` exits.

      :::trace
      == step: Pass 1 (value = 20 > 0 and !halted is true)
      -- state: adjustments = 1 | value = 13 | halted = false
      -- why: Increment adjustments to 1; 20 % 6 == 0 is false, so else if (value > 10) runs and subtracts 7 from 20.

      ```java
      adjustments++;  // 1
      // 20 % 6 == 0 -> false
      // 20 > 10 -> true
      value -= 7;     // 20 - 7 = 13
      ```

      == step: Pass 2 (value = 13 > 0 and !halted is true)
      -- state: adjustments = 2 | value = 6 | halted = false
      -- why: Increment adjustments to 2; 13 % 6 == 0 is false, and 13 > 10 is true, so value becomes 13 - 7 = 6.

      ```java
      adjustments++;  // 2
      // 13 % 6 == 0 -> false
      // 13 > 10 -> true
      value -= 7;     // 13 - 7 = 6
      ```

      == step: Pass 3 (value = 6 > 0 and !halted is true) and Exit
      -- state: adjustments = 3 | value = 6 | halted = true (exit: !halted is false)
      -- why: adjustments becomes 3; 6 % 6 == 0 is true, setting halted = true and skipping else if/else before loop exit.

      ```java
      adjustments++;  // 3
      // 6 % 6 == 0 -> true
      halted = true;  // skips else if and else
      // Next check: active && !halted is false -> prints "3:6"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `1:13`:** *Single-Pass Trap.* Stops after pass 1 even though `value` (`13`) is positive and `halted` is still `false`.
      * **(B) `2:13`:** *Stale Value / Early Stop Trap.* Pairs pass 1's `value` (`13`) with pass 2's `adjustments` (`2`).
      * **(C) `3:6`:** **Correct.** After three adjustments, `value` reaches `6`, setting `halted = true` so the loop exits with `3:6`.
      * **(D) `4:2`:** *Flag-Ignored Trap.* Continues past pass 3 despite `halted` becoming `true`.

  - id: "ap-csa-1-s1-q12"
    questionNumber: 12
    questionType: "MC"
    layout: "split"
    correctAnswer: "A"
    domain: "Data Collections"
    skill: "ArrayList Traversal, Removal, and Element Shifting"
    difficulty: "Hard"
    keyFormulas:
      - "`list.remove(index)` deletes the element at `index`, shifts subsequent elements one position left, and reduces `list.size()` by `1`"
      - "In a forward `i++` loop, removing at `i` shifts the next element into index `i`, so `i++` skips inspecting that shifted element"
    heuristic: "Whenever `remove(i)` runs inside a forward `i++` loop, shift the remaining list left immediately and note that `i++` jumps over the element that slid into index `i`."
    actionStep: "Practice tracing `ArrayList` removal loops with adjacent matching elements."
    stimulus: |
      Consider the following code segment.

      ```java
      ArrayList<String> tags = new ArrayList<String>();
      tags.add("new");
      tags.add("new");
      tags.add("sale");
      tags.add("new");

      for (int i = 0; i < tags.size(); i++)
      {
          if (tags.get(i).equals("new"))
          {
              tags.remove(i);
          }
      }

      System.out.println(tags);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`[new, sale]`"
      - id: "B"
        text: "`[sale]`"
      - id: "C"
        text: "`[new, sale, new]`"
      - id: "D"
        text: "`[sale, new]`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the contents of `tags` printed after a forward `for` loop (`i++`) checks for `"new"` and calls `tags.remove(i)` without decrementing `i`.

      :::trace
      == step: Pass i = 0 (Remove First "new", Shift Left)
      -- state: i = 0 -> 1 | tags = ["new", "sale", "new"] | size = 3
      -- why: Removing index 0 shifts "new", "sale", and "new" one slot left, and i++ advances i to 1—skipping the second "new" now sitting at index 0.

      | After Action | Index `0` | Index `1` | Index `2` | `size()` |
      | :--- | :---: | :---: | :---: | :---: |
      | **Initial** | `"new"` | `"new"` | `"sale"` (idx 2..3) | `4` |
      | **After `remove(0)`** | `"new"` *(skipped!)* | `"sale"` | `"new"` | `3` |

      == step: Pass i = 1 (Inspect "sale")
      -- state: i = 1 -> 2 | tags = ["new", "sale", "new"] | size = 3
      -- why: tags.get(1) is "sale", which does not equal "new", so no element is removed and i increments to 2.

      ```java
      tags.get(1).equals("new"); // "sale".equals("new") -> false
      ```

      == step: Pass i = 2 (Remove Trailing "new") and Exit
      -- state: i = 2 -> 3 | tags = ["new", "sale"] | size = 2 (exit: 3 < 2 is false)
      -- why: tags.get(2) is "new", so remove(2) deletes it and shrinks size to 2; i++ reaches 3, ending the loop.

      ```java
      tags.remove(2); // removes trailing "new" -> ["new", "sale"]
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `[new, sale]`:** **Correct.** The second `"new"` slides into index `0` and is skipped when `i++` runs, while the last `"new"` is removed.
      * **(B) `[sale]`:** *No-Skip Removal Trap.* Assumes every `"new"` is caught, forgetting that `remove(0)` shifts the next `"new"` into index `0` right before `i++`.
      * **(C) `[new, sale, new]`:** *Trailing-Match Missed Trap.* Accounts for the skipped index-`0` item but overlooks that index `2` still holds `"new"` on pass `i = 2`.
      * **(D) `[sale, new]`:** *Order-Misread Trap.* Misorders elements during left-shifting after `remove(0)`.

  - id: "ap-csa-1-s1-q13"
    questionNumber: 13
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Collections"
    skill: "2D Array Column-Major Traversal"
    difficulty: "Medium"
    keyFormulas:
      - "For `int[][] grid`, `grid.length` is the row count and `grid[0].length` is the column count"
      - "Placing `c` in the outer loop and `r` in the inner loop traverses the 2D array column by column"
    heuristic: "Verify which variable (`r` or `c`) is in the outer loop before summing across rows or down columns."
    actionStep: "Practice tracing column-major 2D array loops."
    stimulus: |
      Consider the following code segment.

      ```java
      int[][] board = {
          {2, 5, 1},
          {4, 3, 6}
      };
      String summary = "";

      for (int c = 0; c < board[0].length; c++)
      {
          int colSum = 0;
          for (int r = 0; r < board.length; r++)
          {
              colSum += board[r][c];
          }
          summary += colSum + " ";
      }

      System.out.println(summary.trim());
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`8 10`"
      - id: "B"
        text: "`7 8 6`"
      - id: "C"
        text: "`6 8 7`"
      - id: "D"
        text: "`8 13`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the string printed by `summary.trim()` after summing each column of `board` (`2` rows by `3` columns) in column-major order.

      :::trace
      == step: Check Loop Order and Dimensions
      -- state: board.length = 2 (rows) | board[0].length = 3 (cols)
      -- why: Column c is in the outer loop and row r is in the inner loop, so each pass sums down a single column from row 0 to row 1.

      ```java
      // Outer c = 0..2 (columns), inner r = 0..1 (rows)
      // board[0] = {2, 5, 1}, board[1] = {4, 3, 6}
      ```

      == step: Accumulate Each Column Sum and Trim
      -- state: col 0 -> 6 | col 1 -> 8 | col 2 -> 7 | output = "6 8 7"
      -- why: Add board[0][c] + board[1][c] for c = 0, 1, 2, append each sum with a trailing space, and remove outer whitespace with trim().

      | Column `c` | `board[0][c] + board[1][c]` | Column Sum | `summary` After Pass |
      | :---: | :---: | :---: | :---: |
      | `0` | `2 + 4` | `6` | `"6 "` |
      | `1` | `5 + 3` | `8` | `"6 8 "` |
      | `2` | `1 + 6` | `7` | `"6 8 7 "` |

      ```java
      summary.trim();  // "6 8 7"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `8 10`:** *Partial Sum Trap.* Combines entries across rows/columns inconsistently instead of summing each column `0`, `1`, and `2`.
      * **(B) `7 8 6`:** *Reversed Column Order Trap.* Lists the column sums from right to left (`c = 2, 1, 0`) instead of `c = 0, 1, 2`.
      * **(C) `6 8 7`:** **Correct.** Column `0` sums to `6`, column `1` sums to `8`, and column `2` sums to `7`, printing `6 8 7`.
      * **(D) `8 13`:** *Row-Sum Trap.* Sums across each row (`2 + 5 + 1 = 8` and `4 + 3 + 6 = 13`) rather than down each column.

  - id: "ap-csa-1-s1-q14"
    questionNumber: 14
    questionType: "MC"
    layout: "split"
    correctAnswer: "A"
    domain: "Data Collections"
    skill: "Selection Sort Intermediate Pass Tracing"
    difficulty: "Hard"
    keyFormulas:
      - "In ascending selection sort, pass `outer` finds the minimum element in `arr[outer .. arr.length - 1]` and swaps it with `arr[outer]`"
      - "After `k` passes, the first `k` positions hold the `k` smallest elements in sorted order"
    heuristic: "Trace one outer pass at a time—locate the minimum index in the unsorted suffix and swap it with `arr[outer]`."
    actionStep: "Practice tracing selection sort after 1 and 2 passes on small integer arrays."
    stimulus: |
      Consider the following method that implements selection sort on an array of integers.

      ```java
      public static void sortSlice(int[] arr)
      {
          for (int outer = 0; outer < arr.length - 1; outer++)
          {
              int minIndex = outer;
              for (int inner = outer + 1; inner < arr.length; inner++)
              {
                  if (arr[inner] < arr[minIndex])
                  {
                      minIndex = inner;
                  }
              }
              int temp = arr[minIndex];
              arr[minIndex] = arr[outer];
              arr[outer] = temp;
          }
      }
      ```
    prompt: |
      Suppose `int[] nums = {29, 10, 14, 37, 13};` is passed into `sortSlice(nums)`. What are the contents of `nums` immediately after the **second** iteration of the outer loop (`outer == 1` finishes)?
    options:
      - id: "A"
        text: "`{10, 13, 14, 37, 29}`"
      - id: "B"
        text: "`{10, 14, 29, 37, 13}`"
      - id: "C"
        text: "`{10, 29, 14, 37, 13}`"
      - id: "D"
        text: "`{10, 13, 14, 29, 37}`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the contents of `nums` (`{29, 10, 14, 37, 13}`) immediately after the **second** outer-loop pass (`outer == 1` finishes) of selection sort.

      :::trace
      == step: Pass outer = 0 (Place Minimum of indices 0..4 at index 0)
      -- state: min = 10 (idx 1) | swap idx 0 <-> idx 1 | nums = {10, 29, 14, 37, 13}
      -- why: Scan indices 0..4 to find the smallest value (10 at index 1) and swap it with arr[0] (29).

      ```java
      // Start: {29, 10, 14, 37, 13}
      // minIndex = 1 (value 10)
      // Swap arr[0] (29) and arr[1] (10)
      // After outer = 0: {10, 29, 14, 37, 13}
      ```

      == step: Pass outer = 1 (Place Minimum of indices 1..4 at index 1)
      -- state: min = 13 (idx 4) | swap idx 1 <-> idx 4 | nums = {10, 13, 14, 37, 29}
      -- why: Scan the remaining slice indices 1..4 ({29, 14, 37, 13}), find 13 at index 4, and swap it with arr[1] (29).

      ```java
      // Slice 1..4: {29, 14, 37, 13}
      // minIndex = 4 (value 13)
      // Swap arr[1] (29) and arr[4] (13)
      // After outer = 1: {10, 13, 14, 37, 29}
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `{10, 13, 14, 37, 29}`:** **Correct.** Pass `0` puts `10` at index `0`, and pass `1` swaps `13` (at index `4`) with `29` (at index `1`).
      * **(B) `{10, 14, 29, 37, 13}`:** *First-Smaller-Element Trap.* Stops at `14` instead of scanning the rest of `1..4` to find the true minimum `13`.
      * **(C) `{10, 29, 14, 37, 13}`:** *Single-Pass Trap.* Shows the array after `outer == 0` only, before `outer == 1` finishes.
      * **(D) `{10, 13, 14, 29, 37}`:** *Full-Sort Trap.* Shows the final sorted array after all outer passes finish rather than after `outer == 1`.

  - id: "ap-csa-1-s1-q15"
    questionNumber: 15
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Collections"
    skill: "Input Validation and Data Filtering"
    difficulty: "Easy"
    keyFormulas:
      - "Validate values loaded from external files before aggregating so fault/sentinel values do not skew results"
      - "Inclusive range checks use `>=` and `<=` on the boundary endpoints"
    heuristic: "Check every element against both ends of the inclusive valid interval before adding it to `sum`."
    actionStep: "Practice tracing input-filtering loops with inclusive bounds and sentinel values."
    stimulus: |
      A program reads sensor temperature readings (`int`) from a text file representing hourly measurements in a climate-monitoring system. Valid sensor readings must be in the range `-50` to `130` inclusive; values outside that range indicate a sensor fault and should be ignored.

      Consider the following method.

      ```java
      public static int sumValidReadings(ArrayList<Integer> readings)
      {
          int sum = 0;
          for (int i = 0; i < readings.size(); i++)
          {
              int current = readings.get(i);
              if (current >= -50 && current <= 130)
              {
                  sum += current;
              }
          }
          return sum;
      }
      ```
    prompt: |
      Suppose `readings` contains `[18, -999, 24, 130, 145, -50]`. What value is returned by `sumValidReadings(readings)`?
    options:
      - id: "A"
        text: "`172`"
      - id: "B"
        text: "`122`"
      - id: "C"
        text: "`-677`"
      - id: "D"
        text: "`317`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the sum returned by `sumValidReadings(readings)` for `[18, -999, 24, 130, 145, -50]` where valid entries satisfy `-50 <= current <= 130`.

      :::trace
      == step: Filter Each Entry Against [-50, 130] Inclusive
      -- state: valid: 18, 24, 130, -50 | ignored: -999, 145
      -- why: Both current >= -50 and current <= 130 must hold; exact boundary values -50 and 130 are included, while out-of-range values are skipped.

      | Element `current` | `-50 <= current <= 130` | Action |
      | :---: | :---: | :--- |
      | `18` | `true` | `sum = 0 + 18 = 18` |
      | `-999` | `false` (`< -50`) | ignored (`sum = 18`) |
      | `24` | `true` | `sum = 18 + 24 = 42` |
      | `130` | `true` | `sum = 42 + 130 = 172` |
      | `145` | `false` (`> 130`) | ignored (`sum = 172`) |
      | `-50` | `true` | `sum = 172 + (-50) = 122` |

      == step: Return Final Sum
      -- state: sum = 122 | return = 122
      -- why: Adding -50 reduces 172 to 122 before returning.

      ```java
      return sum; // returns 122
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `172`:** *Inclusive Lower-Bound Omission Trap.* Drops `-50` as if the condition were `> -50` instead of `>= -50`.
      * **(B) `122`:** **Correct.** Includes both boundaries (`130` and `-50`) and ignores `-999` and `145` (`18 + 24 + 130 - 50 = 122`).
      * **(C) `-677`:** *Unfiltered Sentinel Trap.* Adds `-999` into `sum` instead of filtering it out.
      * **(D) `317`:** *Unfiltered High-Fault Trap.* Adds `145` into `sum` instead of filtering it out.

  - id: "ap-csa-1-s1-q16"
    questionNumber: 16
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Preconditions, Postconditions, and Method Behavior"
    difficulty: "Medium"
    keyFormulas:
      - "A precondition specifies what must be true before a method is called so the method executes without error and satisfies its postcondition"
      - "Test boundary inputs (`length == 0`, `length == 1`, negative numbers) to find the weakest sufficient precondition"
    heuristic: "Inspect the very first array or list index accessed before any loop guard runs."
    actionStep: "Practice determining preconditions for array and `ArrayList` helper methods."
    stimulus: |
      Consider the following method.

      ```java
      /**
       * Precondition: ?
       * @return the difference between the largest and smallest values in nums
       */
      public static int range(int[] nums)
      {
          int min = nums[0];
          int max = nums[0];
          for (int i = 1; i < nums.length; i++)
          {
              if (nums[i] < min)
              {
                  min = nums[i];
              }
              if (nums[i] > max)
              {
                  max = nums[i];
              }
          }
          return max - min;
      }
      ```
    prompt: |
      Which of the following is the most appropriate precondition for `range` so that it executes without throwing an exception and returns the intended value?
    options:
      - id: "A"
        text: "`nums` is sorted in ascending order"
      - id: "B"
        text: "All elements in `nums` are positive"
      - id: "C"
        text: "`nums.length > 0`"
      - id: "D"
        text: "`nums.length > 1`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify the most appropriate precondition for `range(int[] nums)` so it executes without throwing an exception and returns `max - min`.

      :::trace
      == step: Check Empty Array (nums.length == 0)
      -- state: nums[0] -> ArrayIndexOutOfBoundsException when empty
      -- why: The method reads nums[0] immediately before the loop, so nums must have at least one element (nums.length > 0).

      ```java
      int min = nums[0]; // throws if nums.length == 0
      int max = nums[0];
      ```

      == step: Check Single-Element, Unsorted, and Negative Arrays
      -- state: length == 1 -> max - min = 0 | negative/unsorted -> supported
      -- why: A 1-element array skips the loop and returns nums[0] - nums[0] = 0 cleanly; negative or unsorted numbers do not require sorting or positivity.

      ```java
      // Precondition needed: nums.length > 0
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `nums` is sorted in ascending order:** *Unnecessary Ordering Trap.* Scanning all indices finds `min` and `max` regardless of element order.
      * **(B) All elements in `nums` are positive:** *Sign Restriction Trap.* Negative values and `0` work fine, whereas an empty array still crashes on `nums[0]`.
      * **(C) `nums.length > 0`:** **Correct.** Ensures `nums[0]` exists while still allowing single-element arrays.
      * **(D) `nums.length > 1`:** *Overly Restrictive Length Trap.* Unnecessarily rules out valid 1-element arrays.

  - id: "ap-csa-1-s1-q17"
    questionNumber: 17
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Data Collections"
    skill: "Responsible Data Collection, Filtering, and System Impact"
    difficulty: "Easy"
    keyFormulas:
      - "Automated filtering thresholds can unintentionally exclude individuals whose circumstances cause a proxy metric to fall below a cutoff"
      - "Evaluating computing impact requires analyzing equity, access, privacy, and unintended consequences alongside technical behavior"
    heuristic: "Look for how a rigid threshold affects real-world edge cases rather than false claims about Java syntax."
    actionStep: "Practice evaluating real-world trade-offs of automated eligibility and recommendation rules."
    prompt: |
      A school district builds a Java program to match students with free after-school tutoring slots based on an `ArrayList<StudentRecord>` loaded from district enrollment data. The matching method filters out any student whose record has `attendanceRate < 0.80` or `missingGuardianConsent == true`, and prioritizes students with lower recent quiz averages.

      Which of the following is the most significant responsible-computing concern raised by this design?
    options:
      - id: "A"
        text: "Using an `ArrayList<StudentRecord>` instead of a `StudentRecord[]` array prevents the program from sorting students by quiz average."
      - id: "B"
        text: "Checking `attendanceRate < 0.80` will cause a compile-time error because `0.80` is a `double` literal."
      - id: "C"
        text: "Excluding students with `attendanceRate < 0.80` may systematically screen out students who need support most—such as those with chronic illness, caregiving duties, or transit barriers—without addressing root causes."
      - id: "D"
        text: "Storing `boolean missingGuardianConsent` in `StudentRecord` makes it impossible to update a student's consent status later in the semester."
    explanation: |
      ### Takeoff: What were you asked to find?
      Identify the most significant responsible-computing concern raised by screening students out of free tutoring when `attendanceRate < 0.80` or `missingGuardianConsent == true`.

      :::trace
      == step: Analyze Real-World Impact of the Attendance Cutoff
      -- state: filter: attendanceRate < 0.80 -> excluded from tutoring
      -- why: Students with low attendance due to illness, family caregiving, or transit issues often need extra support most, so a rigid cutoff can worsen inequity.

      ```java
      // Hard cutoff can exclude high-need students facing barriers
      if (attendanceRate < 0.80 || missingGuardianConsent) {
          // filtered out before matching
      }
      ```

      == step: Eliminate Inaccurate Technical Claims
      -- state: ArrayList sortable | 0.80 valid double | fields mutable
      -- why: None of the other choices describe real Java limitations—ArrayList supports sorting, 0.80 is a valid double, and boolean fields can be updated.

      ```java
      // Choices A, B, and D rely on false Java assumptions
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `ArrayList` sorting claim:** *Data Structure Misconception Trap.* `ArrayList<StudentRecord>` can be sorted by quiz average just like an array.
      * **(B) `double` compile-error claim:** *Java Type Rule Trap.* Comparing `attendanceRate < 0.80` is valid Java syntax and compiles without error.
      * **(C) Exclusion of low-attendance students needing support:** **Correct.** Highlights how a rigid attendance threshold can screen out vulnerable students who need tutoring most.
      * **(D) Immutability of `boolean` field claim:** *Object Mutation Misconception Trap.* Instance fields can be updated later through setter/mutator methods.

  - id: "ap-csa-1-s1-q18"
    questionNumber: 18
    questionType: "MC"
    layout: "single"
    correctAnswer: "D"
    domain: "Selection and Iteration"
    skill: "Equivalent Iteration Constructs and Loop Bounds"
    difficulty: "Hard"
    keyFormulas:
      - "A `for (init; cond; update) { body }` loop runs `init` once, checks `cond` before every pass, executes `body` when `true`, and runs `update` at the end of each pass"
      - "Moving `update` before `body` in a `while` loop shifts every iteration's variable value"
    heuristic: "Trace the exact output of the original `for` loop on the first pass, last pass, and exit check before comparing candidates."
    actionStep: "Practice converting `for` loops with non-unit step sizes (`+= 4`) into equivalent `while` loops."
    prompt: |
      Consider the following code segment.

      ```java
      for (int k = 3; k <= 15; k += 4)
      {
          System.out.print(k + " ");
      }
      ```

      Which of the following code segments will produce the exact same output as the code segment above?
    options:
      - id: "A"
        text: |
          ```java
          int k = 3;
          while (k < 15)
          {
              System.out.print(k + " ");
              k += 4;
          }
          ```
      - id: "B"
        text: |
          ```java
          int k = 3;
          while (k <= 15)
          {
              k += 4;
              System.out.print(k + " ");
          }
          ```
      - id: "C"
        text: |
          ```java
          for (int k = 3; k < 15; k += 4)
          {
              System.out.print(k + " ");
          }
          ```
      - id: "D"
        text: |
          ```java
          int k = 3;
          while (k <= 15)
          {
              System.out.print(k + " ");
              k += 4;
          }
          ```
    explanation: |
      ### Takeoff: What were you asked to find?
      Select the loop that prints the exact sequence `3 7 11 15 ` produced by `for (int k = 3; k <= 15; k += 4)`.

      :::trace
      == step: Trace the Original for Loop
      -- state: printed = "3 7 11 15 " | k after exit = 19
      -- why: k starts at 3, prints and adds 4 while k <= 15 (3, 7, 11, 15), and exits when k becomes 19.

      ```java
      // k = 3  -> prints "3 ",  k becomes 7
      // k = 7  -> prints "7 ",  k becomes 11
      // k = 11 -> prints "11 ", k becomes 15
      // k = 15 -> prints "15 ", k becomes 19 (19 <= 15 is false)
      ```

      == step: Match Condition, Print Order, and Step in Choice D
      -- state: init: k = 3 | guard: k <= 15 | body: print then k += 4
      -- why: Choice D checks k <= 15 before each pass, prints k + " " first, and increments k by 4 at the end of the body.

      ```java
      int k = 3;
      while (k <= 15) {
          System.out.print(k + " ");
          k += 4;
      }
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `while (k < 15)` printing before update:** *Strict Upper-Bound Trap.* Stops before `k = 15`, printing only `3 7 11 `.
      * **(B) `while (k <= 15)` updating before print:** *Statement-Order Trap.* Increments `k` before printing, shifting output to `7 11 15 19 `.
      * **(C) `for` loop with `k < 15`:** *Off-by-One Bound Trap.* Uses `< 15` instead of `<= 15`, omitting `15 `.
      * **(D) `while (k <= 15)` printing before update:** **Correct.** Preserves the exact start (`3`), inclusive bound (`<= 15`), print-before-increment order, and step (`+= 4`).

  - id: "ap-csa-1-s1-q19"
    questionNumber: 19
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Using Objects and Methods"
    skill: "String Length, indexOf(), and Substring Extraction"
    difficulty: "Easy"
    keyFormulas:
      - "`str.indexOf(target)` returns the index of the first occurrence of `target`, or `-1` if `target` is not found"
      - "`str.substring(from)` extracts characters from index `from` through the end of `str`"
    heuristic: "Find the index of the delimiter with `indexOf` first, then add the delimiter's length when slicing what comes after it."
    actionStep: "Practice combining `indexOf` and `substring` to extract prefixes and suffixes from delimited strings."
    prompt: |
      Consider the following code segment.

      ```java
      String tag = "BUILD:v4.2";
      int sep = tag.indexOf(":");
      String version = tag.substring(sep + 1);
      System.out.println(sep + "-" + version);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`4-:v4.2`"
      - id: "B"
        text: "`5-v4.2`"
      - id: "C"
        text: "`5-:v4.2`"
      - id: "D"
        text: "`6-4.2`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the string printed by `sep + "-" + version` for `tag = "BUILD:v4.2"`.

      :::trace
      == step: Map Indices and Find ":" with indexOf
      -- state: tag = "BUILD:v4.2" | sep = 5
      -- why: Characters 'B','U','I','L','D' sit at indices 0..4, placing ':' at index 5.

      | Index | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` |
      | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
      | **Char** | `'B'` | `'U'` | `'I'` | `'L'` | `'D'` | `':'` | `'v'` | `'4'` | `'.'` | `'2'` |

      == step: Extract version via substring(sep + 1) and Print
      -- state: sep + 1 = 6 | version = "v4.2" | output = "5-v4.2"
      -- why: Single-argument substring(6) slices from index 6 ('v') to the end of tag; concatenating with sep and "-" yields "5-v4.2".

      ```java
      int sep = tag.indexOf(":");           // 5
      String version = tag.substring(6);    // "v4.2"
      // sep + "-" + version -> "5-v4.2"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `4-:v4.2`:** *Off-by-One `indexOf` Trap.* Counts `4` instead of `5` for `':'` and keeps the colon inside `version`.
      * **(B) `5-v4.2`:** **Correct.** `':'` is at index `5`, `tag.substring(6)` is `"v4.2"`, and printing gives `5-v4.2`.
      * **(C) `5-:v4.2`:** *Missing `+ 1` Offset Trap.* Uses `tag.substring(sep)` (`substring(5)`), which includes the leading `':'`.
      * **(D) `6-4.2`:** *Extra Character Skipped Trap.* Starts `version` at index `7` instead of index `6`.

  - id: "ap-csa-1-s1-q20"
    questionNumber: 20
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Collections"
    skill: "Binary Search Tracing and Midpoint Comparisons"
    difficulty: "Hard"
    keyFormulas:
      - "Binary search requires a sorted array and computes `mid = (low + high) / 2` using integer division"
      - "When `arr[mid] < target`, set `low = mid + 1`; when `arr[mid] > target`, set `high = mid - 1`"
    heuristic: "Track `low`, `high`, and `mid = (low + high) / 2` on every pass until `arr[mid] == target` or `low > high`."
    actionStep: "Practice tracing binary search on absent targets in sorted arrays."
    stimulus: |
      Consider the following method that performs a binary search on a sorted array of integers.

      ```java
      public static int countChecks(int[] sortedArr, int target)
      {
          int low = 0;
          int high = sortedArr.length - 1;
          int checks = 0;

          while (low <= high)
          {
              int mid = (low + high) / 2;
              checks++;
              if (sortedArr[mid] == target)
              {
                  return checks;
              }
              else if (sortedArr[mid] < target)
              {
                  low = mid + 1;
              }
              else
              {
                  high = mid - 1;
              }
          }
          return -checks;
      }
      ```
    prompt: |
      Suppose `int[] nums = {4, 11, 18, 25, 33, 42, 50};` and the call `countChecks(nums, 20)` is executed. What value is returned?
    options:
      - id: "A"
        text: "`-2`"
      - id: "B"
        text: "`-3`"
      - id: "C"
        text: "`3`"
      - id: "D"
        text: "`-4`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the integer returned by `countChecks(nums, 20)` when searching for `20` in `nums = {4, 11, 18, 25, 33, 42, 50}`.

      :::trace
      == step: Trace Midpoint Checks and Search Bounds
      -- state: pass 1: mid=3 (25>20) | pass 2: mid=1 (11<20) | pass 3: mid=2 (18<20)
      -- why: Compute mid = (low + high) / 2 using integer division, increment checks on each probe, and narrow low or high until a match or low > high.

      | Pass | `low` | `high` | `mid` | `sortedArr[mid]` | Comparison to `20` | Updated Bounds | `checks` |
      | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
      | `1` | `0` | `6` | `3` | `25` | `25 > 20` | `high = 2` | `1` |
      | `2` | `0` | `2` | `1` | `11` | `11 < 20` | `low = 2` | `2` |
      | `3` | `2` | `2` | `2` | `18` | `18 < 20` | `low = 3` | `3` |

      == step: Exit Loop (low > high) and Return -checks
      -- state: low = 3 | high = 2 (3 <= 2 is false) | return = -3
      -- why: Because low (3) is now greater than high (2), 20 is not in nums and the method returns -checks (-3).

      ```java
      // low = 3, high = 2 -> low <= high is false
      return -checks;  // returns -3
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `-2`:** *Early Termination Trap.* Stops after two checks (`25` and `11`) and misses the final 1-element check at index `2` (`18`).
      * **(B) `-3`:** **Correct.** Performs three midpoint checks (`25`, `11`, `18`) before `low > high`, returning `-3`.
      * **(C) `3`:** *Missing Minus Sign Trap.* Counts `3` checks accurately but forgets the negative sign in `return -checks;`.
      * **(D) `-4`:** *Extra Pass Trap.* Counts a nonexistent fourth check after the loop condition `low <= high` has already failed.

  - id: "ap-csa-1-s1-q21"
    questionNumber: 21
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Using Objects and Methods"
    skill: "Wrapper Classes, Autoboxing, and Unboxing"
    difficulty: "Medium"
    keyFormulas:
      - "Autoboxing converts a primitive `int` into an `Integer` object automatically when stored in an `ArrayList<Integer>`"
      - "Unboxing extracts the primitive `int` value from an `Integer` during arithmetic operations"
    heuristic: "Trace `ArrayList<Integer>` values step by step, updating elements cleanly whenever `set(index, val)` executes."
    actionStep: "Practice tracing `ArrayList<Integer>` expressions combining `get`, `set`, and integer arithmetic."
    prompt: |
      Consider the following code segment.

      ```java
      ArrayList<Integer> scores = new ArrayList<Integer>();
      scores.add(85);
      scores.add(92);
      scores.set(0, scores.get(0) + 5);
      int total = scores.get(0) + scores.get(1);
      System.out.println(scores.get(0) + ":" + total);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`85:177`"
      - id: "B"
        text: "`90:182`"
      - id: "C"
        text: "`90:177`"
      - id: "D"
        text: "`85:182`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `scores.get(0) + ":" + total` after updating index `0` in `scores`.

      :::trace
      == step: Update Index 0 with set()
      -- state: scores = [90, 92] | scores.get(0) = 90
      -- why: Unboxing scores.get(0) gives 85; adding 5 gives 90, and scores.set(0, 90) autoboxes and replaces index 0 in place.

      ```java
      // Initial: [85, 92]
      scores.set(0, 85 + 5);  // [90, 92]
      ```

      == step: Compute total and Print
      -- state: total = 182 | output = "90:182"
      -- why: Unboxing both elements and adding 90 + 92 produces 182, which prints as "90:182".

      ```java
      int total = 90 + 92;    // 182
      // scores.get(0) + ":" + total -> "90:182"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `85:177`:** *Unupdated Element Trap.* Ignores `scores.set(0, scores.get(0) + 5)` and uses the original `[85, 92]` values.
      * **(B) `90:182`:** **Correct.** Index `0` updates to `90`, `total` is `90 + 92 = 182`, and the output is `90:182`.
      * **(C) `90:177`:** *Stale Sum Trap.* Updates `scores.get(0)` to `90` for printing but adds `85 + 92` (`177`) for `total`.
      * **(D) `85:182`:** *Stale First Print Trap.* Computes `total = 182` using `90` but prints the old `85` for `scores.get(0)`.

  - id: "ap-csa-1-s1-q22"
    questionNumber: 22
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Conditional Branching, Else-If Chains, and Boundary Conditions"
    difficulty: "Easy"
    keyFormulas:
      - "In an `if / else if / else` chain, only the first branch whose condition evaluates to `true` executes"
      - "Inclusive comparisons (`>=`) capture exact boundary values in the first matching branch"
    heuristic: "Test each input from top to bottom and stop at the first `true` condition."
    actionStep: "Practice tracing multi-branch `if / else if / else` chains on boundary inputs."
    stimulus: |
      Consider the following method.

      ```java
      public static String classifyLoad(int activeTasks)
      {
          if (activeTasks >= 12)
          {
              return "OVERLOAD";
          }
          else if (activeTasks >= 6)
          {
              return "HIGH";
          }
          else if (activeTasks >= 1)
          {
              return "NORMAL";
          }
          else
          {
              return "IDLE";
          }
      }
      ```
    prompt: |
      Suppose the method is called four times with arguments `12`, `6`, `3`, and `1`. How many of those calls return `"NORMAL"`?
    options:
      - id: "A"
        text: "`0`"
      - id: "B"
        text: "`1`"
      - id: "C"
        text: "`2`"
      - id: "D"
        text: "`3`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine how many of `classifyLoad(12)`, `classifyLoad(6)`, `classifyLoad(3)`, and `classifyLoad(1)` return `"NORMAL"`.

      :::trace
      == step: Evaluate First Two Calls (12 and 6)
      -- state: classifyLoad(12) -> "OVERLOAD" | classifyLoad(6) -> "HIGH"
      -- why: An if / else if / else chain returns from the first branch whose condition evaluates to true.

      ```java
      classifyLoad(12);  // 12 >= 12 is true  -> "OVERLOAD"
      classifyLoad(6);   // 6 >= 12 false; 6 >= 6 is true -> "HIGH"
      ```

      == step: Evaluate Remaining Calls (3 and 1)
      -- state: classifyLoad(3) -> "NORMAL" | classifyLoad(1) -> "NORMAL" | count = 2
      -- why: Both 3 and 1 fail >= 12 and >= 6, then satisfy activeTasks >= 1 (inclusive) to return "NORMAL".

      ```java
      classifyLoad(3);   // 3 >= 1 is true  -> "NORMAL" (match #1)
      classifyLoad(1);   // 1 >= 1 is true  -> "NORMAL" (match #2)
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `0`:** *Fall-Through Misread Trap.* Assumes none of the test inputs reach `"NORMAL"`.
      * **(B) `1`:** *Strict `> 1` Boundary Trap.* Excludes `1` even though the condition uses inclusive `activeTasks >= 1`.
      * **(C) `2`:** **Correct.** Exactly two calls—`classifyLoad(3)` and `classifyLoad(1)`—return `"NORMAL"`.
      * **(D) `3`:** *Strict `> 6` Boundary Trap.* Assumes `6` fails `activeTasks >= 6` and falls through to `"NORMAL"`.

  - id: "ap-csa-1-s1-q23"
    questionNumber: 23
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Collections"
    skill: "2D Array Conditional Updates and Diagonal Summation"
    difficulty: "Medium"
    keyFormulas:
      - "A 2D array `grid` has valid row indices `0 .. grid.length - 1` and column indices `0 .. grid[r].length - 1`"
      - "In-place updates (`grid[r][c] += 2`) take effect immediately before subsequent reads in the same pass"
    heuristic: "Trace row by row (`r`) and column by column (`c`), updating even values before checking `r == c`."
    actionStep: "Practice tracing 2D array loops that mutate cells conditionally and accumulate diagonal entries."
    stimulus: |
      Consider the following code segment.

      ```java
      int[][] grid = {
          {3, 8, 2},
          {6, 1, 7},
          {4, 5, 4}
      };
      int sum = 0;

      for (int r = 0; r < grid.length; r++)
      {
          for (int c = 0; c < grid[r].length; c++)
          {
              if (grid[r][c] % 2 == 0)
              {
                  grid[r][c] += 2;
              }
              if (r == c)
              {
                  sum += grid[r][c];
              }
          }
      }

      System.out.println(sum);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`6`"
      - id: "B"
        text: "`8`"
      - id: "C"
        text: "`10`"
      - id: "D"
        text: "`12`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the value of `sum` printed after adding `2` to every even entry in `grid` and adding `grid[r][c]` to `sum` whenever `r == c`.

      :::trace
      == step: Trace Main Diagonal Cells (0, 0), (1, 1), and (2, 2)
      -- state: (0,0) -> 3 | (1,1) -> 1 | (2,2) -> 4 + 2 = 6 | sum = 10
      -- why: In-place updates (grid[r][c] += 2) run immediately before if (r == c), so cell (2, 2) becomes 6 before being added to sum.

      | Cell `(r, c)` | Initial Value | Even (`% 2 == 0`)? | After Update | `r == c`? | `sum` After Cell |
      | :---: | :---: | :---: | :---: | :---: | :---: |
      | `(0, 0)` | `3` | `false` | `3` | `true` | `0 + 3 = 3` |
      | `(1, 1)` | `1` | `false` | `1` | `true` | `3 + 1 = 4` |
      | `(2, 2)` | `4` | `true` | `6` | `true` | `4 + 6 = 10` |

      == step: Print Final sum
      -- state: sum = 10 | output = "10"
      -- why: Off-diagonal cells (r != c) may change in place, but only main-diagonal cells where r == c are added to sum.

      ```java
      System.out.println(sum);  // prints 10
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `6`:** *Missing Diagonal Entry Trap.* Sums only two of the three main-diagonal cells.
      * **(B) `8`:** *Pre-Update Diagonal Trap.* Sums the original diagonal values (`3 + 1 + 4 = 8`) before adding `2` to `grid[2][2]`.
      * **(C) `10`:** **Correct.** Cell `(2, 2)` updates from `4` to `6`, giving `3 + 1 + 6 = 10`.
      * **(D) `12`:** *Extra Increment Trap.* Adds `2` to an odd diagonal entry or adds an extra cell into `sum`.

  - id: "ap-csa-1-s1-q24"
    questionNumber: 24
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Class Creation"
    skill: "Method Signatures, Return Values, and Object State"
    difficulty: "Medium"
    keyFormulas:
      - "A `void` method modifies object state without returning a value"
      - "A non-`void` method returns a value matching its declared return type"
    heuristic: "Trace every mutator call on the object's fields first, then evaluate accessor/query calls."
    actionStep: "Practice tracing classes that combine guarded mutators with boolean and integer query methods."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class StepCounter
      {
          private int steps;
          private int goal;

          public StepCounter(int targetGoal)
          {
              steps = 0;
              goal = targetGoal;
          }

          public void addSteps(int count)
          {
              if (count > 0)
              {
                  steps += count;
              }
          }

          public boolean goalReached()
          {
              return steps >= goal;
          }

          public int stepsRemaining()
          {
              if (steps >= goal)
              {
                  return 0;
              }
              return goal - steps;
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      StepCounter walk = new StepCounter(5000);
      walk.addSteps(1800);
      walk.addSteps(-200);
      walk.addSteps(2200);
      System.out.println(walk.goalReached() + ":" + walk.stepsRemaining());
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`true:0`"
      - id: "B"
        text: "`false:1000`"
      - id: "C"
        text: "`false:1200`"
      - id: "D"
        text: "`true:1000`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `walk.goalReached() + ":" + walk.stepsRemaining()` after constructing `walk` with goal `5000` and calling `addSteps` with `1800`, `-200`, and `2200`.

      :::trace
      == step: Apply addSteps Calls with Guard (count > 0)
      -- state: steps = 4000 | goal = 5000
      -- why: Positive step counts add to steps, while -200 fails count > 0 and is ignored without subtracting.

      ```java
      // Initial: steps = 0, goal = 5000
      walk.addSteps(1800);  // 1800 > 0 true  -> steps = 1800
      walk.addSteps(-200);  // -200 > 0 false -> ignored (steps = 1800)
      walk.addSteps(2200);  // 2200 > 0 true  -> steps = 4000
      ```

      == step: Evaluate goalReached() and stepsRemaining()
      -- state: goalReached() = false | stepsRemaining() = 1000 | output = "false:1000"
      -- why: Because 4000 >= 5000 is false, goalReached() returns false and stepsRemaining() returns 5000 - 4000 = 1000.

      ```java
      walk.goalReached();     // 4000 >= 5000 -> false
      walk.stepsRemaining();  // 5000 - 4000  -> 1000
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `true:0`:** *Goal Reached Assumption Trap.* Assumes `steps` reaches `5000` even though `1800 + 2200 = 4000`.
      * **(B) `false:1000`:** **Correct.** `steps` is `4000` (`-200` ignored), so `goalReached()` is `false` and `5000 - 4000 = 1000` steps remain.
      * **(C) `false:1200`:** *Negative Input Subtracted Trap.* Subtracts `200` (`4000 - 200 = 3800` -> `1200` remaining) instead of ignoring non-positive `count <= 0`.
      * **(D) `true:1000`:** *Contradictory Status Trap.* Reports `goalReached()` as `true` while still showing `1000` steps remaining.

  - id: "ap-csa-1-s1-q25"
    questionNumber: 25
    questionType: "MC"
    layout: "single"
    correctAnswer: "B"
    domain: "Data Collections"
    skill: "ArrayList Insertion, Right-Shifting, and Index Tracking"
    difficulty: "Medium"
    keyFormulas:
      - "`list.add(index, obj)` inserts `obj` at `index` and shifts existing elements from `index` onward one slot right"
      - "Each insertion increases `list.size()` by `1`"
    heuristic: "Redraw the list indices after every `add(index, obj)` call so shifted positions stay accurate."
    actionStep: "Practice tracing sequences of `add(obj)` and `add(index, obj)` calls on `ArrayList`."
    prompt: |
      Consider the following code segment.

      ```java
      ArrayList<String> queue = new ArrayList<String>();
      queue.add("A");
      queue.add("B");
      queue.add(1, "C");
      queue.add(0, "D");
      System.out.println(queue.get(1) + "-" + queue.get(3));
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`C-B`"
      - id: "B"
        text: "`A-B`"
      - id: "C"
        text: "`D-C`"
      - id: "D"
        text: "`C-A`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the string printed by `queue.get(1) + "-" + queue.get(3)` after appending `"A"` and `"B"` and inserting `"C"` at index `1` and `"D"` at index `0`.

      :::trace
      == step: Trace Each add() Call and Right-Shift
      -- state: final queue = ["D", "A", "C", "B"] | size = 4
      -- why: add(index, obj) inserts at index and shifts existing elements from index onward one position right.

      | Operation | Resulting List |
      | :--- | :--- |
      | `add("A"); add("B");` | `["A", "B"]` |
      | `add(1, "C");` | `["A", "C", "B"]` |
      | `add(0, "D");` | `["D", "A", "C", "B"]` |

      == step: Read Indices 1 and 3 and Print
      -- state: queue.get(1) = "A" | queue.get(3) = "B" | output = "A-B"
      -- why: In ["D", "A", "C", "B"], index 1 holds "A" and index 3 holds "B".

      ```java
      queue.get(1); // "A"
      queue.get(3); // "B"
      // Prints "A-B"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `C-B`:** *Pre-Shift Index Trap.* Reads index `1` before `add(0, "D")` shifts `"A"` into index `1` and `"C"` into index `2`.
      * **(B) `A-B`:** **Correct.** The final list is `["D", "A", "C", "B"]`, so index `1` is `"A"` and index `3` is `"B"`.
      * **(C) `D-C`:** *Off-by-One Index Trap.* Reads indices `0` and `2` (`"D"` and `"C"`) instead of `1` and `3`.
      * **(D) `C-A`:** *Shift Direction Misread Trap.* Misplaces `"A"` and `"C"` after the insertion at index `0`.

  - id: "ap-csa-1-s1-q26"
    questionNumber: 26
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Short-Circuit Evaluation and Guard Conditions"
    difficulty: "Hard"
    keyFormulas:
      - "In `A && B`, if `A` is `false`, `B` is not evaluated (short-circuiting any side effect in `B`)"
      - "In `A || B`, if `A` is `true`, `B` is not evaluated"
    heuristic: "Evaluate the left operand first—if `&&` sees `false` or `||` sees `true`, skip the right operand completely."
    actionStep: "Practice tracing compound boolean expressions containing pre/post increments or method calls on the right side."
    stimulus: |
      Consider the following code segment.

      ```java
      int count = 0;
      int x = 5;
      int y = 12;

      if (x > 10 && (++count > 0))
      {
          y += 3;
      }

      if (y >= 12 || (++count > 0))
      {
          x += 2;
      }

      System.out.println(x + ":" + y + ":" + count);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`7:12:2`"
      - id: "B"
        text: "`7:15:1`"
      - id: "C"
        text: "`7:12:0`"
      - id: "D"
        text: "`5:12:0`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the values of `x`, `y`, and `count` printed after two `if` statements that can short-circuit `++count > 0`.

      :::trace
      == step: Trace First if (x > 10 && (++count > 0))
      -- state: x = 5 | y = 12 | count = 0
      -- why: Because x > 10 (5 > 10) is false, Java short-circuits && and never evaluates ++count > 0; y stays 12.

      ```java
      // 5 > 10 is false -> short-circuits &&
      // ++count is skipped (count remains 0)
      // y += 3 is skipped (y remains 12)
      ```

      == step: Trace Second if (y >= 12 || (++count > 0)) and Print
      -- state: x = 7 | y = 12 | count = 0 | output = "7:12:0"
      -- why: Because y >= 12 (12 >= 12) is true, Java short-circuits || and skips ++count > 0; x += 2 updates x to 7.

      ```java
      // 12 >= 12 is true -> short-circuits ||
      // ++count is skipped (count remains 0)
      x += 2;  // 5 + 2 = 7
      // Prints "7:12:0"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `7:12:2`:** *No Short-Circuit Trap.* Evaluates both `++count` operands despite short-circuiting in `&&` and `||`.
      * **(B) `7:15:1`:** *False-Branch Execution Trap.* Runs `y += 3` from the first `if` or evaluates one `++count` expression.
      * **(C) `7:12:0`:** **Correct.** Both `++count` expressions are short-circuited (`count == 0`), `y` stays `12`, and `x` becomes `7`.
      * **(D) `5:12:0`:** *Second-Body Skipped Trap.* Forgets that `y >= 12` is `true`, so `x += 2` executes and changes `x` to `7`.

  - id: "ap-csa-1-s1-q27"
    questionNumber: 27
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Class Creation"
    skill: "Method Overloading and Signature Resolution"
    difficulty: "Medium"
    keyFormulas:
      - "Overloaded methods share a name in the same class but have different parameter lists (count, order, or types)"
      - "An `int` argument widens to `double` if no exact `int` signature matches"
    heuristic: "Match argument count and types left-to-right against every overloaded method header."
    actionStep: "Practice resolving overloaded method calls with mixed `int` and `double` arguments."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class FeeCalculator
      {
          public double computeFee(double baseAmount)
          {
              return baseAmount * 1.05;
          }

          public double computeFee(double baseAmount, double discountRate)
          {
              return baseAmount * (1.0 - discountRate) * 1.05;
          }

          public double computeFee(int baseAmount, int flatFee)
          {
              return baseAmount + flatFee;
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      FeeCalculator calc = new FeeCalculator();
      double first = calc.computeFee(100, 15);
      double second = calc.computeFee(100, 0.20);
      System.out.println(first + ":" + second);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`115.0:105.0`"
      - id: "B"
        text: "`115.0:84.0`"
      - id: "C"
        text: "`105.0:84.0`"
      - id: "D"
        text: "`115.0:126.0`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `first + ":" + second` after calling `calc.computeFee(100, 15)` and `calc.computeFee(100, 0.20)`.

      :::trace
      == step: Resolve first = calc.computeFee(100, 15)
      -- state: overload: (int, int) | return = 115 -> first = 115.0
      -- why: Both arguments are int literals (100 and 15), so Java matches computeFee(int, int) directly and widens 115 to double.

      ```java
      // Arguments: 100 (int), 15 (int) -> matches (int, int)
      100 + 15;          // 115 -> widened to 115.0
      ```

      == step: Resolve second = calc.computeFee(100, 0.20) and Print
      -- state: overload: (double, double) | return = 84.0 | output = "115.0:84.0"
      -- why: Because 0.20 is a double, Java widens 100 to 100.0 and calls computeFee(double, double), computing 100.0 * 0.80 * 1.05 = 84.0.

      ```java
      // Arguments: 100 (widens to 100.0), 0.20 (double)
      100.0 * (1.0 - 0.20) * 1.05;  // 84.0
      // Prints "115.0:84.0"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `115.0:105.0`:** *Discount Rate Omission Trap.* Computes `100.0 * 1.05` (`105.0`) without applying the `(1.0 - 0.20)` discount factor.
      * **(B) `115.0:84.0`:** **Correct.** `(100, 15)` hits `(int, int)` for `115.0`, and `(100, 0.20)` hits `(double, double)` for `84.0`.
      * **(C) `105.0:84.0`:** *Wrong Overload for first Trap.* Uses the single-argument `double` method (`105.0`) instead of `computeFee(int, int)`.
      * **(D) `115.0:126.0`:** *Discount Sign Flip Trap.* Adds `0.20` (`1.20`) instead of subtracting `0.20` (`0.80`) inside `1.0 - discountRate`.

  - id: "ap-csa-1-s1-q28"
    questionNumber: 28
    questionType: "MC"
    layout: "split"
    correctAnswer: "D"
    domain: "Selection and Iteration"
    skill: "Nested If-Else Logic and Boundary Conditions"
    difficulty: "Medium"
    keyFormulas:
      - "An `else` pairs with the nearest unmatched `if` that is not already closed by a brace or an earlier `else`"
      - "Always check curly braces `{}` and boundary operators (`>=` vs. `>`) when tracing nested `if / else` blocks"
    heuristic: "Trace the outer `if / else` decision first, then enter the inner `if / else` only when the outer condition is `true`."
    actionStep: "Practice tracing nested `if / else` statements on boundary inputs (`0`, negative values, and exact thresholds)."
    stimulus: |
      Consider the following method.

      ```java
      public static int adjustRate(int base, int bonus)
      {
          int result = base;
          if (base >= 20)
          {
              if (bonus > 0)
              {
                  result += bonus;
              }
              else
              {
                  result -= 2;
              }
          }
          else if (bonus >= 5)
          {
              result += 5;
          }
          return result;
      }
      ```
    prompt: |
      Suppose `adjustRate(15, 5)` and `adjustRate(20, 0)` are called. What values are returned, in order?
    options:
      - id: "A"
        text: "`15` and `20`"
      - id: "B"
        text: "`20` and `20`"
      - id: "C"
        text: "`15` and `18`"
      - id: "D"
        text: "`20` and `18`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the return values of `adjustRate(15, 5)` and `adjustRate(20, 0)`, in order, across nested `if / else` and `else if` branches.

      :::trace
      == step: Trace adjustRate(15, 5)
      -- state: base = 15 | bonus = 5 | result = 20
      -- why: 15 >= 20 is false, so the inner block is skipped; else if (bonus >= 5) is true and adds 5 to 15.

      ```java
      int result = 15;
      // 15 >= 20 -> false (skips inner if/else)
      // 5 >= 5 -> true
      result += 5;  // 15 + 5 = 20 -> returns 20
      ```

      == step: Trace adjustRate(20, 0)
      -- state: base = 20 | bonus = 0 | result = 18
      -- why: 20 >= 20 is true, entering the outer if; 0 > 0 is false, so its else runs result -= 2 (and skips else if).

      ```java
      int result = 20;
      // 20 >= 20 -> true (enters outer if)
      // 0 > 0 -> false (enters inner else)
      result -= 2;  // 20 - 2 = 18 -> returns 18
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `15` and `20`:** *Skipped `else if` & Unadjusted Inner `else` Trap.* Misses `5 >= 5` on the first call and omits `result -= 2` on the second call.
      * **(B) `20` and `20`:** *Missing Inner `else` Decrement Trap.* Gets `20` for `(15, 5)` but forgets `result -= 2` when `bonus == 0` on `(20, 0)`.
      * **(C) `15` and `18`:** *Missed `else if` Match Trap.* Gets `18` for `(20, 0)` but misses `bonus >= 5` on `(15, 5)`.
      * **(D) `20` and `18`:** **Correct.** `adjustRate(15, 5)` returns `20` via `else if (bonus >= 5)`, and `adjustRate(20, 0)` returns `18` via the inner `else`.

  - id: "ap-csa-1-s1-q29"
    questionNumber: 29
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Collections"
    skill: "ArrayList Replacement with set() and Conditional Counting"
    difficulty: "Medium"
    keyFormulas:
      - "`list.set(index, newObj)` replaces the element at `index` in place without changing `list.size()`"
      - "Unlike `add(index, obj)` or `remove(index)`, `set` does not shift neighboring elements"
    heuristic: "Verify whether an `ArrayList` call is `set` (in-place replacement) or `add`/`remove` (index-shifting)."
    actionStep: "Practice tracing `ArrayList<String>` loops that update elements with `set`."
    stimulus: |
      Consider the following code segment.

      ```java
      ArrayList<String> status = new ArrayList<String>();
      status.add("pending");
      status.add("ready");
      status.add("pending");
      status.add("done");

      int updated = 0;
      for (int i = 0; i < status.size(); i++)
      {
          if (status.get(i).equals("pending"))
          {
              status.set(i, "active");
              updated++;
          }
      }

      System.out.println(updated + ":" + status.get(2) + ":" + status.size());
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`1:pending:4`"
      - id: "B"
        text: "`2:pending:4`"
      - id: "C"
        text: "`2:active:4`"
      - id: "D"
        text: "`2:active:6`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `updated + ":" + status.get(2) + ":" + status.size()` after replacing `"pending"` with `"active"`.

      :::trace
      == step: Replace "pending" Elements In Place with set()
      -- state: updated = 2 | status = ["active", "ready", "active", "done"] | size = 4
      -- why: set(i, "active") overwrites matching entries at indices 0 and 2 in place without shifting elements or changing size().

      ```java
      // Initial: ["pending", "ready", "pending", "done"] (size = 4)
      // i = 0: matches "pending" -> set(0, "active"), updated = 1
      // i = 2: matches "pending" -> set(2, "active"), updated = 2
      ```

      == step: Read status.get(2), status.size(), and Print
      -- state: updated = 2 | status.get(2) = "active" | size = 4 | output = "2:active:4"
      -- why: Index 2 was updated to "active", and size remains 4.

      ```java
      // updated + ":" + status.get(2) + ":" + status.size()
      // -> "2:active:4"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `1:pending:4`:** *Single-Match Trap.* Misses the second `"pending"` element at index `2`.
      * **(B) `2:pending:4`:** *Stale Element Trap.* Counts `2` updates accurately but reads the pre-replacement value `"pending"` at index `2`.
      * **(C) `2:active:4`:** **Correct.** Two `"pending"` items become `"active"` in place, `status.get(2)` is `"active"`, and `size()` stays `4`.
      * **(D) `2:active:6`:** *Size-Inflation Trap.* Treats `set` like `add` and increases `size()` from `4` to `6`.

  - id: "ap-csa-1-s1-q30"
    questionNumber: 30
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "Selection and Iteration"
    skill: "Nested Iteration and Dependent Loop Bounds"
    difficulty: "Hard"
    keyFormulas:
      - "Evaluate the inner loop bounds separately for each value of the outer loop variable"
      - "A `for (int j = 0; j < i; j++)` loop executes `i` times for each `i`"
    heuristic: "Sum the inner-loop contribution row by row for `i = 1, 2, 3, 4`."
    actionStep: "Practice tracing dependent nested loops where the inner body uses both `i` and `j`."
    prompt: |
      Consider the following code segment.

      ```java
      int total = 0;
      for (int i = 1; i <= 4; i++)
      {
          for (int j = 0; j < i; j++)
          {
              total += (i - j);
          }
      }
      System.out.println(total);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`10`"
      - id: "B"
        text: "`15`"
      - id: "C"
        text: "`20`"
      - id: "D"
        text: "`30`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the final value of `total` printed after adding `i - j` across all outer `i` (`1..4`) and inner `j` (`0 < i`).

      :::trace
      == step: Evaluate Inner Sums for Each Outer Value i = 1..4
      -- state: i=1: 1 | i=2: 3 | i=3: 6 | i=4: 10
      -- why: For a fixed i, j runs 0, 1, ..., i - 1, adding (i - 0) + (i - 1) + ... + 1.

      | Outer `i` | Inner `j` Values | Terms `i - j` Added | Row Contribution |
      | :---: | :---: | :--- | :---: |
      | `1` | `0` | `1 - 0` | `1` |
      | `2` | `0, 1` | `(2 - 0) + (2 - 1) = 2 + 1` | `3` |
      | `3` | `0, 1, 2` | `(3 - 0) + (3 - 1) + (3 - 2) = 3 + 2 + 1` | `6` |
      | `4` | `0, 1, 2, 3` | `4 + 3 + 2 + 1` | `10` |

      == step: Sum All Row Contributions and Print
      -- state: total = 1 + 3 + 6 + 10 = 20 | output = "20"
      -- why: Combine the four row totals to get the final accumulated value of total.

      ```java
      int total = 1 + 3 + 6 + 10;  // 20
      System.out.println(total);   // prints 20
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `10`:** *Inner Iteration Count Trap.* Counts how many times the inner loop runs (`1 + 2 + 3 + 4 = 10`) instead of summing `i - j`.
      * **(B) `15`:** *Partial Sum Trap.* Drops one inner pass or miscalculates one of the row totals.
      * **(C) `20`:** **Correct.** Summing `i - j` across `i = 1..4` yields `1 + 3 + 6 + 10 = 20`.
      * **(D) `30`:** *Over-Accumulation Trap.* Double-counts or over-sums terms inside the nested loops.

  - id: "ap-csa-1-s1-q31"
    questionNumber: 31
    questionType: "MC"
    layout: "single"
    correctAnswer: "A"
    domain: "Using Objects and Methods"
    skill: "String Immutability, substring(), and indexOf()"
    difficulty: "Medium"
    keyFormulas:
      - "`String` objects are immutable—calling `code.substring(...)` without assigning the result leaves `code` unchanged"
      - "`str.indexOf(target, fromIndex)` returns the first index `>= fromIndex` where `target` occurs, or `-1` if absent"
    heuristic: "Map character indices first and check the second argument of `indexOf(str, fromIndex)`."
    actionStep: "Practice tracing `String` expressions that combine `substring` and two-argument `indexOf`."
    prompt: |
      Consider the following code segment.

      ```java
      String code = "AP-CSA-2026";
      code.substring(3, 6);
      String slice = code.substring(3, 6);
      int dashPos = code.indexOf("-", 4);
      System.out.println(slice + ":" + dashPos);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`CSA:6`"
      - id: "B"
        text: "`CSA:2`"
      - id: "C"
        text: "`-CS:6`"
      - id: "D"
        text: "`CSA-:6`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the output printed by `slice + ":" + dashPos` for `code = "AP-CSA-2026"`.

      :::trace
      == step: Map Indices and Trace substring(3, 6)
      -- state: slice = "CSA" | code unchanged = "AP-CSA-2026"
      -- why: String is immutable so line 2's unused substring call has no effect; substring(3, 6) extracts indices 3, 4, and 5 ("CSA").

      | Index | `0` | `1` | `2` | `3` | `4` | `5` | `6` | `7` | `8` | `9` | `10` |
      | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
      | **Char** | `'A'` | `'P'` | `'-'` | `'C'` | `'S'` | `'A'` | `'-'` | `'2'` | `'0'` | `'2'` | `'6'` |

      ```java
      code.substring(3, 6);        // discarded; code is immutable
      String slice = code.substring(3, 6); // "CSA" (indices 3, 4, 5)
      ```

      == step: Evaluate indexOf("-", 4) and Print
      -- state: dashPos = 6 | slice = "CSA" | output = "CSA:6"
      -- why: Starting the search at index 4 skips the '-' at index 2 and finds the next '-' at index 6.

      ```java
      int dashPos = code.indexOf("-", 4); // 6 (skips index 2)
      // slice + ":" + dashPos -> "CSA:6"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `CSA:6`:** **Correct.** `slice` is `"CSA"` and the first `"-"` at index `>= 4` is at index `6`.
      * **(B) `CSA:2`:** *First-Occurrence `indexOf` Trap.* Ignores the starting index `4` and returns the earlier `"-"` at index `2`.
      * **(C) `-CS:6`:** *Off-by-One Substring Start Trap.* Begins slicing at index `2` instead of index `3`.
      * **(D) `CSA-:6`:** *Inclusive End-Index Trap.* Treats `6` in `substring(3, 6)` as inclusive and grabs the `"-"` at index `6`.

  - id: "ap-csa-1-s1-q32"
    questionNumber: 32
    questionType: "MC"
    layout: "split"
    correctAnswer: "D"
    domain: "Data Collections"
    skill: "2D Array Conditional Aggregation and Loop Bounds"
    difficulty: "Medium"
    keyFormulas:
      - "In a conditional 2D array traversal, check every element `grid[r][c]` against all parts of a compound `&&` guard"
      - "Update both counter and accumulator inside the matching `if` branch"
    heuristic: "Scan row by row and circle every cell that passes both `>= 10` and `% 2 == 0`."
    actionStep: "Practice tracing 2D array loops that filter cells using compound conditions."
    stimulus: |
      Consider the following code segment.

      ```java
      int[][] scores = {
          {12, 7, 19, 4},
          {8, 15, 14, 11},
          {20, 3, 9, 14}
      };
      int count = 0;
      int total = 0;

      for (int r = 0; r < scores.length; r++)
      {
          for (int c = 0; c < scores[r].length; c++)
          {
              if (scores[r][c] >= 10 && scores[r][c] % 2 == 0)
              {
                  count++;
                  total += scores[r][c];
              }
          }
      }

      System.out.println(count + ":" + total);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`3:46`"
      - id: "B"
        text: "`4:46`"
      - id: "C"
        text: "`3:60`"
      - id: "D"
        text: "`4:60`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine `count` and `total` printed for elements in `scores` that satisfy both `scores[r][c] >= 10` and `scores[r][c] % 2 == 0`.

      :::trace
      == step: Scan Rows 0, 1, and 2 for Even Values >= 10
      -- state: row 0: [12] | row 1: [14] | row 2: [20, 14]
      -- why: Both conditions in >= 10 && % 2 == 0 must be true for a cell to increment count and add to total.

      | Row `r` | Qualifying Cells (`>= 10` and even) | `count` | `total` |
      | :---: | :--- | :---: | :---: |
      | `0` | `12` (at `col 0`) | `1` | `12` |
      | `1` | `14` (at `col 2`) | `2` | `12 + 14 = 26` |
      | `2` | `20` (at `col 0`), `14` (at `col 3`) | `4` | `26 + 20 + 14 = 60` |

      == step: Print Formatted Summary
      -- state: count = 4 | total = 60 | output = "4:60"
      -- why: Concatenate count, ":", and total in order after all rows finish.

      ```java
      System.out.println(count + ":" + total);  // "4:60"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `3:46`:** *Missed Match Trap.* Overlooks one qualifying even value (`>= 10`), such as `14` in row `1` or row `2`.
      * **(B) `4:46`:** *Count-Without-Sum Trap.* Increments `count` to `4` properly but forgets to add one `14` into `total`.
      * **(C) `3:60`:** *Sum-Without-Count Trap.* Accumulates all four matching values (`60`) but leaves `count` at `3`.
      * **(D) `4:60`:** **Correct.** Four cells (`12`, `14`, `20`, `14`) match both guards and sum to `60`.

  - id: "ap-csa-1-s1-q33"
    questionNumber: 33
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Selection and Iteration"
    skill: "While Loops, State Flags, and Termination Conditions"
    difficulty: "Easy"
    keyFormulas:
      - "A `while (condition)` loop checks `condition` before each pass—if a boolean flag becomes `false`, the next loop header check exits"
      - "Track all variables updated inside the loop body on every pass"
    heuristic: "Write the state of `cycles`, `energy`, and `active` at the end of each pass until `active && energy > 0` becomes `false`."
    actionStep: "Practice tracing `while` loops controlled by both a numeric threshold and a boolean flag."
    stimulus: |
      Consider the following code segment.

      ```java
      int energy = 10;
      int cycles = 0;
      boolean active = true;

      while (active && energy > 0)
      {
          cycles++;
          energy -= 4;
          if (energy <= 3)
          {
              active = false;
          }
      }

      System.out.println(cycles + ":" + energy);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`1:6`"
      - id: "B"
        text: "`2:2`"
      - id: "C"
        text: "`3:-2`"
      - id: "D"
        text: "`2:6`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the values of `cycles` and `energy` printed when `while (active && energy > 0)` terminates.

      :::trace
      == step: Pass 1 and Pass 2
      -- state: after Pass 1: cycles = 1, energy = 6, active = true | after Pass 2: cycles = 2, energy = 2, active = false
      -- why: Pass 1 leaves energy = 6 (> 3), so active stays true; Pass 2 reduces energy to 2 (<= 3), setting active = false.

      ```java
      // Pass 1: cycles -> 1, energy -> 6 (6 <= 3 is false)
      // Pass 2: cycles -> 2, energy -> 2 (2 <= 3 is true -> active = false)
      ```

      == step: Loop Header Check and Exit
      -- state: cycles = 2 | energy = 2 | active = false | output = "2:2"
      -- why: At the start of pass 3, active && energy > 0 is false, so the loop exits immediately and prints "2:2".

      ```java
      // Next check: active && energy > 0 -> false && true -> false
      // Exits loop and prints "2:2"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `1:6`:** *Single-Pass Trap.* Stops after pass 1 even though `active` is `true` and `energy` (`6`) is greater than `0`.
      * **(B) `2:2`:** **Correct.** Two passes execute (`cycles = 2`, `energy = 2`) before `active` becomes `false` and exits the loop.
      * **(C) `3:-2`:** *Flag-Ignored Trap.* Runs a third pass even though `active` became `false` at the end of pass 2.
      * **(D) `2:6`:** *Stale Energy Trap.* Uses pass 1's `energy` (`6`) instead of pass 2's updated `energy` (`2`).
  - id: "ap-csa-1-s1-q34"
    questionNumber: 34
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Class Creation"
    skill: "Object Reference Aliasing and Instance Mutation"
    difficulty: "Medium"
    keyFormulas:
      - "Assigning `Meter m2 = m1;` copies the object reference so both variables point to the same instance"
      - "Calling a mutator through either alias mutates that shared object for both variables"
    heuristic: "Draw one object box per `new` keyword and point every alias variable at that box."
    actionStep: "Practice tracing reference aliasing vs. independent `new` object creation."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class Meter
      {
          private int reading;

          public Meter(int reading)
          {
              this.reading = reading;
          }

          public void adjust(int delta)
          {
              reading += delta;
          }

          public int getReading()
          {
              return reading;
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      Meter m1 = new Meter(50);
      Meter m2 = m1;
      Meter m3 = new Meter(50);

      m2.adjust(15);
      m3.adjust(-10);

      System.out.println(m1.getReading() + ":" + m2.getReading() + ":" + m3.getReading());
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`50:65:40`"
      - id: "B"
        text: "`65:50:40`"
      - id: "C"
        text: "`65:65:40`"
      - id: "D"
        text: "`55:55:40`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the three readings printed by `m1.getReading() + ":" + m2.getReading() + ":" + m3.getReading()` after aliasing `m2 = m1`, creating `m3`, and calling `adjust(...)`.

      :::trace
      == step: Allocate Objects and Alias References
      -- state: Obj#1 (reading = 50) <- m1, m2 | Obj#2 (reading = 50) <- m3
      -- why: m2 = m1 copies the reference to Obj#1 (not a new object), whereas new Meter(50) allocates a separate Obj#2 for m3.

      | Reference | Target Object | Current `reading` |
      | :--- | :---: | :---: |
      | `m1` | `Obj #1` | `50` |
      | `m2` | `Obj #1` *(alias)* | `50` |
      | `m3` | `Obj #2` | `50` |

      == step: Mutate via m2.adjust(15) and m3.adjust(-10)
      -- state: Obj#1 reading = 65 (m1, m2) | Obj#2 reading = 40 (m3)
      -- why: Calling adjust(15) through m2 mutates shared Obj#1 to 65 (visible through both m1 and m2), while adjust(-10) through m3 only changes Obj#2 to 40.

      ```java
      m2.adjust(15);  // Obj #1: 50 + 15 -> 65 (affects m1 and m2)
      m3.adjust(-10); // Obj #2: 50 - 10 -> 40 (affects only m3)
      ```

      == step: Read and Concatenate Outputs
      -- state: m1 -> 65 | m2 -> 65 | m3 -> 40
      -- why: Each getReading() call reads its target object's final reading field and joins the values with colons.

      ```java
      m1.getReading() + ":" + m2.getReading() + ":" + m3.getReading(); // "65:65:40"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `50:65:40`:** *Aliasing Ignored Trap.* Treats `m1` and `m2` as independent objects so `m1` stays at `50`.
      * **(B) `65:50:40`:** *Reversed Alias Trap.* Updates `m1` to `65` while leaving `m2` at `50`.
      * **(C) `65:65:40`:** **Correct.** `m1` and `m2` share `Obj #1` (`65`), while `m3` owns `Obj #2` (`40`).
      * **(D) `55:55:40`:** *Combined Delta Trap.* Applies both `+15` and `-10` to `Obj #1` instead of applying `-10` to `m3`.

  - id: "ap-csa-1-s1-q35"
    questionNumber: 35
    questionType: "MC"
    layout: "single"
    correctAnswer: "A"
    domain: "Using Objects and Methods"
    skill: "Math Methods, Integer Division, and String Concatenation"
    difficulty: "Medium"
    keyFormulas:
      - "`Math.max(a, b)` and `Math.min(a, b)` return the larger or smaller of two numeric values of matching type"
      - "In `String` concatenation (`\"\" + expr`), expressions evaluate left-to-right; parentheses force numeric addition before concatenation"
    heuristic: "Evaluate `Math.min`/`Math.max` and parenthesized arithmetic first, then read left-to-right to see where `String` concatenation begins."
    actionStep: "Practice tracing expressions that combine `Math` static methods, division/remainder, and string concatenation."
    prompt: |
      Consider the following code segment.

      ```java
      int base = Math.max(9, 14);
      int trim = Math.min(base - 4, 8);
      String label = "VAL:" + (trim + base / 3);
      System.out.println(label);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`VAL:12`"
      - id: "B"
        text: "`VAL:12.666666666666666`"
      - id: "C"
        text: "`VAL:84`"
      - id: "D"
        text: "`VAL:13`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the string printed for `label` after computing `base`, `trim`, and `"VAL:" + (trim + base / 3)`.

      :::trace
      == step: Evaluate base and trim with Math.max and Math.min
      -- state: base = 14 | base - 4 = 10 | trim = 8
      -- why: Math.max(9, 14) returns 14; Math.min(10, 8) selects the smaller value, 8.

      ```java
      int base = Math.max(9, 14);      // 14
      int trim = Math.min(base - 4, 8); // min(10, 8) -> 8
      ```

      == step: Evaluate (trim + base / 3) and Concatenate
      -- state: 14 / 3 = 4 (int) | 8 + 4 = 12 | label = "VAL:12"
      -- why: Integer division 14 / 3 truncates to 4, parentheses add 8 + 4 = 12 numerically first, and then "VAL:" concatenates with 12.

      ```java
      14 / 3;                     // 4 (int division truncates)
      trim + (base / 3);          // 8 + 4 = 12
      String label = "VAL:" + 12; // "VAL:12"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `VAL:12`:** **Correct.** `base` is `14`, `trim` is `8`, `14 / 3` truncates to `4`, and `8 + 4 = 12`.
      * **(B) `VAL:12.666666666666666`:** *Floating-Point Division Trap.* Computes `14 / 3` as a `double` instead of truncating `int / int` to `4`.
      * **(C) `VAL:84`:** *String Concatenation Instead of Addition Trap.* Concatenates `"8"` and `"4"` instead of adding `8 + 4` inside the parentheses.
      * **(D) `VAL:13`:** *Rounding Instead of Truncation Trap.* Rounds `14 / 3` (`4.666...`) up to `5` (`8 + 5 = 13`) instead of truncating to `4`.

  - id: "ap-csa-1-s1-q36"
    questionNumber: 36
    questionType: "MC"
    layout: "split"
    correctAnswer: "D"
    domain: "Data Collections"
    skill: "Linear Search, Tie-Breaking, and Index Tracking"
    difficulty: "Easy"
    keyFormulas:
      - "Using strict `>` (`arr[i] > arr[peakIdx]`) when finding a maximum retains the index of the **first** occurrence on ties"
      - "Using `>=` updates the index to the **last** occurrence on ties"
    heuristic: "Check whether the comparison uses strict `>` or `>=` whenever duplicate peak values appear."
    actionStep: "Practice tracing linear maximum/minimum index scans on arrays containing duplicate values."
    stimulus: |
      Consider the following method.

      ```java
      public static int indexOfPeak(int[] levels)
      {
          int peakIdx = 0;
          for (int i = 1; i < levels.length; i++)
          {
              if (levels[i] > levels[peakIdx])
              {
                  peakIdx = i;
              }
          }
          return peakIdx;
      }
      ```
    prompt: |
      Suppose `int[] signal = {14, 28, 19, 28, 11};` is passed into `indexOfPeak(signal)`. What value is returned?
    options:
      - id: "A"
        text: "`0`"
      - id: "B"
        text: "`2`"
      - id: "C"
        text: "`3`"
      - id: "D"
        text: "`1`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the index returned by `indexOfPeak(signal)` for `signal = {14, 28, 19, 28, 11}`.

      :::trace
      == step: Scan Indices 1..4 Using Strict Greater-Than (>)
      -- state: i=1: peakIdx=1 (28) | i=3: 28 > 28 is false -> peakIdx stays 1
      -- why: Using strict > means a later tied value (28 at index 3) does not beat the current maximum (28 at index 1).

      | Index `i` | `signal[i]` | `signal[i] > signal[peakIdx]` | Updated `peakIdx` |
      | :---: | :---: | :---: | :---: |
      | `0` *(init)* | `14` | — | `0` |
      | `1` | `28` | `28 > 14` (`true`) | `1` |
      | `2` | `19` | `19 > 28` (`false`) | `1` |
      | `3` | `28` | `28 > 28` (`false`) | `1` |
      | `4` | `11` | `11 > 28` (`false`) | `1` |

      == step: Return First-Peak Index
      -- state: return = 1
      -- why: peakIdx remains 1, the index of the first occurrence of 28.

      ```java
      return peakIdx; // returns 1
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `0`:** *Initial Index Trap.* Leaves `peakIdx` at `0` (`14`) even though `28` at index `1` is larger.
      * **(B) `2`:** *Misindexed Element Trap.* Confuses index `2` (`19`) with the peak value `28`.
      * **(C) `3`:** *Last-Occurrence Tie Trap.* Assumes `28 > 28` is `true` and updates `peakIdx` to the second `28` at index `3`.
      * **(D) `1`:** **Correct.** Strict `>` preserves `peakIdx = 1` on the tie at index `3`.

  - id: "ap-csa-1-s1-q37"
    questionNumber: 37
    questionType: "MC"
    layout: "split"
    correctAnswer: "A"
    domain: "Class Creation"
    skill: "Overloaded Constructors, Field Initialization, and toString()"
    difficulty: "Easy"
    keyFormulas:
      - "Overloaded constructors allow creating objects with explicit arguments or default field values"
      - "`toString()` is invoked automatically when concatenating or printing an object reference"
    heuristic: "Match each `new` call to its constructor signature, record all fields, and substitute into `toString()`."
    actionStep: "Practice tracing classes with overloaded constructors and custom `toString()` methods."
    stimulus: |
      Consider the following class declaration.

      ```java
      public class PackageItem
      {
          private String code;
          private double weightKg;

          public PackageItem(String code, double weightKg)
          {
              this.code = code;
              this.weightKg = weightKg;
          }

          public PackageItem(String code)
          {
              this.code = code;
              this.weightKg = 1.0;
          }

          public String toString()
          {
              return code + "(" + weightKg + "kg)";
          }
      }
      ```
    prompt: |
      Consider the following code segment that appears in another class.

      ```java
      PackageItem p1 = new PackageItem("PKG-10", 3.5);
      PackageItem p2 = new PackageItem("PKG-22");
      System.out.println(p1 + " | " + p2);
      ```

      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`PKG-10(3.5kg) | PKG-22(1.0kg)`"
      - id: "B"
        text: "`PKG-10(3.5kg) | PKG-22(0.0kg)`"
      - id: "C"
        text: "`PKG-10(1.0kg) | PKG-22(1.0kg)`"
      - id: "D"
        text: "`PKG-10(3.5kg) | PKG-22(3.5kg)`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the string printed by `System.out.println(p1 + " | " + p2)` after constructing `p1` with two arguments and `p2` with one argument.

      :::trace
      == step: Construct p1 and p2 via Overloaded Constructors
      -- state: p1: ("PKG-10", 3.5) | p2: ("PKG-22", 1.0)
      -- why: The 2-arg constructor sets weightKg to 3.5, while the 1-arg constructor sets code to "PKG-22" and defaults weightKg to 1.0.

      ```java
      PackageItem p1 = new PackageItem("PKG-10", 3.5); // code="PKG-10", weightKg=3.5
      PackageItem p2 = new PackageItem("PKG-22");      // code="PKG-22", weightKg=1.0
      ```

      == step: Format via toString() and Print
      -- state: p1.toString() = "PKG-10(3.5kg)" | p2.toString() = "PKG-22(1.0kg)"
      -- why: String concatenation with + automatically calls each object's toString() method.

      ```java
      // Output: PKG-10(3.5kg) | PKG-22(1.0kg)
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `PKG-10(3.5kg) | PKG-22(1.0kg)`:** **Correct.** `p1` uses `3.5` and `p2` initializes `weightKg` to `1.0`.
      * **(B) `PKG-10(3.5kg) | PKG-22(0.0kg)`:** *Default-Zero `double` Trap.* Overlooks `this.weightKg = 1.0;` inside the 1-argument constructor.
      * **(C) `PKG-10(1.0kg) | PKG-22(1.0kg)`:** *Overwritten Weight Trap.* Applies `1.0` to `p1` instead of using its passed `3.5` argument.
      * **(D) `PKG-10(3.5kg) | PKG-22(3.5kg)`:** *Shared Weight Trap.* Assumes `p2` inherits `3.5` from `p1`.

  - id: "ap-csa-1-s1-q38"
    questionNumber: 38
    questionType: "MC"
    layout: "split"
    correctAnswer: "A"
    domain: "Data Collections"
    skill: "Insertion Sort Intermediate Pass Tracing"
    difficulty: "Hard"
    keyFormulas:
      - "In insertion sort, pass `i` (`1 <= i < arr.length`) saves `key = arr[i]` and shifts larger elements in `arr[0 .. i - 1]` one slot right"
      - "After pass `i`, the prefix `arr[0 .. i]` is sorted relative to itself"
    heuristic: "Save `key = arr[i]`, shift elements strictly greater than `key` one index right, and insert `key` at `j + 1`."
    actionStep: "Practice tracing insertion sort pass by pass and comparing intermediate states against selection sort."
    stimulus: |
      Consider the following method that implements insertion sort on an array of integers.

      ```java
      public static void insertPartial(int[] data, int numPasses)
      {
          for (int i = 1; i <= numPasses && i < data.length; i++)
          {
              int key = data[i];
              int j = i - 1;
              while (j >= 0 && data[j] > key)
              {
                  data[j + 1] = data[j];
                  j--;
              }
              data[j + 1] = key;
          }
      }
      ```
    prompt: |
      Suppose `int[] arr = {18, 9, 25, 12, 7};` and `insertPartial(arr, 3)` is executed. What are the contents of `arr` after the call completes?
    options:
      - id: "A"
        text: "`{9, 12, 18, 25, 7}`"
      - id: "B"
        text: "`{7, 9, 12, 18, 25}`"
      - id: "C"
        text: "`{9, 18, 25, 12, 7}`"
      - id: "D"
        text: "`{9, 12, 25, 18, 7}`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the contents of `arr` (`{18, 9, 25, 12, 7}`) after `insertPartial(arr, 3)` completes three passes (`i = 1, 2, 3`).

      :::trace
      == step: Passes i = 1 and i = 2
      -- state: after i=1: {9, 18, 25, 12, 7} | after i=2: {9, 18, 25, 12, 7}
      -- why: Pass i = 1 inserts key = 9 before 18; pass i = 2 has key = 25, which is already >= 18 so nothing shifts.

      ```java
      // i = 1, key = 9:  shifts 18 right -> {9, 18, 25, 12, 7}
      // i = 2, key = 25: 18 > 25 is false -> {9, 18, 25, 12, 7}
      ```

      == step: Pass i = 3 (Insert key = 12 into Sorted Prefix)
      -- state: key = 12 | shifts 25 and 18 right | arr = {9, 12, 18, 25, 7}
      -- why: In the sorted prefix {9, 18, 25}, 25 and 18 are greater than 12 and shift one slot right, placing 12 at index 1 while index 4 stays 7.

      ```java
      // i = 3, key = 12:
      // 25 > 12 -> moves to index 3
      // 18 > 12 -> moves to index 2
      // 9 > 12 is false -> inserts 12 at index 1
      // Result: {9, 12, 18, 25, 7}
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `{9, 12, 18, 25, 7}`:** **Correct.** After `i = 3`, indices `0..3` are sorted (`{9, 12, 18, 25}`) and `7` at index `4` has not yet been inserted.
      * **(B) `{7, 9, 12, 18, 25}`:** *Full-Sort Trap.* Runs a fourth pass (`i = 4`) to insert `7`, even though `numPasses` is `3`.
      * **(C) `{9, 18, 25, 12, 7}`:** *Skipped Third-Pass Trap.* Stops at `i = 2` before inserting `key = 12`.
      * **(D) `{9, 12, 25, 18, 7}`:** *Misordered Shift Trap.* Shifts `18` instead of `25` or places `12` in the wrong slot.

  - id: "ap-csa-1-s1-q39"
    questionNumber: 39
    questionType: "MC"
    layout: "split"
    correctAnswer: "C"
    domain: "Data Collections"
    skill: "In-Place Array Shifting Direction and Boundary Conditions"
    difficulty: "Medium"
    keyFormulas:
      - "To shift elements right in place (`arr[i] = arr[i - 1]`) without clobbering unread values, iterate backward from `arr.length - 1` down to `1`"
      - "Save `arr[arr.length - 1]` before shifting so it can be placed into `arr[0]` afterward"
    heuristic: "Match loop direction to shift direction: shift right starting from the right end."
    actionStep: "Practice tracing in-place right and left array rotations."
    stimulus: |
      Consider the following method intended to rotate the elements of an array one position to the right, moving the last element to index `0`.

      ```java
      public static void rotateRight(int[] arr)
      {
          int last = arr[arr.length - 1];
          for (int i = arr.length - 1; i > 0; i--)
          {
              arr[i] = arr[i - 1];
          }
          arr[0] = last;
      }
      ```
    prompt: |
      Suppose `int[] codes = {10, 20, 30, 40};` and `rotateRight(codes)` is executed. What are the contents of `codes` after the call completes?
    options:
      - id: "A"
        text: "`{10, 10, 10, 10}`"
      - id: "B"
        text: "`{20, 30, 40, 10}`"
      - id: "C"
        text: "`{40, 10, 20, 30}`"
      - id: "D"
        text: "`{40, 20, 30, 10}`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the contents of `codes = {10, 20, 30, 40}` after `rotateRight(codes)` shifts elements one index right and places the last element at index `0`.

      :::trace
      == step: Save Last Element and Shift Backward (i = 3 down to 1)
      -- state: last = 40 | codes after shift = {10, 10, 20, 30}
      -- why: Iterating backward from arr.length - 1 down to 1 copies each left neighbor right before that left neighbor is overwritten.

      ```java
      int last = codes[3]; // 40
      // i = 3: codes[3] = codes[2] (30)
      // i = 2: codes[2] = codes[1] (20)
      // i = 1: codes[1] = codes[0] (10)
      ```

      == step: Write Saved last into Index 0
      -- state: codes = {40, 10, 20, 30}
      -- why: Placing last (40) into codes[0] completes the circular right rotation without losing any value.

      ```java
      codes[0] = last; // {40, 10, 20, 30}
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `{10, 10, 10, 10}`:** *Forward Overwrite Trap.* Result of shifting left-to-right (`arr[i] = arr[i - 1]` with `i` increasing), which overwrites `arr[1]` with `arr[0]` before reading `arr[1]`.
      * **(B) `{20, 30, 40, 10}`:** *Left-Rotation Trap.* Shifts elements one slot left instead of right.
      * **(C) `{40, 10, 20, 30}`:** **Correct.** Shifts `10, 20, 30` right to indices `1, 2, 3` and wraps `40` into index `0`.
      * **(D) `{40, 20, 30, 10}`:** *Swap-Ends Only Trap.* Swaps indices `0` and `3` without shifting indices `1` and `2`.

  - id: "ap-csa-1-s1-q40"
    questionNumber: 40
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Collections"
    skill: "Recursive Method Tracing and Call-Stack Unwinding"
    difficulty: "Hard"
    keyFormulas:
      - "A recursive method reaches its base case when `word.length() <= 1` and unwinds pending concatenations in reverse call order"
      - "Evaluating `last + scramble(middle) + first` wraps the reversed inner substring with swapped outer characters"
    heuristic: "Expand recursive calls downward to the base case, then substitute return values upward step by step."
    actionStep: "Practice tracing recursive string and array methods down to their base cases."
    stimulus: |
      Consider the following recursive method.

      ```java
      public static String scramble(String word)
      {
          if (word.length() <= 1)
          {
              return word;
          }
          String first = word.substring(0, 1);
          String last = word.substring(word.length() - 1);
          String middle = word.substring(1, word.length() - 1);
          return last + scramble(middle) + first;
      }
      ```
    prompt: |
      What is returned as a result of the call `scramble("TRACE")`?
    options:
      - id: "A"
        text: "`\"TRACE\"`"
      - id: "B"
        text: "`\"ECART\"`"
      - id: "C"
        text: "`\"EARCT\"`"
      - id: "D"
        text: "`\"ETRAC\"`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the `String` returned by `scramble("TRACE")`.

      :::trace
      == step: Expand Recursive Calls Down to Base Case
      -- state: "TRACE" -> "RAC" -> "A" (base case: length <= 1)
      -- why: Each call peels off first and last characters and recurses on middle until word.length() <= 1 returns word directly.

      ```java
      // scramble("TRACE") -> first="T", last="E", middle="RAC"
      // scramble("RAC")   -> first="R", last="C", middle="A"
      // scramble("A")     -> length 1 <= 1 -> returns "A"
      ```

      == step: Unwind Return Values Bottom-Up
      -- state: scramble("RAC") = "CAR" | scramble("TRACE") = "ECART"
      -- why: Each level concatenates last + innerResult + first as pending calls return up the stack.

      ```java
      // "C" + "A" + "R"     -> "CAR"
      // "E" + "CAR" + "T"   -> "ECART"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `"TRACE"`:** *Identity Order Trap.* Concatenates `first + scramble(middle) + last` instead of reversing outer characters.
      * **(B) `"ECART"`:** **Correct.** Reverses `"TRACE"` to `"ECART"` by wrapping the reversed inner substring with `last` in front and `first` at the end.
      * **(C) `"EARCT"`:** *Unreversed Middle Trap.* Swaps `"E"` and `"T"` at the outer call but leaves `"RAC"` unreversed in the middle.
      * **(D) `"ETRAC"`:** *Prepend-Only Trap.* Moves `"E"` to the front without placing `"T"` at the end.

  - id: "ap-csa-1-s1-q41"
    questionNumber: 41
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Data Collections"
    skill: "Conditional 2D Array Cell Updates and Coordinate Tracking"
    difficulty: "Medium"
    keyFormulas:
      - "In `grid[r][c]`, `r` selects the row (`0 .. grid.length - 1`) and `c` selects the column (`0 .. grid[r].length - 1`)"
      - "Only cells satisfying all parts of the `if` condition are modified in place"
    heuristic: "Check both `(r + c) % 2 == 0` and `board[r][c] <= 6` on every cell before updating."
    actionStep: "Practice tracing 2D array loops that mutate cells based on coordinate parity and value thresholds."
    stimulus: |
      Consider the following code segment.

      ```java
      int[][] board = {
          {2, 5, 8},
          {4, 7, 1},
          {6, 3, 9}
      };

      for (int r = 0; r < board.length; r++)
      {
          for (int c = 0; c < board[r].length; c++)
          {
              if ((r + c) % 2 == 0 && board[r][c] <= 6)
              {
                  board[r][c] += 10;
              }
          }
      }

      System.out.println(board[0][0] + ":" + board[1][1] + ":" + board[2][0]);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`2:7:6`"
      - id: "B"
        text: "`12:7:16`"
      - id: "C"
        text: "`12:17:16`"
      - id: "D"
        text: "`12:7:6`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the values of `board[0][0]`, `board[1][1]`, and `board[2][0]` printed after adding `10` to every cell where `(r + c) % 2 == 0` and `board[r][c] <= 6`.

      :::trace
      == step: Evaluate Queried Cells (0, 0), (1, 1), and (2, 0)
      -- state: (0,0) -> 12 | (1,1) -> 7 | (2,0) -> 16
      -- why: Both (r + c) % 2 == 0 (even index sum) and board[r][c] <= 6 must hold before += 10 runs.

      | Cell `(r, c)` | Initial Value | `(r + c) % 2 == 0` | `val <= 6` | Updated Value |
      | :---: | :---: | :---: | :---: | :---: |
      | `(0, 0)` | `2` | `true` (`0 % 2 == 0`) | `true` (`2 <= 6`) | `2 + 10 = 12` |
      | `(1, 1)` | `7` | `true` (`2 % 2 == 0`) | `false` (`7 <= 6`) | `7` *(unchanged)* |
      | `(2, 0)` | `6` | `true` (`2 % 2 == 0`) | `true` (`6 <= 6`) | `6 + 10 = 16` |

      == step: Print Queried Coordinates
      -- state: output = "12:7:16"
      -- why: Concatenate board[0][0], ":", board[1][1], ":", and board[2][0] after the traversal finishes.

      ```java
      System.out.println(board[0][0] + ":" + board[1][1] + ":" + board[2][0]);
      // prints "12:7:16"
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `2:7:6`:** *Unmutated Grid Trap.* Leaves all three queried cells at their initial values without applying `+= 10`.
      * **(B) `12:7:16`:** **Correct.** `(0, 0)` becomes `12`, `(1, 1)` stays `7` because `7 <= 6` is `false`, and `(2, 0)` becomes `16`.
      * **(C) `12:17:16`:** *Threshold Over-Update Trap.* Adds `10` to `board[1][1]` (`7`) despite `7 <= 6` being `false`.
      * **(D) `12:7:6`:** *Strict `< 6` Boundary Trap.* Treats `<= 6` as `< 6`, failing to update `board[2][0]` (`6`).

  - id: "ap-csa-1-s1-q42"
    questionNumber: 42
    questionType: "MC"
    layout: "split"
    correctAnswer: "A"
    domain: "Selection and Iteration"
    skill: "For Loop Bounds, Step Size, and Conditional Accumulation"
    difficulty: "Medium"
    keyFormulas:
      - "A `for (int i = start; i < limit; i += step)` loop executes while `i < limit` evaluates to `true`, updating `i` by `step` after each pass"
      - "Check both the starting value (`i = 2`) and the stopping inequality (`i < 11` vs. `i <= 11`) to determine every `i` visited"
    heuristic: "List every value of `i` generated by the loop header before checking which ones satisfy the `if` condition."
    actionStep: "Practice tracing `for` loops with step sizes greater than `1` and conditions that combine parity or divisibility checks."
    stimulus: |
      Consider the following code segment.

      ```java
      int sum = 0;
      for (int i = 2; i < 11; i += 3)
      {
          if (i % 2 == 0)
          {
              sum += i;
          }
          else
          {
              sum -= 1;
          }
      }
      System.out.println(sum);
      ```
    prompt: |
      What is printed as a result of executing the code segment?
    options:
      - id: "A"
        text: "`9`"
      - id: "B"
        text: "`10`"
      - id: "C"
        text: "`20`"
      - id: "D"
        text: "`21`"
    explanation: |
      ### Takeoff: What were you asked to find?
      Determine the final value of `sum` printed after looping `i` from `2` while `i < 11` in steps of `3`, adding even `i` and subtracting `1` for odd `i`.

      :::trace
      == step: Trace Loop Passes i = 2, i = 5, and i = 8
      -- state: i = 2 -> sum = 2 | i = 5 -> sum = 1 | i = 8 -> sum = 9
      -- why: i visits 2, 5, and 8; even values add i to sum, odd values subtract 1, and i = 11 fails i < 11.

      | Pass | `i` | `i % 2 == 0` | Branch Action | `sum` |
      | :---: | :---: | :---: | :--- | :---: |
      | `1` | `2` | `true` (even) | `sum += 2` | `2` |
      | `2` | `5` | `false` (odd) | `sum -= 1` | `1` |
      | `3` | `8` | `true` (even) | `sum += 8` | `9` |

      == step: Termination Check at i = 11
      -- state: next i = 11 | 11 < 11 is false | printed sum = 9
      -- why: Adding 3 after i = 8 gives 11, which fails i < 11, so the loop ends and prints 9.

      ```java
      // i = 11 -> 11 < 11 is false -> loop terminates
      System.out.println(sum);  // prints 9
      ```
      :::

      ---

      ### Landing: Did you give the right answer to wrong question?
      * **(A) `9`:** **Correct.** Visits `i = 2, 5, 8` and updates `sum` as `0 + 2 - 1 + 8 = 9`.
      * **(B) `10`:** *Off-by-One Sum Trap.* Over-accumulates by `1` during the loop updates.
      * **(C) `20`:** *Ignored `else` Branch Trap.* Adds `10` or skips subtracting `1` when `i = 5`.
      * **(D) `21`:** *Inclusive Upper-Bound Trap.* Treats `< 11` as `<= 11`, running an extra pass at `i = 11` (`9 + 11 + 1 = 21`).