// src/utils/formatters.ts
export const moneyUS = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export const formatMoneyUS = (value: number) => moneyUS.format(value);
