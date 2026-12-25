class Solution:
    def groupAnagrams(self, strs: list[str]) -> list[list[str]]:
        groups_by_key = {}
        # Character code of 'a' (97). Used to map each letter to an index from 0 to 25:
        # 'a' -> 0, 'b' -> 1, ..., 'z' -> 25
        code_a = ord('a')

        for word in strs:
            key = self._build_anagram_key(word, code_a)
            group = groups_by_key.get(key)

            if group:
                group.append(word)
                continue

            groups_by_key[key] = [word]

        return list(groups_by_key.values())

    def _build_anagram_key(self, word: str, code_a: int) -> str:
        letter_counts = [0] * 26

        for char in word:
            letter_counts[ord(char) - code_a] += 1

        return "|".join(map(str, letter_counts))