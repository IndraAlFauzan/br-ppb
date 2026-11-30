export function serializeId(id: string | number): string | number {
  const numericId = Number(id);
  const isSafeInteger = Number.isSafeInteger(numericId);

  if (isSafeInteger) {
    return numericId;
  }

  return String(id);
}
