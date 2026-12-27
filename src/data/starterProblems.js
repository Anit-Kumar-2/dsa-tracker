export const starterProblems = [
  {
    "id": "1",
    "title": "Contains Duplicate",
    "url": "https://leetcode.com/problems/contains-duplicate/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "unordered_set seen check; O(n)"
  },
  {
    "id": "2",
    "title": "Valid Anagram",
    "url": "https://leetcode.com/problems/valid-anagram/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "26-char freq array; O(n)"
  },
  {
    "id": "3",
    "title": "Two Sum",
    "url": "https://leetcode.com/problems/two-sum/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "unordered_map val -> idx; O(n)"
  },
  {
    "id": "4",
    "title": "Group Anagrams",
    "url": "https://leetcode.com/problems/group-anagrams/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "26-char freq key in hash map"
  },
  {
    "id": "5",
    "title": "Top K Frequent Elements",
    "url": "https://leetcode.com/problems/top-k-frequent-elements/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Freq map + bucket sort; O(n)"
  },
  {
    "id": "6",
    "title": "Product of Array Except Self",
    "url": "https://leetcode.com/problems/product-of-array-except-self/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Prefix L->R, suffix R->L; O(1)"
  },
  {
    "id": "7",
    "title": "Valid Sudoku",
    "url": "https://leetcode.com/problems/valid-sudoku/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Row/col/box 9-bit masks or sets"
  },
  {
    "id": "8",
    "title": "Longest Consecutive Sequence",
    "url": "https://leetcode.com/problems/longest-consecutive-sequence/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Set; expand only if num-1 absent"
  },
  {
    "id": "9",
    "title": "Valid Palindrome",
    "url": "https://leetcode.com/problems/valid-palindrome/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "2 pointers; skip non-alnum"
  },
  {
    "id": "10",
    "title": "Two Sum II Input Array Is Sorted",
    "url": "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2 pointers; shrink sum vs target"
  },
  {
    "id": "11",
    "title": "3Sum",
    "url": "https://leetcode.com/problems/3sum/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort + fix i + 2 pointers; O(n^2)"
  },
  {
    "id": "12",
    "title": "Container With Most Water",
    "url": "https://leetcode.com/problems/container-with-most-water/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2 pointers; move shorter wall"
  },
  {
    "id": "13",
    "title": "Trapping Rain Water",
    "url": "https://leetcode.com/problems/trapping-rain-water/",
    "topic": "Two Pointers",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "2 pointers: leftMax & rightMax"
  },
  {
    "id": "14",
    "title": "Best Time to Buy And Sell Stock",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/",
    "topic": "Sliding Window",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Track minPrice & maxProfit; O(n)"
  },
  {
    "id": "15",
    "title": "Longest Substring Without Repeating Characters",
    "url": "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sliding window + last-seen map"
  },
  {
    "id": "16",
    "title": "Longest Repeating Character Replacement",
    "url": "https://leetcode.com/problems/longest-repeating-character-replacement/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Window: shrink if len-maxFreq > k"
  },
  {
    "id": "17",
    "title": "Permutation In String",
    "url": "https://leetcode.com/problems/permutation-in-string/",
    "topic": "Sliding Window",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Fixed window + 26-char freq match"
  },
  {
    "id": "18",
    "title": "Minimum Window Substring",
    "url": "https://leetcode.com/problems/minimum-window-substring/",
    "topic": "Sliding Window",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Window: expand valid, shrink min"
  },
  {
    "id": "19",
    "title": "Sliding Window Maximum",
    "url": "https://leetcode.com/problems/sliding-window-maximum/",
    "topic": "Sliding Window",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Monotonic decreasing deque; O(n)"
  },
  {
    "id": "20",
    "title": "Valid Parentheses",
    "url": "https://leetcode.com/problems/valid-parentheses/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Stack: push open, match close"
  },
  {
    "id": "21",
    "title": "Min Stack",
    "url": "https://leetcode.com/problems/min-stack/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Stack storing (val, currMin)"
  },
  {
    "id": "22",
    "title": "Evaluate Reverse Polish Notation",
    "url": "https://leetcode.com/problems/evaluate-reverse-polish-notation/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Stack: push nums, apply ops"
  },
  {
    "id": "23",
    "title": "Daily Temperatures",
    "url": "https://leetcode.com/problems/daily-temperatures/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Monotonic decreasing idx stack"
  },
  {
    "id": "24",
    "title": "Car Fleet",
    "url": "https://leetcode.com/problems/car-fleet/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort pos desc; count slower times"
  },
  {
    "id": "25",
    "title": "Largest Rectangle In Histogram",
    "url": "https://leetcode.com/problems/largest-rectangle-in-histogram/",
    "topic": "Stack",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Monotonic increasing idx stack"
  },
  {
    "id": "26",
    "title": "Binary Search",
    "url": "https://leetcode.com/problems/binary-search/",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "mid = low + (high - low) / 2"
  },
  {
    "id": "27",
    "title": "Search a 2D Matrix",
    "url": "https://leetcode.com/problems/search-a-2d-matrix/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1D BS on m*n: r=mid/n, c=mid%n"
  },
  {
    "id": "28",
    "title": "Koko Eating Bananas",
    "url": "https://leetcode.com/problems/koko-eating-bananas/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BS on speed [1..maxPile]"
  },
  {
    "id": "29",
    "title": "Find Minimum In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BS comparing nums[mid] vs high"
  },
  {
    "id": "30",
    "title": "Search In Rotated Sorted Array",
    "url": "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Check sorted half, narrow range"
  },
  {
    "id": "31",
    "title": "Time Based Key Value Store",
    "url": "https://leetcode.com/problems/time-based-key-value-store/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Map key -> sorted list + upper_bound"
  },
  {
    "id": "32",
    "title": "Median of Two Sorted Arrays",
    "url": "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    "topic": "Binary Search",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "BS partition on smaller; O(log m)"
  },
  {
    "id": "33",
    "title": "Reverse Linked List",
    "url": "https://leetcode.com/problems/reverse-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Iterative prev/curr/next; O(1)"
  },
  {
    "id": "34",
    "title": "Merge Two Sorted Lists",
    "url": "https://leetcode.com/problems/merge-two-sorted-lists/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Dummy head + pick smaller node"
  },
  {
    "id": "35",
    "title": "Linked List Cycle",
    "url": "https://leetcode.com/problems/linked-list-cycle/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Floyd slow(1) & fast(2) pointers"
  },
  {
    "id": "36",
    "title": "Reorder List",
    "url": "https://leetcode.com/problems/reorder-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Mid + reverse 2nd half + weave"
  },
  {
    "id": "37",
    "title": "Remove Nth Node From End of List",
    "url": "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Dummy + 2 pointers spaced n apart"
  },
  {
    "id": "38",
    "title": "Copy List With Random Pointer",
    "url": "https://leetcode.com/problems/copy-list-with-random-pointer/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Interweave clones, wire, split"
  },
  {
    "id": "39",
    "title": "Add Two Numbers",
    "url": "https://leetcode.com/problems/add-two-numbers/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Digit-by-digit sum with carry"
  },
  {
    "id": "40",
    "title": "Find The Duplicate Number",
    "url": "https://leetcode.com/problems/find-the-duplicate-number/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Floyd cycle on array as LL"
  },
  {
    "id": "41",
    "title": "LRU Cache",
    "url": "https://leetcode.com/problems/lru-cache/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Doubly LL + unordered_map; O(1)"
  },
  {
    "id": "42",
    "title": "Merge K Sorted Lists",
    "url": "https://leetcode.com/problems/merge-k-sorted-lists/",
    "topic": "Linked List",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Min-heap of k heads; O(N log k)"
  },
  {
    "id": "43",
    "title": "Reverse Nodes In K Group",
    "url": "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    "topic": "Linked List",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Check k nodes, reverse chunk"
  },
  {
    "id": "44",
    "title": "Invert Binary Tree",
    "url": "https://leetcode.com/problems/invert-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Swap left & right via DFS/BFS"
  },
  {
    "id": "45",
    "title": "Maximum Depth of Binary Tree",
    "url": "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "1 + max(depth(L), depth(R))"
  },
  {
    "id": "46",
    "title": "Diameter of Binary Tree",
    "url": "https://leetcode.com/problems/diameter-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS height; track max(lh + rh)"
  },
  {
    "id": "47",
    "title": "Balanced Binary Tree",
    "url": "https://leetcode.com/problems/balanced-binary-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Bottom-up DFS; return -1 if bad"
  },
  {
    "id": "48",
    "title": "Same Tree",
    "url": "https://leetcode.com/problems/same-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS: val equal + L & R match"
  },
  {
    "id": "49",
    "title": "Subtree of Another Tree",
    "url": "https://leetcode.com/problems/subtree-of-another-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Check isSameTree at each node"
  },
  {
    "id": "50",
    "title": "Lowest Common Ancestor of a Binary Search Tree",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Split point where p,q diverge"
  },
  {
    "id": "51",
    "title": "Binary Tree Level Order Traversal",
    "url": "https://leetcode.com/problems/binary-tree-level-order-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS queue, loop levelSize"
  },
  {
    "id": "52",
    "title": "Binary Tree Right Side View",
    "url": "https://leetcode.com/problems/binary-tree-right-side-view/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS last node of each level"
  },
  {
    "id": "53",
    "title": "Count Good Nodes In Binary Tree",
    "url": "https://leetcode.com/problems/count-good-nodes-in-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS passing path maxVal"
  },
  {
    "id": "54",
    "title": "Validate Binary Search Tree",
    "url": "https://leetcode.com/problems/validate-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS with (minBound, maxBound)"
  },
  {
    "id": "55",
    "title": "Kth Smallest Element In a Bst",
    "url": "https://leetcode.com/problems/kth-smallest-element-in-a-bst/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Iterative inorder; return kth"
  },
  {
    "id": "56",
    "title": "Construct Binary Tree From Preorder And Inorder Traversal",
    "url": "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Preorder root + inorder idx map"
  },
  {
    "id": "57",
    "title": "Binary Tree Maximum Path Sum",
    "url": "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "DFS max branch; update L+root+R"
  },
  {
    "id": "58",
    "title": "Serialize And Deserialize Binary Tree",
    "url": "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Preorder DFS with '#' for nulls"
  },
  {
    "id": "59",
    "title": "Kth Largest Element In a Stream",
    "url": "https://leetcode.com/problems/kth-largest-element-in-a-stream/",
    "topic": "Heap",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Min-heap of size k; return top"
  },
  {
    "id": "60",
    "title": "K Closest Points to Origin",
    "url": "https://leetcode.com/problems/k-closest-points-to-origin/",
    "topic": "Heap",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Max-heap size k (or Quickselect)"
  },
  {
    "id": "61",
    "title": "Kth Largest Element In An Array",
    "url": "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    "topic": "Heap",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Quickselect O(n) or min-heap k"
  },
  {
    "id": "62",
    "title": "Task Scheduler",
    "url": "https://leetcode.com/problems/task-scheduler/",
    "topic": "Heap",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "max(n, (maxF-1)*(k+1) + cntMax)"
  },
  {
    "id": "63",
    "title": "Find Median From Data Stream",
    "url": "https://leetcode.com/problems/find-median-from-data-stream/",
    "topic": "Heap",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Max-heap lower + min-heap upper"
  },
  {
    "id": "64",
    "title": "Subsets",
    "url": "https://leetcode.com/problems/subsets/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack pick / not-pick"
  },
  {
    "id": "65",
    "title": "Combination Sum",
    "url": "https://leetcode.com/problems/combination-sum/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack; stay at i for reuse"
  },
  {
    "id": "66",
    "title": "Combination Sum II",
    "url": "https://leetcode.com/problems/combination-sum-ii/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort + backtrack; skip i > start"
  },
  {
    "id": "67",
    "title": "Permutations",
    "url": "https://leetcode.com/problems/permutations/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack swap(i, j) for j >= i"
  },
  {
    "id": "68",
    "title": "Subsets II",
    "url": "https://leetcode.com/problems/subsets-ii/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort + skip nums[i]==nums[i-1]"
  },
  {
    "id": "69",
    "title": "Generate Parentheses",
    "url": "https://leetcode.com/problems/generate-parentheses/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack: open<n, close<open"
  },
  {
    "id": "70",
    "title": "Word Search",
    "url": "https://leetcode.com/problems/word-search/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grid DFS + in-place visited mark"
  },
  {
    "id": "71",
    "title": "Palindrome Partitioning",
    "url": "https://leetcode.com/problems/palindrome-partitioning/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack cut if s[i..j] is pal"
  },
  {
    "id": "72",
    "title": "Letter Combinations of a Phone Number",
    "url": "https://leetcode.com/problems/letter-combinations-of-a-phone-number/",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack over digit->letters"
  },
  {
    "id": "73",
    "title": "N Queens",
    "url": "https://leetcode.com/problems/n-queens/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Row DFS + col/diag/anti-diag"
  },
  {
    "id": "74",
    "title": "Implement Trie Prefix Tree",
    "url": "https://leetcode.com/problems/implement-trie-prefix-tree/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Node: children[26] + isEnd"
  },
  {
    "id": "75",
    "title": "Design Add And Search Words Data Structure",
    "url": "https://leetcode.com/problems/design-add-and-search-words-data-structure/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Trie + DFS branch on '.' wildcard"
  },
  {
    "id": "76",
    "title": "Word Search II",
    "url": "https://leetcode.com/problems/word-search-ii/",
    "topic": "Tries",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Trie of words + pruned grid DFS"
  },
  {
    "id": "77",
    "title": "Number of Islands",
    "url": "https://leetcode.com/problems/number-of-islands/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grid DFS/BFS flood-fill each '1'"
  },
  {
    "id": "78",
    "title": "Max Area of Island",
    "url": "https://leetcode.com/problems/max-area-of-island/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS/BFS component size; track max"
  },
  {
    "id": "79",
    "title": "Clone Graph",
    "url": "https://leetcode.com/problems/clone-graph/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS/BFS + map<Node*, Node*>"
  },
  {
    "id": "80",
    "title": "Rotting Oranges",
    "url": "https://leetcode.com/problems/rotting-oranges/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Multi-source BFS from all 2s"
  },
  {
    "id": "81",
    "title": "Pacific Atlantic Water Flow",
    "url": "https://leetcode.com/problems/pacific-atlantic-water-flow/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reverse DFS from both oceans"
  },
  {
    "id": "82",
    "title": "Surrounded Regions",
    "url": "https://leetcode.com/problems/surrounded-regions/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS border 'O's safe; flip rest"
  },
  {
    "id": "83",
    "title": "Course Schedule",
    "url": "https://leetcode.com/problems/course-schedule/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Kahn's BFS topo sort cycle check"
  },
  {
    "id": "84",
    "title": "Course Schedule II",
    "url": "https://leetcode.com/problems/course-schedule-ii/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Kahn's BFS topo sort order"
  },
  {
    "id": "85",
    "title": "Redundant Connection",
    "url": "https://leetcode.com/problems/redundant-connection/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DSU: first edge with same root"
  },
  {
    "id": "86",
    "title": "Word Ladder",
    "url": "https://leetcode.com/problems/word-ladder/",
    "topic": "Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "BFS 1-char edits; erase visited"
  },
  {
    "id": "87",
    "title": "Network Delay Time",
    "url": "https://leetcode.com/problems/network-delay-time/",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Dijkstra min-heap; max dist"
  },
  {
    "id": "88",
    "title": "Reconstruct Itinerary",
    "url": "https://leetcode.com/problems/reconstruct-itinerary/",
    "topic": "Adv Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Hierholzer DFS + min-heap adj"
  },
  {
    "id": "89",
    "title": "Min Cost to Connect All Points",
    "url": "https://leetcode.com/problems/min-cost-to-connect-all-points/",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Prim's MST on Manhattan dist"
  },
  {
    "id": "90",
    "title": "Swim In Rising Water",
    "url": "https://leetcode.com/problems/swim-in-rising-water/",
    "topic": "Adv Graphs",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Dijkstra tracking max elevation"
  },
  {
    "id": "91",
    "title": "Cheapest Flights Within K Stops",
    "url": "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Bellman-Ford k+1 rounds + copy"
  },
  {
    "id": "92",
    "title": "Climbing Stairs",
    "url": "https://leetcode.com/problems/climbing-stairs/",
    "topic": "1D DP",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Fibonacci DP: a, b in O(1)"
  },
  {
    "id": "93",
    "title": "House Robber",
    "url": "https://leetcode.com/problems/house-robber/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "dp[i] = max(dp[i-1], dp[i-2]+x)"
  },
  {
    "id": "94",
    "title": "House Robber II",
    "url": "https://leetcode.com/problems/house-robber-ii/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Max of Rob[0..n-2] & Rob[1..n-1]"
  },
  {
    "id": "95",
    "title": "Longest Palindromic Substring",
    "url": "https://leetcode.com/problems/longest-palindromic-substring/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Expand odd/even centers; O(n^2)"
  },
  {
    "id": "96",
    "title": "Palindromic Substrings",
    "url": "https://leetcode.com/problems/palindromic-substrings/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Expand centers, count pals"
  },
  {
    "id": "97",
    "title": "Decode Ways",
    "url": "https://leetcode.com/problems/decode-ways/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1D DP: 1-digit + valid 2-digit"
  },
  {
    "id": "98",
    "title": "Coin Change",
    "url": "https://leetcode.com/problems/coin-change/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Unbounded DP: min(dp[a], 1+dp[a-c])"
  },
  {
    "id": "99",
    "title": "Maximum Product Subarray",
    "url": "https://leetcode.com/problems/maximum-product-subarray/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Track currMax & currMin (neg flip)"
  },
  {
    "id": "100",
    "title": "Word Break",
    "url": "https://leetcode.com/problems/word-break/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1D DP: dp[j] && s[j..i) in dict"
  },
  {
    "id": "101",
    "title": "Longest Increasing Subsequence",
    "url": "https://leetcode.com/problems/longest-increasing-subsequence/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Patience tails + lower_bound"
  },
  {
    "id": "102",
    "title": "Partition Equal Subset Sum",
    "url": "https://leetcode.com/problems/partition-equal-subset-sum/",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "0/1 subset DP for sum/2"
  },
  {
    "id": "103",
    "title": "Unique Paths",
    "url": "https://leetcode.com/problems/unique-paths/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grid DP or nCr; O(n) space"
  },
  {
    "id": "104",
    "title": "Longest Common Subsequence",
    "url": "https://leetcode.com/problems/longest-common-subsequence/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2D DP: match 1+diag else max"
  },
  {
    "id": "105",
    "title": "Best Time to Buy And Sell Stock With Cooldown",
    "url": "https://leetcode.com/problems/best-time-to-buy-and-sell-stock-with-cooldown/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "3-state DP: hold, sold, rest"
  },
  {
    "id": "106",
    "title": "Coin Change II",
    "url": "https://leetcode.com/problems/coin-change-ii/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Outer coins, inner dp[a]+=dp[a-c]"
  },
  {
    "id": "107",
    "title": "Target Sum",
    "url": "https://leetcode.com/problems/target-sum/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "0/1 subset count: (sum+target)/2"
  },
  {
    "id": "108",
    "title": "Interleaving String",
    "url": "https://leetcode.com/problems/interleaving-string/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2D DP matching s1[i]/s2[j] to s3"
  },
  {
    "id": "109",
    "title": "Longest Increasing Path In a Matrix",
    "url": "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "DFS + 2D memo on > neighbors"
  },
  {
    "id": "110",
    "title": "Distinct Subsequences",
    "url": "https://leetcode.com/problems/distinct-subsequences/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "2D DP: match diag+up, else up"
  },
  {
    "id": "111",
    "title": "Edit Distance",
    "url": "https://leetcode.com/problems/edit-distance/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2D DP: 1 + min(ins, del, rep)"
  },
  {
    "id": "112",
    "title": "Burst Balloons",
    "url": "https://leetcode.com/problems/burst-balloons/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Interval DP: pick LAST balloon k"
  },
  {
    "id": "113",
    "title": "Regular Expression Matching",
    "url": "https://leetcode.com/problems/regular-expression-matching/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "2D DP: handle '.' and '*' cases"
  },
  {
    "id": "114",
    "title": "Maximum Subarray",
    "url": "https://leetcode.com/problems/maximum-subarray/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Kadane's algo; reset sum < 0"
  },
  {
    "id": "115",
    "title": "Jump Game",
    "url": "https://leetcode.com/problems/jump-game/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy: track maxReach >= i"
  },
  {
    "id": "116",
    "title": "Jump Game II",
    "url": "https://leetcode.com/problems/jump-game-ii/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy BFS levels: end & farthest"
  },
  {
    "id": "117",
    "title": "Gas Station",
    "url": "https://leetcode.com/problems/gas-station/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reset start=i+1 if tank < 0"
  },
  {
    "id": "118",
    "title": "Hand of Straights",
    "url": "https://leetcode.com/problems/hand-of-straights/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sorted freq map; greedy k-runs"
  },
  {
    "id": "119",
    "title": "Merge Triplets to Form Target Triplet",
    "url": "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Filter <= target; check all 3 hit"
  },
  {
    "id": "120",
    "title": "Partition Labels",
    "url": "https://leetcode.com/problems/partition-labels/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Track last[c]; cut at i == end"
  },
  {
    "id": "121",
    "title": "Valid Parenthesis String",
    "url": "https://leetcode.com/problems/valid-parenthesis-string/",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Greedy [minOpen, maxOpen] range"
  },
  {
    "id": "122",
    "title": "Insert Interval",
    "url": "https://leetcode.com/problems/insert-interval/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Before + merge overlap + after"
  },
  {
    "id": "123",
    "title": "Merge Intervals",
    "url": "https://leetcode.com/problems/merge-intervals/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort by start; merge if s <= end"
  },
  {
    "id": "124",
    "title": "Non Overlapping Intervals",
    "url": "https://leetcode.com/problems/non-overlapping-intervals/",
    "topic": "Intervals",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort by end; keep earliest end"
  },
  {
    "id": "125",
    "title": "Minimum Interval to Include Each Query",
    "url": "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
    "topic": "Intervals",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort + min-heap by interval len"
  },
  {
    "id": "126",
    "title": "Rotate Image",
    "url": "https://leetcode.com/problems/rotate-image/",
    "topic": "Math",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Transpose + reverse each row"
  },
  {
    "id": "127",
    "title": "Spiral Matrix",
    "url": "https://leetcode.com/problems/spiral-matrix/",
    "topic": "Math",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Peel top/right/bottom/left bounds"
  },
  {
    "id": "128",
    "title": "Set Matrix Zeroes",
    "url": "https://leetcode.com/problems/set-matrix-zeroes/",
    "topic": "Math",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Row0/Col0 as in-place markers"
  },
  {
    "id": "129",
    "title": "Pow(x, n)",
    "url": "https://leetcode.com/problems/powx-n/",
    "topic": "Math",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Binary exponentiation; O(log n)"
  },
  {
    "id": "130",
    "title": "Multiply Strings",
    "url": "https://leetcode.com/problems/multiply-strings/",
    "topic": "Math",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grade-school mul in res[i+j+1]"
  },
  {
    "id": "131",
    "title": "Single Number",
    "url": "https://leetcode.com/problems/single-number/",
    "topic": "Bitwise",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "XOR all elements; O(1) space"
  },
  {
    "id": "132",
    "title": "Number of 1 Bits",
    "url": "https://leetcode.com/problems/number-of-1-bits/",
    "topic": "Bitwise",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Kernighan: n &= (n - 1)"
  },
  {
    "id": "133",
    "title": "Counting Bits",
    "url": "https://leetcode.com/problems/counting-bits/",
    "topic": "Bitwise",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "dp[i] = dp[i >> 1] + (i & 1)"
  },
  {
    "id": "134",
    "title": "Reverse Bits",
    "url": "https://leetcode.com/problems/reverse-bits/",
    "topic": "Bitwise",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Shift res left, OR (n & 1) x32"
  },
  {
    "id": "135",
    "title": "Missing Number",
    "url": "https://leetcode.com/problems/missing-number/",
    "topic": "Bitwise",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "XOR [0..n] with nums (or sum)"
  },
  {
    "id": "136",
    "title": "Sum of Two Integers",
    "url": "https://leetcode.com/problems/sum-of-two-integers/",
    "topic": "Bitwise",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Bitwise: a^b + ((a&b)<<1) loop"
  },
  {
    "id": "137",
    "title": "Reverse Integer",
    "url": "https://leetcode.com/problems/reverse-integer/",
    "topic": "Bitwise",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Pop digit; guard INT_MAX/MIN"
  },
  {
    "id": "138",
    "title": "Next Permutation",
    "url": "https://leetcode.com/problems/next-permutation/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Rightmost dip, swap larger, rev"
  },
  {
    "id": "139",
    "title": "Sort Colors",
    "url": "https://leetcode.com/problems/sort-colors/",
    "topic": "Two Pointers",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Dutch National Flag 3 pointers"
  },
  {
    "id": "140",
    "title": "Merge Sorted Array",
    "url": "https://leetcode.com/problems/merge-sorted-array/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "3 pointers filling from back"
  },
  {
    "id": "141",
    "title": "Repeat and Missing Number",
    "url": "https://www.geeksforgeeks.org/problems/find-missing-and-repeating2512/1",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sum & sum-of-squares math; O(1)"
  },
  {
    "id": "142",
    "title": "Count Inversions",
    "url": "https://www.geeksforgeeks.org/problems/inversion-of-array-1587115620/1",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Merge sort: add (mid-i+1) on inv"
  },
  {
    "id": "143",
    "title": "Majority Element",
    "url": "https://leetcode.com/problems/majority-element/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Boyer-Moore Voting; O(1) space"
  },
  {
    "id": "144",
    "title": "Majority Element II",
    "url": "https://leetcode.com/problems/majority-element-ii/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Boyer-Moore 2 candidates + verify"
  },
  {
    "id": "145",
    "title": "Largest Subarray with 0 Sum",
    "url": "https://www.geeksforgeeks.org/problems/largest-subarray-with-0-sum/1",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Prefix sum first-seen map"
  },
  {
    "id": "146",
    "title": "Middle of the Linked List",
    "url": "https://leetcode.com/problems/middle-of-the-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Slow(1) & fast(2) pointers"
  },
  {
    "id": "147",
    "title": "Delete Node in a Linked List",
    "url": "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Copy next->val, bypass next"
  },
  {
    "id": "148",
    "title": "Intersection of Two Linked Lists",
    "url": "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "2 pointers switch heads at null"
  },
  {
    "id": "149",
    "title": "Palindrome Linked List",
    "url": "https://leetcode.com/problems/palindrome-linked-list/",
    "topic": "Linked List",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Mid + reverse 2nd half + compare"
  },
  {
    "id": "150",
    "title": "Linked List Cycle II",
    "url": "https://leetcode.com/problems/linked-list-cycle-ii/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Floyd meet; reset 1 ptr to head"
  },
  {
    "id": "151",
    "title": "Flatten Linked List",
    "url": "https://www.geeksforgeeks.org/problems/flattening-a-linked-list/1",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recurse right + merge bottom LLs"
  },
  {
    "id": "152",
    "title": "Rotate List",
    "url": "https://leetcode.com/problems/rotate-list/",
    "topic": "Linked List",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Make ring; break at len - k%len"
  },
  {
    "id": "153",
    "title": "Remove Duplicates from Sorted Array",
    "url": "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    "topic": "Two Pointers",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "2 pointers: write on new value"
  },
  {
    "id": "154",
    "title": "N Meetings in One Room",
    "url": "https://www.geeksforgeeks.org/problems/n-meetings-in-one-room-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Sort by end; greedy non-overlap"
  },
  {
    "id": "155",
    "title": "Minimum Platforms",
    "url": "https://www.geeksforgeeks.org/problems/minimum-platforms-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort arr & dep; 2-ptr sweep"
  },
  {
    "id": "156",
    "title": "Job Sequencing Problem",
    "url": "https://www.geeksforgeeks.org/problems/job-sequencing-problem-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort profit desc; latest slot"
  },
  {
    "id": "157",
    "title": "Fractional Knapsack",
    "url": "https://www.geeksforgeeks.org/problems/fractional-knapsack-1587115620/1",
    "topic": "Greedy",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort by val/wt desc; greedy take"
  },
  {
    "id": "158",
    "title": "Minimum Number of Coins",
    "url": "https://www.geeksforgeeks.org/problems/-minimum-number-of-coins4426/1",
    "topic": "Greedy",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Greedy largest coin <= rem"
  },
  {
    "id": "159",
    "title": "Subset Sums",
    "url": "https://www.geeksforgeeks.org/problems/subset-sums2234/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recurse pick/skip carrying sum"
  },
  {
    "id": "160",
    "title": "Permutation Sequence",
    "url": "https://leetcode.com/problems/permutation-sequence/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Factorial base: k / (n-1)!"
  },
  {
    "id": "161",
    "title": "Sudoku Solver",
    "url": "https://leetcode.com/problems/sudoku-solver/",
    "topic": "Backtracking",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Backtrack empty cells; check r/c/b"
  },
  {
    "id": "162",
    "title": "M-Coloring Problem",
    "url": "https://www.geeksforgeeks.org/problems/m-coloring-problem-1587115620/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack vertex colors 1..m"
  },
  {
    "id": "163",
    "title": "Rat in a Maze",
    "url": "https://www.geeksforgeeks.org/problems/rat-in-a-maze-problem/1",
    "topic": "Backtracking",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Backtrack D/L/R/U + visited"
  },
  {
    "id": "164",
    "title": "Nth Root of M",
    "url": "https://www.geeksforgeeks.org/problems/find-nth-root-of-m5843/1",
    "topic": "Binary Search",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "BS [1..m]; check mid^n vs m"
  },
  {
    "id": "165",
    "title": "Median in Row-Wise Sorted Matrix",
    "url": "https://www.geeksforgeeks.org/problems/median-in-a-row-wise-sorted-matrix1527/1",
    "topic": "Binary Search",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "BS value range + upper_bound"
  },
  {
    "id": "166",
    "title": "Single Element in a Sorted Array",
    "url": "https://leetcode.com/problems/single-element-in-a-sorted-array/",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BS even idx: nums[mid]==nums[mid^1]"
  },
  {
    "id": "167",
    "title": "K-th Element of Two Sorted Arrays",
    "url": "https://www.geeksforgeeks.org/problems/k-th-element-of-two-sorted-array1317/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BS partition with left size = k"
  },
  {
    "id": "168",
    "title": "Allocate Minimum Pages",
    "url": "https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BS on max pages [max..sum]"
  },
  {
    "id": "169",
    "title": "Aggressive Cows",
    "url": "https://www.geeksforgeeks.org/problems/aggressive-cows/1",
    "topic": "Binary Search",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort + BS on min gap [1..max-min]"
  },
  {
    "id": "170",
    "title": "Maximum Sum Combination",
    "url": "https://www.geeksforgeeks.org/problems/maximum-sum-combination/1",
    "topic": "Heap",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort desc + max-heap (i+1,j)/(i,j+1)"
  },
  {
    "id": "171",
    "title": "Merge K Sorted Arrays",
    "url": "https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1",
    "topic": "Heap",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap of (val, arrIdx, idx)"
  },
  {
    "id": "172",
    "title": "Implement Stack using Queues",
    "url": "https://leetcode.com/problems/implement-stack-using-queues/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "1 queue: rotate (size-1) on push"
  },
  {
    "id": "173",
    "title": "Implement Queue using Stacks",
    "url": "https://leetcode.com/problems/implement-queue-using-stacks/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "2 stacks: lazy pour in -> out"
  },
  {
    "id": "174",
    "title": "Next Greater Element I",
    "url": "https://leetcode.com/problems/next-greater-element-i/",
    "topic": "Stack",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Monotonic dec stack + map"
  },
  {
    "id": "175",
    "title": "Sort a Stack",
    "url": "https://www.geeksforgeeks.org/problems/sort-a-stack/1",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Recurse pop, sort, insert sorted"
  },
  {
    "id": "176",
    "title": "Online Stock Span",
    "url": "https://leetcode.com/problems/online-stock-span/",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Monotonic dec stack (price, span)"
  },
  {
    "id": "177",
    "title": "The Celebrity Problem",
    "url": "https://www.geeksforgeeks.org/problems/the-celebrity-problem/1",
    "topic": "Stack",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-ptr eliminate + verify 1 cand"
  },
  {
    "id": "178",
    "title": "Reverse Words in a String",
    "url": "https://leetcode.com/problems/reverse-words-in-a-string/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Reverse all, then reverse words"
  },
  {
    "id": "179",
    "title": "Longest Common Prefix",
    "url": "https://leetcode.com/problems/longest-common-prefix/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Sort + compare first & last"
  },
  {
    "id": "180",
    "title": "Repeated String Match (Rabin Karp)",
    "url": "https://leetcode.com/problems/repeated-string-match/",
    "topic": "Arrays",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Repeat >= len(b)+1 + Rabin-Karp"
  },
  {
    "id": "181",
    "title": "Find the Index of the First Occurrence in a String (Z-Function)",
    "url": "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    "topic": "Arrays",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Z-array or KMP LPS; O(n + m)"
  },
  {
    "id": "182",
    "title": "Minimum Characters to Insert at Front for Palindrome",
    "url": "https://leetcode.com/problems/shortest-palindrome/",
    "topic": "Arrays",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "KMP LPS on s + '#' + rev(s)"
  },
  {
    "id": "183",
    "title": "Binary Tree Inorder Traversal",
    "url": "https://leetcode.com/problems/binary-tree-inorder-traversal/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Iterative stack or Morris O(1)"
  },
  {
    "id": "184",
    "title": "Top View of Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/top-view-of-binary-tree/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS (node, hd); first per hd"
  },
  {
    "id": "185",
    "title": "Vertical Order Traversal of a Binary Tree",
    "url": "https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "BFS/DFS; sort by (col, row, val)"
  },
  {
    "id": "186",
    "title": "Maximum Width of Binary Tree",
    "url": "https://leetcode.com/problems/maximum-width-of-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS idx (2i, 2i+1) normalized"
  },
  {
    "id": "187",
    "title": "Lowest Common Ancestor of a Binary Tree",
    "url": "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS: return root if L & R found"
  },
  {
    "id": "188",
    "title": "Binary Tree Zigzag Level Order Traversal",
    "url": "https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS flipping fill direction"
  },
  {
    "id": "189",
    "title": "Boundary Traversal of Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/boundary-traversal-of-binary-tree/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Left + leaves + reversed right"
  },
  {
    "id": "190",
    "title": "Symmetric Tree",
    "url": "https://leetcode.com/problems/symmetric-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS isMirror(L->L,R->R & L->R,R->L)"
  },
  {
    "id": "191",
    "title": "Flatten Binary Tree to Linked List",
    "url": "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Morris link: pred->R = curr->R"
  },
  {
    "id": "192",
    "title": "Children Sum in a Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/children-sum-parent/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS check root == L + R"
  },
  {
    "id": "193",
    "title": "Populating Next Right Pointers in Each Node",
    "url": "https://leetcode.com/problems/populating-next-right-pointers-in-each-node/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Level link via parent->next; O(1)"
  },
  {
    "id": "194",
    "title": "Search in a Binary Search Tree",
    "url": "https://leetcode.com/problems/search-in-a-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Walk L if < else R; O(h)"
  },
  {
    "id": "195",
    "title": "Convert Sorted Array to Binary Search Tree",
    "url": "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Pick mid as root recursively"
  },
  {
    "id": "196",
    "title": "Construct Binary Search Tree from Preorder Traversal",
    "url": "https://leetcode.com/problems/construct-binary-search-tree-from-preorder-traversal/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS with upper bound; O(n)"
  },
  {
    "id": "197",
    "title": "Predecessor and Successor in BST",
    "url": "https://www.geeksforgeeks.org/problems/predecessor-and-successor/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Walk BST tracking floor & ceil"
  },
  {
    "id": "198",
    "title": "Floor in BST",
    "url": "https://www.geeksforgeeks.org/problems/closest-neighbor-in-bst/1",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "If <= x save & go R, else go L"
  },
  {
    "id": "199",
    "title": "Two Sum IV - Input is a BST",
    "url": "https://leetcode.com/problems/two-sum-iv-input-is-a-bst/",
    "topic": "Trees",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Forward + reverse BST iterators"
  },
  {
    "id": "200",
    "title": "Binary Search Tree Iterator",
    "url": "https://leetcode.com/problems/binary-search-tree-iterator/",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Stack pushing left spine; O(h)"
  },
  {
    "id": "201",
    "title": "Largest BST in Binary Tree",
    "url": "https://www.geeksforgeeks.org/problems/largest-bst/1",
    "topic": "Trees",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Postorder (min, max, size) tuple"
  },
  {
    "id": "202",
    "title": "Binary Tree to Doubly Linked List",
    "url": "https://www.geeksforgeeks.org/problems/binary-tree-to-dll/1",
    "topic": "Trees",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Inorder DFS linking prev <-> curr"
  },
  {
    "id": "203",
    "title": "Count Distinct Elements in Every Window",
    "url": "https://www.geeksforgeeks.org/problems/count-distinct-elements-in-every-window/1",
    "topic": "Sliding Window",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "Fixed k window + freq map"
  },
  {
    "id": "204",
    "title": "Flood Fill",
    "url": "https://leetcode.com/problems/flood-fill/",
    "topic": "Graphs",
    "difficulty": "Easy",
    "status": "Todo",
    "notes": "DFS/BFS 4-dir recolor (old!=new)"
  },
  {
    "id": "205",
    "title": "Detect Cycle in Undirected Graph (BFS)",
    "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-an-undirected-graph/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "BFS (node, parent); vis != parent"
  },
  {
    "id": "206",
    "title": "Detect Cycle in Directed Graph (DFS)",
    "url": "https://www.geeksforgeeks.org/problems/detect-cycle-in-a-directed-graph/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS vis[] + pathVis[] back-edge"
  },
  {
    "id": "207",
    "title": "Topological Sort (BFS / Kahn's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/topological-sort/1",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "In-degree 0 queue + decrement"
  },
  {
    "id": "208",
    "title": "Is Graph Bipartite? (BFS)",
    "url": "https://leetcode.com/problems/is-graph-bipartite/",
    "topic": "Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "2-color BFS; fail on same color"
  },
  {
    "id": "209",
    "title": "Strongly Connected Components (Kosaraju's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/strongly-connected-component-tarjanss-algo-1587115621/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "DFS stack + transpose + DFS"
  },
  {
    "id": "210",
    "title": "Dijkstra's Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/implementing-dijkstra-set-1-adjacency-matrix/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap (dist, u); non-neg edges"
  },
  {
    "id": "211",
    "title": "Bellman-Ford Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/distance-from-the-source-bellman-ford-algorithm/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Relax all E edges V-1 times"
  },
  {
    "id": "212",
    "title": "Floyd Warshall Algorithm",
    "url": "https://www.geeksforgeeks.org/problems/implementing-floyd-warshall2042/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "3-loop DP: min via intermediate k"
  },
  {
    "id": "213",
    "title": "Minimum Spanning Tree (Prim's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Min-heap greedily adding min edge"
  },
  {
    "id": "214",
    "title": "Minimum Spanning Tree (Kruskal's Algorithm)",
    "url": "https://www.geeksforgeeks.org/problems/minimum-spanning-tree-kruskals-algorithm/1",
    "topic": "Adv Graphs",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Sort edges + DSU union components"
  },
  {
    "id": "215",
    "title": "0-1 Knapsack Problem",
    "url": "https://www.geeksforgeeks.org/problems/0-1-knapsack-problem0945/1",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "1D DP cap W down to wt[i]"
  },
  {
    "id": "216",
    "title": "Minimum Path Sum",
    "url": "https://leetcode.com/problems/minimum-path-sum/",
    "topic": "2D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Grid DP: val + min(up, left)"
  },
  {
    "id": "217",
    "title": "Rod Cutting",
    "url": "https://www.geeksforgeeks.org/problems/rod-cutting0840/1",
    "topic": "1D DP",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "Unbounded DP: max(price + dp[rem])"
  },
  {
    "id": "218",
    "title": "Super Egg Drop",
    "url": "https://leetcode.com/problems/super-egg-drop/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "DP[m][k] = 1 + dp[m-1][k-1]+dp[m-1][k]"
  },
  {
    "id": "219",
    "title": "Palindrome Partitioning II",
    "url": "https://leetcode.com/problems/palindrome-partitioning-ii/",
    "topic": "2D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "isPal table + 1D min-cuts DP"
  },
  {
    "id": "220",
    "title": "Maximum Profit in Job Scheduling",
    "url": "https://leetcode.com/problems/maximum-profit-in-job-scheduling/",
    "topic": "1D DP",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort end + DP + BS prev job"
  },
  {
    "id": "221",
    "title": "Maximum XOR of Two Numbers in an Array",
    "url": "https://leetcode.com/problems/maximum-xor-of-two-numbers-in-an-array/",
    "topic": "Tries",
    "difficulty": "Medium",
    "status": "Todo",
    "notes": "31-bit Trie; pick opposite bit"
  },
  {
    "id": "222",
    "title": "Maximum XOR With an Element From Array",
    "url": "https://leetcode.com/problems/maximum-xor-with-an-element-from-array/",
    "topic": "Tries",
    "difficulty": "Hard",
    "status": "Todo",
    "notes": "Sort offline queries + bitwise Trie"
  }
]