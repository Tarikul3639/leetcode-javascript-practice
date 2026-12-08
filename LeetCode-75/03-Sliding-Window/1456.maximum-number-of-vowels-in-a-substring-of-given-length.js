/*
 * @lc app=leetcode id=1456 lang=javascript
 *
 * [1456] Maximum Number of Vowels in a Substring of Given Length
 */

// @lc code=start
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var isVowel = function (letter) {
  if (
    letter === "a" ||
    letter === "e" ||
    letter === "i" ||
    letter === "o" ||
    letter === "u" ||
    letter === "A" ||
    letter === "E" ||
    letter === "I" ||
    letter === "O" ||
    letter === "U"
  ) {
    return true;
  } else {
    return false;
  }
};

var maxVowels = function (s, k) {
  let maxCount = 0;

  for (let i = 0; i < k; i++) {
    if (isVowel(s[i])) {
      maxCount++;
    }
  }

  let maxVowels = maxCount;

  for (let i = k; i < s.length; i++) {
    if (isVowel(s[i])) {
      maxCount++;
    }

    if (isVowel(s[i - k])) {
      maxCount--;
    }

    maxVowels = Math.max(maxCount, maxVowels);
  }

  return maxVowels;
};
// @lc code=end
