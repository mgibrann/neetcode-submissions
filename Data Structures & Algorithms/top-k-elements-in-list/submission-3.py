class Solution:
    def topKFrequent(self, nums: list[int], k: int) -> list[int]:
        frequency_by_num = {}

        # 1. count how often each number appears
        for num in nums:
            frequency_by_num[num] = frequency_by_num.get(num, 0) + 1

        # 2. bucket index = frequency, bucket content = numbers with that frequency
        buckets = [[] for _ in range(len(nums) + 1)]

        for num, frequency in frequency_by_num.items():
            buckets[frequency].append(num)

        # 3. collect from the highest frequency until we have k numbers
        result = []

        for frequency in range(len(nums), 0, -1):
            for num in buckets[frequency]:
                result.append(num)
                if len(result) == k:
                    return result

        return result