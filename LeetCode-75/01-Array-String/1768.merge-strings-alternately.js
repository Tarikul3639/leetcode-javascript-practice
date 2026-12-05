/*
 * @lc app=leetcode id=1768 lang=javascript
 *
 * [1768] Merge Strings Alternately
 */

// @lc code=start
/**
 * @param {string} word1
 * @param {string} word2
 * @return {string}
 */
var mergeAlternately = function (word1, word2) {
  const len1 = word1.length;
  const len2 = word2.length;

  let i = 0;
  let result = "";

  while (i < len2 || i < len1) {
    if (i < len1) {
      result += word1[i];
    }
    if (i < len2) {
      result += word2[i];
    }

    i++;
  }

  return result;
};
// @lc code=end
