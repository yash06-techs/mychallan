
export function enumFormatToCapitalize(status = "") {
  return status
    .trim()
    .toLowerCase()
    .split("_")
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
