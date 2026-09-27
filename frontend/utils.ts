export function normalize(str: string) {
  return str
    .replace(/[_-]+/, " ")
    .split(" ")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getRandomElement<T>(list: readonly T[]): T {
  return list[Math.floor(list.length * Math.random())];
}
