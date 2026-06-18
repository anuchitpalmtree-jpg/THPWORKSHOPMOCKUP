export function formatBaht(value: number) {
  return new Intl.NumberFormat("th-TH", {
    style: "currency",
    currency: "THB",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatCompactBaht(value: number) {
  if (value >= 1000000) {
    return `฿${(value / 1000000).toFixed(2)}M`;
  }

  if (value >= 1000) {
    return `฿${Math.round(value / 1000)}k`;
  }

  return formatBaht(value);
}
