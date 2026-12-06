/*
 * @lc app=leetcode id=11 lang=javascript
 *
 * [11] Container With Most Water
 */

// @lc code=start
/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
  let maxArea = 0;

  let j = 0;
  for (let i = height.length - 1; i > j; ) {
    let width = i - j;
    let minHeight = Math.min(height[i], height[j]);

    let area = width * minHeight;
    maxArea = Math.max(maxArea, area);

    if (height[j] < height[i]) {
      j++;
    } else {
      i--;
    }
  }

  return maxArea;
};
// @lc code=end
