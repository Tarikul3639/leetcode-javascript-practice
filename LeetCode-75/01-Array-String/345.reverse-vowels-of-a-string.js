/*
 * @lc app=leetcode id=345 lang=javascript
 *
 * [345] Reverse Vowels of a String
 */

// @lc code=start
/**
 * @param {string} s
 * @return {string}
 */
var reverseVowels = function (s) {
  const Vowels = "aeiouAEIOU";
  let all_vowels = "";

  let arr = s.split("");

  for (let i = 0; i < arr.length; i++) {
    if (Vowels.includes(arr[i])) {
      all_vowels += arr[i];
    }
  }

  for (let j = 0; j < arr.length; j++) {
    if (Vowels.includes(arr[j])) {
      arr[j] = all_vowels[all_vowels.length - 1];
      all_vowels = all_vowels.slice(0, -1);
    }
  }

  return arr.join("");
};
// @lc code=end
