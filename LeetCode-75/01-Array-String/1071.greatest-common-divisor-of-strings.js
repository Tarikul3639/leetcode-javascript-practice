/*
 * @lc app=leetcode id=1071 lang=javascript
 *
 * [1071] Greatest Common Divisor of Strings
 */

// @lc code=start
/**
 * @param {string} str1
 * @param {string} str2
 * @return {string}
 */
var gcdOfStrings = function (str1, str2) {
  // let result = "";
  for (let i = Math.min(str1.length, str2.length); i >= 1; i--) {
    const x = str1.substring(0, i);

    if (str1.length % x.length === 0 && str2.length % x.length === 0) {
      if (
        x.repeat(str1.length / x.length) === str1 &&
        x.repeat(str2.length / x.length) === str2
      ) {
        return x;
      }
    }
  }

  return "";
};
// @lc code=end
