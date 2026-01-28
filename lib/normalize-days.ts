export const normalizeDays = (days: any): number[] => {
  if (Array.isArray(days)) return days

  if (typeof days === "string") {
    return days
      .replace(/[{}]/g, "")
      .split(",")
      .filter(Boolean)
      .map(Number)
  }

  return []
}
