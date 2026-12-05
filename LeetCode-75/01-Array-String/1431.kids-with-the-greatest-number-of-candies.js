/*
 * @lc app=leetcode id=1431 lang=javascript
 *
 * [1431] Kids With the Greatest Number of Candies
 */

// @lc code=start
/**
 * @param {number[]} candies
 * @param {number} extraCandies
 * @return {boolean[]}
 */
var kidsWithCandies = function (candies, extraCandies) {
  const max = Math.max(...candies);
  let result = [];

  for (let i = candies.length - 1; i >= 0; i--) {
    if (candies[i] + extraCandies >= max) result[i] = true;
    else result[i] = false;
  }

  return result;
};
// @lc code=end
