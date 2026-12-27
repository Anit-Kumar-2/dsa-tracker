export const starterProblems = [
  {
    "id": "1",
    "title": "Contains Duplicate",
    "url": "https://leetcode.com/problems/contains-duplicate/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Insert elements into an unordered_set; return true if already seen in O(n) time."
  },
  {
    "id": "2",
    "title": "Valid Anagram",
    "url": "https://leetcode.com/problems/valid-anagram/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Use a 26-size frequency array; increment for s and decrement for t in O(n) time."
  },
  {
    "id": "3",
    "title": "Two Sum",
    "url": "https://leetcode.com/problems/two-sum/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Use unordered_map to store value -> index and check (target - num) in O(n) time."
  },
  {
    "id": "4",
    "title": "Group Anagrams",
    "url": "https://leetcode.com/problems/group-anagrams/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Use a 26-char frequency signature (or sorted string) as hash map key to group words."
  },
  {
    "id": "5",
    "title": "Top K Frequent Elements",
    "url": "https://leetcode.com/problems/top-k-frequent-elements/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Count frequencies, then use bucket sort by frequency (size n+1) in O(n) time."
  },
  {
    "id": "6",
    "title": "Product of Array Except Self",
    "url": "https://leetcode.com/problems/product-of-array-except-self/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Prefix product pass left-to-right, then suffix product pass right-to-left in O(1) extra space."
  },
  {
    "id": "7",
    "title": "Valid Sudoku",
    "url": "https://leetcode.com/problems/valid-sudoku/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Track seen digits per row, column, and 3x3 box using bitmasks or hash sets."
  },
  {
    "id": "8",
    "title": "Longest Consecutive Sequence",
    "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Put all numbers in unordered_set; expand forward only from sequence starts (num - 1 absent) in O(n)."
  },
  {
    "id": "9",
    "title": "Valid Palindrome",
    "url": "https://leetcode.com/problems/valid-palindrome/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Two pointers from both ends; skip non-alphanumeric chars and compare lowercase."
  },
  {
    "id": "10",
    "title": "Two Sum II Input Array Is Sorted",
    "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Two pointers (left, right); shrink right if sum > target, advance left if sum < target."
  },
  {
    "id": "11",
    "title": "3Sum",
    "url": "https://leetcode.com/problems/3sum/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort array, fix nums[i] (skip duplicates), then run two-pointer search for -nums[i] in O(n^2)."
  },
  {
    "id": "12",
    "title": "Container With Most Water",
    "url": "https://leetcode.com/problems/container-with-most-water/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Two pointers from both ends; move the shorter height inward to maximize area."
  },
  {
    "id": "13",
    "title": "Trapping Rain Water",
    "url": "https://leetcode.com/problems/trapping-rain-water/",
    "topic": "Two Pointers",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Two pointers tracking leftMax and rightMax; trap water on the smaller side in O(1) space."
  },
  {
    "id": "14",
    "title": "Best Time to Buy And Sell Stock",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "topic": "Sliding Window",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Track minimum price seen so far and update max profit in one O(n) pass."
  },
  {
    "id": "15",
    "title": "Longest Substring Without Repeating Characters",
    "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sliding window with last-seen index map; jump left pointer past duplicates in O(n)."
  },
  {
    "id": "16",
    "title": "Longest Repeating Character Replacement",
    "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sliding window tracking maxFreq; shrink left when (windowLen - maxFreq) > k."
  },
  {
    "id": "17",
    "title": "Permutation In String",
    "url": "https://leetcode.com/problems/permutation-in-string/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Fixed-size sliding window of length s1.size() comparing 26-char frequency arrays."
  },
  {
    "id": "18",
    "title": "Minimum Window Substring",
    "url": "https://leetcode.com/problems/minimum-window-substring/",
    "topic": "Sliding Window",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sliding window tracking needed char counts; expand right until valid, then shrink left."
  },
  {
    "id": "19",
    "title": "Sliding Window Maximum",
    "url": "https://leetcode.com/problems/sliding-window-maximum/",
    "topic": "Sliding Window",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Monotonic decreasing deque storing indices; evict out-of-window front and smaller back elements in O(n)."
  },
  {
    "id": "20",
    "title": "Valid Parentheses",
    "url": "https://leetcode.com/problems/valid-parentheses/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Push opening brackets onto stack; on closing bracket, verify top matches in O(n)."
  },
  {
    "id": "21",
    "title": "Min Stack",
    "url": "https://leetcode.com/problems/min-stack/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Maintain a parallel min-stack (or store (val, currentMin) pairs) for O(1) getMin."
  },
  {
    "id": "22",
    "title": "Evaluate Reverse Polish Notation",
    "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Push numbers onto stack; on operator, pop two operands, apply, and push result."
  },
  {
    "id": "23",
    "title": "Daily Temperatures",
    "url": "https://leetcode.com/problems/daily-temperatures/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Monotonic decreasing stack of indices; resolve warmer days as soon as a higher temp appears."
  },
  {
    "id": "24",
    "title": "Car Fleet",
    "url": "https://leetcode.com/problems/car-fleet/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort cars by position descending; compute arrival time to target and count new slower fleets."
  },
  {
    "id": "25",
    "title": "Largest Rectangle In Histogram",
    "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "topic": "Stack",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Monotonic increasing stack of indices; pop taller bars to compute width between smaller boundaries."
  },
  {
    "id": "26",
    "title": "Binary Search",
    "url": "https://leetcode.com/problems/binary-search/",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Standard binary search using mid = low + (high - low) / 2 to avoid integer overflow."
  },
  {
    "id": "27",
    "title": "Search a 2D Matrix",
    "url": "https://leetcode.com/problems/search-a-2d-matrix/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Treat m x n matrix as a sorted 1D array of size m*n; map mid to (mid/n, mid%n)."
  },
  {
    "id": "28",
    "title": "Koko Eating Bananas",
    "url": "https://leetcode.com/problems/koko-eating-bananas/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary search on answer speed [1, max(piles)]; check if total ceil(pile/mid) hours <= h."
  },
  {
    "id": "29",
    "title": "Find Minimum In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary search comparing nums[mid] with nums[high]; discard the sorted half not holding the pivot."
  },
  {
    "id": "30",
    "title": "Search In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Identify which half is sorted at mid, then check if target lies inside its range."
  },
  {
    "id": "31",
    "title": "Time Based Key Value Store",
    "url": "https://leetcode.com/problems/time-based-key-value-store/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Map key -> sorted list of (timestamp, value); binary search (upper_bound) for <= timestamp."
  },
  {
    "id": "32",
    "title": "Median of Two Sorted Arrays",
    "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "topic": "Binary Search",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Binary search partition on the smaller array so leftMax <= rightMin in O(log(min(m, n)))."
  },
  {
    "id": "33",
    "title": "Reverse Linked List",
    "url": "https://leetcode.com/problems/reverse-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Iteratively reverse pointers using prev, curr, and next in O(n) time and O(1) space."
  },
  {
    "id": "34",
    "title": "Merge Two Sorted Lists",
    "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Use a dummy head and attach the smaller of l1/l2 node step by step."
  },
  {
    "id": "35",
    "title": "Linked List Cycle",
    "url": "https://leetcode.com/problems/linked-list-cycle/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Floyd's slow (1 step) and fast (2 steps) pointers; cycle exists if they meet."
  },
  {
    "id": "36",
    "title": "Reorder List",
    "url": "https://leetcode.com/problems/reorder-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Find middle with slow/fast, reverse second half in-place, then merge halves alternately."
  },
  {
    "id": "37",
    "title": "Remove Nth Node From End of List",
    "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Use dummy node + two pointers spaced n apart; advance together until fast hits tail."
  },
  {
    "id": "38",
    "title": "Copy List With Random Pointer",
    "url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Interweave cloned nodes after originals, wire random pointers, then separate lists in O(1) space."
  },
  {
    "id": "39",
    "title": "Add Two Numbers",
    "url": "https://leetcode.com/problems/add-two-numbers/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Traverse both lists adding digits with carry; append new nodes until both lists and carry finish."
  },
  {
    "id": "40",
    "title": "Find The Duplicate Number",
    "url": "https://leetcode.com/problems/find-the-duplicate-number/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Treat array values as next pointers and apply Floyd's cycle detection (Phase 1 + Phase 2)."
  },
  {
    "id": "41",
    "title": "LRU Cache",
    "url": "https://leetcode.com/problems/lru-cache/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Doubly linked list for O(1) recency updates + unordered_map<key, node*> for O(1) lookup."
  },
  {
    "id": "42",
    "title": "Merge K Sorted Lists",
    "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "topic": "Linked List",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Push each list's head into a min-heap (priority_queue) and pop smallest in O(N log k)."
  },
  {
    "id": "43",
    "title": "Reverse Nodes In K Group",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "topic": "Linked List",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Check if k nodes remain, reverse that k-node segment, and link to next group recursively/iteratively."
  },
  {
    "id": "44",
    "title": "Invert Binary Tree",
    "url": "https://leetcode.com/problems/invert-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Swap left and right children recursively (DFS) or level by level (BFS)."
  },
  {
    "id": "45",
    "title": "Maximum Depth of Binary Tree",
    "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Return 1 + max(depth(left), depth(right)) via DFS (or count BFS levels)."
  },
  {
    "id": "46",
    "title": "Diameter of Binary Tree",
    "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS returning height while updating global max(leftHeight + rightHeight) at every node."
  },
  {
    "id": "47",
    "title": "Balanced Binary Tree",
    "url": "https://leetcode.com/problems/balanced-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Bottom-up DFS returning -1 if any subtree is unbalanced, else 1 + max(lh, rh) in O(n)."
  },
  {
    "id": "48",
    "title": "Same Tree",
    "url": "https://leetcode.com/problems/same-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Recursively check both roots match in value and both left/right subtrees are identical."
  },
  {
    "id": "49",
    "title": "Subtree of Another Tree",
    "url": "https://leetcode.com/problems/subtree-of-another-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Check isSameTree at each node (or serialize both trees and run KMP substring match)."
  },
  {
    "id": "50",
    "title": "Lowest Common Ancestor of a Binary Search Tree",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Walk down from root: go left if both p,q < root, right if both > root, else root is LCA."
  },
  {
    "id": "51",
    "title": "Binary Tree Level Order Traversal",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS using a queue; process levelSize = q.size() nodes per level."
  },
  {
    "id": "52",
    "title": "Binary Tree Right Side View",
    "url": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS taking the last node of each level (or reverse preorder DFS recording first node per depth)."
  },
  {
    "id": "53",
    "title": "Count Good Nodes In Binary Tree",
    "url": "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS passing maxVal seen on path from root; count node if val >= maxVal."
  },
  {
    "id": "54",
    "title": "Validate Binary Search Tree",
    "url": "https://leetcode.com/problems/validate-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS passing strict (minBound, maxBound) range down to every node using long long bounds."
  },
  {
    "id": "55",
    "title": "Kth Smallest Element In a Bst",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Inorder traversal (iterative stack) visits BST in sorted order; return the kth popped node."
  },
  {
    "id": "56",
    "title": "Construct Binary Tree From Preorder And Inorder Traversal",
    "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "First preorder element is root; use hash map of inorder indices to split left/right subtrees in O(n)."
  },
  {
    "id": "57",
    "title": "Binary Tree Maximum Path Sum",
    "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Postorder DFS returning max single-branch gain (>= 0) while updating global max with left + root + right."
  },
  {
    "id": "58",
    "title": "Serialize And Deserialize Binary Tree",
    "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Preorder DFS (or BFS) with '#' markers for nulls; rebuild using a queue/index pointer."
  },
  {
    "id": "59",
    "title": "Kth Largest Element In a Stream",
    "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "topic": "Heap / Priority Queue",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Maintain a min-heap of size at most k; top of heap is always the kth largest."
  },
  {
    "id": "60",
    "title": "K Closest Points to Origin",
    "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
    "topic": "Heap / Priority Queue",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Keep a max-heap of size k by squared distance (or Quickselect in O(n) average)."
  },
  {
    "id": "61",
    "title": "Kth Largest Element In An Array",
    "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "topic": "Heap / Priority Queue",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Use Quickselect in O(n) average time (or min-heap of size k in O(n log k))."
  },
  {
    "id": "62",
    "title": "Task Scheduler",
    "url": "https://leetcode.com/problems/task-scheduler/",
    "topic": "Heap / Priority Queue",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy formula: max(tasks.size(), (maxFreq - 1) * (n + 1) + countMaxFreq)."
  },
  {
    "id": "63",
    "title": "Find Median From Data Stream",
    "url": "https://leetcode.com/problems/find-median-from-data-stream/",
    "topic": "Heap / Priority Queue",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Two heaps: max-heap for lower half, min-heap for upper half; keep sizes balanced within 1."
  },
  {
    "id": "64",
    "title": "Subsets",
    "url": "https://leetcode.com/problems/subsets/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtracking pick/not-pick (or iterate and append current num to all existing subsets)."
  },
  {
    "id": "65",
    "title": "Combination Sum",
    "url": "https://leetcode.com/problems/combination-sum/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtracking allowing reuse of index i (stay at i) when candidates[i] <= remaining target."
  },
  {
    "id": "66",
    "title": "Combination Sum II",
    "url": "https://leetcode.com/problems/combination-sum-ii/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort array; backtrack moving to i+1 and skip duplicates at same recursion level (i > start)."
  },
  {
    "id": "67",
    "title": "Permutations",
    "url": "https://leetcode.com/problems/permutations/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack swapping elements at index i with j >= i (or track used[] boolean array)."
  },
  {
    "id": "68",
    "title": "Subsets II",
    "url": "https://leetcode.com/problems/subsets-ii/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort array; in backtracking loop, skip nums[i] == nums[i-1] when i > start."
  },
  {
    "id": "69",
    "title": "Generate Parentheses",
    "url": "https://leetcode.com/problems/generate-parentheses/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack tracking open and close counts; add '(' if open < n and ')' if close < open."
  },
  {
    "id": "70",
    "title": "Word Search",
    "url": "https://leetcode.com/problems/word-search/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS from each matching cell marking visited in-place; backtrack on mismatch."
  },
  {
    "id": "71",
    "title": "Palindrome Partitioning",
    "url": "https://leetcode.com/problems/palindrome-partitioning/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack cutting at every index j where s[i..j] is a palindrome."
  },
  {
    "id": "72",
    "title": "Letter Combinations of a Phone Number",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack index by index over digit-to-letters mapping to build all strings."
  },
  {
    "id": "73",
    "title": "N Queens",
    "url": "https://leetcode.com/problems/n-queens/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Place one queen per row; backtrack tracking occupied cols, (r - c) diag, and (r + c) anti-diag."
  },
  {
    "id": "74",
    "title": "Implement Trie Prefix Tree",
    "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Each node holds children[26] and isEnd flag; insert/search/startsWith in O(L) time."
  },
  {
    "id": "75",
    "title": "Design Add And Search Words Data Structure",
    "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Trie insert + DFS search that branches over all 26 children on '.' wildcard."
  },
  {
    "id": "76",
    "title": "Word Search II",
    "url": "https://leetcode.com/problems/word-search-ii/",
    "topic": "Tries",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Insert all words into a Trie, then run grid DFS pruning dead branches and matched words."
  },
  {
    "id": "77",
    "title": "Number of Islands",
    "url": "https://leetcode.com/problems/number-of-islands/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Iterate grid; whenever '1' is found, increment count and flood-fill its component via DFS/BFS."
  },
  {
    "id": "78",
    "title": "Max Area of Island",
    "url": "https://leetcode.com/problems/max-area-of-island/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS/BFS each unvisited '1' component to count cells and track the maximum area."
  },
  {
    "id": "79",
    "title": "Clone Graph",
    "url": "https://leetcode.com/problems/clone-graph/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS/BFS with unordered_map<Node*, Node*> mapping original nodes to clones to handle cycles."
  },
  {
    "id": "80",
    "title": "Rotting Oranges",
    "url": "https://leetcode.com/problems/rotting-oranges/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Multi-source BFS pushing all initial rotten oranges (2) into queue; track minutes level by level."
  },
  {
    "id": "81",
    "title": "Pacific Atlantic Water Flow",
    "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reverse DFS/BFS inward from Pacific and Atlantic borders to higher/equal cells; take intersection."
  },
  {
    "id": "82",
    "title": "Surrounded Regions",
    "url": "https://leetcode.com/problems/surrounded-regions/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS/BFS from border 'O's to mark safe cells, then flip all remaining unmarked 'O's to 'X'."
  },
  {
    "id": "83",
    "title": "Course Schedule",
    "url": "https://leetcode.com/problems/course-schedule/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Detect cycle in directed graph via Kahn's BFS topological sort (in-degree == 0) or 3-state DFS."
  },
  {
    "id": "84",
    "title": "Course Schedule II",
    "url": "https://leetcode.com/problems/course-schedule-ii/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Run Kahn's BFS topological sort; return ordering if all numCourses nodes are processed."
  },
  {
    "id": "85",
    "title": "Redundant Connection",
    "url": "https://leetcode.com/problems/redundant-connection/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Union-Find (DSU) with path compression and union by rank; first edge connecting same root is redundant."
  },
  {
    "id": "86",
    "title": "Word Ladder",
    "url": "https://leetcode.com/problems/word-ladder/",
    "topic": "Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Shortest path via BFS generating 1-letter wildcards/neighbors; remove visited words from set."
  },
  {
    "id": "87",
    "title": "Network Delay Time",
    "url": "https://leetcode.com/problems/network-delay-time/",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Dijkstra's algorithm with min-heap from source k; answer is max shortest distance if all reached."
  },
  {
    "id": "88",
    "title": "Reconstruct Itinerary",
    "url": "https://leetcode.com/problems/reconstruct-itinerary/",
    "topic": "Advanced Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Hierholzer's Eulerian path DFS using min-heap adjacency lists; append airport postorder and reverse."
  },
  {
    "id": "89",
    "title": "Min Cost to Connect All Points",
    "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Prim's algorithm with min-heap (or Kruskal's with DSU) using Manhattan distance as edge weights."
  },
  {
    "id": "90",
    "title": "Swim In Rising Water",
    "url": "https://leetcode.com/problems/swim-in-rising-water/",
    "topic": "Advanced Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Dijkstra's min-heap tracking max elevation along path from (0,0) to (n-1,n-1)."
  },
  {
    "id": "91",
    "title": "Cheapest Flights Within K Stops",
    "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Bellman-Ford relaxed exactly k+1 times using a temp distance copy each round."
  },
  {
    "id": "92",
    "title": "Climbing Stairs",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "1-D Fibonacci DP: dp[i] = dp[i-1] + dp[i-2] in O(1) space using two variables."
  },
  {
    "id": "93",
    "title": "House Robber",
    "url": "https://leetcode.com/problems/house-robber/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1-D DP: dp[i] = max(dp[i-1], dp[i-2] + nums[i]) in O(1) space."
  },
  {
    "id": "94",
    "title": "House Robber II",
    "url": "https://leetcode.com/problems/house-robber-ii/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Run House Robber twice: once on [0..n-2] and once on [1..n-1]; take the max."
  },
  {
    "id": "95",
    "title": "Longest Palindromic Substring",
    "url": "https://leetcode.com/problems/longest-palindromic-substring/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Expand around every center (odd and even lengths) in O(n^2) time and O(1) space."
  },
  {
    "id": "96",
    "title": "Palindromic Substrings",
    "url": "https://leetcode.com/problems/palindromic-substrings/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Expand around every odd and even center, counting each valid palindrome in O(n^2) time."
  },
  {
    "id": "97",
    "title": "Decode Ways",
    "url": "https://leetcode.com/problems/decode-ways/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1-D DP: add dp[i-1] if 1-digit valid (1-9) and dp[i-2] if 2-digit valid (10-26)."
  },
  {
    "id": "98",
    "title": "Coin Change",
    "url": "https://leetcode.com/problems/coin-change/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Unbounded knapsack 1-D DP: dp[a] = min(dp[a], 1 + dp[a - coin]) for each coin."
  },
  {
    "id": "99",
    "title": "Maximum Product Subarray",
    "url": "https://leetcode.com/problems/maximum-product-subarray/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Track both currMax and currMin at each index because negative numbers flip signs."
  },
  {
    "id": "100",
    "title": "Word Break",
    "url": "https://leetcode.com/problems/word-break/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1-D DP: dp[i] is true if any j < i has dp[j] true and s[j..i) is in dictionary set."
  },
  {
    "id": "101",
    "title": "Longest Increasing Subsequence",
    "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Patience sorting with tails array + binary search (lower_bound) in O(n log n) time."
  },
  {
    "id": "102",
    "title": "Partition Equal Subset Sum",
    "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "0/1 subset-sum 1-D DP for target = totalSum / 2; iterate sum backwards."
  },
  {
    "id": "103",
    "title": "Unique Paths",
    "url": "https://leetcode.com/problems/unique-paths/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-D grid DP dp[r][c] = dp[r-1][c] + dp[r][c-1] (space-optimized to 1D row or nCr)."
  },
  {
    "id": "104",
    "title": "Longest Common Subsequence",
    "url": "https://leetcode.com/problems/longest-common-subsequence/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-D DP: if s1[i]==s2[j] take 1 + dp[i-1][j-1], else max(dp[i-1][j], dp[i][j-1])."
  },
  {
    "id": "105",
    "title": "Best Time to Buy And Sell Stock With Cooldown",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "State-machine DP tracking 3 states each day: hold, sold (cooldown next), and rest."
  },
  {
    "id": "106",
    "title": "Coin Change II",
    "url": "https://leetcode.com/problems/coin-change-ii/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Unbounded knapsack combinations: outer loop over coins, inner loop dp[a] += dp[a - coin]."
  },
  {
    "id": "107",
    "title": "Target Sum",
    "url": "https://leetcode.com/problems/target-sum/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reduce to subset sum count: P = (total + target) / 2 using 0/1 knapsack 1-D DP."
  },
  {
    "id": "108",
    "title": "Interleaving String",
    "url": "https://leetcode.com/problems/interleaving-string/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-D DP: dp[i][j] checks if s1[0..i) and s2[0..j) can form s3[0..i+j)."
  },
  {
    "id": "109",
    "title": "Longest Increasing Path In a Matrix",
    "url": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "DFS + 2-D memoization exploring strictly greater neighbors in O(m * n) time."
  },
  {
    "id": "110",
    "title": "Distinct Subsequences",
    "url": "https://leetcode.com/problems/distinct-subsequences/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "2-D DP: if s[i]==t[j], dp[i][j] = dp[i-1][j-1] + dp[i-1][j], else dp[i-1][j]."
  },
  {
    "id": "111",
    "title": "Edit Distance",
    "url": "https://leetcode.com/problems/edit-distance/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-D DP: match takes dp[i-1][j-1], mismatch takes 1 + min(insert, delete, replace)."
  },
  {
    "id": "112",
    "title": "Burst Balloons",
    "url": "https://leetcode.com/problems/burst-balloons/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Interval DP (MCM pattern): pad with 1s and choose the LAST balloon k to burst in (l, r)."
  },
  {
    "id": "113",
    "title": "Regular Expression Matching",
    "url": "https://leetcode.com/problems/regular-expression-matching/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "2-D DP handling '.' wildcard and '*' (zero occurrences dp[i][j-2] or repeat dp[i-1][j])."
  },
  {
    "id": "114",
    "title": "Maximum Subarray",
    "url": "https://leetcode.com/problems/maximum-subarray/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Kadane's algorithm — reset running sum when it drops below 0 and track max sum."
  },
  {
    "id": "115",
    "title": "Jump Game",
    "url": "https://leetcode.com/problems/jump-game/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy: track farthest reachable index; fail immediately if current index > maxReach."
  },
  {
    "id": "116",
    "title": "Jump Game II",
    "url": "https://leetcode.com/problems/jump-game-ii/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy BFS-like levels: track currentEnd and farthest; increment jumps when reaching currentEnd."
  },
  {
    "id": "117",
    "title": "Gas Station",
    "url": "https://leetcode.com/problems/gas-station/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "If total gas >= total cost, reset start = i + 1 whenever running tank drops below 0."
  },
  {
    "id": "118",
    "title": "Hand of Straights",
    "url": "https://leetcode.com/problems/hand-of-straights/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Count frequencies in sorted map; greedily form groupSize consecutive runs from smallest card."
  },
  {
    "id": "119",
    "title": "Merge Triplets to Form Target Triplet",
    "url": "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Filter out triplets exceeding target in any coordinate; check if remaining hit all 3 target values."
  },
  {
    "id": "120",
    "title": "Partition Labels",
    "url": "https://leetcode.com/problems/partition-labels/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Record last index of each char; extend partition end to max(end, last[c]) and cut at i == end."
  },
  {
    "id": "121",
    "title": "Valid Parenthesis String",
    "url": "https://leetcode.com/problems/valid-parenthesis-string/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy tracking [minOpen, maxOpen] range of possible '('; fail if maxOpen < 0, valid if minOpen == 0."
  },
  {
    "id": "122",
    "title": "Insert Interval",
    "url": "https://leetcode.com/problems/insert-interval/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Add intervals ending before new, merge all overlapping intervals, then append the rest in O(n)."
  },
  {
    "id": "123",
    "title": "Merge Intervals",
    "url": "https://leetcode.com/problems/merge-intervals/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort by start time; merge current interval into last if start <= last.end."
  },
  {
    "id": "124",
    "title": "Non Overlapping Intervals",
    "url": "https://leetcode.com/problems/non-overlapping-intervals/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort by end time; greedily keep earliest-ending interval and count overlapping removals."
  },
  {
    "id": "125",
    "title": "Minimum Interval to Include Each Query",
    "url": "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
    "topic": "Intervals",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort intervals and queries; sweep with min-heap keyed by interval length, popping expired ends."
  },
  {
    "id": "126",
    "title": "Rotate Image",
    "url": "https://leetcode.com/problems/rotate-image/",
    "topic": "Math & Geometry",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Transpose the matrix in-place, then reverse every row for 90-degree clockwise rotation."
  },
  {
    "id": "127",
    "title": "Spiral Matrix",
    "url": "https://leetcode.com/problems/spiral-matrix/",
    "topic": "Math & Geometry",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Maintain top, bottom, left, right boundaries; peel outer layer clockwise and shrink bounds."
  },
  {
    "id": "128",
    "title": "Set Matrix Zeroes",
    "url": "https://leetcode.com/problems/set-matrix-zeroes/",
    "topic": "Math & Geometry",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Use first row and first column as in-place zero markers (plus 1 flag for col0) in O(1) space."
  },
  {
    "id": "129",
    "title": "Pow(x, n)",
    "url": "https://leetcode.com/problems/powx-n/",
    "topic": "Math & Geometry",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary exponentiation squaring x and halving |n| in O(log n); handle negative n with long long."
  },
  {
    "id": "130",
    "title": "Multiply Strings",
    "url": "https://leetcode.com/problems/multiply-strings/",
    "topic": "Math & Geometry",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grade-school multiplication into pos[i+j] and pos[i+j+1] array of size m+n."
  },
  {
    "id": "131",
    "title": "Single Number",
    "url": "https://leetcode.com/problems/single-number/",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "XOR all elements together; duplicate pairs cancel out leaving the unique number in O(1) space."
  },
  {
    "id": "132",
    "title": "Number of 1 Bits",
    "url": "https://leetcode.com/problems/number-of-1-bits/",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Brian Kernighan's trick: repeatedly do n &= (n - 1) to clear the lowest set bit."
  },
  {
    "id": "133",
    "title": "Counting Bits",
    "url": "https://leetcode.com/problems/counting-bits/",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "1-D DP: bits[i] = bits[i >> 1] + (i & 1) in O(n) time."
  },
  {
    "id": "134",
    "title": "Reverse Bits",
    "url": "https://leetcode.com/problems/reverse-bits/",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Loop 32 times shifting result left and OR-ing with (n & 1), then shift n right."
  },
  {
    "id": "135",
    "title": "Missing Number",
    "url": "https://leetcode.com/problems/missing-number/",
    "topic": "Bit Manipulation",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "XOR all indices [0..n] with all array values (or use n*(n+1)/2 - sum) in O(1) space."
  },
  {
    "id": "136",
    "title": "Sum of Two Integers",
    "url": "https://leetcode.com/problems/sum-of-two-integers/",
    "topic": "Bit Manipulation",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Bitwise addition: sum without carry is (a ^ b), carry is ((a & b) << 1) until carry == 0."
  },
  {
    "id": "137",
    "title": "Reverse Integer",
    "url": "https://leetcode.com/problems/reverse-integer/",
    "topic": "Bit Manipulation",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Pop last digit (x % 10) and push to rev while guarding against INT_MAX / INT_MIN overflow."
  },
  {
    "id": "138",
    "title": "Next Permutation",
    "url": "https://leetcode.com/problems/next-permutation/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Find rightmost dip nums[i] < nums[i+1], swap with rightmost larger element, then reverse suffix."
  },
  {
    "id": "139",
    "title": "Sort Colors",
    "url": "https://leetcode.com/problems/sort-colors/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Dutch National Flag 3-pointer partition (low, mid, high) in one O(n) pass and O(1) space."
  },
  {
    "id": "140",
    "title": "Merge Sorted Array",
    "url": "https://leetcode.com/problems/merge-sorted-array/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Fill nums1 from the back using 3 pointers (m-1, n-1, m+n-1) to avoid overwriting."
  },
  {
    "id": "141",
    "title": "Repeat and Missing Number",
    "url": "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Use sum and sum-of-squares equations (or XOR bucketing by rightmost set bit) in O(1) space."
  },
  {
    "id": "142",
    "title": "Count Inversions",
    "url": "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Modified merge sort: whenever left[i] > right[j], add (mid - i + 1) to inversion count."
  },
  {
    "id": "143",
    "title": "Majority Element",
    "url": "https://leetcode.com/problems/majority-element/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Boyer-Moore Voting Algorithm: track candidate and count, resetting candidate when count == 0."
  },
  {
    "id": "144",
    "title": "Majority Element II",
    "url": "https://leetcode.com/problems/majority-element-ii/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Extended Boyer-Moore Voting tracking 2 candidates and 2 counts, then verify both > n/3."
  },
  {
    "id": "145",
    "title": "Largest Subarray with 0 Sum",
    "url": "https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Store first-seen index of each prefix sum in unordered_map; update maxLen on repeat sum."
  },
  {
    "id": "146",
    "title": "Middle of the Linked List",
    "url": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Slow (1 step) and fast (2 steps) pointers; when fast reaches end, slow is at middle."
  },
  {
    "id": "147",
    "title": "Delete Node in a Linked List",
    "url": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Copy node->next->val into node and bypass node->next in O(1) time."
  },
  {
    "id": "148",
    "title": "Intersection of Two Linked Lists",
    "url": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Two pointers switch to the other list's head upon hitting null; they meet at intersection in O(m+n)."
  },
  {
    "id": "149",
    "title": "Palindrome Linked List",
    "url": "https://leetcode.com/problems/palindrome-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Find middle, reverse second half in-place, compare both halves, and optionally restore."
  },
  {
    "id": "150",
    "title": "Linked List Cycle II",
    "url": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Floyd's slow/fast meet inside cycle; reset one pointer to head and advance both 1 step to find entry."
  },
  {
    "id": "151",
    "title": "Flatten Linked List",
    "url": "https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recursively flatten right lists, then merge two bottom-sorted linked lists like merge sort."
  },
  {
    "id": "152",
    "title": "Rotate List",
    "url": "https://leetcode.com/problems/rotate-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Compute length, connect tail to head to form a ring, and break at (len - k % len) steps."
  },
  {
    "id": "153",
    "title": "Remove Duplicates from Sorted Array",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Two pointers: write pointer advances only when nums[read] != nums[write]."
  },
  {
    "id": "154",
    "title": "N Meetings in One Room",
    "url": "https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Sort meetings by end time ascending; greedily pick each meeting starting after lastEnd."
  },
  {
    "id": "155",
    "title": "Minimum Platforms",
    "url": "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort arrival and departure arrays separately; two-pointer sweep tracking max concurrent trains."
  },
  {
    "id": "156",
    "title": "Job Sequencing Problem",
    "url": "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort jobs by profit descending; assign each job to latest free slot <= deadline (or use DSU)."
  },
  {
    "id": "157",
    "title": "Fractional Knapsack",
    "url": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort items by value/weight ratio descending; take full items then fraction of the last."
  },
  {
    "id": "158",
    "title": "Minimum Number of Coins",
    "url": "https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1",
    "topic": "Greedy",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Greedy for canonical currency denominations: repeatedly pick the largest coin <= remaining amount."
  },
  {
    "id": "159",
    "title": "Subset Sums",
    "url": "https://www.geeksforgeeks.org/problems/subset-sums2234/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recursive pick/not-pick carrying running sum; record sum at base case i == n."
  },
  {
    "id": "160",
    "title": "Permutation Sequence",
    "url": "https://leetcode.com/problems/permutation-sequence/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Factorial number system: pick (k / (n-1)!)th unused digit at each position in O(n^2)."
  },
  {
    "id": "161",
    "title": "Sudoku Solver",
    "url": "https://leetcode.com/problems/sudoku-solver/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Backtrack empty cells trying '1'-'9'; validate row, col, and 3x3 box using bitmasks/arrays."
  },
  {
    "id": "162",
    "title": "M-Coloring Problem",
    "url": "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack vertex by vertex trying colors 1..m; verify no adjacent vertex shares the same color."
  },
  {
    "id": "163",
    "title": "Rat in a Maze",
    "url": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack D/L/R/U (lexicographical order) marking visited cells and restoring on backtrack."
  },
  {
    "id": "164",
    "title": "Nth Root of M",
    "url": "https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Binary search on [1, m]; compute mid^n with early overflow cutoff against m."
  },
  {
    "id": "165",
    "title": "Median in Row-Wise Sorted Matrix",
    "url": "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",
    "topic": "Binary Search",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Binary search on value range [minVal, maxVal]; count <= mid per row via upper_bound."
  },
  {
    "id": "166",
    "title": "Single Element in a Sorted Array",
    "url": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary search on even indices: before the single element, pairs start at even indices (nums[mid]==nums[mid^1])."
  },
  {
    "id": "167",
    "title": "K-th Element of Two Sorted Arrays",
    "url": "https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary search partition on smaller array with left half size = k in O(log(min(m, n)))."
  },
  {
    "id": "168",
    "title": "Allocate Minimum Pages",
    "url": "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary search on answer [max(pages), sum(pages)]; greedily count students needed for max cap mid."
  },
  {
    "id": "169",
    "title": "Aggressive Cows",
    "url": "https://www.geeksforgeeks.org/problems/aggressive-cows/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort stalls and binary search on minimum distance [1, max-min]; greedily place cows."
  },
  {
    "id": "170",
    "title": "Maximum Sum Combination",
    "url": "https://www.geeksforgeeks.org/problems/maximum-sum-combination/1",
    "topic": "Heap / Priority Queue",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort both arrays descending; max-heap on (a[i]+b[j], i, j) expanding (i+1, j) and (i, j+1) with visited set."
  },
  {
    "id": "171",
    "title": "Merge K Sorted Arrays",
    "url": "https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1",
    "topic": "Heap / Priority Queue",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap storing (value, arrayIdx, elemIdx); pop min and push next element from same array."
  },
  {
    "id": "172",
    "title": "Implement Stack using Queues",
    "url": "https://leetcode.com/problems/implement-stack-using-queues/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Single queue: after pushing x, rotate the previous (size - 1) elements to the back in O(n)."
  },
  {
    "id": "173",
    "title": "Implement Queue using Stacks",
    "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Two stacks (in, out): push to in; on pop/peek, pour in -> out only when out is empty (amortized O(1))."
  },
  {
    "id": "174",
    "title": "Next Greater Element I",
    "url": "https://leetcode.com/problems/next-greater-element-i/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Monotonic decreasing stack over nums2 to map val -> nextGreater, then answer nums1 queries in O(1)."
  },
  {
    "id": "175",
    "title": "Sort a Stack",
    "url": "https://www.geeksforgeeks.org/problems/sort-a-stack/1",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recursively pop top, sort remaining stack, then insert popped element in sorted position."
  },
  {
    "id": "176",
    "title": "Online Stock Span",
    "url": "https://leetcode.com/problems/online-stock-span/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Monotonic decreasing stack of (price, span); pop <= current price and accumulate their spans."
  },
  {
    "id": "177",
    "title": "The Celebrity Problem",
    "url": "https://www.geeksforgeeks.org/problems/the-celebrity-problem/1",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Two pointers (top=0, bottom=n-1) eliminate non-celebrities in O(n), then verify the single candidate."
  },
  {
    "id": "178",
    "title": "Reverse Words in a String",
    "url": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reverse the whole string, then reverse each individual word while trimming extra spaces in O(1) space."
  },
  {
    "id": "179",
    "title": "Longest Common Prefix",
    "url": "https://leetcode.com/problems/longest-common-prefix/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Sort strings and compare first vs. last string character by character (or vertical scan)."
  },
  {
    "id": "180",
    "title": "Repeated String Match (Rabin Karp)",
    "url": "https://leetcode.com/problems/repeated-string-match/",
    "topic": "Arrays & Hashing",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Repeat a until length >= b.size() (plus at most 1 extra copy); check substring with Rabin-Karp rolling hash."
  },
  {
    "id": "181",
    "title": "Find the Index of the First Occurrence in a String (Z-Function)",
    "url": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    "topic": "Arrays & Hashing",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Build Z-array (or KMP LPS array) on pattern + '$' + text to match in O(n + m) time."
  },
  {
    "id": "182",
    "title": "Minimum Characters to Insert at Front for Palindrome",
    "url": "https://leetcode.com/problems/shortest-palindrome/",
    "topic": "Arrays & Hashing",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Compute KMP LPS on (s + '#' + reverse(s)); answer is n - lps.back()."
  },
  {
    "id": "183",
    "title": "Binary Tree Inorder Traversal",
    "url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Iterative stack (or Morris traversal threading predecessor->right for O(1) space)."
  },
  {
    "id": "184",
    "title": "Top View of Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS tracking (node, hd); store first-seen node value per horizontal distance in a map."
  },
  {
    "id": "185",
    "title": "Vertical Order Traversal of a Binary Tree",
    "url": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "BFS/DFS recording (col, row, val); sort by col, then row, then value."
  },
  {
    "id": "186",
    "title": "Maximum Width of Binary Tree",
    "url": "https://leetcode.com/problems/maximum-width-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS indexing nodes (2*i, 2*i+1) normalized by subtracting level's first index to prevent overflow."
  },
  {
    "id": "187",
    "title": "Lowest Common Ancestor of a Binary Tree",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Postorder DFS: return root if it equals p or q, or if both left and right calls return non-null."
  },
  {
    "id": "188",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Standard level-order BFS placing elements at idx or (size - 1 - idx) based on leftToRight flag."
  },
  {
    "id": "189",
    "title": "Boundary Traversal of Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Collect root, left boundary (non-leaves), all leaf nodes (DFS), then reverse right boundary (non-leaves)."
  },
  {
    "id": "190",
    "title": "Symmetric Tree",
    "url": "https://leetcode.com/problems/symmetric-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Recursively check isMirror(left, right): vals equal, left->left matches right->right, left->right matches right->left."
  },
  {
    "id": "191",
    "title": "Flatten Binary Tree to Linked List",
    "url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Morris-like link: attach curr->right to rightmost node of curr->left, then move curr->left to right in O(1) space."
  },
  {
    "id": "192",
    "title": "Children Sum in a Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/children-sum-parent/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS: verify every non-leaf node's value equals left->val + right->val (or propagate down/up if converting)."
  },
  {
    "id": "193",
    "title": "Populating Next Right Pointers in Each Node",
    "url": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Traverse level by level using already-built next pointers: left->next = right, right->next = curr->next->left in O(1) space."
  },
  {
    "id": "194",
    "title": "Search in a Binary Search Tree",
    "url": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Iteratively move left if val < root->val else right until found or null in O(h) time."
  },
  {
    "id": "195",
    "title": "Convert Sorted Array to Binary Search Tree",
    "url": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Recursively pick mid = low + (high - low) / 2 as root to guarantee height-balanced BST."
  },
  {
    "id": "196",
    "title": "Construct Binary Search Tree from Preorder Traversal",
    "url": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS passing upper bound (root->val for left, bound for right) advancing shared index in O(n)."
  },
  {
    "id": "197",
    "title": "Predecessor and Successor in BST",
    "url": "https://www.geeksforgeeks.org/problems/predecessor-and-successor/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Walk BST twice (or track during search): predecessor is max < key, successor is min > key in O(h)."
  },
  {
    "id": "198",
    "title": "Floor in BST",
    "url": "https://www.geeksforgeeks.org/problems/closest-neighbor-in-bst/1",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Walk BST: if root->val <= x, record as candidate and go right; else go left in O(h) time."
  },
  {
    "id": "199",
    "title": "Two Sum IV - Input is a BST",
    "url": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Pair a forward BST iterator (next) and reverse BST iterator (before) for O(n) time and O(h) space."
  },
  {
    "id": "200",
    "title": "Binary Search Tree Iterator",
    "url": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Controlled inorder traversal pushing left spine onto stack for O(1) amortized next() and O(h) space."
  },
  {
    "id": "201",
    "title": "Largest BST in Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/largest-bst/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Postorder DFS returning (minVal, maxVal, maxSize) per subtree; merge if left.max < root < right.min."
  },
  {
    "id": "202",
    "title": "Binary Tree to Doubly Linked List",
    "url": "https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Inorder DFS keeping a prev pointer; link prev->right = curr and curr->left = prev in-place."
  },
  {
    "id": "203",
    "title": "Count Distinct Elements in Every Window",
    "url": "https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1",
    "topic": "Sliding Window",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Fixed-size sliding window of size k with unordered_map frequency counts; erase keys dropping to 0."
  },
  {
    "id": "204",
    "title": "Flood Fill",
    "url": "https://leetcode.com/problems/flood-fill/",
    "topic": "Graphs",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS/BFS from (sr, sc) recoloring connected 4-directional cells matching original color (guard if old == new)."
  },
  {
    "id": "205",
    "title": "Detect Cycle in Undirected Graph (BFS)",
    "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS storing (node, parent); cycle exists if a visited neighbor is not the current node's parent."
  },
  {
    "id": "206",
    "title": "Detect Cycle in Directed Graph (DFS)",
    "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS with visited[] and pathVis[] (current recursion stack); back-edge to pathVis node means cycle."
  },
  {
    "id": "207",
    "title": "Topological Sort (BFS / Kahn's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/topological-sort/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Compute in-degrees, push all 0 in-degree nodes to queue, and decrement neighbor in-degrees as you pop."
  },
  {
    "id": "208",
    "title": "Is Graph Bipartite? (BFS)",
    "url": "https://leetcode.com/problems/is-graph-bipartite/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-color graph via BFS/DFS across all components; return false if any edge connects same-colored nodes."
  },
  {
    "id": "209",
    "title": "Strongly Connected Components (Kosaraju's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/strongly-connected-component-tarjanss-algo-1587115621/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1) DFS finish-time stack, 2) transpose graph, 3) DFS in stack order to count/extract SCCs in O(V+E)."
  },
  {
    "id": "210",
    "title": "Dijkstra's Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap priority_queue of (dist, node) relaxing non-negative weighted edges in O((V+E) log V)."
  },
  {
    "id": "211",
    "title": "Bellman-Ford Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Relax all E edges (V - 1) times; one extra pass detects negative weight cycles in O(V*E)."
  },
  {
    "id": "212",
    "title": "Floyd Warshall Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "All-pairs shortest paths 3-loop DP: dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) in O(V^3)."
  },
  {
    "id": "213",
    "title": "Minimum Spanning Tree (Prim's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap greedily expanding lowest-weight edge from visited MST set to an unvisited vertex."
  },
  {
    "id": "214",
    "title": "Minimum Spanning Tree (Kruskal's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree-kruskals-algorithm/1",
    "topic": "Advanced Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort all edges by weight ascending; add edge if DSU union(u, v) merges two different components."
  },
  {
    "id": "215",
    "title": "0-1 Knapsack Problem",
    "url": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1-D DP iterating capacity W down to wt[i]: dp[w] = max(dp[w], val[i] + dp[w - wt[i]])."
  },
  {
    "id": "216",
    "title": "Minimum Path Sum",
    "url": "https://leetcode.com/problems/minimum-path-sum/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-D grid DP: dp[r][c] = grid[r][c] + min(dp[r-1][c], dp[r][c-1]) (space-optimized to 1D row)."
  },
  {
    "id": "217",
    "title": "Rod Cutting",
    "url": "https://www.geeksforgeeks.org/problems/rod-cutting0840/1",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Unbounded knapsack 1-D DP: dp[len] = max(dp[len], price[cut-1] + dp[len - cut])."
  },
  {
    "id": "218",
    "title": "Super Egg Drop",
    "url": "https://leetcode.com/problems/super-egg-drop/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "DP by moves and eggs: dp[m][k] = dp[m-1][k-1] + dp[m-1][k] + 1; find min moves >= n floors in O(k log n)."
  },
  {
    "id": "219",
    "title": "Palindrome Partitioning II",
    "url": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "topic": "2-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Precompute isPal[i][j] (or expand centers) + 1-D DP dp[i] = min cuts for prefix s[0..i]."
  },
  {
    "id": "220",
    "title": "Maximum Profit in Job Scheduling",
    "url": "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
    "topic": "1-D Dynamic Programming",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort jobs by end time; DP + binary search for latest non-overlapping job in O(n log n)."
  },
  {
    "id": "221",
    "title": "Maximum XOR of Two Numbers in an Array",
    "url": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Insert 31-bit binary representations into a bitwise Trie; greedily pick opposite bit for each num."
  },
  {
    "id": "222",
    "title": "Maximum XOR With an Element From Array",
    "url": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
    "topic": "Tries",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort nums and offline queries by max limit m; insert nums <= m into bitwise Trie before querying."
  }
]