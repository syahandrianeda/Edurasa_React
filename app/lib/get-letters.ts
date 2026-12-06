export function getLetters(input: string): string {
  // Menghapus semua karakter selain huruf (a-z dan A-Z)
  return input.replace(/[^a-zA-Z]/g, '');
}