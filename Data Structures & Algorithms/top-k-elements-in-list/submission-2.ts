class Solution {
    topKFrequent(nums: number[], k: number): number[] {
        const frequencyByNum = new Map<number, number>()

        // 1. count how often each number appears
        for (const num of nums) {
            frequencyByNum.set(num, (frequencyByNum.get(num) || 0) + 1)
        }

        // 2. bucket index = frequency, bucket content = numbers with that frequency
        const buckets = Array.from({ length: nums.length + 1 }, () => [] as number[])

        for (const [num, frequency] of frequencyByNum) {
            buckets[frequency].push(num)
        }

        // 3. collect from the highest frequency until we have k numbers
        const result: number[] = []

        for (let frequency = nums.length; frequency > 0; frequency--) {
            for (const num of buckets[frequency]) {
                result.push(num)
                if (result.length === k) return result
            }
        }

        return result
    }
}