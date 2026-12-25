class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums: number[]): number[] {
        let prefix:Array<number> = [];
        let suffix:Array<number> = [];
        for (let i = 0; i < nums.length; i++) {
            if(i === 0) {
                prefix[i] = 1;
            } else {
                prefix[i] = prefix[i - 1] * nums[i - 1];
            }
        }

        for (let j = nums.length - 1; j >= 0; j--) {
            if(j === nums.length - 1) {
                suffix[j] = 1;
            } else {
                suffix[j] = suffix[j + 1] * nums[j + 1];
            }
        }

        for (let k = 0; k < nums.length; k++) {
            nums[k] = prefix[k] * suffix[k];
        }
        return nums
    }
}