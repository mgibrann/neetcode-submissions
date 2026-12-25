class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]) {
        const wordKeyToIndex = new Map<string, Array<number>>()
        const codeA = 'a'.charCodeAt(0)
        
        for (let wordIndex = 0; wordIndex < strs.length; wordIndex++) {
          const currentWord = strs[wordIndex]
          const charCount = new Array(26).fill(0)
            
            for (let charIndex=0;  charIndex < currentWord.length; charIndex++){
              charCount[currentWord.charCodeAt(charIndex) - codeA]++
            }
          
          const wordKey = charCount.join('|');
          const wordGroupValue = wordKeyToIndex.get(wordKey)
          if(wordGroupValue) {
            wordKeyToIndex.set(wordKey, [...wordGroupValue, wordIndex]);
            continue;
          }
          wordKeyToIndex.set(wordKey, [wordIndex])
        }
        return Array.from(wordKeyToIndex.values()).map(wordGroups => wordGroups.map(wordGroupIndex => strs[wordGroupIndex]))
    }}
