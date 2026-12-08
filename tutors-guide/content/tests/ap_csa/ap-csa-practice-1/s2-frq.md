---
sectionId: "ap-csa-t1-s2frq"
sectionTitle: "Section II: Free Response"
sectionOrder: 2
timeLimit: 5400
questions:
  - id: "ap-csa-1-s2-q1"
    questionNumber: 1
    questionType: "FRQ_CODE"
    layout: "split"
    domain: "Selection and Iteration"
    skill: "Methods and Control Structures: String Parsing and Consecutive Streak Tracking"
    difficulty: "Medium-Hard"
    keyFormulas:
      - "`str.substring(from, to)` extracts characters from index `from` (inclusive) to `to` (exclusive); `str.substring(from)` extracts from `from` to the end"
      - "`Integer.parseInt(s)` converts a numeric `String` into an `int` value"
      - "Use `.equals(...)` rather than `==` when comparing `String` values"
    heuristic: "Parse fixed-width fields with exact `substring` bounds, find variable-length suffixes via `indexOf`, and reset running streak counters in the `else` branch while updating `maxStreak` immediately on every increment."
    actionStep: "Practice writing methods that combine `substring`/`indexOf` parsing with single-pass streak tracking and empty-array edge cases."
    stimulus: |
      A transit agency tracks daily bus arrival logs as `String` codes formatted as `"HH:MM-STATUS"`, where:
      - `HH` is a two-digit hour (`"00"` through `"23"`),
      - `MM` is a two-digit minute (`"00"` through `"59"`), and
      - `STATUS` is a status code such as `"ON_TIME"`, `"DELAYED"`, or `"CANCELLED"`.

      ```java
      public class ScheduleAnalyzer
      {
          /**
           * Precondition: entry is formatted as "HH:MM-STATUS" with valid two-digit HH and MM.
           * @return total minutes since 00:00
           */
          public static int minutesSinceMidnight(String entry)
          {
              /* to be implemented in part (a) */
          }

          /**
           * Precondition: entries is non-null with non-null elements formatted as "HH:MM-STATUS".
           * @return length of the longest consecutive sequence of "ON_TIME" entries
           */
          public static int longestOnTimeStreak(String[] entries)
          {
              /* to be implemented in part (b) */
          }
      }
      ```
    prompt: |
      **(a)** Write the `minutesSinceMidnight` method. The method takes a non-null `String` formatted as `"HH:MM-STATUS"` and returns the total number of minutes elapsed since `"00:00"` (`hour * 60 + minute`). For example, `"01:30-ON_TIME"` returns `90`, and `"00:05-DELAYED"` returns `5`.

      **(b)** Write the `longestOnTimeStreak` method. The method takes a non-null array of non-null `String` elements formatted as `"HH:MM-STATUS"` and returns the length of the longest consecutive run of entries whose status is `"ON_TIME"`. If `entries` is empty or contains no `"ON_TIME"` entries, the method returns `0`.
    sampleSolution: |
      ```java
      public class ScheduleAnalyzer
      {
          public static int minutesSinceMidnight(String entry)
          {
              int hours = Integer.parseInt(entry.substring(0, 2));
              int minutes = Integer.parseInt(entry.substring(3, 5));
              return hours * 60 + minutes;
          }

          public static int longestOnTimeStreak(String[] entries)
          {
              int currentStreak = 0;
              int maxStreak = 0;

              for (String entry : entries)
              {
                  int dashIndex = entry.indexOf("-");
                  String status = entry.substring(dashIndex + 1);

                  if (status.equals("ON_TIME"))
                  {
                      currentStreak++;
                      if (currentStreak > maxStreak)
                      {
                          maxStreak = currentStreak;
                      }
                  }
                  else
                  {
                      currentStreak = 0;
                  }
              }

              return maxStreak;
          }
      }
      ```
    explanation: |
      ### Takeoff: What were you asked to build?
      Implement two `public static` methods in `ScheduleAnalyzer`: `minutesSinceMidnight(String entry)` to parse fixed-position `HH` and `MM` substrings into total minutes since `"00:00"`, and `longestOnTimeStreak(String[] entries)` to find the longest contiguous run of `"ON_TIME"` entries in a single pass.

      :::trace
      == step: Part (a) — Extract HH and MM Substrings
      -- state: "01:30-ON_TIME" -> HH="01" (idx 0..1), MM="30" (idx 3..4)
      -- why: substring(from, to) is half-open, so indices 0..1 give HH, index 2 is ':', and indices 3..4 give MM.

      ```java
      // "01:30-ON_TIME": idx 0..1 = "01", idx 2 = ':', idx 3..4 = "30"
      String hhStr = entry.substring(0, 2);  // "01"
      String mmStr = entry.substring(3, 5);  // "30"
      ```

      == step: Part (a) — Parse to int and Compute Total Minutes
      -- state: hours = 1 | minutes = 30 | return = 1 * 60 + 30 = 90
      -- why: Convert both two-digit strings with Integer.parseInt and multiply hours by 60 before adding minutes.

      ```java
      int hours = Integer.parseInt(entry.substring(0, 2));    // 1
      int minutes = Integer.parseInt(entry.substring(3, 5));  // 30
      return hours * 60 + minutes;                            // 90
      ```

      == step: Part (b) — Slice STATUS and Track Consecutive "ON_TIME" Runs
      -- state: currentStreak / maxStreak reset on non-"ON_TIME" | maxStreak updated on match
      -- why: Locate "-" with indexOf, slice from dashIndex + 1 to the end for STATUS, compare with .equals("ON_TIME"), and update maxStreak immediately on every match.

      ```java
      int dashIndex = entry.indexOf("-");
      String status = entry.substring(dashIndex + 1);  // e.g. "ON_TIME"

      if (status.equals("ON_TIME")) {
          currentStreak++;
          if (currentStreak > maxStreak) {
              maxStreak = currentStreak;
          }
      } else {
          currentStreak = 0;
      }
      ```

      == step: Part (b) — Return maxStreak (Empty / Zero-Match Safe)
      -- state: empty array -> 0 | no "ON_TIME" -> 0 | otherwise longest streak
      -- why: Initializing both counters to 0 ensures empty arrays or logs with zero "ON_TIME" entries return 0.

      ```java
      int currentStreak = 0;
      int maxStreak = 0;
      // ... loop over entries ...
      return maxStreak;
      ```
      :::

      ---

      ### Landing: Common Rubric Pitfalls
      * **Off-by-One `substring` Bounds:** Writing `substring(0, 1)` or `substring(3, 4)` grabs only a single digit because the upper index is exclusive.
      * **Reference Equality (`==`):** Using `status == "ON_TIME"` instead of `status.equals("ON_TIME")` can fail when comparing dynamically constructed `String` objects.
      * **Trailing Streak Omission:** Updating `maxStreak` only inside the `else` branch misses a record-setting streak that reaches the very last element of `entries`.[cite: 24]

  - id: "ap-csa-1-s2-q2"
    questionNumber: 2
    questionType: "FRQ_CODE"
    layout: "split"
    domain: "Class Creation"
    skill: "Complete Class Design: Encapsulation, Constructors, State Mutation, and Accessors"
    difficulty: "Medium"
    keyFormulas:
      - "Declare all instance variables `private` to enforce encapsulation"
      - "Initialize every instance variable inside the constructor, using `this.field = field` when parameter names shadow field names"
      - "Guard state transitions so invalid arguments or capacity limits cannot corrupt object invariants"
    heuristic: "List every required method signature from the prompt first, check parameter types and return types, and verify that every state-changing method enforces all stated rules."
    actionStep: "Practice writing complete classes from behavioral specifications without starter method headers."
    stimulus: |
      Design a `BatteryPack` class that models a rechargeable portable battery with a maximum capacity (in watt-hours) and a current charge level (in watt-hours).

      A `BatteryPack` object is constructed with two `int` parameters: `maxCapacity` and `initialCharge`.
      - **Precondition:** `maxCapacity > 0` and `0 <= initialCharge <= maxCapacity`.

      The `BatteryPack` class must support the following `public` behaviors:
      - `charge(int amount)`: If `amount > 0`, increases the current charge by `amount`, capped so that the current charge never exceeds `maxCapacity`. If `amount <= 0`, the current charge does not change.
      - `drain(int amount)`: If `amount > 0` and the current charge is at least `amount`, decreases the current charge by `amount` and returns `true`. Otherwise, leaves the current charge unchanged and returns `false`.
      - `getChargePercent()`: Returns the current charge percentage as a `double` from `0.0` to `100.0` (`100.0 * currentCharge / maxCapacity`).
      - `getCurrentCharge()`: Returns the current charge in watt-hours as an `int`.
    prompt: |
      Write the complete `BatteryPack` class, including all instance variables, the constructor, and all required methods. Your implementation must meet all specifications and conform to standard AP CSA encapsulation conventions.
    sampleSolution: |
      ```java
      public class BatteryPack
      {
          private int maxCapacity;
          private int currentCharge;

          public BatteryPack(int maxCapacity, int initialCharge)
          {
              this.maxCapacity = maxCapacity;
              this.currentCharge = initialCharge;
          }

          public void charge(int amount)
          {
              if (amount > 0)
              {
                  currentCharge += amount;
                  if (currentCharge > maxCapacity)
                  {
                      currentCharge = maxCapacity;
                  }
              }
          }

          public boolean drain(int amount)
          {
              if (amount > 0 && currentCharge >= amount)
              {
                  currentCharge -= amount;
                  return true;
              }
              return false;
          }

          public double getChargePercent()
          {
              return 100.0 * currentCharge / maxCapacity;
          }

          public int getCurrentCharge()
          {
              return currentCharge;
          }
      }
      ```
    explanation: |
      ### Takeoff: What were you asked to build?
      Design and write the complete `BatteryPack` class from scratch, including `private` instance variables, a two-parameter constructor, capped charging (`charge`), atomic conditional discharging (`drain`), and floating-point percentage and current-charge accessors (`getChargePercent` and `getCurrentCharge`).

      :::trace
      == step: Declare private Instance Variables and Constructor
      -- state: fields: private maxCapacity, private currentCharge | constructor initializes both
      -- why: Marking both fields private enforces AP CSA encapsulation, and using this.field = field avoids parameter shadowing in the constructor.

      ```java
      private int maxCapacity;
      private int currentCharge;

      public BatteryPack(int maxCapacity, int initialCharge) {
          this.maxCapacity = maxCapacity;
          this.currentCharge = initialCharge;
      }
      ```

      == step: Implement Capped Charging in charge(int amount)
      -- state: amount <= 0 -> no change | amount > 0 -> clamp at maxCapacity
      -- why: Only positive amounts increase currentCharge, and clamping when currentCharge > maxCapacity guarantees the battery never overcharges.

      ```java
      public void charge(int amount) {
          if (amount > 0) {
              currentCharge += amount;
              if (currentCharge > maxCapacity) {
                  currentCharge = maxCapacity;
              }
          }
      }
      ```

      == step: Implement Atomic Discharging in drain(int amount)
      -- state: amount > 0 && currentCharge >= amount -> subtract & return true | else return false
      -- why: Checking both amount > 0 and currentCharge >= amount before mutating ensures failed drains leave currentCharge untouched.

      ```java
      public boolean drain(int amount) {
          if (amount > 0 && currentCharge >= amount) {
              currentCharge -= amount;
              return true;
          }
          return false;
      }
      ```

      == step: Implement getChargePercent() and getCurrentCharge()
      -- state: getChargePercent() -> double in [0.0, 100.0] | getCurrentCharge() -> int
      -- why: Multiplying by 100.0 (double) before dividing by maxCapacity forces floating-point division rather than int truncation to 0.

      ```java
      public double getChargePercent() {
          return 100.0 * currentCharge / maxCapacity;
      }

      public int getCurrentCharge() {
          return currentCharge;
      }
      ```
      :::

      ---

      ### Landing: Common Rubric Pitfalls
      * **Missing `private` Modifiers:** Declaring `maxCapacity` or `currentCharge` without `private` loses encapsulation credit on the AP CSA rubric.
      * **Integer Division in `getChargePercent()`:** Writing `(currentCharge / maxCapacity) * 100.0` evaluates `currentCharge / maxCapacity` as `0` whenever `currentCharge < maxCapacity`.
      * **Mutating State on a Failed `drain`:** Subtracting `amount` even when `currentCharge < amount` violates the requirement to leave `currentCharge` unchanged when returning `false`.

  - id: "ap-csa-1-s2-q3"
    questionNumber: 3
    questionType: "FRQ_CODE"
    layout: "split"
    domain: "Data Collections"
    skill: "ArrayList Traversal, Filtering, and Safe In-Place Removal"
    difficulty: "Hard"
    keyFormulas:
      - "Removing from an `ArrayList` while iterating forward shifts subsequent elements left; iterate backward (`i = list.size() - 1; i >= 0; i--`) or decrement `i` after `remove(i)`"
      - "Use `list.get(i)` and `list.size()` rather than bracket indexing `[]` or `.length`"
    heuristic: "When removing elements from an `ArrayList` in place, traverse from the last index down to `0` so left-shifts never skip unchecked elements."
    actionStep: "Practice writing `ArrayList` methods that both query object properties and safely remove matching items without skipping adjacent matches."
    stimulus: |
      A warehouse tracks inventory items using the `StockItem` class and an `InventoryTracker` class.

      ```java
      public class StockItem
      {
          private String sku;
          private int quantity;
          private double unitPrice;

          public StockItem(String sku, int quantity, double unitPrice)
          { /* implementation not shown */ }

          public String getSku()
          { /* implementation not shown */ }

          public int getQuantity()
          { /* implementation not shown */ }

          public double getUnitPrice()
          { /* implementation not shown */ }
      }

      public class InventoryTracker
      {
          private ArrayList<StockItem> items;

          public InventoryTracker(ArrayList<StockItem> initialItems)
          {
              items = initialItems;
          }

          /**
           * @return total monetary value (quantity * unitPrice) of all items in stock
           */
          public double totalInventoryValue()
          {
              /* to be implemented in part (a) */
          }

          /**
           * Removes all StockItem objects from items whose quantity is 0
           * and returns an ArrayList containing the SKUs of the removed items
           * in the order they originally appeared in items.
           */
          public ArrayList<String> purgeOutOfStock()
          {
              /* to be implemented in part (b) */
          }
      }
      ```
    prompt: |
      **(a)** Write the `totalInventoryValue` method. The method returns the sum of `quantity * unitPrice` across all `StockItem` objects in `items`. If `items` is empty, the method returns `0.0`.

      **(b)** Write the `purgeOutOfStock` method. The method removes every `StockItem` whose `getQuantity()` is `0` from `items` and returns an `ArrayList<String>` containing the SKUs (`getSku()`) of the removed items in the same relative order in which they originally appeared in `items`.
    sampleSolution: |
      ```java
      public double totalInventoryValue()
      {
          double total = 0.0;
          for (StockItem item : items)
          {
              total += item.getQuantity() * item.getUnitPrice();
          }
          return total;
      }

      public ArrayList<String> purgeOutOfStock()
      {
          ArrayList<String> removedSkus = new ArrayList<String>();
          int i = 0;
          while (i < items.size())
          {
              if (items.get(i).getQuantity() == 0)
              {
                  removedSkus.add(items.get(i).getSku());
                  items.remove(i);
              }
              else
              {
                  i++;
              }
          }
          return removedSkus;
      }
      ```
    explanation: |
      ### Takeoff: What were you asked to build?
      Implement two `ArrayList<StockItem>` methods inside `InventoryTracker`: `totalInventoryValue()` to sum `quantity * unitPrice` across all stocked items, and `purgeOutOfStock()` to remove every item with `getQuantity() == 0` in place while returning the removed SKUs in their original order.

      :::trace
      == step: Part (a) — Accumulate Total Inventory Value
      -- state: total starts at 0.0 (double) | int * double widens to double
      -- why: Iterating over items with an enhanced for loop and multiplying getQuantity() * getUnitPrice() returns 0.0 on an empty list and avoids integer truncation.

      ```java
      public double totalInventoryValue() {
          double total = 0.0;
          for (StockItem item : items) {
              total += item.getQuantity() * item.getUnitPrice();
          }
          return total;
      }
      ```

      == step: Part (b) — Remove Zero-Quantity Items Without Skipping
      -- state: removed -> append SKU & remove(i) (keep i) | kept -> i++
      -- why: Only advancing i when an item is NOT removed keeps the next shifted element at index i from being skipped on consecutive zero-quantity items.

      ```java
      int i = 0;
      while (i < items.size()) {
          if (items.get(i).getQuantity() == 0) {
              removedSkus.add(items.get(i).getSku());
              items.remove(i);  // next element shifts into index i
          } else {
              i++;
          }
      }
      ```

      == step: Part (b) — Preserve Original SKU Order and Return
      -- state: removedSkus in original order | items contains only non-zero stock
      -- why: Appending SKUs as items are encountered left-to-right preserves their original relative order in removedSkus.

      ```java
      ArrayList<String> removedSkus = new ArrayList<String>();
      // ... after while loop ...
      return removedSkus;
      ```
      :::

      ---

      ### Landing: Common Rubric Pitfalls
      * **Adjacent-Removal Skip Bug:** Using a standard `for (int i = 0; i < items.size(); i++)` loop with `items.remove(i)` skips the second of two consecutive zero-quantity items when it shifts into index `i` and `i++` runs.
      * **Reversed Return Order on Backward Loop:** Iterating backward from `items.size() - 1` down to `0` and calling `removedSkus.add(sku)` collects SKUs in reverse order unless inserted at index `0`.
      * **Direct Private Field Access:** Trying to read `item.quantity` directly instead of calling `item.getQuantity()` causes a compilation error because `quantity` is `private` in `StockItem`.

  - id: "ap-csa-1-s2-q4"
    questionNumber: 4
    questionType: "FRQ_CODE"
    layout: "split"
    domain: "Data Collections"
    skill: "2D Array Traversal, Neighbor Bounds Checking, and Column Aggregation"
    difficulty: "Hard"
    keyFormulas:
      - "For a 2D array `grid`, `grid.length` is the number of rows and `grid[0].length` is the number of columns (for non-empty rectangular grids)"
      - "Always check `r - 1 >= 0`, `r + 1 < grid.length`, `c - 1 >= 0`, and `c + 1 < grid[0].length` before accessing orthogonal neighbors"
    heuristic: "Separate neighbor boundary checks cleanly and hold the column index `c` fixed in the outer loop when finding column-by-column maxima."
    actionStep: "Practice writing 2D array methods that inspect orthogonal neighbors without `ArrayIndexOutOfBoundsException` and aggregate across columns."
    stimulus: |
      An environmental grid stores elevation readings (in meters) in a rectangular 2D `int` array `heights` with at least `1` row and `1` column.

      ```java
      public class TerrainMap
      {
          private int[][] heights;

          public TerrainMap(int[][] initialHeights)
          {
              heights = initialHeights;
          }

          /**
           * Returns true if heights[row][col] is strictly greater than all existing
           * orthogonal neighbors (up, down, left, right); returns false otherwise.
           * Precondition: 0 <= row < heights.length and 0 <= col < heights[0].length
           */
          public boolean isLocalPeak(int row, int col)
          {
              /* to be implemented in part (a) */
          }

          /**
           * Returns a 1D int array of length heights[0].length where element c
           * is the maximum elevation found in column c of heights.
           */
          public int[] columnPeaks()
          {
              /* to be implemented in part (b) */
          }
      }
      ```
    prompt: |
      **(a)** Write the `isLocalPeak` method. The method returns `true` if `heights[row][col]` is strictly greater than every existing orthogonal neighbor (above, below, to the left, and to the right), and `false` otherwise. Cells on the border or corner of `heights` only compare against neighbors that exist within the array bounds.

      **(b)** Write the `columnPeaks` method. The method returns a new 1D `int[]` array of length `heights[0].length` in which the element at index `c` is the largest integer in column `c` of `heights`.
    sampleSolution: |
      ```java
      public boolean isLocalPeak(int row, int col)
      {
          int current = heights[row][col];

          if (row > 0 && heights[row - 1][col] >= current)
          {
              return false;
          }
          if (row < heights.length - 1 && heights[row + 1][col] >= current)
          {
              return false;
          }
          if (col > 0 && heights[row][col - 1] >= current)
          {
              return false;
          }
          if (col < heights[0].length - 1 && heights[row][col + 1] >= current)
          {
              return false;
          }

          return true;
      }

      public int[] columnPeaks()
      {
          int numCols = heights[0].length;
          int[] peaks = new int[numCols];

          for (int c = 0; c < numCols; c++)
          {
              int maxInCol = heights[0][c];
              for (int r = 1; r < heights.length; r++)
              {
                  if (heights[r][c] > maxInCol)
                  {
                      maxInCol = heights[r][c];
                  }
              }
              peaks[c] = maxInCol;
          }

          return peaks;
      }
      ```
    explanation: |
      ### Takeoff: What were you asked to build?
      Implement two 2D array methods in `TerrainMap`: `isLocalPeak(int row, int col)` to return `true` only when `heights[row][col]` is strictly greater than all existing orthogonal neighbors (safely guarding borders and corners), and `columnPeaks()` to return a new 1D `int[]` holding the maximum value in each column.

      :::trace
      == step: Part (a) — Guard Orthogonal Neighbor Checks Safely
      -- state: up: row > 0 | down: row < len - 1 | left: col > 0 | right: col < cols - 1
      -- why: Always verify index bounds before reading a neighbor so border and corner cells never throw ArrayIndexOutOfBoundsException.

      ```java
      int current = heights[row][col];

      if (row > 0 && heights[row - 1][col] >= current) {
          return false; // up neighbor >= current
      }
      if (row < heights.length - 1 && heights[row + 1][col] >= current) {
          return false; // down neighbor >= current
      }
      ```

      == step: Part (a) — Check Left/Right Neighbors and Return true
      -- state: tie or greater neighbor -> false | all existing neighbors < current -> true
      -- why: Checking >= current (not >) rejects ties because a local peak must be strictly greater than every adjacent cell.

      ```java
      if (col > 0 && heights[row][col - 1] >= current) {
          return false; // left neighbor >= current
      }
      if (col < heights[0].length - 1 && heights[row][col + 1] >= current) {
          return false; // right neighbor >= current
      }
      return true;
      ```

      == step: Part (b) — Scan Each Column with Outer col and Inner row
      -- state: peaks length = heights[0].length | seed maxInCol = heights[0][c]
      -- why: Seeding maxInCol with heights[0][c] works even when an entire column has negative values, and looping c outside / r inside finds each column's peak.

      ```java
      int numCols = heights[0].length;
      int[] peaks = new int[numCols];

      for (int c = 0; c < numCols; c++) {
          int maxInCol = heights[0][c]; // safe for negative elevations
          for (int r = 1; r < heights.length; r++) {
              if (heights[r][c] > maxInCol) {
                  maxInCol = heights[r][c];
              }
          }
          peaks[c] = maxInCol;
      }
      return peaks;
      ```
      :::

      ---

      ### Landing: Common Rubric Pitfalls
      * **Unchecked Border/Corner Indexing:** Accessing `heights[row - 1][col]` or `heights[row + 1][col]` without checking boundary conditions first causes an `ArrayIndexOutOfBoundsException` on edge rows or columns.
      * **Using `>` Instead of `>=` on Neighbor Failure:** Returning `false` only when a neighbor is strictly greater (`>`) mistakenly treats an equal-height neighbor as failing the strict-peak requirement.
      * **Initializing `maxInCol = 0`:** Starting `maxInCol` at `0` instead of `heights[0][c]` fails whenever all elevations in a column are negative.