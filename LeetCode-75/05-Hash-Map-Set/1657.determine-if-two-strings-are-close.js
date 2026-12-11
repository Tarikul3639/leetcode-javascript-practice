/*
 * @lc app=leetcode id=1657 lang=javascript
 *
 * [1657] Determine if Two Strings Are Close
 */

// @lc code=start
/**
 * @param {string} word1
 * @param {string} word2
 * @return {boolean}
 */
var closeStrings = function (word1, word2) {
  if (word1.length !== word2.length) return false;

  const set1 = new Set(word1);
  const set2 = new Set(word2);

  for (let chr of set1) {
    if (!set2.has(chr)) {
      return false;
    }
  }

  const map1 = new Map();
  const map2 = new Map();

  for (const ch of word1) {
    map1.set(ch, (map1.get(ch) || 0) + 1);
  }

  for (const ch of word2) {
    map2.set(ch, (map2.get(ch) || 0) + 1);
  }

  const freq1 = [...map1.values()].sort((a, b) => a - b);
  const freq2 = [...map2.values()].sort((a, b) => a - b);

  return freq1.every((count, i) => count === freq2[i]);
};
// @lc code=end
