/**
 * @param {number[]} code
 * @param {number} k
 * @return {number[]}
 */
var decrypt = function(code, k) {
    // Bruteforce
    let n = code.length;
    let decrypted = Array(n).fill(0);

    if(k == 0) {
        return decrypted;
    }

    let sign = k < 0 ? -1 : 1;

    for(let i = 0; i < n; i++) { // O(N)
        let currSum = 0;

        let start = i + sign * 1;

        start = start == -1 ? n - 1 : start == n ? 0 : start;

        let kCopy = Math.abs(k);
        while(kCopy--) { // O(k)
            currSum += code[start];
            start = start + sign * 1;
            start = start == -1 ? n - 1 : start == n ? 0 : start;
        }

        decrypted[i] = currSum;

    }

    return decrypted;
    // TC: O(N * k)
    // SC: O(1) except decrypted array
};



