from typing import List

class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        prefix = {}
        suffix = {}

        # kiri -> kanan
        for index in range(n):
            if index == 0:
                prefix[index] = 1
            else:
                prefix[index] = prefix[index - 1] * nums[index - 1]

        # kanan -> kiri
        for index in range(n - 1, -1, -1):
            if index == n - 1:
                suffix[index] = 1
            else:
                suffix[index] = suffix[index + 1] * nums[index + 1]

        result = []
        for index in range(n):
            result.append(prefix[index] * suffix[index])

        return result