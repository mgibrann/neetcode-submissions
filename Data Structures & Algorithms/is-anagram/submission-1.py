class Solution:
    def isAnagram(self, s: str, t: str) -> bool:
        if len(s) != len(t):
            return False

        char_count = {}
        for char in s:
            char_count[char] = char_count.get(char, 0) + 1

        for char in t:
            remaining = char_count.get(char)
            if not remaining:
                return False
            char_count[char] = remaining - 1

        return True
