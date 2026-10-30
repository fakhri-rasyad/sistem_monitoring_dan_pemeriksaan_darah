export function formatLabValue(value: number | null | undefined) {
  if (value == null) return "-";

  return value.toFixed(2);
}
