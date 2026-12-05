/*
 * @lc app=leetcode id=151 lang=javascript
 *
 * [151] Reverse Words in a String
 */

// @lc code=start
/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function (s) {
  let input = s.trim().split(/\s+/).reverse().join(" ");
  return input.trim()
};
// @lc code=end
