/** Upper-cases the first letter of `text`. */
export const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

/** Joins the lowercase words in `text` with single dashes. */
export const slugify = (text) =>
  (text.toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []).join("-");

/** Limits text to `max` Unicode code points, including the ellipsis when cut. */
export const truncate = (text, max) => {
  if (!Number.isInteger(max) || max < 0) {
    throw new RangeError("Use a nonnegative integer for `max`.");
  }
  if (max === 0) return "";
  if (typeof text === "string" && text.length <= max) return text;

  const characters = [];
  for (const character of text) {
    characters.push(character);
    if (characters.length > max) break;
  }
  if (characters.length <= max) return text;

  const lastSpace = characters.lastIndexOf(" ", max - 1);
  const end = lastSpace === -1 ? max - 1 : lastSpace;
  return characters.slice(0, end).join("") + "…";
};
