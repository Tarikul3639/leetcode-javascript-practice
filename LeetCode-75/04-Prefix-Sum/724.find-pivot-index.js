/*
 * @lc app=leetcode id=724 lang=javascript
 *
 * [724] Find Pivot Index
 */

// @lc code=start
/**
 * @param {number[]} nums
 * @return {number}
 */
var pivotIndex = function (nums) {
  let totalSum = nums.reduce((a, b) => a + b, 0);

  let leftSum = 0;
  let rightSum = 0;

  for (let left = 0; left < nums.length; left++) {
    rightSum = totalSum - leftSum - nums[left];

    if (leftSum === rightSum) {
      return left;
    }

    leftSum += nums[left];
  }

  return -1;
};
// @lc code=end
