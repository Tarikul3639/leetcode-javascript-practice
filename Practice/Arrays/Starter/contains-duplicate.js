/**
 * LeetCode: 217. Contains Duplicate
 * https://leetcode.com/problems/contains-duplicate/
 * Difficulty: Easy | Topic: Array, Set
 */

var containsDuplicate = function (nums) {
  const seen = new Set();
  for (const num of nums) {
    if (seen.has(num)) return true;
    seen.add(num);
  }
  return false;
};

if (require.main === module) {
  const tests = [
    { input: [1, 2, 3, 1], expected: true },
    { input: [1, 2, 3, 4], expected: false },
    { input: [1, 1, 1, 3, 3, 4, 3, 2, 4, 2], expected: true },
  ];
  for (const { input, expected } of tests) {
    const actual = containsDuplicate(input);
    const passed = actual === expected;
    console.log(passed ? "PASS" : "FAIL", { input, actual, expected });
    if (!passed) process.exitCode = 1;
  }
}

module.exports = containsDuplicate;
