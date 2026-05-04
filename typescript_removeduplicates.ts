export const removeDuplicateChars = (chars: string[]): string[] =>
  chars.reduce<string[]>(
    (acc, char) => (acc.includes(char) ? acc : [...acc, char]),
    []
  );

  // more optimized code 
  // returning a set from the source which removes duplicates while insertion 
  export const removeDuplicateChars_2 = (chars: string[]): string[] =>
  [...new Set(chars)];