class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
      longestConsecutive(nums: number[]): number {
        if(!nums.length) return 0

        const filteredNumbers = new Set(nums)

        let longest = 0;
        for (const num of filteredNumbers) {
          // find the lowest number each group
          if (filteredNumbers.has(num-1)) continue;

          // iterate the counter
          let counter = 1 
          while(filteredNumbers.has(num+counter)){
            counter++
          }

          longest = Math.max(counter, longest)
        }

        return longest
    }
}
