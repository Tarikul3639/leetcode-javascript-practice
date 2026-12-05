/*
 * @lc app=leetcode id=443 lang=javascript
 *
 * [443] String Compression
 */

// @lc code=start
/**
 * @param {character[]} chars
 * @return {number}
 */
var compress = function (chars) {
  let write = 0;
  let i = 0;

  while (i < chars.length) {
    let currentChar = chars[i];
    let count = 0;

    while (i < chars.length && chars[i] === currentChar) {
      count++;
      i++;
    }

    chars[write] = currentChar;
    write++;

    if (count > 1) {
      const countStr = String(count);

      for (let digit of countStr) {
        chars[write] = digit;
        write++;
      }
    }
  }

  return write;
};
// @lc code=end
