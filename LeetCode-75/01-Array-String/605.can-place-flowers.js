/*
 * @lc app=leetcode id=605 lang=javascript
 *
 * [605] Can Place Flowers
 */

// @lc code=start
/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
var canPlaceFlowers = function (flowerbed, n) {
  for (let i = 0; i < flowerbed.length; i++) {
    const pre = flowerbed[i - 1];
    const current = flowerbed[i];
    const next = flowerbed[i + 1];
    if (current === 0 && pre !== 1 && next !== 1 && n > 0) {
      flowerbed[i] = 1;
      n--;
    }
  }

  if (n > 0) return false;
  else return true;
};
// @lc code=end
