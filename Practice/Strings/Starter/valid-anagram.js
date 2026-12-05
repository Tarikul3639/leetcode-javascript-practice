/**
 * LeetCode: 242. Valid Anagram
 * https://leetcode.com/problems/valid-anagram/
 * Difficulty: Easy | Topic: String, Hash Map
 */

var isAnagram = function (s, t) {
  if (s.length !== t.length) return false;
  const counts = new Map();

  for (const char of s) counts.set(char, (counts.get(char) || 0) + 1);
  for (const char of t) {
    const count = counts.get(char);
    if (!count) return false;
    if (count === 1) counts.delete(char);
    else counts.set(char, count - 1);
  }

  return counts.size === 0;
};

if (require.main === module) {
  const tests = [
    { s: "anagram", t: "nagaram", expected: true },
    { s: "rat", t: "car", expected: false },
    { s: "a", t: "ab", expected: false },
  ];
  for (const { s, t, expected } of tests) {
    const actual = isAnagram(s, t);
    const passed = actual === expected;
    console.log(passed ? "PASS" : "FAIL", { s, t, actual, expected });
    if (!passed) process.exitCode = 1;
  }
}

module.exports = isAnagram;
