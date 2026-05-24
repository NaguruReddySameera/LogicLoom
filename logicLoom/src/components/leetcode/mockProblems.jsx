export const MOCK_PROBLEMS = [
    // Arrays
    {
      id: 1, title: "Two Sum", difficulty: "Easy", topic: "Arrays", status: "solved",
      description: "Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
      constraints: "• 2 ≤ nums.length ≤ 10⁴\n• -10⁹ ≤ nums[i] ≤ 10⁹\n• Only one valid answer exists.",
      examples: [
        { input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "nums[0] + nums[1] = 2 + 7 = 9" },
        { input: "nums = [3,2,4], target = 6", output: "[1,2]", explanation: "nums[1] + nums[2] = 2 + 4 = 6" },
      ],
      sampleTestCases: [
        { input: "[2,7,11,15]\n9", expectedOutput: "[0,1]" },
        { input: "[3,2,4]\n6", expectedOutput: "[1,2]" },
      ],
      hiddenTestCases: [
        { input: "[3,3]\n6", expectedOutput: "[0,1]" },
        { input: "[1,2,3,4,5]\n9", expectedOutput: "[3,4]" },
      ],
      starterCode: {
        python: `def twoSum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i`,
        javascript: `function twoSum(nums, target) {\n    const map = {};\n    for (let i = 0; i < nums.length; i++) {\n        const comp = target - nums[i];\n        if (comp in map) return [map[comp], i];\n        map[nums[i]] = i;\n    }\n}`,
        java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        Map<Integer,Integer> map = new HashMap<>();\n        for (int i = 0; i < nums.length; i++) {\n            int comp = target - nums[i];\n            if (map.containsKey(comp)) return new int[]{map.get(comp), i};\n            map.put(nums[i], i);\n        }\n        return new int[]{};\n    }\n}`,
        cpp: `vector<int> twoSum(vector<int>& nums, int target) {\n    unordered_map<int,int> mp;\n    for (int i = 0; i < nums.size(); i++) {\n        int comp = target - nums[i];\n        if (mp.count(comp)) return {mp[comp], i};\n        mp[nums[i]] = i;\n    }\n    return {};\n}`,
      }
    },
    {
      id: 2, title: "Best Time to Buy and Sell Stock", difficulty: "Easy", topic: "Arrays", status: "unsolved",
      description: "You are given an array `prices` where `prices[i]` is the price of a given stock on the ith day.\n\nReturn the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
      constraints: "• 1 ≤ prices.length ≤ 10⁵\n• 0 ≤ prices[i] ≤ 10⁴",
      examples: [
        { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy on day 2 (price=1) and sell on day 5 (price=6), profit = 5." },
        { input: "prices = [7,6,4,3,1]", output: "0", explanation: "No transaction is done, profit = 0." },
      ],
      sampleTestCases: [
        { input: "[7,1,5,3,6,4]", expectedOutput: "5" },
        { input: "[7,6,4,3,1]", expectedOutput: "0" },
      ],
      hiddenTestCases: [
        { input: "[1,2]", expectedOutput: "1" },
        { input: "[2,4,1]", expectedOutput: "2" },
      ],
      starterCode: {
        python: `def maxProfit(prices):\n    min_price = float('inf')\n    max_profit = 0\n    for p in prices:\n        min_price = min(min_price, p)\n        max_profit = max(max_profit, p - min_price)\n    return max_profit`,
        javascript: `function maxProfit(prices) {\n    let minPrice = Infinity, maxProfit = 0;\n    for (const p of prices) {\n        minPrice = Math.min(minPrice, p);\n        maxProfit = Math.max(maxProfit, p - minPrice);\n    }\n    return maxProfit;\n}`,
        java: `class Solution {\n    public int maxProfit(int[] prices) {\n        int min = Integer.MAX_VALUE, profit = 0;\n        for (int p : prices) {\n            min = Math.min(min, p);\n            profit = Math.max(profit, p - min);\n        }\n        return profit;\n    }\n}`,
        cpp: `int maxProfit(vector<int>& prices) {\n    int minP = INT_MAX, profit = 0;\n    for (int p : prices) {\n        minP = min(minP, p);\n        profit = max(profit, p - minP);\n    }\n    return profit;\n}`,
      }
    },
    {
      id: 3, title: "Contains Duplicate", difficulty: "Easy", topic: "Arrays", status: "unsolved",
      description: "Given an integer array `nums`, return `true` if any value appears at least twice in the array, and return `false` if every element is distinct.",
      constraints: "• 1 ≤ nums.length ≤ 10⁵\n• -10⁹ ≤ nums[i] ≤ 10⁹",
      examples: [
        { input: "nums = [1,2,3,1]", output: "true" },
        { input: "nums = [1,2,3,4]", output: "false" },
      ],
      sampleTestCases: [
        { input: "[1,2,3,1]", expectedOutput: "true" },
        { input: "[1,2,3,4]", expectedOutput: "false" },
      ],
      hiddenTestCases: [
        { input: "[1,1,1,3,3,4,3,2,4,2]", expectedOutput: "true" },
      ],
      starterCode: { python: `def containsDuplicate(nums):\n    return len(nums) != len(set(nums))`, javascript: `function containsDuplicate(nums) {\n    return new Set(nums).size !== nums.length;\n}`, java: `class Solution {\n    public boolean containsDuplicate(int[] nums) {\n        Set<Integer> s = new HashSet<>();\n        for (int n : nums) if (!s.add(n)) return true;\n        return false;\n    }\n}`, cpp: `bool containsDuplicate(vector<int>& nums) {\n    return unordered_set<int>(nums.begin(), nums.end()).size() != nums.size();\n}` }
    },
    {
      id: 4, title: "Product of Array Except Self", difficulty: "Medium", topic: "Arrays", status: "unsolved",
      description: "Given an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all the elements of `nums` except `nums[i]`.\n\nYou must write an algorithm that runs in O(n) time and without using the division operation.",
      constraints: "• 2 ≤ nums.length ≤ 10⁵\n• -30 ≤ nums[i] ≤ 30",
      examples: [
        { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
        { input: "nums = [-1,1,0,-3,3]", output: "[0,0,9,0,0]" },
      ],
      sampleTestCases: [
        { input: "[1,2,3,4]", expectedOutput: "[24,12,8,6]" },
      ],
      hiddenTestCases: [
        { input: "[-1,1,0,-3,3]", expectedOutput: "[0,0,9,0,0]" },
      ],
      starterCode: { python: `def productExceptSelf(nums):\n    n = len(nums)\n    res = [1] * n\n    pre = 1\n    for i in range(n):\n        res[i] = pre\n        pre *= nums[i]\n    post = 1\n    for i in range(n-1, -1, -1):\n        res[i] *= post\n        post *= nums[i]\n    return res`, javascript: `function productExceptSelf(nums) {\n    const n = nums.length, res = Array(n).fill(1);\n    let pre = 1;\n    for (let i = 0; i < n; i++) { res[i] = pre; pre *= nums[i]; }\n    let post = 1;\n    for (let i = n - 1; i >= 0; i--) { res[i] *= post; post *= nums[i]; }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 5, title: "Maximum Subarray", difficulty: "Medium", topic: "Arrays", status: "solved",
      description: "Given an integer array `nums`, find the subarray with the largest sum, and return its sum.",
      constraints: "• 1 ≤ nums.length ≤ 10⁵\n• -10⁴ ≤ nums[i] ≤ 10⁴",
      examples: [
        { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] has the largest sum = 6." },
      ],
      sampleTestCases: [{ input: "[-2,1,-3,4,-1,2,1,-5,4]", expectedOutput: "6" }],
      hiddenTestCases: [{ input: "[1]", expectedOutput: "1" }, { input: "[5,4,-1,7,8]", expectedOutput: "23" }],
      starterCode: { python: `def maxSubArray(nums):\n    max_sum = cur = nums[0]\n    for n in nums[1:]:\n        cur = max(n, cur + n)\n        max_sum = max(max_sum, cur)\n    return max_sum`, javascript: `function maxSubArray(nums) {\n    let max = nums[0], cur = nums[0];\n    for (let i = 1; i < nums.length; i++) {\n        cur = Math.max(nums[i], cur + nums[i]);\n        max = Math.max(max, cur);\n    }\n    return max;\n}`, java: ``, cpp: `` }
    },
    {
      id: 6, title: "Maximum Product Subarray", difficulty: "Medium", topic: "Arrays", status: "unsolved",
      description: "Given an integer array `nums`, find a subarray that has the largest product, and return the product.",
      constraints: "• 1 ≤ nums.length ≤ 2 × 10⁴\n• -10 ≤ nums[i] ≤ 10",
      examples: [{ input: "nums = [2,3,-2,4]", output: "6" }, { input: "nums = [-2,0,-1]", output: "0" }],
      sampleTestCases: [{ input: "[2,3,-2,4]", expectedOutput: "6" }, { input: "[-2,0,-1]", expectedOutput: "0" }],
      hiddenTestCases: [{ input: "[-2,3,-4]", expectedOutput: "24" }],
      starterCode: { python: `def maxProduct(nums):\n    res = max(nums)\n    curMin = curMax = 1\n    for n in nums:\n        if n == 0:\n            curMin = curMax = 1\n            continue\n        tmp = curMax * n\n        curMax = max(n * curMax, n * curMin, n)\n        curMin = min(tmp, n * curMin, n)\n        res = max(res, curMax)\n    return res`, javascript: `function maxProduct(nums) {\n    let res = Math.max(...nums), curMin = 1, curMax = 1;\n    for (const n of nums) {\n        if (n === 0) { curMin = curMax = 1; continue; }\n        const tmp = curMax * n;\n        curMax = Math.max(n * curMax, n * curMin, n);\n        curMin = Math.min(tmp, n * curMin, n);\n        res = Math.max(res, curMax);\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 7, title: "Find Minimum in Rotated Sorted Array", difficulty: "Medium", topic: "Arrays", status: "unsolved",
      description: "Given the sorted rotated array `nums` of unique elements, return the minimum element of this array.\n\nYou must write an algorithm that runs in O(log n) time.",
      constraints: "• n == nums.length\n• 1 ≤ n ≤ 5000\n• -5000 ≤ nums[i] ≤ 5000",
      examples: [{ input: "nums = [3,4,5,1,2]", output: "1" }, { input: "nums = [4,5,6,7,0,1,2]", output: "0" }],
      sampleTestCases: [{ input: "[3,4,5,1,2]", expectedOutput: "1" }, { input: "[4,5,6,7,0,1,2]", expectedOutput: "0" }],
      hiddenTestCases: [{ input: "[11,13,15,17]", expectedOutput: "11" }],
      starterCode: { python: `def findMin(nums):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        m = (l + r) // 2\n        if nums[m] > nums[r]:\n            l = m + 1\n        else:\n            r = m\n    return nums[l]`, javascript: `function findMin(nums) {\n    let l = 0, r = nums.length - 1;\n    while (l < r) {\n        const m = (l + r) >> 1;\n        if (nums[m] > nums[r]) l = m + 1;\n        else r = m;\n    }\n    return nums[l];\n}`, java: ``, cpp: `` }
    },
    {
      id: 8, title: "3Sum", difficulty: "Medium", topic: "Arrays", status: "unsolved",
      description: "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0.\n\nThe solution set must not contain duplicate triplets.",
      constraints: "• 3 ≤ nums.length ≤ 3000\n• -10⁵ ≤ nums[i] ≤ 10⁵",
      examples: [{ input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" }],
      sampleTestCases: [{ input: "[-1,0,1,2,-1,-4]", expectedOutput: "[[-1,-1,2],[-1,0,1]]" }],
      hiddenTestCases: [{ input: "[0,1,1]", expectedOutput: "[]" }, { input: "[0,0,0]", expectedOutput: "[[0,0,0]]" }],
      starterCode: { python: `def threeSum(nums):\n    nums.sort()\n    res = []\n    for i, n in enumerate(nums):\n        if i > 0 and n == nums[i-1]: continue\n        l, r = i+1, len(nums)-1\n        while l < r:\n            s = n + nums[l] + nums[r]\n            if s < 0: l += 1\n            elif s > 0: r -= 1\n            else:\n                res.append([n, nums[l], nums[r]])\n                l += 1\n                while l < r and nums[l] == nums[l-1]: l += 1\n    return res`, javascript: `function threeSum(nums) {\n    nums.sort((a,b) => a-b);\n    const res = [];\n    for (let i = 0; i < nums.length - 2; i++) {\n        if (i > 0 && nums[i] === nums[i-1]) continue;\n        let l = i + 1, r = nums.length - 1;\n        while (l < r) {\n            const s = nums[i] + nums[l] + nums[r];\n            if (s < 0) l++;\n            else if (s > 0) r--;\n            else { res.push([nums[i],nums[l],nums[r]]); l++; while (l < r && nums[l] === nums[l-1]) l++; }\n        }\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 9, title: "Trapping Rain Water", difficulty: "Hard", topic: "Arrays", status: "unsolved",
      description: "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
      constraints: "• n == height.length\n• 1 ≤ n ≤ 2 × 10⁴\n• 0 ≤ height[i] ≤ 10⁵",
      examples: [{ input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" }],
      sampleTestCases: [{ input: "[0,1,0,2,1,0,1,3,2,1,2,1]", expectedOutput: "6" }],
      hiddenTestCases: [{ input: "[4,2,0,3,2,5]", expectedOutput: "9" }],
      starterCode: { python: `def trap(height):\n    l, r = 0, len(height) - 1\n    maxL, maxR = height[l], height[r]\n    res = 0\n    while l < r:\n        if maxL < maxR:\n            l += 1; maxL = max(maxL, height[l]); res += maxL - height[l]\n        else:\n            r -= 1; maxR = max(maxR, height[r]); res += maxR - height[r]\n    return res`, javascript: `function trap(height) {\n    let l = 0, r = height.length - 1, maxL = height[l], maxR = height[r], res = 0;\n    while (l < r) {\n        if (maxL < maxR) { l++; maxL = Math.max(maxL, height[l]); res += maxL - height[l]; }\n        else { r--; maxR = Math.max(maxR, height[r]); res += maxR - height[r]; }\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 10, title: "Container With Most Water", difficulty: "Medium", topic: "Arrays", status: "unsolved",
      description: "You are given an integer array `height` of length n. Find two lines that together with the x-axis form a container, such that the container contains the most water.\n\nReturn the maximum amount of water a container can store.",
      constraints: "• n == height.length\n• 2 ≤ n ≤ 10⁵\n• 0 ≤ height[i] ≤ 10⁴",
      examples: [{ input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" }],
      sampleTestCases: [{ input: "[1,8,6,2,5,4,8,3,7]", expectedOutput: "49" }],
      hiddenTestCases: [{ input: "[1,1]", expectedOutput: "1" }],
      starterCode: { python: `def maxArea(height):\n    l, r = 0, len(height) - 1\n    res = 0\n    while l < r:\n        res = max(res, min(height[l], height[r]) * (r - l))\n        if height[l] < height[r]: l += 1\n        else: r -= 1\n    return res`, javascript: `function maxArea(height) {\n    let l = 0, r = height.length - 1, res = 0;\n    while (l < r) {\n        res = Math.max(res, Math.min(height[l], height[r]) * (r - l));\n        if (height[l] < height[r]) l++; else r--;\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
  
    // Strings
    {
      id: 11, title: "Valid Anagram", difficulty: "Easy", topic: "Strings", status: "solved",
      description: "Given two strings `s` and `t`, return `true` if `t` is an anagram of `s`, and `false` otherwise.",
      constraints: "• 1 ≤ s.length, t.length ≤ 5 × 10⁴\n• s and t consist of lowercase English letters.",
      examples: [{ input: 's = "anagram", t = "nagaram"', output: "true" }, { input: 's = "rat", t = "car"', output: "false" }],
      sampleTestCases: [{ input: "anagram\nnagaram", expectedOutput: "true" }, { input: "rat\ncar", expectedOutput: "false" }],
      hiddenTestCases: [{ input: "a\nab", expectedOutput: "false" }],
      starterCode: { python: `from collections import Counter\ndef isAnagram(s, t):\n    return Counter(s) == Counter(t)`, javascript: `function isAnagram(s, t) {\n    if (s.length !== t.length) return false;\n    const count = {};\n    for (const c of s) count[c] = (count[c] || 0) + 1;\n    for (const c of t) { if (!count[c]) return false; count[c]--; }\n    return true;\n}`, java: ``, cpp: `` }
    },
    {
      id: 12, title: "Valid Palindrome", difficulty: "Easy", topic: "Strings", status: "unsolved",
      description: "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.",
      constraints: "• 1 ≤ s.length ≤ 2 × 10⁵\n• s consists only of printable ASCII characters.",
      examples: [{ input: 's = "A man, a plan, a canal: Panama"', output: "true" }, { input: 's = "race a car"', output: "false" }],
      sampleTestCases: [{ input: "A man, a plan, a canal: Panama", expectedOutput: "true" }, { input: "race a car", expectedOutput: "false" }],
      hiddenTestCases: [{ input: " ", expectedOutput: "true" }],
      starterCode: { python: `def isPalindrome(s):\n    s = [c.lower() for c in s if c.isalnum()]\n    return s == s[::-1]`, javascript: `function isPalindrome(s) {\n    s = s.toLowerCase().replace(/[^a-z0-9]/g, '');\n    return s === s.split('').reverse().join('');\n}`, java: ``, cpp: `` }
    },
    {
      id: 13, title: "Longest Substring Without Repeating Characters", difficulty: "Medium", topic: "Strings", status: "unsolved",
      description: "Given a string `s`, find the length of the longest substring without repeating characters.",
      constraints: "• 0 ≤ s.length ≤ 5 × 10⁴\n• s consists of English letters, digits, symbols and spaces.",
      examples: [{ input: 's = "abcabcbb"', output: "3", explanation: 'The answer is "abc", with length 3.' }],
      sampleTestCases: [{ input: "abcabcbb", expectedOutput: "3" }, { input: "bbbbb", expectedOutput: "1" }],
      hiddenTestCases: [{ input: "pwwkew", expectedOutput: "3" }],
      starterCode: { python: `def lengthOfLongestSubstring(s):\n    seen = {}\n    l = res = 0\n    for r, c in enumerate(s):\n        if c in seen and seen[c] >= l:\n            l = seen[c] + 1\n        seen[c] = r\n        res = max(res, r - l + 1)\n    return res`, javascript: `function lengthOfLongestSubstring(s) {\n    const map = {}; let l = 0, res = 0;\n    for (let r = 0; r < s.length; r++) {\n        if (s[r] in map && map[s[r]] >= l) l = map[s[r]] + 1;\n        map[s[r]] = r;\n        res = Math.max(res, r - l + 1);\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 14, title: "Longest Repeating Character Replacement", difficulty: "Medium", topic: "Strings", status: "unsolved",
      description: "You are given a string `s` and an integer `k`. You can choose any character of the string and change it to any other uppercase English character. You can perform this operation at most `k` times.\n\nReturn the length of the longest substring containing the same letter you can get after performing the above operations.",
      constraints: "• 1 ≤ s.length ≤ 10⁵\n• 0 ≤ k ≤ s.length",
      examples: [{ input: 's = "ABAB", k = 2', output: "4" }, { input: 's = "AABABBA", k = 1', output: "4" }],
      sampleTestCases: [{ input: "ABAB\n2", expectedOutput: "4" }],
      hiddenTestCases: [{ input: "AABABBA\n1", expectedOutput: "4" }],
      starterCode: { python: `def characterReplacement(s, k):\n    count = {}\n    l = res = maxCount = 0\n    for r in range(len(s)):\n        count[s[r]] = count.get(s[r], 0) + 1\n        maxCount = max(maxCount, count[s[r]])\n        if (r - l + 1) - maxCount > k:\n            count[s[l]] -= 1\n            l += 1\n        res = max(res, r - l + 1)\n    return res`, javascript: `function characterReplacement(s, k) {\n    const count = {}; let l = 0, maxC = 0, res = 0;\n    for (let r = 0; r < s.length; r++) {\n        count[s[r]] = (count[s[r]] || 0) + 1;\n        maxC = Math.max(maxC, count[s[r]]);\n        if ((r - l + 1) - maxC > k) { count[s[l]]--; l++; }\n        res = Math.max(res, r - l + 1);\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 15, title: "Minimum Window Substring", difficulty: "Hard", topic: "Strings", status: "unsolved",
      description: "Given two strings `s` and `t` of lengths m and n respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string.",
      constraints: "• m == s.length\n• n == t.length\n• 1 ≤ m, n ≤ 10⁵",
      examples: [{ input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' }],
      sampleTestCases: [{ input: "ADOBECODEBANC\nABC", expectedOutput: "BANC" }],
      hiddenTestCases: [{ input: "a\na", expectedOutput: "a" }],
      starterCode: { python: `from collections import Counter\ndef minWindow(s, t):\n    if not t: return ""\n    need, have = Counter(t), {}\n    formed = 0\n    l = res = 0\n    resLen = float('inf')\n    for r, c in enumerate(s):\n        have[c] = have.get(c, 0) + 1\n        if c in need and have[c] == need[c]: formed += 1\n        while formed == len(need):\n            if r - l + 1 < resLen:\n                res, resLen = l, r - l + 1\n            have[s[l]] -= 1\n            if s[l] in need and have[s[l]] < need[s[l]]: formed -= 1\n            l += 1\n    return s[res:res+resLen] if resLen != float('inf') else ""`, javascript: `function minWindow(s, t) {\n    if (!t) return "";\n    const need = {}, have = {};\n    for (const c of t) need[c] = (need[c] || 0) + 1;\n    let formed = 0, required = Object.keys(need).length;\n    let l = 0, res = "", resLen = Infinity;\n    for (let r = 0; r < s.length; r++) {\n        const c = s[r];\n        have[c] = (have[c] || 0) + 1;\n        if (need[c] && have[c] === need[c]) formed++;\n        while (formed === required) {\n            if (r - l + 1 < resLen) { resLen = r - l + 1; res = s.slice(l, r + 1); }\n            have[s[l]]--;\n            if (need[s[l]] && have[s[l]] < need[s[l]]) formed--;\n            l++;\n        }\n    }\n    return res;\n}`, java: ``, cpp: `` }
    },
    // Linked List
    {
      id: 16, title: "Reverse Linked List", difficulty: "Easy", topic: "Linked List", status: "unsolved",
      description: "Given the head of a singly linked list, reverse the list, and return the reversed list.",
      constraints: "• The number of nodes in the list is in the range [0, 5000]\n• -5000 ≤ Node.val ≤ 5000",
      examples: [{ input: "head = [1,2,3,4,5]", output: "[5,4,3,2,1]" }],
      sampleTestCases: [{ input: "[1,2,3,4,5]", expectedOutput: "[5,4,3,2,1]" }],
      hiddenTestCases: [{ input: "[1,2]", expectedOutput: "[2,1]" }],
      starterCode: { python: `def reverseList(head):\n    prev, curr = None, head\n    while curr:\n        nxt = curr.next\n        curr.next = prev\n        prev = curr\n        curr = nxt\n    return prev`, javascript: `function reverseList(head) {\n    let prev = null, curr = head;\n    while (curr) {\n        const nxt = curr.next;\n        curr.next = prev;\n        prev = curr;\n        curr = nxt;\n    }\n    return prev;\n}`, java: ``, cpp: `` }
    },
    {
      id: 17, title: "Merge Two Sorted Lists", difficulty: "Easy", topic: "Linked List", status: "unsolved",
      description: "You are given the heads of two sorted linked lists list1 and list2.\n\nMerge the two lists into one sorted list. The list should be made by splicing together the nodes of the first two lists.\n\nReturn the head of the merged linked list.",
      constraints: "• The number of nodes in both lists is in the range [0, 50]\n• -100 ≤ Node.val ≤ 100",
      examples: [{ input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" }],
      sampleTestCases: [{ input: "[1,2,4]\n[1,3,4]", expectedOutput: "[1,1,2,3,4,4]" }],
      hiddenTestCases: [{ input: "[]\n[]", expectedOutput: "[]" }],
      starterCode: { python: `def mergeTwoLists(l1, l2):\n    dummy = ListNode()\n    cur = dummy\n    while l1 and l2:\n        if l1.val <= l2.val:\n            cur.next = l1; l1 = l1.next\n        else:\n            cur.next = l2; l2 = l2.next\n        cur = cur.next\n    cur.next = l1 or l2\n    return dummy.next`, javascript: `function mergeTwoLists(l1, l2) {\n    const dummy = { val: 0, next: null }; let cur = dummy;\n    while (l1 && l2) {\n        if (l1.val <= l2.val) { cur.next = l1; l1 = l1.next; }\n        else { cur.next = l2; l2 = l2.next; }\n        cur = cur.next;\n    }\n    cur.next = l1 || l2;\n    return dummy.next;\n}`, java: ``, cpp: `` }
    },
    {
      id: 18, title: "Detect Cycle in Linked List", difficulty: "Easy", topic: "Linked List", status: "unsolved",
      description: "Given `head`, the head of a linked list, determine if the linked list has a cycle in it.\n\nReturn `true` if there is a cycle in the linked list. Otherwise, return `false`.",
      constraints: "• The number of the nodes in the list is in the range [0, 10⁴]\n• -10⁵ ≤ Node.val ≤ 10⁵",
      examples: [{ input: "head = [3,2,0,-4], pos = 1", output: "true" }],
      sampleTestCases: [{ input: "[3,2,0,-4]\n1", expectedOutput: "true" }],
      hiddenTestCases: [{ input: "[1]\n-1", expectedOutput: "false" }],
      starterCode: { python: `def hasCycle(head):\n    slow = fast = head\n    while fast and fast.next:\n        slow = slow.next\n        fast = fast.next.next\n        if slow is fast: return True\n    return False`, javascript: `function hasCycle(head) {\n    let slow = head, fast = head;\n    while (fast && fast.next) {\n        slow = slow.next; fast = fast.next.next;\n        if (slow === fast) return true;\n    }\n    return false;\n}`, java: ``, cpp: `` }
    },
    // Trees
    {
      id: 19, title: "Invert Binary Tree", difficulty: "Easy", topic: "Trees", status: "unsolved",
      description: "Given the root of a binary tree, invert the tree, and return its root.",
      constraints: "• The number of nodes in the tree is in the range [0, 100]\n• -100 ≤ Node.val ≤ 100",
      examples: [{ input: "root = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" }],
      sampleTestCases: [{ input: "[4,2,7,1,3,6,9]", expectedOutput: "[4,7,2,9,6,3,1]" }],
      hiddenTestCases: [{ input: "[2,1,3]", expectedOutput: "[2,3,1]" }],
      starterCode: { python: `def invertTree(root):\n    if not root: return None\n    root.left, root.right = invertTree(root.right), invertTree(root.left)\n    return root`, javascript: `function invertTree(root) {\n    if (!root) return null;\n    [root.left, root.right] = [invertTree(root.right), invertTree(root.left)];\n    return root;\n}`, java: ``, cpp: `` }
    },
    {
      id: 20, title: "Maximum Depth of Binary Tree", difficulty: "Easy", topic: "Trees", status: "solved",
      description: "Given the root of a binary tree, return its maximum depth.\n\nA binary tree's maximum depth is the number of nodes along the longest path from the root node down to the farthest leaf node.",
      constraints: "• The number of nodes in the tree is in the range [0, 10⁴]\n• -100 ≤ Node.val ≤ 100",
      examples: [{ input: "root = [3,9,20,null,null,15,7]", output: "3" }],
      sampleTestCases: [{ input: "[3,9,20,null,null,15,7]", expectedOutput: "3" }],
      hiddenTestCases: [{ input: "[1,null,2]", expectedOutput: "2" }],
      starterCode: { python: `def maxDepth(root):\n    if not root: return 0\n    return 1 + max(maxDepth(root.left), maxDepth(root.right))`, javascript: `function maxDepth(root) {\n    if (!root) return 0;\n    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));\n}`, java: ``, cpp: `` }
    },
    // Dynamic Programming
    {
      id: 21, title: "Climbing Stairs", difficulty: "Easy", topic: "Dynamic Programming", status: "unsolved",
      description: "You are climbing a staircase. It takes `n` steps to reach the top.\n\nEach time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
      constraints: "• 1 ≤ n ≤ 45",
      examples: [{ input: "n = 2", output: "2", explanation: "1+1, 2" }, { input: "n = 3", output: "3", explanation: "1+1+1, 1+2, 2+1" }],
      sampleTestCases: [{ input: "2", expectedOutput: "2" }, { input: "3", expectedOutput: "3" }],
      hiddenTestCases: [{ input: "10", expectedOutput: "89" }],
      starterCode: { python: `def climbStairs(n):\n    a, b = 1, 1\n    for _ in range(n - 1):\n        a, b = b, a + b\n    return b`, javascript: `function climbStairs(n) {\n    let a = 1, b = 1;\n    for (let i = 0; i < n - 1; i++) [a, b] = [b, a + b];\n    return b;\n}`, java: ``, cpp: `` }
    },
    {
      id: 22, title: "House Robber", difficulty: "Medium", topic: "Dynamic Programming", status: "unsolved",
      description: "You are a professional robber planning to rob houses along a street. Each house has a certain amount of money stashed. Adjacent houses are connected to a security system — if two adjacent houses are broken into on the same night, the police will be alerted.\n\nGiven an integer array `nums` representing the amount of money of each house, return the maximum amount of money you can rob tonight without alerting the police.",
      constraints: "• 1 ≤ nums.length ≤ 100\n• 0 ≤ nums[i] ≤ 400",
      examples: [{ input: "nums = [1,2,3,1]", output: "4" }, { input: "nums = [2,7,9,3,1]", output: "12" }],
      sampleTestCases: [{ input: "[1,2,3,1]", expectedOutput: "4" }, { input: "[2,7,9,3,1]", expectedOutput: "12" }],
      hiddenTestCases: [{ input: "[2,1,1,2]", expectedOutput: "4" }],
      starterCode: { python: `def rob(nums):\n    rob1 = rob2 = 0\n    for n in nums:\n        rob1, rob2 = rob2, max(rob2, rob1 + n)\n    return rob2`, javascript: `function rob(nums) {\n    let rob1 = 0, rob2 = 0;\n    for (const n of nums) [rob1, rob2] = [rob2, Math.max(rob2, rob1 + n)];\n    return rob2;\n}`, java: ``, cpp: `` }
    },
    {
      id: 23, title: "Coin Change", difficulty: "Medium", topic: "Dynamic Programming", status: "unsolved",
      description: "You are given an integer array `coins` representing coins of different denominations and an integer `amount` representing a total amount of money.\n\nReturn the fewest number of coins that you need to make up that amount. If that amount of money cannot be made up by any combination of the coins, return -1.",
      constraints: "• 1 ≤ coins.length ≤ 12\n• 1 ≤ coins[i] ≤ 2³¹ - 1\n• 0 ≤ amount ≤ 10⁴",
      examples: [{ input: "coins = [1,5,10,25], amount = 41", output: "4", explanation: "25+10+5+1" }],
      sampleTestCases: [{ input: "[1,5,10,25]\n41", expectedOutput: "4" }],
      hiddenTestCases: [{ input: "[2]\n3", expectedOutput: "-1" }],
      starterCode: { python: `def coinChange(coins, amount):\n    dp = [float('inf')] * (amount + 1)\n    dp[0] = 0\n    for i in range(1, amount + 1):\n        for c in coins:\n            if i - c >= 0:\n                dp[i] = min(dp[i], dp[i - c] + 1)\n    return dp[amount] if dp[amount] != float('inf') else -1`, javascript: `function coinChange(coins, amount) {\n    const dp = Array(amount + 1).fill(Infinity); dp[0] = 0;\n    for (let i = 1; i <= amount; i++)\n        for (const c of coins) if (i - c >= 0) dp[i] = Math.min(dp[i], dp[i - c] + 1);\n    return dp[amount] === Infinity ? -1 : dp[amount];\n}`, java: ``, cpp: `` }
    },
    {
      id: 24, title: "Longest Common Subsequence", difficulty: "Medium", topic: "Dynamic Programming", status: "unsolved",
      description: "Given two strings `text1` and `text2`, return the length of their longest common subsequence. If there is no common subsequence, return 0.",
      constraints: "• 1 ≤ text1.length, text2.length ≤ 1000",
      examples: [{ input: 'text1 = "abcde", text2 = "ace"', output: "3", explanation: '"ace"' }],
      sampleTestCases: [{ input: "abcde\nace", expectedOutput: "3" }],
      hiddenTestCases: [{ input: "abc\nabc", expectedOutput: "3" }],
      starterCode: { python: `def longestCommonSubsequence(text1, text2):\n    m, n = len(text1), len(text2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if text1[i-1] == text2[j-1]:\n                dp[i][j] = dp[i-1][j-1] + 1\n            else:\n                dp[i][j] = max(dp[i-1][j], dp[i][j-1])\n    return dp[m][n]`, javascript: `function longestCommonSubsequence(text1, text2) {\n    const m = text1.length, n = text2.length;\n    const dp = Array.from({length: m+1}, () => Array(n+1).fill(0));\n    for (let i = 1; i <= m; i++)\n        for (let j = 1; j <= n; j++)\n            dp[i][j] = text1[i-1] === text2[j-1] ? dp[i-1][j-1] + 1 : Math.max(dp[i-1][j], dp[i][j-1]);\n    return dp[m][n];\n}`, java: ``, cpp: `` }
    },
    // Binary Search
    {
      id: 25, title: "Binary Search", difficulty: "Easy", topic: "Binary Search", status: "unsolved",
      description: "Given an array of integers `nums` which is sorted in ascending order, and an integer `target`, write a function to search `target` in nums. If `target` exists, then return its index. Otherwise, return -1.\n\nYou must write an algorithm with O(log n) runtime complexity.",
      constraints: "• 1 ≤ nums.length ≤ 10⁴\n• -10⁴ < nums[i], target < 10⁴",
      examples: [{ input: "nums = [-1,0,3,5,9,12], target = 9", output: "4" }],
      sampleTestCases: [{ input: "[-1,0,3,5,9,12]\n9", expectedOutput: "4" }],
      hiddenTestCases: [{ input: "[-1,0,3,5,9,12]\n2", expectedOutput: "-1" }],
      starterCode: { python: `def search(nums, target):\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        m = (l + r) // 2\n        if nums[m] == target: return m\n        elif nums[m] < target: l = m + 1\n        else: r = m - 1\n    return -1`, javascript: `function search(nums, target) {\n    let l = 0, r = nums.length - 1;\n    while (l <= r) {\n        const m = (l + r) >> 1;\n        if (nums[m] === target) return m;\n        else if (nums[m] < target) l = m + 1;\n        else r = m - 1;\n    }\n    return -1;\n}`, java: ``, cpp: `` }
    },
    // Graphs
    {
      id: 26, title: "Number of Islands", difficulty: "Medium", topic: "Graphs", status: "unsolved",
      description: "Given an m x n 2D binary grid `grid` which represents a map of '1's (land) and '0's (water), return the number of islands.\n\nAn island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
      constraints: "• m == grid.length\n• n == grid[i].length\n• 1 ≤ m, n ≤ 300",
      examples: [{ input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","0","0","0"]]', output: "1" }],
      sampleTestCases: [{ input: '11110\n11010\n11000\n00000', expectedOutput: "1" }],
      hiddenTestCases: [{ input: '11000\n11000\n00100\n00011', expectedOutput: "3" }],
      starterCode: { python: `def numIslands(grid):\n    if not grid: return 0\n    rows, cols = len(grid), len(grid[0])\n    visited = set()\n    count = 0\n    def dfs(r, c):\n        if r < 0 or r >= rows or c < 0 or c >= cols or grid[r][c] == '0' or (r,c) in visited:\n            return\n        visited.add((r,c))\n        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1)\n    for r in range(rows):\n        for c in range(cols):\n            if grid[r][c] == '1' and (r,c) not in visited:\n                count += 1\n                dfs(r, c)\n    return count`, javascript: `function numIslands(grid) {\n    const rows = grid.length, cols = grid[0].length;\n    let count = 0;\n    function dfs(r, c) {\n        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === '0') return;\n        grid[r][c] = '0';\n        dfs(r+1,c); dfs(r-1,c); dfs(r,c+1); dfs(r,c-1);\n    }\n    for (let r = 0; r < rows; r++)\n        for (let c = 0; c < cols; c++)\n            if (grid[r][c] === '1') { count++; dfs(r, c); }\n    return count;\n}`, java: ``, cpp: `` }
    },
    // Stack
    {
      id: 27, title: "Valid Parentheses", difficulty: "Easy", topic: "Stack", status: "solved",
      description: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.",
      constraints: "• 1 ≤ s.length ≤ 10⁴\n• s consists of parentheses only '()[]{}'.",
      examples: [{ input: 's = "()"', output: "true" }, { input: 's = "()[]{}"', output: "true" }, { input: 's = "(]"', output: "false" }],
      sampleTestCases: [{ input: "()", expectedOutput: "true" }, { input: "()[]{}", expectedOutput: "true" }, { input: "(]", expectedOutput: "false" }],
      hiddenTestCases: [{ input: "([)]", expectedOutput: "false" }, { input: "{[]}", expectedOutput: "true" }],
      starterCode: { python: `def isValid(s):\n    stack = []\n    mapping = {')': '(', '}': '{', ']': '['}\n    for c in s:\n        if c in mapping:\n            if not stack or stack[-1] != mapping[c]: return False\n            stack.pop()\n        else:\n            stack.append(c)\n    return not stack`, javascript: `function isValid(s) {\n    const stack = [], map = {')':'(','}':'{',']':'['};\n    for (const c of s) {\n        if (c in map) { if (stack.pop() !== map[c]) return false; }\n        else stack.push(c);\n    }\n    return stack.length === 0;\n}`, java: ``, cpp: `` }
    },
    // Sorting
    {
      id: 28, title: "Sort Colors", difficulty: "Medium", topic: "Sorting", status: "unsolved",
      description: "Given an array `nums` with n objects colored red, white, or blue, sort them in-place so that objects of the same color are adjacent, with the colors in the order red, white, and blue.\n\nUse the integers 0, 1, and 2 to represent the colors red, white, and blue respectively.",
      constraints: "• n == nums.length\n• 1 ≤ n ≤ 300\n• nums[i] is either 0, 1, or 2.",
      examples: [{ input: "nums = [2,0,2,1,1,0]", output: "[0,0,1,1,2,2]" }],
      sampleTestCases: [{ input: "[2,0,2,1,1,0]", expectedOutput: "[0,0,1,1,2,2]" }],
      hiddenTestCases: [{ input: "[2,0,1]", expectedOutput: "[0,1,2]" }],
      starterCode: { python: `def sortColors(nums):\n    l, m, r = 0, 0, len(nums) - 1\n    while m <= r:\n        if nums[m] == 0:\n            nums[l], nums[m] = nums[m], nums[l]; l += 1; m += 1\n        elif nums[m] == 1:\n            m += 1\n        else:\n            nums[m], nums[r] = nums[r], nums[m]; r -= 1`, javascript: `function sortColors(nums) {\n    let l = 0, m = 0, r = nums.length - 1;\n    while (m <= r) {\n        if (nums[m] === 0) { [nums[l], nums[m]] = [nums[m], nums[l]]; l++; m++; }\n        else if (nums[m] === 1) m++;\n        else { [nums[m], nums[r]] = [nums[r], nums[m]]; r--; }\n    }\n}`, java: ``, cpp: `` }
    },
    // Math
    {
      id: 29, title: "Reverse Integer", difficulty: "Medium", topic: "Math", status: "unsolved",
      description: "Given a signed 32-bit integer `x`, return `x` with its digits reversed. If reversing `x` causes the value to go outside the signed 32-bit integer range [-2³¹, 2³¹ - 1], then return 0.",
      constraints: "• -2³¹ ≤ x ≤ 2³¹ - 1",
      examples: [{ input: "x = 123", output: "321" }, { input: "x = -123", output: "-321" }],
      sampleTestCases: [{ input: "123", expectedOutput: "321" }, { input: "-123", expectedOutput: "-321" }],
      hiddenTestCases: [{ input: "120", expectedOutput: "21" }],
      starterCode: { python: `def reverse(x):\n    sign = -1 if x < 0 else 1\n    x = int(str(abs(x))[::-1]) * sign\n    return x if -(2**31) <= x <= 2**31 - 1 else 0`, javascript: `function reverse(x) {\n    const sign = x < 0 ? -1 : 1;\n    const rev = parseInt(String(Math.abs(x)).split('').reverse().join('')) * sign;\n    return rev >= -(2**31) && rev <= 2**31 - 1 ? rev : 0;\n}`, java: ``, cpp: `` }
    },
    {
      id: 30, title: "Palindrome Number", difficulty: "Easy", topic: "Math", status: "unsolved",
      description: "Given an integer `x`, return `true` if `x` is a palindrome, and `false` otherwise.",
      constraints: "• -2³¹ ≤ x ≤ 2³¹ - 1",
      examples: [{ input: "x = 121", output: "true" }, { input: "x = -121", output: "false" }],
      sampleTestCases: [{ input: "121", expectedOutput: "true" }, { input: "-121", expectedOutput: "false" }],
      hiddenTestCases: [{ input: "10", expectedOutput: "false" }],
      starterCode: { python: `def isPalindrome(x):\n    if x < 0: return False\n    s = str(x)\n    return s == s[::-1]`, javascript: `function isPalindrome(x) {\n    if (x < 0) return false;\n    const s = String(x);\n    return s === s.split('').reverse().join('');\n}`, java: ``, cpp: `` }
    },
    // HashMap
    {
      id: 31, title: "Group Anagrams", difficulty: "Medium", topic: "HashMap", status: "unsolved",
      description: "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
      constraints: "• 1 ≤ strs.length ≤ 10⁴\n• 0 ≤ strs[i].length ≤ 100",
      examples: [{ input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
      sampleTestCases: [{ input: "eat\ntea\ntan\nate\nnat\nbat", expectedOutput: '[["bat"],["nat","tan"],["ate","eat","tea"]]' }],
      hiddenTestCases: [{ input: "a", expectedOutput: '[["a"]]' }],
      starterCode: { python: `from collections import defaultdict\ndef groupAnagrams(strs):\n    groups = defaultdict(list)\n    for s in strs:\n        groups[tuple(sorted(s))].append(s)\n    return list(groups.values())`, javascript: `function groupAnagrams(strs) {\n    const map = {};\n    for (const s of strs) {\n        const key = s.split('').sort().join('');\n        (map[key] = map[key] || []).push(s);\n    }\n    return Object.values(map);\n}`, java: ``, cpp: `` }
    },
    {
      id: 32, title: "Top K Frequent Elements", difficulty: "Medium", topic: "HashMap", status: "unsolved",
      description: "Given an integer array `nums` and an integer `k`, return the `k` most frequent elements. You may return the answer in any order.",
      constraints: "• 1 ≤ nums.length ≤ 10⁵\n• k is in the range [1, number of unique elements]",
      examples: [{ input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" }],
      sampleTestCases: [{ input: "[1,1,1,2,2,3]\n2", expectedOutput: "[1,2]" }],
      hiddenTestCases: [{ input: "[1]\n1", expectedOutput: "[1]" }],
      starterCode: { python: `from collections import Counter\ndef topKFrequent(nums, k):\n    return [x for x, _ in Counter(nums).most_common(k)]`, javascript: `function topKFrequent(nums, k) {\n    const freq = {};\n    for (const n of nums) freq[n] = (freq[n] || 0) + 1;\n    return Object.keys(freq).sort((a,b) => freq[b]-freq[a]).slice(0,k).map(Number);\n}`, java: ``, cpp: `` }
    },
    // Two Pointers
    {
      id: 33, title: "Move Zeroes", difficulty: "Easy", topic: "Two Pointers", status: "unsolved",
      description: "Given an integer array `nums`, move all 0's to the end of it while maintaining the relative order of the non-zero elements.\n\nNote that you must do this in-place without making a copy of the array.",
      constraints: "• 1 ≤ nums.length ≤ 10⁴\n• -2³¹ ≤ nums[i] ≤ 2³¹ - 1",
      examples: [{ input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" }],
      sampleTestCases: [{ input: "[0,1,0,3,12]", expectedOutput: "[1,3,12,0,0]" }],
      hiddenTestCases: [{ input: "[0]", expectedOutput: "[0]" }],
      starterCode: { python: `def moveZeroes(nums):\n    l = 0\n    for r in range(len(nums)):\n        if nums[r] != 0:\n            nums[l], nums[r] = nums[r], nums[l]\n            l += 1`, javascript: `function moveZeroes(nums) {\n    let l = 0;\n    for (let r = 0; r < nums.length; r++)\n        if (nums[r] !== 0) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; }\n}`, java: ``, cpp: `` }
    },
    {
      id: 34, title: "Remove Duplicates from Sorted Array", difficulty: "Easy", topic: "Two Pointers", status: "unsolved",
      description: "Given an integer array nums sorted in non-decreasing order, remove the duplicates in-place such that each unique element appears only once. The relative order of the elements should be kept the same. Then return the number of unique elements in nums.",
      constraints: "• 1 ≤ nums.length ≤ 3 × 10⁴\n• -100 ≤ nums[i] ≤ 100",
      examples: [{ input: "nums = [1,1,2]", output: "2", explanation: "nums becomes [1,2,_]" }],
      sampleTestCases: [{ input: "[1,1,2]", expectedOutput: "2" }],
      hiddenTestCases: [{ input: "[0,0,1,1,1,2,2,3,3,4]", expectedOutput: "5" }],
      starterCode: { python: `def removeDuplicates(nums):\n    l = 1\n    for r in range(1, len(nums)):\n        if nums[r] != nums[r-1]:\n            nums[l] = nums[r]; l += 1\n    return l`, javascript: `function removeDuplicates(nums) {\n    let l = 1;\n    for (let r = 1; r < nums.length; r++)\n        if (nums[r] !== nums[r-1]) nums[l++] = nums[r];\n    return l;\n}`, java: ``, cpp: `` }
    },
    // Recursion
    {
      id: 35, title: "Fibonacci Number", difficulty: "Easy", topic: "Recursion", status: "unsolved",
      description: "The Fibonacci numbers, commonly denoted F(n), form a sequence called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1.\n\nGiven n, calculate F(n).",
      constraints: "• 0 ≤ n ≤ 30",
      examples: [{ input: "n = 4", output: "3", explanation: "F(4) = F(3) + F(2) = 2 + 1 = 3" }],
      sampleTestCases: [{ input: "4", expectedOutput: "3" }, { input: "10", expectedOutput: "55" }],
      hiddenTestCases: [{ input: "0", expectedOutput: "0" }, { input: "1", expectedOutput: "1" }],
      starterCode: { python: `def fib(n):\n    if n <= 1: return n\n    a, b = 0, 1\n    for _ in range(2, n+1): a, b = b, a+b\n    return b`, javascript: `function fib(n) {\n    if (n <= 1) return n;\n    let a = 0, b = 1;\n    for (let i = 2; i <= n; i++) [a, b] = [b, a + b];\n    return b;\n}`, java: ``, cpp: `` }
    },
    // Greedy
    {
      id: 36, title: "Jump Game", difficulty: "Medium", topic: "Greedy", status: "unsolved",
      description: "You are given an integer array `nums`. You are initially positioned at the first index, and each element in the array represents your maximum jump length at that position.\n\nReturn `true` if you can reach the last index, or `false` otherwise.",
      constraints: "• 1 ≤ nums.length ≤ 10⁴\n• 0 ≤ nums[i] ≤ 10⁵",
      examples: [{ input: "nums = [2,3,1,1,4]", output: "true" }, { input: "nums = [3,2,1,0,4]", output: "false" }],
      sampleTestCases: [{ input: "[2,3,1,1,4]", expectedOutput: "true" }, { input: "[3,2,1,0,4]", expectedOutput: "false" }],
      hiddenTestCases: [{ input: "[0]", expectedOutput: "true" }],
      starterCode: { python: `def canJump(nums):\n    goal = len(nums) - 1\n    for i in range(len(nums) - 2, -1, -1):\n        if i + nums[i] >= goal: goal = i\n    return goal == 0`, javascript: `function canJump(nums) {\n    let goal = nums.length - 1;\n    for (let i = nums.length - 2; i >= 0; i--)\n        if (i + nums[i] >= goal) goal = i;\n    return goal === 0;\n}`, java: ``, cpp: `` }
    },
    // Sliding Window
    {
      id: 37, title: "Maximum Average Subarray I", difficulty: "Easy", topic: "Sliding Window", status: "unsolved",
      description: "You are given an integer array nums consisting of n elements, and an integer k.\n\nFind a contiguous subarray whose length is equal to k that has the maximum average value and return this value.",
      constraints: "• n == nums.length\n• 1 ≤ k ≤ n ≤ 10⁵\n• -10⁴ ≤ nums[i] ≤ 10⁴",
      examples: [{ input: "nums = [1,12,-5,-6,50,3], k = 4", output: "12.75" }],
      sampleTestCases: [{ input: "[1,12,-5,-6,50,3]\n4", expectedOutput: "12.75" }],
      hiddenTestCases: [{ input: "[5]\n1", expectedOutput: "5" }],
      starterCode: { python: `def findMaxAverage(nums, k):\n    s = sum(nums[:k])\n    best = s\n    for i in range(k, len(nums)):\n        s += nums[i] - nums[i-k]\n        best = max(best, s)\n    return best / k`, javascript: `function findMaxAverage(nums, k) {\n    let s = nums.slice(0, k).reduce((a, b) => a + b, 0), best = s;\n    for (let i = k; i < nums.length; i++) { s += nums[i] - nums[i-k]; best = Math.max(best, s); }\n    return best / k;\n}`, java: ``, cpp: `` }
    },
    // Queue
    {
      id: 38, title: "Implement Queue using Stacks", difficulty: "Easy", topic: "Queue", status: "unsolved",
      description: "Implement a first in first out (FIFO) queue using only two stacks. The implemented queue should support all the functions of a normal queue (push, peek, pop, and empty).",
      constraints: "• 1 ≤ x ≤ 9\n• At most 100 calls will be made to push, pop, peek, and empty",
      examples: [{ input: 'MyQueue q; q.push(1); q.push(2); q.peek(); q.pop(); q.empty()', output: "1\n1\nfalse" }],
      sampleTestCases: [{ input: "push 1\npush 2\npeek\npop\nempty", expectedOutput: "1\n1\nfalse" }],
      hiddenTestCases: [{ input: "push 1\npop\nempty", expectedOutput: "1\ntrue" }],
      starterCode: { python: `class MyQueue:\n    def __init__(self):\n        self.s1 = []\n        self.s2 = []\n    def push(self, x):\n        self.s1.append(x)\n    def pop(self):\n        self._move()\n        return self.s2.pop()\n    def peek(self):\n        self._move()\n        return self.s2[-1]\n    def empty(self):\n        return not self.s1 and not self.s2\n    def _move(self):\n        if not self.s2:\n            while self.s1: self.s2.append(self.s1.pop())`, javascript: `class MyQueue {\n    constructor() { this.s1 = []; this.s2 = []; }\n    push(x) { this.s1.push(x); }\n    _move() { if (!this.s2.length) while (this.s1.length) this.s2.push(this.s1.pop()); }\n    pop() { this._move(); return this.s2.pop(); }\n    peek() { this._move(); return this.s2[this.s2.length - 1]; }\n    empty() { return !this.s1.length && !this.s2.length; }\n}`, java: ``, cpp: `` }
    },
    // Backtracking
    {
      id: 39, title: "Subsets", difficulty: "Medium", topic: "Backtracking", status: "unsolved",
      description: "Given an integer array nums of unique elements, return all possible subsets (the power set).\n\nThe solution set must not contain duplicate subsets. Return the solution in any order.",
      constraints: "• 1 ≤ nums.length ≤ 10\n• -10 ≤ nums[i] ≤ 10",
      examples: [{ input: "nums = [1,2,3]", output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }],
      sampleTestCases: [{ input: "[1,2,3]", expectedOutput: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]" }],
      hiddenTestCases: [{ input: "[0]", expectedOutput: "[[],[0]]" }],
      starterCode: { python: `def subsets(nums):\n    res = [[]]\n    for n in nums:\n        res += [r + [n] for r in res]\n    return res`, javascript: `function subsets(nums) {\n    let res = [[]];\n    for (const n of nums) res = [...res, ...res.map(r => [...r, n])];\n    return res;\n}`, java: ``, cpp: `` }
    },
    {
      id: 40, title: "Combination Sum", difficulty: "Medium", topic: "Backtracking", status: "unsolved",
      description: "Given an array of distinct integers candidates and a target integer target, return a list of all unique combinations of candidates where the chosen numbers sum to target. You may return the combinations in any order.\n\nThe same number may be chosen from candidates an unlimited number of times.",
      constraints: "• 1 ≤ candidates.length ≤ 30\n• 2 ≤ candidates[i] ≤ 40",
      examples: [{ input: "candidates = [2,3,6,7], target = 7", output: "[[2,2,3],[7]]" }],
      sampleTestCases: [{ input: "[2,3,6,7]\n7", expectedOutput: "[[2,2,3],[7]]" }],
      hiddenTestCases: [{ input: "[2,3,5]\n8", expectedOutput: "[[2,2,2,2],[2,3,3],[3,5]]" }],
      starterCode: { python: `def combinationSum(candidates, target):\n    res = []\n    def bt(start, cur, total):\n        if total == target: res.append(cur[:]); return\n        if total > target: return\n        for i in range(start, len(candidates)):\n            cur.append(candidates[i])\n            bt(i, cur, total + candidates[i])\n            cur.pop()\n    bt(0, [], 0)\n    return res`, javascript: `function combinationSum(candidates, target) {\n    const res = [];\n    function bt(start, cur, total) {\n        if (total === target) { res.push([...cur]); return; }\n        if (total > target) return;\n        for (let i = start; i < candidates.length; i++) {\n            cur.push(candidates[i]);\n            bt(i, cur, total + candidates[i]);\n            cur.pop();\n        }\n    }\n    bt(0, [], 0);\n    return res;\n}`, java: ``, cpp: `` }
    },
  ];
  
  // Generate additional filler problems up to 100+
  const EXTRA_TOPICS = [
    "Arrays", "Strings", "HashMap", "Trees", "Graphs", "Dynamic Programming",
    "Binary Search", "Stack", "Queue", "Linked List", "Sorting", "Two Pointers",
    "Recursion", "Greedy", "Backtracking", "Sliding Window", "Math",
  ];
  const EXTRA_DIFFS = ["Easy", "Medium", "Hard"];
  const EXTRA_NAMES = [
    "Merge Intervals", "Insert Interval", "Non-overlapping Intervals", "Meeting Rooms",
    "Encode and Decode Strings", "Longest Palindromic Substring", "Palindromic Substrings",
    "Decode Ways", "Word Break", "Unique Paths", "Jump Game II", "Gas Station",
    "Hand of Straights", "Merge Triplets to Form Target", "Partition Labels",
    "Valid Parenthesis String", "Reconstruct Itinerary", "Min Cost to Connect Ropes",
    "Task Scheduler", "LRU Cache", "LFU Cache", "Find Median from Data Stream",
    "Sliding Window Maximum", "Serialize and Deserialize Binary Tree", "Word Ladder",
    "Alien Dictionary", "Graph Valid Tree", "Pacific Atlantic Water Flow",
    "Rotting Oranges", "01 Matrix", "Walls and Gates", "Course Schedule II",
    "Clone Graph", "Network Delay Time", "Cheapest Flights Within K Stops",
    "Swim in Rising Water", "Redundant Connection", "Most Stones Removed",
    "Accounts Merge", "Smallest String With Swaps", "Binary Tree Right Side View",
    "Count Good Nodes in Binary Tree", "Validate Binary Search Tree", "Kth Smallest in BST",
    "Construct Binary Tree from Preorder and Inorder", "Binary Tree Level Order Traversal",
    "Binary Tree Zigzag Level Order", "Diameter of Binary Tree", "Balanced Binary Tree",
    "Subtree of Another Tree", "Same Tree", "Lowest Common Ancestor",
    "Path Sum III", "Sum Root to Leaf Numbers", "Flatten Binary Tree to Linked List",
    "Populating Next Right Pointers", "Symmetric Tree", "All Nodes Distance K",
    "Kth Largest Element in Array", "Find K Closest Elements", "K Closest Points to Origin",
    "Car Fleet", "Daily Temperatures", "Largest Rectangle in Histogram",
    "Min Stack", "Maximum Frequency Stack", "Design Browser History",
    "Odd Even Linked List", "Add Two Numbers", "Find Duplicate Number",
    "Reorder List", "Swap Nodes in Pairs", "Rotate List",
    "Copy List with Random Pointer", "Remove Nth Node From End",
    "Partition List", "Sqrt(x)", "Pow(x,n)", "Multiply Strings",
    "Add Binary", "Number of 1 Bits", "Counting Bits", "Reverse Bits",
    "Missing Number", "Sum of Two Integers", "Reverse Linked List II",
  ];
  
  for (let i = 0; i < EXTRA_NAMES.length; i++) {
    const id = 41 + i;
    const topic = EXTRA_TOPICS[i % EXTRA_TOPICS.length];
    const diff = EXTRA_DIFFS[i % EXTRA_DIFFS.length];
    MOCK_PROBLEMS.push({
      id,
      title: EXTRA_NAMES[i],
      difficulty: diff,
      topic,
      status: i % 5 === 0 ? "solved" : "unsolved",
      description: `Solve the "${EXTRA_NAMES[i]}" problem efficiently using ${topic} techniques.\n\nThis is a classic ${diff.toLowerCase()} problem that tests your understanding of ${topic}.`,
      constraints: "• Input size: 1 ≤ n ≤ 10⁵\n• Values: -10⁴ ≤ val ≤ 10⁴",
      examples: [{ input: "Example input for this problem", output: "Expected output", explanation: "Explanation of how the output is derived." }],
      sampleTestCases: [{ input: "sample_input", expectedOutput: "sample_output" }],
      hiddenTestCases: [{ input: "hidden_input_1", expectedOutput: "hidden_output_1" }],
      starterCode: {
        python: `# ${EXTRA_NAMES[i]}\ndef solve():\n    # Write your solution here\n    pass\n\nsolve()`,
        javascript: `// ${EXTRA_NAMES[i]}\nfunction solve() {\n    // Write your solution here\n}\n\nsolve();`,
        java: `class Solution {\n    // ${EXTRA_NAMES[i]}\n    public void solve() {\n        // Write your solution here\n    }\n}`,
        cpp: `// ${EXTRA_NAMES[i]}\nvoid solve() {\n    // Write your solution here\n}`,
      }
    });
  }
  
  export const TOPICS = ["All", ...new Set(MOCK_PROBLEMS.map(p => p.topic))];