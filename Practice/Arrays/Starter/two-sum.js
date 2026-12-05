/**
 * LeetCode: 1. Two Sum
 * https://leetcode.com/problems/two-sum/
 * Difficulty: Easy | Topic: Array, Hash Map
 *
 * English: Find two different indices whose values add up to target.
 * Idea: Store each value's index in a Map. For each number, check whether
 * the needed complement has already been seen.
 * Time: O(n) | Space: O(n)
 */

var twoSum = function (nums, target) {
  const indicesByValue = new Map();

  for (let i = 0; i < nums.length; i += 1) {
    const complement = target - nums[i];

    if (indicesByValue.has(complement)) {
      return [indicesByValue.get(complement), i];
    }

    indicesByValue.set(nums[i], i);
  }

  return [];
};

// Local test cases (run: node arrays/two-sum.js)
if (require.main === module) {
  const tests = [
    { nums: [2, 7, 11, 15], target: 9, expected: [0, 1] },
    { nums: [3, 2, 4], target: 6, expected: [1, 2] },
    { nums: [3, 3], target: 6, expected: [0, 1] },
  ];

  for (const { nums, target, expected } of tests) {
    const actual = twoSum(nums, target);
    const passed = JSON.stringify(actual) === JSON.stringify(expected);
    console.log(passed ? "PASS" : "FAIL", { nums, target, actual, expected });
    if (!passed) process.exitCode = 1;
  }
}

module.exports = twoSum;
