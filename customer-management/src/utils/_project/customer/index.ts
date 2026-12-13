export const TAX_NO_MIN_LENGTH = 10;
export const TAX_NO_MAX_LENGTH = 11;
export const TAX_NO_ERROR = 'Tax No must be 10 or 11 digits';

export const normalizeTaxNo = (value: string): string =>
  value.replace(/\D/g, '').slice(0, TAX_NO_MAX_LENGTH);

export const isValidTaxNo = (value: string): boolean =>
  /^\d+$/.test(value) &&
  (value.length === TAX_NO_MIN_LENGTH || value.length === TAX_NO_MAX_LENGTH);

export const formatTaxNo = (value: string): string => {
  const digits = normalizeTaxNo(value);
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)]
    .filter(Boolean)
    .join(' ');
};

export const PHONE_ERROR = 'Enter a valid phone number';
export const isValidPhone = (value: string): boolean =>
  value === '' || /^\+?[\d\s()-]{7,20}$/.test(value);

export function countBy<T>(
  items: T[],
  getKey: (item: T) => string,
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const item of items) {
    const key = getKey(item);
    counts[key] = (counts[key] ?? 0) + 1;
  }
  return counts;
}