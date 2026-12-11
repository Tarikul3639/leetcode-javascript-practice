/*
 * @lc app=leetcode id=2352 lang=javascript
 *
 * [2352] Equal Row and Column Pairs
 */

// @lc code=start
/**
 * @param {number[][]} grid
 * @return {number}
 */
var equalPairs = function (grid) {
  const map = new Map();
  let count = 0;

  for (const row of grid) {
    const key = row.join(",");
    map.set(key, (map.get(key) || 0) + 1);
  }

  for (let col = 0; col < grid.length; col++) {
    let column = [];

    for (let row = 0; row < grid.length; row++) {
      column.push(grid[row][col]);
    }

    const key = column.join(",");

    count += map.get(key) || 0;
  }

  return count;
};
// @lc code=end
