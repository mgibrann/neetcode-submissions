class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
   topKFrequent(nums: number[], k: number) {
        const groupsByNum = new Map<number, number>();

        for (let i=0; i<nums.length;i++){
            const numberValue = nums[i]
            const numberFrequent = groupsByNum.get(nums[i]) || 0
            
            groupsByNum.set(numberValue, numberFrequent + 1)
        }
        return Array.from(groupsByNum)
    .sort((a, b) => b[1] - a[1])
    .slice(0, k)
    .map(([num]) => num)
    }
}
