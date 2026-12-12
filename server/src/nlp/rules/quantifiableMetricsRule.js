export function scoreQuantifiableMetrics(text = '') {
  const matches =
    String(text).match(
      /(\b\d+(?:\.\d+)?%|\$\d+(?:,\d{3})*(?:\.\d+)?[kKmMbB]?|\b\d+(?:\.\d+)?[xX]\b|\b\d+(?:,\d{3})+\b|\b\d+\s*\+\s*(?:users|engineers|clients|years|teams|services|ms|requests)\b)/g
    ) || [];

  const count = matches.length;
  const score = Math.min(100, Math.round((Math.min(count, 6) / 6) * 100));

  return {
    score,
    weight: 0.15,
    metricCount: count,
    examples: matches.slice(0, 8),
    details: `Found ${count} quantifiable impact metrics (percentages, currency, multipliers, or scale numbers).`,
  };
}
