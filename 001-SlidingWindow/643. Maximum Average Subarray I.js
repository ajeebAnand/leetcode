
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
    let n = nums.length;
    let kSum = 0;
    let maxKSum = -Infinity;

    for(let i = 0; i < n; i++) { // O(N)
        kSum += nums[i];

        if(i >= k - 1) {
            maxKSum = Math.max(maxKSum, kSum);
            // shrink window
            kSum -= nums[i - k + 1];
        }

    }
    return maxKSum / k;
};

