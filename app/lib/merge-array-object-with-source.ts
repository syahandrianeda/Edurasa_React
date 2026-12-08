
type MergeWithSource<T> = T & {
  isFromMain: boolean;
};

export function mergeWithSource<T, K extends keyof T>(
  arrayObjectUtama: readonly T[],
  arrayObjectSumberLain: readonly T[],
  key: K
): MergeWithSource<T>[] {
  const mainKeys = new Set(
    arrayObjectUtama.map((item) => item[key])
  );

  return arrayObjectSumberLain.map((item) => ({
    ...item,
    isFromMain: mainKeys.has(item[key]),
  }));
}
