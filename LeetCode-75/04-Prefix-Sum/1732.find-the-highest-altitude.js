/*
 * @lc app=leetcode id=1732 lang=javascript
 *
 * [1732] Find the Highest Altitude
 */

// @lc code=start
/**
 * @param {number[]} gain
 * @return {number}
 */
var largestAltitude = function(gain) {
    let maxGain = 0;
    let netGain = 0;

    for(let i=0; i<gain.length; i++){
        netGain = netGain + gain[i];

        maxGain = Math.max(maxGain, netGain);
    }
  
    return maxGain;
};
// @lc code=end

