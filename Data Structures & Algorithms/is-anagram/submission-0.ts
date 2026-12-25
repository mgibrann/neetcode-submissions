class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
        isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) return false

        const charCount = new Map<string, number>()
        for (let i = 0; i < s.length; i++) {
            charCount.set(s[i], (charCount.get(s[i]) || 0) + 1)
        }

        for (let i = 0; i < t.length; i++) {
            const char = t[i]
            const remaining = charCount.get(char)
            if (!remaining) return false

            charCount.set(char, remaining - 1)
        }

        return true
    }
}
