class Solution {
    groupAnagrams(strs: string[]): string[][] {
        const groupsByKey = new Map<string, string[]>()
        const codeA = 'a'.charCodeAt(0)

        for (const word of strs) {
            const key = this.buildAnagramKey(word, codeA)
            const group = groupsByKey.get(key)

            if (group) {
                group.push(word)
                continue
            }

            groupsByKey.set(key, [word])
        }

        return Array.from(groupsByKey.values())
    }

    private buildAnagramKey(word: string, codeA: number): string {
        const letterCounts = new Array<number>(26).fill(0)

        for (let i = 0; i < word.length; i++) {
            letterCounts[word.charCodeAt(i) - codeA]++
        }

        return letterCounts.join('|')
    }
}