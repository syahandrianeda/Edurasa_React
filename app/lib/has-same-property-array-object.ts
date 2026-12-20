/**
 * 
 * @param data 
 * @param key 
 * @returns boolean
 * @example hasSameProperty(Data, 'data') // true/false
 */
export default function hasSameProperty<T, K extends keyof T>(
  data: T[],
  key: K
): boolean {
  if (data.length <= 1) return true;

  const firstValue = data[0][key];

  return data.every(item => item[key] === firstValue);
}