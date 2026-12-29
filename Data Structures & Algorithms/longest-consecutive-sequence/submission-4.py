class Solution:
    def longestConsecutive(self, nums: list[int]) -> int:
        if not nums:
            return 0

        filtered_numbers = set(nums)
        longest = 0

        for num in filtered_numbers:
            # Only count from the lowest number of each sequence
            if num - 1 in filtered_numbers:
                continue

            counter = 1
            while num + counter in filtered_numbers:
                counter += 1

            longest = max(counter, longest)

        return longest