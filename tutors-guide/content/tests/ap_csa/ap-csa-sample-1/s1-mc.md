---
sectionId: "ap-csa-s1-mc"
sectionTitle: "Section I: Multiple Choice (Sample)"
sectionOrder: 1
timeLimit: 3000
questions:
  - id: "csa-s1-q1"
    questionNumber: 1
    questionType: "MC"
    layout: "split"
    correctAnswer: "B"
    domain: "Using Objects"
    skill: "Object Creation and Constructors"
    difficulty: "Easy"
    stimulus: |
      Consider the following `Date` class.

      ```java
      public class Date
      {
          private String month;
          private int day;

          public Date(String m, int d)
          { /* implementation not shown */ }

          // Class contains no other constructors. Other methods are not shown.
      }
      ```
    prompt: |
      Which of the following code segments, appearing in a class other than `Date`, will correctly create an instance of a `Date` object?
    options:
      - id: "A"
        text: |
          ```java
          Date birthday = new Date("September", "5th");
          ```
      - id: "B"
        text: |
          ```java
          Date birthday = new Date("September", 5);
          ```
      - id: "C"
        text: |
          ```java
          Date birthday = new Date("September 5");
          ```
      - id: "D"
        text: |
          ```java
          Date birthday = new Date();
          birthday.month = "September";
          birthday.day = 5;
          ```
    explanation: |
      The only constructor in `Date` takes a `String` followed by an `int`, so `new Date("September", 5)` is valid. Choice A passes a `String` second argument, Choice C passes only one argument, and Choice D calls a no-argument constructor that does not exist and directly accesses `private` instance variables.

  - id: "csa-s1-q2"
    questionNumber: 2
    questionType: "MC"
    layout: "single"
    correctAnswer: "C"
    domain: "ArrayList"
    skill: "ArrayList Traversal and Removal"
    difficulty: "Medium"
    prompt: |
      Consider the following code segment.

      ```java
      ArrayList<Integer> nums = new ArrayList<Integer>();
      nums.add(4);
      nums.add(7);
      nums.add(4);
      nums.add(9);

      for (int i = nums.size() - 1; i >= 0; i--)
      {
          if (nums.get(i) == 4)
          {
              nums.remove(i);
          }
      }
      ```

      What are the contents of `nums` in order from index `0` to `nums.size() - 1` after the loop finishes executing?
    options:
      - id: "A"
        text: "`[4, 7, 9]`"
      - id: "B"
        text: "`[7, 4, 9]`"
      - id: "C"
        text: "`[7, 9]`"
      - id: "D"
        text: "`[4, 4, 7, 9]`"
    explanation: |
      Iterating backward from `nums.size() - 1` down to `0` safely removes elements equal to `4` without skipping shifted elements. Both `4`s are removed, leaving `[7, 9]`.