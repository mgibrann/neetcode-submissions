class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
         twoSum(nums: number[], target: number) {
      const valueToIndices = new Map()
      
      for (let i = 0; i < nums.length; i++){
        let difference = target - nums[i]
        
        if(valueToIndices.has(difference)){
          return [valueToIndices.get(difference), i]
        }

          valueToIndices.set(nums[i], i)
          continue;
      }

      return []
    }
}
