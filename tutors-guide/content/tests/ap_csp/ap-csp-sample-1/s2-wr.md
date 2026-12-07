---
sectionId: "ap-csp-s2-wr"
sectionTitle: "Section II: Written Responses (Sample)"
sectionOrder: 2
timeLimit: 3000
questions:
  - id: "csp-wr-2a"
    questionNumber: 1
    questionType: "FRQ_PROSE"
    layout: "split"
    correctAnswer: "RUBRIC"
    points: 2
    domain: "Create PT Written Response"
    skill: "Written Response 2(a): Algorithm Development"
    difficulty: "Medium"
    pprCodeSnippet: |
      Procedure (i) - Definition:
      PROCEDURE filterUrgent(taskList, maxDays)
      {
          urgent <- []
          FOR EACH task IN taskList
          {
              IF (task.daysLeft <= maxDays)
              {
                  APPEND(urgent, task.name)
              }
          }
          RETURN(urgent)
      }

      Procedure (ii) - Call:
      dueSoon <- filterUrgent(allTasks, 3)
    stimulus: |
      Refer to the sample **Personalized Project Reference (PPR)** shown alongside this prompt. For a live student attempt, this PPR represents the student's comment-free Procedure and List segments.
    prompt: |
      **Written Response 2(a) — Algorithm Development**

      Consider the iteration statement in the `filterUrgent` procedure in the Personalized Project Reference. Explain how the loop traverses `taskList`, how the condition `task.daysLeft <= maxDays` controls whether a task is added to `urgent`, and what value is returned.
    subParts:
      - label: "2a"
        points: 2
        rubricNotes: "1 pt for accurately tracing loop traversal & condition on taskList/urgent; 1 pt for accurate return behavior tied to the PPR code."
        criteria:
          - id: "csp-2a-loop"
            description: "Accurately describes iteration over `taskList` and conditional `APPEND` to `urgent` when `task.daysLeft <= maxDays`"
            points: 1
          - id: "csp-2a-return"
            description: "Accurately explains that `urgent` is returned containing matching task names (or empty list if none match)"
            points: 1
    explanation: |
      A strong response names `taskList`, `task`, `maxDays`, and `urgent` from the PPR, explains that each element in `taskList` is checked against `task.daysLeft <= maxDays`, appends matching `task.name` values to `urgent`, and returns `urgent`.

  - id: "csp-wr-2c"
    questionNumber: 2
    questionType: "FRQ_PROSE"
    layout: "split"
    correctAnswer: "RUBRIC"
    points: 2
    domain: "Create PT Written Response"
    skill: "Written Response 2(c): Data and Procedural Abstraction"
    difficulty: "Medium"
    pprCodeSnippet: |
      List (i) - Storage:
      allTasks <- [task1, task2, task3]

      List (ii) - Use:
      dueSoon <- filterUrgent(allTasks, 3)
      FOR EACH name IN dueSoon
      {
          DISPLAY(name)
      }
    stimulus: |
      Refer to the **List** and **Procedure** segments in the Personalized Project Reference.
    prompt: |
      **Written Response 2(c) — Data and Procedural Abstraction**

      Explain how using the `allTasks` list and the `filterUrgent` procedure helps manage complexity in this program compared to handling each task individually without a list or parameterized procedure.
    subParts:
      - label: "2c"
        points: 2
        rubricNotes: "1 pt for explaining data abstraction via `allTasks`; 1 pt for explaining procedural abstraction via `filterUrgent` with `maxDays`."
        criteria:
          - id: "csp-2c-data"
            description: "Explains how storing items in `allTasks` and iterating with `FOR EACH` avoids separate variables/conditionals per task"
            points: 1
          - id: "csp-2c-proc"
            description: "Explains how `filterUrgent(taskList, maxDays)` reuses filtering logic across different inputs/thresholds"
            points: 1
    explanation: |
      A strong response explains both data abstraction (`allTasks` groups multiple task records so one loop processes any number of items) and procedural abstraction (`filterUrgent` encapsulates filtering logic behind parameters `taskList` and `maxDays` so it can be reused without duplicating code).

  - id: "csp-code-1"
    questionNumber: 3
    questionType: "FRQ_CODE"
    layout: "single"
    correctAnswer: "RUBRIC"
    points: 2
    domain: "Algorithms and Programming"
    skill: "Code Input Sandbox"
    difficulty: "Easy"
    starterCode: |
      // Sample code context for testing the FRQ_CODE editor
      function sumValues(values) {
          let total = 0;
          // Write your logic here
          return total;
      }
    prompt: |
      **Code Input Check**

      Type a short code segment in the response box below to test indentation (`Tab` / `Shift+Tab`), font sizing, and human-audit routing.
    subParts:
      - label: "3"
        points: 2
        rubricNotes: "1 pt for valid loop/accumulation logic; 1 pt for returning the computed result."
        criteria:
          - id: "csp-code-logic"
            description: "Includes loop/iteration logic over the input collection"
            points: 1
          - id: "csp-code-return"
            description: "Returns the computed result"
            points: 1
    explanation: |
      Any clear loop that accumulates values and returns the total satisfies this sandbox check.