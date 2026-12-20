export function getUniqueKeys<T extends object>(data: T[]): string[] {
  return [...new Set(data.flatMap((item) => Object.keys(item)))];
}

export function getUniqueValues<T extends object>(data: T[], key: keyof T) {
//   return [...new Set(data.flatMap((item) => Object.values(item)))];
    return [...new Set(data.map(m=>m[key]))]
}