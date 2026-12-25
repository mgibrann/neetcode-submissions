class Solution {
  encode(strs: string[]): string {
    let result = "";

    for (const word of strs) {
      result += word.length + "#" + word;
    }
    return result;
  }

  decode(str: string): string[] {
    const result: string[] = [];
    let pointer = 0;

    while (pointer < str.length) {
      // search first '#' from pointer  
      const separator = str.indexOf("#", pointer);
      console.log(separator);
      // all characters before '#' are the length (can be > 1 digit)
      const length = Number(str.slice(pointer, separator));
      
      const start = separator + 1;
      const end = start + length;

      result.push(str.slice(start, end));
      pointer = end;
    }

    return result;
  }
}