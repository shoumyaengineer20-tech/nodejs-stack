// Create a Map with 15 entries
const userMap: Map<number, string> = new Map([
  [1, "Alice"],
  [2, "Bob"],
  [3, "Charlie"],
  [4, "David"],
  [5, "Eve"],
  [6, "Frank"],
  [7, "Grace"],
  [8, "Hannah"],
  [9, "Ivy"],
  [10, "Jack"],
  [11, "Kiran"],
  [12, "Leo"],
  [13, "Mona"],
  [14, "Nina"],
  [15, "Oscar"]
]);

// Insert function (returns new Map - functional style)
const insert = (
  map: Map<number, string>,
  key: number,
  value: string
): Map<number, string> => new Map([...map, [key, value]]);

// Delete function (returns new Map)
const remove = (
  map: Map<number, string>,
  key: number
): Map<number, string> => {
  const newMap = new Map(map);
  newMap.delete(key);
  return newMap;
};

// Search function
const search = (
  map: Map<number, string>,
  key: number
): string | undefined => map.get(key);

// Example Usage
const updatedMap = insert(userMap, 16, "Pooja");
const afterDelete = remove(updatedMap, 3);
const result = search(afterDelete, 5);

console.log("Search Result:", result);
console.log("Final Map:", Array.from(afterDelete.entries()));