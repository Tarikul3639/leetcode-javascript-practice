/*
 * @lc app=leetcode id=392 lang=javascript
 *
 * [392] Is Subsequence
 */

// @lc code=start
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isSubsequence = function (s, t) {
  let j = 0;
  for (let i = 0; i < t.length; i++) {
    if (s[j] === t[i]) {
      j++;
    }
  }

  if (j === s.length) {
    return true;
  } else {
    return false;
  }
};
// @lc code=end
